import { ChannelType, Guild, GuildMember, Message, PermissionsBitField, TextChannel } from "discord.js";
import { StateStore } from "./StateStore.js";

export type TicketConfig = {
  enabled: boolean;
  ticketCategoryId?: string;
  supportRoleId?: string;
  transcriptChannelId?: string;
  staffRoleId?: string;
};

const DEFAULT_CONFIG: TicketConfig = {
  enabled: true,
  ticketCategoryId: undefined,
  supportRoleId: undefined,
  transcriptChannelId: undefined,
  staffRoleId: undefined,
};

export class TicketManager {
  constructor(private store: StateStore, private client: any) {}

  public async getConfig(guildId: string) {
    const saved = await this.store.get<Partial<TicketConfig>>(`tickets.guild.${guildId}`);
    return { ...DEFAULT_CONFIG, ...(saved ?? {}) };
  }

  public async setConfig(guildId: string, key: keyof TicketConfig, value: TicketConfig[keyof TicketConfig]) {
    const config = await this.getConfig(guildId);
    const updated = { ...config, [key]: value } as TicketConfig;
    await this.store.set(`tickets.guild.${guildId}`, updated);
    return updated;
  }

  public async getTicketOwner(channelId: string) {
    return this.store.get<string>(`tickets.channel.${channelId}.owner`);
  }

  public async isTicketChannel(channelId: string) {
    const status = this.store.get<string>(`tickets.channel.${channelId}.status`);
    return status === "open" || status === "closed";
  }

  public async createTicket(message: Message, subject: string) {
    if (!message.guild) return null;

    const config = await this.getConfig(message.guild.id);
    if (!config.enabled) return null;

    let category = message.guild.channels.cache.get(config.ticketCategoryId ?? "");
    if (category?.type !== ChannelType.GuildCategory) {
      category = undefined;
    }

    const channelName = `ticket-${message.author.username.toLowerCase().replace(/[^a-z0-9]/g, "")}-${Date.now()}`;
    const created = await message.guild.channels.create({
      name: channelName,
      type: ChannelType.GuildText,
      parent: category?.id,
      permissionOverwrites: [
        {
          id: message.guild.roles.everyone,
          deny: ["ViewChannel"],
        },
        {
          id: message.author.id,
          allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"],
        },
      ],
    });

    const staffRoleId = config.staffRoleId ?? config.supportRoleId;
    if (staffRoleId) {
      await created.permissionOverwrites.create(staffRoleId, {
        ViewChannel: true,
        SendMessages: true,
        ReadMessageHistory: true,
      });
    }

    const mention = staffRoleId ? `<@&${staffRoleId}>` : "staff";
    await created.send(
      `Thanks for opening a ticket, ${message.author}. Describe your issue and ${mention} will assist you soon.`
    );

    await this.store.set(`tickets.channel.${created.id}.owner`, message.author.id);
    await this.store.set(`tickets.channel.${created.id}.status`, "open");
    await this.store.set(`tickets.channel.${created.id}.subject`, subject);

    return created;
  }

  public async canCloseTicket(channelId: string, closer: GuildMember) {
    const channelOwnerId = await this.getTicketOwner(channelId);
    const config = await this.getConfig(closer.guild.id);
    if (closer.permissions.has(PermissionsBitField.Flags.Administrator)) return true;
    if (closer.permissions.has(PermissionsBitField.Flags.ManageGuild)) return true;
    if (channelOwnerId && channelOwnerId === closer.id) return true;
    const staffRoleId = config.staffRoleId ?? config.supportRoleId;
    if (staffRoleId && closer.roles.cache.has(staffRoleId)) return true;
    return false;
  }

  public async closeTicket(channelId: string, closer: GuildMember) {
    const channelStatus = await this.store.get<string>(`tickets.channel.${channelId}.status`);
    if (channelStatus !== "open") return false;

    const channel = closer.guild.channels.cache.get(channelId);
    if (!channel?.isTextBased()) return false;
    if (!(await this.canCloseTicket(channelId, closer))) return false;

    const config = await this.getConfig(closer.guild.id);
    const transcriptChannel = closer.guild.channels.cache.get(config.transcriptChannelId ?? "");

    const messages = await channel.messages.fetch({ limit: 100 });
    const transcript = messages
      .map(msg => `[${new Date(msg.createdTimestamp).toISOString()}] ${msg.author.tag}: ${msg.content}`)
      .reverse()
      .join("\n");

    if (transcriptChannel?.isTextBased()) {
      await transcriptChannel.send(`Transcript for ${channel.name} closed by ${closer.user.tag}:\n${transcript.slice(0, 1900)}`);
    }

    await channel.delete(`Ticket closed by ${closer.user.tag}`).catch(() => null);
    await this.store.set(`tickets.channel.${channelId}.status`, "closed");
    return true;
  }
}
