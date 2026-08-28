import { CommandDefinition } from "./commandTypes.js";

export const prefixCommand: CommandDefinition = {
  name: "prefix",
  description: "Manage command prefixes for servers and users",
  permission: "ADMINISTRATOR",
  aliases: ["prefixes"],
  subcommands: [
    {
      name: "view",
      description: "View the current effective command prefix",
      usage: ",prefix view",
      permission: "NONE",
    },
    {
      name: "set",
      description: "Set a custom prefix for this guild",
      usage: ",prefix set <prefix>",
      permission: "ADMINISTRATOR",
    },
    {
      name: "remove",
      aliases: ["reset"],
      description: "Remove the guild-specific command prefix",
      usage: ",prefix remove",
      permission: "ADMINISTRATOR",
    },
    {
      name: "self",
      description: "Set a personal prefix across all servers",
      usage: ",prefix self <prefix>",
      permission: "NONE",
    },
  ],
  category:"Configuration",
  async execute({ client, message, args, subcommand }) {
    if (!subcommand) {
      return message.reply(`Usage: ,prefix <view|set|remove|self>`);
    }

    if (!message.guild) {
      return message.reply("This command must be used in a server.");
    }

    const action = subcommand.name;
    if (action === "view") {
      const prefix = client.prefixManager.getEffectivePrefix(message.guild.id, message.author.id);
      return message.reply(`Current effective prefix is **${prefix}**`);
    }

    const value = args.join(" ").trim();
    if (action === "set") {
      if (!value) return message.reply("Please provide a prefix to set.");
      await client.prefixManager.setGuildPrefix(message.guild.id, value);
      return message.reply(`Guild prefix set to **${value}**`);
    }

    if (action === "remove") {
      await client.prefixManager.clearGuildPrefix(message.guild.id);
      return message.reply("Guild prefix removed. Default prefix is **,**");
    }

    if (action === "self") {
      if (!value) return message.reply("Please provide a personal prefix to set.");
      await client.prefixManager.setUserPrefix(message.author.id, value);
      return message.reply(`Your personal prefix is now **${value}**`);
    }

    return message.reply(`Usage: ,prefix <view|set|remove|self>`);
  },
};
