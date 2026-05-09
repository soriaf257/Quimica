import { elementData } from './data.js';

let score = 0;
let currentElement = null;
let isGameActive = false;

const gameOverlay = document.getElementById('game-overlay');
const clueText = document.getElementById('current-clue');
const scoreDisplay = document.getElementById('game-score');
const feedbackText = document.getElementById('game-feedback');

export function initGame() {
    isGameActive = true;
    score = 0;
    updateScore();
    gameOverlay.classList.remove('hidden');
    document.body.classList.add('game-mode-active');
    nextTurn();
}

export function exitGame() {
    isGameActive = false;
    gameOverlay.classList.add('hidden');
    document.body.classList.remove('game-mode-active');
    clearFeedback();
}

function nextTurn() {
    // Pick a random element from the available data
    const randomIndex = Math.floor(Math.random() * elementData.length);
    currentElement = elementData[randomIndex];
    
    // Use the bonding clue instead of general description
    clueText.textContent = currentElement.bondingClue;
    clearFeedback();
}

function updateScore() {
    scoreDisplay.textContent = score;
}

function showFeedback(message, type) {
    feedbackText.textContent = message;
    feedbackText.className = `feedback ${type}`;
}

function clearFeedback() {
    feedbackText.textContent = '';
    feedbackText.className = 'feedback';
}

export function checkGuess(clickedElement) {
    if (!isGameActive) return;

    const elementDiv = document.querySelector(`.element[data-symbol="${clickedElement.symbol}"]`) || 
                       Array.from(document.querySelectorAll('.element')).find(el => el.querySelector('.symbol').textContent === clickedElement.symbol);

    if (clickedElement.symbol === currentElement.symbol) {
        score += 10;
        updateScore();
        
        if (score >= 100) {
            showFeedback('¡VICTORIA! Has alcanzado 100 puntos.', 'correct');
            isGameActive = false;
            setTimeout(() => {
                alert('¡Felicidades! Eres un maestro de los enlaces químicos.');
                exitGame();
            }, 500);
            return;
        }

        showFeedback('¡Correcto! +10 puntos', 'correct');
        
        if (elementDiv) {
            elementDiv.classList.add('correct-guess');
            setTimeout(() => {
                elementDiv.classList.remove('correct-guess');
                nextTurn();
            }, 800);
        } else {
            nextTurn();
        }
    } else {
        score -= 5;
        updateScore();
        showFeedback('Incorrecto. -5 puntos', 'wrong');
        
        if (elementDiv) {
            elementDiv.classList.add('wrong-guess');
            setTimeout(() => {
                elementDiv.classList.remove('wrong-guess');
            }, 400);
        }
    }
}

export function getIsGameActive() {
    return isGameActive;
}
