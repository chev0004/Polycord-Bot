import { render } from "./render.js";
import { startTimer } from "./timing.js";
const LAYOUTS = [
    "classic",
    "rank",
    "split",
    "photo",
    "bleed",
    "diagonal",
    "exchange-pass",
    "split-flap",
    "metal",
    "orbit",
    "now-playing",
    "greeting",
    "mirror",
    "watermark",
    "character-select",
];
const SCRIPT_SAMPLES = [
    "ع",
    "Ա",
    "অ",
    "ᐃ",
    "अ",
    "አ",
    "ა",
    "અ",
    "ਅ",
    "א",
    "ಅ",
    "ក",
    "ກ",
    "അ",
    "က",
    "ଅ",
    "අ",
    "அ",
    "అ",
    "ހ",
    "ก",
    "ཀ",
    "ꀀ",
];
const synthetic = (extra) => ({
    profileId: "warmup",
    discordUserId: "0",
    displayName: "Warm Up",
    discordUsername: "warmup",
    avatarUrl: null,
    premiumGrantedUntil: null,
    discordSupporterRole: true,
    discordPaidUntil: null,
    discordAppSubscribed: false,
    discordAppUntil: null,
    allowAnonymousCopy: true,
    displayTimezone: true,
    displayAvailability: true,
    primaryLanguage: "en",
    targetLanguage: "es",
    proficiencyLevel: "intermediate",
    targetLanguages: [{ language: "es", level: "intermediate" }],
    tags: ["Cooking", "Travel"],
    country: "US",
    timezone: "America/New_York",
    availability: "flexible",
    availabilityDays: "weekdays",
    availabilityFrom: "18:00",
    availabilityTo: "22:00",
    availabilityAnyTime: false,
    cardColor: null,
    customGradientFrom: null,
    customGradientTo: null,
    accentOverride: null,
    discordCard: null,
    ...extra,
});
export const warmup = async () => {
    const elapsed = startTimer();
    const targets = [
        { language: "es", level: "intermediate" },
        { language: "ja", level: "beginner" },
    ];
    for (const layout of LAYOUTS) {
        await render(synthetic({ discordCard: layout }));
        await render(synthetic({ discordCard: layout, targetLanguages: targets }));
    }
    for (const sample of SCRIPT_SAMPLES)
        await render(synthetic({ displayName: `Warm ${sample}` }));
    return elapsed();
};
