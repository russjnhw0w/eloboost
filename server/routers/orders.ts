import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import {
  getAllRanks,
  getAllServices,
  getServicesByRanks,
  getServiceById,
  createBoostOrder,
  getOrderById,
  getOrdersByUserId,
  getAllOrders,
  updateOrderStatus,
  updateOrderWithPaymentId,
  getUploadsByOrderId,
  createOrderUpload,
} from "../db";
import { notifyOwner } from "../_core/notification";

export const ordersRouter = router({
  create: protectedProcedure
    .input(
      z.object({
        serviceId: z.number(),
        steamId: z.string().min(1),
        steamUsername: z.string().optional(),
        accountPassword: z.string().min(1),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const service = await getServiceById(input.serviceId);
      if (!service) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Serviço não encontrado" });
      }

      const order = await createBoostOrder({
        userId: ctx.user.id,
        serviceId: input.serviceId,
        steamId: input.steamId,
        steamUsername: input.steamUsername,
        accountPassword: input.accountPassword,
        notes: input.notes,
        status: "pending",
        priceUsd: service.priceUsd,
      });

      // Notify owner about new order
      try {
        await notifyOwner({
          title: "Novo Pedido de Eloboost",
          content: `Novo pedido #${order.id} criado por ${ctx.user.name || ctx.user.email}. Steam ID: ${input.steamId}. Valor: $${(service.priceUsd / 100).toFixed(2)}`,
        });
      } catch (error) {
        console.error("Failed to notify owner:", error);
        // Don't fail the order creation if notification fails
      }

      return order;
    }),

  getById: protectedProcedure
    .input(z.number())
    .query(async ({ input, ctx }) => {
      const order = await getOrderById(input);
      if (!order) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Pedido não encontrado" });
      }

      // Ensure user can only see their own orders (unless admin)
      if (order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Acesso negado" });
      }

      return order;
    }),

  getMyOrders: protectedProcedure.query(async ({ ctx }) => {
    return getOrdersByUserId(ctx.user.id);
  }),

  getAll: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.user.role !== "admin") {
      throw new TRPCError({ code: "FORBIDDEN", message: "Apenas admins podem listar todos os pedidos" });
    }
    return getAllOrders();
  }),

  updateStatus: protectedProcedure
    .input(
      z.object({
        orderId: z.number(),
        status: z.enum(["pending", "payment_pending", "in_progress", "completed", "cancelled"]),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const order = await getOrderById(input.orderId);
      if (!order) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Pedido não encontrado" });
      }

      if (ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Apenas admins podem atualizar pedidos" });
      }

      await updateOrderStatus(input.orderId, input.status);
      return getOrderById(input.orderId);
    }),

  updateWithPayment: protectedProcedure
    .input(
      z.object({
        orderId: z.number(),
        stripePaymentId: z.string(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const order = await getOrderById(input.orderId);
      if (!order) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Pedido não encontrado" });
      }

      if (order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Acesso negado" });
      }

      await updateOrderWithPaymentId(input.orderId, input.stripePaymentId);
      return getOrderById(input.orderId);
    }),
});
