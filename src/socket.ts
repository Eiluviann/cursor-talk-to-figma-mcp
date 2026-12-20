#!/usr/bin/env bun

import { Server, ServerWebSocket } from "bun";
import { createRelayDesignRequests } from "./relay/relay-design-requests.js";

// Store clients by channel
const channels = new Map<string, Set<ServerWebSocket<any>>>();
// Sockets that joined as the Figma plugin, so a channel listing can say which channels have one.
const pluginSockets = new WeakSet<ServerWebSocket<any>>();
// The channel each socket joined last; the relay keeps sockets in channels they left.
const socketChannels = new WeakMap<ServerWebSocket<any>, string>();

const designRequests = createRelayDesignRequests<ServerWebSocket<any>>(
  (socket) => socketChannels.get(socket),
  (channel) => channels.get(channel) ?? [],
);

// The relay, not the sender, says who a command is from, so a page on this port cannot stamp nodes as a session's.
function withCommandOwner(ws: ServerWebSocket<any>, message: any) {
  if (!message || typeof message !== "object" || !message.command) return message;
  return { ...message, owner: designRequests.router.getCommandOwner(ws) };
}

function handleConnection(ws: ServerWebSocket<any>) {
  // Don't add to clients immediately - wait for channel join
  console.log("New client connected");

  // Send welcome message to the new client
  ws.send(JSON.stringify({
    type: "system",
    message: "Please join a channel to start chatting",
  }));

  ws.close = () => {
    console.log("Client disconnected");

    // Remove client from their channel
    channels.forEach((clients, channelName) => {
      if (clients.has(ws)) {
        clients.delete(ws);

        // Notify other clients in same channel
        clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({
              type: "system",
              message: "A user has left the channel",
              channel: channelName
            }));
          }
        });
      }
    });
  };
}

const server = Bun.serve({
  port: 3055,
  // Bun binds every interface by default; keep the relay off the local network.
  // Set RELAY_HOSTNAME=0.0.0.0 to allow connections from Windows WSL.
  hostname: process.env.RELAY_HOSTNAME || "127.0.0.1",
  fetch(req: Request, server: Server) {
    // Handle CORS preflight
    if (req.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
      });
    }

    // Handle WebSocket upgrade
    const success = server.upgrade(req, {
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    });

    if (success) {
      return; // Upgraded to WebSocket
    }

    // Return response for non-WebSocket requests
    return new Response("WebSocket server running", {
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    });
  },
  websocket: {
    open: handleConnection,
    message(ws: ServerWebSocket<any>, message: string | Buffer) {
      try {
        const data = JSON.parse(message as string);
        // Pairing codes and prompts are not logged.
        if (data && typeof data === "object" && designRequests.router.handleMessage(ws, data)) {
          console.log(`Design request message: ${data.type}`);
          return;
        }
        console.log(`\n=== Received message from client ===`);
        console.log(`Type: ${data.type}, Channel: ${data.channel || 'N/A'}`);
        if (data.message?.command) {
          console.log(`Command: ${data.message.command}, ID: ${data.id}`);
        } else if (data.message?.result) {
          console.log(`Response: ID: ${data.id}, Has Result: ${!!data.message.result}`);
        }
        console.log(`Full message:`, JSON.stringify({ ...data, pairingCode: data.pairingCode === undefined ? undefined : "[redacted]" }, null, 2));

        if (data.type === "list_channels") {
          const openChannels = [...channels.entries()]
            .filter(([, clients]) => clients.size > 0)
            .map(([name, clients]) => ({
              name,
              clients: clients.size,
              hasFigmaPlugin: [...clients].some((client) => pluginSockets.has(client)),
            }));
          ws.send(JSON.stringify({ type: "channels", id: data.id, channels: openChannels }));
          return;
        }

        if (data.type === "join") {
          const channelName = data.channel;
          if (!channelName || typeof channelName !== "string") {
            ws.send(JSON.stringify({
              type: "error",
              message: "Channel name is required"
            }));
            return;
          }

          // Create channel if it doesn't exist
          if (!channels.has(channelName)) {
            channels.set(channelName, new Set());
          }

          // Add client to channel
          const channelClients = channels.get(channelName)!;
          channelClients.add(ws);
          if (data.role === "figma-plugin") pluginSockets.add(ws);
          socketChannels.set(ws, channelName);
          designRequests.router.registerJoin(ws, data, channelName);

          console.log(`\n✓ Client joined channel "${channelName}" (${channelClients.size} total clients)`);

          // Notify client they joined successfully
          ws.send(JSON.stringify({
            type: "system",
            message: `Joined channel: ${channelName}`,
            channel: channelName
          }));

          ws.send(JSON.stringify({
            type: "system",
            message: {
              id: data.id,
              result: "Connected to channel: " + channelName,
            },
            channel: channelName
          }));

          // Notify other clients in channel
          channelClients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify({
                type: "system",
                message: "A new user has joined the channel",
                channel: channelName
              }));
            }
          });
          return;
        }

        // Handle regular messages
        if (data.type === "message") {
          const channelName = data.channel;
          if (!channelName || typeof channelName !== "string") {
            ws.send(JSON.stringify({
              type: "error",
              message: "Channel name is required"
            }));
            return;
          }

          const channelClients = channels.get(channelName);
          if (!channelClients || !channelClients.has(ws)) {
            ws.send(JSON.stringify({
              type: "error",
              message: "You must join the channel first"
            }));
            return;
          }

          // Broadcast to all OTHER clients in the channel (not the sender)
          // This prevents echo and ensures proper request-response flow
          let broadcastCount = 0;
          channelClients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
              broadcastCount++;
              const broadcastMessage = {
                type: "broadcast",
                message: withCommandOwner(ws, data.message),
                sender: "peer",
                channel: channelName
              };
              console.log(`\n=== Broadcasting to peer #${broadcastCount} ===`);
              console.log(JSON.stringify(broadcastMessage, null, 2));
              client.send(JSON.stringify(broadcastMessage));
            }
          });
          
          if (broadcastCount === 0) {
            console.log(`⚠️  No other clients in channel "${channelName}" to receive message!`);
          } else {
            console.log(`✓ Broadcast to ${broadcastCount} peer(s) in channel "${channelName}"`);
          }
        }

        // Forward progress_update messages to the MCP server so it can reset
        if (data.type === "progress_update") {
          const channelName = data.channel;
          if (!channelName) return;

          const channelClients = channels.get(channelName);
          if (!channelClients || !channelClients.has(ws)) return;

          channelClients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify(data));
            }
          });
        }
      } catch (err) {
        console.error("Error handling message:", err);
      }
    },
    close(ws: ServerWebSocket<any>) {
      // Remove client from their channel
      channels.forEach((clients) => {
        clients.delete(ws);
      });
      designRequests.router.handleClose(ws);
    }
  }
});

console.log(`WebSocket server running on port ${server.port}`);
console.log(`Pairing code for the plugin's Ask Claude tab: ${designRequests.pairingCode} (stored in ${designRequests.pairingCodePath})`);
console.log(`Background sessions: ${designRequests.isBackgroundEnabled ? "on" : "off (TALK_TO_FIGMA_BACKGROUND_SESSIONS=off)"}`);
