import { StateStore } from "./StateStore.js";

export type SettingsConfig = {
  premiumRoleId?: string;
  djRoleId?: string;
  jailMsg?: string;
  baseRoleId?: string;
  jailChannelId?: string;
  mutedRoleId?: string;
  joinLogsChannelId?: string;
  googleSafetyLevel?: boolean;
  modLogChannelId?: string;
  staffRoleIds: string[];
  autoplay?: boolean;
  autoNick?: string;
  reactionMutedRoleId?: string;
  imageMutedRoleId?: string;
  baseRoleIdForBoost?: string;
  allowJailRoles?: boolean;
};

const DEFAULT_CONFIG: SettingsConfig = {
  premiumRoleId: undefined,
  djRoleId: undefined,
  jailMsg: undefined,
  baseRoleId: undefined,
  jailChannelId: undefined,
  mutedRoleId: undefined,
  joinLogsChannelId: undefined,
  googleSafetyLevel: undefined,
  modLogChannelId: undefined,
  staffRoleIds: [],
  autoplay: undefined,
  autoNick: undefined,
  reactionMutedRoleId: undefined,
  imageMutedRoleId: undefined,
  baseRoleIdForBoost: undefined,
  allowJailRoles: undefined,
};

export class SettingsManager {
  constructor(private store: StateStore) {}

  public async getConfig(guildId: string) {
    const saved = await this.store.get<Partial<SettingsConfig>>(`settings.guild.${guildId}`);
    return { ...DEFAULT_CONFIG, ...(saved ?? {}) };
  }

  public async setConfig(guildId: string, key: keyof SettingsConfig, value: SettingsConfig[keyof SettingsConfig]) {
    const config = await this.getConfig(guildId);
    const updated = { ...config, [key]: value } as SettingsConfig;
    await this.store.set(`settings.guild.${guildId}`, updated);
    return updated;
  }
}
