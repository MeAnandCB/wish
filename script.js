const noBtn        = document.getElementById('noBtn');
const yesBtn       = document.getElementById('yesBtn');
const backBtn      = document.getElementById('backBtn');
const moreBtn      = document.getElementById('moreBtn');
const messageBox   = document.getElementById('messageBox');
const revealScreen = document.getElementById('revealScreen');
const mainCard     = document.querySelector('.card');

// Escalating messages as the user keeps trying
const NO_MESSAGES = [
    'Oops — it slipped away! Try again 👀',
    'Still trying? It\'s quicker than it looks 😅',
    'It really doesn\'t want to be clicked… hint: tap "Yes" 💕',
    'The button is literally running for its life right now 😂',
    'Okay but why though?? Just say yes! 🥺💗',
    'Plot twist: the "No" button has feelings too 🥲',
    'It\'s actually scared of you. Adorably scared. 😤',
    'Fine, I\'ll wait here while you chase it 🛋️💅',
    'Alright, you\'re determined. I respect it. Still say yes though. 💌',
];

let noAttempts = 0;

const REVEAL_LINES = [
    "You are the softest light in my day — the kind that makes everything feel a little warmer just by being there.",
    "You're the sweetest smile my heart has ever quietly written an entire story around.",
    "Love isn't just a word. It's the way you turn every ordinary moment into something quietly extraordinary.",
];

const CONFETTI_EMOJIS = ['💖','💗','💕','💌','🌸','✨','💫','🌷','💝','🎀','⭐','🌟','🩷','🫧'];

function delay(ms) {
    return new Promise(r => setTimeout(r, ms));
}

function typeWriter(el, text, speed = 44) {
    el.classList.add('typing');
    return new Promise(resolve => {
        let i = 0;
        el.textContent = '';
        function tick() {
            if (i < text.length) {
                el.textContent += text[i++];
                setTimeout(tick, speed);
            } else {
                el.classList.remove('typing');
                el.classList.add('done');
                resolve();
            }
        }
        tick();
    });
}

function createConfetti() {
    const container = document.getElementById('confettiContainer');
    container.innerHTML = '';
    for (let i = 0; i < 42; i++) {
        const p = document.createElement('div');
        p.className = 'confetti-particle';
        p.textContent = CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)];
        p.style.cssText = `
            left: ${Math.random() * 100}%;
            animation-duration: ${2.8 + Math.random() * 3.5}s;
            animation-delay: ${Math.random() * 2.8}s;
            font-size: ${0.6 + Math.random() * 1.15}rem;
        `;
        container.appendChild(p);
    }
}

function resetReveal() {
    const openingStage  = document.getElementById('openingStage');
    const revealCard    = document.getElementById('revealCard');
    const revealHeading = document.getElementById('revealHeading');
    const revealLines   = document.getElementById('revealLines');
    const curiosityWrap = document.getElementById('curiosityWrap');
    const secretMessage = document.getElementById('secretMessage');

    openingStage.classList.remove('fade-out');
    revealCard.classList.remove('show');
    revealHeading.textContent = '';
    revealHeading.classList.remove('typing', 'done');
    revealLines.innerHTML = '';
    curiosityWrap.classList.remove('show');
    curiosityWrap.querySelector('.curiosity-tease').textContent = 'Psst… there\'s one more secret hiding just below';
    secretMessage.classList.remove('reveal', 'show');
    moreBtn.textContent = 'Reveal the secret 🔮';
    moreBtn.disabled = false;
    backBtn.classList.remove('show');
}

async function runRevealSequence() {
    const openingStage  = document.getElementById('openingStage');
    const revealCard    = document.getElementById('revealCard');
    const revealHeading = document.getElementById('revealHeading');
    const revealLines   = document.getElementById('revealLines');
    const curiosityWrap = document.getElementById('curiosityWrap');

    // Build message lines
    REVEAL_LINES.forEach(text => {
        const p = document.createElement('p');
        p.className = 'reveal-line';
        p.textContent = text;
        revealLines.appendChild(p);
    });

    createConfetti();

    // Stage 1 — opening heart for 1.9s
    await delay(1900);

    openingStage.classList.add('fade-out');
    await delay(500);

    revealCard.classList.add('show');
    await delay(650);

    await typeWriter(revealHeading, 'My heart just said yes to you. 💗');
    await delay(380);

    const lines = revealLines.querySelectorAll('.reveal-line');
    for (const line of lines) {
        line.classList.add('show');
        await delay(780);
    }

    await delay(520);

    curiosityWrap.classList.add('show');
    await delay(700);

    backBtn.classList.add('show');
}

// ── No button: runs away ──
function moveNoButton() {
    const row  = document.querySelector('.button-row');
    const rowR = row.getBoundingClientRect();
    const btnR = noBtn.getBoundingClientRect();
    const maxX = Math.max(0, rowR.width  - btnR.width  - 12);
    const maxY = Math.max(0, rowR.height - btnR.height - 12);

    noBtn.style.position = 'absolute';
    noBtn.style.left = `${Math.random() * maxX}px`;
    noBtn.style.top  = `${Math.random() * maxY}px`;
}

noBtn.addEventListener('mouseenter', () => {
    moveNoButton();
    const msg = NO_MESSAGES[Math.min(noAttempts, NO_MESSAGES.length - 1)];
    messageBox.textContent = msg;
    noAttempts++;
});

noBtn.addEventListener('mousemove', moveNoButton);

noBtn.addEventListener('click', () => {
    moveNoButton();
    messageBox.textContent = 'Ha! You almost had it. Almost. 😏💕';
});

// ── Yes button ──
yesBtn.addEventListener('click', () => {
    mainCard.classList.add('fade-out');
    messageBox.textContent = 'A little secret is opening just for you… 💞';
    setTimeout(() => {
        resetReveal();
        revealScreen.classList.add('show');
        mainCard.style.display = 'none';
        runRevealSequence();
    }, 280);
});

// ── Mystery unlock ──
moreBtn.addEventListener('click', async () => {
    const secretMessage = document.getElementById('secretMessage');
    const tease = document.getElementById('curiosityWrap').querySelector('.curiosity-tease');

    moreBtn.textContent = '✨ Unlocking…';
    moreBtn.disabled = true;

    await delay(380);

    secretMessage.classList.add('reveal');
    await delay(30);
    secretMessage.classList.add('show');

    tease.textContent = '✦ The secret has been revealed ✦';
});

// ── Back button ──
backBtn.addEventListener('click', () => {
    revealScreen.classList.remove('show');
    mainCard.style.display = '';
    mainCard.classList.remove('fade-out');
    messageBox.textContent = 'Welcome back 💕';
    noAttempts = 0;
});

// ── Init ──
window.addEventListener('resize', moveNoButton);
revealScreen.classList.remove('show');
mainCard.style.display = '';
moveNoButton();
