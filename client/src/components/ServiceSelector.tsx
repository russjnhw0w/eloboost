import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Zap } from "lucide-react";

interface Rank {
  id: number;
  name: string;
  displayName: string;
  order: number;
}

interface Service {
  id: number;
  name: string;
  description: string;
  fromRankId: number;
  toRankId: number;
  priceUsd: number;
  estimatedDays: number;
}

interface ServiceSelectorProps {
  ranks: Rank[];
  services: Service[];
  onServiceSelected: (service: Service) => void;
}

export function ServiceSelector({ ranks, services, onServiceSelected }: ServiceSelectorProps) {
  const [currentRank, setCurrentRank] = useState<string>("");
  const [targetRank, setTargetRank] = useState<string>("");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [availableServices, setAvailableServices] = useState<Service[]>([]);

  useEffect(() => {
    if (currentRank && targetRank) {
      const filtered = services.filter(
        (s) => s.fromRankId === parseInt(currentRank) && s.toRankId === parseInt(targetRank)
      );
      setAvailableServices(filtered);
      if (filtered.length > 0) {
        setSelectedService(filtered[0]);
      }
    }
  }, [currentRank, targetRank, services]);

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    onServiceSelected(service);
  };

  const currentRankName = ranks.find((r) => r.id === parseInt(currentRank))?.displayName;
  const targetRankName = ranks.find((r) => r.id === parseInt(targetRank))?.displayName;
  const priceInDollars = selectedService ? (selectedService.priceUsd / 100).toFixed(2) : "0.00";

  return (
    <div className="space-y-6">
      <Card className="border-neon bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="glow-primary flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Selecione seu Serviço de Boost
          </CardTitle>
          <CardDescription>Escolha seu rank atual e o rank desejado</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Current Rank Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Seu Rank Atual</label>
              <Select value={currentRank} onValueChange={setCurrentRank}>
                <SelectTrigger className="border-primary/50 bg-card hover:border-primary">
                  <SelectValue placeholder="Selecione seu rank atual" />
                </SelectTrigger>
                <SelectContent className="bg-card border-primary/50">
                  {ranks.map((rank) => (
                    <SelectItem key={rank.id} value={rank.id.toString()}>
                      {rank.displayName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Target Rank Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Rank Desejado</label>
              <Select value={targetRank} onValueChange={setTargetRank}>
                <SelectTrigger className="border-primary/50 bg-card hover:border-primary">
                  <SelectValue placeholder="Selecione o rank desejado" />
                </SelectTrigger>
                <SelectContent className="bg-card border-primary/50">
                  {ranks.map((rank) => (
                    <SelectItem key={rank.id} value={rank.id.toString()}>
                      {rank.displayName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Service Summary */}
          {selectedService && (
            <div className="mt-8 p-4 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Serviço Selecionado</p>
                    <p className="text-lg font-semibold glow-primary">
                      {currentRankName} → {targetRankName}
                    </p>
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground">
                    {selectedService.estimatedDays} dias
                  </Badge>
                </div>
                
                {selectedService.description && (
                  <p className="text-sm text-foreground/80">{selectedService.description}</p>
                )}

                <div className="pt-2 border-t border-primary/20">
                  <p className="text-sm text-muted-foreground">Preço</p>
                  <p className="text-3xl font-bold glow-secondary">${priceInDollars}</p>
                </div>
              </div>
            </div>
          )}

          {/* Available Services List */}
          {availableServices.length > 1 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Outras Opções Disponíveis</p>
              <div className="grid grid-cols-1 gap-2">
                {availableServices.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleSelectService(service)}
                    className={`p-3 rounded-lg text-left transition-all ${
                      selectedService?.id === service.id
                        ? "bg-primary/30 border border-primary ring-2 ring-primary/50"
                        : "bg-card/30 border border-primary/20 hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">{service.name}</p>
                        {service.description && (
                          <p className="text-xs text-muted-foreground">{service.description}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-secondary">${(service.priceUsd / 100).toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">{service.estimatedDays}d</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentRank && targetRank && availableServices.length === 0 && (
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive">
              <p className="text-sm">Nenhum serviço disponível para essa combinação de ranks.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
