#!/bin/bash

bun install
bun run build

# The extended tools exist only in this fork, so point clients at the local build, not the npm package.
MCP_CONFIG="{
  \"mcpServers\": {
    \"TalkToFigma\": {
      \"command\": \"node\",
      \"args\": [
        \"$(pwd)/dist/server.js\"
      ]
    }
  }
}"

# Cursor: write .cursor/mcp.json
mkdir -p .cursor
echo "$MCP_CONFIG" > .cursor/mcp.json
echo "✓ Cursor MCP config written to .cursor/mcp.json"

# Claude Code: write .mcp.json in project root
echo "$MCP_CONFIG" > .mcp.json
echo "✓ Claude Code MCP config written to .mcp.json"