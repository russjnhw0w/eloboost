import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { ordersRouter } from "./routers/orders";
import { ranksRouter, servicesRouter } from "./routers/services";
import { uploadsRouter } from "./routers/uploads";
import { paymentRouter } from "./routers/payment";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Ranks and Services
  ranks: ranksRouter,
  services: servicesRouter,

  // Orders
  orders: ordersRouter,

  // Uploads
  uploads: uploadsRouter,

  // Payment
  payment: paymentRouter,
});

export type AppRouter = typeof appRouter;
