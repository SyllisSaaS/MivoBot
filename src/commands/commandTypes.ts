import type { Message } from "discord.js";

export type PermissionKey =
  | "NONE"
  | "ADMINISTRATOR"
  | "MANAGE_GUILD"
  | "MANAGE_CHANNELS"
  | "MANAGE_MESSAGES"
  | "MANAGE_WEBHOOKS"
  | "BOOSTER_ONLY"
  | "STAFF_ONLY"
  | "SERVER_OWNER";

export interface SubcommandDefinition {
  name: string;
  description: string;
  usage: string;
  permission: PermissionKey;
  aliases?: string[];
  subcommands?: SubcommandDefinition[];
}

export interface CommandDefinition {
  name: string;
  description: string;
  permission: PermissionKey;
  category?: string;
  aliases?: string[];
  subcommands?: SubcommandDefinition[];
  execute(context: CommandContext): Promise<unknown>;
}

export interface CommandContext {
  client: any;
  message: Message;
  args: string[];
  command: CommandDefinition;
  subcommand?: SubcommandDefinition;
  subcommandPath: string[];
}
