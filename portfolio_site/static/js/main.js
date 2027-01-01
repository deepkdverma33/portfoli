/* Navbar, Mobile Drawer, Filters, Modal, Testimonials Carousel, Contact Form & Toasts */
(function () {
  /* Toast Helper */
  const toastContainer = document.getElementById("toastContainer");
  const showToast = (message, type = "info") => {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.setAttribute("role", "status");
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 4500);
  };

  if (Array.isArray(window.__DJANGO_MESSAGES__)) {
    window.__DJANGO_MESSAGES__.forEach((m) => {
      showToast(m.text, m.tag.includes("error") ? "error" : "success");
    });
  }

  /* 1. Sticky Navbar & Back-to-Top */
  const header = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 480);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 2. Scroll-Spy Active Nav Highlight */
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* 3. Mobile Navigation Drawer */
  const menuToggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const backdrop = document.getElementById("mobileBackdrop");

  const setDrawer = (open) => {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (menuToggle) menuToggle.addEventListener("click", () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));
  if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  /* 4. Experience Timeline Filter & Expandable Highlights */
  const expFilters = document.querySelectorAll("[data-filter]");
  const expItems = document.querySelectorAll(".timeline-item[data-category]");
  expFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      expFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      expItems.forEach((item) => {
        const show = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  document.querySelectorAll(".expand-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const target = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", String(!expanded));
      if (target) target.hidden = expanded;
    });
  });

  /* 5. Achievements Filter & Modal */
  const achFilters = document.querySelectorAll("[data-ach-filter]");
  const achCards = document.querySelectorAll(".achievement-card[data-ach-category]");
  achFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.achFilter;
      achFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      achCards.forEach((card) => {
        const show = filter === "all" || card.dataset.achCategory === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  const modal = document.getElementById("achievementModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const achDataEl = document.getElementById("achievements-data");
  let achMap = {};
  if (achDataEl) {
    try {
      JSON.parse(achDataEl.textContent).forEach((item) => {
        achMap[String(item.id)] = item;
      });
    } catch (e) {
      achMap = {};
    }
  }

  const openModal = (id) => {
    const item = achMap[String(id)];
    if (!item || !modal) return;
    document.getElementById("modalCategory").textContent = item.category || "";
    document.getElementById("modalDate").textContent = item.date || "";
    document.getElementById("modalTitle").textContent = item.title || "";
    document.getElementById("modalMetric").textContent = item.metric || "";
    document.getElementById("modalStory").textContent = item.story || "";
    const img = document.getElementById("modalImage");
    if (item.image) {
      img.src = item.image;
      img.alt = item.title;
      img.hidden = false;
    } else {
      img.hidden = true;
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  achCards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.achId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.achId);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && !modal.hidden) closeModal();
      setDrawer(false);
    }
  });

  /* 6. Testimonials Carousel */
  const carousel = document.getElementById("testimonialCarousel");
  const track = document.getElementById("carouselTrack");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  const dotsWrap = document.getElementById("carouselDots");

  if (carousel && track && track.children.length > 0) {
    const total = track.children.length;
    let index = 0;
    let timer = null;

    const dots = [];
    if (dotsWrap) {
      for (let i = 0; i < total; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    }

    const goTo = (nextIdx) => {
      index = (nextIdx + total) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
    };

    const startAuto = () => {
      stopAuto();
      if (total > 1) {
        timer = setInterval(() => goTo(index + 1), 6000);
      }
    };
    const stopAuto = () => {
      if (timer) clearInterval(timer);
    };

    if (prevBtn) prevBtn.addEventListener("click", () => goTo(index - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(index + 1));

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);

    let touchStartX = 0;
    carousel.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carousel.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        goTo(diff > 0 ? index - 1 : index + 1);
      }
    }, { passive: true });

    goTo(0);
    startAuto();
  }

  /* 7. AJAX Contact Form Submission */
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("contactSubmitBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      contactForm.querySelectorAll("[data-error-for]").forEach((el) => {
        el.textContent = "";
      });

      const labelEl = submitBtn ? submitBtn.querySelector(".btn-label") : null;
      const originalLabel = labelEl ? labelEl.textContent : "Send Message";
      if (submitBtn) submitBtn.disabled = true;
      if (labelEl) labelEl.textContent = "Sending...";

      try {
        const res = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json",
          },
        });
        const data = await res.json();

        if (res.ok && data.ok) {
          contactForm.reset();
          showToast(data.message || "Message sent successfully!", "success");
        } else {
          if (data.errors) {
            Object.entries(data.errors).forEach(([field, msgs]) => {
              const target = contactForm.querySelector(`[data-error-for="${field}"]`);
              if (target) target.textContent = msgs.join(" ");
            });
          }
          showToast(data.message || "Please check your form details.", "error");
        }
      } catch (err) {
        showToast("Network error — please try again.", "error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (labelEl) labelEl.textContent = originalLabel;
      }
    });
  }
})();
