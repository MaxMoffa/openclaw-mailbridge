import type { UnifiedAccount, UnifiedEmail } from '../types.js'

export class GmailProvider {
  constructor(private readonly clientId?: string) {}

  async listAccounts(): Promise<UnifiedAccount[]> {
    void this.clientId
    return []
  }

  async syncMessages(): Promise<UnifiedEmail[]> {
    return []
  }
}
