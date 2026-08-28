import { AuditLogEvent, Guild, Message, PermissionsBitField, TextChannel } from "discord.js";
import { StateStore } from "./StateStore.js";

export type AutoModConfig = {
  enabled: boolean;
  deleteInvites: boolean;
  deleteLinks: boolean;
  deleteMassMentions: boolean;
  deleteCaps: boolean;
  bannedWords: string[];
  modLogChannelId?: string;
  staffRoleId?: string;
  exceptionRoleIds: string[];
  nukeProtection: boolean;
};

const DEFAULT_CONFIG: AutoModConfig = {
  enabled: true,
  deleteInvites: true,
  deleteLinks: true,
  deleteMassMentions: true,
  deleteCaps: true,
  bannedWords: [],
  modLogChannelId: undefined,
  staffRoleId: undefined,
  exceptionRoleIds: [],
  nukeProtection: true,
};

type ActionTracker = {
  count: number;
  resetAt: number;
};

export class AutoModManager {
  private recentGuildActions = new Map<string, Map<string, ActionTracker>>();

  constructor(private store: StateStore, private client: any) {}

  public async getConfig(guildId: string) {
    const saved = await this.store.get<Partial<AutoModConfig>>(`automod.guild.${guildId}`);
    return { ...DEFAULT_CONFIG, ...(saved ?? {}) };
  }

  public async setConfig(guildId: string, key: keyof AutoModConfig, value: AutoModConfig[keyof AutoModConfig]) {
    const config = await this.getConfig(guildId);
    const updated = { ...config, [key]: value } as AutoModConfig;
    await this.store.set(`automod.guild.${guildId}`, updated);
    return updated;
  }

  public async handleMessage(message: Message) {
    if (!message.guild || message.author.bot) return false;
    const config = await this.getConfig(message.guild.id);
    if (!config.enabled) return false;

    const member = message.member;
    if (!member) return false;
    if (this.isTrusted(member, config)) return false;

    const content = message.content;
    const violations: string[] = [];

    if (config.deleteInvites && this.containsInvite(content)) violations.push("invite link");
    if (config.deleteLinks && this.containsLink(content)) violations.push("unauthorized link");
    if (config.deleteMassMentions && this.containsMassMention(content)) violations.push("mass mention");
    if (config.deleteCaps && this.containsExcessiveCaps(content)) violations.push("excessive uppercase");
    if (config.bannedWords.length && this.containsBannedWord(content, config.bannedWords)) violations.push("prohibited word");

    if (!violations.length) return false;

    await message.delete().catch(() => null);
    await this.logModerationAction(message.guild, `AutoMod deleted message for ${violations.join(", ")}`, message);
    if (message.channel.isTextBased()) {
      const channel = message.channel;
      const reply = await (channel as TextChannel).send(
        `${message.author}, your message was removed by auto moderation for: ${violations.join(", ")}`
      );
      setTimeout(() => reply.delete().catch(() => null), 10_000);
    }

    return true;
  }

  public async handleGuildAction(guild: Guild, executorId: string | null, action: string) {
    if (!executorId || !guild || !this.client.user) return;
    const config = await this.getConfig(guild.id);
    if (!config.nukeProtection) return;

    const executor = await guild.members.fetch(executorId).catch(() => null);
    if (!executor || this.isTrusted(executor, config)) return;

    const guildActions = this.recentGuildActions.get(guild.id) ?? new Map();
    const tracker = guildActions.get(executorId) ?? { count: 0, resetAt: Date.now() + 10_000 };
    if (Date.now() > tracker.resetAt) {
      tracker.count = 0;
      tracker.resetAt = Date.now() + 10_000;
    }

    tracker.count += 1;
    guildActions.set(executorId, tracker);
    this.recentGuildActions.set(guild.id, guildActions);

    await this.logModerationAction(guild, `Nuke protection detected ${action} by ${executor.user.tag} (${tracker.count}/3)`, null);

    if (tracker.count >= 3) {
      await guild.bans.create(executorId, { reason: "Auto-nuke protection triggered" }).catch(() => null);
      await this.logModerationAction(guild, `Auto-protected server by banning ${executor.user.tag}`, null);
      guildActions.delete(executorId);
    }
  }

  private isTrusted(member: any, config: AutoModConfig) {
    if (member.permissions?.has(PermissionsBitField.Flags.Administrator)) return true;
    if (member.permissions?.has(PermissionsBitField.Flags.ManageGuild)) return true;
    if (config.staffRoleId && member.roles.cache.has(config.staffRoleId)) return true;
    if (config.exceptionRoleIds.some(id => member.roles.cache.has(id))) return true;
    return false;
  }

  private containsInvite(content: string) {
    return /(?:discord\.gg|discord(?:app)?\.com\/invite|discord\.me|discord\.li|discord\.io)/i.test(content);
  }

  private containsLink(content: string) {
    return /https?:\/\/|www\./i.test(content);
  }

  private containsMassMention(content: string) {
    const matches = content.match(/<@!?(\d+)>/g);
    return matches ? matches.length >= 3 : false;
  }

  private containsExcessiveCaps(content: string) {
    const letters = content.replace(/[^A-Za-z]/g, "");
    if (!letters.length) return false;
    const uppercase = letters.replace(/[^A-Z]/g, "").length;
    return uppercase / letters.length >= 0.75 && letters.length >= 8;
  }

  private containsBannedWord(content: string, bannedWords: string[]) {
    const normalized = content.toLowerCase();
    return bannedWords.some(word => normalized.includes(word.toLowerCase()));
  }

  private async logModerationAction(guild: Guild, reason: string, message: Message | null) {
    const config = await this.getConfig(guild.id);
    const logChannelId = config.modLogChannelId;
    if (!logChannelId) return;

    const channel = guild.channels.cache.get(logChannelId);
    if (!channel || !channel.isTextBased()) return;

    const textChannel = channel as TextChannel;
    const parts = [reason];
    if (message) {
      parts.push(`Author: ${message.author.tag}`);
      parts.push(`Channel: ${message.channel.isTextBased() ? `${message.channel}` : "unknown"}`);
      parts.push(`Content: ${message.content.slice(0, 750)}`);
    }

    await textChannel.send(parts.join("\n"));
  }
}
