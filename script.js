/* Aguarda o carregamento completo do DOM antes de executar os scripts */
document.addEventListener("DOMContentLoaded", function () {
    
    /* 1. FUNCIONALIDADE DE TEMA CLARO / ESCURO */
    const botaoTema = document.getElementById("btn-tema");
    
    botaoTema.addEventListener("click", function () {
        document.body.classList.toggle("tema-escuro");
        
        if (document.body.classList.contains("tema-escuro")) {
            botaoTema.textContent = "Tema Claro";
        } else {
            botaoTema.textContent = "Tema Escuro";
        }
    });

    /* 2. VALIDAÇÃO E SIMULAÇÃO DE ENVIO DO FORMULÁRIO DE CONTATO */
    const formulario = document.getElementById("form-contato");
    const caixaFeedback = document.getElementById("feedback-formulario");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nome === "" || email === "" || mensagem === "") {
            exibirMensagem("Por favor, preencha todos os campos obrigatórios.", "erro");
            return;
        }

        if (!regexEmail.test(email)) {
            exibirMensagem("Por favor, insira um endereço de e-mail válido (ex: usuario@dominio.com).", "erro");
            return;
        }

        formulario.reset();
        exibirMensagem("Mensagem enviada com sucesso! Obrigado pelo contato, " + nome + ".", "sucesso");
        alert("Mensagem enviada com sucesso!");
    });

    function exibirMensagem(texto, tipo) {
        caixaFeedback.textContent = texto;
        caixaFeedback.className = "feedback " + tipo;
    }
});
