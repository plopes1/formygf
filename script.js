// Initialize configuration
const config = window.VALENTINE_CONFIG;

// Function to cycle text removed per user request

// Validate configuration
function validateConfig() {
    const warnings = [];

    // Check required fields
    if (!config.valentineName) {
        warnings.push("Valentine's name is not set! Using default.");
        config.valentineName = "meu bem";
    }

    // Validate colors
    const isValidHex = (hex) => /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
    Object.entries(config.colors).forEach(([key, value]) => {
        if (!isValidHex(value)) {
            warnings.push(`Invalid color for ${key}! Using default.`);
            config.colors[key] = getDefaultColor(key);
        }
    });

    // Validate animation values
    if (parseFloat(config.animations.floatDuration) < 5) {
        warnings.push("Float duration too short! Setting to 5s minimum.");
        config.animations.floatDuration = "5s";
    }

    if (config.animations.heartExplosionSize < 1 || config.animations.heartExplosionSize > 3) {
        warnings.push("Heart explosion size should be between 1 and 3! Using default.");
        config.animations.heartExplosionSize = 1.5;
    }

    // Log warnings if any
    if (warnings.length > 0) {
        console.warn("⚠️ Configuration Warnings:");
        warnings.forEach(warning => console.warn("- " + warning));
    }
}

// Default color values
function getDefaultColor(key) {
    const defaults = {
        backgroundStart: "#ffafbd",
        backgroundEnd: "#ffc3a0",
        buttonBackground: "#ff6b6b",
        buttonHover: "#ff8787",
        textColor: "#ff4757"
    };
    return defaults[key];
}

// Set page title
document.title = config.pageTitle;

// Initialize the page content when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    // Validate configuration first
    validateConfig();

    // Set texts from config
    const titleContainer = document.getElementById('valentineTitle');
    titleContainer.innerHTML = `<span class="name-span">${config.valentineName}</span>, meu bem...`; // Static title

    // Start name animation
    startNameAnimation();

    // Initialize Dean Image
    setDeanReaction('happy');

    // Set first question texts
    document.getElementById('question1Text').textContent = config.questions.first.text;
    document.getElementById('yesBtn1').textContent = config.questions.first.yesBtn;
    document.getElementById('noBtn1').textContent = config.questions.first.noBtn;
    document.getElementById('secretAnswerBtn').textContent = config.questions.first.secretAnswer;

    // Set second question texts
    document.getElementById('question2Text').textContent = config.questions.second.text;
    document.getElementById('startText').textContent = config.questions.second.startText;
    document.getElementById('nextBtn').textContent = config.questions.second.nextBtn;

    // Set second question image
    if (config.questions.second.image) {
        const img = document.getElementById('question2Image');
        img.src = config.questions.second.image;
        img.classList.remove('hidden');
    }

    // Set third question texts
    // Set third question texts
    document.getElementById('question3Text').textContent = config.questions.third.text;
    document.getElementById('yesBtn3').textContent = config.questions.third.yesBtn;
    document.getElementById('noBtn3').textContent = config.questions.third.noBtn;

    // Set third question image if exists
    if (config.questions.third.image) {
        const img = document.getElementById('question3Image');
        img.src = config.questions.third.image;
        img.classList.remove('hidden');
    }

    // Create initial floating elements
    createFloatingElements();

    // Create initial floating elements
    createFloatingElements();
});

// Create floating hearts and bears
function createFloatingElements() {
    const container = document.querySelector('.floating-elements');

    // Create hearts
    config.floatingEmojis.hearts.forEach(heart => {
        const div = document.createElement('div');
        div.className = 'heart';
        div.innerHTML = heart;
        setRandomPosition(div);
        container.appendChild(div);
    });

    // Create bears
    config.floatingEmojis.bears.forEach(bear => {
        const div = document.createElement('div');
        div.className = 'bear';
        div.innerHTML = bear;
        setRandomPosition(div);
        container.appendChild(div);
    });
}

// Set random position for floating elements
function setRandomPosition(element) {
    element.style.left = Math.random() * 100 + 'vw';
    element.style.animationDelay = Math.random() * 5 + 's';
    element.style.animationDuration = 10 + Math.random() * 20 + 's';
}

// Function to update Dean reaction
function setDeanReaction(mood) {
    const img = document.getElementById('deanReaction');
    if (config.deanImages && config.deanImages[mood]) {
        img.src = config.deanImages[mood];
    }
}

// Function to show next question
function showNextQuestion(questionNumber) {
    document.querySelectorAll('.question-section').forEach(q => q.classList.add('hidden'));
    document.getElementById(`question${questionNumber}`).classList.remove('hidden');

    // Always reset to happy when progressing
    setDeanReaction('happy');
}

// Function to move the "No" button when clicked
function moveButton(button) {
    const x = Math.random() * (window.innerWidth - button.offsetWidth);
    const y = Math.random() * (window.innerHeight - button.offsetHeight);
    button.style.position = 'fixed';
    button.style.left = x + 'px';
    button.style.top = y + 'px';

    button.style.left = x + 'px';
    button.style.top = y + 'px';

    // Make Dean Sad only for the first question
    if (button.id === 'noBtn1') {
        setDeanReaction('sad');
    }
    // Make Dean Happy if they try to click Yes but it runs away
    if (button.id === 'yesBtn1') {
        setDeanReaction('happy');
    }
}

// Love meter functionality
const loveMeter = document.getElementById('loveMeter');
const loveValue = document.getElementById('loveValue');
const extraLove = document.getElementById('extraLove');

