// ============================================
// 💝 CUSTOMIZE YOUR VALENTINE'S WEBSITE HERE 💝
// ============================================

const CONFIG = {
    // Your Valentine's name that will appear in the title
    // Example: "Jade", "Sarah", "Mike"
    // Your Valentine's name that will appear in the title
    // Example: "Jade", "Sarah", "Mike"
    valentineName: "Saroca",

    // Nicknames to cycle through
    nicknames: ["Sara", "Cupcake", "Namorada", "Saroca", "Sarosca"],

    // The title that appears in the browser tab
    // You can use emojis! 💝 💖 💗 💓 💞 💕
    pageTitle: "oi namorada",

    // Floating emojis that appear in the background
    // Find more emojis at: https://emojipedia.org
    floatingEmojis: {
        hearts: ['❤️', '💖', '💝', '💗', '💓'],  // Heart emojis
        bears: ['🍒', '🍒', '🍒']                // Cherry emojis
    },

    // Reaction Images (Dean Norris)
    deanImages: {
        happy: "img/Dean Norris Happy.jpg",
        sad: "img/Dean Norris Sad.jpg"
    },

    // Questions and answers
    // Customize each question and its possible responses
    questions: {
        first: {
            text: "Você gosta de mim?",                                 // First interaction
            yesBtn: "Sim",                                             // Text for "Yes" button
            noBtn: "Não",                                              // Text for "No" button
            secretAnswer: "Não gosto, eu te amo!"                   // Secret hover message
        },
        second: {
            text: "O quanto você me ama?",                             // For the love meter
            startText: "Desse tanto!",                                 // Text before the percentage
            nextBtn: "Próximo ❤️",                                     // Text for the next button
            image: "song/macaco.gif"                                   // GIF for Q2
        },
        third: {
            text: "Aceita fazer cabaninha comigo dia 07/02/2026? ⛺",                   // The big question!
            yesBtn: "Sim!",                                            // Text for "Yes" button
            noBtn: "Não",                                               // Text for "No" button
            image: "img/cat.gif"                                       // Image to show
        }
    },

    // Love meter messages
    // They show up depending on how far they slide the meter
    loveMessages: {
        extreme: "UAAAAU Você me ama tudo isso?? 🥰🚀💝",  // Shows when they go past 5000%
        high: "BASTANTAO, BEM DO MUITO 🚀💝",              // Shows when they go past 1000%
        normal: "ama um pitiquinho :("                     // Shows when they go past 100%
    },

    // Messages that appear after they say "Yes!"
    celebration: {
        title: "Confirmado, te amo!",
        message: "Dia 07/02 às 19h30, na minha casa📍 \n (não esquece nada)",
        emojis: "😏🎷🎶",
        image: "img/rizz.gif",
        sound: "song/careless_whispers.mp3",
        buttonText: "Playlist🔞"
    },

    // Days Counter
    daysCounter: {
        startDate: "2024-01-27",
        message: "{days} dias de nós dois sendo um casal brega"
    },

    // Color scheme for the website
    // Use https://colorhunt.co or https://coolors.co to find beautiful color combinations
    colors: {
        backgroundStart: "#ffafbd",      // Gradient start (try pastel colors for a soft look)
        backgroundEnd: "#ffc3a0",        // Gradient end (should complement backgroundStart)
        buttonBackground: "#ff6b6b",     // Button color (should stand out against the background)
        buttonHover: "#ff8787",          // Button hover color (slightly lighter than buttonBackground)
        textColor: "#ff4757"             // Text color (make sure it's readable!)
    },

    // Animation settings
    // Adjust these if you want faster/slower animations
    animations: {
        floatDuration: "15s",           // How long it takes hearts to float up (10-20s recommended)
        floatDistance: "50px",          // How far hearts move sideways (30-70px recommended)
        bounceSpeed: "0.5s",            // Speed of bouncing animations (0.3-0.7s recommended)
        heartExplosionSize: 1.5         // Size of heart explosion effect (1.2-2.0 recommended)
    },

    // Background Music (Optional)
    // Add your own music URL after getting proper licenses
    music: {
        enabled: true,                     // Music feature is enabled
        autoplay: true,                    // Try to autoplay (note: some browsers may block this)
        musicUrl: "https://res.cloudinary.com/dncywqfpb/video/upload/v1738399057/music_qrhjvy.mp3", // Music streaming URL
        startText: "🎵 Play Music",        // Button text to start music
        stopText: "🔇 Stop Music",         // Button text to stop music
        volume: 0.5                        // Volume level (0.0 to 1.0)
    }
};

// Don't modify anything below this line unless you know what you're doing
window.VALENTINE_CONFIG = CONFIG; 