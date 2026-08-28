# Discord Bot Launcher

This repository contains a TypeScript Discord bot using `discord.js` v14.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the environment example and add your bot token:
   ```bash
   cp .env.example .env
   ```

3. Open `.env` and set your token:
   ```env
   DISCORD_TOKEN=your-bot-token-here
   ```

## Running Locally

Use this command to run the bot on your laptop:
```bash
npm run dev
```

The bot will load and connect to Discord using the token from `.env`.

## Testing in a Discord Server

1. Create a test server on Discord.
2. Create a bot in the Discord Developer Portal.
3. Add the bot to your test server with these OAuth2 scopes:
   - `bot`
   - `applications.commands`
4. Grant the bot these permissions when inviting:
   - `Send Messages`
   - `Manage Messages`
   - `Manage Channels`
   - `View Channels`
   - `Read Message History`
   - `Manage Roles`
   - `Manage Webhooks`
5. Start the bot locally with `npm run dev`.
6. In your test server, use the default prefix `,` to run commands like:
   - `,help`
   - `,ticket create My issue`
   - `,settings config`
   - `,automod status`

## Notes

- Data is stored in `data/state.json`.
- If you add or edit commands, restart the bot.
