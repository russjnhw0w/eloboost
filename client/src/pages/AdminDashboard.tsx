import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, AlertCircle, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const [newStatus, setNewStatus] = useState<string>("");

  if (!isAuthenticated) {
    setLocation("/");
    return null;
  }

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="border-destructive/50 bg-destructive/10">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <p>Acesso negado. Apenas administradores podem acessar esta página.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { data: orders, isLoading } = trpc.orders.getAll.useQuery();
  const updateStatusMutation = trpc.orders.updateStatus.useMutation();

  const handleStatusUpdate = async (orderId: number, status: string) => {
    try {
      await updateStatusMutation.mutateAsync({
        orderId,
        status: status as any,
      });
      toast.success("Status do pedido atualizado com sucesso");
      setSelectedOrderId(null);
      setNewStatus("");
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error("Erro ao atualizar status do pedido");
    }
  };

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

  const stats = {
    total: orders?.length || 0,
    pending: orders?.filter((o) => o.status === "pending").length || 0,
    inProgress: orders?.filter((o) => o.status === "in_progress").length || 0,
    completed: orders?.filter((o) => o.status === "completed").length || 0,
    totalRevenue:
      orders?.reduce((sum, o) => (o.status === "completed" ? sum + o.priceUsd : sum), 0) || 0,
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold glow-primary mb-2">Painel Administrativo</h1>
          <p className="text-muted-foreground">Gerencie todos os pedidos de eloboost</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Total de Pedidos", value: stats.total, color: "text-secondary" },
            { label: "Pendentes", value: stats.pending, color: "text-yellow-400" },
            { label: "Em Progresso", value: stats.inProgress, color: "text-blue-400" },
            { label: "Concluídos", value: stats.completed, color: "text-green-400" },
            {
              label: "Receita Total",
              value: `$${(stats.totalRevenue / 100).toFixed(2)}`,
              color: "text-primary",
            },
          ].map((stat, idx) => (
            <Card key={idx} className="border-primary/30 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Orders Table */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-secondary" />
          </div>
        ) : orders && orders.length > 0 ? (
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm overflow-hidden">
            <CardHeader>
              <CardTitle>Pedidos Recentes</CardTitle>
              <CardDescription>Total de {orders.length} pedidos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-primary/20">
                      <th className="text-left py-3 px-4 font-semibold text-foreground">ID</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Steam ID</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Valor</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Criado em</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-primary/10 hover:bg-primary/5">
                        <td className="py-3 px-4 text-foreground font-mono">#{order.id}</td>
                        <td className="py-3 px-4 text-foreground font-mono text-xs">
                          {order.steamId.substring(0, 10)}...
                        </td>
                        <td className="py-3 px-4 text-foreground font-semibold">
                          ${(order.priceUsd / 100).toFixed(2)}
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={`${getStatusColor(order.status)} text-xs`}>
                            {getStatusLabel(order.status)}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString("pt-BR")}
                        </td>
                        <td className="py-3 px-4">
                          {selectedOrderId === order.id ? (
                            <div className="flex gap-2">
                              <Select value={newStatus} onValueChange={setNewStatus}>
                                <SelectTrigger className="w-32 h-8 text-xs border-primary/50 bg-card">
                                  <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent className="bg-card border-primary/50">
                                  <SelectItem value="pending">Pendente</SelectItem>
                                  <SelectItem value="payment_pending">Aguardando Pagamento</SelectItem>
                                  <SelectItem value="in_progress">Em Progresso</SelectItem>
                                  <SelectItem value="completed">Concluído</SelectItem>
                                  <SelectItem value="cancelled">Cancelado</SelectItem>
                                </SelectContent>
                              </Select>
                              <Button
                                size="sm"
                                className="h-8 bg-green-600 hover:bg-green-700"
                                onClick={() => handleStatusUpdate(order.id, newStatus)}
                                disabled={updateStatusMutation.isPending}
                              >
                                Salvar
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8"
                                onClick={() => setSelectedOrderId(null)}
                              >
                                Cancelar
                              </Button>
                            </div>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 border-primary/50 hover:bg-primary/10"
                              onClick={() => {
                                setSelectedOrderId(order.id);
                                setNewStatus(order.status);
                              }}
                            >
                              Editar
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-12 pb-12 text-center">
              <p className="text-muted-foreground">Nenhum pedido encontrado</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
