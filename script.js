/* =========================
   GOLDEN PARTICLES
========================= */

function createParticles() {

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "vw";

        particle.style.animationDuration =
            (Math.random() * 5 + 4) + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        document.body.appendChild(particle);
    }
}

createParticles();


/* =========================
   GIFT SURPRISE
========================= */

function openGift() {

    const gift = document.getElementById("gift");
    const message = document.getElementById("giftMessage");
    const hint = document.getElementById("giftHint");

    if (gift && message) {

        // Stop the bouncing animation
        gift.classList.add("opened");

        // Change gift into celebration emoji
        gift.innerHTML = "🎉";

        // Hide the instruction
        if (hint) {
            hint.style.display = "none";
        }

        // Reveal birthday message
        setTimeout(() => {
            message.style.display = "block";
        }, 400);

        // Celebration
        startConfetti();
    }
}


/* =========================
   BLOW OUT CANDLE
========================= */

function blowCandle() {

    const candle = document.getElementById("candle");

    const message = document.getElementById("cakeMessage");

    if (candle && message) {

        candle.innerHTML = "🎂";

        message.innerHTML =
            "Your wish is on its way to the universe! ✨";

        candle.style.pointerEvents = "none";

        startConfetti();
    }
}


/* =========================
   CONFETTI
========================= */

function startConfetti() {

    const symbols = ["✨", "🎉", "⭐", "💛"];

    for (let i = 0; i < 40; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-30px";

        confetti.style.fontSize =
            Math.random() * 20 + 15 + "px";

        confetti.style.zIndex = "9999";

        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = Math.random() * 3000 + 2000;

        confetti.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        `translateY(110vh) rotate(${Math.random() * 720}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in"
            }
        );

        setTimeout(() => {
            confetti.remove();
        }, duration);
    }
}


/* =========================
   GALLERY IMAGE VIEW
========================= */

function viewImage(image) {

    const imageWindow = window.open("", "_blank");

    if (imageWindow) {
        imageWindow.document.write(`
            <html>
            <head>
                <title>Birthday Memories</title>
                <style>
                    body {
                        margin: 0;
                        background: #080808;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                    }

                    img {
                        max-width: 95%;
                        max-height: 95%;
                        border: 2px solid #d4af37;
                        border-radius: 10px;
                    }
                </style>
            </head>
            <body>
                <img src="${image.src}">
            </body>
            </html>
        `);
    }
}