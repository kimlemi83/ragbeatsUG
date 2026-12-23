const LABEL_WHATSAPP = "256789851387";

// 1. Releases Data
const RELEASES = [
  {
    title: "Trajectory",
    artist: "Rah's Al Ghul, BLCKLYT & Kavali King",
    type: "Single",
    cover: "assets/cover-art/TRAJECTORY - COVER ART 3.png",
    audio: "assets/audio/TRAJECTORY - Rah's Al Ghul, BLCKLYT & Kavali King.mp3"
  },
  {
    title: "Emiliana",
    artist: "Rah's Al Ghul & BLCKLYT",
    type: "Single",
    cover: "assets/logo/rag-logo-white.png",
    audio: "assets/audio/Emiliana - Rah's Al Ghul & BLCKLYT.mp3"
  },
  {
    title: "How Many",
    artist: "Rah's Al Ghul & BLCKLYT",
    type: "Single",
    cover: "assets/cover-art/AS IT IS - COVER ART (GOLD).png",
    audio: "assets/audio/How Many - Rah's Al Ghul & BLCKLYT.mpeg"
  },
  {
    title: "Lost Soul",
    artist: "Rah's Al Ghul & BLCKLYT",
    type: "Single",
    cover: "assets/logo/rag-logo-white.png",
    audio: "assets/audio/Lost Soul - Rah's Al Ghul & BLCKLYT.mp3"
  },
  {
    title: "To The Grave",
    artist: "Rah's Al Ghul Records",
    type: "Single",
    cover: "assets/cover-art/TO THE GRAVE - COVER ART 2.png",
    audio: ""
  },
  {
    title: "Rat Race",
    artist: "Rah's Al Ghul Records",
    type: "Single",
    cover: "assets/cover-art/RAT-RACE---COVER-ART-4.png",
    audio: ""
  },
  {
    title: "Bumba",
    artist: "Rah's Al Ghul Records",
    type: "Single",
    cover: "assets/cover-art/BUMBA COVER ART - FINAL.png",
    audio: ""
  },
  {
    title: "Outside Interference",
    artist: "Rah's Al Ghul Records",
    type: "EP",
    cover: "assets/cover-art/OUTSIDE INTERFERENCE - COVER ART 3.png",
    audio: ""
  }
];

// 2. Roster Data
const ROSTER = [
  {
    name: "Rah’s Al Ghul",
    role: "CEO | Producer | Creative Director",
    photo: "assets/roster/rahs-al-ghul.jpg",
    bio: "Founder and CEO of Rah’s Al Ghul Records, a seasoned producer and self-taught multi-instrumentalist with over a decade of experience in music creation. Prioritizes artist development and authenticity, ensuring every release reflects a genuine and uncompromised voice."
  },
  {
    name: "Isaiah Levert",
    role: "COO | Head of Operations",
    photo: "assets/roster/isaiah-levert.jpg",
    bio: "Brings extensive experience in sales, marketing, and business strategy. Oversees day-to-day operations, ensuring releases, campaigns, and internal systems run smoothly while shaping the label’s commercial direction."
  },
  {
    name: "BLCKLYT",
    role: "A&R | Recording Artist",
    photo: "assets/roster/blcklyt.jpg",
    bio: "With over a decade of experience and official releases dating back to 2017, BLCKLYT operates across hip-hop, rap, Afrobeats, and Amapiano. Manages artist relationships, collaborations, marketing, and PR for the label."
  },
  {
    name: "Sun’Smokk",
    role: "Recording Artist",
    photo: "assets/roster/sunsmokk.jpg",
    bio: "Recognized for sharp lyricism, poetic depth, and an intellectual approach to hip-hop. Emphasizes storytelling, wordplay, and layered expression while exploring Afrobeats influences."
  },
  {
    name: "Oskaranja",
    role: "Recording Artist | Producer | Sound Engineer",
    photo: "assets/roster/oskaranja.jpg",
    bio: "Kenya-based artist, producer, and sound engineer blending rap and alternative R&B in English, French, and Kiswahili—bringing multilingual and cross-cultural depth to the label."
  }
];

