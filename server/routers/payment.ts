import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { getOrderById } from "../db";
import { createPaymentPreference } from "../mercadopago";

export const paymentRouter = router({
  createMercadoPagoPreference: protectedProcedure
    .input(
      z.object({
        orderId: z.number(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const order = await getOrderById(input.orderId);
      if (!order) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Pedido não encontrado" });
      }

      // Verificar se o usuário é o dono do pedido ou admin
      if (order.userId !== ctx.user.id && ctx.user.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Acesso negado" });
      }

      try {
        const preference = await createPaymentPreference({
          orderId: order.id,
          title: "CS Eloboost - Serviço de Boost",
          description: `Boost de eloboost para sua conta`,
          priceUsd: order.priceUsd,
          userEmail: ctx.user.email || "noemail@example.com",
          userName: ctx.user.name || "Usuário",
          successUrl: `${process.env.VITE_APP_URL || "http://localhost:3000"}/order/${order.id}?payment=success`,
          failureUrl: `${process.env.VITE_APP_URL || "http://localhost:3000"}/order/${order.id}?payment=failure`,
          pendingUrl: `${process.env.VITE_APP_URL || "http://localhost:3000"}/order/${order.id}?payment=pending`,
        });

        return {
          preferenceId: preference.id,
          initPoint: preference.init_point,
          sandboxInitPoint: preference.sandbox_init_point,
        };
      } catch (error) {
        console.error("Erro ao criar preferência de pagamento:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Erro ao processar pagamento",
        });
      }
    }),
});
