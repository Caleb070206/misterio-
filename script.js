const mysteryAge = document.getElementById('mystery-age');
const revealBtn = document.getElementById('reveal-btn');
const details = document.getElementById('details');
const music = document.getElementById('bday-music');

const messages = [
    "¿21? ¿29? ¡Quién sabe!",
    "El misterio es parte del encanto.",
    "Solo te diré que el '2' es real.",
    "¡Sigue intentando!",
    "Ni la CIA tiene esta información."
];

// Al tocar el "2?"
mysteryAge.addEventListener('click', () => {
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMsg);
});

// Al tocar el botón de Desbloquear
revealBtn.addEventListener('click', () => {
    // 1. Mostrar detalles
    details.classList.remove('hidden');
    revealBtn.style.display = 'none';

    // 2. Reproducir música
    music.play();

    // 3. ¡Lanzar Confeti!
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      var particleCount = 50 * (timeLeft / duration);
      // Lanzar desde dos puntos laterales para que llueva confeti
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});