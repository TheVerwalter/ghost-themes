// CRAZY THEME INITIALIZATION
console.log('%c *** SYSTEM BOOT SEQUENCE INITIATED *** ', 'background: #000; color: #00fa9a; font-size: 20px; font-weight: bold;');
console.log('%c => Loading styles...', 'color: #00fa9a;');
console.log('%c => Establishing secure connection...', 'color: #00fa9a;');
console.log('%c => ACCESS GRANTED.', 'color: #00fa9a; font-weight: bold;');

document.addEventListener('DOMContentLoaded', () => {
    // Add random glitch effect to images occasionally
    const images = document.querySelectorAll('img');

    setInterval(() => {
        if (images.length === 0) return;

        // Pick a random image
        const randomImageIndex = Math.floor(Math.random() * images.length);
        const img = images[randomImageIndex];

        // Apply temporary glitch class
        img.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
        img.style.filter = `hue-rotate(${Math.random() * 360}deg) saturate(300%)`;

        setTimeout(() => {
            img.style.transform = '';
            img.style.filter = '';
        }, 150);

    }, 3000);

    // Konami code easter egg
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateChaosMode();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    function activateChaosMode() {
        alert('CHAOS MODE ACTIVATED. SYSTEM INTEGRITY COMPROMISED.');
        document.body.style.animation = 'glitch 0.1s steps(2) infinite';
        document.body.style.filter = 'invert(1)';
    }
});
