function initPageLoader() {
  const loader = document.getElementById("preloader");
  const progressBar = document.getElementById("preloaderProgress");
  if (!loader || !progressBar || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.body.classList.add("is-loading");
  const startedAt = performance.now();
  let progress = 4;
  const timer = window.setInterval(() => {
    progress = Math.min(92, progress + Math.max(0.4, (92 - progress) * 0.08));
    progressBar.style.width = `${progress}%`;
  }, 40);

  function finishLoading() {
    window.clearInterval(timer);
    progressBar.style.width = "100%";
    const delay = Math.max(0, 420 - (performance.now() - startedAt));
    window.setTimeout(() => {
      document.body.classList.remove("is-loading");
      loader.addEventListener("transitionend", () => loader.remove(), { once: true });
      window.setTimeout(() => loader.remove(), 500);
    }, delay);
  }

  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, { once: true });
  }
}

function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  document.querySelectorAll(".skills-grid, .projects-grid, .timeline, .experience-list, .cert-grid").forEach((group) => {
    [...group.children]
      .filter((element) => element.classList.contains("reveal"))
      .forEach((element, index) => element.style.setProperty("--reveal-delay", `${Math.min(index * 70, 280)}ms`));
  });

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  elements.forEach((element) => observer.observe(element));
}

function initMotionEffects() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  initPageLoader();

  const pointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hero = document.querySelector(".hero");
  const portrait = document.querySelector(".portrait-shell");

  if (hero && pointerFine && !reducedMotion) {
    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
      hero.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);

      if (portrait) {
        const portraitBounds = portrait.getBoundingClientRect();
        const x = (event.clientX - portraitBounds.left) / portraitBounds.width - 0.5;
        const y = (event.clientY - portraitBounds.top) / portraitBounds.height - 0.5;
        portrait.style.setProperty("--portrait-rotate-x", `${-y * 7}deg`);
        portrait.style.setProperty("--portrait-rotate-y", `${x * 7}deg`);
      }
    });
    hero.addEventListener("pointerleave", () => {
      hero.style.setProperty("--spotlight-x", "50%");
      hero.style.setProperty("--spotlight-y", "45%");
      if (portrait) {
        portrait.style.setProperty("--portrait-rotate-x", "0deg");
        portrait.style.setProperty("--portrait-rotate-y", "0deg");
      }
    });
  }

  if (!pointerFine || reducedMotion) return;

  const cards = document.querySelectorAll(".skill-card, .project-card");
  cards.forEach((card) => {
    card.classList.add("tilt-card");
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--tilt-x", `${x * 5}deg`);
      card.style.setProperty("--tilt-y", `${-y * 5}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });

  document.querySelectorAll(".hero-actions .button, .nav-resume, .social-row a").forEach((button) => {
    button.classList.add("magnetic");
    button.addEventListener("pointermove", (event) => {
      const bounds = button.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
      const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
      button.style.setProperty("translate", `${x}px ${y}px`);
    });
    button.addEventListener("pointerleave", () => button.style.removeProperty("translate"));
  });

  const cursor = document.createElement("span");
  const cursorDot = document.createElement("span");
  cursor.className = "custom-cursor";
  cursorDot.className = "custom-cursor-dot";
  cursor.setAttribute("aria-hidden", "true");
  cursorDot.setAttribute("aria-hidden", "true");
  document.body.append(cursor, cursorDot);
  document.body.classList.add("has-custom-cursor");

  let cursorX = 0;
  let cursorY = 0;
  let targetX = 0;
  let targetY = 0;
  let cursorFrame = 0;
  function moveCursor() {
    cursorFrame = 0;
    cursorX += (targetX - cursorX) * 0.2;
    cursorY += (targetY - cursorY) * 0.2;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    cursorDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    if (Math.abs(targetX - cursorX) + Math.abs(targetY - cursorY) > 0.2) cursorFrame = window.requestAnimationFrame(moveCursor);
  }

  document.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!cursorFrame) cursorFrame = window.requestAnimationFrame(moveCursor);
  }, { passive: true });
  document.addEventListener("pointerover", (event) => {
    cursor.classList.toggle("is-interactive", Boolean(event.target.closest("a, button, input, textarea")));
  });
  document.addEventListener("pointerleave", () => {
    cursor.style.opacity = "0";
    cursorDot.style.opacity = "0";
  });
  document.addEventListener("pointerenter", () => {
    cursor.style.opacity = "";
    cursorDot.style.opacity = "";
  });
}
