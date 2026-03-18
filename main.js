document.addEventListener('DOMContentLoaded', () => {
    initFancyFireflies();
    initScrollAnimations();
});

// 1. Fancy Fireflies with Glowing Trails
function initFancyFireflies() {
    const layer = document.getElementById('firefly-layer');
    const assets = ['./assets/watercolor_firefly_motif.png', './assets/watercolor_bee_motif.png'];
    
    for (let i = 0; i < 6; i++) {
        const motif = document.createElement('div');
        motif.className = 'moving-motif';
        motif.innerHTML = `<img src="${assets[i % 2]}" style="width:100%; filter: drop-shadow(0 0 10px rgba(255, 230, 0, 0.5));">`;
        
        let x = Math.random() * window.innerWidth;
        let y = Math.random() * window.innerHeight;
        let targetX = x;
        let targetY = y;
        
        motif.style.left = x + 'px';
        motif.style.top = y + 'px';
        layer.appendChild(motif);

        function move() {
            // Smooth drift
            targetX += (Math.random() - 0.5) * 100;
            targetY += (Math.random() - 0.5) * 100;

            // Keep in bounds
            if (targetX < 0) targetX = 0;
            if (targetX > window.innerWidth) targetX = window.innerWidth;
            if (targetY < 0) targetY = 0;
            if (targetY > window.innerHeight) targetY = window.innerHeight;

            motif.animate([
                { left: x + 'px', top: y + 'px', transform: `rotate(${(Math.random()-0.5)*20}deg)` },
                { left: targetX + 'px', top: targetY + 'px', transform: `rotate(${(Math.random()-0.5)*20}deg)` }
            ], {
                duration: 4000 + Math.random() * 4000,
                easing: 'ease-in-out',
                fill: 'forwards'
            }).onfinish = () => {
                x = targetX;
                y = targetY;
                move();
            };
        }
        
        move();
    }
}

// 2. Simple Scroll Active States
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => observer.observe(section));
}
