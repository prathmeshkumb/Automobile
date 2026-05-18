#!/usr/bin/env node
// Wrapper for src/server.js - use `node server.js` directly

import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

const serverPath = join(__dirname, 'src/server.js');

require('dotenv').config();

// Dynamic import for ESM (full URL for Windows ESM compatibility)
const serverUrl = `file://${serverPath}`;
await import(serverUrl);
