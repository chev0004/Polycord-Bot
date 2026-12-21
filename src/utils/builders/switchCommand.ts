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
      switches[name] = interaction.options.getSubcommand() === "on";
      await interaction.reply({
        content: `${name} is ${switches[name] ? "on" : "off"}.`,
        flags: MessageFlags.Ephemeral,
      });
    },
    {
      ownerOnly: true,
      testOnly: true,
      setup: (builder) =>
        builder
          .addSubcommand((subcommand) =>
            subcommand.setName("on").setDescription(`Turn ${name} on`),
          )
          .addSubcommand((subcommand) =>
            subcommand.setName("off").setDescription(`Turn ${name} off`),
          ),
    },
  );
