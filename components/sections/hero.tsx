import { Button } from "@/components/ui/button"
import { MessageSquare, Calendar } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="mb-6">
              <Image
                src="/logo-clientto.svg"
                alt="Clientto Logo"
                width={240}
                height={56}
                priority
                className="h-12 w-auto md:h-14"
              />
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
                Clientto – Plataforma de CRM e Atendimento Inteligente
              </h1>
              <p className="text-xl text-muted-foreground text-pretty md:text-2xl">
                Atendimento unificado, automação e produtividade para pequenos e médios negócios.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="text-lg" asChild>
                <a href="#demo">
                  <Calendar className="mr-2 h-5 w-5" />
                  Agendar Demonstração
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg bg-transparent" asChild>
                <a href={process.env.NEXT_PUBLIC_WHATSAPP_URL || "#"} target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-border bg-card shadow-2xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%2001-tb1CxKN4Vlxx4D55V4DA0AJ5pxyt8u.png"
                alt="Interface da plataforma Clientto"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
