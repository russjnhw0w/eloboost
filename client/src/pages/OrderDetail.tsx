import { useParams, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { Loader2, AlertCircle, CheckCircle, Upload, FileText } from "lucide-react";
import { useState } from "react";

export default function OrderDetail() {
  const { orderId } = useParams<{ orderId: string }>();
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [isUploading, setIsUploading] = useState(false);

  if (!isAuthenticated) {
    setLocation("/");
    return null;
  }

  const { data: order, isLoading: orderLoading } = trpc.orders.getById.useQuery(
    parseInt(orderId || "0"),
    { enabled: !!orderId }
  );

  const { data: uploads } = trpc.uploads.getByOrderId.useQuery(
    parseInt(orderId || "0"),
    { enabled: !!orderId && !!order }
  );

  const uploadMutation = trpc.uploads.create.useMutation();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !orderId) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Arquivo muito grande (máximo 10MB)");
      return;
    }

    setIsUploading(true);

    try {
      // TODO: Upload to S3 and get URL
      // For now, we'll just show a placeholder
      toast.info("Upload de arquivos será implementado em breve");
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("Erro ao fazer upload do arquivo");
    } finally {
      setIsUploading(false);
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

  if (orderLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="border-destructive/50 bg-destructive/10">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-destructive">
              <AlertCircle className="h-5 w-5" />
              <p>Pedido não encontrado</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const priceInDollars = (order.priceUsd / 100).toFixed(2);
  const createdDate = new Date(order.createdAt).toLocaleDateString("pt-BR");
  const completedDate = order.completedAt
    ? new Date(order.completedAt).toLocaleDateString("pt-BR")
    : null;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-4xl">
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => setLocation("/orders")}
            className="mb-4 border-primary/50 hover:bg-primary/10"
          >
            ← Voltar para Pedidos
          </Button>
          <h1 className="text-3xl font-bold glow-primary mb-2">Pedido #{order.id}</h1>
          <p className="text-muted-foreground">Acompanhe o status do seu boost</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Order Status */}
          <Card className="md:col-span-1 border-neon bg-card/50 backdrop-blur-sm h-fit">
            <CardHeader>
              <CardTitle className="text-lg">Status do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Badge className={`${getStatusColor(order.status)} text-sm py-1`}>
                  {getStatusLabel(order.status)}
                </Badge>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Criado em</p>
                  <p className="font-medium text-foreground">{createdDate}</p>
                </div>

                {completedDate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Concluído em</p>
                    <p className="font-medium text-foreground">{completedDate}</p>
                  </div>
                )}

                <div className="border-t border-primary/20 pt-3">
                  <p className="text-sm text-muted-foreground mb-1">Total</p>
                  <p className="text-2xl font-bold glow-secondary">${priceInDollars}</p>
                </div>
              </div>

              {order.stripePaymentId && (
                <div className="p-2 rounded bg-green-500/10 border border-green-500/30">
                  <p className="text-xs text-green-400">✓ Pagamento Confirmado</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Details */}
          <Card className="md:col-span-2 border-primary/30 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Detalhes do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Steam ID</p>
                  <p className="font-mono text-sm text-foreground break-all">{order.steamId}</p>
                </div>

                {order.steamUsername && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Nome de Usuário</p>
                    <p className="text-foreground">{order.steamUsername}</p>
                  </div>
                )}
              </div>

              {order.notes && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Notas e Preferências</p>
                  <div className="p-3 rounded bg-card border border-primary/20">
                    <p className="text-sm text-foreground">{order.notes}</p>
                  </div>
                </div>
              )}

              {/* Uploads Section */}
              <div className="border-t border-primary/20 pt-6">
                <h3 className="font-semibold text-foreground mb-4">Arquivos Enviados</h3>

                {uploads && uploads.length > 0 ? (
                  <div className="space-y-2 mb-4">
                    {uploads.map((upload) => (
                      <a
                        key={upload.id}
                        href={upload.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded bg-card border border-primary/20 hover:border-secondary/50 transition-all"
                      >
                        <FileText className="h-4 w-4 text-secondary" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {upload.fileName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {(upload.fileSize / 1024).toFixed(2)} KB
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground mb-4">Nenhum arquivo enviado ainda</p>
                )}

                <label className="flex items-center justify-center gap-2 p-4 rounded border-2 border-dashed border-primary/30 hover:border-secondary/50 cursor-pointer transition-all bg-primary/5">
                  <Upload className="h-4 w-4 text-secondary" />
                  <span className="text-sm text-foreground">
                    {isUploading ? "Enviando..." : "Enviar Print/Comprovante"}
                  </span>
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    className="hidden"
                    accept="image/*,.pdf"
                  />
                </label>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
