import { Message, PermissionsBitField } from "discord.js";
import type { PermissionKey } from "../commands/commandTypes.js";

const permissionMapping: Record<PermissionKey, bigint> = {
  ADMINISTRATOR: PermissionsBitField.Flags.Administrator,
  MANAGE_GUILD: PermissionsBitField.Flags.ManageGuild,
  MANAGE_CHANNELS: PermissionsBitField.Flags.ManageChannels,
  MANAGE_MESSAGES: PermissionsBitField.Flags.ManageMessages,
  MANAGE_WEBHOOKS: PermissionsBitField.Flags.ManageWebhooks,
  BOOSTER_ONLY: 0n,
  STAFF_ONLY: 0n,
  SERVER_OWNER: 0n,
  NONE: 0n,
};

export class PermissionResolver {
  public hasPermission(message: Message, permission: PermissionKey) {
    if (permission === "NONE") return true;
    if (permission === "SERVER_OWNER") return message.guild?.ownerId === message.author.id;
    if (permission === "BOOSTER_ONLY") return message.member?.premiumSince !== null;
    if (permission === "STAFF_ONLY") return message.member?.roles.cache.some(role => role.name.toLowerCase().includes("staff"));
    const required = permissionMapping[permission];
    return message.member?.permissions.has(required) ?? false;
  }
}
