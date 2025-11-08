import { BarChart, TrendingUp, Download, Target } from "lucide-react"

const features = [
  {
    icon: BarChart,
    title: "Painel completo",
    description: "Volume de atendimentos, tempos médios e conversão.",
  },
  {
    icon: TrendingUp,
    title: "Acompanhamento detalhado",
    description: "Por fila, usuário e campanha.",
  },
  {
    icon: Download,
    title: "Exportação de dados",
    description: "Exporte para BI e planilhas facilmente.",
  },
  {
    icon: Target,
    title: "Indicadores estratégicos",
    description: "Decisões de marketing e operação baseadas em dados.",
  },
]

export function Intelligence() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Inteligência e relatórios
          </h2>
          <p className="text-xl text-muted-foreground">Tome decisões baseadas em dados reais</p>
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
