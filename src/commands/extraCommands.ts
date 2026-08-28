import { CommandDefinition, CommandContext } from "./commandTypes.js";

const placeholderExecute = async ({ message, command, subcommand, subcommandPath }: CommandContext) => {
  if (!subcommand) {
    const options = command.subcommands?.map(sub => sub.name).join(" | ");
    return message.reply(
      options
        ? `Usage: ,${command.name} <${options}>`
        : `Usage: ,${command.name}`
    );
  }

  const commandPath = [command.name, ...subcommandPath].join(" ");
  return message.reply(
    `Placeholder for command: \`${commandPath}\`
Usage: ${subcommand.usage}`
  );
};

const simplePlaceholderExecute = async ({ message, command }: CommandContext) => {
  return message.reply(`Placeholder for command: ,${command.name}`);
};

export const extraCommands: CommandDefinition[] = [
  {
    name: "boosts",
    description: "Set up boost messages in one or multiple channels",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "view", description: "View a boost message for a channel", usage: ",boosts view <channel>", permission: "MANAGE_GUILD" },
      { name: "variables", description: "View all available variables for boost messages", usage: ",boosts variables", permission: "MANAGE_GUILD" },
      { name: "add", description: "Add a boost message to a channel", usage: ",boosts add <channel> <message>", permission: "MANAGE_GUILD" },
      { name: "list", description: "View all boost messages", usage: ",boosts list", permission: "MANAGE_GUILD" },
      { name: "remove", description: "Remove a boost message from a channel", usage: ",boosts remove <channel>", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "alias",
    description: "Create your own shortcuts for commands",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "remove", description: "Remove an alias for a command", usage: ",alias remove <shortcut>", permission: "MANAGE_GUILD" },
      { name: "reset", description: "Reset every alias for all commands", usage: ",alias reset", permission: "MANAGE_GUILD" },
      { name: "add", description: "Create an alias for a command", usage: ",alias add <shortcut> <command>", permission: "MANAGE_GUILD" },
      { name: "list", description: "List every alias for all commands", usage: ",alias list", permission: "MANAGE_GUILD" },
      { name: "removeall", description: "Remove an alias for a command", usage: ",alias removeall <command>", permission: "MANAGE_GUILD" },
      { name: "view", description: "View command execution for an alias", usage: ",alias view <shortcut>", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "stickymessage",
    description: "Set up sticky messages in one or multiple channels",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "list", description: "View all sticky messages", usage: ",stickymessage list", permission: "MANAGE_GUILD" },
      { name: "remove", description: "Remove a sticky message from a channel", usage: ",stickymessage remove <channel>", permission: "MANAGE_GUILD" },
      { name: "view", description: "View the sticky message for a channel", usage: ",stickymessage view <channel>", permission: "MANAGE_GUILD" },
      { name: "add", description: "Add a sticky message to a channel", usage: ",stickymessage add <channel> <message>", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "welcome",
    description: "Set up a welcome message in one or multiple channels",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "view", description: "View welcome message for a channel", usage: ",welcome view <channel>", permission: "MANAGE_GUILD" },
      { name: "variables", description: "View all available variables for welcome messages", usage: ",welcome variables", permission: "MANAGE_GUILD" },
      { name: "remove", description: "Remove a welcome message from a channel", usage: ",welcome remove <channel>", permission: "MANAGE_GUILD" },
      { name: "list", description: "View all welcome messages", usage: ",welcome list", permission: "MANAGE_GUILD" },
      { name: "add", description: "Add a welcome message for a channel", usage: ",welcome add <channel> <message>", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "goodbye",
    description: "Set up a goodbye message in one or multiple channels",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "variables", description: "View all available variables for goodbye messages", usage: ",goodbye variables", permission: "MANAGE_GUILD" },
      { name: "add", description: "Add a goodbye message for a channel", usage: ",goodbye add <channel> <message>", permission: "MANAGE_GUILD" },
      { name: "view", description: "View goodbye message for a channel", usage: ",goodbye view <channel>", permission: "MANAGE_GUILD" },
      { name: "remove", description: "Remove a goodbye message from a channel", usage: ",goodbye remove <channel>", permission: "MANAGE_GUILD" },
      { name: "list", description: "View all goodbye messages", usage: ",goodbye list", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "imgonly",
    description: "Set up image + caption only channels",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "add", description: "Set a gallery channel", usage: ",imgonly add <channel>", permission: "MANAGE_GUILD" },
      { name: "list", description: "View all gallery channels", usage: ",imgonly list", permission: "MANAGE_GUILD" },
      { name: "remove", description: "Remove a gallery channel", usage: ",imgonly remove <channel>", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "invoke",
    description: "Change punishment messages for DM or command response",
    permission: "MANAGE_GUILD",
    subcommands: [
      {
        name: "unmute",
        description: "Change unmute messages",
        usage: ",invoke unmute <dm|message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          {
            name: "dm",
            description: "Change unmute message for Direct Messages",
            usage: ",invoke unmute dm <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              {
                name: "view",
                description: "View the unmute message for Direct Messages",
                usage: ",invoke unmute dm view",
                permission: "MANAGE_GUILD",
              },
            ],
          },
          {
            name: "message",
            description: "Change unmute message for command response",
            usage: ",invoke unmute message <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              {
                name: "view",
                description: "View the unmute message for command response",
                usage: ",invoke unmute message view",
                permission: "MANAGE_GUILD",
              },
            ],
          },
        ],
      },
      {
        name: "kick",
        description: "Change kick messages",
        usage: ",invoke kick <dm|message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          {
            name: "message",
            description: "Change kick message for command response",
            usage: ",invoke kick message <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              {
                name: "view",
                description: "View the kick message for command response",
                usage: ",invoke kick message view",
                permission: "MANAGE_GUILD",
              },
            ],
          },
          {
            name: "dm",
            description: "Change kick message for Direct Messages",
            usage: ",invoke kick dm <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              {
                name: "view",
                description: "View the kick message for Direct Messages",
                usage: ",invoke kick dm view",
                permission: "MANAGE_GUILD",
              },
            ],
          },
        ],
      },
      {
        name: "tempban",
        description: "Change tempban messages",
        usage: ",invoke tempban <dm|message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          {
            name: "dm",
            description: "Change tempban message for Direct Messages",
            usage: ",invoke tempban dm <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the tempban message for Direct Messages", usage: ",invoke tempban dm view", permission: "MANAGE_GUILD" },
            ],
          },
          {
            name: "message",
            description: "Change tempban message for command response",
            usage: ",invoke tempban message <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the tempban message for command response", usage: ",invoke tempban message view", permission: "MANAGE_GUILD" },
            ],
          },
        ],
      },
      {
        name: "unban",
        description: "Change unban messages",
        usage: ",invoke unban <dm|message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          {
            name: "dm",
            description: "Change unban message for Direct Messages",
            usage: ",invoke unban dm <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the unban message for Direct Messages", usage: ",invoke unban dm view", permission: "MANAGE_GUILD" },
            ],
          },
          {
            name: "message",
            description: "Change unban message for command response",
            usage: ",invoke unban message <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the unban message for command response", usage: ",invoke unban message view", permission: "MANAGE_GUILD" },
            ],
          },
        ],
      },
      {
        name: "softban",
        description: "Change softban messages",
        usage: ",invoke softban <dm|message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          {
            name: "dm",
            description: "Change softban message for Direct Messages",
            usage: ",invoke softban dm <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the softban message for Direct Messages", usage: ",invoke softban dm view", permission: "MANAGE_GUILD" },
            ],
          },
          {
            name: "message",
            description: "Change softban message for command response",
            usage: ",invoke softban message <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the softban message for command response", usage: ",invoke softban message view", permission: "MANAGE_GUILD" },
            ],
          },
        ],
      },
      {
        name: "jail",
        description: "Change jail messages",
        usage: ",invoke jail <dm|message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          {
            name: "dm",
            description: "Change jail message for Direct Messages",
            usage: ",invoke jail dm <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the jail message for Direct Messages", usage: ",invoke jail dm view", permission: "MANAGE_GUILD" },
            ],
          },
          {
            name: "message",
            description: "Change jail message for command response",
            usage: ",invoke jail message <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the jail message for command response", usage: ",invoke jail message view", permission: "MANAGE_GUILD" },
            ],
          },
        ],
      },
      {
        name: "untimeout",
        description: "Change untimeout messages",
        usage: ",invoke untimeout <dm|message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          {
            name: "dm",
            description: "Change untimeout message for Direct Messages",
            usage: ",invoke untimeout dm <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the untimeout message for Direct Messages", usage: ",invoke untimeout dm view", permission: "MANAGE_GUILD" },
            ],
          },
          {
            name: "message",
            description: "Change untimeout message for command response",
            usage: ",invoke untimeout message <message>",
            permission: "MANAGE_GUILD",
            subcommands: [
              { name: "view", description: "View the untimeout message for command response", usage: ",invoke untimeout message view", permission: "MANAGE_GUILD" },
            ],
          },
        ],
      },
      {
        name: "iunmute",
        description: "Change internal unmute messages",
        usage: ",invoke iunmute <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change iunmute message for command response", usage: ",invoke iunmute message <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the iunmute message for command response", usage: ",invoke iunmute message view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "mute",
        description: "Change mute messages",
        usage: ",invoke mute <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change mute message for command response", usage: ",invoke mute message <message>", permission: "MANAGE_GUILD" },
          { name: "dm", description: "Change mute message for Direct Messages", usage: ",invoke mute dm <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the mute message for command response", usage: ",invoke mute message view", permission: "MANAGE_GUILD" },
          { name: "dmview", description: "View the mute message for Direct Messages", usage: ",invoke mute dm view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "ban",
        description: "Change ban messages",
        usage: ",invoke ban <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change ban message for command response", usage: ",invoke ban message <message>", permission: "MANAGE_GUILD" },
          { name: "dm", description: "Change ban message for Direct Messages", usage: ",invoke ban dm <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the ban message for command response", usage: ",invoke ban message view", permission: "MANAGE_GUILD" },
          { name: "dmview", description: "View the ban message for Direct Messages", usage: ",invoke ban dm view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "imute",
        description: "Change imute messages",
        usage: ",invoke imute <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change imute message for command response", usage: ",invoke imute message <message>", permission: "MANAGE_GUILD" },
          { name: "dm", description: "Change imute message for Direct Messages", usage: ",invoke imute dm <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the imute message for command response", usage: ",invoke imute message view", permission: "MANAGE_GUILD" },
          { name: "dmview", description: "View the imute message for Direct Messages", usage: ",invoke imute dm view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "unjail",
        description: "Change unjail messages",
        usage: ",invoke unjail <dm|message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change unjail message for command response", usage: ",invoke unjail message <message>", permission: "MANAGE_GUILD" },
          { name: "dm", description: "Change unjail message for Direct Messages", usage: ",invoke unjail dm <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the unjail message for command response", usage: ",invoke unjail message view", permission: "MANAGE_GUILD" },
          { name: "dmview", description: "View the unjail message for Direct Messages", usage: ",invoke unjail dm view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "warn",
        description: "Change warn messages",
        usage: ",invoke warn <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change warn message for command response", usage: ",invoke warn message <message>", permission: "MANAGE_GUILD" },
          { name: "dm", description: "Change warn message for Direct Messages", usage: ",invoke warn dm <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the warn message for command response", usage: ",invoke warn message view", permission: "MANAGE_GUILD" },
          { name: "dmview", description: "View the warn message for Direct Messages", usage: ",invoke warn dm view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "rmute",
        description: "Change rmute messages",
        usage: ",invoke rmute <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change rmute message for command response", usage: ",invoke rmute message <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the rmute message for command response", usage: ",invoke rmute message view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "runmute",
        description: "Change runmute messages",
        usage: ",invoke runmute <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change runmute message for command response", usage: ",invoke runmute message <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the runmute message for command response", usage: ",invoke runmute message view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "hardban",
        description: "Change hardban messages",
        usage: ",invoke hardban <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "message", description: "Change hardban message for command response", usage: ",invoke hardban message <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the hardban message for command response", usage: ",invoke hardban message view", permission: "MANAGE_GUILD" },
        ],
      },
      {
        name: "timeout",
        description: "Change timeout messages",
        usage: ",invoke timeout <message>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "dm", description: "Change timeout message for Direct Messages", usage: ",invoke timeout dm <message>", permission: "MANAGE_GUILD" },
          { name: "message", description: "Change timeout message for command response", usage: ",invoke timeout message <message>", permission: "MANAGE_GUILD" },
          { name: "view", description: "View the timeout message for command response", usage: ",invoke timeout message view", permission: "MANAGE_GUILD" },
          { name: "dmview", description: "View the timeout message for Direct Messages", usage: ",invoke timeout dm view", permission: "MANAGE_GUILD" },
        ],
      },
    ],
    execute: placeholderExecute,
  },
  {
    name: "filter",
    description: "View a variety of options to help clean chat",
    permission: "MANAGE_CHANNELS",
    subcommands: [
      {
        name: "invites",
        description: "Delete any message that contains a server link",
        usage: ",filter invites <setting>",
        permission: "MANAGE_CHANNELS",
        subcommands: [
          {
            name: "exempt",
            description: "Exempt roles from the invite filter",
            usage: ",filter invites exempt <role>",
            permission: "MANAGE_CHANNELS",
            subcommands: [
              { name: "list", description: "View list of roles exempted from invites filter", usage: ",filter invites exempt list", permission: "MANAGE_CHANNELS" },
            ],
          },
        ],
      },
      {
        name: "massmention",
        description: "Delete any message exceeding the threshold for user mentions",
        usage: ",filter massmention <setting>",
        permission: "MANAGE_CHANNELS",
        subcommands: [
          {
            name: "exempt",
            description: "Exempt roles from the mass mention filter",
            usage: ",filter massmention exempt <role>",
            permission: "MANAGE_CHANNELS",
            subcommands: [
              { name: "list", description: "View roles exempted from massmention filter", usage: ",filter massmention exempt list", permission: "MANAGE_CHANNELS" },
            ],
          },
        ],
      },
      {
        name: "spoilers",
        description: "Delete any message exceeding the threshold for spoilers",
        usage: ",filter spoilers <setting>",
        permission: "MANAGE_CHANNELS",
        subcommands: [
          {
            name: "exempt",
            description: "Exempt roles from the spoilers filter",
            usage: ",filter spoilers exempt <role>",
            permission: "MANAGE_CHANNELS",
            subcommands: [
              { name: "list", description: "View roles exempted from spoilers filter", usage: ",filter spoilers exempt list", permission: "MANAGE_CHANNELS" },
            ],
          },
        ],
      },
      {
        name: "links",
        description: "Delete any message that contains a link",
        usage: ",filter links <setting>",
        permission: "MANAGE_CHANNELS",
        subcommands: [
          {
            name: "exempt",
            description: "Exempt roles from the links filter",
            usage: ",filter links exempt <role>",
            permission: "MANAGE_CHANNELS",
            subcommands: [
              { name: "list", description: "View roles exempted from links filter", usage: ",filter links exempt list", permission: "MANAGE_CHANNELS" },
            ],
          },
          { name: "whitelist", description: "Whitelist links from the links filter", usage: ",filter links whitelist <channel|url>", permission: "MANAGE_CHANNELS" },
        ],
      },
      { name: "regex", description: "Add or remove a regex pattern", usage: ",filter regex <pattern>", permission: "MANAGE_GUILD" },
      {
        name: "emoji",
        description: "Delete any message exceeding the threshold for emojis",
        usage: ",filter emoji <setting>",
        permission: "MANAGE_CHANNELS",
        subcommands: [
          {
            name: "exempt",
            description: "Exempt roles from the emoji filter",
            usage: ",filter emoji exempt <role>",
            permission: "MANAGE_CHANNELS",
            subcommands: [
              { name: "list", description: "View roles exempted from emoji filter", usage: ",filter emoji exempt list", permission: "MANAGE_CHANNELS" },
            ],
          },
        ],
      },
      { name: "word", description: "Add a filtered word", usage: ",filter add <word>", permission: "MANAGE_GUILD" },
      { name: "migrate", description: "Migrate filtered words to Discord Automod", usage: ",filter word migrate", permission: "MANAGE_GUILD" },
      { name: "exempt", description: "Exempt roles from the word filter", usage: ",filter exempt <role>", permission: "MANAGE_CHANNELS" },
      { name: "remove", description: "Remove a filtered word", usage: ",filter remove <word>", permission: "MANAGE_GUILD" },
      { name: "reset", description: "Reset all legacy filtered words", usage: ",filter reset", permission: "MANAGE_GUILD" },
      { name: "list", description: "List filtered words in guild", usage: ",filter list", permission: "MANAGE_CHANNELS" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "autoresponder",
    description: "Set up automatic replies to messages matching a trigger",
    permission: "MANAGE_CHANNELS",
    subcommands: [
      { name: "list", description: "View auto-reply triggers in guild", usage: ",autoresponder list", permission: "MANAGE_CHANNELS" },
      { name: "list tickets", description: "View ticket auto-reply triggers in guild", usage: ",autoresponder list tickets", permission: "MANAGE_CHANNELS" },
      { name: "remove", description: "Remove a reply for a trigger word", usage: ",autoresponder remove <trigger>", permission: "MANAGE_CHANNELS" },
      {
        name: "role",
        description: "Assign or remove roles on messages matching a trigger",
        usage: ",autoresponder role <add|remove> <role> <trigger>",
        permission: "MANAGE_CHANNELS",
        subcommands: [
          { name: "add", description: "Add a role to be given when an autoresponder is triggered", usage: ",autoresponder role add <role> <trigger>", permission: "MANAGE_CHANNELS" },
          { name: "add list", description: "View roles assigned upon messages matching a trigger", usage: ",autoresponder role add list <trigger>", permission: "MANAGE_CHANNELS" },
          { name: "remove", description: "Add a role to be removed when an autoresponder is triggered", usage: ",autoresponder role remove <role> <trigger>", permission: "MANAGE_CHANNELS" },
          { name: "remove list", description: "View roles removed upon messages matching a trigger", usage: ",autoresponder role remove list <trigger>", permission: "MANAGE_CHANNELS" },
        ],
      },
      { name: "variables", description: "View a list of available variables", usage: ",autoresponder variables", permission: "MANAGE_CHANNELS" },
      { name: "update", description: "Update a reply for a trigger word", usage: ",autoresponder update <args>", permission: "MANAGE_CHANNELS" },
      {
        name: "exclusive",
        description: "Toggle exclusive access for an autoresponder to a role or channel",
        usage: ",autoresponder exclusive <role|channel> <trigger>",
        permission: "MANAGE_CHANNELS",
        subcommands: [
          { name: "list", description: "View exclusive access list for a trigger", usage: ",autoresponder exclusive list <trigger>", permission: "MANAGE_CHANNELS" },
        ],
      },
      { name: "add", description: "Create a reply for a trigger word", usage: ",autoresponder add <args>", permission: "MANAGE_CHANNELS" },
      { name: "reset", description: "Remove every auto response", usage: ",autoresponder reset", permission: "MANAGE_CHANNELS" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "pagination",
    description: "Set up multiple embeds on one message",
    permission: "MANAGE_MESSAGES",
    subcommands: [
      { name: "remove", description: "Remove a page from a pagination embed", usage: ",pagination remove <messageLink> <id>", permission: "MANAGE_MESSAGES" },
      { name: "add", description: "Add a page to a pagination embed", usage: ",pagination add <messageLink> <embedCode>", permission: "MANAGE_MESSAGES" },
      { name: "list", description: "View all existing pagination embeds", usage: ",pagination list", permission: "MANAGE_MESSAGES" },
      { name: "set", description: "Set up an existing embed to be paginated", usage: ",pagination set <messageLink>", permission: "MANAGE_MESSAGES" },
      { name: "delete", description: "Delete a pagination embed entirely", usage: ",pagination delete <messageLink>", permission: "MANAGE_MESSAGES" },
      { name: "reset", description: "Remove every existing pagination in guild", usage: ",pagination reset", permission: "ADMINISTRATOR" },
      { name: "restorereactions", description: "Restore reactions to an existing pagination", usage: ",pagination restorereactions <messageLink>", permission: "MANAGE_MESSAGES" },
      { name: "update", description: "Update an existing page on a pagination embed", usage: ",pagination update <messageLink> <id> <embedCode>", permission: "MANAGE_MESSAGES" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "enablecommand",
    description: "Enable a previously disabled command in a channel",
    permission: "MANAGE_CHANNELS",
    subcommands: [
      { name: "all", description: "Enable a command in every channel", usage: ",enablecommand all <command>", permission: "MANAGE_CHANNELS" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "copydisabled",
    description: "Copy disabled modules, events, filters and commands to another channel",
    permission: "MANAGE_CHANNELS",
    execute: simplePlaceholderExecute,
  },
  {
    name: "disablecommand",
    description: "Disable a command in a channel",
    permission: "MANAGE_CHANNELS",
    subcommands: [
      { name: "list", description: "View a list of disabled commands in guild", usage: ",disablecommand list", permission: "MANAGE_CHANNELS" },
      { name: "all", description: "Disable a command in every channel", usage: ",disablecommand all <command>", permission: "MANAGE_CHANNELS" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "enableevent",
    description: "Enable a bot event in a channel",
    permission: "MANAGE_CHANNELS",
    subcommands: [
      { name: "all", description: "Enable a bot event in every channel", usage: ",enableevent all <event>", permission: "MANAGE_CHANNELS" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "disableevent",
    description: "Disable a bot event in a channel",
    permission: "MANAGE_CHANNELS",
    subcommands: [
      { name: "list", description: "View a list of disabled bot events in guild", usage: ",disableevent list", permission: "MANAGE_CHANNELS" },
      { name: "all", description: "Disable a bot event in every channel", usage: ",disableevent all <event>", permission: "MANAGE_CHANNELS" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "enablemodule",
    description: "Enable a module in a channel",
    permission: "NONE",
    subcommands: [
      { name: "all", description: "Enable a module in every channel", usage: ",enablemodule all <module>", permission: "MANAGE_CHANNELS" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "disablemodule",
    description: "Disable a module in a channel",
    permission: "MANAGE_CHANNELS",
    subcommands: [
      { name: "list", description: "View a list of disabled modules in guild", usage: ",disablemodule list", permission: "MANAGE_CHANNELS" },
      { name: "all", description: "Disable a module in every channel", usage: ",disablemodule all <module>", permission: "MANAGE_CHANNELS" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "ignore",
    description: "Ignore a member or channel from bot actions",
    permission: "ADMINISTRATOR",
    subcommands: [
      { name: "remove", description: "Remove ignoring for a member or channel", usage: ",ignore remove <member|channel>", permission: "ADMINISTRATOR" },
      { name: "add", description: "Ignore a member or channel", usage: ",ignore add <member|channel>", permission: "ADMINISTRATOR" },
      { name: "list", description: "View a list of ignored members or channels", usage: ",ignore list", permission: "ADMINISTRATOR" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "seticon",
    description: "Set a new guild icon",
    permission: "MANAGE_GUILD",
    execute: simplePlaceholderExecute,
  },
  {
    name: "setsplashbackground",
    description: "Set a new guild splash background",
    permission: "MANAGE_GUILD",
    execute: simplePlaceholderExecute,
  },
  {
    name: "setbanner",
    description: "Set a new guild banner",
    permission: "MANAGE_GUILD",
    execute: simplePlaceholderExecute,
  },
  {
    name: "unpin",
    description: "Unpin a message",
    permission: "MANAGE_MESSAGES",
    execute: simplePlaceholderExecute,
  },
  {
    name: "pin",
    description: "Pin the most recent message or by URL",
    permission: "MANAGE_MESSAGES",
    execute: simplePlaceholderExecute,
  },
  {
    name: "firstmessage",
    description: "Get a link for the first message in a channel",
    permission: "NONE",
    execute: simplePlaceholderExecute,
  },
  {
    name: "pins",
    description: "Manage the pin archival system",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "config", description: "View the pin archival config", usage: ",pins config", permission: "MANAGE_GUILD" },
      { name: "set", description: "Enable or disable the pin archival system", usage: ",pins set <option>", permission: "MANAGE_GUILD" },
      { name: "reset", description: "Reset the pin archival config", usage: ",pins reset", permission: "MANAGE_GUILD" },
      { name: "archive", description: "Archive the pins in the current channel", usage: ",pins archive", permission: "MANAGE_GUILD" },
      { name: "unpin", description: "Enable or disable the unpinning of messages during archival", usage: ",pins unpin <option>", permission: "MANAGE_GUILD" },
      { name: "channel", description: "Set the pin archival channel", usage: ",pins channel <channel>", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "webhook",
    description: "Set up webhooks in your server",
    permission: "MANAGE_WEBHOOKS",
    subcommands: [
      { name: "edit", description: "Send message to existing channel webhook", usage: ",webhook edit <messageLink> <message|embed code>", permission: "MANAGE_WEBHOOKS" },
      { name: "lock", description: "Lock your webhook from being accessed by others", usage: ",webhook lock <identifier>", permission: "MANAGE_WEBHOOKS" },
      { name: "delete", description: "Delete webhook for a channel", usage: ",webhook delete <identifier>", permission: "MANAGE_WEBHOOKS" },
      { name: "unlock", description: "Unlock your webhook from being accessed by others", usage: ",webhook unlock <identifier>", permission: "MANAGE_WEBHOOKS" },
      { name: "send", description: "Send message to existing channel webhook", usage: ",webhook send <identifier> <message|embed code>", permission: "MANAGE_WEBHOOKS" },
      { name: "create", description: "Create webhook to forward messages to", usage: ",webhook create <name>", permission: "MANAGE_WEBHOOKS" },
      { name: "list", description: "List all available webhooks in the server", usage: ",webhook list", permission: "NONE" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "fakepermissions",
    description: "Set up fake permissions for a role through the bot",
    permission: "SERVER_OWNER",
    subcommands: [
      { name: "add", description: "Grant a fake permission to a role", usage: ",fakepermissions add <role> <permission>", permission: "SERVER_OWNER" },
      { name: "remove", description: "Remove a fake permission from a role", usage: ",fakepermissions remove <role> <permission>", permission: "SERVER_OWNER" },
      { name: "reset", description: "Reset all fake permissions", usage: ",fakepermissions reset", permission: "SERVER_OWNER" },
      { name: "list", description: "List all fake permissions", usage: ",fakepermissions list <role>", permission: "SERVER_OWNER" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "extractstickers",
    description: "Send all of your server's stickers in a zip file",
    permission: "ADMINISTRATOR",
    execute: simplePlaceholderExecute,
  },
  {
    name: "extractemotes",
    description: "Send all of your server's emojis in a zip file",
    permission: "ADMINISTRATOR",
    execute: simplePlaceholderExecute,
  },
  {
    name: "reposter",
    description: "Manage, enable or disable social media reposting",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "embed", description: "Enable or disable embed attached to media", usage: ",reposter embed <option>", permission: "MANAGE_GUILD" },
      { name: "strict", description: "Enable or disable matching links throughout messages", usage: ",reposter strict <option>", permission: "MANAGE_GUILD" },
      { name: "suppress", description: "Enable or disable suppression of context links", usage: ",reposter suppress <option>", permission: "MANAGE_GUILD" },
      { name: "delete", description: "Enable or disable deletion of social media links", usage: ",reposter delete <option>", permission: "MANAGE_GUILD" },
      { name: "prefix", description: "Enable or disable bleed prefix for reposting", usage: ",reposter prefix <option>", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "suggest",
    description: "Suggest a new idea or feature to server staff",
    permission: "NONE",
    subcommands: [
      { name: "reactions", description: "Set custom reactions for new suggestions", usage: ",suggest reactions <upvote> <downvote>", permission: "MANAGE_CHANNELS" },
      { name: "consider", description: "Change a suggestion status to In Consideration", usage: ",suggest consider <id>", permission: "STAFF_ONLY" },
      { name: "progress", description: "Change a suggestion status to In Progress", usage: ",suggest progress <id>", permission: "STAFF_ONLY" },
      { name: "config", description: "View suggestion system configuration", usage: ",suggest config", permission: "MANAGE_CHANNELS" },
      { name: "threads", description: "Create a thread along with the suggestion message", usage: ",suggest threads <setting>", permission: "MANAGE_CHANNELS" },
      { name: "reply", description: "Reply to a suggestion", usage: ",suggest reply <id> <comment>", permission: "STAFF_ONLY" },
      { name: "lock", description: "Disable suggestions system", usage: ",suggest lock", permission: "MANAGE_CHANNELS" },
      { name: "deny", description: "Change a suggestion status to Denied", usage: ",suggest deny <id>", permission: "STAFF_ONLY" },
      {
        name: "ignore",
        description: "Prevent members or roles from creating suggestions",
        usage: ",suggest ignore <member|role>",
        permission: "MANAGE_CHANNELS",
        subcommands: [
          { name: "list", description: "List all ignored members or roles", usage: ",suggest ignore list", permission: "MANAGE_CHANNELS" },
        ],
      },
      { name: "unlock", description: "Enable suggestions system", usage: ",suggest unlock", permission: "MANAGE_CHANNELS" },
      { name: "review", description: "Enable or disable review of suggestions before displayed publicly", usage: ",suggest review <setting>", permission: "MANAGE_CHANNELS" },
      { name: "review channel", description: "Set the review channel for suggestions that require approval", usage: ",suggest review channel <channel>", permission: "MANAGE_CHANNELS" },
      { name: "approve", description: "Change a suggestion status to Approved", usage: ",suggest approve <id>", permission: "STAFF_ONLY" },
      { name: "set", description: "Set the channel for new suggestions", usage: ",suggest set <channel>", permission: "MANAGE_CHANNELS" },
      { name: "reset", description: "Change a suggestion status to Pending", usage: ",suggest reset <id>", permission: "STAFF_ONLY" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "customize",
    description: "Customize the bot's server appearance",
    permission: "SERVER_OWNER",
    subcommands: [
      { name: "banner", description: "Customize the bot's server banner", usage: ",customize banner <url>", permission: "SERVER_OWNER" },
      { name: "bio", description: "Customize the bot's server bio", usage: ",customize bio <text>", permission: "SERVER_OWNER" },
      { name: "avatar", description: "Customize the bot's server avatar", usage: ",customize avatar <url>", permission: "SERVER_OWNER" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "badge",
    description: "Reward members for setting the guild tag",
    permission: "MANAGE_GUILD",
    subcommands: [
      { name: "channel", description: "Set an award channel for new guild tag members", usage: ",badge channel <channel>", permission: "MANAGE_GUILD" },
      {
        name: "role",
        description: "Award members for applying the guild tag",
        usage: ",badge role <setting>",
        permission: "MANAGE_GUILD",
        subcommands: [
          { name: "add", description: "Add a role to the award list", usage: ",badge role add <role>", permission: "MANAGE_GUILD" },
          { name: "remove", description: "Remove a role from the award list", usage: ",badge role remove <role>", permission: "MANAGE_GUILD" },
          { name: "list", description: "List all roles that can be awarded", usage: ",badge role list", permission: "MANAGE_GUILD" },
        ],
      },
      { name: "sync", description: "Sync guild tag member roles", usage: ",badge sync", permission: "MANAGE_GUILD" },
      { name: "message", description: "Set an award message", usage: ",badge message <message>", permission: "MANAGE_GUILD" },
      { name: "message view", description: "View current award message", usage: ",badge message view", permission: "MANAGE_GUILD" },
    ],
    execute: placeholderExecute,
  },
  {
    name: "honeypot",
    description: "Set up a bait channel to catch spammers",
    permission: "ADMINISTRATOR",
    subcommands: [
      { name: "list", description: "List all honey pot channels", usage: ",honeypot list", permission: "ADMINISTRATOR" },
      { name: "remove", description: "Remove a honey pot channel", usage: ",honeypot remove <channel>", permission: "ADMINISTRATOR" },
      { name: "add", description: "Add a honey pot channel", usage: ",honeypot add <channel> <punishment>", permission: "ADMINISTRATOR" },
    ],
    execute: placeholderExecute,
  },
];
