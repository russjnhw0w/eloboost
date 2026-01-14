import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { TRPCError } from "@trpc/server";
import { getAllRanks, getAllServices, getServicesByRanks, getServiceById } from "../db";

export const ranksRouter = router({
  getAll: publicProcedure.query(async () => {
    return getAllRanks();
  }),
});

export const servicesRouter = router({
  getAll: publicProcedure.query(async () => {
    return getAllServices();
  }),

  getByRanks: publicProcedure
    .input(
      z.object({
        fromRankId: z.number(),
        toRankId: z.number(),
      })
    )
    .query(async ({ input }) => {
      return getServicesByRanks(input.fromRankId, input.toRankId);
    }),

  getById: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      const service = await getServiceById(input);
      if (!service) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Serviço não encontrado" });
      }
      return service;
    }),
});
