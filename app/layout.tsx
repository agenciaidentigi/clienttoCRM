import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Clientto – Plataforma de CRM e Atendimento Inteligente",
  description:
    "Atendimento unificado, automação e produtividade para pequenos e médios negócios. Centralize WhatsApp, contatos, tarefas e campanhas num só lugar.",
  keywords: "CRM, atendimento, WhatsApp, automação, chatbot, campanhas, pequenos negócios, PME",
  authors: [{ name: "Clientto" }],
  openGraph: {
    title: "Clientto – Plataforma de CRM e Atendimento Inteligente",
    description: "Atendimento unificado, automação e produtividade para pequenos e médios negócios.",
    type: "website",
    locale: "pt_BR",
    siteName: "Clientto",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clientto – Plataforma de CRM e Atendimento Inteligente",
    description: "Atendimento unificado, automação e produtividade para pequenos e médios negócios.",
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Placeholder para Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )}
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
