"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Calendar, Zap } from "lucide-react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ROI() {
  const [leads, setLeads] = useState(50)
  const [ticket, setTicket] = useState(150)

  const additionalConversion = Math.round(leads * 0.15)
  const monthlyRevenue = additionalConversion * ticket
  const quarterlyRevenue = monthlyRevenue * 3

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
            ROI rápido e mensurável
          </h2>
          <p className="text-xl text-muted-foreground">Veja o impacto no seu negócio</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Calculadora de ROI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="leads">Leads por mês</Label>
                  <Input
                    id="leads"
                    type="number"
                    value={leads}
                    onChange={(e) => setLeads(Number(e.target.value))}
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ticket">Ticket médio (R$)</Label>
                  <Input
                    id="ticket"
                    type="number"
                    value={ticket}
                    onChange={(e) => setTicket(Number(e.target.value))}
                    min="0"
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col items-center text-center space-y-2 p-4 rounded-lg bg-muted">
                  <TrendingUp className="h-8 w-8 text-primary" />
                  <div className="text-2xl font-bold">+15%</div>
                  <div className="text-sm text-muted-foreground">Conversão adicional</div>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 p-4 rounded-lg bg-muted">
                  <Zap className="h-8 w-8 text-primary" />
                  <div className="text-2xl font-bold">+{additionalConversion}</div>
                  <div className="text-sm text-muted-foreground">Vendas/mês</div>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 p-4 rounded-lg bg-muted">
                  <DollarSign className="h-8 w-8 text-primary" />
                  <div className="text-2xl font-bold">R$ {monthlyRevenue.toLocaleString("pt-BR")}</div>
                  <div className="text-sm text-muted-foreground">Receita/mês</div>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 p-4 rounded-lg bg-muted">
                  <Calendar className="h-8 w-8 text-primary" />
                  <div className="text-2xl font-bold">R$ {quarterlyRevenue.toLocaleString("pt-BR")}</div>
                  <div className="text-sm text-muted-foreground">Em 3 meses</div>
                </div>
              </div>

              <div className="text-center space-y-2 pt-4">
                <p className="text-lg font-semibold">O custo da plataforma se paga com poucas conversões adicionais</p>
                <p className="text-muted-foreground">Ganho contínuo com automação e campanhas segmentadas</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
