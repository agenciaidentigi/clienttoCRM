<?php
/**
 * Plugin Name: Clientto Landing Page
 * Plugin URI: https://clientto.com.br
 * Description: Landing page completa do Clientto - CRM e Atendimento Inteligente
 * Version: 1.0.0
 * Author: Clientto
 * Author URI: https://clientto.com.br
 * Text Domain: clientto
 * Domain Path: /languages
 */

// Evitar acesso direto
if (!defined('ABSPATH')) {
    exit;
}

// Definir constantes
define('CLIENTTO_VERSION', '1.0.0');
define('CLIENTTO_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('CLIENTTO_PLUGIN_URL', plugin_dir_url(__FILE__));

/**
 * Classe principal do plugin
 */
class Clientto_Landing_Page {
    
    private static $instance = null;
    
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    private function __construct() {
        add_action('init', array($this, 'init'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_assets'));
        add_shortcode('clientto_landing', array($this, 'render_landing_page'));
        add_action('wp_ajax_clientto_demo_form', array($this, 'handle_demo_form'));
        add_action('wp_ajax_nopriv_clientto_demo_form', array($this, 'handle_demo_form'));
    }
    
    public function init() {
        // Registrar custom post type se necessário
        register_setting('clientto_settings', 'clientto_whatsapp_url');
        register_setting('clientto_settings', 'clientto_demo_endpoint');
        register_setting('clientto_settings', 'clientto_ga_id');
    }
    
    public function enqueue_assets() {
        // CSS
        wp_enqueue_style(
            'clientto-styles',
            CLIENTTO_PLUGIN_URL . 'assets/css/clientto-styles.css',
            array(),
            CLIENTTO_VERSION
        );
        
        // JavaScript
        wp_enqueue_script(
            'clientto-scripts',
            CLIENTTO_PLUGIN_URL . 'assets/js/clientto-scripts.js',
            array('jquery'),
            CLIENTTO_VERSION,
            true
        );
        
        // Localizar script
        wp_localize_script('clientto-scripts', 'clienttoData', array(
            'ajaxurl' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('clientto_demo_nonce'),
            'whatsappUrl' => get_option('clientto_whatsapp_url', '#')
        ));
    }
    
    /**
     * Processar formulário de demonstração
     */
    public function handle_demo_form() {
        check_ajax_referer('clientto_demo_nonce', 'nonce');
        
        $name = sanitize_text_field($_POST['name']);
        $email = sanitize_email($_POST['email']);
        $phone = sanitize_text_field($_POST['phone']);
        $company = sanitize_text_field($_POST['company']);
        $segment = sanitize_text_field($_POST['segment']);
        $message = sanitize_textarea_field($_POST['message']);
        
        // Validar dados
        if (empty($name) || empty($email) || empty($phone) || empty($company)) {
            wp_send_json_error(array('message' => 'Preencha todos os campos obrigatórios'));
            return;
        }
        
        if (!is_email($email)) {
            wp_send_json_error(array('message' => 'E-mail inválido'));
            return;
        }
        
        // Enviar e-mail
        $to = get_option('admin_email');
        $subject = 'Nova solicitação de demonstração - Clientto';
        $body = "
        Nova solicitação de demonstração:
        
        Nome: $name
        E-mail: $email
        Telefone: $phone
        Empresa: $company
        Segmento: $segment
        Mensagem: $message
        ";
        
        $headers = array('Content-Type: text/plain; charset=UTF-8');
        
        $sent = wp_mail($to, $subject, $body, $headers);
        
        // Enviar para endpoint externo se configurado
        $demo_endpoint = get_option('clientto_demo_endpoint');
        if (!empty($demo_endpoint)) {
            wp_remote_post($demo_endpoint, array(
                'body' => json_encode(array(
                    'name' => $name,
                    'email' => $email,
                    'phone' => $phone,
                    'company' => $company,
                    'segment' => $segment,
                    'message' => $message,
                    'timestamp' => current_time('mysql')
                )),
                'headers' => array('Content-Type' => 'application/json')
            ));
        }
        
        if ($sent) {
            wp_send_json_success(array('message' => 'Demonstração solicitada com sucesso!'));
        } else {
            wp_send_json_error(array('message' => 'Erro ao enviar solicitação'));
        }
    }
    
    /**
     * Renderizar landing page completa
     */
    public function render_landing_page($atts) {
        ob_start();
        ?>
        <div class="clientto-landing-page">
            
            <!-- Hero Section -->
            <section class="clientto-hero">
                <div class="clientto-container">
                    <div class="clientto-hero-grid">
                        <div class="clientto-hero-content">
                            <div class="clientto-logo">
                                <img src="<?php echo CLIENTTO_PLUGIN_URL; ?>assets/images/logo-clientto.svg" alt="Clientto Logo" />
                            </div>
                            <h1 class="clientto-hero-title">Clientto – Plataforma de CRM e Atendimento Inteligente</h1>
                            <p class="clientto-hero-subtitle">Atendimento unificado, automação e produtividade para pequenos e médios negócios.</p>
                            <div class="clientto-hero-buttons">
                                <a href="#demo" class="clientto-btn clientto-btn-primary">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                        <line x1="16" y1="2" x2="16" y2="6"></line>
                                        <line x1="8" y1="2" x2="8" y2="6"></line>
                                        <line x1="3" y1="10" x2="21" y2="10"></line>
                                    </svg>
                                    Agendar Demonstração
                                </a>
                                <a href="<?php echo esc_url(get_option('clientto_whatsapp_url', '#')); ?>" class="clientto-btn clientto-btn-outline" target="_blank" rel="noopener">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                    </svg>
                                    Falar no WhatsApp
                                </a>
                            </div>
                        </div>
                        <div class="clientto-hero-image">
                            <img src="<?php echo CLIENTTO_PLUGIN_URL; ?>assets/images/dashboard-preview.jpg" alt="Interface Clientto" />
                        </div>
                    </div>
                </div>
            </section>

            <!-- Problems Section -->
            <section class="clientto-section">
                <div class="clientto-container">
                    <div class="clientto-section-header">
                        <h2>O problema que resolvemos</h2>
                    </div>
                    <div class="clientto-grid clientto-grid-4">
                        <div class="clientto-card">
                            <div class="clientto-card-icon clientto-icon-error">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                </svg>
                            </div>
                            <p>Clientes chegam por WhatsApp e redes sociais, mas o atendimento se perde</p>
                        </div>
                        <div class="clientto-card">
                            <div class="clientto-card-icon clientto-icon-error">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <polyline points="12 6 12 12 16 14"></polyline>
                                </svg>
                            </div>
                            <p>Dificuldade em organizar filas, prazos e responsáveis</p>
                        </div>
                        <div class="clientto-card">
                            <div class="clientto-card-icon clientto-icon-error">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="18" y1="20" x2="18" y2="10"></line>
                                    <line x1="12" y1="20" x2="12" y2="4"></line>
                                    <line x1="6" y1="20" x2="6" y2="14"></line>
                                </svg>
                            </div>
                            <p>Falta de histórico e de métricas para melhorar a operação</p>
                        </div>
                        <div class="clientto-card">
                            <div class="clientto-card-icon clientto-icon-error">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                </svg>
                            </div>
                            <p>Automação e chatbots pouco usados (ou mal configurados)</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Benefits Section -->
            <section class="clientto-section clientto-bg-light">
                <div class="clientto-container">
                    <div class="clientto-section-header">
                        <h2>Por que escolher o Clientto</h2>
                        <p>Benefícios reais para o seu negócio</p>
                    </div>
                    <div class="clientto-grid clientto-grid-4">
                        <div class="clientto-card">
                            <div class="clientto-card-icon clientto-icon-primary">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                                </svg>
                            </div>
                            <h3>Respostas mais rápidas</h3>
                            <p>Respostas mais rápidas e padronizadas para seus clientes.</p>
                        </div>
                        <div class="clientto-card">
                            <div class="clientto-card-icon clientto-icon-primary">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                                    <polyline points="17 6 23 6 23 12"></polyline>
                                </svg>
                            </div>
                            <h3>Mais vendas</h3>
                            <p>Follow-up automático e campanhas segmentadas aumentam conversões.</p>
                        </div>
                        <div class="clientto-card">
                            <div class="clientto-card-icon clientto-icon-primary">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                </svg>
                            </div>
                            <h3>Gestão simples</h3>
                            <p>Controle quem atende, quando e como de forma clara.</p>
                        </div>
                        <div class="clientto-card">
                            <div class="clientto-card-icon clientto-icon-primary">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="18" y1="20" x2="18" y2="10"></line>
                                    <line x1="12" y1="20" x2="12" y2="4"></line>
                                    <line x1="6" y1="20" x2="6" y2="14"></line>
                                </svg>
                            </div>
                            <h3>Visão por relatório</h3>
                            <p>Entenda o que funciona e o que precisa ajustar.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Pricing Section -->
            <section id="pricing" class="clientto-section">
                <div class="clientto-container">
                    <div class="clientto-section-header">
                        <h2>Planos para cada necessidade</h2>
                        <p>Escolha o plano ideal para o seu negócio</p>
                    </div>
                    <div class="clientto-grid clientto-grid-3">
                        <div class="clientto-pricing-card">
                            <div class="clientto-pricing-header">
                                <h3>Básico</h3>
                                <p>Para começar</p>
                            </div>
                            <ul class="clientto-pricing-features">
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Até 3 usuários</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> 1 número WhatsApp</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Chatbot simples</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Respostas rápidas</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Relatórios básicos</li>
                            </ul>
                            <a href="#demo" class="clientto-btn clientto-btn-outline clientto-btn-block">Solicitar Proposta</a>
                        </div>
                        <div class="clientto-pricing-card clientto-pricing-featured">
                            <div class="clientto-pricing-badge">Mais Popular</div>
                            <div class="clientto-pricing-header">
                                <h3>Pro</h3>
                                <p>Mais popular</p>
                            </div>
                            <ul class="clientto-pricing-features">
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Até 10 usuários</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Múltiplos números</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Fluxos avançados</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Campanhas ilimitadas</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Relatórios completos</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Integrações via API</li>
                            </ul>
                            <a href="#demo" class="clientto-btn clientto-btn-primary clientto-btn-block">Solicitar Proposta</a>
                        </div>
                        <div class="clientto-pricing-card">
                            <div class="clientto-pricing-header">
                                <h3>Enterprise</h3>
                                <p>Solução completa</p>
                            </div>
                            <ul class="clientto-pricing-features">
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Usuários ilimitados</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Multiempresas</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> SLA personalizado</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Integrações avançadas</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Suporte prioritário</li>
                                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Gerente de conta dedicado</li>
                            </ul>
                            <a href="#demo" class="clientto-btn clientto-btn-outline clientto-btn-block">Solicitar Proposta</a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- FAQ Section -->
            <section class="clientto-section clientto-bg-light">
                <div class="clientto-container">
                    <div class="clientto-section-header">
                        <h2>Perguntas frequentes</h2>
                        <p>Tire suas dúvidas sobre o Clientto</p>
                    </div>
                    <div class="clientto-faq">
                        <div class="clientto-faq-item">
                            <div class="clientto-faq-question">
                                <h3>Preciso da API oficial do WhatsApp?</h3>
                                <span class="clientto-faq-toggle">+</span>
                            </div>
                            <div class="clientto-faq-answer">
                                <p>Depende do cenário e volume de atendimento. Suportamos diferentes tipos de integrações com WhatsApp, incluindo a API oficial do WhatsApp Business. Nossa equipe pode orientar sobre a melhor opção para o seu caso.</p>
                            </div>
                        </div>
                        <div class="clientto-faq-item">
                            <div class="clientto-faq-question">
                                <h3>Quantos usuários e números posso ter?</h3>
                                <span class="clientto-faq-toggle">+</span>
                            </div>
                            <div class="clientto-faq-answer">
                                <p>Isso varia conforme o plano escolhido. O plano Básico suporta até 3 usuários e 1 número, o Pro até 10 usuários com múltiplos números, e o Enterprise oferece usuários e números ilimitados.</p>
                            </div>
                        </div>
                        <div class="clientto-faq-item">
                            <div class="clientto-faq-question">
                                <h3>Posso migrar meus contatos existentes?</h3>
                                <span class="clientto-faq-toggle">+</span>
                            </div>
                            <div class="clientto-faq-answer">
                                <p>Sim! Você pode importar seus contatos via planilha (CSV/Excel) ou através de integrações com outros sistemas. Nossa equipe auxilia no processo de migração durante a implantação.</p>
                            </div>
                        </div>
                        <div class="clientto-faq-item">
                            <div class="clientto-faq-question">
                                <h3>Há suporte e treinamento?</h3>
                                <span class="clientto-faq-toggle">+</span>
                            </div>
                            <div class="clientto-faq-answer">
                                <p>Sim, oferecemos suporte completo e treinamento para sua equipe. Incluímos material de apoio, sessões práticas de treinamento e acompanhamento nas primeiras semanas de operação.</p>
                            </div>
                        </div>
                        <div class="clientto-faq-item">
                            <div class="clientto-faq-question">
                                <h3>Como funciona a automação e o chatbot?</h3>
                                <span class="clientto-faq-toggle">+</span>
                            </div>
                            <div class="clientto-faq-answer">
                                <p>Nosso construtor visual permite criar fluxos de conversa sem programação. Você pode configurar mensagens automáticas, triagem de atendimentos, captura de dados e muito mais, tudo de forma intuitiva.</p>
                            </div>
                        </div>
                        <div class="clientto-faq-item">
                            <div class="clientto-faq-question">
                                <h3>Posso integrar com meu sistema atual?</h3>
                                <span class="clientto-faq-toggle">+</span>
                            </div>
                            <div class="clientto-faq-answer">
                                <p>Sim! Oferecemos API REST completa e webhooks para integração com ERPs, CRMs, sistemas de pagamento e outras ferramentas que você já utiliza.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Demo Form Section -->
            <section id="demo" class="clientto-section">
                <div class="clientto-container">
                    <div class="clientto-section-header">
                        <h2>Veja o Clientto em ação</h2>
                        <p>Agende uma demonstração personalizada</p>
                    </div>
                    <div class="clientto-demo-wrapper">
                        <div class="clientto-demo-form">
                            <h3>Agendar Demonstração</h3>
                            <p>Preencha o formulário e entraremos em contato</p>
                            <form id="clientto-demo-form" class="clientto-form">
                                <div class="clientto-form-group">
                                    <label for="demo_name">Nome completo *</label>
                                    <input type="text" id="demo_name" name="name" required />
                                </div>
                                <div class="clientto-form-group">
                                    <label for="demo_email">E-mail *</label>
                                    <input type="email" id="demo_email" name="email" required />
                                </div>
                                <div class="clientto-form-group">
                                    <label for="demo_phone">Telefone/WhatsApp *</label>
                                    <input type="tel" id="demo_phone" name="phone" required />
                                </div>
                                <div class="clientto-form-group">
                                    <label for="demo_company">Empresa *</label>
                                    <input type="text" id="demo_company" name="company" required />
                                </div>
                                <div class="clientto-form-group">
                                    <label for="demo_segment">Segmento</label>
                                    <input type="text" id="demo_segment" name="segment" placeholder="Ex: Academia, Restaurante, E-commerce" />
                                </div>
                                <div class="clientto-form-group">
                                    <label for="demo_message">Mensagem (opcional)</label>
                                    <textarea id="demo_message" name="message" rows="3" placeholder="Conte-nos sobre suas necessidades"></textarea>
                                </div>
                                <button type="submit" class="clientto-btn clientto-btn-primary clientto-btn-block">
                                    Solicitar Demonstração
                                </button>
                                <div class="clientto-form-message"></div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Footer -->
            <footer class="clientto-footer">
                <div class="clientto-container">
                    <div class="clientto-footer-content">
                        <div class="clientto-footer-logo">
                            <img src="<?php echo CLIENTTO_PLUGIN_URL; ?>assets/images/logo-clientto.svg" alt="Clientto" />
                            <p>CRM e Atendimento Inteligente</p>
                            <p class="clientto-footer-location">Palmas, TO</p>
                        </div>
                        <div class="clientto-footer-links">
                            <h4>Links Rápidos</h4>
                            <ul>
                                <li><a href="#hero">Início</a></li>
                                <li><a href="#pricing">Planos</a></li>
                                <li><a href="#demo">Demonstração</a></li>
                            </ul>
                        </div>
                        <div class="clientto-footer-social">
                            <h4>Redes Sociais</h4>
                            <a href="https://www.instagram.com/clientto_crm" target="_blank" rel="noopener" class="clientto-social-link">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                                Instagram
                            </a>
                        </div>
                    </div>
                    <div class="clientto-footer-bottom">
                        <p>&copy; <?php echo date('Y'); ?> Clientto. Todos os direitos reservados.</p>
                    </div>
                </div>
            </footer>

        </div>
        <?php
        return ob_get_clean();
    }
}

// Inicializar plugin
Clientto_Landing_Page::get_instance();

/**
 * Menu de configurações no admin
 */
add_action('admin_menu', 'clientto_add_admin_menu');
function clientto_add_admin_menu() {
    add_options_page(
        'Configurações Clientto',
        'Clientto',
        'manage_options',
        'clientto-settings',
        'clientto_settings_page'
    );
}

function clientto_settings_page() {
    ?>
    <div class="wrap">
        <h1>Configurações do Clientto</h1>
        <form method="post" action="options.php">
            <?php
            settings_fields('clientto_settings');
            do_settings_sections('clientto_settings');
            ?>
            <table class="form-table">
                <tr>
                    <th scope="row"><label for="clientto_whatsapp_url">URL do WhatsApp</label></th>
                    <td>
                        <input type="url" id="clientto_whatsapp_url" name="clientto_whatsapp_url" value="<?php echo esc_attr(get_option('clientto_whatsapp_url')); ?>" class="regular-text" />
                        <p class="description">Ex: https://wa.me/5563999999999</p>
                    </td>
                </tr>
                <tr>
                    <th scope="row"><label for="clientto_demo_endpoint">Endpoint do Formulário</label></th>
                    <td>
                        <input type="url" id="clientto_demo_endpoint" name="clientto_demo_endpoint" value="<?php echo esc_attr(get_option('clientto_demo_endpoint')); ?>" class="regular-text" />
                        <p class="description">URL para enviar dados do formulário (opcional)</p>
                    </td>
                </tr>
                <tr>
                    <th scope="row"><label for="clientto_ga_id">Google Analytics ID</label></th>
                    <td>
                        <input type="text" id="clientto_ga_id" name="clientto_ga_id" value="<?php echo esc_attr(get_option('clientto_ga_id')); ?>" class="regular-text" />
                        <p class="description">Ex: G-XXXXXXXXXX</p>
                    </td>
                </tr>
            </table>
            <?php submit_button(); ?>
        </form>
        
        <hr>
        
        <h2>Como usar</h2>
        <p>Use o shortcode abaixo para exibir a landing page:</p>
        <code>[clientto_landing]</code>
    </div>
    <?php
}
