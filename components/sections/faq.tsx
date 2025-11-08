import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Preciso da API oficial do WhatsApp?",
    answer:
      "Depende do cenário e volume de atendimento. Suportamos diferentes tipos de integrações com WhatsApp, incluindo a API oficial do WhatsApp Business. Nossa equipe pode orientar sobre a melhor opção para o seu caso.",
  },
  {
    question: "Quantos usuários e números posso ter?",
    answer:
      "Isso varia conforme o plano escolhido. O plano Básico suporta até 3 usuários e 1 número, o Pro até 10 usuários com múltiplos números, e o Enterprise oferece usuários e números ilimitados.",
  },
  {
    question: "Posso migrar meus contatos existentes?",
    answer:
      "Sim! Você pode importar seus contatos via planilha (CSV/Excel) ou através de integrações com outros sistemas. Nossa equipe auxilia no processo de migração durante a implantação.",
  },
  {
    question: "Há suporte e treinamento?",
    answer:
      "Sim, oferecemos suporte completo e treinamento para sua equipe. Incluímos material de apoio, sessões práticas de treinamento e acompanhamento nas primeiras semanas de operação.",
  },
  {
    question: "Como funciona a automação e o chatbot?",
    answer:
      "Nosso construtor visual permite criar fluxos de conversa sem programação. Você pode configurar mensagens automáticas, triagem de atendimentos, captura de dados e muito mais, tudo de forma intuitiva.",
  },
  {
    question: "Posso integrar com meu sistema atual?",
    answer:
      "Sim! Oferecemos API REST completa e webhooks para integração com ERPs, CRMs, sistemas de pagamento e outras ferramentas que você já utiliza.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Perguntas frequentes
          </h2>
          <p className="text-xl text-muted-foreground">Tire suas dúvidas sobre o Clientto</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
