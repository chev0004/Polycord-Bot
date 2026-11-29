import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  type HexColorString,
} from "discord.js";
import { config } from "../config/env.js";

export const polycordFetch = (path: string, init: RequestInit = {}) =>
  fetch(new URL(path, config.urls.polycord), {
    ...init,
    headers: { Authorization: `Bearer ${config.tokens.polycord}` },
  });

export const polycordUrl = (path: string) =>
  new URL(path, config.urls.polycord).toString();

export const polycordEmbed = (color: HexColorString) =>
  new EmbedBuilder()
    .setColor(color)
    .setAuthor({
      name: "Polycord",
      iconURL: polycordUrl("/icon-192.png"),
      url: polycordUrl("/"),
    })
    .setFooter({ text: new URL(config.urls.polycord).host });

export const polycordLink = (label: string, path: string) =>
  new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setStyle(ButtonStyle.Link)
      .setLabel(label)
      .setURL(polycordUrl(path)),
  );

export const polycordNotice = (
  color: HexColorString,
  title: string,
  description: string,
  link?: [label: string, path: string],
) => ({
  embeds: [polycordEmbed(color).setTitle(title).setDescription(description)],
  components: link ? [polycordLink(...link)] : [],
});
