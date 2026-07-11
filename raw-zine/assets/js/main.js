// main.js - Raw Zine Theme

document.addEventListener('DOMContentLoaded', () => {
    // Select all post cards for random hover effects
    const cards = document.querySelectorAll('.post-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const randomRotation = (Math.random() - 0.5) * 2; // -1 to +1 deg
            card.style.transform = `translate(-4px, -4px) rotate(${randomRotation}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // Subtly scramble hover text for glitch effect
    const titles = document.querySelectorAll('.post-card-title a, .read-more');
    const charset = '!<>-_\\/[]{}—=+*^?#_';

    titles.forEach(el => {
        const originalText = el.innerText;
        let isScrambling = false;

        el.addEventListener('mouseenter', () => {
            if (isScrambling) return;
            isScrambling = true;

            let iteration = 0;
            const scrambleInterval = setInterval(() => {
                el.innerText = originalText.split('')
                    .map((char, index) => {
                        if (index < iteration) return originalText[index];
                        return charset[Math.floor(Math.random() * charset.length)];
                    })
                    .join('');

                if (iteration >= originalText.length) {
                    clearInterval(scrambleInterval);
                    el.innerText = originalText;
                    isScrambling = false;
                }

                iteration += 1 / 2;
            }, 30);
        });
    });

    console.log("RAW ZINE INITIALIZED. NO COMMERCIAL SIGNAL DETECTED.");
});
