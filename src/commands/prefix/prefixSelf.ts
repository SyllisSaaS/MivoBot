import { CommandDefinition } from "../commandTypes.js";

export const prefixSelfCommand: CommandDefinition = {
  name: "prefix",
  description: "Set your personal prefix across all servers",
  permission: "NONE",
  aliases: [],
  subcommands: [
    {
      name: "self",
      description: "Set a personal prefix across all servers",
      usage: ",prefix self <prefix>",
      permission: "NONE",
    },
  ],
  async execute({ client, message, args, subcommand }) {
    if (!subcommand || subcommand.name !== "self") {
      return message.reply(`Usage: ,prefix self <prefix>`);
    }

    const prefix = args[0];
    if (!prefix) return message.reply("Provide a prefix to set.");

    client.prefixManager.setUserPrefix(message.author.id, prefix);
    return message.reply(`Your personal prefix is now **${prefix}**`);
  },
};
