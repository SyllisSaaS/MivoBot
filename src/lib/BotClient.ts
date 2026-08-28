import { Client, ClientOptions, GatewayIntentBits, Partials } from "discord.js";
import { commands } from "../commands/commands.js";
import { CommandHandler } from "./CommandHandler.js";
import { PrefixManager } from "./PrefixManager.js";
import { PermissionResolver } from "./PermissionResolver.js";
import { StateStore } from "./StateStore.js";
import { AutoModManager } from "./AutoModManager.js";
import { TicketManager } from "./TicketManager.js";
import { SettingsManager } from "./SettingsManager.js";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class BotClient extends Client {
  public prefixManager: PrefixManager;
  public permissionResolver = new PermissionResolver();
  public handler: CommandHandler;
  public store: StateStore;
  public autoModManager: AutoModManager;
  public ticketManager: TicketManager;
  public settingsManager: SettingsManager;

  constructor(options: ClientOptions) {
    super(options);
    this.store = new StateStore(join(__dirname, "../../data/state.json"));
    this.prefixManager = new PrefixManager(this.store);
    this.autoModManager = new AutoModManager(this.store, this);
    this.ticketManager = new TicketManager(this.store, this);
    this.settingsManager = new SettingsManager(this.store);
    this.handler = new CommandHandler(this, commands);
  }

  public async start(token: string) {
    await this.store.init();
    this.registerEvents();
    try {
      await this.login(token);
    } catch (err: any) {
      // Provide a clear, actionable message when Discord rejects requested intents
      if (err?.message?.includes?.("Used disallowed intents")) {
        console.error("Login failed: Discord rejected one or more requested privileged intents.");
        console.error("Open the Developer Portal → your application → Bot and enable 'Message Content Intent' and 'Server Members Intent'.");
        console.error("Alternatively, remove 'GatewayIntentBits.MessageContent' and/or 'GatewayIntentBits.GuildMembers' from src/index.ts for limited local testing.");
      }
      throw err;
    }
  }

  private registerEvents() {
    this.once("ready", () => {
      console.log(`Logged in as ${this.user?.tag}`);
    });

    this.on("messageCreate", async message => {
      if (!message.guild || message.author.bot) return;
      const prefix = this.prefixManager.getEffectivePrefix(message.guild.id, message.author.id);
      if (!message.content.startsWith(prefix)) return;

      const handled = await this.autoModManager.handleMessage(message);
      if (handled) return;

      await this.handler.handle(message, prefix).catch((error: unknown) => {
        console.error("Command handler error:", error);
      });
    });

    this.on("guildAuditLogEntryCreate", async (entry, guild) => {
      await this.autoModManager.handleGuildAction(guild, entry.executor?.id ?? null, entry.action.toString());
    });
  }
}
