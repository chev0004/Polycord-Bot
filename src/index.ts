import "dotenv/config";

import {
  ActivityType,
  Client,
  GatewayIntentBits,
  type Interaction,
} from "discord.js";
import { config, isTestInstance } from "./config/env.js";
import CommandHandler, {
  type HandlerOptions,
} from "./handlers/commandHandler.js";
import InteractionHandler from "./handlers/interactionHandler.js";
import ListenerHandler from "./handlers/listenerHandler.js";
import { verifyCardLogin } from "./profile/lookup.js";
import { cardRenderer } from "./profile/renderer.js";
import { errorMessage } from "./utils/errorMessage.js";
import { checkPersistence } from "./utils/persistenceMarker.js";
import { polycordFetch } from "./utils/polycord.js";

const DISCORD_TOKEN: string = config.tokens.discord;

const discordClient = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
  ],
  presence: {
    activities: isTestInstance
      ? []
      : [{ name: "/profile | polycord.net", type: ActivityType.Custom }],
  },
});

const sharedOptions: HandlerOptions = {
  DISCORD_TOKEN,
};

const commandHandler = new CommandHandler(discordClient, sharedOptions);
const listenerHandler = new ListenerHandler(discordClient, sharedOptions);
const interactionHandler = new InteractionHandler(discordClient, sharedOptions);

(async () => {
  await commandHandler.loadCommands();
  await commandHandler.registerCommands();
  await listenerHandler.loadListeners();
  await interactionHandler.loadInteractions();
})();

discordClient.once("clientReady", async (client: Client<true>) => {
  console.log(`Logged in as ${client.user.tag}! Bot is ready.`);
  await checkPersistence().catch((error) =>
    console.error("Persistence check failed:", errorMessage(error)),
  );
  const health = await polycordFetch("/api/bot/health").catch(() => null);
  console.log(
    health?.ok
      ? "Polycord accepted the bot key."
      : `Polycord health check failed (${health?.status ?? "unreachable"}).`,
  );
});

discordClient.on("interactionCreate", async (interaction: Interaction) => {
  if (interaction.isCommand() || interaction.isContextMenuCommand()) {
    await commandHandler.handleInteraction(interaction);
  } else if (interaction.isMessageComponent() || interaction.isModalSubmit()) {
    await interactionHandler.handleInteraction(interaction);
  }
});

discordClient.on("error", (error) => {
  console.error("Client error:", errorMessage(error));
});

process.on("unhandledRejection", (error) => {
  console.error("Unhandled rejection:", errorMessage(error));
});

const cardsReady = config.card.fast
  ? Promise.all([verifyCardLogin(), cardRenderer.start()]).then(
      ([, warmed]) => {
        console.log(
          `Fast profile cards active, renderer warm in ${warmed} ms.`,
        );
      },
    )
  : Promise.resolve();

cardsReady
  .then(() => discordClient.login(DISCORD_TOKEN))
  .catch((error: unknown) => {
    console.error("Fast profile cards are not ready:", errorMessage(error));
    process.exit(1);
  });
