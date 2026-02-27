let secretNumber;
let attempts = [];
const MAX_ATTEMPTS = 10;

const guessInput = document.getElementById('guessInput');
const checkBtn = document.getElementById('checkBtn');
const message = document.getElementById('message');
const attemptsList = document.getElementById('attemptsList');
const restartBtn = document.getElementById('restartBtn');

function generateSecretNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

function clearMessage() {
    message.textContent = '';
    message.className = 'message';
}

function showMessage(text, type) {
    message.textContent = text;
    message.className = 'message ' + type;  // ИСПРАВЛЕНО
}

function addAttempt(guess, result) {
    const li = document.createElement('li');
    li.textContent = guess + ' — ' + result;  // ИСПРАВЛЕНО
    attemptsList.appendChild(li);
}

function validateInput(value) {
    if (isNaN(value)) {
        showMessage('Введите число!', 'error');
        return false;
    }
    
    if (value < 1 || value > 100) {
        showMessage('Число должно быть от 1 до 100!', 'error');
        return false;
    }
    
    return true;
}

function checkGuess() {
    const guess = parseInt(guessInput.value);

    if (!validateInput(guess)) {
        guessInput.value = '';
        return;
    }
    
    attempts.push(guess);

    if (guess === secretNumber) {
        showMessage('Угадал! Загаданное число: ' + secretNumber, 'success');  // ИСПРАВЛЕНО
        addAttempt(guess, 'Угадал!');
        endGame(true);
    } else if (guess < secretNumber) {
        showMessage('Больше!', 'error');
        addAttempt(guess, 'Больше');
    } else {
        showMessage('Меньше!', 'error');
        addAttempt(guess, 'Меньше');
    }

    if (attempts.length >= MAX_ATTEMPTS && guess !== secretNumber) {
        showMessage('Проиграл! Загаданное число было: ' + secretNumber, 'error');  // ИСПРАВЛЕНО
        endGame(false);
    }
    
    guessInput.value = '';
}

function endGame(won) {
    guessInput.disabled = true;
    checkBtn.disabled = true;
    restartBtn.classList.remove('hidden');
    
    if (!won) {
        for (let i = attempts.length; i < MAX_ATTEMPTS; i++) {
            const lastGuess = attempts[attempts.length - 1];
            const result = lastGuess < secretNumber ? 'Больше' : 'Меньше';
            addAttempt('-', result);
        }
    }
}

function startNewGame() {
    secretNumber = generateSecretNumber();
    attempts = [];
    
    attemptsList.innerHTML = '';
    clearMessage();
    guessInput.disabled = false;
    checkBtn.disabled = false;
    restartBtn.classList.add('hidden');
    guessInput.value = '';
    guessInput.focus();
}

function initGame() {
    secretNumber = generateSecretNumber();
    
    checkBtn.addEventListener('click', checkGuess);
    restartBtn.addEventListener('click', startNewGame);
    
    guessInput.addEventListener('keypress', function(e) {  // ИЗМЕНЕНО (для простоты)
        if (e.key === 'Enter') {
            checkGuess();
        }
    });
    
    guessInput.focus();
}

window.addEventListener('load', initGame);