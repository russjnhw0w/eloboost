import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * CS Ranks - Diferentes ranks do Counter-Strike
 */
export const csRanks = mysqlTable("cs_ranks", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 64 }).notNull(), // e.g., "Silver I", "Gold Nova"
  displayName: varchar("displayName", { length: 64 }).notNull(),
  order: int("order").notNull(), // Para ordenação
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CsRank = typeof csRanks.$inferSelect;
export type InsertCsRank = typeof csRanks.$inferInsert;

/**
 * Boost Services - Serviços de eloboost disponíveis
 */
export const boostServices = mysqlTable("boost_services", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(), // e.g., "Boost Silver to Gold"
  description: text("description"),
  fromRankId: int("from_rank_id").notNull(),
  toRankId: int("to_rank_id").notNull(),
  priceUsd: int("price_usd").notNull(), // Preço em centavos (ex: 9999 = $99.99)
  estimatedDays: int("estimated_days").notNull(),
  active: int("active").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BoostService = typeof boostServices.$inferSelect;
export type InsertBoostService = typeof boostServices.$inferInsert;

/**
 * Boost Orders - Pedidos de eloboost
 */
export const boostOrders = mysqlTable("boost_orders", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(), // Cliente que fez o pedido
  serviceId: int("service_id").notNull(), // Serviço contratado
  steamId: varchar("steam_id", { length: 64 }).notNull(),
  steamUsername: varchar("steam_username", { length: 128 }),
  accountPassword: varchar("account_password", { length: 255 }), // Criptografado
  notes: text("notes"), // Preferências e notas do cliente
  status: mysqlEnum("status", ["pending", "payment_pending", "in_progress", "completed", "cancelled"]).default("pending").notNull(),
  priceUsd: int("price_usd").notNull(), // Preço em centavos
  stripePaymentId: varchar("stripe_payment_id", { length: 255 }),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BoostOrder = typeof boostOrders.$inferSelect;
export type InsertBoostOrder = typeof boostOrders.$inferInsert;

/**
 * Order Uploads - Arquivos enviados pelos clientes
 */
export const orderUploads = mysqlTable("order_uploads", {
  id: int("id").autoincrement().primaryKey(),
  orderId: int("order_id").notNull(),
  fileName: varchar("file_name", { length: 255 }).notNull(),
  fileKey: varchar("file_key", { length: 255 }).notNull(), // Chave no S3
  fileUrl: varchar("file_url", { length: 512 }).notNull(), // URL pública do S3
  fileType: varchar("file_type", { length: 64 }).notNull(), // MIME type
  fileSize: int("file_size").notNull(), // Tamanho em bytes
  uploadedBy: int("uploaded_by").notNull(), // ID do usuário que fez upload
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type OrderUpload = typeof orderUploads.$inferSelect;
export type InsertOrderUpload = typeof orderUploads.$inferInsert;