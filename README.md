# Clientto - Landing Page

Landing page moderna e profissional para a plataforma Clientto de CRM e atendimento inteligente focada em PMEs brasileiras.

## 🚀 Tecnologias

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Lucide Icons

## 📦 Instalação

\`\`\`bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start
\`\`\`

## ⚙️ Configuração

### Variáveis de Ambiente

Crie o arquivo `.env.local` na raiz do projeto:

\`\`\`env
# Google Analytics (Opcional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# WhatsApp Business (Obrigatório)
NEXT_PUBLIC_WHATSAPP_URL=https://wa.me/5511999999999?text=Olá,%20vim%20do%20site%20e%20gostaria%20de%20conhecer%20o%20Clientto

# Endpoint do Formulário de Demonstração (Obrigatório)
NEXT_PUBLIC_DEMO_FORM_ENDPOINT=https://seu-backend.com/api/demo
# OU usar webhook direto:
# NEXT_PUBLIC_DEMO_FORM_ENDPOINT=https://hooks.zapier.com/hooks/catch/xxxxx/yyyyy/
\`\`\`

### Tabela de Variáveis

| Variável | Tipo | Descrição | Obrigatória | Padrão |
|----------|------|-----------|-------------|--------|
| `NEXT_PUBLIC_GA_ID` | string | ID do Google Analytics 4 | Não | - |
| `NEXT_PUBLIC_WHATSAPP_URL` | string | URL completa do WhatsApp com mensagem pré-formatada | Sim | - |
| `NEXT_PUBLIC_DEMO_FORM_ENDPOINT` | string | Endpoint POST para envio do formulário | Sim | `/api/demo` |

**Importante**: Variáveis com prefixo `NEXT_PUBLIC_` são expostas no client-side. Nunca coloque chaves secretas nessas variáveis.

## 🎨 Personalização

### Cores
Edite o arquivo `app/globals.css` para ajustar a paleta de cores verde e roxo.

### Conteúdo
Os textos estão organizados em componentes dentro de `components/sections/`. Cada seção pode ser editada individualmente.

### Planos e Preços
Edite o arquivo `components/sections/pricing.tsx` para atualizar valores e recursos dos planos.

### CTAs e Links
- WhatsApp: Configure via variável de ambiente `NEXT_PUBLIC_WHATSAPP_URL`
- Formulário: Configure o endpoint via `NEXT_PUBLIC_DEMO_FORM_ENDPOINT`

### Rotas e Navegação

Todas as seções usam navegação por âncora (`#id`):

| Link | Seção | Componente |
|------|-------|------------|
| `/#hero` | Hero / Início | `hero.tsx` |
| `/#problemas` | Problemas | `problems.tsx` |
| `/#beneficios` | Benefícios | `benefits.tsx` |
| `/#modulos` | Módulos | `modules.tsx` |
| `/#precos` | Preços | `pricing.tsx` |
| `/#roi` | Calculadora ROI | `roi.tsx` |
| `/#demo` | Demonstração | `demo.tsx` |
| `/#faq` | FAQ | `faq.tsx` |

## 📱 Recursos

- ✅ Responsivo (mobile-first)
- ✅ SEO otimizado (meta tags, Open Graph, Twitter Cards)
- ✅ JSON-LD (Organization, Product, FAQ)
- ✅ CTA sticky no mobile
- ✅ Botão flutuante do WhatsApp
- ✅ Calculadora de ROI interativa
- ✅ Formulário de demonstração
- ✅ Accordion para FAQ
- ✅ Tabs para módulos
- ✅ Acessibilidade (WCAG AA)

## 🔗 Endpoints e Formulários

### Formulário de Demonstração

**Localização**: `components/sections/demo.tsx`

**Campos do Formulário**:
- `name` (obrigatório) - Nome completo
- `email` (obrigatório) - E-mail válido
- `phone` (obrigatório) - Telefone/WhatsApp
- `company` (obrigatório) - Nome da empresa
- `segment` (opcional) - Segmento de atuação
- `message` (opcional) - Mensagem adicional

