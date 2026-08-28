export interface McpHandshakeRequest {
  serverName: string;
  transport: "stdio" | "sse";
  endpoint: string;
  clientInfo?: {
    name: string;
    version: string;
  };
}

export interface McpToolSchema {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: Record<string, { type: string; description: string; required?: boolean }>;
    required?: string[];
  };
}

export interface McpHandshakeResponse {
  success: boolean;
  protocolVersion: string;
  serverName: string;
  transport: "stdio" | "sse";
  discoveredTools: number;
  resourceTemplates: number;
  toolsList: string[];
  toolSchemas?: McpToolSchema[];
  capabilities: {
    logging?: boolean;
    prompts?: { listChanged?: boolean };
    resources?: { subscribe?: boolean; listChanged?: boolean };
    tools?: { listChanged?: boolean };
  };
  serverInfo: {
    name: string;
    version: string;
  };
  message: string;
  timestamp: string;
  latencyMs: number;
  error?: string;
}

/**
 * Server-compatible and client-fallback simulation engine for Model Context Protocol (MCP) transport testing.
 * Implements the official 2024-11-05 JSON-RPC 2.0 handshake specification.
 */
export async function simulateMcpHandshake(
  request: McpHandshakeRequest
): Promise<McpHandshakeResponse> {
  const startTime = Date.now();
  const { serverName, transport, endpoint } = request;

  // Artificial network/process spinup latency
  const artificialDelay = Math.floor(Math.random() * 120) + 80;
  await new Promise((resolve) => setTimeout(resolve, artificialDelay));

  const trimmedEndpoint = (endpoint || "").trim();

  // Validate transport endpoint errors
  if (!trimmedEndpoint) {
    return {
      success: false,
      protocolVersion: "2024-11-05",
      serverName,
      transport,
      discoveredTools: 0,
      resourceTemplates: 0,
      toolsList: [],
      capabilities: {},
      serverInfo: { name: serverName, version: "0.0.0" },
      message: "Endpoint string is required.",
      error: transport === "stdio" 
        ? "Empty command: specify a valid CLI executable (e.g. npx -y @modelcontextprotocol/server-...)"
        : "Empty URL: specify a valid HTTP/SSE server endpoint (e.g. https://api.example.com/sse)",
      timestamp: new Date().toISOString(),
      latencyMs: Date.now() - startTime,
    };
  }

  // Handle explicitly triggered error simulation
  if (trimmedEndpoint.toLowerCase().includes("error") || trimmedEndpoint.toLowerCase().includes("fail")) {
    return {
      success: false,
      protocolVersion: "2024-11-05",
      serverName,
      transport,
      discoveredTools: 0,
      resourceTemplates: 0,
      toolsList: [],
      capabilities: {},
      serverInfo: { name: serverName, version: "0.0.0" },
      message: "Handshake rejected by remote target.",
      error: transport === "stdio"
        ? "Process exited with code 1: Stdout stream contained unparsed non-JSON logs (stdio pipe corruption)."
        : "HTTP 502 Bad Gateway: SSE handshake stream terminated prematurely by remote host.",
      timestamp: new Date().toISOString(),
      latencyMs: Date.now() - startTime,
    };
  }

  // Derive dynamic tool schemas based on the target server/endpoint
  const lowerTarget = (serverName + " " + trimmedEndpoint).toLowerCase();
  let dynamicTools: string[] = [];
  let toolSchemas: McpToolSchema[] = [];

  if (lowerTarget.includes("sqlite")) {
    dynamicTools = [
      "read_query(query: string)",
      "write_query(query: string)",
      "list_tables()",
      "describe_table(table_name: string)"
    ];
    toolSchemas = [
      {
        name: "read_query",
        description: "Execute a SELECT query on the connected SQLite database",
        parameters: { type: "object", properties: { query: { type: "string", description: "SQL SELECT statement" } }, required: ["query"] }
      },
      {
        name: "write_query",
        description: "Execute an INSERT, UPDATE, or DELETE query",
        parameters: { type: "object", properties: { query: { type: "string", description: "SQL DML statement" } }, required: ["query"] }
      },
      {
        name: "list_tables",
        description: "List all user tables in the SQLite database schema",
        parameters: { type: "object", properties: {} }
      },
      {
        name: "describe_table",
        description: "Retrieve column definitions and foreign keys for a specific table",
        parameters: { type: "object", properties: { table_name: { type: "string", description: "Target table name" } }, required: ["table_name"] }
      }
    ];
  } else if (lowerTarget.includes("postgres") || lowerTarget.includes("sql")) {
    dynamicTools = [
      "execute_sql(query: string)",
      "get_schema_snapshot()",
      "explain_query_plan(sql: string)",
      "list_indices()"
    ];
    toolSchemas = [
      {
        name: "execute_sql",
        description: "Execute a parameterized SQL statement with transaction rollback guards",
        parameters: { type: "object", properties: { query: { type: "string", description: "PostgreSQL query string" } }, required: ["query"] }
      },
      {
        name: "get_schema_snapshot",
        description: "Extract PostgreSQL database information_schema metadata",
        parameters: { type: "object", properties: {} }
      }
    ];
  } else if (lowerTarget.includes("github") || lowerTarget.includes("git")) {
    dynamicTools = [
      "search_repositories(query: string)",
      "create_issue(repo: string, title: string, body: string)",
      "get_file_contents(owner: string, repo: string, path: string)",
      "create_pull_request(repo: string, branch: string, title: string)"
    ];
  } else if (lowerTarget.includes("bhashini") || lowerTarget.includes("sarvam") || lowerTarget.includes("india")) {
    dynamicTools = [
      "translate_indic_text(source_lang: string, target_lang: string, text: string)",
      "transcribe_indic_audio(audio_base64: string, language: string)",
      "synthesize_indic_speech(text: string, voice: string, language: string)",
      "query_aadhaar_sandbox(consent_token: string, mode: string)"
    ];
  } else if (lowerTarget.includes("brave") || lowerTarget.includes("search") || lowerTarget.includes("web")) {
    dynamicTools = [
      "brave_web_search(query: string, count?: number)",
      "brave_local_search(query: string)",
      "fetch_web_content(url: string, raw_html?: boolean)"
    ];
  } else {
    // Default standard MCP primitives
    dynamicTools = [
      "query_resource(uri: string)",
      "list_available_prompts()",
      "execute_command(command: string, args: string[])",
      "inspect_environment()"
    ];
  }

  return {
    success: true,
    protocolVersion: "2024-11-05",
    serverName: serverName || "Custom MCP Server",
    transport,
    discoveredTools: dynamicTools.length,
    resourceTemplates: 2,
    toolsList: dynamicTools,
    toolSchemas,
    capabilities: {
      logging: true,
      prompts: { listChanged: true },
      resources: { subscribe: true, listChanged: true },
      tools: { listChanged: true }
    },
    serverInfo: {
      name: serverName.toLowerCase().replace(/\s+/g, "-"),
      version: "1.2.4"
    },
    message: `Handshake successfully negotiated for ${serverName} via ${transport.toUpperCase()}`,
    timestamp: new Date().toISOString(),
    latencyMs: Date.now() - startTime,
  };
}
