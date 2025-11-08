import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  return (
    <a
      href={process.env.NEXT_PUBLIC_WHATSAPP_URL || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 hidden md:block"
    >
      <Button size="lg" className="rounded-full h-14 w-14 shadow-lg hover:scale-110 transition-transform">
        <MessageCircle className="h-6 w-6" />
        <span className="sr-only">Falar no WhatsApp</span>
      </Button>
    </a>
  )
}
