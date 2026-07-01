#!/usr/bin/env node

/**
 * Wait for the server to be ready on the specified port
 * Usage: node scripts/wait-for-server.mjs 5174
 */

const port = process.argv[2] || 5174;
const host = process.argv[3] || '127.0.0.1';
const maxAttempts = 60; // 60 seconds max wait
const delayMs = 1000; // Check every 1 second

let attempts = 0;

async function checkServer() {
  try {
    const response = await fetch(`http://${host}:${port}/api/health`, {
      method: 'GET',
      timeout: 5000,
    });
    if (response.ok) {
      console.log(`✓ Server is ready on http://${host}:${port}`);
      process.exit(0);
    }
  } catch (err) {
    // Server not ready yet
  }

  attempts++;
  if (attempts >= maxAttempts) {
    console.error(`✗ Server failed to respond on http://${host}:${port} after ${maxAttempts}s`);
    process.exit(1);
  }

  setTimeout(checkServer, delayMs);
}

console.log(`Waiting for server on http://${host}:${port}...`);
checkServer();
