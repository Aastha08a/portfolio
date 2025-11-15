const btn = document.getElementById('enterBtn');
const aboutSection = document.getElementById('about');
const sound = document.getElementById('levelUpSound');

sound.volume = 0.2; // subtle level-up sound

let hoverTimeout;

// Smooth scroll + play sound
btn.addEventListener('click', () => {
    sound.play();
    aboutSection.scrollIntoView({ behavior: 'smooth' });
});

// Shake if hovered but not clicked for 2 seconds
btn.addEventListener('mouseenter', () => {
    hoverTimeout = setTimeout(() => {
        btn.classList.add('shake');
        setTimeout(() => btn.classList.remove('shake'), 500); // remove shake
    }, 2000);
});

btn.addEventListener('mouseleave', () => {
    clearTimeout(hoverTimeout);
});
