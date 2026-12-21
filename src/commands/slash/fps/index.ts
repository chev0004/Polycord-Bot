import { MessageFlags } from "discord.js";
import { saveSwitches, switches } from "../../../profile/switches.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";

export default createCommand(
  "fps",
  "Set the frame rate /profile animations are drawn at",
  async (interaction) => {
    switches.fps = interaction.options.getInteger("rate", true);
    await saveSwitches();
    await interaction.reply({
      content: `fps is ${switches.fps}.`,
      flags: MessageFlags.Ephemeral,
    });
  },
  {
    ownerOnly: true,
    inHouse: true,
    setup: (builder) => {
      builder.addIntegerOption((option) =>
        option
          .setName("rate")
          .setDescription("Frames per second")
          .setRequired(true)
          .addChoices({ name: "25", value: 25 }, { name: "60", value: 60 }),
      );
      return builder;
    },
  },
);
