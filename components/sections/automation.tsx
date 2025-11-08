import { Bot, Clock, Calendar, Target } from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "Construtor visual",
    description: "Crie fluxos de autoatendimento 24/7 sem programar.",
  },
  {
    icon: Clock,
    title: "Triagem automática",
    description: "Boas-vindas, triagem e captura de dados automatizada.",
  },
  {
    icon: Calendar,
    title: "Agendamentos",
    description: "Agendamentos automáticos e lembretes inteligentes.",
  },
  {
    icon: Target,
    title: "Campanhas segmentadas",
    description: "Segmente por tags, origem ou etapa do funil.",
  },
]

export function Automation() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Automação e Chatbot
          </h2>
          <p className="text-xl text-muted-foreground">Atenda mais com menos esforço</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4">
              <div className="rounded-full bg-secondary/10 p-4">
                <feature.icon className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
