document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const backToTop = document.getElementById("backToTop");
  const toastRegion = document.getElementById("toastRegion");
  const scrollProgress = document.getElementById("scrollProgress");

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastRegion.appendChild(toast);
    window.setTimeout(() => toast.remove(), 4200);
  }

  function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", targetId);
    });
  });

  function updateScrollState() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 12);
    backToTop.classList.toggle("visible", scrollY > 500);
    if (scrollProgress) {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? scrollY / scrollableHeight : 0;
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    }

    let activeId = "home";
    document.querySelectorAll("main section[id]").forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 150) activeId = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  function typeRoles() {
    const roles = ["MCA Student", "Python Developer", "Web Developer", "Problem Solver"];
    const typedText = document.getElementById("typedText");
    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function tick() {
      const role = roles[roleIndex];
      typedText.textContent = role.slice(0, characterIndex);
      if (!deleting && characterIndex < role.length) {
        characterIndex++;
        window.setTimeout(tick, 95);
      } else if (!deleting && characterIndex === role.length) {
        deleting = true;
        window.setTimeout(tick, 1800);
      } else if (deleting && characterIndex > 0) {
        characterIndex--;
        window.setTimeout(tick, 45);
      } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(tick, 350);
      }
    }
    tick();
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid || !Array.isArray(portfolioProjects)) return;

    grid.innerHTML = portfolioProjects.map((project) => {
      const imageMarkup = project.image
        ? `<img src="${project.image}" alt="${project.name} project preview" loading="lazy" width="720" height="480" onerror="this.replaceWith(this.nextElementSibling)" />`
        : "";
      const fallback = `<div class="project-preview-placeholder" aria-hidden="true"><span>${project.name.split(" ").map((word) => word[0]).join("").slice(0, 3)}</span></div>`;
      const technologies = project.technologies.map((technology) => `<span>${technology}</span>`).join("");
      const demoLink = project.demo
        ? `<a class="primary" href="${project.demo}" target="_blank" rel="noopener">View Project</a>`
        : `<a class="primary" href="${project.repository}" target="_blank" rel="noopener">View Project</a>`;

      return `
        <article class="project-card reveal">
          <div class="project-preview">${imageMarkup}${fallback}</div>
          <div class="project-body">
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            <div class="tech-list" aria-label="Technology stack">${technologies}</div>
            <div class="project-actions">
              ${demoLink}
              <a href="${project.repository}" target="_blank" rel="noopener">GitHub Repository</a>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  function renderCertificates() {
    const grid = document.getElementById("certGrid");
    if (!grid) return;

    const certificates = [
      { file: "python certificate.pdf", title: "Python Certificate" },
      { file: "Operating-system.pdf", title: "Operating System" },
      { file: "officeMaster.pdf", title: "Microsoft Office Master" },
      { file: "Machine-Learning.JPG", title: "Machine Learning" },
      { file: "Extra-curicullum.pdf", title: "Extra-curricular Activities" },
      { file: "Data Analytics with Python & Power BI.pdf", title: "Data Analytics with Python & Power BI" },
      { file: "Data Analytics with Python & Power BI Virtual Internship.pdf", title: "Data Analytics with Python & Power BI Virtual Internship" },
      { file: "C++.pdf", title: "C++" },
      { file: "Accenture-data processing and analysis.pdf", title: "Accenture: Data Processing and Analysis" }
    ];

    grid.innerHTML = certificates.map((certificate) => {
      const extension = certificate.file.split(".").pop().toLowerCase();
      const badge = ["png", "jpg", "jpeg", "webp"].includes(extension) ? "IMG" : "PDF";
      const url = `assets/certificates/${encodeURIComponent(certificate.file)}`;
      return `
        <article class="cert-card reveal">
          <div class="cert-badge">${badge}</div>
          <div>
            <h3>${certificate.title}</h3>
            <a href="${url}" target="_blank" rel="noopener">View certificate →</a>
          </div>
        </article>`;
    }).join("");
  }

  function openResumeDialog() {
    const dialog = document.getElementById("resumeDialog");
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  document.getElementById("navResumeBtn").addEventListener("click", openResumeDialog);
  document.getElementById("heroResumeBtn").addEventListener("click", openResumeDialog);
  document.getElementById("resumeDialogClose").addEventListener("click", () => {
    document.getElementById("resumeDialog").close();
  });
  document.getElementById("resumeDialog").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });

  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    const fields = [
      { element: document.getElementById("name"), message: "Please enter your name." },
      { element: document.getElementById("email"), message: "Please enter a valid email address.", email: true },
      { element: document.getElementById("subject"), message: "Please enter a subject." },
      { element: document.getElementById("message"), message: "Please enter a message." }
    ];

    fields.forEach(({ element, message, email }) => {
      const wrapper = element.closest(".form-field");
      const error = wrapper.querySelector(".field-error");
      const value = element.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const invalid = !value || (email && !emailValid);
      wrapper.classList.toggle("invalid", invalid);
      error.textContent = invalid ? message : "";
      if (invalid) valid = false;
    });

    if (!valid) {
      showToast("Please complete the required fields.");
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const mailto = `mailto:vishalmali4315@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    showToast("Opening your email application.");
    window.location.href = mailto;
  });

  document.getElementById("currentYear").textContent = new Date().getFullYear();
  renderProjects();
  renderCertificates();
  typeRoles();
  initMotionEffects();
  initRevealAnimations();
  updateScrollState();
});
