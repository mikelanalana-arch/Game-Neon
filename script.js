const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 500;

let player = { x: 180, y: 460, width: 60, height: 20, speed: 6 };
let falling = [];
let particles = [];
let score = 0;
let gameRunning = false;

/* Sound */
const catchSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-jump-coin-216.wav");
const bgMusic = new Audio("https://assets.mixkit.co/music/preview/mixkit-arcade-retro-game-over-213.wav");
bgMusic.loop = true;

/* Controls */
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "a") player.x -= player.speed;
    if (e.key === "ArrowRight" || e.key === "d") player.x += player.speed;
});

document.getElementById("leftBtn").addEventListener("touchstart", () => player.x -= 20);
document.getElementById("rightBtn").addEventListener("touchstart", () => player.x += 20);

function startGame() {
    score = 0;
    falling = [];
    particles = [];
    gameRunning = true;
    document.getElementById("score").textContent = score;
    bgMusic.play();
    gameLoop();
}

function spawnBlock() {
    falling.push({
        x: Math.random() * (canvas.width - 20),
        y: 0,
        size: 20,
        speed: 3 + Math.random() * 2
    });
}

function createParticles(x, y) {
    for (let i = 0; i < 10; i++) {
        particles.push({
            x: x,
            y: y,
            size: Math.random() * 5,
            speedX: (Math.random() - 0.5) * 4,
            speedY: (Math.random() - 0.5) * 4,
            life: 30
        });
    }
}

function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Player
    ctx.fillStyle = "#ff00c8";
    ctx.fillRect(player.x, player.y, player.width, player.height);

    if (Math.random() < 0.03) spawnBlock();

    // Blocks
    for (let i = 0; i < falling.length; i++) {
        let block = falling[i];
        block.y += block.speed;

        ctx.fillStyle = "#00f5ff";
        ctx.fillRect(block.x, block.y, block.size, block.size);

        if (
            block.x < player.x + player.width &&
            block.x + block.size > player.x &&
            block.y < player.y + player.height &&
            block.y + block.size > player.y
        ) {
            score++;
            document.getElementById("score").textContent = score;
            catchSound.play();
            createParticles(block.x, block.y);
            falling.splice(i, 1);
            i--;
        }

        if (block.y > canvas.height) {
            bgMusic.pause();
            alert("Game Over! Score: " + score);
            gameRunning = false;
            return;
        }
    }

    // Particles
    for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.life--;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(p.x, p.y, p.size, p.size);

        if (p.life <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
}

function gameLoop() {
    if (!gameRunning) return;
    update();
    requestAnimationFrame(gameLoop);
}