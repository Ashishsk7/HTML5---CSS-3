const canvas = document.getElementById('artCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 100;

function init() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            length: Math.random() * 20 + 10,
            speed: Math.random() * 10 + 5
        });
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#ff3e00';
    ctx.lineWidth = 2;

    particles.forEach(p => {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.length, p.y);
        ctx.stroke();

        p.x -= p.speed; // Move left to simulate speed
        if (p.x + p.length < 0) {
            p.x = canvas.width + 10;
            p.y = Math.random() * canvas.height;
        }
    });
    requestAnimationFrame(draw);
}

window.addEventListener('resize', init);
init();
draw();