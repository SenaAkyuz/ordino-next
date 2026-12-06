#!/usr/bin/env node
// Gunluk Google siralama takibi (DataForSEO SERP API).
//
// seo/keywords.csv'deki her kelime icin Google'da ilk 100 sonucu ceker,
// theordino.com'un sirasini ve siralanan URL'yi seo/rankings.csv'ye ekler.
//
// Gerekli env: DATAFORSEO_LOGIN, DATAFORSEO_PASSWORD
// Calistirma:  node scripts/rank-check.mjs
// Maliyet: kelime basina bir "live" SERP istegi (DataForSEO fiyat listesine bakin).

import { readFileSync, appendFileSync, existsSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DOMAIN = "theordino.com";
const MARKETS = {
  tr: { location_code: 2792, language_code: "tr" }, // Turkiye
  uk: { location_code: 2826, language_code: "en" }, // Birlesik Krallik
};

const { DATAFORSEO_LOGIN: login, DATAFORSEO_PASSWORD: password } = process.env;
if (!login || !password) {
  console.error("DATAFORSEO_LOGIN ve DATAFORSEO_PASSWORD tanimli degil.");
  process.exit(1);
}
const auth = "Basic " + Buffer.from(`${login}:${password}`).toString("base64");

const rows = readFileSync(resolve(root, "seo/keywords.csv"), "utf8")
  .trim()
  .split("\n")
  .slice(1)
  .map((line) => {
    const [keyword, cluster, target_url, market] = line.split(",");
    return { keyword, cluster, target_url, market: market || "tr" };
  });

const outPath = resolve(root, "seo/rankings.csv");
if (!existsSync(outPath)) {
  writeFileSync(outPath, "date,keyword,market,position,ranking_url,target_url\n");
}
const date = new Date().toISOString().slice(0, 10);
const csv = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v);

let found = 0;
for (const row of rows) {
  const market = MARKETS[row.market] ?? MARKETS.tr;
  const res = await fetch(
    "https://api.dataforseo.com/v3/serp/google/organic/live/regular",
    {
      method: "POST",
      headers: { Authorization: auth, "Content-Type": "application/json" },
      body: JSON.stringify([{ keyword: row.keyword, depth: 100, ...market }]),
    },
  );
  const json = await res.json();
  const items = json?.tasks?.[0]?.result?.[0]?.items ?? [];
  const hit = items.find(
    (i) => i.type === "organic" && String(i.domain || "").endsWith(DOMAIN),
  );
  const position = hit ? hit.rank_group : "";
  if (hit) found++;
  appendFileSync(
    outPath,
    [date, row.keyword, row.market, position, hit?.url ?? "", row.target_url]
      .map(csv)
      .join(",") + "\n",
  );
  console.log(`${row.keyword.padEnd(45)} ${position || "-"}`);
}
console.log(`\n${rows.length} kelime, ${found} tanesinde ilk 100'deyiz.`);
