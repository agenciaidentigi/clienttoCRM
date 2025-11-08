import { Layers, Users, Workflow, Zap } from "lucide-react"

const features = [
  {
    icon: Layers,
    title: "Plataforma omnichannel",
    description: "Plataforma de CRM e atendimento omnichannel com foco em WhatsApp.",
  },
  {
    icon: Users,
    title: "Tudo centralizado",
    description: "Centraliza conversas, contatos, tarefas e campanhas num só lugar.",
  },
  {
    icon: Workflow,
    title: "Trabalho em equipe",
    description: "Permite equipes trabalhando em filas com regras claras.",
  },
  {
    icon: Zap,
    title: "Automação nativa",
    description: "Automação nativa para fluxos de conversa, campanhas e bots.",
  },
]

export function WhatIs() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            O que é o Clientto?
          </h2>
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
