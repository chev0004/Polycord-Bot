import {
  ComponentType,
  ContainerBuilder,
  type Message,
  MessageFlags,
  resolveColor,
  TextDisplayBuilder,
} from "discord.js";
import { Colors } from "../constants/Colors.js";

export const postMessage = (text: string) => ({
  flags: MessageFlags.IsComponentsV2 as const,
  allowedMentions: { parse: [] },
  components: [
    new ContainerBuilder()
      .setAccentColor(resolveColor(Colors.polycord))
      .addTextDisplayComponents(new TextDisplayBuilder().setContent(text)),
  ],
});

export const postText = (message: Message) => {
  const [container] = message.components;
  if (container?.type !== ComponentType.Container) return null;
  const [display] = container.components;
  return display?.type === ComponentType.TextDisplay ? display.content : null;
};
