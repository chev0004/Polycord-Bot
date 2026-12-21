import { MessageFlags } from "discord.js";
import { switches } from "../../../profile/switches.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";

export default createCommand(
  "trace",
  "Switch the /profile timings on or off",
  async (interaction) => {
    switches.trace = interaction.options.getBoolean("on", true);
    await interaction.reply({
      content: `trace is ${switches.trace ? "on" : "off"}.`,
      flags: MessageFlags.Ephemeral,
    });
  },
  {
    ownerOnly: true,
    inHouse: true,
    setup: (builder) => {
      builder.addBooleanOption((option) =>
        option
          .setName("on")
          .setDescription("Turn trace on or off")
          .setRequired(true),
      );
      return builder;
    },
  },
);
