import { MailStore } from './core/store.js'
import { runMcpServer } from './mcp/server.js'
import { GmailProvider } from './providers/gmail.js'
import { ImapProvider } from './providers/imap.js'

async function main() {
  const store = new MailStore()

  const gmail = new GmailProvider(process.env.GMAIL_CLIENT_ID)
  const imap = process.env.IMAP_HOST && process.env.IMAP_USER && process.env.IMAP_PASSWORD
    ? new ImapProvider({
        host: process.env.IMAP_HOST,
        port: Number(process.env.IMAP_PORT ?? '993'),
        secure: (process.env.IMAP_SECURE ?? 'true') === 'true',
        user: process.env.IMAP_USER,
        password: process.env.IMAP_PASSWORD,
        alias: process.env.IMAP_ALIAS ?? 'imap-account',
      })
    : null

  const gmailAccounts = await gmail.listAccounts()
  const imapAccounts = imap ? await imap.listAccounts() : []
  store.setAccounts([...gmailAccounts, ...imapAccounts])

  await runMcpServer(store)
}

main().catch((error) => {
  console.error('mailbridge failed to start:', error)
  process.exit(1)
})
