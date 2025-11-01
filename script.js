// ** Variables de Estado del Juego **
let points = 100; 
let rebirthLevel = 0; 

// ** Elementos del DOM **
const pointsElement = document.getElementById('points');
const betInputElement = document.getElementById('bet-amount');
const playButton = document.getElementById('play-button');
const messageElement = document.getElementById('message');
const rebirthButton = document.getElementById('rebirth-button');
const rebirthCostElement = document.getElementById('rebirth-cost');
const rebirthLevelElement = document.getElementById('rebirth-level');
const currentRewardAmountElement = document.getElementById('current-reward-amount');
// NUEVO: Elemento del temporizador
const countdownTimerElement = document.getElementById('countdown-timer');


// ** Funciones de Rebirth **

function getRebirthCost() {
    return (rebirthLevel + 1) * 1000;
}

// ** Sistema Automático de Recompensas **
const BASE_REWARD_AMOUNT = 10;
const REWARD_INTERVAL_MS = 30000;
let timeToNextReward = REWARD_INTERVAL_MS / 1000; // 30 segundos iniciales

function getCurrentReward() {
    return BASE_REWARD_AMOUNT + rebirthLevel;
}

function updateRebirthDisplay() {
    const cost = getRebirthCost();
    rebirthCostElement.textContent = cost.toLocaleString(); 
    rebirthLevelElement.textContent = rebirthLevel;

    if (points >= cost) {
        rebirthButton.disabled = false;
        rebirthButton.title = `Realizar Rebirth por ${cost.toLocaleString()} puntos.`;
    } else {
        rebirthButton.disabled = true;
        rebirthButton.title = `Faltan ${(cost - points).toLocaleString()} puntos para el Rebirth.`;
    }
}

// ** Función de Actualización del DOM (Combinada) **
function updateDisplay() {
    pointsElement.textContent = points.toLocaleString(); 
    updateRebirthDisplay(); 
    currentRewardAmountElement.textContent = `+${getCurrentReward()}`;
}

// ** Lógica del Juego (Botón Jugar) **
playButton.addEventListener('click', () => {
    const betAmount = parseInt(betInputElement.value);

    if (isNaN(betAmount) || betAmount <= 0 || betAmount > points) {
        messageElement.textContent = betAmount > points 
            ? '❌ No tienes suficientes puntos para apostar ' + betAmount.toLocaleString() + '.'
            : '🎲 Por favor, introduce una cantidad válida para apostar.';
        messageElement.className = 'message error';
        return;
    }

    const win = Math.random() < 0.5;

    if (win) {
        const winnings = betAmount * 2;
        points += winnings;
        messageElement.textContent = `🎉 ¡GANASTE! Ganas ${winnings.toLocaleString()} puntos.`;
        messageElement.className = 'message win';
    } else {
        points -= betAmount;
        messageElement.textContent = `😭 ¡PERDISTE! Pierdes ${betAmount.toLocaleString()} puntos.`;
        messageElement.className = 'message loss';
    }

    updateDisplay();
});

// ** Lógica de Rebirth **
rebirthButton.addEventListener('click', () => {
    const cost = getRebirthCost();

    if (points < cost) {
        messageElement.textContent = '❌ No tienes suficientes puntos para el Rebirth.';
        messageElement.className = 'message error';
        return;
    }

    // Realizar Rebirth
    points -= cost; 
    rebirthLevel += 1; 
    points = 100; // Resetea los puntos al valor inicial DESPUÉS de pagar el costo
    betInputElement.value = 10; 
    
    // Muestra el mensaje de éxito
    const newReward = getCurrentReward();
    messageElement.textContent = `✨ ¡Rebirth Nv. ${rebirthLevel} completado! Pagaste ${cost.toLocaleString()} puntos y tu recompensa pasiva ahora es de +${newReward} monedas.`;
    messageElement.className = 'message win';
    
    updateDisplay();
});


// ** FUNCIÓN PRINCIPAL DE RECOMPENSA Y TEMPORIZADOR **
function giveAutomaticReward() {
    const currentReward = getCurrentReward(); 
    points += currentReward; 
    updateDisplay();

    // Reiniciar la cuenta regresiva después de dar la recompensa
    timeToNextReward = REWARD_INTERVAL_MS / 1000;
}

// 1. Iniciar el sistema de recompensa cada 30 segundos
setInterval(giveAutomaticReward, REWARD_INTERVAL_MS);

// 2. Iniciar el temporizador de cuenta regresiva cada 1 segundo
setInterval(() => {
    timeToNextReward--;
    
    // Si el tiempo llega a 0 (o menos, justo antes de la recompensa)
    if (timeToNextReward <= 0) {
        // Mostrar un mensaje de "Recibiendo..." o "0s"
        countdownTimerElement.textContent = '0s'; 
    } else {
        // Mostrar el tiempo restante
        countdownTimerElement.textContent = `${timeToNextReward}s`;
    }
}, 1000);


// ** Inicialización **
updateDisplay();
countdownTimerElement.textContent = `${timeToNextReward}s`; // Muestra 30s al inicio