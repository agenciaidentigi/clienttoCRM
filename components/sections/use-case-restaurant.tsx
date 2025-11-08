import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UtensilsCrossed, Bell, Target, BarChart } from "lucide-react"

const steps = [
  {
    icon: UtensilsCrossed,
    title: "Pedidos",
    description: "Pedidos pelo WhatsApp com cardápio e ofertas.",
  },
  {
    icon: Bell,
    title: "Recuperação",
    description: "Recuperação de abandono via lembretes automáticos.",
  },
  {
    icon: Target,
    title: "Campanhas",
    description: "Campanhas por bairro, horário e ticket médio.",
  },
  {
    icon: BarChart,
    title: "Relatórios",
    description: "Itens mais vendidos, tempos de resposta e NPS.",
  },
]

export function UseCaseRestaurant() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Caso de uso – Restaurantes/Delivery
          </h2>
          <p className="text-xl text-muted-foreground">Otimize pedidos e fidelização</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <Card key={index} className="border-2">
              <CardHeader>
                <div className="rounded-full bg-secondary/10 p-3 w-fit mb-4">
                  <step.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