// 3. Merch Store Data
const PRODUCTS = [
  {
    id: "tee-oi",
    name: "Outside Interference Tee",
    price: 65000,
    image: "assets/merch/OUTSIDE-INTERFERENCE---TSHIRT-DESSIGN.png"
  }
];

// 4. Gallery Photos & Videos
const MEDIA_PHOTOS = [
  "assets/gallery/photos/RAH'S AL GHUL & BLCKLYT FT. KAVALI KING (1).png",
  "assets/gallery/photos/Sun'Smokk_Budo-League_2026 (1).jpeg",
  "assets/gallery/photos/Sun'Smokk_Budo-League_2026 (2).jpeg",
  "assets/gallery/photos/Sun'Smokk_Budo-League_2026 (3).jpeg",
  "assets/gallery/photos/Sun'Smokk_Budo-League_2026 (4).jpeg",
  "assets/gallery/photos/VERT 2.png"
];

const MEDIA_VIDEOS = [
  "assets/gallery/videos/Hiphop Awards recap.mp4",
  "assets/gallery/videos/OUTSIDE INTERFERENCE - STUDIO SESSION (1)_.mp4",
  "assets/gallery/videos/TO THE GRAVE TO THE GRAVE - STUDIO SESSION.mp4",
  "assets/gallery/videos/TRAJECTORY - VISUALIZER.mp4.mp4"
];

const ACHIEVEMENTS = [
  { stat: "5× Nominated", label: "Rah’s Al Ghul & BLCKLYT — 2026 UG HipHop Awards (multiple categories)" },
  { stat: "Producer of the Year", label: "Rah’s Al Ghul — 2026 UG HipHop Awards Nominee" },
  { stat: "10+ Yrs", label: "Production & Creative Experience" },
  { stat: "5", label: "Core Artists & Executives" },
  { stat: "3+", label: "Languages (EN, LG, FR, SW)" },
  { stat: "2017", label: "Official Catalogue Roots" }
];

// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle?.addEventListener("click", () => navLinks?.classList.toggle("open"));

// Render Releases by Category (Singles, then EPs / Albums)
function buildReleaseCard(r) {
  return `
    <article class="release-card">
      <div class="release-cover">
        <img src="${encodeURI(r.cover)}" alt="${r.title}" />
        ${r.audio ? `<button class="release-play" data-src="${encodeURI(r.audio)}" data-title="${r.title}" data-artist="${r.artist}" aria-label="Play ${r.title}">▶</button>` : ""}
      </div>
      <div class="release-info">
        <h3>${r.title}</h3>
        <p>${r.artist}</p>
      </div>
    </article>
  `;
}

document.getElementById("singles-grid").innerHTML = RELEASES
  .filter((r) => r.type === "Single")
  .map(buildReleaseCard)
  .join("");

document.getElementById("eps-grid").innerHTML = RELEASES
  .filter((r) => r.type === "EP")
  .map(buildReleaseCard)
  .join("");

// Audio Preview Player
const audio = new Audio();
const audioBar = document.getElementById("audio-bar");
const playerTitle = document.getElementById("player-title");
const playerArtist = document.getElementById("player-artist");
const playerToggle = document.getElementById("player-toggle");
const playerProgress = document.getElementById("player-progress");
const playerClose = document.getElementById("player-close");

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".release-play");
  if (!btn) return;
  audio.src = btn.dataset.src;
  playerTitle.textContent = btn.dataset.title;
  playerArtist.textContent = btn.dataset.artist;
  audioBar.classList.remove("hidden");
  audio.play().catch(() => {});
  playerToggle.textContent = "Pause";
});

