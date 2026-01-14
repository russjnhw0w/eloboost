import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Shield, Clock, Trophy, Users, Gamepad2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Zap,
      title: "Boost Rápido",
      description: "Alcance seu rank desejado em dias, não em meses",
    },
    {
      icon: Shield,
      title: "100% Seguro",
      description: "Sua conta está protegida com os melhores padrões de segurança",
    },
    {
      icon: Users,
      title: "Jogadores Pro",
      description: "Boosters experientes e confiáveis com ranking elevado",
    },
    {
      icon: Clock,
      title: "Suporte 24/7",
      description: "Estamos sempre disponíveis para ajudar você",
    },
  ];

  const ranks = [
    "Silver I",
    "Silver II",
    "Silver III",
    "Silver IV",
    "Silver Elite",
    "Silver Elite Master",
    "Gold Nova I",
    "Gold Nova II",
    "Gold Nova III",
    "Gold Nova Master",
    "Master Guardian I",
    "Master Guardian II",
    "Master Guardian Elite",
    "Distinguished Master Guardian",
    "Legendary Eagle",
    "Legendary Eagle Master",
    "Supreme Master First Class",
    "Global Elite",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-primary/20 bg-background/80 backdrop-blur-md">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-6 w-6 text-secondary glow-secondary" />
            <span className="text-xl font-bold glow-primary">CS Eloboost Pro</span>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">Bem-vindo, {user?.name}</span>
                <Button
                  onClick={() => setLocation("/dashboard")}
                  className="bg-primary hover:bg-primary/90"
                >
                  Dashboard
                </Button>
              </>
            ) : (
              <Button asChild className="bg-secondary hover:bg-secondary/90">
                <a href={getLoginUrl()}>Entrar</a>
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge className="mx-auto bg-primary/20 text-primary border border-primary/50">
              🎮 Serviço Profissional de Eloboost
            </Badge>

            <h1 className="text-5xl md:text-6xl font-bold glow-primary leading-tight">
              Alcance <span className="text-secondary">Global Elite</span> Agora
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Serviço profissional de eloboost para Counter-Strike. Boosters experientes, conta segura e resultados garantidos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                onClick={() => setLocation(isAuthenticated ? "/order" : "/login")}
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              >
                Começar Agora <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10"
              >
                Ver Preços
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-primary/20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold glow-primary mb-4">Por que escolher a gente?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Oferecemos o melhor serviço de eloboost com segurança, rapidez e profissionalismo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="border-primary/30 bg-card/50 backdrop-blur-sm hover:border-secondary/50 transition-all hover:shadow-lg hover:shadow-secondary/20"
                >
                  <CardHeader>
                    <Icon className="h-8 w-8 text-secondary mb-2" />
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ranks Section */}
      <section className="py-20 border-t border-primary/20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold glow-primary mb-4">Ranks Disponíveis</h2>
            <p className="text-muted-foreground">Boost para qualquer rank do Counter-Strike</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {ranks.map((rank, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-card/50 border border-primary/30 hover:border-secondary/50 text-center transition-all hover:shadow-md hover:shadow-secondary/20"
              >
                <p className="text-sm font-medium text-foreground">{rank}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section className="py-20 border-t border-primary/20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold glow-primary mb-4">Preços Competitivos</h2>
            <p className="text-muted-foreground">Veja alguns de nossos pacotes populares</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Silver → Gold",
                price: "$19.99",
                days: "3-5 dias",
                features: ["Boost rápido", "Suporte prioritário", "100% seguro"],
              },
              {
                name: "Gold → Master Guardian",
                price: "$49.99",
                days: "5-7 dias",
                features: ["Boost profissional", "Suporte 24/7", "Garantia"],
                highlighted: true,
              },
              {
                name: "Master Guardian → Global Elite",
                price: "$99.99",
                days: "7-10 dias",
                features: ["Boost elite", "Booster top 100", "Suporte VIP"],
              },
            ].map((pkg, idx) => (
              <Card
                key={idx}
                className={`border-2 transition-all ${
                  pkg.highlighted
                    ? "border-secondary bg-gradient-to-b from-secondary/20 to-card/50 ring-2 ring-secondary/50"
                    : "border-primary/30 bg-card/50 hover:border-secondary/50"
                }`}
              >
                <CardHeader>
                  {pkg.highlighted && (
                    <Badge className="w-fit mb-2 bg-secondary text-secondary-foreground">
                      Popular
                    </Badge>
                  )}
                  <CardTitle className="glow-primary">{pkg.name}</CardTitle>
                  <CardDescription>{pkg.days}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold glow-secondary">{pkg.price}</p>
                  </div>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-sm">
                        <Trophy className="h-4 w-4 text-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      pkg.highlighted
                        ? "bg-secondary hover:bg-secondary/90"
                        : "bg-primary hover:bg-primary/90"
                    }`}
                  >
                    Selecionar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-primary/20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-6 p-8 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
            <h2 className="text-3xl font-bold glow-primary">Pronto para fazer boost?</h2>
            <p className="text-muted-foreground">
              Crie sua conta agora e comece seu jornada para o topo do ranking
            </p>
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              onClick={() => setLocation(isAuthenticated ? "/order" : "/login")}
            >
              Começar Agora <Zap className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-primary/20 py-8 bg-card/30">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; 2024 CS Eloboost Pro. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
