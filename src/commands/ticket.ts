import { CommandDefinition } from "./commandTypes.js";

export const ticketCommand: CommandDefinition = {
  name: "ticket",
  description: "Manage support tickets in the server",
  permission: "MANAGE_GUILD",
  subcommands: [
    { name: "create", description: "Create a new support ticket", usage: ",ticket create <subject>", permission: "NONE" },
    { name: "close", description: "Close the current ticket", usage: ",ticket close", permission: "NONE" },
    { name: "status", description: "View ticket system configuration", usage: ",ticket status", permission: "NONE" },
    { name: "set", description: "Configure ticket settings", usage: ",ticket set <category|supportrole|transcript|staffrole> <value>", permission: "MANAGE_GUILD" }
  ],
  category: "Tickets",
  async execute({ client, message, args, subcommand, subcommandPath }) {
    if (!message.guild) return message.reply("This command must be used in a server.");

    const ticketManager = client.ticketManager;
    const config = await ticketManager.getConfig(message.guild.id);
    const action = subcommandPath.join(" ");
    const option = args[0]?.toLowerCase() ?? "";
    const value = args.slice(1).join(" ").trim();

    if (action === "create") {
      if (!value) return message.reply("Provide a subject for the ticket.");
      const ticketChannel = await ticketManager.createTicket(message, value);
      if (!ticketChannel) {
        return message.reply("Ticket creation failed. Check that ticketing is enabled and the bot has permission to create channels.");
      }
      return message.reply(`Ticket created: ${ticketChannel}`);
    }

    if (action === "close") {
      const closed = await ticketManager.closeTicket(message.channel.id, message.member);
      return message.reply(closed ? "Ticket closed successfully." : "Unable to close this ticket.");
    }

    if (action === "status") {
      return message.reply(
        `Ticket system is ${config.enabled ? "enabled" : "disabled"}.\n` +
        `Category: ${config.ticketCategoryId ?? "none"}\n` +
        `Support role: ${config.supportRoleId ?? "none"}\n` +
        `Staff role: ${config.staffRoleId ?? "none"}\n` +
        `Transcript channel: ${config.transcriptChannelId ?? "none"}`
      );
    }

    if (action === "set") {
      if (!option || !value) {
        return message.reply("Usage: ,ticket set <category|supportrole|transcript|staffrole> <value>");
      }

      const resolveEntity = (id: string) => {
        const mention = id.match(/<@&?(\d+)>|<#(\d+)>/);
        return mention?.[1] || mention?.[2] ? mention[1] ?? mention[2] : id;
      };

      const targetId = resolveEntity(value);
      if (!targetId) return message.reply("Provide a valid role or channel mention/ID.");

      if (option === "category") {
        await ticketManager.setConfig(message.guild.id, "ticketCategoryId", targetId);
        return message.reply(`Ticket category set to <#${targetId}>.`);
      }
      if (option === "supportrole") {
        await ticketManager.setConfig(message.guild.id, "supportRoleId", targetId);
        return message.reply(`Support role set to <@&${targetId}>.`);
      }
      if (option === "transcript") {
        await ticketManager.setConfig(message.guild.id, "transcriptChannelId", targetId);
        return message.reply(`Transcript channel set to <#${targetId}>.`);
      }
      if (option === "staffrole") {
        await ticketManager.setConfig(message.guild.id, "staffRoleId", targetId);
        return message.reply(`Ticket staff role set to <@&${targetId}>.`);
      }

      return message.reply("Valid ticket settings are category, supportrole, transcript, staffrole.");
    }

    return message.reply("Usage: ,ticket <create|close|status|set>");
  },
};
