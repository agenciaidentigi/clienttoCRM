import { Shield, Users, FileText, Plug } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Perfis e permissões",
    description: "Controle de acesso por usuário.",
  },
  {
    icon: Users,
    title: "Múltiplas empresas",
    description: "Franquias e unidades na mesma plataforma.",
  },
  {
    icon: FileText,
    title: "Histórico completo",
    description: "Registro de atividades e conversas.",
  },
  {
    icon: Plug,
    title: "API segura",
    description: "Integração com ERPs, CRMs e gateways.",
  },
]

export function Security() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Segurança e gestão
          </h2>
          <p className="text-xl text-muted-foreground">Controle total sobre sua operação</p>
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
