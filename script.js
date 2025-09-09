/* ============================================================
   script.js — All interactions, animations & logic
   - Preloader
   - AOS init
   - Typed hero
   - GSAP scroll reveals & floating animations
   - Swiper init for testimonials
   - Portfolio modal preview (reusable)
   - Load more gallery demo
   - Skill bars animation on view
   - Mobile drawer toggle
   - Mailto form submit helper
   - WhatsApp quick chat
   ============================================================ */

/* ---------------- Preloader ---------------- */
window.addEventListener("load", () => {
  const pre = document.getElementById("preloader");
  if (!pre) return;
  pre.style.transition = "opacity .5s ease";
  pre.style.opacity = 0;
  setTimeout(() => pre.remove(), 600);
});

/* ---------------- AOS (Animate on Scroll) ---------------- */
if (window.AOS) AOS.init({ duration: 800, once: true });

/* ---------------- Typed.js Title ---------------- */
if (window.Typed) {
  new Typed("#typedTitle", {
    strings: ["Khan Shahbaz", "Thumbnail Artist", "Cinematic Thumbnails"],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1400,
    loop: true
  });
}

/* ---------------- GSAP animations & ScrollTrigger ---------------- */
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  // simple reveal for each section
  document.querySelectorAll("section").forEach((el) => {
    gsap.from(el, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" }
    });
  });

  // floating showcase subtle movement
  gsap.to(".fs-card", {
    y: -10,
    rotation: 2,
    stagger: 0.12,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
    duration: 2.6
  });
}

/* ---------------- Swiper (testimonials) ---------------- */
if (window.Swiper) {
  const swiper = new Swiper(".mySwiper", {
    loop: true,
    autoplay: { delay: 3500, disableOnInteraction: false },
    pagination: { el: ".swiper-pagination", clickable: true },
    slidesPerView: 1
  });
}

/* ---------------- Portfolio modal preview ---------------- */
const modalRoot = document.getElementById("modalRoot") || document.body;
function openImageModal(src, title = "", desc = "") {
  // remove present modal
  const existing = document.querySelector(".pm-modal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.className = "pm-modal";
  modal.innerHTML = `
    <div class="pm-inner">
      <div style="position:relative;background:#000;">
        <img src="${src}" alt="${title || 'Preview'}">
        <button class="pm-close" style="position:absolute;top:14px;right:14px;background:rgba(255,255,255,0.06);border:none;color:#fff;padding:10px;border-radius:8px;cursor:pointer;font-size:18px;">✕</button>
      </div>
      <div class="pm-meta">
        <h3 style="margin:0 0 6px 0;">${title || 'Thumbnail Preview'}</h3>
        <p style="margin:0;color:#444;">${desc || ''}</p>
      </div>
    </div>
  `;
  modalRoot.appendChild(modal);

  modal.querySelector(".pm-close").addEventListener("click", () => modal.remove());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.remove(); });
}

// bind clicks on gallery
function bindPortfolioClicks() {
  document.querySelectorAll(".p-card, .fs-card").forEach(card => {
    card.style.cursor = "pointer";
    card.onclick = (e) => {
      const src = card.getAttribute("data-src") || card.querySelector("img")?.src;
      const title = card.querySelector(".p-overlay h4")?.innerText || '';
      const desc = card.querySelector(".p-overlay p")?.innerText || '';
      if (src) openImageModal(src, title, desc);
    };
  });
}
bindPortfolioClicks();

/* ---------------- Load more gallery (demo) ---------------- */
const loadMoreBtn = document.getElementById("loadMoreBtn");
if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", () => {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;
    const firstFive = Array.from(grid.querySelectorAll(".p-card")).slice(0,5);
    firstFive.forEach((c, idx) => {
      const clone = c.cloneNode(true);
      clone.style.opacity = 0;
      grid.appendChild(clone);
      setTimeout(() => { clone.style.transition = "opacity .5s, transform .5s"; clone.style.opacity = 1; clone.style.transform = "translateY(0)"; }, 80 * idx);
    });
    // rebind clicks
    bindPortfolioClicks();
    loadMoreBtn.dataset.count = (Number(loadMoreBtn.dataset.count || 0) + 1);
    if (loadMoreBtn.dataset.count >= 3) loadMoreBtn.style.display = "none";
  });
}

/* ---------------- Skill bars animate on view ---------------- */
function animateSkillBars() {
  document.querySelectorAll(".bar").forEach(bar => {
    const inner = bar.querySelector("span");
    const val = +bar.getAttribute("data-value") || 0;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          inner.style.width = val + "%";
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(bar);
  });
}
animateSkillBars();

/* ---------------- Mobile drawer toggle ---------------- */
const mobileToggle = document.getElementById("mobileMenuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerClose = document.getElementById("drawerClose");
if (mobileToggle && mobileDrawer) {
  mobileToggle.addEventListener("click", () => { mobileDrawer.classList.add("open"); mobileDrawer.style.display = "flex"; });
}
if (drawerClose && mobileDrawer) {
  drawerClose.addEventListener("click", () => { mobileDrawer.classList.remove("open"); setTimeout(()=>mobileDrawer.style.display="none",320); });
  mobileDrawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { mobileDrawer.classList.remove("open"); setTimeout(()=>mobileDrawer.style.display="none",320); }));
}

/* ---------------- Mailto form helper (opens user's email client) ---------------- */
function mailtoSubmit(form) {
  try {
    const name = encodeURIComponent(form.name.value || "No name");
    const from = encodeURIComponent(form.email.value || "No email");
    const subject = encodeURIComponent(form.subject.value || "Contact from portfolio");
    const message = encodeURIComponent(form.message.value || "");
    const body = encodeURIComponent("Name: " + decodeURIComponent(name) + "\nEmail: " + decodeURIComponent(from) + "\n\n" + decodeURIComponent(message));
    const mailto = `mailto:khanshahbazit@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailto;
    return false; // prevent default form submission
  } catch (err) {
    console.error(err);
    alert("Couldn't open mail client. Please email directly to khanshahbazit@gmail.com");
    return false;
  }
}

/* ---------------- WhatsApp quick chat (replace number if you want) ---------------- */
const whatsappBtn = document.getElementById("whatsappBtn");
if (whatsappBtn) {
  whatsappBtn.addEventListener("click", () => {
    const phone = "7208618516"; // replace with real number if you want or keep placeholder
    const text = encodeURIComponent("Hi Shahbaz, I want to order thumbnails. Please share details.");
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  });
}

/* ---------------- Hero Canvas light animation ---------------- */
(function heroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight * 0.9;

  // create soft circular shapes
  const shapes = [];
  for (let i = 0; i < 28; i++) {
    shapes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 120 + 40,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      col: `rgba(25,118,210,${Math.random() * 0.06 + 0.03})`
    });
  }

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight * 0.9; }
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0,0,w,h);
    shapes.forEach(s => {
      s.x += s.vx; s.y += s.vy;
      if (s.x < -200) s.x = w + 200;
      if (s.x > w + 200) s.x = -200;
      if (s.y < -200) s.y = h + 200;
      if (s.y > h + 200) s.y = -200;
      const g = ctx.createRadialGradient(s.x, s.y, s.r*0.1, s.x, s.y, s.r);
      g.addColorStop(0, s.col);
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, s.r, s.r*0.6, 0, 0, Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------------- Smooth anchors ---------------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", function(e) {
    const href = this.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

/* ---------------- Final binding on DOM ready ---------------- */
window.addEventListener("DOMContentLoaded", () => {
  bindPortfolioClicks();
  animateSkillBars();
});
