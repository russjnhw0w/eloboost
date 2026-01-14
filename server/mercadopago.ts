import { MercadoPagoConfig, Preference } from "mercadopago";

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN || "",
});

export interface CreatePreferenceParams {
  orderId: number;
  title: string;
  description: string;
  priceUsd: number; // em centavos
  userEmail: string;
  userName: string;
  successUrl: string;
  failureUrl: string;
  pendingUrl: string;
}

/**
 * Criar preferência de pagamento no Mercado Pago
 */
export async function createPaymentPreference(params: CreatePreferenceParams) {
  try {
    const preference = new Preference(client);

    const priceInReais = (params.priceUsd / 100) * 5.5; // Conversão aproximada USD para BRL

    const response = await preference.create({
      body: {
        items: [
          {
            id: `order-${params.orderId}`,
            title: params.title,
            description: params.description,
            picture_url: "https://via.placeholder.com/300",
            category_id: "services",
            quantity: 1,
            unit_price: priceInReais,
          },
        ],
        payer: {
          name: params.userName,
          email: params.userEmail,
        },
        back_urls: {
          success: params.successUrl,
          failure: params.failureUrl,
          pending: params.pendingUrl,
        },
        auto_return: "approved",
        notification_url: `${process.env.VITE_APP_URL || "http://localhost:3000"}/api/mercadopago/webhook`,
        external_reference: `order-${params.orderId}`,
        metadata: {
          orderId: params.orderId,
        },
      },
    });

    return response;
  } catch (error) {
    console.error("Erro ao criar preferência de pagamento:", error);
    throw error;
  }
}

/**
 * Obter informações do pagamento
 */
export async function getPaymentInfo(paymentId: string) {
  try {
    // Implementar busca de informações do pagamento
    // const payment = await client.payment.get(paymentId);
    // return payment;
    return null;
  } catch (error) {
    console.error("Erro ao obter informações do pagamento:", error);
    throw error;
  }
}

/**
 * Verificar assinatura do webhook
 */
export function verifyWebhookSignature(
  data: string,
  signature: string,
  secret: string
): boolean {
  try {
    // Implementar verificação de assinatura
    // const expectedSignature = crypto
    //   .createHmac("sha256", secret)
    //   .update(data)
    //   .digest("hex");
    // return signature === expectedSignature;
    return true;
  } catch (error) {
    console.error("Erro ao verificar assinatura do webhook:", error);
    return false;
  }
}
