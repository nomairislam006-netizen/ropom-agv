/**
 * Portfolio Main Script — Multi-Page Architecture
 * Handles shared navigation, skills rendering, project filtering/modal,
 * and contact clipboard/form interactions.
 */
(() => {
  "use strict";

  const currentYearEl = document.getElementById("currentYear");
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ========================================================================
     Shared Navigation & Active Page Detection
     ======================================================================== */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  const currentFile = (() => {
    const segment = window.location.pathname.split("/").pop();
    return segment && segment.length > 0 ? segment : "index.html";
  })();

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const isMatch = href === currentFile;
    link.classList.toggle("is-active", isMatch);
    if (isMatch) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const setMenuState = (isOpen) => {
    if (!navToggle || !navMenu) return;
    navToggle.classList.toggle("is-open", isOpen);
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      setMenuState(!navMenu.classList.contains("is-open"));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuState(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        event.target instanceof Node &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuState(false);
      }
    });
  }

  /* ========================================================================
     Shared Tag Helper & Data Source
     ======================================================================== */
  const data = window.PORTFOLIO_DATA;

  const createTagList = (items) => {
    const ul = document.createElement("ul");
    ul.className = "tag-list";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "tag-pill";
      li.textContent = item;
      ul.appendChild(li);
    });
    return ul;
  };

  /* ========================================================================
     Skills Page (skills.html)
     ======================================================================== */
  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid && data && Array.isArray(data.SKILLS)) {
    skillsGrid.innerHTML = "";
    data.SKILLS.forEach((skill) => {
      const row = document.createElement("article");
      row.className = "skill-row";

      const indexEl = document.createElement("span");
      indexEl.className = "skill-row__index";
      indexEl.textContent = skill.index;

      const headingWrap = document.createElement("div");
      const catEl = document.createElement("span");
      catEl.className = "skill-row__cat";
      catEl.textContent = skill.category || "";

      const titleEl = document.createElement("h2");
      titleEl.className = "skill-row__title";
      titleEl.textContent = skill.title;
      headingWrap.append(catEl, titleEl);

      const summaryEl = document.createElement("p");
      summaryEl.className = "skill-row__summary";
      summaryEl.textContent = skill.summary;

      row.append(indexEl, headingWrap, summaryEl, createTagList(skill.tags || []));
      skillsGrid.appendChild(row);
    });
  }

  /* ========================================================================
     Projects Page & Detail Modal (projects.html)
     ======================================================================== */
  const projectFilters = document.getElementById("projectFilters");
  const projectsGrid = document.getElementById("projectsGrid");
  const projectsCount = document.getElementById("projectsCount");
  const modal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalIndex = document.getElementById("modalIndex");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalStack = document.getElementById("modalStack");
  const modalActions = document.getElementById("modalActions");

  if (projectsGrid && data && Array.isArray(data.PROJECTS)) {
    let activeCategory = "All";
    let lastFocusedTrigger = null;

    const closeProjectModal = () => {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
    };

    const openProjectModal = (project, triggerEl) => {
      if (!modal || !project) return;
      lastFocusedTrigger = triggerEl || null;

      if (modalIndex) modalIndex.textContent = project.index;
      if (modalCategory) modalCategory.textContent = project.category;
      if (modalTitle) modalTitle.textContent = project.title;
      if (modalDescription) modalDescription.textContent = project.description;

      if (modalStack) {
        modalStack.innerHTML = "";
        (project.stack || []).forEach((tech) => {
          const li = document.createElement("li");
          li.className = "tag-pill";
          li.textContent = tech;
          modalStack.appendChild(li);
        });
      }

      if (modalActions) {
        modalActions.innerHTML = "";
        if (project.liveUrl) {
          const liveBtn = document.createElement("a");
          liveBtn.href = project.liveUrl;
          liveBtn.target = "_blank";
          liveBtn.rel = "noopener noreferrer";
          liveBtn.className = "btn btn-primary";
          liveBtn.textContent = "Visit Live Site ↗";
          modalActions.appendChild(liveBtn);
        }
        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "btn btn-secondary";
        closeBtn.textContent = "Close";
        closeBtn.addEventListener("click", closeProjectModal);
        modalActions.appendChild(closeBtn);
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (modalCloseBtn) modalCloseBtn.focus();
    };

    const renderProjects = () => {
      projectsGrid.innerHTML = "";

      const filtered =
        activeCategory === "All"
          ? data.PROJECTS
          : data.PROJECTS.filter((project) => project.category === activeCategory);

      if (projectsCount) {
        const label = filtered.length === 1 ? "project" : "projects";
        projectsCount.textContent = `Showing ${filtered.length} ${label}`;
      }

      filtered.forEach((project) => {
        const frame = document.createElement("article");
        frame.className = "project-frame";

        const bar = document.createElement("div");
        bar.className = "project-frame__bar";

        const dots = document.createElement("div");
        dots.className = "project-frame__dots";
        dots.setAttribute("aria-hidden", "true");
        for (let i = 0; i < 3; i += 1) {
          const dot = document.createElement("span");
          dot.className = `project-frame__dot${i === 0 && project.liveUrl ? " project-frame__dot--live" : ""}`;
          dots.appendChild(dot);
        }

        const badgeEl = document.createElement("span");
        badgeEl.className = "project-badge";
        badgeEl.textContent = project.category;

        bar.append(dots, badgeEl);

        const banner = document.createElement("div");
        banner.className = `project-frame__banner${project.liveUrl ? " project-frame__banner--featured" : ""}`;

        const watermark = document.createElement("span");
        watermark.className = "project-frame__watermark";
        watermark.textContent = project.index;

        const statusLabel = document.createElement("span");
        statusLabel.className = "index-num";
        statusLabel.textContent = project.liveUrl ? "DEPLOYED LIVE" : "SYSTEM BUILD";

        banner.append(watermark, statusLabel);

        const body = document.createElement("div");
        body.className = "project-frame__body";

        const titleEl = document.createElement("h2");
        titleEl.className = "project-frame__title";
        titleEl.textContent = project.title;

        const summaryEl = document.createElement("p");
        summaryEl.className = "project-frame__summary";
        summaryEl.textContent = project.summary;

        const footer = document.createElement("div");
        footer.className = "project-frame__footer";

        const detailBtn = document.createElement("button");
        detailBtn.type = "button";
        detailBtn.className = "project-detail-btn";
        detailBtn.textContent = "View Details";
        detailBtn.addEventListener("click", () => openProjectModal(project, detailBtn));

        footer.appendChild(detailBtn);

        if (project.liveUrl) {
          const liveLink = document.createElement("a");
          liveLink.href = project.liveUrl;
          liveLink.target = "_blank";
          liveLink.rel = "noopener noreferrer";
          liveLink.className = "project-live-link";
          liveLink.textContent = "Live Site ↗";
          footer.appendChild(liveLink);
        }

        body.append(titleEl, summaryEl, createTagList(project.stack || []), footer);
        frame.append(bar, banner, body);
        projectsGrid.appendChild(frame);
      });
    };

    const renderFilters = () => {
      if (!projectFilters || !Array.isArray(data.PROJECT_CATEGORIES)) return;
      projectFilters.innerHTML = "";

      data.PROJECT_CATEGORIES.forEach((category) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filter-pill${category === activeCategory ? " is-active" : ""}`;
        btn.textContent = category;
        btn.setAttribute("aria-pressed", String(category === activeCategory));

        btn.addEventListener("click", () => {
          activeCategory = category;
          renderFilters();
          renderProjects();
        });

        projectFilters.appendChild(btn);
      });
    };

    if (modal) {
      if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeProjectModal);
      }

      modal.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.hasAttribute("data-modal-close")) {
          closeProjectModal();
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
          closeProjectModal();
        }
      });
    }

    renderFilters();
    renderProjects();
  }

  /* ========================================================================
     Contact Page: Clipboard Copy, Toast Feedback & Form Fallback (contact.html)
     ======================================================================== */
  const toastEl = document.getElementById("toastNotification");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  };

  const copyTextToClipboard = async (value) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(value);
      return true;
    }

    const tempInput = document.createElement("textarea");
    tempInput.value = value;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);
    tempInput.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(tempInput);
    return copied;
  };

  const copyButtons = document.querySelectorAll("[data-copy-value]");
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy-value");
      const label = btn.getAttribute("data-copy-label") || "Value";
      if (!value) return;

      try {
        await copyTextToClipboard(value);
        showToast(`${label} copied to clipboard!`);
      } catch {
        showToast(`Could not copy ${label.toLowerCase()}.`);
      }
    });
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      const action = contactForm.getAttribute("action") || "";
      if (!action.startsWith("mailto:")) {
        return; // Allow Formspree / Web3Forms to submit natively when configured
      }

      event.preventDefault();
      const name = (document.getElementById("contactName")?.value || "").trim();
      const email = (document.getElementById("contactEmail")?.value || "").trim();
      const subject = (document.getElementById("contactSubject")?.value || "").trim();
      const message = (document.getElementById("contactMessage")?.value || "").trim();

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      window.location.href = `${action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast("Opening your email client...");
      contactForm.reset();
    });
  }
})();
