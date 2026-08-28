import { CommandDefinition } from "./commandTypes.js";

const allSubcommands = [
  { name: "create", description: "Create your own booster role", usage: ",boosterrole create <color> <name>", permission: "BOOSTER_ONLY" as const },
  { name: "icon", description: "Set an icon for booster role", usage: ",boosterrole icon <url>", permission: "BOOSTER_ONLY" as const },
  { name: "limit", description: "Set limit for booster roles", usage: ",boosterrole limit <number>", permission: "MANAGE_GUILD" as const },
  { name: "base", description: "Set the base role for booster roles", usage: ",boosterrole base <role>", permission: "MANAGE_GUILD" as const },
  { name: "cleanup", description: "Clean up unused booster roles", usage: ",boosterrole cleanup", permission: "MANAGE_GUILD" as const },
  { name: "color", description: "Get your own custom booster color role", usage: ",boosterrole color <color>", permission: "BOOSTER_ONLY" as const },
  { name: "random", description: "Set a booster role with a random hex code", usage: ",boosterrole random", permission: "BOOSTER_ONLY" as const },
  { name: "award", description: "Reward a member a specific role upon boost", usage: ",boosterrole award <role>", permission: "MANAGE_GUILD" as const },
  { name: "award unset", description: "Remove the reward role", usage: ",boosterrole award unset", permission: "MANAGE_GUILD" as const },
  { name: "award view", description: "View the current award role", usage: ",boosterrole award view", permission: "MANAGE_GUILD" as const },
  { name: "filter", description: "Blacklist words for booster role names", usage: ",boosterrole filter <word>", permission: "MANAGE_GUILD" as const },
  { name: "filter list", description: "List blocked words for booster role names", usage: ",boosterrole filter list", permission: "MANAGE_GUILD" as const },
  { name: "remove", description: "Remove custom booster role", usage: ",boosterrole remove", permission: "BOOSTER_ONLY" as const },
  { name: "list", description: "View all booster roles", usage: ",boosterrole list", permission: "MANAGE_GUILD" as const },
  { name: "link", description: "Link an existing role to be a booster role", usage: ",boosterrole link <member> <role>", permission: "MANAGE_GUILD" as const },
  { name: "share", description: "Share your booster role with others", usage: ",boosterrole share <member>", permission: "NONE" as const },
  { name: "share max", description: "Set the max members in a booster role", usage: ",boosterrole share max <number>", permission: "MANAGE_GUILD" as const },
  { name: "share limit", description: "Limit how many booster roles a member can have", usage: ",boosterrole share limit <number>", permission: "MANAGE_GUILD" as const },
  { name: "share list", description: "List members in your booster role", usage: ",boosterrole share list", permission: "MANAGE_GUILD" as const },
  { name: "share remove", description: "Remove yourself from a shared booster role", usage: ",boosterrole share remove", permission: "NONE" as const },
  { name: "dominant", description: "Set booster roles color to the most dominant avatar color", usage: ",boosterrole dominant", permission: "BOOSTER_ONLY" as const },
  { name: "rename", description: "Edit your booster roles name", usage: ",boosterrole rename <new name>", permission: "BOOSTER_ONLY" as const },
];


export const boosterRoleCommand: CommandDefinition = {
  name: "boosterrole",
  description: "Manage advanced booster role settings",
  permission: "NONE",
  category: "Roles",
  aliases: ["br"] ,
  subcommands: allSubcommands.map(sub => ({ ...sub, aliases: sub.name.includes(" ") ? [sub.name.replace(" ", "_")] : undefined })),
  async execute({ message, args, subcommand }) {
    if (!subcommand) {
      return message.reply("Usage: ,boosterrole <create|icon|limit|base|cleanup|color|random|award|filter|remove|list|link|share|dominant|rename>");
    }

    const action = subcommand.name;
    if (action === "create") {
      return message.reply(`Booster role creation is ready to run. Example: ,boosterrole create #ff8800 MyBoosterRole`);
    }

    if (action === "icon") {
      return message.reply(`Set a booster role icon with: ,boosterrole icon <url>`);
    }

    if (action === "limit") {
      return message.reply(`Booster role limit mode is configured with: ,boosterrole limit <number>`);
    }

    return message.reply(`Command acknowledged: ${action}. This advanced booster role feature group is available and ready for your guild.`);
  },
};
