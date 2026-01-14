import { drizzle } from "drizzle-orm/mysql2";
import { csRanks, boostServices } from "../drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

// FACEIT Ranks
const faceitRanks = [
  { name: "faceit_1", displayName: "FACEIT Level 1", order: 1 },
  { name: "faceit_2", displayName: "FACEIT Level 2", order: 2 },
  { name: "faceit_3", displayName: "FACEIT Level 3", order: 3 },
  { name: "faceit_4", displayName: "FACEIT Level 4", order: 4 },
  { name: "faceit_5", displayName: "FACEIT Level 5", order: 5 },
  { name: "faceit_6", displayName: "FACEIT Level 6", order: 6 },
  { name: "faceit_7", displayName: "FACEIT Level 7", order: 7 },
  { name: "faceit_8", displayName: "FACEIT Level 8", order: 8 },
  { name: "faceit_9", displayName: "FACEIT Level 9", order: 9 },
  { name: "faceit_10", displayName: "FACEIT Level 10", order: 10 },
];

// GamersClub Ranks
const gamersclubRanks = [
  { name: "gc_bronze", displayName: "GamersClub Bronze", order: 11 },
  { name: "gc_silver", displayName: "GamersClub Silver", order: 12 },
  { name: "gc_gold", displayName: "GamersClub Gold", order: 13 },
  { name: "gc_platinum", displayName: "GamersClub Platinum", order: 14 },
  { name: "gc_diamond", displayName: "GamersClub Diamond", order: 15 },
];

// Premier Ranks
const premierRanks = [
  { name: "premier_bronze", displayName: "Premier Bronze", order: 16 },
  { name: "premier_silver", displayName: "Premier Silver", order: 17 },
  { name: "premier_gold", displayName: "Premier Gold", order: 18 },
  { name: "premier_elite", displayName: "Premier Elite", order: 19 },
];

const allRanks = [...faceitRanks, ...gamersclubRanks, ...premierRanks];

// Boost Services
const boostServicesData = [
  // FACEIT Services
  {
    name: "FACEIT Level 1 → 5",
    description: "Boost rápido para Level 5 na FACEIT",
    fromRankId: 1,
    toRankId: 5,
    priceUsd: 2999, // $29.99
    estimatedDays: 5,
    active: 1,
  },
  {
    name: "FACEIT Level 5 → 8",
    description: "Boost intermediário para Level 8",
    fromRankId: 5,
    toRankId: 8,
    priceUsd: 4999, // $49.99
    estimatedDays: 7,
    active: 1,
  },
  {
    name: "FACEIT Level 8 → 10",
    description: "Boost elite para Level 10",
    fromRankId: 8,
    toRankId: 10,
    priceUsd: 7999, // $79.99
    estimatedDays: 10,
    active: 1,
  },

  // GamersClub Services
  {
    name: "GamersClub Bronze → Silver",
    description: "Boost inicial GamersClub",
    fromRankId: 11,
    toRankId: 12,
    priceUsd: 1999, // $19.99
    estimatedDays: 4,
    active: 1,
  },
  {
    name: "GamersClub Silver → Gold",
    description: "Boost intermediário GamersClub",
    fromRankId: 12,
    toRankId: 13,
    priceUsd: 3999, // $39.99
    estimatedDays: 6,
    active: 1,
  },
  {
    name: "GamersClub Gold → Diamond",
    description: "Boost elite GamersClub",
    fromRankId: 13,
    toRankId: 15,
    priceUsd: 6999, // $69.99
    estimatedDays: 8,
    active: 1,
  },

  // Premier Services
  {
    name: "Premier Bronze → Silver",
    description: "Boost inicial Premier",
    fromRankId: 16,
    toRankId: 17,
    priceUsd: 2499, // $24.99
    estimatedDays: 5,
    active: 1,
  },
  {
    name: "Premier Silver → Gold",
    description: "Boost intermediário Premier",
    fromRankId: 17,
    toRankId: 18,
    priceUsd: 4499, // $44.99
    estimatedDays: 7,
    active: 1,
  },
  {
    name: "Premier Gold → Elite",
    description: "Boost elite Premier",
    fromRankId: 18,
    toRankId: 19,
    priceUsd: 7499, // $74.99
    estimatedDays: 9,
    active: 1,
  },
];

async function seed() {
  try {
    console.log("🌱 Iniciando seed do banco de dados...");

    // Insert ranks
    console.log("📊 Inserindo ranks...");
    for (const rank of allRanks) {
      await db.insert(csRanks).values(rank).onDuplicateKeyUpdate({
        set: {
          displayName: rank.displayName,
          order: rank.order,
        },
      });
    }
    console.log(`✅ ${allRanks.length} ranks inseridos`);

    // Insert services
    console.log("🛍️ Inserindo serviços...");
    for (const service of boostServicesData) {
      await db.insert(boostServices).values(service).onDuplicateKeyUpdate({
        set: {
          name: service.name,
          description: service.description,
          priceUsd: service.priceUsd,
          estimatedDays: service.estimatedDays,
          active: service.active,
        },
      });
    }
    console.log(`✅ ${boostServicesData.length} serviços inseridos`);

    console.log("🎉 Seed concluído com sucesso!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Erro durante seed:", error);
    process.exit(1);
  }
}

seed();
