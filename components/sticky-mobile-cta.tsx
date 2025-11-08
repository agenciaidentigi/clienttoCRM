import { Button } from "@/components/ui/button"

export function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background border-t p-4 shadow-lg">
      <Button size="lg" className="w-full" asChild>
        <a href="#demo">Teste o Clientto</a>
      </Button>
    </div>
  )
}