playerToggle?.addEventListener("click", () => {
  if (audio.paused) { audio.play(); playerToggle.textContent = "Pause"; }
  else { audio.pause(); playerToggle.textContent = "Play"; }
});
playerClose?.addEventListener("click", () => {
  audio.pause(); audioBar.classList.add("hidden");
});
audio.addEventListener("timeupdate", () => {
  const pct = Math.min((audio.currentTime / 60) * 100, 100);
  playerProgress.style.width = `${pct}%`;
  if (audio.currentTime >= 60) { audio.pause(); audio.currentTime = 0; playerToggle.textContent = "Play"; }
});

// Render Roster + Bio Modal with Photo
const rosterGrid = document.getElementById("roster-grid");
rosterGrid.innerHTML = ROSTER.map((m, idx) => `
  <div class="roster-card" data-idx="${idx}">
    <p class="eyebrow">${m.role.split("|")[0].trim()}</p>
    <h3>${m.name}</h3>
    <p>${m.role}</p>
  </div>
`).join("");

const bioModal = document.getElementById("bio-modal");
const bioPhoto = document.getElementById("bio-photo");
rosterGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".roster-card");
  if (!card) return;
  const m = ROSTER[Number(card.dataset.idx)];
  document.getElementById("bio-role").textContent = m.role;
  document.getElementById("bio-name").textContent = m.name;
  document.getElementById("bio-text").textContent = m.bio;

  if (m.photo) {
    bioPhoto.src = encodeURI(m.photo);
    bioPhoto.alt = m.name;
    bioPhoto.classList.remove("hidden");
    bioPhoto.onerror = () => bioPhoto.classList.add("hidden");
  } else {
    bioPhoto.classList.add("hidden");
  }

  bioModal.classList.remove("hidden");
});
document.getElementById("bio-close")?.addEventListener("click", () => bioModal.classList.add("hidden"));
bioModal?.addEventListener("click", (e) => { if (e.target === bioModal) bioModal.classList.add("hidden"); });

// Render Shop & Cart
const shopGrid = document.getElementById("shop-grid");
shopGrid.innerHTML = PRODUCTS.map((p) => `
  <article class="product-card">
    <div class="product-img"><img src="${encodeURI(p.image)}" alt="${p.name}" /></div>
    <div class="product-body">
      <h3>${p.name}</h3>
      <p class="product-price">UGX ${p.price.toLocaleString()}</p>
      <button class="btn-green btn-sm add-cart" data-id="${p.id}">Add to Bag</button>
    </div>
  </article>
`).join("");

let cart = [];
const cartCount = document.getElementById("cart-count");
const cartDrawer = document.getElementById("cart-drawer");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total-price");

function updateCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  if (!cart.length) {
    cartItems.innerHTML = `<p class="muted">Your bag is empty.</p>`;
    cartTotal.textContent = "UGX 0";
    return;
  }
  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-row">
      <div><strong>${item.name}</strong><div class="muted">x${item.qty} · UGX ${(item.price * item.qty).toLocaleString()}</div></div>
      <button class="icon-btn remove-cart" data-id="${item.id}">✕</button>
    </div>
  `).join("");
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  cartTotal.textContent = `UGX ${total.toLocaleString()}`;
}
updateCart();

shopGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-cart");
  if (!btn) return;
  const prod = PRODUCTS.find((p) => p.id === btn.dataset.id);
  const existing = cart.find((c) => c.id === prod.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...prod, qty: 1 });
  updateCart();
  cartDrawer.classList.remove("hidden");
});

cartItems.addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-cart");
  if (!btn) return;
  cart = cart.filter((i) => i.id !== btn.dataset.id);
  updateCart();
});

document.getElementById("cart-btn")?.addEventListener("click", () => cartDrawer.classList.remove("hidden"));
document.getElementById("cart-close")?.addEventListener("click", () => cartDrawer.classList.add("hidden"));
document.getElementById("checkout-whatsapp")?.addEventListener("click", () => {
  if (!cart.length) return;
  const lines = cart.map((i) => `- ${i.name} x${i.qty} (UGX ${(i.price * i.qty).toLocaleString()})`).join("\n");
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const msg = encodeURIComponent(`Hi Rah's Al Ghul Records! I'd like to order:\n${lines}\nTotal: UGX ${total.toLocaleString()}`);
  window.open(`https://wa.me/${LABEL_WHATSAPP}?text=${msg}`, "_blank");
});

