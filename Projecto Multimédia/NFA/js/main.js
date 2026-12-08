/* ==========================================================================
   NFA — Interatividade e Animações (js/main.js)
   Menu, header adaptativo, partículas, contadores, scroll reveal, modais, tabs e quiz
   ========================================================================== */

(function () {
  "use strict";

  var DATA = window.NFA_DATA || {
    areas: [],
    questions: [],
    facts: [],
    scenes: [],
    galleryImages: []
  };

  var REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ícones SVG Reutilizáveis ---------- */
  var ICONS = {
    arrow: '<path d="M4 12h15M13 5l7 7-7 7" />',
    atom:
      '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />' +
      '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />' +
      '<circle cx="12" cy="12" r="1.5" />',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" />',
    phone:
      '<path d="m5 3 4 1 1 5-3 2a15 15 0 0 0 6 6l2-3 5 1 1 4c-5 6-23-12-16-16Z" />',
    soundOn:
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />' +
      '<path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />',
    soundOff:
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />' +
      '<path d="m22 9-6 6M16 9l6 6" />'
  };

  function icon(name, size) {
    size = size || 20;
    return (
      '<svg width="' +
      size +
      '" height="' +
      size +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ICONS[name] +
      "</svg>"
    );
  }

  /* ==========================================================================
     1. Header Inteligente (transparente sobre o hero, blur > 40px, auto-hide)
     ========================================================================== */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var lastY = window.scrollY || 0;
    var ticking = false;

    function updateHeader() {
      var y = window.scrollY || 0;
      header.classList.toggle("is-scrolled", y > 40);

      var nav = document.querySelector(".navigation");
      var menuOpen = nav && nav.classList.contains("mobile-open");

      if (!menuOpen && y > 140 && y > lastY + 6) {
        header.classList.add("is-hidden");
      } else if (y < lastY - 6 || y <= 80) {
        header.classList.remove("is-hidden");
      }

      lastY = y;
      ticking = false;
    }

    updateHeader();
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          requestAnimationFrame(updateHeader);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ==========================================================================
     2. Menu de Navegação (Dropdowns Hover Desktop + Toque Mobile + Hambúrguer)
     ========================================================================== */
  var navItems = document.querySelectorAll(".nav-item");
  var navigation = document.querySelector(".navigation");
  var mobileToggle = document.querySelector(".mobile-toggle");

  function closeDropdowns(except) {
    navItems.forEach(function (item) {
      if (item === except) return;
      var dd = item.querySelector(".dropdown");
      var ch = item.querySelector(".nav-chevron");
      if (!dd || !ch) return;
      dd.classList.remove("is-open");
      dd.hidden = true;
      ch.setAttribute("aria-expanded", "false");
    });
  }

  function openDropdown(item) {
    var dd = item.querySelector(".dropdown");
    var ch = item.querySelector(".nav-chevron");
    if (!dd || !ch) return;
    closeDropdowns(item);
    dd.hidden = false;
    requestAnimationFrame(function () {
      dd.classList.add("is-open");
    });
    ch.setAttribute("aria-expanded", "true");
  }

  function closeMobileMenu() {
    if (!navigation || !mobileToggle) return;
    navigation.classList.remove("mobile-open");
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileToggle.setAttribute("aria-label", "Abrir navegação");
  }

  function initNavigation() {
    var desktopMQ = window.matchMedia("(min-width: 769px)");

    navItems.forEach(function (item) {
      var dd = item.querySelector(".dropdown");
      var ch = item.querySelector(".nav-chevron");
      if (!dd || !ch) return;

      item.addEventListener("mouseenter", function () {
        if (!desktopMQ.matches) return;
        openDropdown(item);
      });

      item.addEventListener("mouseleave", function () {
        if (!desktopMQ.matches) return;
        dd.classList.remove("is-open");
        dd.hidden = true;
        ch.setAttribute("aria-expanded", "false");
      });

      ch.addEventListener("click", function () {
        var willOpen = dd.hidden;
        if (willOpen) {
          openDropdown(item);
        } else {
          dd.classList.remove("is-open");
          dd.hidden = true;
          ch.setAttribute("aria-expanded", "false");
        }
      });

      /* Suporte a teclado no dropdown */
      item.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          closeDropdowns();
          ch.focus();
        }
      });
    });

    if (mobileToggle && navigation) {
      mobileToggle.addEventListener("click", function () {
        var isOpen = navigation.classList.toggle("mobile-open");
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
        mobileToggle.setAttribute(
          "aria-label",
          isOpen ? "Fechar navegação" : "Abrir navegação"
        );
      });
    }

    document.querySelectorAll(".navigation a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (
          link.hash &&
          link.pathname === location.pathname &&
          link.hash === location.hash
        ) {
          setTimeout(handleHash, 0);
        }
        closeMobileMenu();
        closeDropdowns();
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-item")) {
        closeDropdowns();
      }
    });
  }

  /* ==========================================================================
     3. Partículas do Hero em <canvas> + Parallax Leve no Scroll
     ========================================================================== */
  function initHeroEffects() {
    var hero = document.querySelector(".hero");
    var canvas = document.getElementById("hero-particles");
    var heroWrap = document.querySelector(".hero-media-wrap");

    if (!hero) return;

    var scrollYOffset = 0;
    var targetMouseX = 0;
    var targetMouseY = 0;
    var mouseX = 0;
    var mouseY = 0;
    var pointerActive = false;
    var pointerX = 0;
    var pointerY = 0;

    /* Parallax suave no scroll + resposta subtil ao ponteiro no fundo tecnológico */
    if (heroWrap && !REDUCED_MOTION) {
      var pTicking = false;
      window.addEventListener(
        "scroll",
        function () {
          if (pTicking) return;
          requestAnimationFrame(function () {
            var y = window.scrollY || 0;
            if (y <= hero.offsetHeight + 120) {
              scrollYOffset = y * 0.16;
            }
            pTicking = false;
          });
          pTicking = true;
        },
        { passive: true }
      );

      hero.addEventListener("pointermove", function (e) {
        var rect = hero.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        pointerActive = true;
        targetMouseX = ((pointerX / rect.width) - 0.5) * -18;
        targetMouseY = ((pointerY / rect.height) - 0.5) * -14;
      });

      hero.addEventListener("pointerleave", function () {
        pointerActive = false;
        targetMouseX = 0;
        targetMouseY = 0;
      });
    }

    if (!canvas || REDUCED_MOTION) return;

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var particles = [];
    var rafId = null;
    var paused = document.hidden;

    function createParticles() {
      var count = width < 640 ? 24 : 48;
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 2.2 + 0.9,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.32,
          alpha: Math.random() * 0.5 + 0.3,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function tick(now) {
      if (paused) return;

      /* Interpolação suave do parallax do fundo */
      if (heroWrap) {
        mouseX += (targetMouseX - mouseX) * 0.06;
        mouseY += (targetMouseY - mouseY) * 0.06;
        heroWrap.style.transform =
          "translate3d(" +
          mouseX.toFixed(1) +
          "px, " +
          (scrollYOffset + mouseY).toFixed(1) +
          "px, 0)";
      }

      ctx.clearRect(0, 0, width, height);
      var t = (now || 0) * 0.002;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        var pulse = 0.72 + 0.28 * Math.sin(t + p.phase);

        /* Halo luminoso nano */
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(50, 187, 255, " + (p.alpha * 0.18 * pulse).toFixed(3) + ")";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(126, 232, 255, " + (p.alpha * pulse).toFixed(3) + ")";
        ctx.fill();

        /* Ligações moleculares entre partículas próximas */
        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var dist = dx * dx + dy * dy;
          if (dist < 15000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              "rgba(50, 187, 255, " + (0.18 * (1 - dist / 15000)).toFixed(3) + ")";
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        /* Ligação interativa ao cursor */
        if (pointerActive) {
          var mdx = p.x - pointerX;
          var mdy = p.y - pointerY;
          var mdist = mdx * mdx + mdy * mdy;
          if (mdist < 26000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointerX, pointerY);
            ctx.strokeStyle =
              "rgba(126, 232, 255, " + (0.28 * (1 - mdist / 26000)).toFixed(3) + ")";
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    resize();
    if (!paused) rafId = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () {
      paused = document.hidden;
      if (paused && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!paused && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    });
  }

  /* ==========================================================================
     4. Contadores Animados & Reveal no Scroll (IntersectionObserver)
     ========================================================================== */
  function animateCounter(el) {
    var target = Number(el.dataset.count);
    if (isNaN(target) || REDUCED_MOTION) {
      el.textContent = String(target);
      return;
    }
    var start = 0;
    var duration = 900;
    var startTime = performance.now();

    function step(now) {
      var progress = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(start + (target - start) * eased);
      el.textContent = String(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(step);
  }

  function initObservers() {
    var revealEls = document.querySelectorAll("[data-reveal]");
    var counterEls = document.querySelectorAll("[data-count]");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      counterEls.forEach(function (el) {
        el.textContent = el.dataset.count;
      });
      return;
    }

    var revealObs = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });

    var countObs = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counterEls.forEach(function (el) {
      countObs.observe(el);
    });
  }

  /* ==========================================================================
     5. Glow nos Cartões (--x, --y) e Efeito Magnético Subtil nos Botões
     ========================================================================== */
  function initPointerEffects() {
    if (REDUCED_MOTION) return;
    var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    document.querySelectorAll(".area-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--x", e.clientX - rect.left + "px");
        card.style.setProperty("--y", e.clientY - rect.top + "px");
      });
    });

    document.querySelectorAll(".button.primary, .contact-button").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var rect = btn.getBoundingClientRect();
        var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
        var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
        btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ==========================================================================
     6. Modal & Lightbox Acessível (Focus Trap, ESC, Retorno de Foco)
     ========================================================================== */
  var backdrop = document.querySelector(".modal-backdrop");
  var modal = backdrop ? backdrop.querySelector(".modal") : null;
  var modalContent = backdrop ? backdrop.querySelector(".modal-content") : null;
  var lastFocusedEl = null;

  function getFocusableElements(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openModal(html, label, extraClass) {
    if (!backdrop || !modal || !modalContent) return;
    lastFocusedEl = document.activeElement;

    modalContent.innerHTML = html;
    modal.className = "modal" + (extraClass ? " " + extraClass : "");
    modal.setAttribute("aria-label", label);
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(function () {
      backdrop.classList.add("is-open");
    });

    var closeBtn = backdrop.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!backdrop || backdrop.hidden) return;
    if (modalContent) {
      modalContent.querySelectorAll("video").forEach(function (v) {
        v.pause();
      });
    }
    backdrop.classList.remove("is-open");

    var delay = REDUCED_MOTION ? 0 : 220;
    setTimeout(function () {
      backdrop.hidden = true;
      if (modalContent) modalContent.innerHTML = "";
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
        lastFocusedEl = null;
      }
    }, delay);
  }

  function initModals() {
    if (!backdrop) return;

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal();
    });

    var closeBtn = backdrop.querySelector(".modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!backdrop.hidden) closeModal();
        closeDropdowns();
        closeMobileMenu();
      }

      /* Focus trap dentro do modal */
      if (e.key === "Tab" && !backdrop.hidden && modal) {
        var focusables = getFocusableElements(modal);
        if (focusables.length === 0) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    document.querySelectorAll("[data-area]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openArea(Number(btn.dataset.area));
      });
    });

    document.querySelectorAll("[data-image]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openImage(btn.dataset.image, btn.dataset.title);
      });
    });

    document.querySelectorAll('[data-open="contact"]').forEach(function (btn) {
      btn.addEventListener("click", openContact);
    });

    document.querySelectorAll('[data-open="video"]').forEach(function (btn) {
      btn.addEventListener("click", openVideo);
    });

    document.querySelectorAll('[data-open="nfa-video"]').forEach(function (btn) {
      btn.addEventListener("click", openNfaVideo);
    });

    document.querySelectorAll('[data-scroll-play="nfa-reel"]').forEach(function (link) {
      link.addEventListener("click", function () {
        var vid = document.getElementById("nfa-intro-video");
        if (vid) {
          setTimeout(function () {
            vid.focus({ preventScroll: true });
            var p = vid.play();
            if (p && typeof p.catch === "function") p.catch(function () {});
          }, 450);
        }
      });
    });
  }

  function openArea(index) {
    var area = DATA.areas[index];
    if (!area) return;
    var list = area.benefits
      .map(function (b) {
        return "<li><span>+</span>" + b + "</li>";
      })
      .join("");
    openModal(
      '<div class="modal-cover"><img src="' +
        area.image +
        '" alt="' +
        area.title +
        '" /></div>' +
        '<div class="modal-body">' +
        '<span class="eyebrow">' +
        area.tag +
        "</span>" +
        "<h2>" +
        area.title +
        "</h2>" +
        "<p>" +
        area.detail +
        "</p>" +
        "<h4>Possibilidades que fazem a diferença</h4>" +
        "<ul>" +
        list +
        "</ul>" +
        '<a class="text-link" href="galeria.html#curiosidades">Continue a descobrir ' +
        icon("arrow") +
        "</a>" +
        "</div>",
      area.title
    );
  }

  function openContact() {
    openModal(
      '<div class="modal-body contact-modal">' +
        '<span class="contact-symbol">' +
        icon("mail", 30) +
        "</span>" +
        '<span class="eyebrow">O FUTURO COMEÇA COM UMA CONVERSA</span>' +
        "<h2>Vamos criar<br /><span>novas possibilidades?</span></h2>" +
        "<p>Tem uma ideia, uma pergunta ou vontade de colaborar? Gostaríamos de ouvir a sua perspetiva.</p>" +
        '<a class="contact-option" href="mailto:nanotecnologiadeafrica@gmail.com">' +
        icon("mail") +
        "<span><small>ESCREVA-NOS</small>nanotecnologiadeafrica@gmail.com</span>" +
        icon("arrow") +
        "</a>" +
        '<a class="contact-option" href="tel:+244943416995">' +
        icon("phone") +
        "<span><small>FALE CONNOSCO</small>+244 943 416 995</span>" +
        icon("arrow") +
        "</a>" +
        '<p class="contact-footnote">Juntos, aproximamos a ciência de quem mais precisa dela.</p>' +
        "</div>",
      "Contacte a NFA"
    );
  }

  function openImage(src, title) {
    openModal(
      '<img src="' + src + '" alt="' + title + '" /><h3>' + title + "</h3>",
      title,
      "image-modal"
    );
  }

  function openVideo() {
    var scenes = DATA.scenes;
    if (!scenes.length) return;
    var scene = 0;

    function render() {
      var s = scenes[scene];
      var dots = scenes
        .map(function (_, i) {
          return (
            '<button type="button" aria-label="Cena ' +
            (i + 1) +
            '" data-scene="' +
            i +
            '"' +
            (i === scene ? ' class="active"' : "") +
            "></button>"
          );
        })
        .join("");

      modalContent.innerHTML =
        '<div class="nano-presentation">' +
        '<div class="presentation-atom">' +
        icon("atom", 108) +
        "</div>" +
        '<span class="eyebrow">' +
        s.label +
        "</span>" +
        "<h2>" +
        s.title +
        "</h2>" +
        "<p>" +
        s.text +
        "</p>" +
        '<div class="presentation-controls">' +
        '<button type="button" data-prev' +
        (scene === 0 ? " disabled" : "") +
        ">Anterior</button>" +
        "<div>" +
        dots +
        "</div>" +
        '<button type="button" data-next>' +
        (scene === scenes.length - 1 ? "Recomeçar" : "Seguinte") +
        icon("arrow", 16) +
        "</button>" +
        "</div>" +
        "<small>Introdução visual interativa · Storyboard NFA</small>" +
        "</div>";

      modalContent.querySelector("[data-prev]").onclick = function () {
        scene--;
        render();
      };
      modalContent.querySelector("[data-next]").onclick = function () {
        scene = (scene + 1) % scenes.length;
        render();
      };
      modalContent.querySelectorAll("[data-scene]").forEach(function (b) {
        b.onclick = function () {
          scene = Number(b.dataset.scene);
          render();
        };
      });
    }

    openModal("", "Uma viagem ao mundo nano");
    render();
  }

  function openNfaVideo() {
    var videos = [
      {
        title: "Conheça a NFA — A ciência à escala nano em África",
        tag: "VÍDEO OFICIAL DA NFA · VERTICAL",
        desc: "Uma apresentação dinâmica sobre a iniciativa NFA e como a nanotecnologia pode transformar o futuro de África.",
        src: "media/nfa-reel-vertical.mp4",
        poster: "images/nano-hero.webp",
        vertical: true
      },
      {
        title: "NFA — Nanotecnologia na Medicina",
        tag: "VÍDEO EXPLICATIVO · MEDICINA",
        desc: "Descubra como partículas à escala nanométrica auxiliam no diagnóstico e no transporte direcionado de medicamentos.",
        src: "media/nfa-medicina.mp4",
        poster: "images/medicina.webp",
        vertical: false
      }
    ];
    var current = 0;

    function renderPlayer() {
      var v = videos[current];
      var buttons = videos
        .map(function (item, idx) {
          return (
            '<button type="button" data-vid-idx="' +
            idx +
            '" class="' +
            (idx === current ? "active" : "") +
            '">' +
            (idx === 0 ? "Vídeo 1 · Conheça a NFA (Vertical)" : "Vídeo 2 · Medicina") +
            "</button>"
          );
        })
        .join("");

      modalContent.innerHTML =
        '<div class="nfa-video-modal-body">' +
        '<span class="eyebrow" style="color: var(--color-cyan-bright)">' +
        v.tag +
        "</span>" +
        "<h2>" +
        v.title +
        "</h2>" +
        "<p>" +
        v.desc +
        "</p>" +
        '<div class="nfa-video-stage' +
        (v.vertical ? " is-vertical" : "") +
        '">' +
        '<video controls autoplay playsinline poster="' +
        v.poster +
        '">' +
        '<source src="' +
        v.src +
        '" type="video/mp4" />' +
        "O seu navegador não suporta a reprodução de vídeo HTML5." +
        "</video>" +
        "</div>" +
        '<div class="nfa-video-switcher">' +
        buttons +
        '<a class="button primary" href="galeria.html#videos" style="margin-left:auto;padding:9px 16px;font-size:0.78rem">Ir para a Galeria ' +
        icon("arrow", 15) +
        "</a>" +
        "</div>" +
        "</div>";

      modalContent.querySelectorAll("[data-vid-idx]").forEach(function (btn) {
        btn.onclick = function () {
          current = Number(btn.dataset.vidIdx);
          renderPlayer();
        };
      });
    }

    openModal("", "Conheça a NFA — Vídeo de Apresentação", "nfa-video-modal");
    renderPlayer();
  }

  /* ==========================================================================
     7. Separadores (Tabs com Indicador Deslizante + Pausa Automática de Vídeos)
     ========================================================================== */
  var tabsEl = document.querySelector(".tabs");

  function moveTabIndicator(activeBtn) {
    if (!tabsEl || !activeBtn) return;
    var indicator = tabsEl.querySelector(".tab-indicator");
    if (!indicator) {
      indicator = document.createElement("span");
      indicator.className = "tab-indicator";
      indicator.setAttribute("aria-hidden", "true");
      tabsEl.appendChild(indicator);
    }
    indicator.style.width = activeBtn.offsetWidth + "px";
    indicator.style.transform = "translateX(" + activeBtn.offsetLeft + "px)";
  }

  function pauseAllVideos() {
    document.querySelectorAll("video").forEach(function (vid) {
      if (!vid.paused) vid.pause();
    });
  }

  function showTab(name) {
    if (!tabsEl) return false;
    var activeBtn = null;

    tabsEl.querySelectorAll("[data-tab]").forEach(function (btn) {
      var isOn = btn.dataset.tab === name;
      if (isOn) activeBtn = btn;
      btn.classList.toggle("selected", isOn);
      btn.setAttribute("aria-selected", String(isOn));
    });

    if (!activeBtn) return false;

    pauseAllVideos();
    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      var match = panel.dataset.panel === name;
      panel.hidden = !match;
      panel.classList.toggle("is-active", match);
    });

    requestAnimationFrame(function () {
      moveTabIndicator(activeBtn);
    });

    return true;
  }

  function initTabs() {
    if (!tabsEl) return;
    var tabButtons = Array.prototype.slice.call(tabsEl.querySelectorAll("[data-tab]"));

    tabButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        showTab(btn.dataset.tab);
        history.replaceState(null, "", "#" + btn.dataset.tab);
      });

      /* Navegação por setas do teclado nos separadores */
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var dir = e.key === "ArrowRight" ? 1 : -1;
          var nextIdx = (idx + dir + tabButtons.length) % tabButtons.length;
          tabButtons[nextIdx].focus();
          tabButtons[nextIdx].click();
        }
      });
    });

    window.addEventListener("resize", function () {
      var selected = tabsEl.querySelector("[data-tab].selected");
      if (selected) moveTabIndicator(selected);
    });
  }

  /* ==========================================================================
     8. Quiz Interativo (Som opcional Web Audio, Progresso, Pop/Shake)
     ========================================================================== */
  var quizPanel = document.getElementById("quiz-panel");
  var quizState = { q: 0, answer: null, score: 0, finished: false, sound: true };

  function playFeedbackTone(isCorrect) {
    if (!quizState.sound || REDUCED_MOTION) return;
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      var ctx = new AudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(isCorrect ? 523.25 : 220, ctx.currentTime);
      if (isCorrect) {
        osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.12);
      } else {
        osc.frequency.exponentialRampToValueAtTime(175, ctx.currentTime + 0.14);
      }
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.23);
    } catch (err) {
      /* Ignora erro se bloqueado pelo navegador */
    }
  }

  function renderQuiz() {
    if (!quizPanel || !DATA.questions.length) return;
    var questions = DATA.questions;

    var headerRow =
      '<div class="quiz-header-row">' +
      '<div class="quiz-icon">' +
      icon("atom", 32) +
      "</div>" +
      '<button type="button" class="quiz-sound-toggle" data-sound-toggle aria-pressed="' +
      String(quizState.sound) +
      '">' +
      icon(quizState.sound ? "soundOn" : "soundOff", 16) +
      "<span>Som: " +
      (quizState.sound ? "Ligado" : "Desligado") +
      "</span></button>" +
      "</div>";

    if (quizState.finished) {
      var pct = Math.round((quizState.score / questions.length) * 100);
      var headline =
        quizState.score === questions.length
          ? "Uma mente à frente do seu tempo!"
          : quizState.score >= 3
          ? "Excelente progresso no mundo nano!"
          : "Cada descoberta é um novo começo.";

      quizPanel.innerHTML =
        '<div class="quiz-result-enter">' +
        headerRow +
        '<span class="eyebrow">DESAFIO CONCLUÍDO · ' +
        pct +
        "% DE ACERTOS</span>" +
        "<h2>" +
        headline +
        "</h2>" +
        "<p>Acertou <strong>" +
        quizState.score +
        "</strong> de <strong>" +
        questions.length +
        "</strong> perguntas. Continue a explorar como a nanotecnologia pode transformar África!</p>" +
        '<button type="button" class="button primary" data-restart>Tentar novamente ' +
        icon("arrow") +
        "</button>" +
        "</div>";

      quizPanel.querySelector("[data-restart]").onclick = function () {
        quizState = {
          q: 0,
          answer: null,
          score: 0,
          finished: false,
          sound: quizState.sound
        };
        renderQuiz();
      };
      bindSoundToggle();
      return;
    }

    var current = questions[quizState.q];
    var answered = quizState.answer !== null;

    var optionsHtml = current.options
      .map(function (opt, i) {
        var cls = "";
        if (answered) {
          cls =
            i === current.answer
              ? "correct"
              : i === quizState.answer
              ? "incorrect"
              : "";
        }
        return (
          '<button type="button" data-option="' +
          i +
          '" class="' +
          cls +
          '"' +
          (answered ? " disabled" : "") +
          "><span>" +
          String.fromCharCode(65 + i) +
          "</span>" +
          opt +
          "</button>"
        );
      })
      .join("");

    var progressPct = ((quizState.q + (answered ? 1 : 0)) / questions.length) * 100;

    var html =
      headerRow +
      '<span class="eyebrow">QUIZ · PERGUNTA ' +
      (quizState.q + 1) +
      " DE " +
      questions.length +
      "</span>" +
      '<div class="progress" role="progressbar" aria-valuenow="' +
      Math.round(progressPct) +
      '" aria-valuemin="0" aria-valuemax="100"><i style="width:' +
      Math.max(12, progressPct) +
      '%"></i></div>' +
      "<h2>" +
      current.question +
      "</h2>" +
      '<div class="answers">' +
      optionsHtml +
      "</div>";

    if (answered) {
      var isLast = quizState.q === questions.length - 1;
      html +=
        '<div class="quiz-feedback">' +
        "<p><strong>" +
        (quizState.answer === current.answer
          ? "Muito bem! "
          : "Vamos descobrir juntos. ") +
        "</strong>" +
        current.info +
        "</p>" +
        '<button type="button" class="button primary" data-next>' +
        (isLast ? "Ver resultado" : "Próxima pergunta") +
        icon("arrow") +
        "</button></div>";
    }

    quizPanel.innerHTML = html;

    quizPanel.querySelectorAll("[data-option]").forEach(function (btn) {
      btn.onclick = function () {
        var picked = Number(btn.dataset.option);
        quizState.answer = picked;
        var ok = picked === current.answer;
        if (ok) quizState.score++;
        playFeedbackTone(ok);
        renderQuiz();
      };
    });

    var nextBtn = quizPanel.querySelector("[data-next]");
    if (nextBtn) {
      nextBtn.onclick = function () {
        if (quizState.q === questions.length - 1) {
          quizState.finished = true;
        } else {
          quizState.q++;
        }
        quizState.answer = null;
        renderQuiz();
      };
    }

    bindSoundToggle();
  }

  function bindSoundToggle() {
    var btn = quizPanel.querySelector("[data-sound-toggle]");
    if (btn) {
      btn.onclick = function () {
        quizState.sound = !quizState.sound;
        renderQuiz();
      };
    }
  }

  /* ==========================================================================
     9. Renderização Dinâmica de Curiosidades & Galeria de Imagens a partir de data.js
     ========================================================================== */
  function hydrateDynamicContainers() {
    var factsGrid = document.getElementById("facts-grid");
    if (factsGrid && DATA.facts.length) {
      factsGrid.innerHTML = DATA.facts
        .map(function (f, i) {
          return (
            '<article class="fact-card" data-reveal style="--reveal-index:' +
            i +
            '">' +
            "<span>" +
            f.number +
            "</span>" +
            "<h3>" +
            f.title +
            "</h3>" +
            "<p>" +
            f.text +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    var galleryGrid = document.getElementById("gallery-grid");
    if (galleryGrid && DATA.galleryImages.length) {
      galleryGrid.innerHTML = DATA.galleryImages
        .map(function (item, i) {
          return (
            '<button type="button" class="gallery-card" data-reveal style="--reveal-index:' +
            (i % 3) +
            '" data-image="' +
            item.src +
            '" data-title="' +
            item.title +
            '">' +
            '<img src="' +
            item.src +
            '" alt="' +
            item.title +
            '" loading="lazy" />' +
            "<span><small>" +
            item.tag +
            "</small><strong>" +
            item.title +
            "</strong>" +
            icon("arrow") +
            "</span>" +
            "</button>"
          );
        })
        .join("");
    }
  }

  /* ==========================================================================
     10. Navegação por Hash (#tab ou #area-1..5)
     ========================================================================== */
  function handleHash() {
    var hash = location.hash.replace("#", "");
    if (tabsEl) {
      if (!showTab(hash)) {
        showTab(tabsEl.dataset.default);
      } else {
        var top = tabsEl.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top: Math.max(0, top) });
      }
    }
    var match = hash.match(/^area-(\d)$/);
    if (match && DATA.areas[Number(match[1]) - 1]) {
      openArea(Number(match[1]) - 1);
    }
  }

  /* ==========================================================================
     Inicialização Global
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    hydrateDynamicContainers();
    initNavigation();
    initHeroEffects();
    initPointerEffects();
    initModals();
    initTabs();
    renderQuiz();
    handleHash();
    initHeader();
    initObservers();

    document.querySelectorAll(".year").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  });

  window.addEventListener("hashchange", handleHash);
})();
