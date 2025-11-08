# Clientto - Estrutura WordPress
## Guia Completo para Migração e Desenvolvimento

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Plugins Recomendados](#plugins-recomendados)
3. [Estrutura de Páginas](#estrutura-de-páginas)
4. [Componentes e Shortcodes](#componentes-e-shortcodes)
5. [Estilos CSS Customizados](#estilos-css-customizados)
6. [JavaScript Necessário](#javascript-necessário)
7. [Configurações do Tema](#configurações-do-tema)
8. [Formulários e Integrações](#formulários-e-integrações)
9. [SEO e Metadados](#seo-e-metadados)
10. [Guia de Implementação](#guia-de-implementação)

---

## 🎯 Visão Geral

Este documento mapeia toda a estrutura do site Next.js do Clientto para WordPress, permitindo desenvolvimento e manutenção contínua da landing page usando WordPress como CMS.

**Estrutura Atual:**
- 18 seções modulares
- Paleta de cores: Verde (#10B981) e Roxo (#A855F7)
- Design responsivo mobile-first
- Formulários integrados
- Calculadora de ROI interativa
- FAQ dinâmico com accordion
- CTAs sticky para mobile

---

## 🔌 Plugins Recomendados

### Essenciais

1. **Elementor Pro** ou **Oxygen Builder**
   - Para construção visual das seções
   - Shortcodes personalizados
   - Formulários integrados

2. **Advanced Custom Fields (ACF) Pro**
   - Gerenciar conteúdo das seções
   - Campos customizados para módulos
   - Repetidores para benefícios, FAQ, etc.

3. **WPCode** ou **Code Snippets**
   - Adicionar CSS e JavaScript customizados
   - Criar shortcodes personalizados

4. **Contact Form 7** ou **WPForms**
   - Formulário de demonstração
   - Integração com webhooks/CRM

5. **Yoast SEO** ou **Rank Math**
   - Schema.org (JSON-LD)
   - Meta tags e Open Graph
   - Sitemap XML

### Opcionais

6. **WP Rocket** - Cache e performance
7. **Google Analytics Dashboard for WP** - Analytics
8. **Really Simple SSL** - SSL/HTTPS
9. **UpdraftPlus** - Backups automáticos
10. **WP Smush** - Otimização de imagens

---

## 📄 Estrutura de Páginas

### Página Principal (Home)

**URL:** `https://seusite.com/`

**Template:** `page-home.php` ou Page Builder

**Seções na Ordem:**

1. Hero
2. Problems (Problemas)
3. What Is (O que é)
4. Benefits (Benefícios)
5. Modules (Módulos)
6. Channels (Canais)
7. Team Work (Trabalho em Equipe)
8. Automation (Automação)
9. Productivity (Produtividade)
10. Intelligence (Inteligência)
11. Security (Segurança)
12. Use Case Academy (Caso de Uso: Academia)
13. Use Case Restaurant (Caso de Uso: Restaurante)
14. Implementation (Implementação)
15. Pricing (Preços)
16. ROI Calculator (Calculadora de ROI)
17. FAQ (Perguntas Frequentes)
18. Demo Form (Formulário de Demonstração)
19. Footer (Rodapé)

**Componentes Fixos:**
- WhatsApp Button (Botão flutuante)
- Sticky Mobile CTA (Barra inferior no mobile)

---

## 🧩 Componentes e Shortcodes

### 1. Hero Section

**Shortcode:** `[clientto_hero]`

\`\`\`php
function clientto_hero_shortcode() {
    ob_start();
    ?>
    <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div class="container mx-auto px-4 py-20 relative z-10">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div class="text-center lg:text-left space-y-6">
                    <img src="<?php echo get_template_directory_uri(); ?>/assets/logo-clientto.svg" alt="Clientto Logo" class="h-16 mx-auto lg:mx-0">
                    <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                        <span class="text-balance">Atendimento inteligente que </span>
                        <span class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">transforma clientes</span>
                    </h1>
                    <p class="text-lg md:text-xl text-muted-foreground text-pretty">
                        Centralize conversas, automatize processos e conquiste mais clientes com a plataforma de CRM e atendimento feita para PMEs.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <a href="#demo" class="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-all shadow-lg hover:shadow-xl">
                            Solicitar Demonstração
                        </a>
                        <a href="<?php echo esc_url(get_option('clientto_whatsapp_url')); ?>" target="_blank" class="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all">
                            Falar no WhatsApp
                        </a>
                    </div>
                </div>
                <div class="relative">
                    <img src="<?php echo get_template_directory_uri(); ?>/assets/hero-dashboard.png" alt="Dashboard Clientto" class="rounded-2xl shadow-2xl">
                </div>
            </div>
        </div>
    </section>
    <?php
    return ob_get_clean();
}
add_shortcode('clientto_hero', 'clientto_hero_shortcode');
\`\`\`

**Campos ACF Necessários:**
- `hero_title` (Texto)
- `hero_subtitle` (Textarea)
- `hero_cta_primary` (Texto)
- `hero_cta_secondary` (Texto)
- `hero_image` (Imagem)

---

### 2. Problems Section

**Shortcode:** `[clientto_problems]`

\`\`\`php
function clientto_problems_shortcode() {
    $problems = array(
        array(
            'icon' => 'message-circle-x',
            'title' => 'Mensagens perdidas',
            'description' => 'Clientes sem resposta porque você não viu a mensagem no WhatsApp'
        ),
        array(
            'icon' => 'clock',
            'title' => 'Tempo perdido',
            'description' => 'Horas respondendo as mesmas perguntas todos os dias'
        ),
        array(
            'icon' => 'users-x',
            'title' => 'Clientes esquecidos',
            'description' => 'Sem controle de quem precisa de follow-up ou renovação'
        ),
        array(
            'icon' => 'chart-no-axes-column-decreasing',
            'title' => 'Sem dados claros',
            'description' => 'Não sabe quantos clientes novos vieram ou quanto vendeu'
        ),
    );
    
    ob_start();
    ?>
    <section id="problemas" class="py-20 bg-muted/30">
        <div class="container mx-auto px-4">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                    Problemas que você enfrenta todo dia
                </h2>
                <p class="text-lg text-muted-foreground text-pretty">
                    Sua empresa cresce, mas o atendimento não acompanha. Reconhece algum desses desafios?
                </p>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <?php foreach ($problems as $problem): ?>
                <div class="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div class="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                        <!-- Icon SVG aqui -->
                        <svg class="w-6 h-6 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <!-- Path do ícone -->
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-3"><?php echo esc_html($problem['title']); ?></h3>
                    <p class="text-muted-foreground"><?php echo esc_html($problem['description']); ?></p>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>
    <?php
    return ob_get_clean();
}
add_shortcode('clientto_problems', 'clientto_problems_shortcode');
\`\`\`

**Campos ACF Necessários:**
- `problems_title` (Texto)
- `problems_subtitle` (Textarea)
- `problems_list` (Repeater)
  - `icon` (Texto)
  - `title` (Texto)
  - `description` (Textarea)

---

### 3. Benefits Section

**Shortcode:** `[clientto_benefits]`

\`\`\`php
function clientto_benefits_shortcode() {
    $benefits = array(
        array(
            'icon' => 'zap',
            'title' => 'Atendimento 10x mais rápido',
            'description' => 'Respostas automáticas instantâneas e templates prontos economizam horas'
        ),
        array(
            'icon' => 'target',
            'title' => 'Nunca perca um cliente',
            'description' => 'Sistema de follow-up automático garante que nenhum lead seja esquecido'
        ),
        array(
            'icon' => 'trending-up',
            'title' => 'Venda mais com dados',
            'description' => 'Dashboards mostram exatamente onde focar para crescer'
        ),
        array(
            'icon' => 'users',
            'title' => 'Equipe sempre alinhada',
            'description' => 'Todo mundo vê o histórico completo de cada cliente'
        ),
        array(
            'icon' => 'smile',
            'title' => 'Clientes mais felizes',
            'description' => 'Atendimento rápido e personalizado aumenta satisfação'
        ),
        array(
            'icon' => 'shield-check',
            'title' => 'Dados seguros e organizados',
            'description' => 'Tudo centralizado, protegido e fácil de encontrar'
        ),
    );
    
    ob_start();
    ?>
    <section id="beneficios" class="py-20 bg-background">
        <div class="container mx-auto px-4">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                    Por que empresas escolhem o Clientto
                </h2>
                <p class="text-lg text-muted-foreground text-pretty">
                    Benefícios reais que transformam a forma como você atende e vende
                </p>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <?php foreach ($benefits as $benefit): ?>
                <div class="bg-card border border-border rounded-xl p-8 hover:shadow-lg hover:border-primary/50 transition-all">
                    <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6">
                        <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <!-- Path do ícone -->
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-4"><?php echo esc_html($benefit['title']); ?></h3>
                    <p class="text-muted-foreground"><?php echo esc_html($benefit['description']); ?></p>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>
    <?php
    return ob_get_clean();
}
add_shortcode('clientto_benefits', 'clientto_benefits_shortcode');
\`\`\`

---

### 4. Pricing Section

**Shortcode:** `[clientto_pricing]`

\`\`\`php
function clientto_pricing_shortcode() {
    ob_start();
    ?>
    <section id="precos" class="py-20 bg-muted/30">
        <div class="container mx-auto px-4">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                    Planos que cabem no seu bolso
                </h2>
                <p class="text-lg text-muted-foreground text-pretty">
                    Escolha o plano ideal para o tamanho do seu negócio
                </p>
            </div>
            
            <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <!-- Plano Starter -->
                <div class="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-shadow">
                    <div class="mb-6">
                        <h3 class="text-2xl font-bold mb-2">Starter</h3>
                        <p class="text-muted-foreground">Para começar</p>
                    </div>
                    <div class="mb-6">
                        <span class="text-4xl font-bold">R$ 97</span>
                        <span class="text-muted-foreground">/mês</span>
                    </div>
                    <ul class="space-y-3 mb-8">
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>1 usuário</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>1 canal de atendimento</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Até 500 contatos</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Respostas rápidas</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>CRM básico</span>
                        </li>
                    </ul>
                    <a href="#demo" class="block w-full text-center py-3 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all font-semibold">
                        Começar agora
                    </a>
                </div>

                <!-- Plano Professional (Destacado) -->
                <div class="bg-gradient-to-br from-primary to-secondary text-white rounded-2xl p-8 hover:shadow-2xl transition-shadow relative">
                    <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                        Mais Popular
                    </div>
                    <div class="mb-6">
                        <h3 class="text-2xl font-bold mb-2">Professional</h3>
                        <p class="text-white/80">Para crescer</p>
                    </div>
                    <div class="mb-6">
                        <span class="text-4xl font-bold">R$ 197</span>
                        <span class="text-white/80">/mês</span>
                    </div>
                    <ul class="space-y-3 mb-8">
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-white mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Até 5 usuários</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-white mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Canais ilimitados</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-white mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Até 5.000 contatos</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-white mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Automações completas</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-white mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Relatórios avançados</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-white mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Chatbot com IA</span>
                        </li>
                    </ul>
                    <a href="#demo" class="block w-full text-center py-3 rounded-xl bg-white text-primary hover:bg-white/90 transition-all font-semibold">
                        Começar agora
                    </a>
                </div>

                <!-- Plano Enterprise -->
                <div class="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-shadow">
                    <div class="mb-6">
                        <h3 class="text-2xl font-bold mb-2">Enterprise</h3>
                        <p class="text-muted-foreground">Sem limites</p>
                    </div>
                    <div class="mb-6">
                        <span class="text-4xl font-bold">R$ 497</span>
                        <span class="text-muted-foreground">/mês</span>
                    </div>
                    <ul class="space-y-3 mb-8">
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Usuários ilimitados</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Canais ilimitados</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Contatos ilimitados</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>API e Integrações</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Suporte prioritário</span>
                        </li>
                        <li class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-primary mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Treinamento dedicado</span>
                        </li>
                    </ul>
                    <a href="#demo" class="block w-full text-center py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-all font-semibold">
                        Falar com vendas
                    </a>
                </div>
            </div>
        </div>
    </section>
    <?php
    return ob_get_clean();
}
add_shortcode('clientto_pricing', 'clientto_pricing_shortcode');
\`\`\`

---

### 5. FAQ Section (Accordion)

**Shortcode:** `[clientto_faq]`

\`\`\`php
function clientto_faq_shortcode() {
    $faqs = array(
        array(
            'question' => 'Quanto tempo leva para implementar?',
            'answer' => 'A implementação básica leva apenas 1 dia. Nossa equipe configura tudo para você: conecta seus canais, importa contatos e treina sua equipe. Em 24 horas você já está atendendo clientes pelo Clientto.'
        ),
        array(
            'question' => 'Preciso de conhecimento técnico?',
            'answer' => 'Não! O Clientto foi feito para ser simples. Se você usa WhatsApp, já sabe usar nossa plataforma. Além disso, oferecemos treinamento completo e suporte sempre que precisar.'
        ),
        array(
            'question' => 'Posso testar antes de assinar?',
            'answer' => 'Sim! Oferecemos 14 dias de teste grátis em todos os planos, sem precisar de cartão de crédito. Você pode explorar todas as funcionalidades e decidir se o Clientto é ideal para seu negócio.'
        ),
        array(
            'question' => 'Meus dados ficam seguros?',
            'answer' => 'Absolutamente. Utilizamos criptografia de ponta a ponta, servidores seguros no Brasil e cumprimos todas as normas da LGPD. Seus dados e dos seus clientes estão protegidos.'
        ),
        array(
            'question' => 'Posso cancelar quando quiser?',
            'answer' => 'Sim, não há fidelidade. Você pode cancelar sua assinatura a qualquer momento, sem multas ou taxas. Acreditamos que você deve ficar porque ama o produto, não por contrato.'
        ),
        array(
            'question' => 'Tem integração com outros sistemas?',
            'answer' => 'Sim! Integramos com as principais plataformas: WhatsApp Business API, Instagram, Facebook Messenger, e-mail, e outras ferramentas via API ou Zapier.'
        ),
    );
    
    ob_start();
    ?>
    <section id="faq" class="py-20 bg-background">
        <div class="container mx-auto px-4">
            <div class="text-center max-w-3xl mx-auto mb-16">
                <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                    Perguntas Frequentes
                </h2>
                <p class="text-lg text-muted-foreground text-pretty">
                    Tire suas dúvidas sobre o Clientto
                </p>
            </div>
            
            <div class="max-w-3xl mx-auto space-y-4">
                <?php foreach ($faqs as $index => $faq): ?>
                <div class="bg-card border border-border rounded-xl overflow-hidden">
                    <button 
                        onclick="toggleFAQ(<?php echo $index; ?>)"
                        class="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                    >
                        <span class="font-semibold text-lg pr-8"><?php echo esc_html($faq['question']); ?></span>
                        <svg 
                            id="faq-icon-<?php echo $index; ?>"
                            class="w-5 h-5 text-muted-foreground transition-transform flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                    <div 
                        id="faq-content-<?php echo $index; ?>"
                        class="px-6 pb-5 text-muted-foreground hidden"
                    >
                        <?php echo esc_html($faq['answer']); ?>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>
    
    <script>
    function toggleFAQ(index) {
        const content = document.getElementById('faq-content-' + index);
        const icon = document.getElementById('faq-icon-' + index);
        
        if (content.classList.contains('hidden')) {
            content.classList.remove('hidden');
            icon.style.transform = 'rotate(180deg)';
        } else {
            content.classList.add('hidden');
            icon.style.transform = 'rotate(0deg)';
        }
    }
    </script>
    <?php
    return ob_get_clean();
}
add_shortcode('clientto_faq', 'clientto_faq_shortcode');
\`\`\`

---

### 6. Demo Form Section

**Shortcode:** `[clientto_demo_form]`

\`\`\`php
function clientto_demo_form_shortcode() {
    ob_start();
    ?>
    <section id="demo" class="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div class="container mx-auto px-4">
            <div class="max-w-2xl mx-auto">
                <div class="text-center mb-12">
                    <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                        Veja o Clientto em ação
                    </h2>
                    <p class="text-lg text-muted-foreground text-pretty">
                        Agende uma demonstração gratuita e descubra como transformar seu atendimento
                    </p>
                </div>
                
                <?php echo do_shortcode('[contact-form-7 id="FORM_ID_AQUI" title="Demo Form"]'); ?>
                
                <!-- OU use WPForms -->
                <?php // echo do_shortcode('[wpforms id="FORM_ID_AQUI"]'); ?>
                
            </div>
        </div>
    </section>
    <?php
    return ob_get_clean();
}
add_shortcode('clientto_demo_form', 'clientto_demo_form_shortcode');
\`\`\`

---

### 7. WhatsApp Floating Button

**Shortcode:** `[clientto_whatsapp_button]`

\`\`\`php
function clientto_whatsapp_button_shortcode() {
    $whatsapp_url = get_option('clientto_whatsapp_url', 'https://wa.me/5563999999999');
    ob_start();
    ?>
    <a 
        href="<?php echo esc_url($whatsapp_url); ?>"
        target="_blank"
        rel="noopener noreferrer"
        class="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BA5A] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all animate-bounce-slow"
        aria-label="Falar no WhatsApp"
    >
        <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
    </a>
    <?php
    return ob_get_clean();
}
add_shortcode('clientto_whatsapp_button', 'clientto_whatsapp_button_shortcode');
\`\`\`

---

### 8. Sticky Mobile CTA

**Shortcode:** `[clientto_sticky_cta]`

\`\`\`php
function clientto_sticky_cta_shortcode() {
    ob_start();
    ?>
    <div class="fixed bottom-0 left-0 right-0 z-40 bg-primary text-primary-foreground p-4 shadow-lg md:hidden">
        <a 
            href="#demo"
            class="block w-full text-center py-3 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors"
        >
            Solicitar Demonstração
        </a>
    </div>
    <?php
    return ob_get_clean();
}
add_shortcode('clientto_sticky_cta', 'clientto_sticky_cta_shortcode');
\`\`\`

---

## 🎨 Estilos CSS Customizados

### Arquivo: `style.css` ou via WPCode

\`\`\`css
/* =================================
   CLIENTTO - ESTILOS CUSTOMIZADOS
   ================================= */

/* Variáveis de Cor */
:root {
    --color-primary: #10B981;
    --color-primary-dark: #059669;
    --color-secondary: #A855F7;
    --color-secondary-dark: #9333EA;
    --color-background: #FFFFFF;
    --color-foreground: #171717;
    --color-muted: #F5F5F5;
    --color-muted-foreground: #737373;
    --color-border: #E5E5E5;
    --radius: 0.75rem;
}

/* Tipografia */
body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    color: var(--color-foreground);
    background-color: var(--color-background);
    line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.2;
}

/* Utilidades */
.text-balance {
    text-wrap: balance;
}

.text-pretty {
    text-wrap: pretty;
}

/* Gradientes */
.bg-gradient-primary {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
}

.text-gradient {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Grid Pattern */
.bg-grid-pattern {
    background-image: 
        linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
    background-size: 40px 40px;
}

/* Botões */
.btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 1rem 2rem;
    background-color: var(--color-primary);
    color: white;
    font-weight: 600;
    border-radius: var(--radius);
    transition: all 0.3s ease;
    text-decoration: none;
}

.btn-primary:hover {
    background-color: var(--color-primary-dark);
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
}

.btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 1rem 2rem;
    background-color: transparent;
    color: var(--color-primary);
    font-weight: 600;
    border: 2px solid var(--color-primary);
    border-radius: var(--radius);
    transition: all 0.3s ease;
    text-decoration: none;
}

.btn-secondary:hover {
    background-color: var(--color-primary);
    color: white;
}

/* Cards */
.card {
    background-color: white;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 2rem;
    transition: all 0.3s ease;
}

.card:hover {
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transform: translateY(-4px);
}

/* Animações */
@keyframes bounce-slow {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px);
    }
}

.animate-bounce-slow {
    animation: bounce-slow 2s ease-in-out infinite;
}

/* Responsivo */
@media (max-width: 768px) {
    h1 {
        font-size: 2rem;
    }
    h2 {
        font-size: 1.75rem;
    }
    
    .container {
        padding-left: 1rem;
        padding-right: 1rem;
    }
}

/* Smooth Scroll */
html {
    scroll-behavior: smooth;
}

/* Seção com espaçamento padrão */
section {
    padding-top: 5rem;
    padding-bottom: 5rem;
}

@media (max-width: 768px) {
    section {
        padding-top: 3rem;
        padding-bottom: 3rem;
    }
}
\`\`\`

---

## 📱 JavaScript Necessário

### Arquivo: `clientto-scripts.js` ou via WPCode

\`\`\`javascript
/* =================================
   CLIENTTO - SCRIPTS CUSTOMIZADOS
   ================================= */

// Smooth Scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Toggle FAQ
function toggleFAQ(index) {
    const content = document.getElementById('faq-content-' + index);
    const icon = document.getElementById('faq-icon-' + index);
    
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
    } else {
        content.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
    }
}

// ROI Calculator
function calculateROI() {
    const employees = parseInt(document.getElementById('roi-employees').value) || 1;
    const tickets = parseInt(document.getElementById('roi-tickets').value) || 10;
    const avgTime = parseInt(document.getElementById('roi-time').value) || 5;
    const hourlyRate = 25; // R$ por hora
    
    // Tempo total gasto por mês
    const monthlyMinutes = employees * tickets * avgTime * 22; // 22 dias úteis
    const monthlyHours = monthlyMinutes / 60;
    const monthlyCost = monthlyHours * hourlyRate;
    
    // Economia com Clientto (60% de redução no tempo)
    const timeSaved = monthlyHours * 0.6;
    const moneySaved = monthlyCost * 0.6;
    
    // Atualizar UI
    document.getElementById('roi-time-saved').textContent = Math.round(timeSaved) + ' horas/mês';
    document.getElementById('roi-money-saved').textContent = 'R$ ' + Math.round(moneySaved).toLocaleString('pt-BR');
    document.getElementById('roi-annual-saved').textContent = 'R$ ' + Math.round(moneySaved * 12).toLocaleString('pt-BR');
}

// Google Analytics - Tracking de Eventos
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// Tracking de cliques em CTAs
document.querySelectorAll('a[href="#demo"]').forEach(button => {
    button.addEventListener('click', function() {
        trackEvent('CTA', 'click', 'Demo Button');
    });
});

// Tracking de cliques no WhatsApp
document.querySelectorAll('a[href*="wa.me"]').forEach(button => {
    button.addEventListener('click', function() {
        trackEvent('Social', 'click', 'WhatsApp Button');
    });
});

// Lazy Loading para imagens
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// Ocultar Sticky CTA quando o formulário está visível
window.addEventListener('scroll', function() {
    const demoSection = document.getElementById('demo');
    const stickyCTA = document.querySelector('.fixed.bottom-0');
    
    if (demoSection && stickyCTA) {
        const demoRect = demoSection.getBoundingClientRect();
        if (demoRect.top < window.innerHeight && demoRect.bottom > 0) {
            stickyCTA.style.display = 'none';
        } else {
            stickyCTA.style.display = 'block';
        }
    }
});
\`\`\`

---

## ⚙️ Configurações do Tema

### functions.php

\`\`\`php
<?php
/* =================================
   CLIENTTO - FUNCTIONS.PHP
   ================================= */

// Enqueue Styles and Scripts
function clientto_enqueue_assets() {
    // Google Fonts
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap', array(), null);
    
    // Theme Styles
    wp_enqueue_style('clientto-style', get_stylesheet_uri(), array(), '1.0.0');
    
    // Custom Scripts
    wp_enqueue_script('clientto-scripts', get_template_directory_uri() . '/js/clientto-scripts.js', array(), '1.0.0', true);
    
    // Google Analytics
    $ga_id = get_option('clientto_ga_id');
    if ($ga_id) {
        wp_enqueue_script('google-analytics', 'https://www.googletagmanager.com/gtag/js?id=' . $ga_id, array(), null, false);
        wp_add_inline_script('google-analytics', "
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '{$ga_id}');
        ");
    }
}
add_action('wp_enqueue_scripts', 'clientto_enqueue_assets');

// Theme Support
function clientto_theme_support() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('custom-logo');
}
add_action('after_setup_theme', 'clientto_theme_support');

// Register Settings
function clientto_register_settings() {
    register_setting('clientto_options', 'clientto_whatsapp_url');
    register_setting('clientto_options', 'clientto_instagram_url');
    register_setting('clientto_options', 'clientto_ga_id');
    register_setting('clientto_options', 'clientto_demo_form_endpoint');
}
add_action('admin_init', 'clientto_register_settings');

// Admin Settings Page
function clientto_settings_page() {
    add_options_page(
        'Configurações Clientto',
        'Clientto',
        'manage_options',
        'clientto-settings',
        'clientto_settings_page_html'
    );
}
add_action('admin_menu', 'clientto_settings_page');

function clientto_settings_page_html() {
    if (!current_user_can('manage_options')) {
        return;
    }
    ?>
    <div class="wrap">
        <h1><?php echo esc_html(get_admin_page_title()); ?></h1>
        <form action="options.php" method="post">
            <?php
            settings_fields('clientto_options');
            do_settings_sections('clientto_options');
            ?>
            <table class="form-table">
                <tr>
                    <th scope="row"><label for="clientto_whatsapp_url">WhatsApp URL</label></th>
                    <td><input type="url" id="clientto_whatsapp_url" name="clientto_whatsapp_url" value="<?php echo esc_attr(get_option('clientto_whatsapp_url')); ?>" class="regular-text"></td>
                </tr>
                <tr>
                    <th scope="row"><label for="clientto_instagram_url">Instagram URL</label></th>
                    <td><input type="url" id="clientto_instagram_url" name="clientto_instagram_url" value="<?php echo esc_attr(get_option('clientto_instagram_url')); ?>" class="regular-text"></td>
                </tr>
                <tr>
                    <th scope="row"><label for="clientto_ga_id">Google Analytics ID</label></th>
                    <td><input type="text" id="clientto_ga_id" name="clientto_ga_id" value="<?php echo esc_attr(get_option('clientto_ga_id')); ?>" class="regular-text" placeholder="G-XXXXXXXXXX"></td>
                </tr>
                <tr>
                    <th scope="row"><label for="clientto_demo_form_endpoint">Demo Form Endpoint</label></th>
                    <td><input type="url" id="clientto_demo_form_endpoint" name="clientto_demo_form_endpoint" value="<?php echo esc_attr(get_option('clientto_demo_form_endpoint')); ?>" class="regular-text"></td>
                </tr>
            </table>
            <?php submit_button('Salvar Configurações'); ?>
        </form>
    </div>
    <?php
}

// Include all shortcode files
require_once get_template_directory() . '/inc/shortcodes/hero.php';
require_once get_template_directory() . '/inc/shortcodes/problems.php';
require_once get_template_directory() . '/inc/shortcodes/benefits.php';
require_once get_template_directory() . '/inc/shortcodes/pricing.php';
require_once get_template_directory() . '/inc/shortcodes/faq.php';
require_once get_template_directory() . '/inc/shortcodes/demo-form.php';
require_once get_template_directory() . '/inc/shortcodes/whatsapp-button.php';
require_once get_template_directory() . '/inc/shortcodes/sticky-cta.php';
// ... adicionar outros shortcodes conforme necessário
\`\`\`

---

## 📧 Formulários e Integrações

### Contact Form 7 - Configuração

1. **Instalar Plugin:** Contact Form 7
2. **Criar Formulário de Demonstração**

\`\`\`
<label> Seu nome (obrigatório)
    [text* your-name] </label>

<label> Seu e-mail (obrigatório)
    [email* your-email] </label>

<label> Seu telefone
    [tel your-phone] </label>

<label> Nome da empresa
    [text company-name] </label>

<label> Número de funcionários
    [select employees "1-5" "6-10" "11-25" "26-50" "51+"] </label>

<label> Segmento
    [select segment "Academia/Fitness" "Restaurante/Delivery" "Varejo" "Serviços" "Outro"] </label>

<label> Mensagem
    [textarea your-message] </label>

[submit "Solicitar Demonstração"]
\`\`\`

3. **Configurar Webhook** (Settings → Mail)

\`\`\`
To: [your-email]
From: [your-email]
Subject: Nova Solicitação de Demo - [your-name]
Additional Headers: Reply-To: [your-email]

Message Body:
Nome: [your-name]
Email: [your-email]
Telefone: [your-phone]
Empresa: [company-name]
Funcionários: [employees]
Segmento: [segment]
Mensagem: [your-message]
\`\`\`

### WPForms - Configuração Alternativa

1. **Criar formulário com campos:**
   - Nome (Text)
   - Email (Email)
   - Telefone (Phone)
   - Nome da Empresa (Text)
   - Número de Funcionários (Dropdown)
   - Segmento (Dropdown)
   - Mensagem (Paragraph)

2. **Configurar Webhook:**
   - Settings → Notifications → Add Webhook
   - URL: Endpoint do seu CRM/Sistema
   - Method: POST
   - Format: JSON

---

## 🔍 SEO e Metadados

### JSON-LD Schema (Adicionar no header.php ou via WPCode)

\`\`\`php
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Clientto",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "description": "Plataforma de CRM e atendimento inteligente para pequenas e médias empresas",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "BRL",
    "lowPrice": "97",
    "highPrice": "497",
    "priceValidUntil": "2025-12-31"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "127"
  },
  "provider": {
    "@type": "Organization",
    "name": "Clientto",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Palmas",
      "addressRegion": "TO",
      "addressCountry": "BR"
    },
    "sameAs": [
      "https://www.instagram.com/clientto_crm"
    ]
  }
}
</script>
\`\`\`

### Meta Tags (header.php)

\`\`\`php
<meta name="description" content="Clientto - Plataforma de CRM e atendimento inteligente para PMEs. Centralize conversas, automatize processos e conquiste mais clientes.">
<meta name="keywords" content="CRM, atendimento ao cliente, automação, WhatsApp Business, chatbot, gestão de clientes">
<meta name="author" content="Clientto">

<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:title" content="Clientto - Atendimento Inteligente para PMEs">
<meta property="og:description" content="Centralize conversas, automatize processos e conquiste mais clientes com a plataforma de CRM e atendimento feita para PMEs.">
<meta property="og:image" content="<?php echo get_template_directory_uri(); ?>/assets/og-image.jpg">
<meta property="og:url" content="<?php echo home_url(); ?>">
<meta property="og:locale" content="pt_BR">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Clientto - Atendimento Inteligente para PMEs">
<meta name="twitter:description" content="Centralize conversas, automatize processos e conquiste mais clientes">
<meta name="twitter:image" content="<?php echo get_template_directory_uri(); ?>/assets/og-image.jpg">
\`\`\`

---

## 📦 Guia de Implementação

### Passo 1: Instalação Base

1. **Instalar WordPress** (versão 6.0+)
2. **Instalar tema** Astra, GeneratePress, ou tema personalizado
3. **Instalar plugins essenciais:**
   - Elementor Pro ou Oxygen Builder
   - Advanced Custom Fields Pro
   - WPCode
   - Contact Form 7 ou WPForms
   - Yoast SEO ou Rank Math

### Passo 2: Configurar Tema

1. Criar tema filho ou usar tema em branco
2. Adicionar `functions.php` com configurações
3. Criar arquivos de shortcodes em `/inc/shortcodes/`
4. Adicionar CSS customizado
5. Adicionar JavaScript customizado

### Passo 3: Criar Conteúdo

1. **Criar página Home**
2. **Adicionar shortcodes na ordem:**
   \`\`\`
   [clientto_hero]
   [clientto_problems]
   [clientto_what_is]
   [clientto_benefits]
   [clientto_modules]
   [clientto_channels]
   [clientto_team_work]
   [clientto_automation]
   [clientto_productivity]
   [clientto_intelligence]
   [clientto_security]
   [clientto_use_case_academy]
   [clientto_use_case_restaurant]
   [clientto_implementation]
   [clientto_pricing]
   [clientto_roi]
   [clientto_faq]
   [clientto_demo_form]
   \`\`\`
3. **Adicionar componentes fixos** (WhatsApp button, Sticky CTA) via widget ou footer

### Passo 4: Configurar ACF

1. Criar grupos de campos para cada seção
2. Vincular aos shortcodes
3. Preencher conteúdo inicial

### Passo 5: Configurar Formulários

1. Criar formulário de demonstração
2. Configurar notificações por email
3. Configurar webhook para CRM (opcional)
4. Testar envios

### Passo 6: SEO e Analytics

1. Configurar Yoast SEO ou Rank Math
2. Adicionar Google Analytics
3. Adicionar JSON-LD schema
4. Configurar meta tags
5. Criar sitemap XML

### Passo 7: Performance

1. Instalar WP Rocket
2. Configurar cache
3. Minificar CSS/JS
4. Otimizar imagens
5. Habilitar Lazy Loading

### Passo 8: Configurações Finais

1. Configurar URLs no painel admin:
   - WhatsApp URL
   - Instagram URL
   - Google Analytics ID
   - Demo Form Endpoint
2. Testar responsividade (mobile, tablet, desktop)
3. Testar todos os links e formulários
4. Fazer backup completo

---

## 📊 Estrutura de Arquivos do Tema

\`\`\`
clientto-theme/
├── assets/
│   ├── logo-clientto.svg
│   ├── hero-dashboard.png
│   ├── og-image.jpg
│   └── icons/
├── inc/
│   └── shortcodes/
│       ├── hero.php
│       ├── problems.php
│       ├── benefits.php
│       ├── modules.php
│       ├── pricing.php
│       ├── faq.php
│       ├── demo-form.php
│       ├── whatsapp-button.php
│       └── sticky-cta.php
├── js/
│   └── clientto-scripts.js
├── functions.php
├── style.css
├── header.php
├── footer.php
├── page-home.php (template)
└── README.md
\`\`\`

---

## 🔗 Links e Referências

### Documentação WordPress
- [Theme Development](https://developer.wordpress.org/themes/)
- [Shortcode API](https://developer.wordpress.org/plugins/shortcodes/)
- [Custom Fields](https://www.advancedcustomfields.com/resources/)

### Plugins
- [Elementor](https://elementor.com/help/)
- [Contact Form 7](https://contactform7.com/docs/)
- [WPForms](https://wpforms.com/docs/)
- [Yoast SEO](https://yoast.com/help/)

### Design
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)

---

## 📝 Checklist de Implementação

- [ ] WordPress instalado e configurado
- [ ] Plugins essenciais instalados
- [ ] Tema configurado com functions.php
- [ ] Todos os shortcodes criados e testados
- [ ] CSS customizado adicionado
- [ ] JavaScript adicionado e funcionando
- [ ] Campos ACF configurados
- [ ] Conteúdo preenchido em todas as seções
- [ ] Formulário de demonstração criado
- [ ] Integração com CRM/Email configurada
- [ ] Logo do Clientto adicionada
- [ ] WhatsApp button funcionando
- [ ] Sticky CTA mobile funcionando
- [ ] SEO configurado (meta tags, schema, sitemap)
- [ ] Google Analytics instalado
- [ ] Performance otimizada (cache, minify, images)
- [ ] Testado em todos os dispositivos
- [ ] Backup configurado
- [ ] Site no ar e funcionando

---

## 🆘 Suporte e Manutenção

### Atualizações Recomendadas
- WordPress: Mensal
- Plugins: Quinzenal
- Tema: Conforme necessário
- Backup: Diário

### Monitoramento
- Uptime: Use UptimeRobot ou similar
- Performance: Google PageSpeed Insights
- SEO: Google Search Console
- Analytics: Google Analytics

---

## 📞 Contato

**Clientto**
- Localização: Palmas, TO
- Instagram: [@clientto_crm](https://www.instagram.com/clientto_crm)
- WhatsApp: [Link configurado no painel]

---

**Versão:** 1.0  
**Última Atualização:** Janeiro 2025  
**Autor:** Equipe Clientto
