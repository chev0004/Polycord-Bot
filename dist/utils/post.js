import { ComponentType, ContainerBuilder, MessageFlags, resolveColor, TextDisplayBuilder, } from "discord.js";
import { Colors } from "../constants/Colors.js";
export const postMessage = (text) => ({
    flags: MessageFlags.IsComponentsV2,
    allowedMentions: { parse: [] },
    components: [
        new ContainerBuilder()
            .setAccentColor(resolveColor(Colors.polycord))
            .addTextDisplayComponents(new TextDisplayBuilder().setContent(text)),
    ],
});
export const postText = (message) => {
    const [container] = message.components;
    if (container?.type !== ComponentType.Container)
        return null;
    const [display] = container.components;
    return display?.type === ComponentType.TextDisplay ? display.content : null;
};
