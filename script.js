/* ==========================================================================
   ASTHA & DIVYANSH - MASTER JS ENGINE
   ========================================================================== */

// 1. CONFIGURATION OBJECT
const CONFIG = {
  passcode: "1819",
  boyfriendName: "Divyansh",
  girlfriendName: "Astha",
  relationshipStart: "2025-02-09",
  music: "assets/music/Dhun Saiyaara 128 Kbps.mp3"
};

// 2. GALLERY IMAGES ARRAY
const gallery = [
  "assets/images/hum1.jpeg",
  "assets/images/hum2.jpeg",
  "assets/images/hum3.jpeg",
  "assets/images/hum4.jpeg",
  "assets/images/hum5.jpeg"
];

// 3. REASONS I LOVE YOU (30 REASONS)
const REASONS = [
  "Your radiant, infectious smile that lights up my darkest days.",
  "The gentle warmth in your eyes whenever you look at me.",
  "Your sweet laugh that feels like my favorite melody.",
  "How deeply you care for the people you love.",
  "Your adorable cute expressions when you're thinking.",
  "Your soft, comforting hugs that feel like coming home.",
  "The peace I feel whenever I hold your hand.",
  "Your late-night talks that I wish would never end.",
  "Your innocence and pure, genuine heart.",
  "How you support my dreams with all your heart.",
  "Your cute little anger that I secretly find so adorable.",
  "The way you say my name with so much affection.",
  "How you make even the most ordinary day feel like a magical date.",
  "Your patience and understanding when I need it most.",
  "Your playful, teasing sense of humor.",
  "The way you love food and get excited over good treats.",
  "Your thoughtful small gestures that mean the world to me.",
  "How safe and comfortable I feel being 100% myself around you.",
  "Your kind spirit and empathy toward everyone.",
  "How you remember tiny details about us.",
  "Your adorable sleepiness when we talk late.",
  "The way your presence instantly calms my mind.",
  "How beautiful you look even in plain simple clothes.",
  "Your determination and strength.",
  "The silly face expressions you make just to make me smile.",
  "How you make every song sound like it was written for us.",
  "Your warm, reassuring voice.",
  "How my hand fits so perfectly in yours.",
  "Your unconditional love that gives me strength every day.",
  "Simply because you are Astha — my heart, my peace, and my forever love."
];

// 4. MEMORY JAR NOTES
const MEMORY_NOTES = [
  "Feb 9, 2025: The exact day my heart knew you were my person ❤️",
  "That unforgettable smile you gave me that made time freeze...",
  "Our late night calls talking about everything and nothing until 3 AM 🌙",
  "Holding your hand for the very first time — my heart was beating so fast! 💓",
  "The cozy coffee date where we lost track of time ☕",
  "Every time you laughed so hard your eyes crinkled — my absolute favorite sight ✨",
  "Looking at you and realizing I never want a single day without you ❤️"
];

// 5. LOVE LETTERS CONTENT
const LOVE_LETTERS = {
  1: {
    title: "To My Favorite Smile 💖",
    text: `My dearest Astha,\n\nFrom the moment you entered my life on February 9, 2025, everything changed for the better. Your smile isn't just beautiful — it's my daily source of joy, my reminder that the world holds so much sweetness. Whenever life gets chaotic, one look at you brings instant peace to my mind.\n\nThank you for sharing your light with me. I promise to keep giving you reasons to smile every single day.\n\nForever yours,\nDivyansh`
  },
  2: {
    title: "My Safe Haven 🌹",
    text: `My beloved Astha,\n\nThey say home is a place, but for me, home is a person — and that person is you. In your arms, in your voice, and in your love, I have found my safest place in this world.\n\nYou understand me without needing words, you comfort me without needing effort, and you love me with a gentle purity that I treasure beyond measure.\n\nWith all my love,\nDivyansh`
  },
  3: {
    title: "A Promise For Tomorrow ✨",
    text: `Sweet Astha,\n\nAs we celebrate National Girlfriend Day, I want you to know that choosing you was the best decision of my life. Every day with you is a gift, and every memory with you is a treasure.\n\nI promise to love you, support your dreams, hold your hand through every storm, and cherish you through every sunshine. Here's to us, today and for all our tomorrows.\n\nForever & Always,\nDivyansh ❤️`
  }
};

