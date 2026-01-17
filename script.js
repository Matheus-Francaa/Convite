const btnSim = document.getElementById('btnSim');
const btnNao = document.getElementById('btnNao');
const celebration = document.getElementById('celebration');
const beerAnimation = document.getElementById('beerAnimation');

// Função para mover o botão "Não"
function moveButton() {
    const container = document.querySelector('.buttons-container');
    const containerRect = container.getBoundingClientRect();

    // Dimensões do botão
    const btnWidth = btnNao.offsetWidth;
    const btnHeight = btnNao.offsetHeight;

    // Calcular posição aleatória dentro do container
    const maxX = containerRect.width - btnWidth;
    const maxY = containerRect.height - btnHeight;

    // Gerar posição aleatória
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    // Aplicar nova posição
    btnNao.style.left = `${randomX}px`;
    btnNao.style.top = `${randomY}px`;
}

// Evento para quando o mouse passa por cima do botão "Não"
btnNao.addEventListener('mouseenter', moveButton);

// Evento para quando tenta clicar no botão "Não" (caso consiga)
btnNao.addEventListener('click', (e) => {
    e.preventDefault();
    moveButton();
});

// Evento para quando toca no botão "Não" (mobile)
btnNao.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

// Função para criar emojis de cerveja
function createBeerEmoji() {
    const beer = document.createElement('div');
    beer.className = 'beer-emoji';
    beer.textContent = '🍺';

    // Posição aleatória no topo
    beer.style.left = Math.random() * 100 + '%';
    beer.style.animationDelay = Math.random() * 0.5 + 's';
    beer.style.animationDuration = (Math.random() * 2 + 2) + 's';

    beerAnimation.appendChild(beer);

    // Remover após a animação
    setTimeout(() => {
        beer.remove();
    }, 3000);
}

// Função para criar múltiplos emojis
function startBeerRain() {
    const beerCount = 50; // Número de cervejas
    for (let i = 0; i < beerCount; i++) {
        setTimeout(() => {
            createBeerEmoji();
        }, i * 100);
    }
}

// Evento para quando clica no botão "Sim"
btnSim.addEventListener('click', () => {
    // Esconder o container principal
    document.querySelector('.invitation-box').style.display = 'none';

    // Mostrar celebração
    celebration.classList.remove('hidden');
    setTimeout(() => {
        celebration.classList.add('show');
    }, 10);

    // Iniciar chuva de cervejas
    startBeerRain();

    // Adicionar mais cervejas ao longo do tempo
    const rainInterval = setInterval(() => {
        for (let i = 0; i < 5; i++) {
            createBeerEmoji();
        }
    }, 500);

    // Parar após 10 segundos
    setTimeout(() => {
        clearInterval(rainInterval);
    }, 10000);
});

// Adicionar alguns emojis de decoração ao fundo
function addBackgroundBeers() {
    const emojis = ['🍺', '🍻', '🥃', '🍷', '🍾'];
    for (let i = 0; i < 10; i++) {
        const emoji = document.createElement('div');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.position = 'absolute';
        emoji.style.fontSize = '2em';
        emoji.style.opacity = '0.1';
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.top = Math.random() * 100 + '%';
        emoji.style.pointerEvents = 'none';
        emoji.style.zIndex = '0';
        document.querySelector('.bar-background').appendChild(emoji);
    }
}

// Adicionar decoração ao carregar a página
window.addEventListener('load', addBackgroundBeers);
