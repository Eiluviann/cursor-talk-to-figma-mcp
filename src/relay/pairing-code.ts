import { randomBytes, timingSafeEqual } from 'node:crypto';
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const MIN_CODE_LENGTH = 24;

/**
 * Reads the pairing code, creating it on first use. The relay's port is open to
 * every local process and every web page (WebSockets ignore same-origin), so a
 * prompt only counts as the user's when it carries this code, kept in an
 * owner-only file.
 * @param filePath Where the code lives.
 * @returns The code.
 */
export function loadOrCreatePairingCode(filePath: string): string {
	const existingCode = readExistingCode(filePath);
	if (existingCode !== undefined) {
		// A code file written by hand could be readable by others.
		chmodSync(filePath, 0o600);
		return existingCode;
	}
	const code = randomBytes(12).toString('hex');
	mkdirSync(dirname(filePath), { recursive: true, mode: 0o700 });
	writeFileSync(filePath, `${code}\n`, { mode: 0o600 });
	// writeFileSync keeps the mode of a file that already existed.
	chmodSync(filePath, 0o600);
	return code;
}

/**
 * Compares a candidate with the code in constant time.
 * @returns True when they match.
 */
export function isPairingCodeValid(candidate: unknown, expectedCode: string): boolean {
	if (typeof candidate !== 'string') return false;
	const given = Buffer.from(candidate.trim());
	const expected = Buffer.from(expectedCode);
	return given.length === expected.length && timingSafeEqual(given, expected);
}

function readExistingCode(filePath: string): string | undefined {
	try {
		const code = readFileSync(filePath, 'utf8').trim();
		return code.length >= MIN_CODE_LENGTH ? code : undefined;
	} catch {
		return undefined;
	}
}
