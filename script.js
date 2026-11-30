/* ==========================================================
   Our Beautiful Journey — Shah Alam & Iffat
   script.js
   ----------------------------------------------------------
   1. CONTENT YOU CAN EDIT  (gallery photos + captions, messages)
   2. Helpers
   3. Stage navigation
   4. Stage behaviours (gallery, messages, envelope, letter)
   5. Floating petals & hearts
   6. Background music (hidden button, starts on first interaction)
   The letters themselves are in index.html (search for "LETTER").
   ========================================================== */

/* ---------- 1. CONTENT YOU CAN EDIT ---------- */

// Gallery: put photos in the images/ folder. Add, remove or reorder lines freely.
// If a file is missing it is simply skipped.
const GALLERY = [
  { src: "images/gallery-01.jpg",
    bn: "কিছু ছবি শুধু দৃশ্য ধরে রাখে না,\nধরে রাখে অনুভূতিরও এক টুকরো।",
    en: "A memory I will always treasure." },
  { src: "images/gallery-02.jpg",
    bn: "তোমার পাশে কাটানো সাধারণ সময়ও\nআমার কাছে অসাধারণ হয়ে ওঠে।",
    en: "Every moment with you feels special." },
  { src: "images/gallery-03.jpg",
    bn: "এই মুহূর্তটি স্মৃতির পাতায় নয়,\nরয়ে গেছে হৃদয়ের গভীরে।",
    en: "Some memories become a permanent part of the heart." },
  { src: "images/gallery-04.jpg",
    bn: "পাশাপাশি বসে থাকার এই নিশ্চিন্ত ভরসাটুকুই\nআমার প্রশান্তি।",
    en: "The quiet reassurance of sitting beside you is my peace." },
  { src: "images/gallery-05.jpg",
    bn: "কিছু হাসি দেখলে\nমনটা আপনিই হালকা হয়ে যায়।",
    en: "Some smiles make everything feel lighter." },
  { src: "images/gallery-06.jpg",
    bn: "পথের শেষটা জানি না,\nশুধু জানি তুমি পাশে থাকলে পথটাই সুন্দর।",
    en: "I do not know where every road leads, only that it is lovelier with you." },
  { src: "images/gallery-07.jpg",
    bn: "সাধারণ একটা বিকেলও\nতোমার সঙ্গে হয়ে ওঠে স্মরণীয়।",
    en: "Even a simple afternoon becomes memorable with you." },
  { src: "images/gallery-08.jpg",
    bn: "একটি ছবি, কিন্তু তার ভেতরে\nকত না অব্যক্ত অনুভব।",
    en: "One photograph, and so many unspoken feelings inside it." },
  { src: "images/gallery-09.jpg",
    bn: "নীরবতাও যখন আপন লাগে,\nতখনই বুঝি—এটাই সহচর্য।",
    en: "Even silence feels like home when I share it with you." },
  { src: "images/gallery-10.jpg",
    bn: "এই দিনটির মায়া আজও\nআমার হৃদয়ে থেকে গেছে।",
    en: "This is a day I still carry with me." },
  { src: "images/gallery-11.jpg",
    bn: "যেখানেই থাকি, মনটা পড়ে থাকে তোমার কাছেই।",
    en: "Wherever I am, my heart stays with you." }
];

// "Little Things I Want You to Know": each click shows one Bengali card and one English card.
const MESSAGES = [
  { bn: "তুমি আমার জীবনের সেই প্রশান্তি,\nযার কাছে ফিরে আসতে মন চায় বারবার।",
    en: "You make ordinary days feel extraordinary." },
  { bn: "তোমার উপস্থিতিতে\nআমার পৃথিবী একটু বেশি সুন্দর।",
    en: "Your presence brings a quiet kind of happiness into my life." },
  { bn: "ভালোবাসা শুধু বিশেষ দিনের আয়োজন নয়,\nএটি প্রতিদিনের ছোট ছোট যত্নে বেঁচে থাকে।",
    en: "Every day, I find another reason to cherish you." },
  { bn: "তুমি পাশে থাকলে\nআগামীর পথটুকুও আপন মনে হয়।",
    en: "You are one of the most precious parts of my world." },
  { bn: "তোমার হাসিটা ভীষণ নান্দনিক—\nওই হাসি দেখলে মনটা হালকা হয়ে যায়।",
    en: "Your smile is beautiful, and my heart feels lighter the moment I see it." }
];

