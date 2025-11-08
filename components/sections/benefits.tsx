import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, TrendingUp, Users, BarChart } from "lucide-react"
import { CheckCircle2, MessageSquare, Calendar, ListTodo, Workflow } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Respostas mais rápidas",
    description: "Respostas mais rápidas e padronizadas para seus clientes.",
  },
  {
    icon: TrendingUp,
    title: "Mais vendas",
    description: "Follow-up automático e campanhas segmentadas aumentam conversões.",
  },
  {
    icon: Users,
    title: "Gestão simples",
    description: "Controle quem atende, quando e como de forma clara.",
  },
  {
    icon: BarChart,
    title: "Visão por relatório",
    description: "Entenda o que funciona e o que precisa ajustar.",
  },
]

const resources = [
  { icon: MessageSquare, text: "Atendimentos" },
  { icon: Zap, text: "Respostas rápidas" },
  { icon: Users, text: "Contatos e Tags" },
  { icon: Users, text: "Filas e permissões" },
  { icon: Calendar, text: "Agendamentos" },
  { icon: ListTodo, text: "Tarefas e Kanban" },
  { icon: Workflow, text: "Construtor de Fluxo" },
  { icon: CheckCircle2, text: "Chatbot e Campanhas" },
]

export function Benefits() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Por que escolher o Clientto
          </h2>
          <p className="text-xl text-muted-foreground">Benefícios reais para o seu negócio</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto mb-20">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-2">
              <CardHeader>
                <div className="rounded-full bg-primary/10 p-3 w-fit mb-4">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mx-auto max-w-3xl text-center mb-12">
          <h3 className="text-2xl font-bold tracking-tight mb-4">Recursos principais</h3>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {resources.map((resource, index) => (
            <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-card border">
              <resource.icon className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="font-medium">{resource.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
