const chaosBtn = document.getElementById('chaos-btn');
const chaosOutput = document.getElementById('chaos-output');
const chaosCounter = document.getElementById('chaos-counter');
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

let count = 0;
let audioContext = null;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const chaosMessages = [
    "🌀 Reality is unraveling...",
    "🎲 The dice have been cast!",
    "🔥 CHAOS REIGNS SUPREME!",
    "🌈 Colors everywhere!",
    "💥 BOOM! Did you feel that?",
    "🦄 A wild unicorn appeared!",
    "🍕 Pizza rains from the sky!",
    "🎭 The universe is laughing!",
    "⚡ Lightning strikes!",
    "🎪 Welcome to the circus!",
    "🌪️ Tornado of fun incoming!",
    "🎉 PARTY TIME!",
    "👻 Spooky chaos!",
    "🚀 To infinity and beyond!",
    "🎨 Picasso would be proud!",
    "🎵 Can you hear the chaos?",
    "🌟 Shine bright like chaos!",
    "🎲 Randomness intensifies!",
    "💫 Wibbly wobbly timey wimey!",
    "🎯 Bullseye! (Maybe...)",
    "🌊 Ride the wave of chaos!",
    "🎪 Step right up!",
    "🔮 The crystal ball is confused!",
    "🎭 Plot twist!",
    "🌋 Chaos eruption!",
    "⚡ Maximum voltage!",
    "🎊 Confetti cannon fired!",
    "🦄 Believe in chaos!",
    "🎲 Roll for initiative!",
    "💥 KABOOM!"
];

const chaosColors = [
    '#ff006e', '#8338ec', '#3a86ff', '#06ffa5', 
    '#ffbe0b', '#fb5607', '#ff006e', '#00f5ff',
    '#ffff00', '#ff00ff', '#00ff00', '#ff0000'
];

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playChaosSound() {
    initAudio();
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    const waveTypes = ['sine', 'square', 'sawtooth', 'triangle'];
    oscillator.type = waveTypes[Math.floor(Math.random() * waveTypes.length)];
    
    const baseFreq = 100 + Math.random() * 800;
    oscillator.frequency.setValueAtTime(baseFreq, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(baseFreq * 2, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

function createConfetti() {
    const particles = [];
    const particleCount = 50 + Math.random() * 100;
    
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() - 0.5) * 20 - 5,
            color: chaosColors[Math.floor(Math.random() * chaosColors.length)],
            size: 5 + Math.random() * 10,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 20
        });
    }
    
    let animationId;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.5;
            p.rotation += p.rotationSpeed;
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            ctx.restore();
            
            if (p.y > canvas.height + 50) {
                particles.splice(index, 1);
            }
        });
        
        if (particles.length > 0) {
            animationId = requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    animate();
}

function triggerChaosEffect() {
    const effects = ['shake', 'spin', 'flash', 'invert'];
    const randomEffect = effects[Math.floor(Math.random() * effects.length)];
    
    document.body.classList.add(randomEffect);
    setTimeout(() => {
        document.body.classList.remove(randomEffect);
    }, 500);
}

function changeBackground() {
    const hue = Math.random() * 360;
    document.body.style.filter = `hue-rotate(${hue}deg)`;
    setTimeout(() => {
        document.body.style.filter = '';
    }, 1000);
}

function unleashChaos() {
    count++;
    chaosCounter.textContent = count;
    
    const message = chaosMessages[Math.floor(Math.random() * chaosMessages.length)];
    chaosOutput.innerHTML = `<div class="chaos-message">${message}</div>`;
    
    const actions = [
        () => createConfetti(),
        () => playChaosSound(),
        () => triggerChaosEffect(),
        () => changeBackground(),
        () => {
            chaosBtn.style.transform = `scale(${0.8 + Math.random() * 0.6}) rotate(${Math.random() * 20 - 10}deg)`;
            setTimeout(() => {
                chaosBtn.style.transform = '';
            }, 300);
        },
        () => {
            document.title = chaosMessages[Math.floor(Math.random() * chaosMessages.length)];
            setTimeout(() => {
                document.title = '🔥 CHAOS BUTTON 🔥';
            }, 2000);
        }
    ];
    
    const numActions = 1 + Math.floor(Math.random() * 3);
    const shuffled = actions.sort(() => 0.5 - Math.random());
    for (let i = 0; i < numActions; i++) {
        setTimeout(() => shuffled[i](), i * 100);
    }
    
    if (count % 10 === 0) {
        chaosOutput.innerHTML += `<div class="chaos-message" style="color: #ffff00; font-size: 2rem;">🎊 CHAOS MILESTONE: ${count}! 🎊</div>`;
        for (let i = 0; i < 3; i++) {
            setTimeout(() => createConfetti(), i * 200);
        }
    }
    
    if (count === 42) {
        chaosOutput.innerHTML += `<div class="chaos-message" style="color: #00ff00;">🌌 The answer to everything! 🌌</div>`;
    }
    
    if (count === 69) {
        chaosOutput.innerHTML += `<div class="chaos-message" style="color: #ff00ff;">😏 Nice. 😏</div>`;
    }
    
    if (count === 100) {
        chaosOutput.innerHTML += `<div class="chaos-message" style="color: #ff0000; font-size: 2.5rem;">💯 MAXIMUM CHAOS ACHIEVED! 💯</div>`;
        for (let i = 0; i < 10; i++) {
            setTimeout(() => createConfetti(), i * 100);
        }
    }
}

chaosBtn.addEventListener('click', unleashChaos);

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        unleashChaos();
    }
});

setInterval(() => {
    if (Math.random() < 0.1) {
        chaosBtn.style.boxShadow = `
            0 0 ${20 + Math.random() * 40}px rgba(255,0,110,${0.5 + Math.random() * 0.5}),
            0 0 ${40 + Math.random() * 80}px rgba(131,56,236,${0.5 + Math.random() * 0.5})
        `;
        setTimeout(() => {
            chaosBtn.style.boxShadow = '';
        }, 500);
    }
}, 1000);

console.log('%c🔥 CHAOS BUTTON ACTIVATED 🔥', 'color: #ff006e; font-size: 24px; font-weight: bold;');
console.log('%cClick the button... if you dare!', 'color: #8338ec; font-size: 16px;');
