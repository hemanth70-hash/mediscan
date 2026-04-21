// script.js
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ['#ff00ff', '#00ffff', '#00ff00', '#ffff00', '#ff0000', '#0000ff'];
const triangles = [];

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomColor() {
    return colors[getRandomInt(0, colors.length - 1)];
}

function Triangle(x, y, size, speedX, speedY) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.speedX = speedX;
    this.speedY = speedY;
    this.color = getRandomColor();

    this.update = function() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        if (Math.random() < 0.01) this.color = getRandomColor();
    };

    this.draw = function() {
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.size, this.y);
        ctx.lineTo(this.x + this.size / 2, this.y + this.size);
        ctx.closePath();

        ctx.fillStyle = this.color;
        ctx.fill();
    };
}

function init() {
    triangles.length = 0;
    for (let i = 0; i < 50; i++) {
        const size = getRandomInt(20, 100);
        const x = getRandomInt(0, canvas.width);
        const y = getRandomInt(0, canvas.height);
        const speedX = getRandomInt(-3, 3);
        const speedY = getRandomInt(-3, 3);

        triangles.push(new Triangle(x, y, size, speedX, speedY));
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    triangles.forEach(triangle => {
        triangle.update();
        triangle.draw();
    });

    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

init();
animate();
