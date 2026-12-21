import { MessageFlags } from "discord.js";
import { switches } from "../../profile/switches.js";
import { createCommand } from "./commandBuilder.js";

export const createSwitchCommand = (
  name: keyof typeof switches,
  description: string,
) =>
  createCommand(
    name,
    description,
    async (interaction) => {
      switches[name] = interaction.options.getBoolean("on", true);
      await interaction.reply({
        content: `${name} is ${switches[name] ? "on" : "off"}.`,
        flags: MessageFlags.Ephemeral,
      });
    },
    {
      ownerOnly: true,
      testOnly: true,
      setup: (builder) => {
        builder.addBooleanOption((option) =>
          option
            .setName("on")
            .setDescription(`Turn ${name} on or off`)
            .setRequired(true),
        );
        return builder;
      },
    },
  );
