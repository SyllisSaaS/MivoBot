import { StateStore } from "./StateStore.js";

const DEFAULT_PREFIX = ",";

export class PrefixManager {
  constructor(private store: StateStore) {}

  public getEffectivePrefix(guildId: string, userId: string) {
    const userPrefix = this.store.get<string>(`prefixes.user.${userId}`);
    const guildPrefix = this.store.get<string>(`prefixes.guild.${guildId}`);
    return userPrefix ?? guildPrefix ?? DEFAULT_PREFIX;
  }

  public setGuildPrefix(guildId: string, prefix: string) {
    this.store.set(`prefixes.guild.${guildId}`, prefix);
  }

  public clearGuildPrefix(guildId: string) {
    this.store.delete(`prefixes.guild.${guildId}`);
  }

  public setUserPrefix(userId: string, prefix: string) {
    this.store.set(`prefixes.user.${userId}`, prefix);
  }

  public clearUserPrefix(userId: string) {
    this.store.delete(`prefixes.user.${userId}`);
  }
}
