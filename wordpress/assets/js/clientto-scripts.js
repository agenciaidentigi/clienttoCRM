;(($) => {
  // Declare clienttoData variable
  const clienttoData = window.clienttoData || {}

  $(document).ready(() => {
    // FAQ Accordion
    $(".clientto-faq-question").on("click", function () {
      const $item = $(this).closest(".clientto-faq-item")
      const isActive = $item.hasClass("active")

      // Fechar todos
      $(".clientto-faq-item").removeClass("active")

      // Abrir o clicado se não estava ativo
      if (!isActive) {
        $item.addClass("active")
      }
    })

    // Smooth scroll para âncoras
    $('a[href^="#"]').on("click", function (e) {
      const target = $(this.getAttribute("href"))

      if (target.length) {
        e.preventDefault()
        $("html, body")
          .stop()
          .animate(
            {
              scrollTop: target.offset().top - 80,
            },
            800,
          )
      }
    })

    // Processar formulário de demonstração
    $("#clientto-demo-form").on("submit", function (e) {
      e.preventDefault()

      const $form = $(this)
      const $button = $form.find('button[type="submit"]')
      const $message = $form.find(".clientto-form-message")
      const formData = new FormData(this)

      // Adicionar action e nonce
      formData.append("action", "clientto_demo_form")
      formData.append("nonce", clienttoData.nonce)

      // Desabilitar botão
      $button.prop("disabled", true).text("Enviando...")
      $message.removeClass("success error").hide()

      // Enviar via AJAX
      $.ajax({
        url: clienttoData.ajaxurl,
        type: "POST",
        data: formData,
        processData: false,
        contentType: false,
        success: (response) => {
          if (response.success) {
            $message.addClass("success").text(response.data.message).fadeIn()
            $form[0].reset()

            // Event tracking (se GA estiver configurado)
            const gtag = window.gtag
            if (typeof gtag !== "undefined") {
              gtag("event", "form_submit", {
                event_category: "Lead",
                event_label: "Demo Request",
              })
            }
          } else {
            $message.addClass("error").text(response.data.message).fadeIn()
          }
        },
        error: () => {
          $message.addClass("error").text("Erro ao enviar formulário. Tente novamente.").fadeIn()
        },
        complete: () => {
          $button.prop("disabled", false).text("Solicitar Demonstração")
        },
      })
    })

    // Máscaras de input
    $("#demo_phone").on("input", function () {
      let value = this.value.replace(/\D/g, "")

      if (value.length <= 10) {
        value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3")
      } else {
        value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3")
      }

      this.value = value
    })
  })
})(window.jQuery)
