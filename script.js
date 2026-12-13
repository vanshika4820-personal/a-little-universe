// =========================================
// SCROLL REVEAL ANIMATIONS
// =========================================

function activateRevealAnimations() {
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.01
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }
}


// =========================================
// OPENING BUTTON
// =========================================

const beginButton = document.querySelector(".begin-button");

if (beginButton) {
    beginButton.addEventListener("click", function () {
        const destination = document.querySelector("#begin");

        if (destination) {
            destination.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}


// =========================================
// 20 THINGS I LOVE ABOUT YOU
// =========================================

const reasons = [
    {
        title: "My favourite little universe",
        text: "Not because we're doing anything extraordinary. Just you and me, being us. Lots of affection, endless kisses, cuddles, and absolutely no need to be anywhere else. I could spend forever in our own little world."
    },
    {
        title: "My favourite place is right beside you",
        text: "The way you hold me close, even when we're just walking somewhere. Your hand finding mine, your arm resting on my shoulder, pulling me a little closer without even thinking about it. And that smile? That laugh? You have no idea how easily you melt me."
    },
    {
        title: "Everything. Literally everything.",
        text: "Your voice, your smile, your laugh, the way you talk, your confidence, your music, the way you carry yourself. I genuinely don't think I could pick just one thing. It's all of it. It's you."
    },
    {
        title: "My very own safe place",
        text: "Your protectiveness, the way I know I can count on you, and the comfort of knowing that if I ever needed you, you'd come running. There's something so special about knowing I don't have to face everything alone."
    },
    {
        title: "That ridiculously coy smile",
        text: "That little smile of yours. The one that makes you look so innocent, even when I know there's a whole shaitaan hiding behind it. I can try to be serious all I want, but one look at that face and I've already lost."
    },
    {
        title: "Just the person you are",
        text: "I'm proud of all of you. Your talent, your music, your determination, your little achievements, the things you work hard for, and even the parts of yourself you don't always see. I don't need you to accomplish something extraordinary to be proud of you."
    },
    {
        title: "Even just walking with you",
        text: "I don't need fancy dates or elaborate plans. Even something as simple as walking beside you makes me happy. Holding your hand, matching your pace, stealing glances at you. Somehow, even the most ordinary walk becomes one of my favourite things when it's with you."
    },
    {
        title: "If only you could see yourself through my eyes",
        text: "I wish you could see the person I see when I look at you. Not just your smile, your talent, or all the things you do, but you. I wish you could understand just how wonderful you are and how deeply you are loved."
    },
    {
        title: "Your laugh, especially the eyes",
        text: "I love watching you laugh. Especially when you laugh so genuinely that your eyes crinkle up. I wish I could pause those moments and keep them forever. Your happiness is genuinely one of my favourite things to look at."
    },
    {
        title: "The little ways you love me",
        text: "Your gentle touches, the way you hold me, and all those silly little names you call me. When you call me bb, bbu or bewbew, I don't think you realise how happy it makes me. It's the smallest things, but somehow they make me feel so loved."
    },
    {
        title: "Just you. Always you.",
        text: "If there's one thing I never want to lose, it's you. Not a particular moment, not a particular version of us, not even a particular phase of life. I want to keep discovering new versions of you, growing alongside you, and finding my way back to you in all the little moments."
    },
    {
        title: "I keep falling for the same boy",
        text: "It's you. Just you. Somehow, even after knowing you, loving you, and seeing so many different sides of you, I still find myself falling for you all over again. I don't need a new reason every day. You existing is quite enough."
    },
    {
        title: "A little life of our own",
        text: "I want the ordinary days with you. Waking up in the same home, annoying each other over the smallest things, sharing meals, coming home to each other, and eventually, maybe having a little family of our own. I want the everyday, too."
    },
    {
        title: "My favourite kind of morning",
        text: "Waking up beside you, still half asleep, tangled up in each other's arms. No alarms, no rushing, no reason to get out of bed just yet. Just you pulling me closer, me refusing to let go, and a few sleepy kisses before the day even begins."
    },
    {
        title: "The gentleness that is so you",
        text: "The way you are with me. So gentle, so soft, so effortlessly you. I love the little touches, the way you hold me, and how even the smallest gestures from you can make me feel cherished. I hope you never lose that softness."
    },
    {
        title: "A lifetime wouldn't be enough",
        text: "I don't think I could ever get tired of you. Not your presence, not your voice, not your laugh, not your hugs, not even the little things you do without realising. Give me a lifetime of you, and I'll still want a little more."
    },
    {
        title: "You mean more than words can say",
        text: "I hope you never forget how much you mean to me. You're my person, my favourite human, my bbu. You're such a huge part of my world, and I hope even on your hardest days, you never question how loved you are."
    },
    {
        title: "All the little contradictions that make you YOU",
        text: "I love how calculated you can be, how you think things through, how you have your own way of looking at the world. And then there's your lenient side, the softness, the gentleness, the way you can be so understanding. I love all these different sides of you."
    },
    {
        title: "The way your eyes light up",
        text: "I love seeing you do the things you love. The excitement in your voice, the enthusiasm, the way you get so absorbed in something that you forget everything else around you. Whether it's music or something else you're passionate about, I love watching you be so unapologetically excited about it. I hope you never lose that spark, bbu. I hope you always have something that makes you feel this alive."
    },
    {
        title: "The eyes I fell for first",
        text: "Your eyes. Always your eyes. They're the first thing I fell for, and somehow, even now, I don't think I've ever quite gotten over them. I love looking into them, catching little expressions in them, and watching them crinkle when you laugh. I could look at you for the longest time and still find myself falling for those same eyes all over again. Little did you know, they had me long before you did. ♡"
    }
];


// =========================================
// CREATE THE 20 REASONS SECTION
// =========================================

function createReasonsSection() {

    if (document.querySelector("#eighteen-reasons")) {
        return;
    }

    const section = document.createElement("section");

    section.id = "eighteen-reasons";
    section.className = "eighteen-reasons-section";

    section.innerHTML = `
        <div class="reasons-heading">
            <p class="reasons-kicker">A SPECIAL BIRTHDAY EDITION</p>

            <h2>
                20 THINGS
                <span>I LOVE ABOUT YOU</span>
            </h2>

            <p class="reasons-description">
                Twenty little cards. Twenty little reasons.
                And somehow, still not nearly enough.
            </p>

            <div class="reasons-instruction">
                ✦ TAP EACH CARD TO OPEN IT ✦
            </div>
        </div>

        <div class="reasons-grid">
            ${reasons.map((reason, index) => `
                <button
                    class="reason-card"
                    type="button"
                    aria-expanded="false"
                    aria-label="Open reason ${index + 1}"
                >
                    <span class="reason-card-front">
                        <span class="reason-number">
                            ${String(index + 1).padStart(2, "0")}
                        </span>

                        <span class="reason-front-title">
                            A LITTLE REASON
                        </span>

                        <span class="reason-heart">♡</span>

                        <span class="reason-tap">
                            TAP TO REVEAL
                        </span>
                    </span>

                    <span class="reason-card-back">
                        <span class="reason-back-number">
                            REASON ${String(index + 1).padStart(2, "0")}
                        </span>

                        <span class="reason-title">
                            ${reason.title}
                        </span>

                        <span class="reason-text">
                            ${reason.text}
                        </span>

                        <span class="reason-back-heart">♥</span>
                    </span>
                </button>
            `).join("")}

            <!-- LITTLE DECORATIVE 21ST SPOT -->
            <div class="reason-doodle">
                <span class="doodle-sparkle">✦</span>
                <span class="doodle-heart">♡</span>
                <span class="doodle-squiggle">〰</span>
                <span class="doodle-caption">ALWAYS, IN EVERY<br>UNIVERSE. ♡</span>
                <span class="doodle-sparkle second">✧</span>
            </div>
        </div>

        <div class="reasons-footer">
            <p>AND I COULD WRITE A MILLION MORE.</p>
            <span>♡ YOURS, ALWAYS ♡</span>
        </div>
    `;

    const cliffhanger = document.querySelector(".story-cliffhanger");

    if (cliffhanger) {
        cliffhanger.before(section);
    } else {
        document.body.appendChild(section);
    }

    const cards = section.querySelectorAll(".reason-card");

    cards.forEach((card) => {
        card.addEventListener("click", () => {
            const isOpen = card.classList.toggle("opened");
            card.setAttribute("aria-expanded", isOpen);
        });
    });
}
// =========================================
// STYLING FOR THE 20 REASONS SECTION
// =========================================

function addReasonsStyles() {

    const style = document.createElement("style");

    style.textContent = `

        .eighteen-reasons-section {
            position: relative;
            padding: 110px 7%;
            overflow: hidden;
            color: #25201d;
            background:
                radial-gradient(circle at 10% 15%, rgba(229,43,60,0.08), transparent 30%),
                radial-gradient(circle at 90% 85%, rgba(23,74,156,0.08), transparent 30%),
                #f6ebd5;
        }

        .reasons-heading {
            max-width: 850px;
            margin: 0 auto 65px;
            text-align: center;
        }

        .reasons-kicker {
            color: #a71929;
            font-family: 'DM Sans', sans-serif;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 4px;
        }

        .reasons-heading h2 {
            margin: 22px 0;
            font-family: 'Bangers', cursive;
            font-size: clamp(55px, 9vw, 105px);
            line-height: 0.9;
            color: #171717;
            text-shadow: 4px 4px 0 #ffd34e;
        }

        .reasons-heading h2 span {
            display: block;
            color: #e52b3c;
        }

        .reasons-description {
            max-width: 550px;
            margin: 25px auto;
            font-family: 'Playfair Display', serif;
            font-size: 18px;
            line-height: 1.8;
        }

        .reasons-instruction {
            margin-top: 35px;
            color: #174a9c;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 3px;
        }

        .reasons-grid {
            max-width: 1150px;
            margin: auto;
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 25px;
        }

        .reason-card {
            position: relative;
            min-height: 290px;
            padding: 0;
            border: 3px solid #171717;
            background: transparent;
            box-shadow: 7px 7px 0 #171717;
            cursor: pointer;
            text-align: center;
            font-family: 'DM Sans', sans-serif;
            perspective: 1000px;
            transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .reason-card:hover {
            transform: translate(-3px, -3px) rotate(-1deg);
            box-shadow: 10px 10px 0 #171717;
        }

        .reason-card-front,
        .reason-card-back {
            position: absolute;
            inset: 0;
            padding: 25px 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: opacity 0.35s ease, transform 0.35s ease;
        }

        .reason-card-front {
            opacity: 1;
            background:
                radial-gradient(circle, rgba(255,255,255,0.25) 1px, transparent 1px),
                #174a9c;
            background-size: 9px 9px;
            color: white;
        }

        .reason-card:nth-child(3n + 2) .reason-card-front {
            background-color: #e52b3c;
        }

        .reason-card:nth-child(3n) .reason-card-front {
            background-color: #ffd34e;
            color: #171717;
        }

        .reason-number {
            font-family: 'Bangers', cursive;
            font-size: 65px;
            line-height: 1;
            text-shadow: 3px 3px 0 rgba(0,0,0,0.3);
        }

        .reason-front-title {
            margin-top: 15px;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 3px;
        }

        .reason-heart {
            margin-top: 18px;
            font-size: 35px;
        }

        .reason-tap {
            position: absolute;
            bottom: 18px;
            font-size: 9px;
            font-weight: 800;
            letter-spacing: 2px;
        }

        .reason-card-back {
            opacity: 0;
            transform: scale(0.92);
            background: #fff8e9;
            color: #25201d;
            pointer-events: none;
        }

        .reason-back-number {
            color: #a71929;
            font-size: 9px;
            font-weight: 800;
            letter-spacing: 3px;
        }

        .reason-title {
            margin: 15px 0;
            font-family: 'Bangers', cursive;
            font-size: 27px;
            line-height: 1.05;
            color: #174a9c;
        }

        .reason-text {
            font-family: 'Playfair Display', serif;
            font-size: 13px;
            line-height: 1.65;
        }

        .reason-back-heart {
            margin-top: 12px;
            color: #e52b3c;
            font-size: 19px;
        }

        .reason-card.opened .reason-card-front {
            opacity: 0;
            transform: scale(0.92);
            pointer-events: none;
        }

        .reason-card.opened .reason-card-back {
            opacity: 1;
            transform: scale(1);
        }

        .reasons-footer {
            margin-top: 80px;
            text-align: center;
        }

        .reasons-footer p {
            font-family: 'Bangers', cursive;
            font-size: clamp(30px, 5vw, 48px);
            color: #a71929;
            letter-spacing: 2px;
        }

        .reasons-footer span {
            display: block;
            margin-top: 15px;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 4px;
            color: #174a9c;
        }

        @media (max-width: 850px) {
            .reasons-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 18px;
            }

            .reason-card {
                min-height: 300px;
            }
        }

        @media (max-width: 520px) {
            .eighteen-reasons-section {
                padding: 80px 18px;
            }

            .reasons-grid {
                grid-template-columns: 1fr;
                max-width: 370px;
            }

            .reason-card {
                min-height: 270px;
            }

            .reason-text {
                font-size: 14px;
            }
        }

    `;

    document.head.appendChild(style);
}


// =========================================
// START EVERYTHING
// =========================================

addReasonsStyles();
createReasonsSection();
activateRevealAnimations();
/* =================================
   BIRTHDAY CAKE INTERACTIONS
================================= */

const candlesContainer = document.getElementById("candles");
const lightCandlesButton = document.getElementById("light-candles");
const makeWishButton = document.getElementById("make-wish");
const cakeMessage = document.getElementById("cake-message");
const secretCakeMessage = document.getElementById("secret-cake-message");

// Create 20 candles
if (candlesContainer) {
    for (let i = 0; i < 20; i++) {
        const candle = document.createElement("div");
        candle.classList.add("candle");

        const flame = document.createElement("div");
        flame.classList.add("flame");

        candle.appendChild(flame);
        candlesContainer.appendChild(candle);
    }
}

// Light all candles
if (lightCandlesButton) {
    lightCandlesButton.addEventListener("click", () => {

        const candles = document.querySelectorAll(".candle");

        candles.forEach((candle, index) => {
            setTimeout(() => {
                candle.classList.add("lit");
            }, index * 80);
        });

        cakeMessage.textContent =
            "Make a wish, baby. You deserve every beautiful thing coming your way. ♡";

        lightCandlesButton.hidden = true;
        makeWishButton.hidden = false;
    });
}

// Make a wish and blow out the candles
if (makeWishButton) {
    makeWishButton.addEventListener("click", () => {

        const candles = document.querySelectorAll(".candle");

        candles.forEach((candle, index) => {
            setTimeout(() => {
                candle.classList.remove("lit");
            }, index * 60);
        });

        makeWishButton.hidden = true;

        setTimeout(() => {
            cakeMessage.hidden = true;
            secretCakeMessage.hidden = false;
            localStorage.setItem("cakeWishMade", "true");
            window.dispatchEvent(new Event("cakeWishMade"));
        }, 1500);
    });
}
