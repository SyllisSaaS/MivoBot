import { CommandDefinition } from "./commandTypes.js";

const parseBoolean = (value: string) => {
  const normalized = value?.toLowerCase?.();
  if (!normalized) return null;
  if (["yes", "true", "on", "enable", "enabled", "1"].includes(normalized)) return true;
  if (["no", "false", "off", "disable", "disabled", "0"].includes(normalized)) return false;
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

export const settingsCommand: CommandDefinition = {
  name: "settings",
  description: "Manage server configuration and moderation settings",
  permission: "MANAGE_GUILD",
  aliases: ["setting"],
  subcommands: [
    { name: "server", description: "View server configuration", usage: ",settings server", permission: "MANAGE_GUILD" },
    { name: "premiumrole", description: "Set the Premium Members role", usage: ",settings premiumrole <role>", permission: "MANAGE_GUILD" },
    { name: "dj", description: "Set the DJ role", usage: ",settings dj <role>", permission: "MANAGE_GUILD" },
    { name: "reset", description: "Reset moderation configuration", usage: ",settings reset", permission: "ADMINISTRATOR" },
    { name: "jailmsg", description: "Set a custom jail message", usage: ",settings jailmsg <message>", permission: "MANAGE_GUILD" },
    { name: "config", description: "View guild settings configuration", usage: ",settings config", permission: "MANAGE_GUILD" },
    { name: "autonick", description: "Set a join nickname", usage: ",settings autonick <nick>", permission: "MANAGE_GUILD" },
    { name: "baserole", description: "Set the base role for boost roles", usage: ",settings baserole <role>", permission: "MANAGE_GUILD" },
    { name: "jail", description: "Set the jail channel", usage: ",settings jail <channel>", permission: "MANAGE_GUILD" },
    { name: "muted", description: "Set the muted role", usage: ",settings muted <role>", permission: "MANAGE_GUILD" },
    { name: "joinlogs", description: "Set the join/leave log channel", usage: ",settings joinlogs <channel>", permission: "MANAGE_GUILD" },
    { name: "googlesafetylevel", description: "Enable or disable Google safety level", usage: ",settings googlesafetylevel <yes|no>", permission: "MANAGE_GUILD" },
    { name: "modlog", description: "Set moderation logs channel", usage: ",settings modlog <channel>", permission: "MANAGE_GUILD" },
    { name: "staff", description: "Manage staff roles", usage: ",settings staff <add|remove|list> [role]", permission: "MANAGE_GUILD" },
    { name: "autoplay", description: "Set autoplay behavior for music", usage: ",settings autoplay <on|off>", permission: "MANAGE_GUILD" },
  ],
  category:"Configuration",
  async execute({ client, message, args, subcommand, subcommandPath }) {
    if (!message.guild) {
      return message.reply("This command must be used in a server.");
    }

    const settings = client.settingsManager;
    const config = await settings.getConfig(message.guild.id);
    const action = subcommand?.name ?? "";
    const option = args[0]?.toLowerCase() ?? "";
    const value = args.slice(1).join(" ").trim();

    if (action === "server" || action === "config") {
      return message.reply(
        `Server settings:\n` +
        `Premium role: ${config.premiumRoleId ?? "none"}\n` +
        `DJ role: ${config.djRoleId ?? "none"}\n` +
        `Jail message: ${config.jailMsg ?? "none"}\n` +
        `Base role: ${config.baseRoleId ?? "none"}\n` +
        `Jail channel: ${config.jailChannelId ?? "none"}\n` +
        `Muted role: ${config.mutedRoleId ?? "none"}\n` +
        `Join logs: ${config.joinLogsChannelId ?? "none"}\n` +
        `Mod log: ${config.modLogChannelId ?? "none"}\n` +
        `Staff roles: ${config.staffRoleIds.length ? config.staffRoleIds.map((id: string) => `<@&${id}>`).join(", ") : "none"}\n` +
        `Autoplay: ${config.autoplay === undefined ? "unset" : config.autoplay ? "on" : "off"}\n` +
        `Auto nickname: ${config.autoNick ?? "none"}`
      );
    }

    if (action === "reset") {
      await settings.setConfig(message.guild.id, "premiumRoleId", undefined);
      await settings.setConfig(message.guild.id, "djRoleId", undefined);
      await settings.setConfig(message.guild.id, "jailMsg", undefined);
      await settings.setConfig(message.guild.id, "baseRoleId", undefined);
      await settings.setConfig(message.guild.id, "jailChannelId", undefined);
      await settings.setConfig(message.guild.id, "mutedRoleId", undefined);
      await settings.setConfig(message.guild.id, "joinLogsChannelId", undefined);
      await settings.setConfig(message.guild.id, "googleSafetyLevel", undefined);
      await settings.setConfig(message.guild.id, "modLogChannelId", undefined);
      await settings.setConfig(message.guild.id, "staffRoleIds", []);
      await settings.setConfig(message.guild.id, "autoplay", undefined);
      await settings.setConfig(message.guild.id, "autoNick", undefined);
      return message.reply("All server settings have been reset.");
    }

    const role = resolveRole(message.guild, value);
    const channel = resolveChannel(message.guild, value);

    switch (action) {
      case "premiumrole":
        if (!role) return message.reply("Provide a valid role mention, ID, or name.");
        await settings.setConfig(message.guild.id, "premiumRoleId", role.id);
        return message.reply(`Premium role set to ${role.name}.`);
      case "dj":
        if (!role) return message.reply("Provide a valid role mention, ID, or name.");
        await settings.setConfig(message.guild.id, "djRoleId", role.id);
        return message.reply(`DJ role set to ${role.name}.`);
      case "jailmsg":
        if (!value) return message.reply("Provide a jail message.");
        await settings.setConfig(message.guild.id, "jailMsg", value);
        return message.reply("Jail message updated.");
      case "baserole":
        if (!role) return message.reply("Provide a valid base role.");
        await settings.setConfig(message.guild.id, "baseRoleId", role.id);
        return message.reply(`Base role set to ${role.name}.`);
      case "jail":
        if (!channel) return message.reply("Provide a valid channel.");
        await settings.setConfig(message.guild.id, "jailChannelId", channel.id);
        return message.reply(`Jail channel set to ${channel}.`);
      case "muted":
        if (!role) return message.reply("Provide a valid muted role.");
        await settings.setConfig(message.guild.id, "mutedRoleId", role.id);
        return message.reply(`Muted role set to ${role.name}.`);
      case "joinlogs":
        if (!channel) return message.reply("Provide a valid channel.");
        await settings.setConfig(message.guild.id, "joinLogsChannelId", channel.id);
        return message.reply(`Join logs channel set to ${channel}.`);
      case "autonick":
        if (!value) return message.reply("Provide a nickname template.");
        await settings.setConfig(message.guild.id, "autoNick", value);
        return message.reply(`Auto nickname template set to: ${value}`);
      case "googlesafetylevel": {
        const flag = parseBoolean(value);
        if (flag === null) return message.reply("Provide yes or no.");
        await settings.setConfig(message.guild.id, "googleSafetyLevel", flag);
        return message.reply(`Google safety level ${flag ? "enabled" : "disabled"}.`);
      }
      case "modlog":
        if (!channel) return message.reply("Provide a valid channel.");
        await settings.setConfig(message.guild.id, "modLogChannelId", channel.id);
        return message.reply(`Moderation log channel set to ${channel}.`);
      case "staff": {
        if (option === "list") {
          return message.reply(`Staff roles: ${config.staffRoleIds.length ? config.staffRoleIds.map((id: string) => `<@&${id}>`).join(", ") : "none"}`);
        }
        if (option === "add") {
          if (!role) return message.reply("Provide a valid role to add.");
          const list = [...new Set([...config.staffRoleIds, role.id])];
          await settings.setConfig(message.guild.id, "staffRoleIds", list);
          return message.reply(`${role.name} added to staff roles.`);
        }
        if (option === "remove") {
          if (!role) return message.reply("Provide a valid role to remove.");
          const list = config.staffRoleIds.filter((id: string) => id !== role.id);
          await settings.setConfig(message.guild.id, "staffRoleIds", list);
          return message.reply(`${role.name} removed from staff roles.`);
        }
        return message.reply("Usage: ,settings staff <add|remove|list> [role]");
      }
      case "autoplay": {
        const flag = parseBoolean(value);
        if (flag === null) return message.reply("Provide on or off.");
        await settings.setConfig(message.guild.id, "autoplay", flag);
        return message.reply(`Autoplay ${flag ? "enabled" : "disabled"}.`);
      }
      default:
        return message.reply("Usage: ,settings <server|premiumrole|dj|reset|jailmsg|config|autonick|baserole|jail|muted|joinlogs|googlesafetylevel|modlog|staff|autoplay>");
    }
  },
};
