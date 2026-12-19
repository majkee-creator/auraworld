const DEMOS = {
  japanese: {
    before: "assets/demo-japanese-before.jpg?v=20261210b",
    after: "assets/demo-japanese-after.jpg?v=20261210b",
    badge: "AFTER · AI CONCEPT",
    caption: "Ordinary living room transformed into a warm Japanese architectural interior (perspective-matched AI-generated concept)."
  },
  future: {
    before: "assets/demo-future-before.jpg?v=20261210b",
    after: "assets/demo-future-after.jpg?v=20261210b",
    badge: "AFTER · 2150 CONCEPT",
    caption: "Present-day European street reimagined as an imagined 2150 sustainable streetscape (perspective-matched AI concept)."
  },
  history: {
    before: "assets/demo-history-before.jpg?v=20261210b",
    after: "assets/demo-history-after.jpg?v=20261210b",
    badge: "AFTER · 1900 AI RECONSTRUCTION",
    caption: "Modern street vs. AI-generated 1900 historical interpretation — clearly distinguished from verified photographs."
  }
};

const stage = document.getElementById("compareStage");
const afterLayer = document.getElementById("afterLayer");
const dividerLine = document.getElementById("dividerLine");
const rangeInput = document.getElementById("compareRange");
const beforeImg = document.getElementById("beforeImg");
const afterImg = document.getElementById("afterImg");
const afterBadge = document.getElementById("afterBadge");
const demoCaption = document.getElementById("demoCaption");

function setSplit(percent) {
  const clamped = Math.max(5, Math.min(95, Number(percent)));
  if (afterLayer) afterLayer.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
  if (dividerLine) dividerLine.style.left = `${clamped}%`;
  if (rangeInput) rangeInput.value = String(clamped);
}

if (rangeInput) {
  rangeInput.addEventListener("input", (e) => setSplit(e.target.value));
}

if (stage) {
  let dragging = false;
  const updateFromPointer = (clientX) => {
    const rect = stage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    setSplit(pct);
  };
  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    stage.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX);
  });
  stage.addEventListener("pointermove", (e) => {
    if (dragging) updateFromPointer(e.clientX);
  });
  stage.addEventListener("pointerup", () => { dragging = false; });
  stage.addEventListener("pointercancel", () => { dragging = false; });
}

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-demo");
    const data = DEMOS[key];
    if (!data) return;

    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    if (beforeImg) beforeImg.src = data.before;
    if (afterImg) afterImg.src = data.after;
    if (afterBadge) afterBadge.textContent = data.badge;
    if (demoCaption) demoCaption.textContent = data.caption;
    setSplit(50);
  });
});

// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");
if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Subtle scroll reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}