/* ---------- 2. HELPERS ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// If a photo file is missing, show a clear placeholder that says which file to add.
function watchImage(img) {
  const mark = () => {
    const f = img.closest(".photo-frame");
    if (!f) return;
    f.classList.add("is-missing");
    f.setAttribute("data-hint", img.dataset.hint || img.getAttribute("src") || "image");
  };
  img.addEventListener("error", mark);
  if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) mark();
}
$$("img.photo").forEach(watchImage);

function preload(src) {
  return new Promise(res => {
    const i = new Image();
    i.onload = () => res(true);
    i.onerror = () => res(false);
    i.src = src;
  });
}
const nl2br = t => t.replace(/\n/g, "<br>");

/* ---------- 3. STAGE NAVIGATION ---------- */
const stages = $$(".stage");
const dots = $$("#progress .dot");
let current = 0;

function go(n) {
  n = Math.max(0, Math.min(stages.length - 1, n));
  const from = current;
  stages[from].classList.remove("active");
  current = n;
  const st = stages[n];
  st.classList.add("active");
  st.scrollTop = 0;

  dots.forEach((d, i) => {
    d.classList.toggle("done", i < n);
    d.classList.toggle("now", i === n);
  });
  $("#progress").setAttribute("aria-valuenow", n + 1);

  // restart reveal animations
  const items = $$(".reveal", st);
  items.forEach(el => el.classList.remove("in"));
  void st.offsetWidth;
  requestAnimationFrame(() => items.forEach(el => el.classList.add("in")));

  onEnter(n, from);
}
$$("[data-next]").forEach(b => b.addEventListener("click", () => go(current + 1)));
$$("[data-prev]").forEach(b => b.addEventListener("click", () => go(current - 1)));
$("#replay").addEventListener("click", () => go(0));

/* ---------- 4. STAGE BEHAVIOURS ---------- */
function onEnter(n) {
  if (n === 2) initGallery();
  if (n === 4) initMessages();
  if (n === 5) resetEnvelope();
  if (n === 6) startLetter();
  document.body.dataset.stage = n;
}

/* --- Gallery --- */
let galleryItems = [];
let galleryIdx = 0;
let galleryReady = null;
const gImg = $("#galleryImg"), gFrame = $("#galleryFrame"), gWrap = $(".gallery-wrap");
const gPrev = $("#galPrev"), gNext = $("#galNext");

function initGallery() {
  if (!galleryReady) {
    galleryReady = Promise.all(GALLERY.map(g => preload(g.src))).then(ok => {
      galleryItems = GALLERY.filter((_, i) => ok[i]);
      if (!galleryItems.length) galleryItems = [{ src: "images/gallery-01.jpg", missing: true,
        bn: "এখানে তোমার ছবি যুক্ত হবে।", en: "Your photographs will appear here." }];
    });
  }
  galleryReady.then(() => { galleryIdx = 0; showGallery(false); });
}

function showGallery(animate = true) {
  const g = galleryItems[galleryIdx];
  const apply = () => {
    gFrame.classList.toggle("is-missing", !!g.missing);
    gFrame.setAttribute("data-hint", g.src);
    gImg.src = g.src;
    $("#galleryCount").textContent = (galleryIdx + 1) + " / " + galleryItems.length;
    $("#captionBn").innerHTML = nl2br(g.bn);
    $("#captionEn").textContent = g.en;
    gPrev.style.visibility = galleryIdx === 0 ? "hidden" : "visible";
    gNext.textContent = galleryIdx === galleryItems.length - 1 ? "Continue ❤️" : "Show Me Another Memory";
    gWrap.classList.remove("swap");
  };
  if (animate && !reduceMotion) {
    gWrap.classList.add("swap");
    setTimeout(apply, 450);
  } else apply();
}
gNext.addEventListener("click", () => {
  if (galleryIdx >= galleryItems.length - 1) return go(3);
  galleryIdx++; showGallery();
});
gPrev.addEventListener("click", () => {
  if (galleryIdx > 0) { galleryIdx--; showGallery(); }
});
watchImage(gImg);

