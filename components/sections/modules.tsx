import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Megaphone, Workflow, Kanban, Settings, Plug, BarChart } from "lucide-react"

const modules = [
  {
    id: "comunicacao",
    title: "Comunicação",
    icon: MessageSquare,
    items: ["Atendimentos", "Respostas rápidas", "Contatos", "Agendamentos", "Tags", "Chat Interno"],
  },
  {
    id: "campanhas",
    title: "Campanhas",
    icon: Megaphone,
    items: ["Fluxos de campanha", "Disparos segmentados", "Segmentação por tags", "Campanhas programadas"],
  },
  {
    id: "automacao",
    title: "Automação",
    icon: Workflow,
    items: ["Construtor de Fluxo", "Fluxo de campanha", "Fluxo de conversa", "Chatbot inteligente"],
  },
  {
    id: "produtividade",
    title: "Produtividade",
    icon: Kanban,
    items: ["Kanban visual", "Tarefas e lembretes", "Lista de arquivos", "Gestão de follow-ups"],
  },
  {
    id: "admin",
    title: "Administração",
    icon: Settings,
    items: ["Usuários e permissões", "Filas & Chatbot", "Múltiplas empresas", "Configurações gerais"],
  },
  {
    id: "integracoes",
    title: "Integrações",
    icon: Plug,
    items: ["API REST", "OpenAI", "Webhooks", "Conexões personalizadas"],
  },
  {
    id: "relatorios",
    title: "Relatórios",
    icon: BarChart,
    items: ["Painel de KPIs", "Relatórios de atendimento", "Métricas de conversão", "Exportação de dados"],
  },
]

export function Modules() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Módulos do sistema
          </h2>
          <p className="text-xl text-muted-foreground">Tudo que você precisa em um só lugar</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="comunicacao" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-7 h-auto gap-2">
              {modules.map((module) => (
                <TabsTrigger key={module.id} value={module.id} className="flex flex-col gap-2 py-3">
                  <module.icon className="h-5 w-5" />
                  <span className="text-xs">{module.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>
            {modules.map((module) => (
              <TabsContent key={module.id} value={module.id} className="mt-8">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-primary/10 p-3">
                        <module.icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{module.title}</CardTitle>
                        <CardDescription className="text-base mt-1">
                          Recursos essenciais para {module.title.toLowerCase()}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid gap-3 md:grid-cols-2">
                      {module.items.map((item, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  )
}
