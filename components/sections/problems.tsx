import { MessagesSquare, Clock, BarChart3, Bot } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const problems = [
  {
    icon: MessagesSquare,
    text: "Clientes chegam por WhatsApp e redes sociais, mas o atendimento se perde",
  },
  {
    icon: Clock,
    text: "Dificuldade em organizar filas, prazos e responsáveis",
  },
  {
    icon: BarChart3,
    text: "Falta de histórico e de métricas para melhorar a operação",
  },
  {
    icon: Bot,
    text: "Automação e chatbots pouco usados (ou mal configurados)",
  },
]

export function Problems() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Os problemas que resolvemos
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <Card key={index} className="border-2">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="rounded-full bg-destructive/10 p-4">
                    <problem.icon className="h-8 w-8 text-destructive" />
                  </div>
                  <p className="text-sm leading-relaxed">{problem.text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
