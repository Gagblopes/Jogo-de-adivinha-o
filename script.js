let numeroSecreto = Math.floor(Math.random() * 100) + 1;
const maxTentativas = 10;
let tentativasRestantes = maxTentativas;

// Inicia o jogo e configura para numeros possiveis, vitoria e derrota, e dicas de acordo com o numero 
function jogar() {
    const inputPalpite = document.getElementById("palpite");
    const palpite = parseInt(inputPalpite.value);
    
    const elementoMensagem = document.getElementById("mensagem");
    const elementoTentativas = document.getElementById("tentativas");

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        elementoMensagem.textContent = "Por favor, digite um número válido entre 1 e 100.";
        elementoMensagem.style.color = "#f95252";
        return; 
    }

    tentativasRestantes--;
    elementoTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    if (palpite === numeroSecreto) {
        elementoMensagem.textContent = `🎉 Você acertou! O número era ${numeroSecreto}.`;
        elementoMensagem.style.color = "#30d173";
        encerrarJogo();
    } else if (tentativasRestantes === 0) {
        elementoMensagem.textContent = `❌ Você perdeu! O número secreto era ${numeroSecreto}.`;
        elementoMensagem.style.color = "#f95252";
        encerrarJogo();
    } else if (palpite < numeroSecreto) {
        elementoMensagem.textContent = `O número secreto é maior que ${palpite} ⬆️`;
        elementoMensagem.style.color = "#5c9eff";
    } else {
        elementoMensagem.textContent = `O número secreto é menor que ${palpite} ⬇️`;
        elementoMensagem.style.color = "#5c9eff";
    }

    inputPalpite.value = "";
    inputPalpite.focus();
}

function encerrarJogo() {
    // Bloqueia as ações do jogo atual
    document.getElementById("palpite").disabled = true;
    document.getElementById("btnChutar").disabled = true;
    
    // Mostra o botão de reiniciar
    document.getElementById("btnReiniciar").style.display = "block";
}

// Função para resetar o jogo completamente
function reiniciarJogo() {
    //Sorteia um novo número e reseta as tentativas
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = maxTentativas;

    //Ativa os campos de input e botão chutar
    document.getElementById("palpite").disabled = false;
    document.getElementById("btnChutar").disabled = false;

    //Reseta os textos da tela
    document.getElementById("mensagem").textContent = "";
    document.getElementById("tentativas").textContent = `Tentativas restantes: ${maxTentativas}`;

    //Esconde o botão de reiniciar novamente
    document.getElementById("btnReiniciar").style.display = "none";

    //Limpa e foca no input
    document.getElementById("palpite").value = "";
    document.getElementById("palpite").focus();
}
