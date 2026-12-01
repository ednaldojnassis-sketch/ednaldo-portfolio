// Aguarda o carregamento completo do DOM antes de executar os scripts
document.addEventListener("DOMContentLoaded", function () {
    
    // 1. FUNCIONALIDADE DE TEMA CLARO / ESCURO
    const botaoTema = document.getElementById("btn-tema");
    
    botaoTema.addEventListener("click", function () {
        document.body.classList.toggle("tema-escuro");
        
        // Atualiza o texto do botão conforme o tema ativo
        if (document.body.classList.contains("tema-escuro")) {
            botaoTema.textContent = "Tema Claro";
        } else {
            botaoTema.textContent = "Tema Escuro";
        }
    });

    // 2. VALIDAÇÃO E SIMULAÇÃO DE ENVIO DO FORMULÁRIO DE CONTATO
    const formulario = document.getElementById("form-contato");
    const caixaFeedback = document.getElementById("feedback-formulario");

    formulario.addEventListener("submit", function (evento) {
        // Impede o recarregamento padrão da página ao enviar o formulário
        evento.preventDefault();

        // Captura os valores digitados removendo espaços extras nas pontas
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Expressão regular simples para validar formato de e-mail (usuario@dominio.com)
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Verifica se algum campo está vazio
        if (nome === "" || email === "" || mensagem === "") {
            exibirMensagem("Por favor, preencha todos os campos obrigatórios.", "erro");
            return;
        }

        // Verifica se o formato do e-mail é válido
        if (!regexEmail.test(email)) {
            exibirMensagem("Por favor, insira um endereço de e-mail válido (ex: usuario@dominio.com).", "erro");
            return;
        }

        // Simulação de envio bem-sucedido: limpa os campos e exibe confirmação
        formulario.reset();
        exibirMensagem("Mensagem enviada com sucesso! Obrigado pelo contato, " + nome + ".", "sucesso");
        alert("Mensagem enviada com sucesso!");
    });

    // Função auxiliar para mostrar a caixa de alerta visual na tela
    function exibirMensagem(texto, tipo) {
        caixaFeedback.textContent = texto;
        caixaFeedback.className = "feedback " + tipo;
    }
});