// 6. QUIZ DATA
const QUIZ_QUESTIONS = [
  {
    q: "Who is more dramatic in our relationship? 🎭",
    options: ["Astha (Obviously! 😂)", "Divyansh", "Both equally!"],
    correctIndex: 0,
    sweetMsg: "Haha yes! But your drama is my favorite entertainment! ❤️"
  },
  {
    q: "Who says 'I miss you' first? 💌",
    options: ["Divyansh", "Astha", "Whoever gets lonely first!"],
    correctIndex: 0,
    sweetMsg: "Correct! Divyansh misses you every second! 💕"
  },
  {
    q: "Who loves delicious food more? 🍕",
    options: ["Astha! 🍰", "Divyansh", "We eat together equally!"],
    correctIndex: 0,
    sweetMsg: "Yes! Food dates with you are the best! 🍩"
  },
  {
    q: "Who gets a little jealous faster? 🙈",
    options: ["Divyansh", "Astha", "Neither of us!"],
    correctIndex: 0,
    sweetMsg: "Divyansh gets protective because you are his prized treasure! 💖"
  }
];

// STATE MANAGEMENT
let currentPasscode = "";
let isAudioPlaying = false;
let audioContext = null;
let currentQuizIndex = 0;

// DOM LOADED INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  initImageErrorHandlers();
  initCursor();
  initCanvas();
  initKeypad();
  initMusicPlayer();
  initLiveCounter();
  renderGallery();
  renderReasonsCards();
  initMemoryJar();
  initEnvelopes();
  initQuiz();
  initGiftBox();
  initEasterEggs();
});

function initImageErrorHandlers() {
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      handleImgError(this);
    });
  });
}

function handleImgError(img) {
  if (img.dataset.triedFallback === "5") return;
  const count = parseInt(img.dataset.triedFallback || "0", 10) + 1;
  img.dataset.triedFallback = String(count);

  let currentSrc = img.getAttribute("src") || "";
  
  if (currentSrc.includes(".jpg.jpg")) {
    img.src = currentSrc.replace(".jpg.jpg", ".jpg");
  } else if (currentSrc.includes(",jpg")) {
    img.src = currentSrc.replace(",jpg-1.jpg", ".jpg").replace(",jpg", ".jpg");
  } else if (currentSrc.includes("-1.jpg")) {
    img.src = currentSrc.replace("-1.jpg", ".jpg");
  } else if (currentSrc.startsWith("assets/")) {
    img.src = "src/" + currentSrc;
  } else if (currentSrc.startsWith("src/assets/")) {
    img.src = currentSrc.replace("src/", "");
  } else {
    img.src = "assets/images/1.jpg";
  }
}

/* ==========================================================================
   CURSOR & SPARKLES
   ========================================================================== */
function initCursor() {
  const heart = document.getElementById("cursor-heart");
  const trail = document.getElementById("cursor-trail");
  if (!heart) return;

  document.addEventListener("mousemove", (e) => {
    heart.style.opacity = "1";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    if (Math.random() < 0.2) {
      createSparkleTrail(e.clientX, e.clientY);
    }
  });
}

function createSparkleTrail(x, y) {
  const p = document.createElement("div");
  p.innerText = Math.random() > 0.5 ? "✨" : "💖";
  p.style.position = "fixed";
  p.style.left = x + "px";
  p.style.top = y + "px";
  p.style.pointerEvents = "none";
  p.style.fontSize = Math.random() * 12 + 10 + "px";
  p.style.zIndex = "99998";
  p.style.opacity = "1";
  p.style.transition = "all 0.8s ease-out";
  document.body.appendChild(p);

  requestAnimationFrame(() => {
    p.style.transform = `translate(${(Math.random() - 0.5) * 30}px, ${Math.random() * -40 - 10}px) scale(0)`;
    p.style.opacity = "0";
  });

  setTimeout(() => p.remove(), 800);
}

/* ==========================================================================
   BACKGROUND PARTICLE CANVAS (HEARTS, PETALS, FIREFLIES)
   ========================================================================== */
function initCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 45;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 14 + 10,
      speedY: Math.random() * 0.8 + 0.3,
      speedX: Math.random() * 0.4 - 0.2,
      symbol: Math.random() > 0.4 ? "💖" : Math.random() > 0.5 ? "🌸" : "✨",
      opacity: Math.random() * 0.6 + 0.3,
      pulse: Math.random() * 0.05
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.y -= p.speedY;
      p.x += p.speedX;

      if (p.y < -20) {
        p.y = height + 20;
        p.x = Math.random() * width;
      }

      ctx.font = `${p.size}px sans-serif`;
      ctx.globalAlpha = p.opacity;
      ctx.fillText(p.symbol, p.x, p.y);
    });

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   KEYPAD & LOCK SCREEN
   ========================================================================== */
function initKeypad() {
  const keyBtns = document.querySelectorAll(".key-btn");
  const dots = document.querySelectorAll(".passcode-dots .dot");
  const errorBox = document.getElementById("lock-error");

  keyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-val");
      const id = btn.id;

      if (id === "clear-btn") {
        currentPasscode = "";
      } else if (id === "del-btn") {
        currentPasscode = currentPasscode.slice(0, -1);
      } else if (val && currentPasscode.length < 4) {
        currentPasscode += val;
      }

      updateDots(dots);

      if (currentPasscode.length === 4) {
        verifyPasscode(errorBox, dots);
      }
    });
  });
}

function updateDots(dots) {
  dots.forEach((dot, idx) => {
    if (idx < currentPasscode.length) {
      dot.classList.add("filled");
    } else {
      dot.classList.remove("filled");
    }
  });
}

function verifyPasscode(errorBox, dots) {
  if (currentPasscode === CONFIG.passcode) {
    // SUCCESS UNLOCK
    errorBox.classList.add("hidden");
    triggerUnlockSuccess();
  } else {
    // INCORRECT PASSCODE
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    errorBox.classList.remove("hidden");

    setTimeout(() => {
      currentPasscode = "";
      updateDots(dots);
    }, 900);
  }
}

function triggerUnlockSuccess() {
  triggerConfetti();

  const lockScreen = document.getElementById("lock-screen");
  const mainContent = document.getElementById("main-content");

  lockScreen.classList.add("unlocked");

  setTimeout(() => {
    mainContent.classList.remove("hidden-locked");
    startHeroTyping();
    playMusic();
  }, 400);
}

/* ==========================================================================
   HERO TYPING ANIMATION
   ========================================================================== */
function startHeroTyping() {
  const el = document.getElementById("hero-typing-text");
  if (!el) return;

  const text = "This little world was made only for you. ❤️";
  let idx = 0;
  el.innerText = "";

  const interval = setInterval(() => {
    el.innerText += text[idx];
    idx++;
    if (idx >= text.length) clearInterval(interval);
  }, 75);
}

/* ==========================================================================
   MUSIC PLAYER & SYNTH AUDIO ENGINE
   ========================================================================== */
function initMusicPlayer() {
  const bgMusic = document.getElementById("bg-music");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const muteBtn = document.getElementById("mute-btn");
  const volumeIcon = document.getElementById("volume-icon");
  const muteIcon = document.getElementById("mute-icon");
  const volumeSlider = document.getElementById("volume-slider");
  const vinylDisc = document.getElementById("vinyl-disc");
  const equalizer = document.getElementById("equalizer");
  const playlistPlayBtn = document.getElementById("playlist-play-btn");

  if (bgMusic) {
    bgMusic.src = CONFIG.music;
    bgMusic.volume = volumeSlider ? volumeSlider.value : 0.7;
  }

  function togglePlay() {
    if (isAudioPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }

  if (playPauseBtn) playPauseBtn.addEventListener("click", togglePlay);
  if (playlistPlayBtn) playlistPlayBtn.addEventListener("click", togglePlay);

  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      if (bgMusic) bgMusic.volume = e.target.value;
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      if (bgMusic) {
        bgMusic.muted = !bgMusic.muted;
        if (bgMusic.muted) {
          volumeIcon.classList.add("hidden");
          muteIcon.classList.remove("hidden");
        } else {
          volumeIcon.classList.remove("hidden");
          muteIcon.classList.add("hidden");
        }
      }
    });
  }
}

