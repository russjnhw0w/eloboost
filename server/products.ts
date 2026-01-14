/**
 * Stripe Products Configuration
 * This file defines the products and prices available for purchase
 */

export const STRIPE_PRODUCTS = {
  ELOBOOST: {
    name: "CS Eloboost Service",
    description: "Professional Counter-Strike rank boosting service",
  },
};

/**
 * Get price ID for a specific boost service
 * In a real scenario, you would fetch these from Stripe API or environment variables
 * For now, we'll use the price ID from the Stripe dashboard
 */
export function getPriceIdForService(serviceId: number): string {
  // TODO: Map service IDs to Stripe price IDs
  // This should be configured in environment variables or fetched from Stripe
  return process.env.STRIPE_PRICE_ID || "";
}

/**
 * Format price in cents to USD string
 */
export function formatPriceUsd(priceInCents: number): string {
  return (priceInCents / 100).toFixed(2);
}
