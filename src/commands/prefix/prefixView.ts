import { CommandDefinition } from "../commandTypes.js";

export const prefixViewCommand: CommandDefinition = {
  name: "prefix",
  description: "View or configure command prefixes",
  permission: "MANAGE_GUILD",
  aliases: ["prefixes"],
  subcommands: [
    {
      name: "view",
      description: "View the current guild prefix",
      usage: ",prefix view",
      permission: "NONE",
    },
  ],
  async execute({ client, message, args, subcommand, subcommandPath }) {
    if (!subcommand || subcommand.name !== "view") {
      return message.reply(`Usage: ,prefix view`);
    }

    const prefix = client.prefixManager.getEffectivePrefix(message.guild!.id, message.author.id);
    return message.reply(`Current effective prefix is **${prefix}**`);
  },
};