function setInitialPosition() {
    loveMeter.value = 100;
    loveValue.textContent = 100;
    loveMeter.style.width = '100%';
}

loveMeter.addEventListener('input', () => {
    const value = parseInt(loveMeter.value);
    loveValue.textContent = value;

    if (value > 100) {
        extraLove.classList.remove('hidden');
        const overflowPercentage = (value - 100) / 9900;
        const extraWidth = overflowPercentage * window.innerWidth * 0.8;
        loveMeter.style.width = `calc(100% + ${extraWidth}px)`;
        loveMeter.style.transition = 'width 0.3s';

        // Show different messages based on the value
        if (value >= 5000) {
            extraLove.classList.add('super-love');
            extraLove.textContent = config.loveMessages.extreme;
        } else if (value > 1000) {
            extraLove.classList.remove('super-love');
            extraLove.textContent = config.loveMessages.high;
        } else {
            extraLove.classList.remove('super-love');
            extraLove.textContent = config.loveMessages.normal;
        }
    } else {
        extraLove.classList.add('hidden');
        extraLove.classList.remove('super-love');
        loveMeter.style.width = '100%';
    }
});

// Initialize love meter
window.addEventListener('DOMContentLoaded', setInitialPosition);
window.addEventListener('load', setInitialPosition);

// Celebration function
function celebrate() {
    document.querySelectorAll('.question-section').forEach(q => q.classList.add('hidden'));

    // Hide main title
    document.getElementById('valentineTitle').style.display = 'none';

    // Clear existing floating elements
    document.querySelector('.floating-elements').innerHTML = '';

    const celebration = document.getElementById('celebration');
    celebration.classList.remove('hidden');

    // Make Dean Happy
    setDeanReaction('happy');

    // Set celebration messages
    document.getElementById('celebrationTitle').textContent = config.celebration.title;
    document.getElementById('celebrationMessage').textContent = config.celebration.message;
    document.getElementById('celebrationButtonText').textContent = config.celebration.buttonText;

    // Calculate and set days counter
    // Start Real-time Relationship Timer
    if (config.daysCounter && config.daysCounter.startDate) {
        const start = new Date(config.daysCounter.startDate);
        const counterElement = document.getElementById('daysCounter');

        const updateTimer = () => {
            const now = new Date();
            const diff = now - start;

            // Calculate total hours directly
            const totalHours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            // Format hours with thousands separator (e.g. 1.234)
            const formattedHours = totalHours.toLocaleString('pt-BR');

            // Format: x horas y minutos e z segundos
            const timeString = `${formattedHours} horas ${minutes} minutos e ${seconds} segundos`;

            // Custom message for total hours
            const finalMessage = `${timeString} \n de nós dois sendo um casal brega`;
            counterElement.textContent = finalMessage;
        };

        updateTimer();
        setInterval(updateTimer, 1000);
    }

    // Image
    if (config.celebration.image) {
        document.getElementById('celebrationImage').src = config.celebration.image;
    }

    // Play Celebration Music
    if (config.celebration.sound) {
        const celAudio = document.getElementById('celebrationMusic');
        const celSource = document.getElementById('celebrationAudioSource');
        celSource.src = config.celebration.sound;
        celAudio.load();
        celAudio.play().catch(e => console.log("Audio play failed:", e));
    }

    // Create heart explosion effect
    // createHeartExplosion(); // Disabled per user request
}

// Create heart explosion animation
function createHeartExplosion() {
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('div');
        const randomHeart = config.floatingEmojis.hearts[Math.floor(Math.random() * config.floatingEmojis.hearts.length)];
        heart.innerHTML = randomHeart;
        heart.className = 'heart';
        document.querySelector('.floating-elements').appendChild(heart);
        setRandomPosition(heart);
    }
}

// Music Player Setup
function setupMusicPlayer() {
    const musicControls = document.getElementById('musicControls');
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const musicSource = document.getElementById('musicSource');

    // Only show controls if music is enabled in config
    if (!config.music.enabled) {
        musicControls.style.display = 'none';
        return;
    }

    // Set music source and volume
    musicSource.src = config.music.musicUrl;
    bgMusic.volume = config.music.volume || 0.5;
    bgMusic.load();

    // Try autoplay if enabled
    if (config.music.autoplay) {
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Autoplay prevented by browser");
                musicToggle.textContent = config.music.startText;
            });
        }
    }

    // Toggle music on button click
    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicToggle.textContent = config.music.stopText;
        } else {
            bgMusic.pause();
            musicToggle.textContent = config.music.startText;
        }
    });
}

// Function to animate name changes
// Function to animate name changes
function startNameAnimation() {
    const titleContainer = document.getElementById('valentineTitle');

    // Ensure we have nicknames
    if (!config.nicknames || config.nicknames.length === 0) return;

    // Create a span for the name if it doesn't exist (safety check)
    if (!titleContainer.querySelector('.name-span')) {
        titleContainer.innerHTML = `<span class="name-span">${config.valentineName}</span>, meu bem...`;
    }

    const nameSpan = titleContainer.querySelector('.name-span');
    let index = 0;

    // Create interval for name changing
    setInterval(() => {
        index = (index + 1) % config.nicknames.length;
        const currentName = config.nicknames[index];

        // Check if element exists
        if (!nameSpan) return;

        // Fade out
        nameSpan.style.opacity = 0;
        nameSpan.style.transition = 'opacity 0.5s';

        setTimeout(() => {
            // Change text and fade in
            nameSpan.textContent = currentName;
            nameSpan.style.opacity = 1;
        }, 500); // Wait for transition

    }, 3000); // Change every 3 seconds
} 