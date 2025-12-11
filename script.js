// Binary Code Animation
function initBinaryCode() {
    const binaryContainer = document.getElementById('binary-code');
    const binaryChars = '010101';
    const rows = Math.ceil(window.innerHeight / 20);
    const cols = Math.ceil(window.innerWidth / 80);

    for (let i = 0; i < rows; i++) {
        const row = document.createElement('div');
        row.style.position = 'absolute';
        row.style.top = `${i * 20}px`;
        row.style.left = `${Math.random() * 100}%`;
        row.style.opacity = Math.random() * 0.3 + 0.1;
        row.style.animation = `float ${5 + Math.random() * 5}s ease-in-out infinite`;
        row.style.animationDelay = `${Math.random() * 2}s`;
        
        let binaryText = '';
        for (let j = 0; j < cols; j++) {
            binaryText += binaryChars[Math.floor(Math.random() * binaryChars.length)] + ' ';
        }
        row.textContent = binaryText;
        binaryContainer.appendChild(row);
    }
}

// Add float animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0) translateX(0); }
        50% { transform: translateY(-10px) translateX(10px); }
    }
`;
document.head.appendChild(style);

// Neuron Network Animation
function initNeurons() {
    const canvas = document.getElementById('neuron-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const neurons = [];
    const numNeurons = 30;
    const connectionDistance = 200;
    
    // Create neurons
    for (let i = 0; i < numNeurons; i++) {
        neurons.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 3 + 2
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw neurons
        neurons.forEach(neuron => {
            neuron.x += neuron.vx;
            neuron.y += neuron.vy;
            
            // Bounce off edges
            if (neuron.x < 0 || neuron.x > canvas.width) neuron.vx *= -1;
            if (neuron.y < 0 || neuron.y > canvas.height) neuron.vy *= -1;
            
            // Draw neuron
            ctx.beginPath();
            ctx.arc(neuron.x, neuron.y, neuron.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.fill();
        });
        
        // Draw connections
        neurons.forEach((neuron1, i) => {
            neurons.slice(i + 1).forEach(neuron2 => {
                const dx = neuron2.x - neuron1.x;
                const dy = neuron2.y - neuron1.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < connectionDistance) {
                    ctx.beginPath();
                    ctx.moveTo(neuron1.x, neuron1.y);
                    ctx.lineTo(neuron2.x, neuron2.y);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 * (1 - distance / connectionDistance)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Create rock hitting sound
function playRockSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// Countdown Timer
function startCountdown() {
    const buttonContainer = document.querySelector('.button-container');
    const titleContainer = document.querySelector('.title-container');
    const countdownContainer = document.getElementById('countdown-container');
    const countdownNumber = document.getElementById('countdown-number');
    
    // Hide button and title, show countdown
    buttonContainer.classList.add('hidden');
    titleContainer.classList.add('hidden');
    countdownContainer.classList.remove('hidden');
    
    let count = 10;
    countdownNumber.textContent = count;
    playRockSound(); // Play sound for initial 10
    
    const countdownInterval = setInterval(() => {
        count--;
        countdownNumber.textContent = count;
        playRockSound(); // Play sound for each countdown
        
        // Reset animation
        countdownNumber.style.animation = 'none';
        setTimeout(() => {
            countdownNumber.style.animation = 'numberPulse 0.5s ease-in-out';
        }, 10);
        
        if (count <= 0) {
            clearInterval(countdownInterval);
            setTimeout(() => {
                showCelebration();
            }, 500);
        }
    }, 1000);
}

// Confetti Animation
function createConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const colors = ['#d4af37', '#f4d03f', '#667eea', '#764ba2', '#11998e', '#38ef7d', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
    const numPieces = 150;
    
    // Create confetti pieces
    for (let i = 0; i < numPieces; i++) {
        const isTriangle = Math.random() > 0.5;
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * 100,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 3 + 2,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 10 + 5,
            isTriangle: isTriangle
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiPieces.forEach(piece => {
            piece.x += piece.vx;
            piece.y += piece.vy;
            piece.rotation += piece.rotationSpeed;
            
            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.rotation);
            ctx.fillStyle = piece.color;
            
            if (piece.isTriangle) {
                // Draw triangle
                ctx.beginPath();
                ctx.moveTo(0, -piece.size);
                ctx.lineTo(-piece.size * 0.866, piece.size * 0.5);
                ctx.lineTo(piece.size * 0.866, piece.size * 0.5);
                ctx.closePath();
                ctx.fill();
            } else {
                // Draw rectangle
                ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
            }
            
            ctx.restore();
            
            // Reset if off screen
            if (piece.y > canvas.height + 20) {
                piece.y = -20;
                piece.x = Math.random() * canvas.width;
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Generate QR Code
function generateQRCode() {
    const canvas = document.getElementById('qr-code-canvas');
    const url = 'https://maadeni.maaden.gov.mr';
    
    // Use a simple QR code library approach or API
    // For now, we'll use a QR code API service
    const qrSize = 300;
    canvas.width = qrSize;
    canvas.height = qrSize;
    
    // Use QR Server API to generate QR code
    const qrImage = new Image();
    qrImage.crossOrigin = 'anonymous';
    qrImage.onload = function() {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(qrImage, 0, 0, qrSize, qrSize);
    };
    qrImage.onerror = function() {
        // Fallback: Draw a simple QR-like pattern
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, qrSize, qrSize);
        
        // Draw QR code pattern manually (simplified)
        const moduleSize = 20;
        const pattern = [
            [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1],
            [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
            [1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1],
            [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
            [0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
            [1,0,1,0,1,1,1,1,0,1,1,1,1,0,1,0,1],
            [0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
            [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
            [1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1],
            [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
            [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1]
        ];
        
        ctx.fillStyle = '#ffffff';
        for (let y = 0; y < pattern.length; y++) {
            for (let x = 0; x < pattern[y].length; x++) {
                if (pattern[y][x] === 1) {
                    ctx.fillRect(x * moduleSize, y * moduleSize, moduleSize, moduleSize);
                }
            }
        }
    };
    
    // Try to load QR code from API
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(url)}`;
}

// Show Celebration Section
function showCelebration() {
    const heroSection = document.getElementById('hero-section');
    const celebrationSection = document.getElementById('celebration-section');
    
    heroSection.classList.add('hidden');
    celebrationSection.classList.remove('hidden');
    
    // Start confetti
    createConfetti();
    
    // Generate QR code
    setTimeout(() => {
        generateQRCode();
    }, 100);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initBinaryCode();
    initNeurons();
    
    const launchBtn = document.getElementById('launch-btn');
    launchBtn.addEventListener('click', startCountdown);
});

