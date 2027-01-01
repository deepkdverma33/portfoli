/* Hero Canvas Particles, Typing Display, Scroll Reveals, Counters & Timeline Line */
(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Preloader */
  const preloader = document.getElementById("preloader");
  if (preloader) {
    const hidePreloader = () => preloader.classList.add("is-done");
    window.addEventListener("load", () => setTimeout(hidePreloader, 260));
    setTimeout(hidePreloader, 850);
  }

  /* 2. Animated Typing / Rotating Role Display */
  const roleEl = document.getElementById("typedRole");
  const rolesNode = document.getElementById("roles-data");
  let roles = [
    "Dedicated Educator (8+ Years)",
    "Star Director & Business Leader",
    "Academic Mentor & Trainer",
  ];
  if (rolesNode) {
    try {
      const parsed = JSON.parse(rolesNode.textContent);
      if (Array.isArray(parsed) && parsed.length) roles = parsed;
    } catch (e) {
      // Keep default roles
    }
  }

  if (roleEl && roles.length) {
    if (prefersReduced) {
      roleEl.textContent = roles[0];
    } else {
      let roleIdx = 0;
      let charIdx = roles[0].length;
      let isDeleting = true;

      const tick = () => {
        const current = roles[roleIdx];
        if (isDeleting) {
          charIdx -= 1;
          roleEl.textContent = current.slice(0, charIdx);
        } else {
          charIdx += 1;
          roleEl.textContent = current.slice(0, charIdx);
        }

        let delay = isDeleting ? 34 : 62;
        if (!isDeleting && charIdx === current.length) {
          delay = 1900;
          isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          delay = 300;
        }
        setTimeout(tick, delay);
      };

      setTimeout(tick, 1800);
    }
  }

  /* 3. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || "0", 10);
            if (delay) {
              entry.target.style.transitionDelay = `${delay}ms`;
            }
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* 4. Animated Impact Counters */
  const statValues = document.querySelectorAll(".stat-value");
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target || "0", 10);
    if (prefersReduced || !target) {
      el.textContent = target.toLocaleString();
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString();
      }
    };
    requestAnimationFrame(step);
  };

  if (statValues.length) {
    if ("IntersectionObserver" in window) {
      const statObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      statValues.forEach((el) => statObs.observe(el));
    } else {
      statValues.forEach(animateCounter);
    }
  }

  /* 5. Skill Progress Bars */
  const skillFills = document.querySelectorAll(".skill-fill");
  if (skillFills.length) {
    const fillBar = (bar) => {
      bar.style.width = `${bar.dataset.width || 0}%`;
    };
    if (prefersReduced || !("IntersectionObserver" in window)) {
      skillFills.forEach(fillBar);
    } else {
      const skillObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              fillBar(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      skillFills.forEach((bar) => skillObs.observe(bar));
    }
  }

  /* 6. Scroll Progress Bar + Timeline Vertical Draw */
  const scrollProgress = document.getElementById("scrollProgress");
  const timeline = document.getElementById("experienceTimeline");
  const timelineProgress = document.getElementById("timelineProgress");

  const updateScrollEffects = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min((scrollTop / docHeight) * 100, 100)}%`;
    }

    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.65;
      const pct = Math.max(0, Math.min(100, ((viewportMid - rect.top) / rect.height) * 100));
      timelineProgress.style.height = `${pct}%`;
    }
  };
  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  updateScrollEffects();

  /* 7. Subtle Gold Particle Network Canvas in Hero */
  const canvas = document.getElementById("heroCanvas");
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const count = 34;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
    };

    const createParticles = () => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 2 + 1,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const dotColor = isDark ? "rgba(226, 185, 95, 0.42)" : "rgba(15, 41, 66, 0.22)";
      const lineColor = isDark ? "rgba(226, 185, 95, 0.08)" : "rgba(200, 155, 60, 0.14)";

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    draw();
    window.addEventListener("resize", () => {
      resize();
      createParticles();
    });
  }
})();
