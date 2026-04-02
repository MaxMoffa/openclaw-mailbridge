# mailbridge

Unified email bridge for OpenClaw.

It is designed to:
- connect to Gmail via OAuth
- connect to traditional IMAP inboxes
- normalize messages into a single shape
- expose a small MCP tool surface for OpenClaw and other MCP clients

## Status

This is an initial implementation scaffold. The foundation is in place; provider adapters and auth wiring can be filled in next.

## Planned MCP tools

- `list_accounts`
- `search_messages`
- `get_thread`
- `mark_read`
- `send_reply`
- `sync_account`

## Local development

```bash
npm install
npm run build
npm run dev
```

## Configuration

Use environment variables or a future config file for:
- Gmail OAuth client credentials
- IMAP host/user/password settings
- account aliases
- sync limits
