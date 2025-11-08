import { MessageSquare, Plug, Sparkles, Webhook } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const channels = [
  {
    icon: MessageSquare,
    title: "WhatsApp Business",
    description: "Múltiplos números e filas de atendimento integradas.",
  },
  {
    icon: Plug,
    title: "Integrações via API",
    description: "Conecte com sistemas internos e externos facilmente.",
  },
  {
    icon: Sparkles,
    title: "OpenAI",
    description: "Respostas assistidas e produtividade de conteúdo com IA.",
  },
  {
    icon: Webhook,
    title: "Webhooks",
    description: "Automação e sincronização em tempo real.",
  },
]

export function Channels() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Canais e integrações
          </h2>
          <p className="text-xl text-muted-foreground">Conecte-se onde seus clientes estão</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {channels.map((channel, index) => (
            <Card key={index} className="border-2">
              <CardHeader>
                <div className="rounded-full bg-secondary/10 p-3 w-fit mb-4">
                  <channel.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl">{channel.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{channel.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">* Canais extras podem variar conforme plano e implantação</p>
        </div>
      </div>
    </section>
  )
}
