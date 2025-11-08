const steps = [
  {
    number: "1",
    title: "Diagnóstico e setup",
    description: "Configuração de filas, usuários, integrações e mensagens-padrão.",
  },
  {
    number: "2",
    title: "Automação e campanhas",
    description: "Construção de fluxos e segmentações personalizadas.",
  },
  {
    number: "3",
    title: "Treinamento e operação",
    description: "Primeiras semanas com suporte próximo e assistido.",
  },
]

export function Implementation() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Implantação em 3 passos
          </h2>
          <p className="text-xl text-muted-foreground">Rápido, simples e com suporte completo</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={index} className="relative flex items-start gap-8 md:gap-16">
                  <div className="flex items-center md:w-1/2 md:justify-end">
                    <div className="flex-1 md:text-right">
                      <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold shadow-lg">
                    {step.number}
                  </div>

                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
