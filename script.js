
// ========================================
// SWAG NAILS
// Funcionalidades do site
// ========================================


// 1. MENU DE NAVEGAÇÃO

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

// Abre e fecha o menu no celular
if (menuButton && nav) {

  menuButton.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

  // Fecha o menu depois de clicar em um link
  document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");

      menuButton.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });

}


// 2. ANO AUTOMÁTICO DO RODAPÉ

const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


// 3. AGENDAMENTO PELO WHATSAPP

// Número de contato com DDI e DDD, somente números
const whatsapp = "5511978175648";

// Mensagem que será enviada
const message = encodeURIComponent(
  "Oi, Leticia! Gostaria de consultar horários para agendar."
);

// Localiza o botão de agendamento
const whatsappLink = document.getElementById("whatsapp-link");

// Configura o link do WhatsApp
if (whatsappLink && whatsapp) {

  whatsappLink.href = `https://wa.me/${whatsapp}?text=${message}`;

} else if (whatsappLink) {

  // Aviso caso o número não esteja configurado
  whatsappLink.addEventListener("click", (event) => {

    event.preventDefault();

    alert(
      "Adicione o número de WhatsApp da Leticia no arquivo script.js para ativar o agendamento."
    );

  });

}