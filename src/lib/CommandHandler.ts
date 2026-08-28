import { EmbedBuilder, Message } from "discord.js";
import { CommandDefinition, CommandContext, SubcommandDefinition } from "../commands/commandTypes.js";
import { BotClient } from "./BotClient.js";

export class CommandHandler {
  constructor(private client: BotClient, private commands: CommandDefinition[]) {}

  public async handle(message: Message, prefix: string) {
    const raw = message.content.slice(prefix.length).trim();
    if (!raw.length) return;

    const tokens = raw.split(/\s+/);
    const commandName = tokens.shift()?.toLowerCase();
    if (!commandName) return;

    const command = this.commands.find(
      cmd => cmd.name === commandName || cmd.aliases?.includes(commandName)
    );
    if (!command) return;

    const subcommandPath: string[] = [];
    let subcommand: SubcommandDefinition | undefined;
    let currentSubcommands = command.subcommands ?? [];
    let remainingTokens = tokens;

    while (remainingTokens.length && currentSubcommands.length) {
      const nextName = remainingTokens[0].toLowerCase();
      const next = currentSubcommands.find(
        sub => sub.name === nextName || sub.aliases?.includes(nextName)
      );
      if (!next) break;

      subcommand = next;
      subcommandPath.push(next.name);
      remainingTokens = remainingTokens.slice(1);
      currentSubcommands = next.subcommands ?? [];
    }

    const args = remainingTokens;
    const permissionTarget = subcommand?.permission ?? command.permission;

    if (!this.client.permissionResolver.hasPermission(message, permissionTarget)) {
      await message.reply({ embeds: [
        new EmbedBuilder()
          .setTitle("Permission Denied")
          .setDescription("You do not have permission to use that command or subcommand.")
          .setColor(0xff0000)
          .setTimestamp(),
      ] });
      return;
    }

    const context: CommandContext = {
      client: this.client,
      message,
      args,
      command,
      subcommand,
      subcommandPath,
    };

    await command.execute(context);
  }
}
