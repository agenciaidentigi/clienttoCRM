export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Clientto",
    description: "Plataforma de CRM e atendimento inteligente para pequenos e médios negócios",
    url: "https://clientto.com.br",
    logo: "https://clientto.com.br/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      availableLanguage: "Portuguese",
    },
  }

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Clientto",
    applicationCategory: "BusinessApplication",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "BRL",
    },
    description: "Atendimento unificado, automação e produtividade para pequenos e médios negócios",
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Preciso da API oficial do WhatsApp?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Depende do cenário e volume de atendimento. Suportamos diferentes tipos de integrações com WhatsApp.",
        },
      },
      {
        "@type": "Question",
        name: "Quantos usuários e números posso ter?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Varia conforme o plano: Básico até 3 usuários, Pro até 10 usuários, Enterprise ilimitado.",
        },
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  )
}
