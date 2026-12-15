#!/usr/bin/env node
import { createInterface } from "node:readline";

const OLLAMA_HOST = (process.env.OLLAMA_HOST || "http://127.0.0.1:11434").replace(/\/+$/, "");
const DEFAULT_MODEL = process.env.DEFAULT_MODEL || "gemma4:12b";
const DEFAULT_TIMEOUT_MS = Number(process.env.OLLAMA_TIMEOUT_MS || 120000);

const TOOLS = [
  {
    name: "chat",
    description: `Send a prompt or chat messages to local Ollama (default model: ${DEFAULT_MODEL}).`,
    inputSchema: {
      type: "object",
      properties: {
        prompt: {
          type: "string",
          description: "Simple user prompt (alternative to messages).",
        },
        system: {
          type: "string",
          description: "Optional system prompt (used when prompt is provided).",
        },
        messages: {
          type: "array",
          description: "Full conversation messages array ({role, content}).",
          items: {
            type: "object",
            properties: {
              role: { type: "string", enum: ["system", "user", "assistant"] },
              content: { type: "string" },
            },
            required: ["role", "content"],
          },
        },
        model: {
          type: "string",
          description: `Ollama model name (defaults to ${DEFAULT_MODEL}).`,
        },
        think: {
          type: "boolean",
          description: "Enable or disable model thinking mode (optional).",
        },
        include_thinking: {
          type: "boolean",
          description: "Include the model's thinking trace in the output (default: false).",
        },
        temperature: {
          type: "number",
          description: "Sampling temperature (0-2).",
        },
        num_ctx: {
          type: "number",
          description: "Optional context window size (e.g. 8192).",
        },
        timeout_ms: {
          type: "number",
          description: "Request timeout in milliseconds (default: 120000).",
        },
      },
    },
  },
  {
    name: "list_models",
    description: "List all locally available Ollama models.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "running_models",
    description: "List Ollama models currently loaded in memory/VRAM.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "show_model",
    description: `Show details and capabilities of a local Ollama model (default: ${DEFAULT_MODEL}).`,
    inputSchema: {
      type: "object",
      properties: {
        model: {
          type: "string",
          description: `Ollama model name (defaults to ${DEFAULT_MODEL}).`,
        },
      },
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function sendResult(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message) {
  send({ jsonrpc: "2.0", id, error: { code, message } });
}

async function ollamaFetch(path, options = {}, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const res = await fetch(`${OLLAMA_HOST}${path}`, {
    ...options,
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Ollama HTTP ${res.status}: ${text}`);
  }
  return text ? JSON.parse(text) : {};
}

async function handleToolCall(name, args = {}) {
  if (name === "chat") {
    const model = args.model || DEFAULT_MODEL;
    let messages = Array.isArray(args.messages) ? [...args.messages] : [];
    if (messages.length === 0) {
      if (!args.prompt) {
        throw new Error("Provide either 'prompt' or 'messages'.");
      }
      if (args.system) {
        messages.push({ role: "system", content: args.system });
      }
      messages.push({ role: "user", content: args.prompt });
    }

    const payload = {
      model,
      messages,
      stream: false,
    };

    if (typeof args.think === "boolean") {
      payload.think = args.think;
    }

    const options = {};
    if (typeof args.temperature === "number") {
      options.temperature = args.temperature;
    }
    if (typeof args.num_ctx === "number") {
      options.num_ctx = args.num_ctx;
    }
    if (Object.keys(options).length > 0) {
      payload.options = options;
    }

    const timeoutMs = typeof args.timeout_ms === "number" ? args.timeout_ms : DEFAULT_TIMEOUT_MS;
    const data = await ollamaFetch(
      "/api/chat",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      timeoutMs
    );

    const content = data?.message?.content ?? "";
    const thinking = data?.message?.thinking ?? "";

    let output = content;
    if (args.include_thinking && thinking) {
      output = `<thinking>\n${thinking}\n</thinking>\n\n${content}`;
    } else if (!output && thinking) {
      output = thinking;
    }

    return {
      content: [{ type: "text", text: output }],
    };
  }

  if (name === "list_models") {
    const data = await ollamaFetch("/api/tags", { method: "GET" });
    const models = (data.models || []).map((m) => ({
      name: m.name,
      size_gb: Number(((m.size || 0) / 1e9).toFixed(2)),
      modified_at: m.modified_at,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(models, null, 2) }],
    };
  }

  if (name === "running_models") {
    const data = await ollamaFetch("/api/ps", { method: "GET" });
    const models = (data.models || []).map((m) => ({
      name: m.name,
      size_gb: Number(((m.size || 0) / 1e9).toFixed(2)),
      size_vram_gb: Number(((m.size_vram || 0) / 1e9).toFixed(2)),
      context_length: m.context_length,
      expires_at: m.expires_at,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(models, null, 2) }],
    };
  }

  if (name === "show_model") {
    const model = args.model || DEFAULT_MODEL;
    const data = await ollamaFetch("/api/show", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model }),
    });
    const summary = {
      model,
      capabilities: data.capabilities,
      details: data.details,
      parameters: data.parameters,
    };
    return {
      content: [{ type: "text", text: JSON.stringify(summary, null, 2) }],
    };
  }

  throw new Error(`Unknown tool: ${name}`);
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let req;
  try {
    req = JSON.parse(trimmed);
  } catch (err) {
    process.stderr.write(`Invalid JSON-RPC input: ${err.message}\n`);
    return;
  }

  const { id, method, params } = req;

  if (id === undefined || id === null) {
    return;
  }

  try {
    if (method === "initialize") {
      sendResult(id, {
        protocolVersion: params?.protocolVersion || "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "ollama-4b", version: "1.0.0" },
      });
    } else if (method === "ping") {
      sendResult(id, {});
    } else if (method === "tools/list") {
      sendResult(id, { tools: TOOLS });
    } else if (method === "tools/call") {
      const result = await handleToolCall(params?.name, params?.arguments || {});
      sendResult(id, result);
    } else {
      sendError(id, -32601, `Method not found: ${method}`);
    }
  } catch (err) {
    if (method === "tools/call") {
      sendResult(id, {
        content: [{ type: "text", text: `Error: ${err.message}` }],
        isError: true,
      });
    } else {
      sendError(id, -32603, err.message || "Internal error");
    }
  }
});
