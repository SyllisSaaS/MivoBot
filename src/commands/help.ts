import { EmbedBuilder } from "discord.js";
import type { CommandContext, CommandDefinition, SubcommandDefinition } from "./commandTypes.js";
import { commands } from "./commands.js";
import { createErrorEmbed, createInfoEmbed, splitEmbedField } from "../lib/EmbedUtils.js";

function formatSubcommands(
  subcommands: SubcommandDefinition[],
  prefix: string,
  commandPath: string
): string {
  const lines: string[] = [];

  function addSubcommands(
    subs: SubcommandDefinition[],
    parentPath: string,
    depth: number
  ) {
    for (const sub of subs) {
      const path = `${parentPath} ${sub.name}`;
      const usage = sub.usage || `${prefix}${path}`;
      const indent = "  ".repeat(depth);

      lines.push(`${indent}**\`${usage}\`** — ${sub.description}`);

      if (sub.subcommands?.length) {
        addSubcommands(sub.subcommands, path, depth + 1);
      }
    }
  }

  addSubcommands(subcommands, commandPath, 0);
  return lines.join("\n");
}

function findCommand(name: string): CommandDefinition | undefined {
  return commands.find(
    command =>
      command.name.toLowerCase() === name.toLowerCase() ||
      command.aliases?.some(alias => alias.toLowerCase() === name.toLowerCase())
  );
}

export const helpCommand: CommandDefinition = {
  name: "help",
  description: "Show available commands and usage information",
  permission: "NONE",
  aliases: ["commands", "h"],
  category: "Information",

  async execute({ client, message, args }: CommandContext) {
    const prefix = client?.prefixManager?.getEffectivePrefix(message.guild?.id ?? "", message.author.id) ?? ",";

    if (args.length > 0) {
      const command = findCommand(args[0]);

      if (!command) {
        return message.reply({ embeds: [createErrorEmbed(`I couldn't find a command called \`${args[0]}\`. Try \`${prefix}help\`.`)] });
      }

      let currentSubcommands = command.subcommands ?? [];
      let currentSubcommand: SubcommandDefinition | undefined;
      const path = [command.name];

      for (let i = 1; i < args.length; i++) {
        const name = args[i].toLowerCase();
        const found = currentSubcommands.find(
          sub =>
            sub.name.toLowerCase() === name ||
            sub.aliases?.some(alias => alias.toLowerCase() === name)
        );

        if (!found) break;

        currentSubcommand = found;
        path.push(found.name);
        currentSubcommands = found.subcommands ?? [];
      }

      const fullCommandName = path.join(" ");
      const embed = createInfoEmbed(
        `Mivo • ${fullCommandName}`,
        currentSubcommand?.description ?? command.description,
        `Use ${prefix}help for more commands`
      );

      embed.addFields({
        name: "Usage",
        value: `\`${currentSubcommand?.usage ?? `${prefix}${fullCommandName}`}\``,
        inline: false,
      });

      if (command.category) {
        embed.addFields({
          name: "Category",
          value: command.category,
          inline: true,
        });
      }

      if (command.aliases?.length && path.length === 1) {
        embed.addFields({
          name: "Aliases",
          value: command.aliases.map(alias => `\`${prefix}${alias}\``).join(", "),
          inline: true,
        });
      }

      if (currentSubcommands.length) {
        embed.addFields(splitEmbedField("Subcommands", formatSubcommands(currentSubcommands, prefix, fullCommandName), false));
      }

      if (message.guild?.iconURL()) {
        embed.setAuthor({ name: message.guild.name, iconURL: message.guild.iconURL() ?? undefined });
      }

      return message.reply({ embeds: [embed] });
    }

    const categories = new Map<string, CommandDefinition[]>();

    for (const command of commands) {
      const category = command.category ?? "Other";
      if (!categories.has(category)) {
        categories.set(category, []);
      }
      categories.get(category)!.push(command);
    }

    const embed = createInfoEmbed(
      "Mivo • Commands",
      `Use \`${prefix}help <command>\` for more information about a command.`,
      `${commands.length} commands available`
    );

    if (message.guild?.iconURL()) {
      embed.setAuthor({ name: message.guild.name, iconURL: message.guild.iconURL() ?? undefined });
    }

    for (const [category, categoryCommands] of categories) {
      const value = categoryCommands
        .map(cmd => `**\`${prefix}${cmd.name}\`** — ${cmd.description}`)
        .join("\n");

      embed.addFields(splitEmbedField(category, value, false));
    }

    return message.reply({ embeds: [embed] });
  },
};
