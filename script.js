const gameBoard = document.getElementById('game-board');
const restartButton = document.getElementById('restart-btn');

const cardIcons = ['🦁', '🐵', '🐶', '🐯', '🐱', '🐷', '🐮', '🦊'];
let gameCards = [...cardIcons, ...cardIcons]; 

let hasFlippedCard = false; 
let lockBoard = false; 
let firstCard, secondCard; 
function shuffleCards() {
    for (let i = gameCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [gameCards[i], gameCards[j]] = [gameCards[j], gameCards[i]]; 
    }
}

function createCard(icon) {
    const card = document.createElement('div');
    card.classList.add('memory-card');
    card.dataset.value = icon; 
    
    const frontFace = document.createElement('div');
    frontFace.classList.add('front-face');
    frontFace.textContent = icon;

    const backFace = document.createElement('div');
    backFace.classList.add('back-face');
    
    card.appendChild(frontFace);
    card.appendChild(backFace);
    
    card.addEventListener('click', flipCard); 
}

function initializeGame() {
    gameBoard.innerHTML = ''; 
    shuffleCards(); 

    gameCards.forEach(icon => {
        const card = createCard(icon);
        gameBoard.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return; 
    if (this === firstCard) return; 
    this.classList.add('flip');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }
    
    secondCard = this;
    
    checkForMatch(); 
}

function checkForMatch() {
    let isMatch = firstCard.dataset.value === secondCard.dataset.value;
    
    if (isMatch) {
        disableCards(); 
    } else {
        unflipCards(); 
    }
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    firstCard.classList.add('match'); 
    secondCard.classList.add('match');
    
    resetBoard();
}

function unflipCards() {
    lockBoard = true; 

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        
        resetBoard();
    }, 1200); 
}


function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function restartGame() {
    resetBoard();
    initializeGame();
}

restartButton.addEventListener('click', restartGame);

initializeGame();