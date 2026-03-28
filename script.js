const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasRestantes = 10;

function chutar() {
    const input = document.getElementById("palpite");
    const mensagem = document.getElementById("mensagem");
    const tentativas = document.getElementById("tentativas");

    const valor = parseInt(input.value);

    if (valor < 1 || valor > 100 || isNaN(valor)) {
        mensagem.textContent = "Digite um número entre 1 e 100!";
        return;
    }

    if (valor === numeroSecreto) {
        mensagem.textContent = "Parabéns!!! Você acertou!";
        return;
    } else if (valor < numeroSecreto) {
        mensagem.textContent = "Tente novamente! O número secreto é maior";
    } else {
        mensagem.textContent = "Tente novamente! O número secreto é menor";
    }

    tentativasRestantes--;

    tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    if (tentativasRestantes === 0) {
        mensagem.textContent = `Você perdeu! O número secreto era ${numeroSecreto}`;
    }

    input.value = "";
}