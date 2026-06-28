/* ==========================================================================
   INTERATIVIDADE E DINAMISMO - SITE AGRO SUSTENTÁVEL (AGRINHO 2026)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. VALIDAÇÃO E ENVIO DO FORMULÁRIO DE NEWSLETTER ---
    const formulario = document.getElementById("form-newsletter");
    const campoEmail = document.getElementById("email-user");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            // Impede que a página recarregue ao clicar no botão
            evento.preventDefault(); 
            
            const emailDigitado = campoEmail.value.trim();

            if (emailDigitado !== "") {
                // Configura a mensagem de sucesso dinamicamente
                mensagemSucesso.textContent = `Obrigado! O e-mail "${emailDigitado}" foi cadastrado com sucesso. Juntos pelo futuro do campo!`;
                
                // Remove a classe que escondia a mensagem e adiciona a classe de estilo do CSS
                mensagemSucesso.classList.remove("escondido");
                mensagemSucesso.classList.add("sucesso-alerta");

                // Limpa o campo de texto e desabilita o botão para evitar cliques repetidos
                campoEmail.value = "";
                formulario.querySelector("button").disabled = true;
                formulario.querySelector("button").style.opacity = "0.5";
                formulario.querySelector("button").style.cursor = "not-allowed";
            }
        });
    }

    // --- 2. LOG ADICIONAL NO CONSOLE (DICA DE DESENVOLVEDOR) ---
    console.log("Sistema do Site Agrinho 2026 carregado com sucesso!");
    console.log("Tema: Agro Forte e Futuro Sustentável.");
});