import "dotenv/config";
import { GatewayIntentBits, Partials } from "discord.js";
import { BotClient } from "./lib/BotClient.js";

const token = process.env.DISCORD_TOKEN;

if (!token) {
  console.error("Missing DISCORD_TOKEN environment variable.");
  process.exit(1);
}

const client = new BotClient({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.Channel, Partials.Message, Partials.GuildMember],
});

client.start(token).catch(error => {
  console.error("Failed to start bot:", error);
  process.exit(1);
});
