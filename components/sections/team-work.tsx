import { Users, GitBranch, Tag, Zap } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Filas por setor",
    description: "Comercial, Suporte, Financeiro e mais.",
  },
  {
    icon: GitBranch,
    title: "Distribuição inteligente",
    description: "Regras de distribuição e transferência de tickets.",
  },
  {
    icon: Tag,
    title: "Tags e SLAs",
    description: "Prazos e prioridades simples de gerenciar.",
  },
  {
    icon: Zap,
    title: "Respostas rápidas",
    description: "Modelos de mensagem para agilizar atendimento.",
  },
]

export function TeamWork() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Atendimento em equipe com performance
          </h2>
          <p className="text-xl text-muted-foreground">Organize seu time para máxima eficiência</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4">
              <div className="rounded-full bg-primary/10 p-4">
                <feature.icon className="h-10 w-10 text-primary" />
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
