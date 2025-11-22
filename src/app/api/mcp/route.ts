import { createMcpHandler } from 'mcp-handler';
import { ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { memoryStore } from '@/lib/memory-store';
import { z } from 'zod';

const handler = createMcpHandler(
  (server) => {
    // Register tool: search_memories
    server.registerTool(
      'search_memories',
      {
        title: 'Search Memories',
        description:
          'Search for memories associated with a specific system. Use this to retrieve relevant context about a system based on a search query. Available system IDs are: "users-system" for user-related information and "company-system" for company-wide information.',
        inputSchema: {
          systemId: z.enum(['users-system', 'company-system']),
          query: z.string(),
        },
      },
      async ({ systemId, query }) => {
        const results = memoryStore.searchMemories(systemId, query);
        const output = { results, count: results.length };
        return {
          content: [
            {
              type: 'text' as const,
              text: JSON.stringify(output, null, 2),
            },
          ],
        };
      }
    );

    // Register resource: all memories
    server.registerResource(
      'all-memories',
      'memory://all',
      {
        title: 'All Memories',
        description: 'All stored memories across all systems',
        mimeType: 'application/json',
      },
      async (uri) => {
        const memories = memoryStore.getAllMemories();
        return {
          contents: [
            {
              uri: uri.href,
              mimeType: 'application/json',
              text: JSON.stringify(memories, null, 2),
            },
          ],
        };
      }
    );

    // Register dynamic resource template for memories by systemId
    server.registerResource(
      'system-memories',
      new ResourceTemplate('memory://{systemId}', {
        list: async () => {
          const allMemories = memoryStore.getAllMemories();
          const systemIds = [...new Set(allMemories.map((m) => m.systemId))];
          return {
            resources: systemIds.map((systemId) => ({
              uri: `memory://${systemId}`,
              name: `Memories for ${systemId}`,
            })),
          };
        },
      }),
      {
        title: 'System Memories',
        description: 'Memories for a specific system ID',
        mimeType: 'application/json',
      },
      async (uri, variables) => {
        const systemId = variables.systemId as string;
        const memories = memoryStore.getBySystemId(systemId);
        return {
          contents: [
            {
              uri: uri.href,
              mimeType: 'application/json',
              text: JSON.stringify(memories, null, 2),
            },
          ],
        };
      }
    );
  },
  {
    serverInfo: {
      name: 'ai-memory-server',
      version: '1.0.0',
    },
  },
  {
    basePath: '/api',
    maxDuration: 60,
    verboseLogs: true,
  }
);

export { handler as GET, handler as POST };
