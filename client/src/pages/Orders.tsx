import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Loader2, Plus, ArrowRight } from "lucide-react";

export default function Orders() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  if (!isAuthenticated) {
    setLocation("/");
    return null;
  }

  const { data: orders, isLoading } = trpc.orders.getMyOrders.useQuery();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-muted text-muted-foreground";
      case "payment_pending":
        return "bg-yellow-500/20 text-yellow-400";
      case "in_progress":
        return "bg-blue-500/20 text-blue-400";
      case "completed":
        return "bg-green-500/20 text-green-400";
      case "cancelled":
        return "bg-destructive/20 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return "Pendente";
      case "payment_pending":
        return "Aguardando Pagamento";
      case "in_progress":
        return "Em Progresso";
      case "completed":
        return "Concluído";
      case "cancelled":
        return "Cancelado";
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold glow-primary mb-2">Meus Pedidos</h1>
            <p className="text-muted-foreground">Acompanhe o status de seus boosts</p>
          </div>
          <Button
            onClick={() => setLocation("/")}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            <Plus className="mr-2 h-4 w-4" />
            Novo Pedido
          </Button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-secondary" />
          </div>
        ) : orders && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card
                key={order.id}
                className="border-primary/30 bg-card/50 backdrop-blur-sm hover:border-secondary/50 transition-all cursor-pointer"
                onClick={() => setLocation(`/order/${order.id}`)}
              >
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-foreground">Pedido #{order.id}</h3>
                        <Badge className={`${getStatusColor(order.status)} text-xs`}>
                          {getStatusLabel(order.status)}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Steam ID</p>
                          <p className="text-foreground font-mono text-xs">{order.steamId}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Valor</p>
                          <p className="text-foreground font-semibold">
                            ${(order.priceUsd / 100).toFixed(2)}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Criado em</p>
                          <p className="text-foreground">
                            {new Date(order.createdAt).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Última atualização</p>
                          <p className="text-foreground">
                            {new Date(order.updatedAt).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-secondary ml-4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-12 pb-12 text-center">
              <p className="text-muted-foreground mb-6">Você ainda não tem nenhum pedido</p>
              <Button
                onClick={() => setLocation("/")}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                Criar Primeiro Pedido
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
