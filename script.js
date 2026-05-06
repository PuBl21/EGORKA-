// ===== Случайные пожелания (смешные + добрые) =====
const wishes = [
    "...чтобы вайфай ловил везде, даже в лифте и в подвале у бабушки.",
    "...чтобы код всегда компилировался с первого раза. Ну хотя бы со второго.",
    "...чтобы будильник тебя жалел и сам переносил себя на час.",
    "...чтобы каждое утро кофе был как раз той самой температуры.",
    "...чтобы красные светофоры всегда переключались за секунду до тебя.",
    "...чтобы наушники никогда не запутывались в кармане. Это вообще возможно?",
    "...чтобы пицца доезжала ещё горячей, а курьер подмигивал.",
    "...чтобы в холодильнике всегда было что-то вкусное, даже когда ты ничего не покупал.",
    "...чтобы мемы заходили, шутки понимали, а скучные собеседники сами уходили.",
    "...чтобы ноутбук не тормозил даже с сотней открытых вкладок.",
    "...чтобы все твои планы получались. Даже те, которые ты придумал в час ночи.",
    "...чтобы ты всегда находил место в общественном транспорте. И желательно у окна.",
    "...чтобы каждый день был хотя бы на 5% лучше вчерашнего. Сложный процент — крутая штука.",
    "...чтобы здоровья было как у быка, а нервы — как у йога.",
    "...чтобы носки никогда не терялись в стиралке. Это магия, но мы верим.",
    "...чтобы все твои мечты сбывались. Особенно те, в которых ты на пляже с коктейлем.",
    "...чтобы зарплата приходила быстрее, чем уходила. Звучит как фантастика, но вдруг.",
    "...чтобы ты всегда был в нужном месте в нужное время. И с заряженным телефоном.",
    "...чтобы у тебя было много поводов улыбаться. И минимум — поводов нервничать.",
    "...чтобы в этом году ты сделал что-то, чем будешь гордиться через 10 лет.",
    "...чтобы соседи сверху перестали двигать мебель ровно тогда, когда ты ложишься спать.",
    "...чтобы git push --force никогда не понадобился, а merge conflict сам себя решал.",
    "...чтобы тебя окружали только нормальные люди. Ну ладно, и я тоже.",
    "...чтобы аккумулятор телефона садился в два раза медленнее, а интернет — был в два раза быстрее.",
    "...чтобы сегодняшний день был таким крутым, что захочешь повторить. И повторил.",
];

// ===== Переходы между экранами =====
const screens = {
    intro: document.getElementById('screen-intro'),
    cake: document.getElementById('screen-cake'),
    final: document.getElementById('screen-final'),
};

function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
}

document.getElementById('btn-start').addEventListener('click', () => {
    showScreen('cake');
    burstConfetti(40);
});

// ===== Мини-игра: задуть свечи =====
let candlesLeft = 5;
const counterEl = document.querySelector('#candles-counter span');

document.querySelectorAll('.candle').forEach(candle => {
    // pointerdown = мгновенный отклик на iOS, без 300мс задержки
    const blowOut = (e) => {
        e.preventDefault();
        if (candle.classList.contains('out')) return;
        candle.classList.add('out');
        candlesLeft--;
        counterEl.textContent = candlesLeft;

        const rect = candle.getBoundingClientRect();
        burstConfetti(15, rect.left + rect.width / 2, rect.top);

        if (candlesLeft === 0) {
            setTimeout(() => {
                showScreen('final');
                showRandomWish();
                celebration();
            }, 700);
        }
    };
    candle.addEventListener('pointerdown', blowOut);
});

// ===== Случайное пожелание =====
const wishTextEl = document.getElementById('wish-text');
const wishCard = document.querySelector('.wish-card');
let lastWish = -1;

function showRandomWish() {
    let idx;
    do {
        idx = Math.floor(Math.random() * wishes.length);
    } while (idx === lastWish && wishes.length > 1);
    lastWish = idx;
    wishTextEl.textContent = wishes[idx];
    wishCard.classList.remove('pop');
    void wishCard.offsetWidth;
    wishCard.classList.add('pop');
}

