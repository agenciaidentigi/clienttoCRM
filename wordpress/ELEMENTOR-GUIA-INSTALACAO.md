# 🚀 Guia de Instalação - Clientto Landing Page no Elementor

## Método Rápido: Widget HTML

### Passo 1: Criar Nova Página
1. No WordPress, vá em **Páginas → Adicionar Nova**
2. Dê o nome "Clientto - Home"
3. Clique em **Editar com Elementor**

### Passo 2: Configurar Página
1. Clique no ícone de **engrenagem** (configurações da página)
2. Em **Layout da Página**, selecione: **Elementor Canvas** (página em branco)
3. Em **Largura do Conteúdo**, coloque: **Largura Total**

### Passo 3: Adicionar Widget HTML
1. Arraste o widget **HTML** para a página
2. Cole o conteúdo do arquivo `clientto-elementor-html.html`
3. Clique em **Aplicar**

### Passo 4: Adicionar CSS Customizado
1. Vá em **Elementor → Custom CSS** (ou no menu lateral, ícone de pincel)
2. Cole o conteúdo do arquivo `clientto-elementor-styles.css`

### Passo 5: Adicionar JavaScript
1. No final da página, adicione outro widget **HTML**
2. Cole o conteúdo do arquivo `clientto-elementor-scripts.html`

### Passo 6: Configurar Variáveis
No arquivo JavaScript, configure suas variáveis:
\`\`\`javascript
const WHATSAPP_URL = 'https://wa.me/5563999999999';
const FORM_ENDPOINT = 'https://seu-endpoint.com/api/demo';
const GA_ID = 'G-XXXXXXXXXX';
\`\`\`

### Passo 7: Publicar
1. Clique em **Publicar**
2. Acesse a página para testar

---

## Método Avançado: Construir com Widgets Nativos

Se preferir construir seção por seção usando widgets do Elementor:

### 1. Instalar Plugins Necessários
- **Elementor Pro** (para widgets avançados)
- **Essential Addons for Elementor** (para accordion e outros)

### 2. Estrutura de Seções
Use o arquivo `clientto-elementor-sections-guide.md` como referência

### 3. CSS Global
Cole o CSS do arquivo `clientto-elementor-styles.css` em:
**Elementor → Configurações → Custom CSS**

---

## Configurações Importantes

### Logo
Upload em: **Mídia → Adicionar Nova**
- Arquivo: `logo-clientto.svg`
- Use no Header e Footer

### Formulário de Demonstração
Configure o endpoint em `clientto-elementor-scripts.html`:
\`\`\`javascript
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_DEMO_FORM_ENDPOINT || '/api/demo';
\`\`\`

### WhatsApp Flutuante
Configure o número no script:
\`\`\`javascript
const WHATSAPP_URL = process.env.NEXT_PUBLIC_WHATSAPP_URL || 'https://wa.me/5563999999999';
\`\`\`

### Google Analytics
Configure o ID no script:
\`\`\`javascript
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';
\`\`\`

---

## Troubleshooting

### CSS não está aplicando
- Certifique-se de limpar o cache do Elementor: **Elementor → Ferramentas → Regenerar CSS**
- Limpe cache do site/hosting

### JavaScript não funciona
- Verifique se o widget HTML permite JavaScript
- Vá em **Elementor → Configurações → Avançado** e habilite JavaScript

### Formulário não envia
- Configure o endpoint correto
- Teste com um serviço como Webhook.site primeiro

### Mobile está quebrado
- Edite cada seção no modo responsivo do Elementor
- Ajuste padding/margin para mobile

---

## Otimizações Recomendadas

1. **Performance**
   - Minifique CSS/JS
   - Use lazy loading para imagens
   - Habilite cache

2. **SEO**
   - Instale Yoast SEO ou Rank Math
   - Configure meta tags
   - Adicione Schema.org (já incluído no código)

3. **Conversão**
   - Teste formulários regularmente
   - Configure Google Analytics
   - Adicione Facebook Pixel se necessário

---

## Suporte

Para dúvidas, consulte:
- README.md (documentação técnica)
- WORDPRESS-STRUCTURE.md (estrutura detalhada)
