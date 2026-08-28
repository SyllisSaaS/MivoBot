import { CommandDefinition } from "./commandTypes.js";

export const pingCommand: CommandDefinition = {
    name: "ping",
    description: "Check bot latency and responsiveness",
    permission: "NONE",
    aliases: ["pong"],
    subcommands: [],
    category: "Utility",

    async execute({ message }) {
        const sent = await message.reply("🏓 Pong! Checking latency...");

        const responseLatency =
            sent.createdTimestamp - message.createdTimestamp;

        const websocketLatency = message.client.ws.ping;

        await sent.edit(
            `🏓 **Pong!**\n` +
            `> Response latency: **${responseLatency}ms**\n` +
            `> WebSocket latency: **${websocketLatency}ms**`
        );
    },
}