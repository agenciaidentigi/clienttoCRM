# Instruções de Instalação - Plugin WordPress Clientto

## 📦 Instalação

### Método 1: Upload via Admin do WordPress

1. Acesse o painel administrativo do WordPress
2. Vá em **Plugins** > **Adicionar Novo** > **Enviar Plugin**
3. Faça upload do arquivo ZIP do plugin
4. Clique em **Instalar Agora**
5. Após a instalação, clique em **Ativar Plugin**

### Método 2: FTP/Hospedagem

1. Faça upload da pasta `clientto-landing-page` para `/wp-content/plugins/`
2. Acesse o painel do WordPress
3. Vá em **Plugins** e ative o **Clientto Landing Page**

## ⚙️ Configuração

### 1. Configurar opções do plugin

1. No painel do WordPress, vá em **Configurações** > **Clientto**
2. Configure os seguintes campos:
   - **URL do WhatsApp**: Ex: `https://wa.me/5563999999999`
   - **Endpoint do Formulário**: URL externa para envio (opcional)
   - **Google Analytics ID**: Ex: `G-XXXXXXXXXX`
3. Clique em **Salvar Alterações**

### 2. Adicionar imagens

Faça upload das seguintes imagens para a pasta `assets/images/`:

- `logo-clientto.svg` - Logo do Clientto (já incluído)
- `dashboard-preview.jpg` - Preview do dashboard

### 3. Criar página da Landing

1. Vá em **Páginas** > **Adicionar Nova**
2. Dê um título (ex: "Home" ou "Clientto")
3. No editor, adicione o shortcode:
   \`\`\`
   [clientto_landing]
   \`\`\`
4. Publique a página
5. (Opcional) Configure como página inicial em **Configurações** > **Leitura**

## 🎨 Personalização

### Alterar cores

Edite o arquivo `assets/css/clientto-styles.css` e modifique as variáveis CSS:

\`\`\`css
:root {
    --clientto-primary: #10b981;     /* Verde principal */
    --clientto-secondary: #8b5cf6;   /* Roxo */
    --clientto-accent: #ec4899;      /* Rosa */
    --clientto-error: #ef4444;       /* Vermelho */
}
\`\`\`

### Adicionar Google Analytics

Se você configurou o ID do Google Analytics nas configurações, adicione este código ao `functions.php` do seu tema:

\`\`\`php
add_action('wp_head', 'clientto_add_google_analytics');
function clientto_add_google_analytics() {
    $ga_id = get_option('clientto_ga_id');
    if (!empty($ga_id)) {
        ?>
        <!-- Google Analytics -->
        <script async src="https://www.googletagmanager.com/gtag/js?id=<?php echo esc_attr($ga_id); ?>"></script>
        <script>
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '<?php echo esc_attr($ga_id); ?>');
        </script>
        <?php
    }
}
\`\`\`

## 📧 Configurar recebimento de e-mails

Por padrão, o formulário envia e-mails para o endereço configurado em **Configurações** > **Geral**.

Para integrar com serviços externos (Zapier, Make, etc.):

1. Configure o **Endpoint do Formulário** nas configurações
2. O plugin enviará um POST com JSON para este endpoint:
   \`\`\`json
   {
     "name": "Nome do Cliente",
     "email": "email@example.com",
     "phone": "(63) 99999-9999",
     "company": "Empresa LTDA",
     "segment": "Academia",
     "message": "Mensagem do cliente",
     "timestamp": "2025-01-15 10:30:00"
   }
   \`\`\`

## 🔧 Requisitos

- WordPress 5.0 ou superior
- PHP 7.4 ou superior
- jQuery (já incluído no WordPress)

## 📱 Responsividade

O plugin é totalmente responsivo e funciona perfeitamente em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🆘 Suporte

Se você encontrar problemas:

1. Verifique se todas as imagens foram enviadas
2. Limpe o cache do WordPress e do navegador
3. Verifique o console do navegador para erros JavaScript
4. Teste desativando outros plugins para verificar conflitos

## 📝 Estrutura de Arquivos

\`\`\`
clientto-landing-page/
├── clientto-landing-page.php    # Arquivo principal
├── assets/
│   ├── css/
│   │   └── clientto-styles.css  # Estilos
│   ├── js/
│   │   └── clientto-scripts.js  # JavaScript
│   └── images/
│       └── logo-clientto.svg    # Logo
└── INSTRUCOES-INSTALACAO.md     # Este arquivo
\`\`\`

## ✨ Recursos Incluídos

- ✅ Hero section com logo
- ✅ Seção de problemas
- ✅ Benefícios e recursos
- ✅ Planos de preços
- ✅ FAQ com accordion
- ✅ Formulário de demonstração
- ✅ Footer com redes sociais
- ✅ Integração com WhatsApp
- ✅ Smooth scroll
- ✅ Máscaras de input
- ✅ AJAX para envio de formulário
- ✅ Totalmente responsivo
