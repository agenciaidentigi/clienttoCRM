import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    name: "Básico",
    description: "Para começar",
    features: ["Até 3 usuários", "1 número WhatsApp", "Chatbot simples", "Respostas rápidas", "Relatórios básicos"],
  },
  {
    name: "Pro",
    description: "Mais popular",
    featured: true,
    features: [
      "Até 10 usuários",
      "Múltiplos números",
      "Fluxos avançados",
      "Campanhas ilimitadas",
      "Relatórios completos",
      "Integrações via API",
    ],
  },
  {
    name: "Enterprise",
    description: "Solução completa",
    features: [
      "Usuários ilimitados",
      "Multiempresas",
      "SLA personalizado",
      "Integrações avançadas",
      "Suporte prioritário",
      "Gerente de conta dedicado",
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Planos para cada necessidade
          </h2>
          <p className="text-xl text-muted-foreground">Escolha o plano ideal para o seu negócio</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={plan.featured ? "border-primary border-2 shadow-lg" : "border-2"}>
              <CardHeader>
                {plan.featured && <Badge className="w-fit mb-2">Mais Popular</Badge>}
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.featured ? "default" : "outline"} asChild>
                  <a href="#demo">Solicitar Proposta</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            * Valores e limites serão definidos conforme seu modelo de negócio
          </p>
        </div>
      </div>
    </section>
  )
}
