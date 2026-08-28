import { CommandDefinition } from "./commandTypes.js";
import { prefixCommand } from "./prefix.js";
import { boosterRoleCommand } from "./boosterrole.js";
import { settingsCommand } from "./settings.js";
import { pingCommand } from "./ping.js";
import { helpCommand } from "./help.js";
import { automodCommand } from "./automod.js";
import { ticketCommand } from "./ticket.js";
import { extraCommands } from "./extraCommands.js";

export const commands: CommandDefinition[] = [
  helpCommand,
  pingCommand,
  prefixCommand,
  boosterRoleCommand,
  settingsCommand,
  automodCommand,
  ticketCommand,
  ...extraCommands,
];
