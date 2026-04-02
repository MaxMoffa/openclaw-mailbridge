import type { SearchQuery, ThreadMessage, UnifiedAccount, UnifiedEmail } from '../types.js'

export class MailStore {
  private accounts: UnifiedAccount[] = []
  private messages: UnifiedEmail[] = []
  private threads = new Map<string, ThreadMessage[]>()

  setAccounts(accounts: UnifiedAccount[]) {
    this.accounts = accounts
  }

  getAccounts() {
    return [...this.accounts]
  }

  upsertMessages(messages: UnifiedEmail[]) {
    const existing = new Map(this.messages.map((message) => [message.id, message]))

    for (const message of messages) {
      existing.set(message.id, message)
    }

    this.messages = [...existing.values()].sort((a, b) => b.receivedAt.localeCompare(a.receivedAt))
  }

  getMessages(query: SearchQuery = {}) {
    const limit = query.limit ?? 50

    return this.messages
      .filter((message) => {
        if (query.accountId && message.accountId !== query.accountId) return false
        if (query.unreadOnly && !message.unread) return false
        if (query.from && !message.from.toLowerCase().includes(query.from.toLowerCase())) return false
        if (query.term) {
          const term = query.term.toLowerCase()
          const haystack = `${message.subject} ${message.snippet} ${message.from} ${message.to.join(' ')} ${message.cc.join(' ')}`.toLowerCase()
          if (!haystack.includes(term)) return false
        }

        return true
      })
      .slice(0, limit)
  }

  setThread(threadId: string, messages: ThreadMessage[]) {
    this.threads.set(threadId, messages)
  }

  getThread(threadId: string) {
    return this.threads.get(threadId) ?? []
  }
}