function playMusic() {
  const bgMusic = document.getElementById("bg-music");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const vinylDisc = document.getElementById("vinyl-disc");
  const equalizer = document.getElementById("equalizer");

  if (bgMusic) {
    bgMusic
      .play()
      .then(() => {
        isAudioPlaying = true;
        if (playIcon) playIcon.classList.add("hidden");
        if (pauseIcon) pauseIcon.classList.remove("hidden");
        if (vinylDisc) vinylDisc.classList.add("playing");
        if (equalizer) equalizer.classList.add("playing");
      })
      .catch((err) => {
        console.log("Audio play error, fallback to synth melody:", err);
        startSyntheticMelody();
        isAudioPlaying = true;
        if (playIcon) playIcon.classList.add("hidden");
        if (pauseIcon) pauseIcon.classList.remove("hidden");
        if (vinylDisc) vinylDisc.classList.add("playing");
        if (equalizer) equalizer.classList.add("playing");
      });
  } else {
    startSyntheticMelody();
  }
}

function pauseMusic() {
  const bgMusic = document.getElementById("bg-music");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const vinylDisc = document.getElementById("vinyl-disc");
  const equalizer = document.getElementById("equalizer");

  if (bgMusic) bgMusic.pause();
  stopSyntheticMelody();

  isAudioPlaying = false;
  if (playIcon) playIcon.classList.remove("hidden");
  if (pauseIcon) pauseIcon.classList.add("hidden");
  if (vinylDisc) vinylDisc.classList.remove("playing");
  if (equalizer) equalizer.classList.remove("playing");
}

/* Synthetic Romantic Acoustic Melody Generator (Fallback) */
let synthInterval = null;

function startSyntheticMelody() {
  if (synthInterval) return;
  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 659.25]; // C E G B C E
    let noteIdx = 0;

    synthInterval = setInterval(() => {
      if (!audioContext || audioContext.state === "suspended") {
        audioContext.resume();
      }
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.type = "sine";
      osc.frequency.value = notes[noteIdx % notes.length];
      noteIdx++;

      gain.gain.setValueAtTime(0.08, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(audioContext.destination);

      osc.start();
      osc.stop(audioContext.currentTime + 1.2);
    }, 400);
  } catch (e) {
    console.log("Web Audio API not supported", e);
  }
}

function stopSyntheticMelody() {
  if (synthInterval) {
    clearInterval(synthInterval);
    synthInterval = null;
  }
}

/* ==========================================================================
   LIVE RELATIONSHIP COUNTER (CHAPTER 5)
   ========================================================================== */
function initLiveCounter() {
  const startDate = new Date("2025-02-09T00:00:00");

  function updateCounter() {
    const now = new Date();
    const diff = now - startDate;

    if (diff < 0) return;

    const seconds = Math.floor((diff / 1000) % 60);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const daysTotal = Math.floor(diff / (1000 * 60 * 60 * 24));

    const years = Math.floor(daysTotal / 365);
    const months = Math.floor((daysTotal % 365) / 30);
    const days = Math.floor((daysTotal % 365) % 30);

    const elY = document.getElementById("count-years");
    const elM = document.getElementById("count-months");
    const elD = document.getElementById("count-days");
    const elH = document.getElementById("count-hours");
    const elMin = document.getElementById("count-minutes");
    const elS = document.getElementById("count-seconds");

    if (elY) elY.innerText = String(years).padStart(2, "0");
    if (elM) elM.innerText = String(months).padStart(2, "0");
    if (elD) elD.innerText = String(days).padStart(2, "0");
    if (elH) elH.innerText = String(hours).padStart(2, "0");
    if (elMin) elMin.innerText = String(minutes).padStart(2, "0");
    if (elS) elS.innerText = String(seconds).padStart(2, "0");
  }

  updateCounter();
  setInterval(updateCounter, 1000);
}

/* ==========================================================================
   MASONRY GALLERY (CHAPTER 3)
   ========================================================================== */
function renderGallery() {
  const container = document.getElementById("masonry-gallery");
  if (!container) return;

  container.innerHTML = "";

  gallery.forEach((imgSrc, idx) => {
    const item = document.createElement("div");
    item.className = "gallery-item polaroid-card";

    item.innerHTML = `
      <div class="polaroid-img-wrapper">
        <img src="${imgSrc}" alt="Us Memory ${idx + 1}" loading="lazy" referrerPolicy="no-referrer" onerror="handleImgError(this)">
      </div>
      <div class="polaroid-caption">Memory #${idx + 1} 💖</div>
    `;

    item.addEventListener("click", () => openLightbox(imgSrc, `Our Beautiful Memory #${idx + 1}`));
    container.appendChild(item);
  });
}

