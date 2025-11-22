# AI Memory System

A demo application showcasing how to make data available to LLMs through the Model Context Protocol (MCP). This Next.js application provides a simple interface for storing and retrieving "memories" that can be accessed by any MCP-compatible LLM client.

## Features

- **Split-View Interface**: View stored memories on the left, add new ones on the right
- **MCP Server Integration**: Built-in MCP server accessible at `/api/mcp`
- **Search Functionality**: LLMs can search memories by system ID and query
- **In-Memory Storage**: Simple, demo-friendly storage that resets on restart
- **Modern Stack**: Next.js 16, TypeScript, Tailwind CSS, shadcn/ui

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the web interface.

### 3. Add Some Memories

Use the web interface to add memories with:
- **System ID**: A unique identifier (e.g., `user-123`, `customer-456`)
- **System Name**: A human-readable name (e.g., `Customer Support`, `User Preferences`)
- **Memory Content**: The information you want to store

## MCP Server Configuration

The MCP server is available at `http://localhost:3000/api/mcp` when the dev server is running.

### Connecting with Claude Desktop

Add this configuration to your Claude Desktop config file:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "ai-memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-http-proxy", "http://localhost:3000/api/mcp"]
    }
  }
}
```

After adding this configuration, restart Claude Desktop.

### Connecting with Claude Code

This project is pre-configured to work with Claude Code in this directory. The configuration is stored in `.mcp.json` at the project root.

**Prerequisites:**
1. Start the development server: `npm run dev`
2. Ensure the server is running on `http://localhost:3000`

**Using the MCP Server:**

Once you start Claude Code in this directory with the dev server running, the MCP server will automatically be available. You can:

- Use the tool via slash command: `/mcp__ai-memory-server__search_memories`
- Reference resources: `@ai-memory-server:memory://all` or `@ai-memory-server:memory://users-system`
- Check server status: Use the `/mcp` command

**Configuration Files:**
- `.mcp.json` - MCP server configuration (version-controlled, shared with team)
- `.claude/settings.local.json` - Personal Claude Code settings (git-ignored)

### Available MCP Features

#### Tools

**`search_memories`**: Search for memories associated with a specific system
- Parameters:
  - `systemId` (string, required): The system ID to filter memories
  - `query` (string, required): Search query to find relevant memories
- Returns: Array of matching memories with their content

#### Resources

- **`memory://all`**: Lists all stored memories across all systems
- **`memory://{systemId}`**: Lists all memories for a specific system ID

## Example Usage

### 1. Add a Memory via Web Interface

```
System ID: user-john
System Name: John's Preferences
Memory Content: John prefers dark mode and likes to receive email notifications daily at 9 AM.
```

### 2. Query via MCP (in Claude)

Once connected via MCP, you can ask Claude:

> "Search for memories about user-john and tell me their preferences"

Claude will use the `search_memories` tool with:
- `systemId`: "user-john"
- `query`: "preferences"

And retrieve the stored information.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **MCP SDK**: @modelcontextprotocol/sdk
- **Schema Validation**: Zod

## Project Structure

```
src/
├── app/
│   ├── actions.ts          # Server Actions for CRUD operations
│   ├── api/
│   │   └── mcp/
│   │       └── route.ts    # MCP server endpoint
│   ├── layout.tsx
│   └── page.tsx            # Main page with split view
├── components/
│   ├── add-memory-form.tsx # Form to add new memories
│   ├── memory-list.tsx     # List component for displaying memories
│   └── ui/                 # shadcn/ui components
└── lib/
    ├── memory-store.ts     # In-memory storage singleton
    └── utils.ts            # Utility functions
```

## How It Works

1. **Frontend**: Users add memories through a form using Next.js Server Actions
2. **Storage**: Memories are stored in-memory (resets on server restart)
3. **MCP Server**: Exposes tools and resources via the MCP protocol at `/api/mcp`
4. **LLM Access**: Any MCP-compatible LLM client can search and retrieve memories

## Use Cases

This demo is perfect for showing:
- How to expose company data to LLMs securely
- Integration between custom data sources and AI assistants
- Building MCP servers with Next.js
- Implementing search functionality for LLM context retrieval

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Notes

- Data is stored **in-memory only** and will be lost on server restart
- For production use, integrate a real database (PostgreSQL, SQLite, etc.)
- The MCP server uses SSE (Server-Sent Events) transport
- Search is currently simple keyword-based (can be upgraded to vector search)
