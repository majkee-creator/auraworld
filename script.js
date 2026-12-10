const DEMOS = {
  japanese: {
    before: "assets/demo-japanese-before.jpg",
    after: "assets/demo-japanese-after.jpg",
    badge: "AFTER · AI-GENERATED INTERPRETATION",
    caption: "Ordinary living room transformed into a warm Japanese architectural interior (AI-generated still concept)."
  },
  future: {
    before: "assets/demo-future-before.jpg",
    after: "assets/demo-future-after.jpg",
    badge: "AFTER · IMAGINED 2150 FUTURE",
    caption: "Present-day environment reimagined as an imagined 2150 sustainable streetscape (AI-generated concept)."
  },
  history: {
    before: "assets/demo-history-before.jpg",
    after: "assets/demo-history-after.jpg",
    badge: "AFTER · AI HISTORICAL RECONSTRUCTION",
    caption: "Modern surroundings vs. AI-generated 1850 historical interpretation — clearly distinguished from verified photographs."
  },
  imaginative: {
    before: "assets/demo-imaginative-before.jpg",
    after: "assets/demo-imaginative-after.jpg",
    badge: "AFTER · AI-GENERATED TRANSFORMATION",
    caption: "Ordinary architecture transformed into an imaginative visual study (AI-generated still concept)."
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
