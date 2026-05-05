// ============ ANIMATE TERMINAL LINES ============
const terminal = document.getElementById('terminal');
const lines = terminal.querySelectorAll('.line');
lines.forEach((line, index) => {
    line.style.animationDelay = `${index * 0.9}s`;
});

// ============ COUNTDOWN FROM 15 ============
let timeLeft = 15;
const timerSpan = document.getElementById('timer');
const countdownInterval = setInterval(() => {
    timeLeft--;
    timerSpan.textContent = timeLeft;

    // Red flash when 5 seconds remain (heart-jumping moment)
    if (timeLeft === 5) {
        const redFlash = document.getElementById('redFlash');
        redFlash.style.display = 'block';
        setTimeout(() => { 
            redFlash.style.display = 'none'; 
        }, 2000);
    }

    // Reveal at zero
    if (timeLeft <= 0) {
        clearInterval(countdownInterval);
        document.getElementById('overlay').style.display = 'none';
        document.getElementById('revealScreen').style.display = 'flex';
    }
}, 1000);

// ============ PREVENT EASY ESCAPE ============
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'F11' || (e.ctrlKey && e.key === 'w')) {
        e.preventDefault();
    }
});

// ============ SAFETY VALVE: PRESS Q THREE TIMES ============
let qPresses = 0;
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'q') {
        qPresses++;
        if (qPresses >= 3) {
            document.getElementById('overlay').style.display = 'none';
            document.getElementById('revealScreen').style.display = 'flex';
        }
        setTimeout(() => { 
            qPresses = 0; 
        }, 3000);
    }
});