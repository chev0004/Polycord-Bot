import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const lookup = (extra = {}) => ({
  profileId: "profile-visible",
  discordUserId: "111",
  displayName: "Alex Smith",
  discordUsername: "alex",
  avatarUrl: null,
  premiumGrantedUntil: null,
  discordSupporterRole: false,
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
  tags: ["Cooking", "Travel", "Hiking"],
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

export const environment = () => {
  Object.assign(process.env, {
    TOKEN: "test-token",
    CLIENT_ID: "1",
    GUILD_ID: "2",
    TEST_GUILD_ID: "2",
    OWNER_ID: "3",
    POLYCORD_URL: "https://staging.example.test",
    POLYCORD_BOT_KEY: "test-key",
    PROFILE_FAST: "true",
    CARD_DATABASE_URL: "postgresql://localhost/unused",
    PROFILE_CACHE_DIR: join(mkdtempSync(join(tmpdir(), "card-test-")), "cards"),
  });
};
