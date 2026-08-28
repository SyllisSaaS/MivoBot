import { EmbedBuilder, Colors, type APIEmbedField } from "discord.js";

const DEFAULT_COLOR = Colors.Blurple;
const ERROR_COLOR = Colors.Red;

export function createInfoEmbed(
  title: string,
  description: string,
  footer?: string
): EmbedBuilder {
  const embed = new EmbedBuilder()
    .setTitle(title)
    .setDescription(description)
    .setColor(DEFAULT_COLOR)
    .setTimestamp();

  if (footer) {
    embed.setFooter({ text: footer });
  }

  return embed;
}

export function createErrorEmbed(description: string, footer?: string): EmbedBuilder {
  const embed = new EmbedBuilder()
    .setTitle("Error")
    .setDescription(description)
    .setColor(ERROR_COLOR)
    .setTimestamp();

  if (footer) {
    embed.setFooter({ text: footer });
  }

  return embed;
}

export function splitEmbedField(
  name: string,
  value: string,
  inline = false,
  maxLength = 1000
): APIEmbedField[] {
  if (value.length <= maxLength) {
    return [{ name, value, inline }];
  }

  const lines = value.split("\n");
  const fields: APIEmbedField[] = [];
  let currentValue = "";
  let part = 1;

  for (const line of lines) {
    if (currentValue.length + line.length + 1 > maxLength) {
      fields.push({
        name: part === 1 ? name : `${name} • Continued`,
        value: currentValue.trimEnd(),
        inline,
      });
      currentValue = "";
      part++;
    }

    currentValue += `${line}\n`;
  }

  if (currentValue.trim().length > 0) {
    fields.push({
      name: part === 1 ? name : `${name} • Continued`,
      value: currentValue.trimEnd(),
      inline,
    });
  }

  return fields;
}