**Endpoint Configurado**:
\`\`\`
URL: process.env.NEXT_PUBLIC_DEMO_FORM_ENDPOINT
Método: POST
Content-Type: application/json
\`\`\`

**Status Atual**: O formulário simula o envio com delay. Para conectar a um backend real, implemente:

\`\`\`typescript
// Adicionar em components/sections/demo.tsx
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  setLoading(true)

  const formData = new FormData(e.currentTarget)
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    company: formData.get('company'),
    segment: formData.get('segment'),
    message: formData.get('message'),
  }

  try {
    const response = await fetch(
      process.env.NEXT_PUBLIC_DEMO_FORM_ENDPOINT || '/api/demo',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }
    )

    if (response.ok) {
      setSuccess(true)
      e.currentTarget.reset()
      setTimeout(() => setSuccess(false), 5000)
    }
  } catch (error) {
    console.error('Erro ao enviar formulário:', error)
  } finally {
    setLoading(false)
  }
}
\`\`\`

### Links e Integrações Externas

#### WhatsApp Business
**Variável**: `NEXT_PUBLIC_WHATSAPP_URL`

**Usado em**:
- `components/sections/hero.tsx` (linha 27) - CTA principal
- `components/whatsapp-button.tsx` (linha 8) - Botão flutuante
- `components/mobile-cta.tsx` - CTA sticky mobile
- `components/sections/footer.tsx` (linha 49) - Links do rodapé

**Formato recomendado**:
\`\`\`
https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20conhecer%20o%20Clientto
\`\`\`

#### Google Analytics
**Variável**: `NEXT_PUBLIC_GA_ID`

**Implementado em**: `app/layout.tsx`

**Formato**: `G-XXXXXXXXXX`

**Eventos rastreados**:
- Page views automáticos
- Scroll depth
- Cliques em CTAs (configurável)

## 📄 Estrutura

\`\`\`
clientto-landing/
├── app/
│   ├── layout.tsx              # Layout raiz + SEO + Google Analytics
│   ├── page.tsx                # Página home (importa todas as seções)
│   └── globals.css             # Estilos globais + design tokens Tailwind v4
│
├── components/
│   ├── sections/               # Seções da landing page (18 seções)
│   │   ├── hero.tsx            # [#hero] Hero com CTA e imagem preview
│   │   ├── problems.tsx        # [#problemas] 6 problemas principais
│   │   ├── what-is.tsx         # [#o-que-e] Definição do Clientto
│   │   ├── benefits.tsx        # [#beneficios] 6 benefícios em cards
│   │   ├── modules.tsx         # [#modulos] 3 módulos (Atendimento, Gestão, Marketing)
│   │   ├── channels.tsx        # [#canais] Canais de atendimento
│   │   ├── team-work.tsx       # [#equipe] Trabalho em equipe
│   │   ├── automation.tsx      # [#automacao] Automação e chatbots
│   │   ├── intelligence.tsx    # [#ia] Inteligência artificial
│   │   ├── use-case-academy.tsx      # [#caso-academia] Caso de uso
│   │   ├── use-case-restaurant.tsx   # [#caso-restaurante] Caso de uso
│   │   ├── use-case-delivery.tsx     # [#caso-delivery] Caso de uso
│   │   ├── pricing.tsx         # [#precos] 3 planos com tabela comparativa
│   │   ├── roi.tsx             # [#roi] Calculadora interativa de ROI
│   │   ├── demo.tsx            # [#demo] Formulário + preview da tela
│   │   ├── faq.tsx             # [#faq] 8 perguntas com accordion
│   │   └── footer.tsx          # Footer com links e redes sociais
│   │
│   ├── navbar.tsx              # Barra de navegação responsiva
│   ├── whatsapp-button.tsx     # Botão flutuante fixo (desktop/mobile)
│   ├── mobile-cta.tsx          # CTA sticky no rodapé (apenas mobile)
│   ├── json-ld.tsx             # Structured data para SEO
│   │
│   └── ui/                     # Componentes shadcn/ui (não editar diretamente)
│       ├── accordion.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── tabs.tsx
│       └── ...
│
├── lib/
│   └── utils.ts                # Utilitário cn() para merge de classes
│
├── hooks/
│   ├── use-mobile.ts           # Hook para detecção de mobile
│   └── use-toast.ts            # Sistema de toast notifications
│
├── public/                     # Assets estáticos
│   ├── tela-atendimentos-crm-filas-contatos.jpg
│   ├── tela-crm-plataforma-contatos.jpg
│   ├── tela-relatorios-graficos.jpg
│   └── ...
│
├── .env.local                  # Variáveis de ambiente (criar manualmente)
├── next.config.mjs             # Configuração do Next.js
├── tailwind.config.ts          # Configuração do Tailwind (v4)
├── tsconfig.json               # Configuração do TypeScript
└── package.json                # Dependências do projeto
\`\`\`

## 📊 SEO e Analytics

### Meta Tags Configuradas

- Title: "Clientto - CRM e Atendimento Inteligente para PMEs"
- Description: Otimizada para busca
- Open Graph (Facebook, LinkedIn)
- Twitter Cards
- Canonical URLs
- Structured Data (JSON-LD):
  - Organization
  - WebSite (com SearchAction)
  - FAQPage

### Google Analytics 4

Configurado em `app/layout.tsx`. Para adicionar eventos personalizados:

\`\`\`typescript
// Em qualquer componente client-side
'use client'

const trackEvent = (eventName: string, params?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, {
      ...params,
      page_path: window.location.pathname,
    })
  }
}

// Exemplo de uso:
<Button onClick={() => {
  trackEvent('cta_click', {
    button_location: 'hero',
    button_text: 'Agendar Demonstração',
  })
}}>
  Agendar Demonstração
</Button>
\`\`\`

## 🔧 Próximos Passos

1. Substituir placeholders de imagens por imagens reais
2. Configurar endpoint real para o formulário de demonstração
3. Adicionar Google Analytics ID
4. Configurar número do WhatsApp
5. Ajustar valores e limites dos planos
6. Adicionar robots.txt e sitemap.xml personalizados

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através do WhatsApp configurado ou email.

## 🚀 Deploy

### Vercel (Recomendado)

1. **Via v0**: Clique no botão "Publish" no topo do v0
2. **Via GitHub**: 
   - Push para repositório GitHub
   - Conectar no dashboard da Vercel
   - Configurar variáveis de ambiente
   - Deploy automático

### Outras Plataformas

- **Netlify**: Compatível (configurar build command: `npm run build`)
- **Railway**: Compatível
- **AWS Amplify**: Compatível
- **Cloudflare Pages**: Compatível

### Checklist Pré-Deploy

- [ ] Configurar `NEXT_PUBLIC_WHATSAPP_URL`
- [ ] Configurar `NEXT_PUBLIC_DEMO_FORM_ENDPOINT`
- [ ] Adicionar `NEXT_PUBLIC_GA_ID` (opcional)
- [ ] Substituir imagens placeholder por imagens reais
- [ ] Testar formulário de demonstração
- [ ] Validar links de navegação
- [ ] Testar responsividade em dispositivos móveis
- [ ] Verificar tempo de carregamento
- [ ] Validar meta tags e SEO
