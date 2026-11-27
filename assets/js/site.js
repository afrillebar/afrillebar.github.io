const menuToggle = document.querySelector(".menu-toggle");
const header = document.querySelector(".site-header");

const setMenu = (open) => {
  menuToggle.setAttribute("aria-expanded", String(open));
  header.classList.toggle("is-open", open);
};
menuToggle?.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
document.querySelectorAll(".menu a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const countUp = (element) => {
  const target = Number(element.dataset.count);
  // Years read as dates, so counting up from zero would look wrong.
  if (reduceMotion || target >= 1000) return;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / 1200, 1);
    element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) requestAnimationFrame(step);
  };
  element.textContent = "0";
  requestAnimationFrame(step);
};

document.querySelectorAll("[data-deck]").forEach((deck) => {
  const count = document.querySelector(`[data-deck-count="${deck.dataset.deck}"]`);
  const items = deck.children;
  if (!count || items.length < 2) return;
  const updateCount = () => {
    const step = items[1].offsetLeft - items[0].offsetLeft || 1;
    const index = Math.min(items.length, Math.round(deck.scrollLeft / step) + 1);
    count.textContent = index + " / " + items.length;
  };
  deck.addEventListener("scroll", updateCount, { passive: true });
  updateCount();
});

const hero = document.querySelector(".hero");
const moveGlow = (x, y) => {
  const box = hero.getBoundingClientRect();
  hero.style.setProperty("--mx", x - box.left + "px");
  hero.style.setProperty("--my", y - box.top + "px");
};
hero?.addEventListener("pointermove", (event) => moveGlow(event.clientX, event.clientY));
// Touch scrolling cancels pointer events, so follow the finger through touch events too.
const followTouch = (event) => moveGlow(event.touches[0].clientX, event.touches[0].clientY);
hero?.addEventListener("touchstart", followTouch, { passive: true });
hero?.addEventListener("touchmove", followTouch, { passive: true });
hero?.addEventListener("pointerleave", (event) => {
  if (event.pointerType !== "mouse") return;
  hero.style.removeProperty("--mx");
  hero.style.removeProperty("--my");
});

if (!reduceMotion) {
  const statements = [...document.querySelectorAll(".statement > span")].map((line) => {
    const words = line.textContent.trim().split(/\s+/);
    line.textContent = "";
    words.forEach((text, index) => {
      const word = document.createElement("span");
      word.className = "word";
      word.textContent = text;
      line.append(word, index < words.length - 1 ? " " : "");
    });
    return line;
  });

  let ticking = false;
  const paintWords = () => {
    ticking = false;
    statements.forEach((line) => {
      const box = line.getBoundingClientRect();
      // Fill starts when the block's top reaches 85% of the viewport and ends near 35%.
      const progress = Math.min(Math.max((innerHeight * .85 - box.top) / (innerHeight * .5 + box.height * .5), 0), 1);
      const words = line.querySelectorAll(".word");
      const lit = Math.round(progress * words.length);
      words.forEach((word, index) => word.classList.toggle("is-on", index < lit));
    });
  };
  const requestPaint = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(paintWords);
  };
  addEventListener("scroll", requestPaint, { passive: true });
  addEventListener("resize", requestPaint);
  paintWords();
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      entry.target.querySelectorAll("[data-count]").forEach(countUp);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
}
