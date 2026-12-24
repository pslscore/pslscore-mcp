#!/usr/bin/env node
import readline from "node:readline";

const ENDPOINT = process.env.PSLSCORE_MCP_URL || "https://pslscore.ai/api/mcp";
let sessionId = "";

function writeMessage(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

async function forward(line) {
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: line,
  });

  const nextSession = response.headers.get("mcp-session-id");
  if (nextSession) sessionId = nextSession;

  if (response.status === 202) return;

  const text = await response.text();
  if (!text) return;

  try {
    writeMessage(JSON.parse(text));
  } catch {
    process.stderr.write(`${text}\n`);
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  forward(trimmed).catch((error) => {
    let id = null;
    try {
      id = JSON.parse(trimmed).id ?? null;
    } catch {
      id = null;
    }
    writeMessage({
      jsonrpc: "2.0",
      id,
      error: {
        code: -32000,
        message: error instanceof Error ? error.message : "PSLScore MCP proxy failed",
      },
    });
  });
});