/* --- Little messages --- */
const stack = $("#msgStack"), msgBtn = $("#msgNext");
let msgShown = 0;
function addCard(lang, text, delay) {
  const c = document.createElement("div");
  c.className = "card " + lang;
  c.lang = lang;
  c.style.animationDelay = delay + "s";
  c.innerHTML = nl2br(text);
  stack.appendChild(c);
}
function showNextPair() {
  const m = MESSAGES[msgShown++];
  addCard("bn", m.bn, 0);
  addCard("en", m.en, .35);
  msgBtn.textContent = msgShown >= MESSAGES.length ? "Continue ❤️" : "One More Little Surprise";
  setTimeout(() => msgBtn.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" }), 500);
}
function initMessages() {
  if (msgShown === 0) setTimeout(showNextPair, 700);
}
msgBtn.addEventListener("click", () => {
  if (msgShown >= MESSAGES.length) return go(5);
  showNextPair();
});

/* --- Envelope --- */
const envelope = $("#envelope"), openBtn = $("#openLetter");
function resetEnvelope() {
  envelope.classList.remove("open");
  envelope.classList.add("float");
  openBtn.disabled = false;
}
openBtn.addEventListener("click", () => {
  openBtn.disabled = true;
  envelope.classList.remove("float");
  envelope.classList.add("open");
  spawnHeartBurst();
  setTimeout(() => go(6), reduceMotion ? 600 : 2600);
});

/* --- Letter (Bengali / English) --- */
const tabBn = $("#tabBn"), tabEn = $("#tabEn");
const letterBn = $("#letterBn"), letterEn = $("#letterEn");
function setLetter(lang) {
  const bn = lang === "bn";
  letterBn.classList.toggle("active", bn);
  letterEn.classList.toggle("active", !bn);
  tabBn.classList.toggle("active", bn);
  tabEn.classList.toggle("active", !bn);
  tabBn.setAttribute("aria-selected", bn);
  tabEn.setAttribute("aria-selected", !bn);
  $(".letter-stage").scrollTop = 0;
}
function startLetter() {
  $$(".letter").forEach(l => $$("p", l).forEach((p, i) => p.style.setProperty("--i", i)));
  setLetter("bn");
}
tabBn.addEventListener("click", () => setLetter("bn"));
tabEn.addEventListener("click", () => setLetter("en"));

/* ---------- 5. FLOATING PETALS & HEARTS ---------- */
const fx = $("#fx");
function rand(a, b) { return a + Math.random() * (b - a); }

function buildFx() {
  if (reduceMotion) return;
  const small = window.innerWidth < 600;
  const petals = small ? 14 : 24;
  for (let i = 0; i < petals; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.left = rand(0, 100) + "vw";
    p.style.setProperty("--s", rand(11, 22) + "px");
    p.style.setProperty("--t", rand(11, 20) + "s");
    p.style.setProperty("--dl", -rand(0, 20) + "s");
    p.style.setProperty("--x", rand(-60, 90) + "px");
    fx.appendChild(p);
  }
  const hearts = small ? 7 : 12;
  for (let i = 0; i < hearts; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = "♥";
    h.style.left = rand(3, 96) + "vw";
    h.style.setProperty("--s", rand(11, 20) + "px");
    h.style.setProperty("--t", rand(9, 16) + "s");
    h.style.setProperty("--dl", -rand(0, 14) + "s");
    h.style.setProperty("--x", rand(-30, 30) + "px");
    fx.appendChild(h);
  }
}
function spawnHeartBurst() {
  if (reduceMotion) return;
  for (let i = 0; i < 14; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = "♥";
    h.style.left = rand(25, 75) + "vw";
    h.style.setProperty("--s", rand(14, 26) + "px");
    h.style.setProperty("--t", rand(3, 5) + "s");
    h.style.setProperty("--dl", rand(0, 1.2) + "s");
    h.style.setProperty("--x", rand(-60, 60) + "px");
    h.style.animationIterationCount = "1";
    fx.appendChild(h);
    setTimeout(() => h.remove(), 7000);
  }
}
buildFx();

/* ---------- 6. BACKGROUND MUSIC (hidden button, starts on first interaction) ---------- */
(function () {
  const audio = $("#bgm"), btn = $("#musicBtn");
  if (!audio) return;

  if (btn) {
    btn.hidden = true;
    btn.style.display = "none";
  }

  const musicSrc = "music.mp3";
  audio.src = musicSrc;
  audio.preload = "auto";
  audio.volume = 0.4;

  let started = false;

  async function tryStartMusic() {
    if (started || !audio.paused) return;
    try {
      await audio.play();
      started = true;
      cleanupListeners();
    } catch (_) {
      // Browser may still block until a user gesture occurs
    }
  }

  function cleanupListeners() {
    document.removeEventListener("click", tryStartMusic);
    document.removeEventListener("touchstart", tryStartMusic);
    document.removeEventListener("keydown", tryStartMusic);
  }

  // Attempt immediately, then on first user interaction
  tryStartMusic();
  document.addEventListener("click", tryStartMusic, { passive: true });
  document.addEventListener("touchstart", tryStartMusic, { passive: true });
  document.addEventListener("keydown", tryStartMusic, { passive: true });
})();

/* ---------- START ---------- */
go(0);
