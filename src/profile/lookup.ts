import { readFile } from "node:fs/promises";
import { Pool } from "pg";
import { config } from "../config/env.js";
import { errorMessage } from "../utils/errorMessage.js";
import { startTimer } from "./timing.js";

export type CardLookup = Record<string, unknown> & { profileId: string };

const certificate = await readFile(
  new URL("../../assets/card/supabaseCa.json", import.meta.url),
  "utf8",
).then((text) => JSON.parse(text) as string);

const connection = (() => {
  const url = new URL(config.card.databaseUrl ?? "postgresql://unused");
  for (const key of ["ssl", "sslmode", "sslcert", "sslkey", "sslrootcert"])
    url.searchParams.delete(key);
  return url;
})();

const pool = new Pool({
  connectionString: connection.href,
  max: 4,
  connectionTimeoutMillis: 1500,
  query_timeout: 1500,
  idleTimeoutMillis: 600_000,
  keepAlive: true,
  ssl: ["localhost", "127.0.0.1", "[::1]"].includes(connection.hostname)
    ? false
    : {
        rejectUnauthorized: true,
        ...(connection.hostname.endsWith(".pooler.supabase.com") && {
          ca: certificate,
        }),
      },
});

pool.on("error", (error) => {
  console.error("Card database connection lost:", errorMessage(error));
});

const query = async (id: string) => {
  const waited = startTimer();
  const client = await pool.connect();
  const wait = waited();
  const queried = startTimer();
  try {
    const { rows } = await client.query<{ card: CardLookup | null }>(
      "select bot_card.profile_card($1) as card",
      [id],
    );
    client.release();
    return { card: rows[0]?.card ?? null, wait, sql: queried() };
  } catch (error) {
    client.release(true);
    throw error;
  }
};

export const lookupProfile = async (id: string) => {
  try {
    return await query(id);
  } catch (error) {
    console.error("Card lookup retrying:", errorMessage(error));
    return query(id);
  }
};

export const changedProfiles = async (since: Date) => {
  const { rows } = await pool.query<{ id: string }>(
    "select bot_card.changed_profiles($1) as id",
    [since],
  );
  return rows.map((row) => row.id);
};

export const verifyCardLogin = async () => {
  const { rows } = await pool.query<{ ok: boolean; reads: boolean }>(
    `select pg_has_role(current_user, 'bot_card_reader', 'member') as ok,
      has_table_privilege(current_user, 'public.users', 'select') as reads`,
  );
  if (!rows[0]?.ok || rows[0].reads)
    throw new Error("The card login is not restricted to bot_card_reader.");
  await lookupProfile("0");
};
