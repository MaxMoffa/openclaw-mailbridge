import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js'
import { MailStore } from '../core/store.js'

export function createMcpServer(store: MailStore) {
  const server = new Server(
    {
      name: 'mailbridge',
      version: '0.1.0',
    },
    {
      capabilities: {
        tools: {},
      },
    }
  )

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
      {
        name: 'list_accounts',
        description: 'List configured mail accounts.',
        inputSchema: { type: 'object', properties: {} },
      },
      {
        name: 'search_messages',
        description: 'Search messages across Gmail and IMAP accounts.',
        inputSchema: {
          type: 'object',
          properties: {
            accountId: { type: 'string' },
            term: { type: 'string' },
            from: { type: 'string' },
            unreadOnly: { type: 'boolean' },
            limit: { type: 'number' },
          },
        },
      },
      {
        name: 'get_thread',
        description: 'Return a thread by id.',
        inputSchema: {
          type: 'object',
          properties: {
            threadId: { type: 'string' },
          },
          required: ['threadId'],
        },
      },
      {
        name: 'mark_read',
        description: 'Placeholder for marking a message read.',
        inputSchema: {
          type: 'object',
          properties: {
            messageId: { type: 'string' },
          },
          required: ['messageId'],
        },
      },
    ],
  }))

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args = {} } = request.params

    switch (name) {
      case 'list_accounts':
        return {
          content: [{ type: 'text', text: JSON.stringify(store.getAccounts(), null, 2) }],
        }
      case 'search_messages':
        return {
          content: [{ type: 'text', text: JSON.stringify(store.getMessages(args as any), null, 2) }],
        }
      case 'get_thread': {
        const threadId = String((args as { threadId: string }).threadId)
        return {
          content: [{ type: 'text', text: JSON.stringify(store.getThread(threadId), null, 2) }],
        }
      }
      case 'mark_read':
        return {
          content: [{ type: 'text', text: JSON.stringify({ ok: true, messageId: (args as any).messageId }, null, 2) }],
        }
      default:
        throw new Error(`Unknown tool: ${name}`)
    }
  })

  return server
}

export async function runMcpServer(store: MailStore) {
  const server = createMcpServer(store)
  const transport = new StdioServerTransport()
  await server.connect(transport)
}
