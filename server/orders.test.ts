import { describe, expect, it, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(role: "user" | "admin" = "user"): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "sample-user",
    email: "sample@example.com",
    name: "Sample User",
    loginMethod: "manus",
    role,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("orders router", () => {
  describe("orders.getMyOrders", () => {
    it("should return empty array for user with no orders", async () => {
      const { ctx } = createAuthContext("user");
      const caller = appRouter.createCaller(ctx);

      const result = await caller.orders.getMyOrders();

      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("orders.getAll", () => {
    it("should allow admin to get all orders", async () => {
      const { ctx } = createAuthContext("admin");
      const caller = appRouter.createCaller(ctx);

      const result = await caller.orders.getAll();

      expect(Array.isArray(result)).toBe(true);
    });

    it("should deny non-admin users from getting all orders", async () => {
      const { ctx } = createAuthContext("user");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.orders.getAll();
        expect.fail("Should have thrown FORBIDDEN error");
      } catch (error: any) {
        expect(error.code).toBe("FORBIDDEN");
      }
    });
  });

  describe("orders.updateStatus", () => {
    it("should return NOT_FOUND for non-existent order when admin", async () => {
      const { ctx } = createAuthContext("admin");
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.orders.updateStatus({
          orderId: 99999,
          status: "in_progress",
        });
        expect.fail("Should have thrown NOT_FOUND error");
      } catch (error: any) {
        expect(error.code).toBe("NOT_FOUND");
      }
    });
  });
});

describe("ranks router", () => {
  describe("ranks.getAll", () => {
    it("should return array of ranks", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.ranks.getAll();

      expect(Array.isArray(result)).toBe(true);
    });
  });
});

describe("services router", () => {
  describe("services.getAll", () => {
    it("should return array of services", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.services.getAll();

      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("services.getById", () => {
    it("should throw NOT_FOUND for non-existent service", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.services.getById(99999);
        expect.fail("Should have thrown NOT_FOUND error");
      } catch (error: any) {
        expect(error.code).toBe("NOT_FOUND");
      }
    });
  });
});
