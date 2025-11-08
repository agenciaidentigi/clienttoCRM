import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, UserPlus, RefreshCw, BarChart } from "lucide-react"

const steps = [
  {
    icon: Target,
    title: "Captação",
    description: "Anúncios + WhatsApp → triagem automática por interesse.",
  },
  {
    icon: UserPlus,
    title: "Matrícula",
    description: "Follow-up com gatilhos (teste grátis, condição especial).",
  },
  {
    icon: RefreshCw,
    title: "Retenção",
    description: "Lembretes de vencimento e reativação de inativos.",
  },
  {
    icon: BarChart,
    title: "Relatórios",
    description: "Leads por campanha, conversão por unidade/professor.",
  },
]

export function UseCaseAcademy() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Caso de uso – Academias/CT
          </h2>
          <p className="text-xl text-muted-foreground">Da captação à retenção de alunos</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <Card key={index} className="border-2">
              <CardHeader>
                <div className="rounded-full bg-primary/10 p-3 w-fit mb-4">
                  <step.icon className="h-6 w-6 text-primary" />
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
