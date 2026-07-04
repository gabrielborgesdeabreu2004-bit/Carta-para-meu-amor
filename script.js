const envelope = document.getElementById("envelope");
const container = document.querySelector(".container");
const content = document.getElementById("content");
const loveButton = document.getElementById("loveButton");
const loveMessage = document.getElementById("loveMessage");

// Texto da carta
const text = `Primeiramente Buongiorno, amore della mia vita ❤️.
Bom meu amor, não é uma data especial é apenas um sábado qualquer mas é mais um dia que tenho você ao meu lado ( ou meio longe kk ) mas enfim, aqui está um ato muito gay de amor por você kkkkkk perdoe qualquer erro de gramática, é de coração isso...

Talvez existam milhares de maneiras de dizer "eu te amo" seja em atos ou em idiomas, mas nenhuma delas consegue explicar o tamanho do sentimento que guardo por você (meio emocionado eu kk).

Você transformou dias comuns em lembranças inesquecíveis.

Seu sorriso ilumina minha vida, aliás ,você ilumina tudo em mim.

Seu abraço é maravilhoso, o lugar onde meu coração encontrou a paz e quero sentir novamente o quanto antes.

Obrigado por existir e permanecer todos os dias.

Obrigado por fazer parte da minha vida.

Obrigado por ter feito eu enxergar a vida de uma forma melhor.

E obrigado por estar comigo até nos momentos ruins.

Quero continuar escrevendo nossa história por muitos e muitos anos.

Hoje.

Amanhã.

E para sempre.

Ti amo più di quanto le parole possano dire ❤️

Ti amerò per tutta la vita ❤️

(estou estudando italiano, gostou? kkkkkk)

Estou contando as horas para te ver novamente.`;

const typing = document.getElementById("typing");
let index = 0;

// Efeito de máquina de escrever
function typeWriter() {
    if (index < text.length) {

        if (text[index] === "\n") {
            typing.innerHTML += "<br>";
        } else {
            typing.innerHTML += text[index];
        }

        index++;
        setTimeout(typeWriter, 35);
    }
}

// Abrir a carta
envelope.addEventListener("click", () => {

    container.style.display = "none";
    content.style.display = "block";

    typing.innerHTML = "";
    index = 0;

    setTimeout(typeWriter, 500);
});

// Contador
function updateCountdown() {

    const now = new Date();

    let target = new Date(
        now.getFullYear(),
        now.getMonth(),
        20,
        0,
        0,
        0
    );

    if (now > target) {
        target = new Date(
            now.getFullYear(),
            now.getMonth() + 1,
            20,
            0,
            0,
            0
        );
    }

    const diff = target - now;

    document.getElementById("days").textContent =
        Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor(diff / (1000 * 60 * 60) % 24);

    document.getElementById("minutes").textContent =
        Math.floor(diff / (1000 * 60) % 60);

    document.getElementById("seconds").textContent =
        Math.floor(diff / 1000 % 60);

}

setInterval(updateCountdown, 1000);
updateCountdown();

// Botão
loveButton.addEventListener("click", () => {
    loveMessage.style.display = "block";
});

// Corações
const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 25) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}

setInterval(createHeart, 250);