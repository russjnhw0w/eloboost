import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, csRanks, boostServices, boostOrders, orderUploads, type BoostOrder, type BoostService, type CsRank, type OrderUpload } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// CS Ranks queries
export async function getAllRanks(): Promise<CsRank[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(csRanks).orderBy(csRanks.order);
}

export async function getRankById(rankId: number): Promise<CsRank | undefined> {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(csRanks).where(eq(csRanks.id, rankId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Boost Services queries
export async function getAllServices(): Promise<BoostService[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(boostServices).where(eq(boostServices.active, 1));
}

export async function getServiceById(serviceId: number): Promise<BoostService | undefined> {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(boostServices).where(eq(boostServices.id, serviceId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getServicesByRanks(fromRankId: number, toRankId: number): Promise<BoostService[]> {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(boostServices)
    .where(
      and(
        eq(boostServices.fromRankId, fromRankId),
        eq(boostServices.toRankId, toRankId),
        eq(boostServices.active, 1)
      )
    );
}

// Boost Orders queries
export async function createBoostOrder(order: typeof boostOrders.$inferInsert): Promise<BoostOrder> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(boostOrders).values(order);
  const orderId = result[0].insertId;
  
  const created = await db.select().from(boostOrders).where(eq(boostOrders.id, orderId as number)).limit(1);
  return created[0];
}

export async function getOrderById(orderId: number): Promise<BoostOrder | undefined> {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(boostOrders).where(eq(boostOrders.id, orderId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getOrdersByUserId(userId: number): Promise<BoostOrder[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(boostOrders).where(eq(boostOrders.userId, userId)).orderBy(boostOrders.createdAt);
}

export async function getAllOrders(): Promise<BoostOrder[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(boostOrders).orderBy(boostOrders.createdAt);
}

export async function updateOrderStatus(orderId: number, status: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(boostOrders).set({ status: status as any }).where(eq(boostOrders.id, orderId));
}

export async function updateOrderWithPaymentId(orderId: number, stripePaymentId: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(boostOrders)
    .set({ stripePaymentId, status: "in_progress" })
    .where(eq(boostOrders.id, orderId));
}

// Order Uploads queries
export async function createOrderUpload(upload: typeof orderUploads.$inferInsert): Promise<OrderUpload> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(orderUploads).values(upload);
  const uploadId = result[0].insertId;
  
  const created = await db.select().from(orderUploads).where(eq(orderUploads.id, uploadId as number)).limit(1);
  return created[0];
}

export async function getUploadsByOrderId(orderId: number): Promise<OrderUpload[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(orderUploads).where(eq(orderUploads.orderId, orderId)).orderBy(orderUploads.createdAt);
}

// TODO: add feature queries here as your schema grows.
