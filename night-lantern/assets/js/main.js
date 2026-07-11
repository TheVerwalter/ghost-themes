// Night Lantern Theme Scripts
document.addEventListener('DOMContentLoaded', () => {

    const canvas = document.getElementById('star-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Resize Canvas
    let width, height;
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    // Star Logic: Multiple layers for parallax & infinite depth
    const stars = [];
    const numStars = 300;

    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5,
            alpha: Math.random(),
            velocity: (Math.random() * 0.05) + 0.01,
            blinkRate: (Math.random() * 0.02) + 0.005,
            blinkDir: Math.random() > 0.5 ? 1 : -1
        });
    }

    function drawStars() {
        ctx.clearRect(0, 0, width, height);

        // Deep space background
        ctx.fillStyle = '#020205';
        ctx.fillRect(0, 0, width, height);

        stars.forEach(star => {
            // Twinkle
            star.alpha += star.blinkRate * star.blinkDir;
            if (star.alpha >= 1) {
                star.alpha = 1;
                star.blinkDir = -1;
            } else if (star.alpha <= 0.1) {
                star.alpha = 0.1;
                star.blinkDir = 1;
            }

            // Slow vertical drift to simulate moving through space
            star.y -= star.velocity;
            if (star.y < 0) {
                star.y = height;
                star.x = Math.random() * width;
            }

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            ctx.fill();
        });

        requestAnimationFrame(drawStars);
    }

    drawStars();

    // Lantern Cursor Follower
    const lantern = document.getElementById('lantern-glow');
    if (lantern) {
        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let currentX = targetX;
        let currentY = targetY;

        document.addEventListener('mousemove', (e) => {
            targetX = e.clientX;
            targetY = e.clientY;
        });

        // Smoothly update left/top and leave the CSS transform available for animation.
        function setLanternPos() {
            currentX += (targetX - currentX) * 0.05;
            currentY += (targetY - currentY) * 0.05;
            lantern.style.left = `${currentX}px`;
            lantern.style.top = `${currentY}px`;
            requestAnimationFrame(setLanternPos);
        }

        setLanternPos();
    }
});
