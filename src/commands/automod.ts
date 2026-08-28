import { ChannelType, PermissionsBitField } from "discord.js";
import { CommandDefinition } from "./commandTypes.js";

const parseBoolean = (value: string) => {
  if (!value) return null;
  const lowered = value.toLowerCase();
  if (["yes", "true", "on", "enable", "enabled"].includes(lowered)) return true;
  if (["no", "false", "off", "disable", "disabled"].includes(lowered)) return false;
  return null;
};

const resolveRole = (guild: any, input: string | undefined) => {
  if (!input) return null;
  const mention = input.match(/^<@&(\d+)>$/);
  const id = mention?.[1] ?? input;
  return guild.roles.cache.get(id) ?? guild.roles.cache.find((role: any) => role.name.toLowerCase() === input.toLowerCase());
};

const resolveChannel = (guild: any, input: string | undefined) => {
  if (!input) return null;
  const mention = input.match(/^<#(\d+)>$/);
  const id = mention?.[1] ?? input;
  return guild.channels.cache.get(id) ?? guild.channels.cache.find((channel: any) => channel.name.toLowerCase() === input.toLowerCase());
};

export const automodCommand: CommandDefinition = {
  name: "automod",
  description: "Configure automatic moderation and server protection",
  permission: "MANAGE_GUILD",
  category: "Moderation",
  subcommands: [
    { name: "status", description: "View automod settings", usage: ",automod status", permission: "MANAGE_GUILD" },
    { name: "enable", description: "Enable automod", usage: ",automod enable", permission: "MANAGE_GUILD" },
    { name: "disable", description: "Disable automod", usage: ",automod disable", permission: "MANAGE_GUILD" },
    { name: "set", description: "Configure an automod option", usage: ",automod set <option> <value>", permission: "MANAGE_GUILD" },
    { name: "bannedwords", description: "Manage banned words", usage: ",automod bannedwords <add|remove|list|reset> [word]", permission: "MANAGE_GUILD" },
    { name: "exceptions", description: "Manage staff exceptions for automod", usage: ",automod exceptions <add|remove|list> <role>", permission: "MANAGE_GUILD" },
  ],
  async execute({ client, message, args, subcommand, subcommandPath }) {
    if (!message.guild) {
      return message.reply("This command must be used in a server.");
    }

    const autoMod = client.autoModManager;
    const config = await autoMod.getConfig(message.guild.id);
    const option = args[0]?.toLowerCase() ?? "";
    const value = args.slice(1).join(" ").trim();
    const path = subcommandPath.join(" ");

    if (path === "status") {
      return message.reply(
        `AutoMod status: ${config.enabled ? "enabled" : "disabled"}\n` +
        `Invites: ${config.deleteInvites ? "on" : "off"}\n` +
        `Links: ${config.deleteLinks ? "on" : "off"}\n` +
        `Mass mentions: ${config.deleteMassMentions ? "on" : "off"}\n` +
        `Caps: ${config.deleteCaps ? "on" : "off"}\n` +
        `Nuke protection: ${config.nukeProtection ? "on" : "off"}\n` +
        `Staff role: ${config.staffRoleId ?? "none"}\n` +
        `Mod log channel: ${config.modLogChannelId ?? "none"}\n` +
        `Banned words: ${config.bannedWords.length ? config.bannedWords.join(", ") : "none"}`
      );
    }

    if (path === "enable") {
      await autoMod.setConfig(message.guild.id, "enabled", true);
      return message.reply("AutoMod has been enabled.");
    }

    if (path === "disable") {
      await autoMod.setConfig(message.guild.id, "enabled", false);
      return message.reply("AutoMod has been disabled.");
    }

    if (path === "set") {
      if (!option) {
        return message.reply("Usage: ,automod set <invites|links|massmention|caps|nuke|modlog|staffrole> <value>");
      }

      if (["invites", "links", "massmention", "caps", "nuke"].includes(option)) {
        const bool = parseBoolean(value);
        if (bool === null) {
          return message.reply("Value must be yes/on/true or no/off/false.");
        }

        const keyMap: Record<string, keyof typeof config> = {
          invites: "deleteInvites",
          links: "deleteLinks",
          massmention: "deleteMassMentions",
          caps: "deleteCaps",
          nuke: "nukeProtection",
        };

        await autoMod.setConfig(message.guild.id, keyMap[option], bool);
        return message.reply(`Set ${option} to ${bool ? "enabled" : "disabled"}.`);
      }

      if (option === "modlog") {
        const channel = resolveChannel(message.guild, value);
        if (!channel || channel.type !== ChannelType.GuildText) {
          return message.reply("Provide a valid text channel mention or ID for modlog.");
        }

        await autoMod.setConfig(message.guild.id, "modLogChannelId", channel.id);
        return message.reply(`Mod log channel set to ${channel}.`);
      }

      if (option === "staffrole") {
        const role = resolveRole(message.guild, value);
        if (!role) {
          return message.reply("Provide a valid role mention, ID or name for staff role.");
        }

        await autoMod.setConfig(message.guild.id, "staffRoleId", role.id);
        return message.reply(`Staff role set to ${role.name}.`);
      }

      return message.reply("Unknown automod option. Valid options: invites, links, massmention, caps, nuke, modlog, staffrole.");
    }

    if (path === "bannedwords") {
      if (option === "list") {
        return message.reply(`Banned words: ${config.bannedWords.length ? config.bannedWords.join(", ") : "none"}`);
      }
      if (option === "reset") {
        await autoMod.setConfig(message.guild.id, "bannedWords", []);
        return message.reply("Cleared all banned words.");
      }
      if (option === "add") {
        if (!value) return message.reply("Provide a word to add.");
        const bannedWords = [...config.bannedWords, value.toLowerCase()];
        await autoMod.setConfig(message.guild.id, "bannedWords", [...new Set(bannedWords)]);
        return message.reply(`Added banned word: ${value}`);
      }
      if (option === "remove") {
        if (!value) return message.reply("Provide a word to remove.");
        const bannedWords = config.bannedWords.filter((word: string) => word !== value.toLowerCase());
        await autoMod.setConfig(message.guild.id, "bannedWords", bannedWords);
        return message.reply(`Removed banned word: ${value}`);
      }

      return message.reply("Usage: ,automod bannedwords <add|remove|list|reset> [word]");
    }

    if (path === "exceptions") {
      if (option === "list") {
        return message.reply(`Exception roles: ${config.exceptionRoleIds.length ? config.exceptionRoleIds.join(", ") : "none"}`);
      }
      if (option === "add") {
        const role = resolveRole(message.guild, value);
        if (!role) return message.reply("Provide a valid role to add to exceptions.");
        const list = [...new Set([...config.exceptionRoleIds, role.id])];
        await autoMod.setConfig(message.guild.id, "exceptionRoleIds", list);
        return message.reply(`Added ${role.name} to automod exceptions.`);
      }
      if (option === "remove") {
        const role = resolveRole(message.guild, value);
        if (!role) return message.reply("Provide a valid role to remove from exceptions.");
        const list = config.exceptionRoleIds.filter((id: string) => id !== role.id);
        await autoMod.setConfig(message.guild.id, "exceptionRoleIds", list);
        return message.reply(`Removed ${role.name} from automod exceptions.`);
      }

      return message.reply("Usage: ,automod exceptions <add|remove|list> <role>");
    }

    return message.reply("Usage: ,automod <status|enable|disable|set|bannedwords|exceptions>");
  },
};
