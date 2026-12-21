import { MessageFlags } from "discord.js";
import { saveSwitches, switches } from "../../profile/switches.js";
import { createCommand } from "./commandBuilder.js";

export const createSwitchCommand = (
  name: "trace" | "cache",
  description: string,
) =>
  createCommand(
    name,
    description,
    async (interaction) => {
      switches[name] = interaction.options.getBoolean("on", true);
      await saveSwitches();
      await interaction.reply({
        content: `${name} is ${switches[name] ? "on" : "off"}.`,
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
            .setDescription(`Turn ${name} on or off`)
            .setRequired(true),
        );
        return builder;
      },
    },
  );