// Media Stage (strictly renders ONLY the active tab's items)
const mediaStage = document.getElementById("media-stage");
const mediaTabBtns = document.querySelectorAll("[data-media-tab]");
let activeMediaTab = "photos";
let lightboxIndex = 0;

function getActiveMediaList() {
  return activeMediaTab === "photos" ? MEDIA_PHOTOS : MEDIA_VIDEOS;
}

function renderMediaStage() {
  const list = getActiveMediaList();
  mediaStage.innerHTML = list.map((src, idx) => {
    const mediaEl = activeMediaTab === "photos"
      ? `<img src="${encodeURI(src)}" alt="" loading="lazy" />`
      : `<video src="${encodeURI(src)}" preload="metadata" muted playsinline></video>`;
    return `<div class="media-item" data-index="${idx}">${mediaEl}</div>`;
  }).join("");
}
renderMediaStage();

mediaTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    mediaTabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeMediaTab = btn.dataset.mediaTab;
    renderMediaStage();
  });
});

// Lightbox Viewer (arrows, swipe, click outside to close)
const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightbox-content");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

function renderLightboxSlide() {
  const list = getActiveMediaList();
  if (!list.length) return;
  lightboxIndex = (lightboxIndex + list.length) % list.length;
  const src = encodeURI(list[lightboxIndex]);
  lightboxContent.innerHTML = activeMediaTab === "photos"
    ? `<img src="${src}" alt="" />`
    : `<video src="${src}" controls autoplay playsinline></video>`;
}

function openLightbox(index) {
  lightboxIndex = index;
  renderLightboxSlide();
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  const vid = lightboxContent.querySelector("video");
  if (vid) vid.pause();
  lightboxContent.innerHTML = "";
  lightbox.classList.add("hidden");
}

mediaStage.addEventListener("click", (e) => {
  const item = e.target.closest(".media-item");
  if (!item) return;
  openLightbox(Number(item.dataset.index));
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", (e) => { e.stopPropagation(); lightboxIndex -= 1; renderLightboxSlide(); });
lightboxNext.addEventListener("click", (e) => { e.stopPropagation(); lightboxIndex += 1; renderLightboxSlide(); });
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target === lightboxContent) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") { lightboxIndex -= 1; renderLightboxSlide(); }
  if (e.key === "ArrowRight") { lightboxIndex += 1; renderLightboxSlide(); }
});

let touchStartX = 0;
lightboxContent.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });
lightboxContent.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 45) {
    lightboxIndex += diff < 0 ? 1 : -1;
    renderLightboxSlide();
  }
}, { passive: true });

// Achievements
document.getElementById("achievements-grid").innerHTML = ACHIEVEMENTS.map((a) => `
  <div class="ach-card"><div class="ach-stat">${a.stat}</div><p class="muted">${a.label}</p></div>
`).join("");

// Contact Form
document.getElementById("contact-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const status = document.getElementById("form-status");
  const action = e.target.getAttribute("action");
  if (action.includes("YOUR_FORM_ID")) {
    status.textContent = "Replace YOUR_FORM_ID in index.html with your Formspree ID to enable emails.";
    return;
  }
  status.textContent = "Sending...";
  try {
    const res = await fetch(action, { method: "POST", body: new FormData(e.target), headers: { Accept: "application/json" } });
    status.textContent = res.ok ? "Message sent!" : "Could not send. Try again.";
    if (res.ok) e.target.reset();
  } catch {
    status.textContent = "Network error. Please try again.";
  }
});