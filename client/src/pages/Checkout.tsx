import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { Loader2, AlertCircle, CheckCircle, CreditCard } from "lucide-react";

export default function Checkout() {
  const { serviceId: serviceIdParam } = useParams<{ serviceId: string }>();
  const serviceId = serviceIdParam ? parseInt(serviceIdParam) : undefined;
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    steamId: "",
    steamUsername: "",
    accountPassword: "",
    notes: "",
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, setLocation]);

  const { data: service, isLoading: serviceLoading } = trpc.services.getById.useQuery(
    serviceId || 0,
    { enabled: !!serviceId, retry: false }
  );

  const createOrderMutation = trpc.orders.create.useMutation();
  const createPaymentMutation = trpc.payment.createMercadoPagoPreference.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!serviceId || !service) {
      toast.error("Serviço não selecionado");
      return;
    }

    if (!formData.steamId || !formData.accountPassword) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    setIsLoading(true);

    try {
      // Create order
      const order = await createOrderMutation.mutateAsync({
        serviceId,
        steamId: formData.steamId,
        steamUsername: formData.steamUsername,
        accountPassword: formData.accountPassword,
        notes: formData.notes,
      });

      toast.success("Pedido criado com sucesso!");

      // Create payment preference
      const payment = await createPaymentMutation.mutateAsync({
        orderId: order.id,
      });

      // Redirect to Mercado Pago checkout
      if (payment.initPoint) {
        window.location.href = payment.initPoint;
      } else if (payment.sandboxInitPoint) {
        window.location.href = payment.sandboxInitPoint;
      } else {
        toast.error("Erro ao iniciar pagamento");
      }
    } catch (error) {
      console.error("Error creating order:", error);
      toast.error("Erro ao criar pedido. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (serviceLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      </div>
    );
  }

  if (!serviceId || !service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="border-destructive/50 bg-destructive/10">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <p>Serviço não encontrado</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const priceInDollars = (service.priceUsd / 100).toFixed(2);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold glow-primary mb-2">Finalizar Pedido</h1>
          <p className="text-muted-foreground">Preencha os dados da sua conta</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Order Summary */}
          <Card className="md:col-span-1 border-neon bg-card/50 backdrop-blur-sm h-fit">
            <CardHeader>
              <CardTitle className="text-lg">Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Serviço</p>
                <p className="font-medium text-foreground">{service.name}</p>
              </div>

              {service.description && (
                <div>
                  <p className="text-sm text-muted-foreground">Descrição</p>
                  <p className="text-sm text-foreground">{service.description}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-muted-foreground">Tempo Estimado</p>
                <p className="font-medium text-foreground">{service.estimatedDays} dias</p>
              </div>

              <div className="border-t border-primary/20 pt-4">
                <p className="text-sm text-muted-foreground mb-1">Total</p>
                <p className="text-3xl font-bold glow-secondary">${priceInDollars}</p>
              </div>

              <Badge className="w-full justify-center bg-secondary text-secondary-foreground">
                <CreditCard className="mr-2 h-4 w-4" />
                Mercado Pago
              </Badge>
            </CardContent>
          </Card>

          {/* Checkout Form */}
          <Card className="md:col-span-2 border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Informações da Conta</CardTitle>
              <CardDescription>Seus dados serão mantidos em segurança</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Steam ID */}
                <div className="space-y-2">
                  <Label htmlFor="steamId" className="text-foreground">
                    Steam ID *
                  </Label>
                  <Input
                    id="steamId"
                    name="steamId"
                    type="text"
                    placeholder="76561198..."
                    value={formData.steamId}
                    onChange={handleInputChange}
                    className="bg-card border-primary/50 focus:border-secondary"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Você pode encontrar seu Steam ID em{" "}
                    <a
                      href="https://steamid.io"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:underline"
                    >
                      steamid.io
                    </a>
                  </p>
                </div>

                {/* Steam Username */}
                <div className="space-y-2">
                  <Label htmlFor="steamUsername" className="text-foreground">
                    Nome de Usuário Steam
                  </Label>
                  <Input
                    id="steamUsername"
                    name="steamUsername"
                    type="text"
                    placeholder="Seu nome de usuário Steam"
                    value={formData.steamUsername}
                    onChange={handleInputChange}
                    className="bg-card border-primary/50 focus:border-secondary"
                  />
                </div>

                {/* Account Password */}
                <div className="space-y-2">
                  <Label htmlFor="accountPassword" className="text-foreground">
                    Senha da Conta *
                  </Label>
                  <Input
                    id="accountPassword"
                    name="accountPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.accountPassword}
                    onChange={handleInputChange}
                    className="bg-card border-primary/50 focus:border-secondary"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Sua senha será criptografada e segura
                  </p>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-foreground">
                    Notas e Preferências
                  </Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Ex: Preferência de horário, mapas favoritos, etc..."
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="bg-card border-primary/50 focus:border-secondary min-h-24"
                  />
                </div>

                {/* Security Notice */}
                <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/30 flex gap-2">
                  <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-foreground">
                    <p className="font-medium mb-1">Segurança Garantida</p>
                    <p className="text-muted-foreground">
                      Seus dados são criptografados e nunca são compartilhados com terceiros.
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                  disabled={isLoading || createOrderMutation.isPending || createPaymentMutation.isPending}
                >
                  {isLoading || createOrderMutation.isPending || createPaymentMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <CreditCard className="mr-2 h-4 w-4" />
                      Pagar com Mercado Pago - ${priceInDollars}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
