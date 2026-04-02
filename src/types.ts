export type ProviderKind = 'gmail' | 'imap'

export interface UnifiedAccount {
  id: string
  name: string
  kind: ProviderKind
  address?: string
  active: boolean
}

export interface UnifiedEmail {
  id: string
  accountId: string
  threadId?: string
  from: string
  to: string[]
  cc: string[]
  subject: string
  snippet: string
  body?: string
  receivedAt: string
  unread: boolean
  labels: string[]
  provider: ProviderKind
}

export interface SearchQuery {
  accountId?: string
  term?: string
  from?: string
  unreadOnly?: boolean
  limit?: number
}

export interface ThreadMessage {
  id: string
  from: string
  to: string[]
  subject: string
  body: string
  receivedAt: string
  provider: ProviderKind
}
