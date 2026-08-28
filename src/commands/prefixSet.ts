import { CommandDefinition, CommandContext } from "./commandTypes.js";

export const prefixSetCommand: CommandDefinition = {
  name: "prefix",
  description: "Set the server command prefix",
  permission: "ADMINISTRATOR",
  aliases: [],
  subcommands: [
    {
      name: "set",
      description: "Set command prefix for the server",
      usage: ",prefix set <prefix>",
      permission: "ADMINISTRATOR",
    },
    {
      name: "remove",
      description: "Remove the server-specific command prefix",
      usage: ",prefix remove",
      permission: "ADMINISTRATOR",
      aliases: ["reset"],
    },
    {
      name: "self",
      description: "Set your personal prefix across all servers",
      usage: ",prefix self <prefix>",
      permission: "NONE",
    },
  ],
  async execute({ client, message, args, subcommand }: CommandContext) {
    if (!subcommand) {
      return message.reply(`Usage: ,prefix <view|set|self|remove>`);
    }

    const option = subcommand.name;

    if (option === "set") {
      const prefix = args[0];
      if (!prefix) return message.reply("Provide a prefix to set.");
      client.prefixManager.setGuildPrefix(message.guild!.id, prefix);
      return message.reply(`Guild prefix set to **${prefix}**`);
    }

    if (option === "remove") {
      client.prefixManager.clearGuildPrefix(message.guild!.id);
      return message.reply("Guild prefix removed. Default prefix is ,");
    }

    if (option === "self") {
      const prefix = args[0];
      if (!prefix) return message.reply("Provide a prefix to set.");
      client.prefixManager.setUserPrefix(message.author.id, prefix);
      return message.reply(`Your personal prefix is now **${prefix}**`);
    }

    return message.reply(`Usage: ,prefix <view|set|self|remove>`);
  },
};
