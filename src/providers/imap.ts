import type { UnifiedAccount, UnifiedEmail } from '../types.js'

export interface ImapConnectionConfig {
  host: string
  port: number
  secure: boolean
  user: string
  password: string
  alias: string
}

export class ImapProvider {
  constructor(private readonly config: ImapConnectionConfig) {}

  async listAccounts(): Promise<UnifiedAccount[]> {
    return [
      {
        id: this.config.alias,
        name: this.config.alias,
        kind: 'imap',
        address: this.config.user,
        active: true,
      },
    ]
  }

  async syncMessages(): Promise<UnifiedEmail[]> {
    void this.config
    return []
  }
}
