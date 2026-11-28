import "dotenv/config";

import { Client, GatewayIntentBits, type Interaction } from "discord.js";
import { config } from "./config/env.js";
import CommandHandler, {
  type HandlerOptions,
} from "./handlers/commandHandler.js";
import InteractionHandler from "./handlers/interactionHandler.js";
import ListenerHandler from "./handlers/listenerHandler.js";

const DISCORD_TOKEN: string = config.tokens.discord;

const discordClient = new Client({
  intents: [GatewayIntentBits.Guilds],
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

discordClient.once("clientReady", (client: Client<true>) => {
  console.log(`Logged in as ${client.user.tag}! Bot is ready.`);
});

discordClient.on("interactionCreate", async (interaction: Interaction) => {
  if (interaction.isCommand() || interaction.isContextMenuCommand()) {
    commandHandler.handleInteraction(interaction);
  } else if (interaction.isMessageComponent() || interaction.isModalSubmit()) {
    interactionHandler.handleInteraction(interaction);
  }
});

discordClient.login(DISCORD_TOKEN);
