import { CommandDefinition } from "../commandTypes.js";

export const prefixRemoveCommand: CommandDefinition = {
  name: "prefix",
  description: "Remove the server prefix",
  permission: "ADMINISTRATOR",
  aliases: [],
  subcommands: [
    {
      name: "remove",
      description: "Remove the command prefix for the server",
      usage: ",prefix remove",
      permission: "ADMINISTRATOR",
    },
  ],
  async execute({ client, message, subcommand }) {
    if (!subcommand || subcommand.name !== "remove") {
      return message.reply(`Usage: ,prefix remove`);
    }

    client.prefixManager.clearGuildPrefix(message.guild!.id);
    return message.reply("Guild prefix removed. Default prefix is ,");
  },
};
