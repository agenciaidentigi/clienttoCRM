import { MessageSquare, Mail, MapPin, Instagram } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Image src="/logo-clientto.svg" alt="Clientto Logo" width={180} height={42} className="h-10 w-auto mb-2" />
            <h3 className="text-2xl font-bold">Clientto</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Plataforma de CRM e atendimento inteligente para pequenos e médios negócios.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                  Planos
                </a>
              </li>
              <li>
                <a href="#demo" className="text-muted-foreground hover:text-foreground transition-colors">
                  Demonstração
                </a>
              </li>
              <li>
                <a href="/privacidade" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacidade
                </a>
              </li>
              <li>
                <a href="/termos" className="text-muted-foreground hover:text-foreground transition-colors">
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MessageSquare className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href={process.env.NEXT_PUBLIC_WHATSAPP_URL || "#"}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:contato@clientto.com.br"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  contato@clientto.com.br
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">Palmas, TO - Brasil</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/clientto_crm"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="h-5 w-5" />
                <span className="text-sm">Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Clientto. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