function openLightbox(src, caption) {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("close-lightbox");

  img.onerror = function() { handleImgError(this); };
  img.src = src;
  cap.innerText = caption;
  modal.classList.remove("hidden");

  closeBtn.onclick = () => modal.classList.add("hidden");
  modal.onclick = (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  };
}

/* ==========================================================================
   30 REASONS FLIP CARDS (CHAPTER 6)
   ========================================================================== */
function renderReasonsCards() {
  const grid = document.getElementById("reasons-grid");
  const shuffleBtn = document.getElementById("shuffle-reasons-btn");
  if (!grid) return;

  function buildGrid(reasonsArr) {
    grid.innerHTML = "";
    reasonsArr.forEach((reason, idx) => {
      const card = document.createElement("div");
      card.className = "flip-card";

      card.innerHTML = `
        <div class="flip-card-inner">
          <div class="flip-card-front">
            <span class="flip-card-num">#${idx + 1}</span>
            <span class="flip-card-tap">Tap to reveal 💖</span>
          </div>
          <div class="flip-card-back">
            <p>${reason}</p>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        card.classList.toggle("flipped");
      });

      grid.appendChild(card);
    });
  }

  buildGrid(REASONS);

  if (shuffleBtn) {
    shuffleBtn.addEventListener("click", () => {
      const shuffled = [...REASONS].sort(() => Math.random() - 0.5);
      buildGrid(shuffled);
    });
  }
}

/* ==========================================================================
   MEMORY JAR (CHAPTER 7)
   ========================================================================== */
function initMemoryJar() {
  const jarBtn = document.getElementById("memory-jar-btn");
  const modal = document.getElementById("memory-modal");
  const memoryText = document.getElementById("memory-text");
  const closeBtn = document.getElementById("close-memory");

  if (!jarBtn) return;

  jarBtn.addEventListener("click", () => {
    const randomNote = MEMORY_NOTES[Math.floor(Math.random() * MEMORY_NOTES.length)];
    memoryText.innerText = randomNote;
    modal.classList.remove("hidden");
    triggerConfetti();
  });

  if (closeBtn) closeBtn.onclick = () => modal.classList.add("hidden");
  if (modal) {
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    };
  }
}

/* ==========================================================================
   LOVE LETTERS (CHAPTER 8)
   ========================================================================== */
function initEnvelopes() {
  const cards = document.querySelectorAll(".envelope-card");
  const modal = document.getElementById("letter-modal");
  const titleEl = document.getElementById("letter-title");
  const contentEl = document.getElementById("letter-content");
  const closeBtn = document.getElementById("close-letter");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const letterId = card.getAttribute("data-letter");
      const letter = LOVE_LETTERS[letterId];

      if (letter) {
        titleEl.innerText = letter.title;
        contentEl.innerText = letter.text;
        modal.classList.remove("hidden");
        triggerConfetti();
      }
    });
  });

  if (closeBtn) closeBtn.onclick = () => modal.classList.add("hidden");
  if (modal) {
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    };
  }
}

/* ==========================================================================
   CUTE QUIZ (CHAPTER 9)
   ========================================================================== */
function initQuiz() {
  const container = document.getElementById("quiz-container");
  if (!container) return;

  function renderQuestion() {
    if (currentQuizIndex >= QUIZ_QUESTIONS.length) {
      container.innerHTML = `
        <div class="quiz-completion">
          <div style="font-size: 3rem;">🎉💖</div>
          <h3>Quiz Completed!</h3>
          <p>You scored 100% in love! Divyansh loves you endlessly! ❤️</p>
        </div>
      `;
      triggerConfetti();
      return;
    }

    const qData = QUIZ_QUESTIONS[currentQuizIndex];
    container.innerHTML = `
      <div class="quiz-q-num">Question ${currentQuizIndex + 1} of ${QUIZ_QUESTIONS.length}</div>
      <div class="quiz-question">${qData.q}</div>
      <div class="quiz-options">
        ${qData.options
          .map(
            (opt, i) =>
              `<button class="quiz-opt-btn" data-idx="${i}">${opt}</button>`
          )
          .join("")}
      </div>
      <div id="quiz-fb" class="quiz-feedback hidden"></div>
    `;

    const optBtns = container.querySelectorAll(".quiz-opt-btn");
    const fbEl = container.querySelector("#quiz-fb");

    optBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const choice = parseInt(btn.getAttribute("data-idx"));
        fbEl.classList.remove("hidden");

        if (choice === qData.correctIndex) {
          fbEl.style.background = "rgba(220, 252, 231, 0.9)";
          fbEl.style.color = "#15803d";
          fbEl.innerText = qData.sweetMsg;
          triggerConfetti();
        } else {
          fbEl.style.background = "rgba(254, 226, 226, 0.9)";
          fbEl.style.color = "#b91c1c";
          fbEl.innerText = "Teasing Alert! 😉 " + qData.sweetMsg;
        }

        setTimeout(() => {
          currentQuizIndex++;
          renderQuestion();
        }, 2200);
      });
    });
  }

  renderQuestion();
}

/* ==========================================================================
   GIFT BOX SURPRISE (CHAPTER 11)
   ========================================================================== */
function initGiftBox() {
  const box = document.getElementById("gift-box");
  const openBtn = document.getElementById("open-box-btn");
  const revealCard = document.getElementById("final-letter-reveal");

  function openGift() {
    if (box) box.classList.add("opened");
    triggerConfetti();

    setTimeout(() => {
      if (openBtn) openBtn.classList.add("hidden");
      if (revealCard) revealCard.classList.remove("hidden");
      revealCard.scrollIntoView({ behavior: "smooth" });
    }, 800);
  }

  if (box) box.addEventListener("click", openGift);
  if (openBtn) openBtn.addEventListener("click", openGift);
}

/* ==========================================================================
   EASTER EGGS
   ========================================================================== */
function initEasterEggs() {
  // Double click heart rain
  document.addEventListener("dblclick", () => {
    triggerHeartRain();
  });

  // Interactive Moon
  const moon = document.getElementById("interactive-moon");
  if (moon) {
    moon.addEventListener("click", () => {
      triggerConfetti();
      triggerHeartRain();
    });
  }

  // Keyboard Shortcuts: 'H' for hearts, 'A' for Astha note
  let konamiCode = [];
  const secretPattern = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

  document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "h") {
      triggerHeartRain();
    } else if (e.key.toLowerCase() === "a") {
      const modal = document.getElementById("astha-easter-modal");
      if (modal) modal.classList.remove("hidden");
      const closeBtn = document.getElementById("close-easter");
      if (closeBtn) closeBtn.onclick = () => modal.classList.add("hidden");
    }

    // Konami check
    konamiCode.push(e.key);
    if (konamiCode.length > secretPattern.length) konamiCode.shift();

    if (JSON.stringify(konamiCode) === JSON.stringify(secretPattern)) {
      const modal = document.getElementById("konami-modal");
      if (modal) modal.classList.remove("hidden");
      triggerConfetti();
      const closeBtn = document.getElementById("close-konami");
      if (closeBtn) closeBtn.onclick = () => modal.classList.add("hidden");
    }
  });
}

/* Helper particle shower */
function triggerConfetti() {
  for (let i = 0; i < 40; i++) {
    createSparkleTrail(
      Math.random() * window.innerWidth,
      Math.random() * window.innerHeight * 0.5
    );
  }
}

function triggerHeartRain() {
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const p = document.createElement("div");
      p.innerText = ["💖", "💕", "🌸", "✨", "❤️"][Math.floor(Math.random() * 5)];
      p.style.position = "fixed";
      p.style.left = Math.random() * window.innerWidth + "px";
      p.style.top = "-20px";
      p.style.fontSize = Math.random() * 20 + 16 + "px";
      p.style.zIndex = "99999";
      p.style.transition = "transform 3s linear, opacity 3s linear";
      document.body.appendChild(p);

      requestAnimationFrame(() => {
        p.style.transform = `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 360}deg)`;
        p.style.opacity = "0";
      });

      setTimeout(() => p.remove(), 3000);
    }, i * 40);
  }
}
