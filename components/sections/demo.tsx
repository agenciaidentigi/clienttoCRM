"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import Image from "next/image"

export function Demo() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    // Simular envio (substituir por endpoint real)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setLoading(false)
    setSuccess(true)

    setTimeout(() => setSuccess(false), 5000)
  }

  return (
    <section id="demo" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            Veja o Clientto em ação
          </h2>
          <p className="text-xl text-muted-foreground">Agende uma demonstração personalizada</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 max-w-6xl mx-auto items-start">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Agendar Demonstração</CardTitle>
              <CardDescription className="text-base">Preencha o formulário e entraremos em contato</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome completo</Label>
                  <Input id="name" required placeholder="Seu nome" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" required placeholder="seu@email.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone/WhatsApp</Label>
                  <Input id="phone" required placeholder="(00) 00000-0000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Empresa</Label>
                  <Input id="company" required placeholder="Nome da empresa" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="segment">Segmento</Label>
                  <Input id="segment" placeholder="Ex: Academia, Restaurante, E-commerce" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem (opcional)</Label>
                  <Textarea id="message" placeholder="Conte-nos sobre suas necessidades" rows={3} />
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Enviando...
                    </>
                  ) : success ? (
                    "Enviado com sucesso!"
                  ) : (
                    "Solicitar Demonstração"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-xl">Prévia da Plataforma</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-muted">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%2002-utC3ZJSGs1vVZglwXWY2wlnDWrh4rJ.png"
                    alt="Tela de atendimentos do Clientto"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 space-y-2">
                  <h4 className="font-semibold">Tela de Atendimentos</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Visualização por status (Atendido / Aguardando)</li>
                    <li>• Filtros e busca avançada</li>
                    <li>• Acesso rápido a Filas, Respostas rápidas e Contatos</li>
                    <li>• Integração com Campanhas, Kanban e Tarefas</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