document.getElementById('btn-newwish').addEventListener('click', () => {
    showRandomWish();
    burstConfetti(20);
});

// ===== Конфетти на canvas =====
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', resize);

const particles = [];
const colors = ['#ff6b6b', '#ffd166', '#06d6a0', '#118ab2', '#c084fc', '#ff6b9d', '#fff200'];

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = Math.random() * -10 - 4;
        this.size = Math.random() * 6 + 4;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.gravity = 0.25;
        this.life = 1;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.3;
    }

    update() {
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;
        this.life -= 0.008;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = Math.max(this.life, 0);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.5);
        ctx.restore();
    }
}

function burstConfetti(count, x = window.innerWidth / 2, y = window.innerHeight / 2) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y));
    }
}

function celebration() {
    let bursts = 0;
    const interval = setInterval(() => {
        burstConfetti(35, Math.random() * window.innerWidth, window.innerHeight * 0.3);
        bursts++;
        if (bursts >= 6) clearInterval(interval);
    }, 250);
    startBalloons();
}

// ===== Бесконечные летящие шарики =====
const balloons = [];
const balloonColors = [
    '#ff6b6b', '#ffd166', '#06d6a0', '#118ab2',
    '#c084fc', '#ff6b9d', '#f59e0b', '#ec4899'
];
let balloonsRunning = false;
let balloonSpawnTimer = null;

class Balloon {
    constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = window.innerHeight + 40;
        this.r = Math.random() * 14 + 22;
        this.color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
        this.vy = -(Math.random() * 0.8 + 0.7);
        this.swayAmp = Math.random() * 30 + 15;
        this.swaySpeed = Math.random() * 0.015 + 0.008;
        this.swayPhase = Math.random() * Math.PI * 2;
        this.baseX = this.x;
        this.t = 0;
    }

    update() {
        this.t++;
        this.y += this.vy;
        this.x = this.baseX + Math.sin(this.t * this.swaySpeed + this.swayPhase) * this.swayAmp;
    }

    draw() {
        const r = this.r;
        ctx.save();
        // Нитка
        ctx.strokeStyle = 'rgba(120, 120, 140, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y + r);
        ctx.bezierCurveTo(
            this.x - 8, this.y + r + 25,
            this.x + 8, this.y + r + 55,
            this.x, this.y + r + 80
        );
        ctx.stroke();

        // Тело шарика
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(this.x, this.y, r * 0.85, r, 0, 0, Math.PI * 2);
        ctx.fill();

        // Блик
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.ellipse(this.x - r * 0.3, this.y - r * 0.4, r * 0.18, r * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();

        // Узелок снизу
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.moveTo(this.x - 4, this.y + r);
        ctx.lineTo(this.x + 4, this.y + r);
        ctx.lineTo(this.x, this.y + r + 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
}

function spawnBalloon() {
    balloons.push(new Balloon());
}

function startBalloons() {
    if (balloonsRunning) return;
    balloonsRunning = true;
    for (let i = 0; i < 5; i++) {
        const b = new Balloon();
        b.y = window.innerHeight + Math.random() * window.innerHeight;
        b.baseX = b.x;
        balloons.push(b);
    }
    balloonSpawnTimer = setInterval(spawnBalloon, 700);
}

function animate() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Шарики рисуем первыми (под конфетти)
    for (let i = balloons.length - 1; i >= 0; i--) {
        balloons[i].update();
        balloons[i].draw();
        if (balloons[i].y < -120) {
            balloons.splice(i, 1);
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].life <= 0 || particles[i].y > window.innerHeight + 50) {
            particles.splice(i, 1);
        }
    }
    requestAnimationFrame(animate);
}
animate();

// ===== Лёгкий пасхальный сюрприз: тройной тап по заголовку =====
let clickCount = 0;
let clickTimer = null;
document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.title')) {
        clickCount++;
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => clickCount = 0, 600);
        if (clickCount >= 3) {
            burstConfetti(120);
            clickCount = 0;
        }
    }
});

// Защита от случайного зума двойным тапом на iOS
let lastTouch = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouch <= 350) e.preventDefault();
    lastTouch = now;
}, { passive: false });
