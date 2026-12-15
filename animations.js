(function () {
  var reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  var isFinePointer =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.addEventListener("DOMContentLoaded", function () {
    // ---------------------------------------------------------
    // 1. INERTIA SCROLL-PROGRESS BAR (Damped Follow-Through)
    // ---------------------------------------------------------
    var isFullScreenApp = Boolean(
      document.querySelector(".main-workspace") || document.querySelector(".graph-workspace")
    );

    if (!isFullScreenApp) {
      var bar = document.createElement("div");
      bar.className = "prgyn-scroll-bar";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);

      var targetProgress = 0;
      var currentProgress = 0;
      var scrollRaf = null;

      function getDocProgress() {
        var docEl = document.documentElement;
        var scrollTop = window.pageYOffset || docEl.scrollTop || 0;
        var maxScroll = Math.max(0, docEl.scrollHeight - window.innerHeight);
        if (maxScroll <= 0) return 0;
        return Math.min(1, Math.max(0, scrollTop / maxScroll));
      }

      function animateScrollBar() {
        currentProgress += (targetProgress - currentProgress) * 0.14;
        if (Math.abs(targetProgress - currentProgress) < 0.0005) {
          currentProgress = targetProgress;
          bar.style.transform = "scaleX(" + currentProgress.toFixed(4) + ")";
          scrollRaf = null;
          return;
        }
        bar.style.transform = "scaleX(" + currentProgress.toFixed(4) + ")";
        scrollRaf = requestAnimationFrame(animateScrollBar);
      }

      window.addEventListener(
        "scroll",
        function () {
          targetProgress = getDocProgress();
          if (!scrollRaf) {
            scrollRaf = requestAnimationFrame(animateScrollBar);
          }
        },
        { passive: true }
      );
    }

    // ---------------------------------------------------------
    // 2. SMOOTH INERTIA CURSOR FOLLOWER (Desktop Only)
    // ---------------------------------------------------------
    if (isFinePointer) {
      var dot = document.createElement("div");
      dot.className = "prgyn-cursor-dot";
      dot.setAttribute("aria-hidden", "true");

      var ring = document.createElement("div");
      ring.className = "prgyn-cursor-ring";
      ring.setAttribute("aria-hidden", "true");

      document.body.appendChild(dot);
      document.body.appendChild(ring);

      var mouseX = -100;
      var mouseY = -100;
      var ringX = -100;
      var ringY = -100;
      var cursorVisible = false;
      var cursorRaf = null;

      function tickCursor() {
        // Springy follow-through lag on the outer ring
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;

        dot.style.transform = "translate3d(" + mouseX + "px," + mouseY + "px,0)";
        ring.style.transform = "translate3d(" + ringX.toFixed(2) + "px," + ringY.toFixed(2) + "px,0)";

        if (Math.abs(mouseX - ringX) > 0.15 || Math.abs(mouseY - ringY) > 0.15) {
          cursorRaf = requestAnimationFrame(tickCursor);
        } else {
          ringX = mouseX;
          ringY = mouseY;
          ring.style.transform = "translate3d(" + ringX + "px," + ringY + "px,0)";
          cursorRaf = null;
        }
      }

      document.addEventListener(
        "mousemove",
        function (e) {
          mouseX = e.clientX;
          mouseY = e.clientY;
          if (!cursorVisible) {
            ringX = mouseX;
            ringY = mouseY;
            cursorVisible = true;
            dot.classList.add("is-visible");
            ring.classList.add("is-visible");
          }
          if (!cursorRaf) {
            cursorRaf = requestAnimationFrame(tickCursor);
          }
        },
        { passive: true }
      );

      document.addEventListener("mouseleave", function () {
        cursorVisible = false;
        dot.classList.remove("is-visible");
        ring.classList.remove("is-visible");
      });

      document.addEventListener("mousedown", function () {
        ring.classList.add("is-pressed");
      });
      document.addEventListener("mouseup", function () {
        ring.classList.remove("is-pressed");
      });

      var interactiveSelector =
        "a, button, .card, .shery-feature-card, .unit-card, .comp-card, .option-btn, .opt-btn, input, select, textarea";

      document.addEventListener("mouseover", function (e) {
        if (!e.target) return;
        if (e.target.tagName === "IFRAME") {
          dot.classList.remove("is-visible");
          ring.classList.remove("is-visible");
          return;
        }
        if (e.target.closest && e.target.closest(interactiveSelector)) {
          ring.classList.add("is-hovering");
        }
      });

      document.addEventListener("mouseout", function (e) {
        if (!e.target) return;
        if (e.target.tagName === "IFRAME" && cursorVisible) {
          dot.classList.add("is-visible");
          ring.classList.add("is-visible");
        }
        if (e.target.closest && e.target.closest(interactiveSelector)) {
          ring.classList.remove("is-hovering");
        }
      });

      // ---------------------------------------------------------
      // 3. MAGNETIC FOLLOW-THROUGH ON PRIMARY CTA BUTTONS
      // ---------------------------------------------------------
      var magneticBtns = document.querySelectorAll(
        ".btn-start-journey, #navcontent .nav-cta, .prgyn-theme-toggle"
      );
      magneticBtns.forEach(function (btn) {
        btn.addEventListener("mousemove", function (e) {
          var rect = btn.getBoundingClientRect();
          var relX = e.clientX - rect.left - rect.width / 2;
          var relY = e.clientY - rect.top - rect.height / 2;
          var moveX = Math.max(-7, Math.min(7, relX * 0.16));
          var moveY = Math.max(-5, Math.min(5, relY * 0.18));
          btn.style.setProperty("--mag-x", moveX.toFixed(1) + "px");
          btn.style.setProperty("--mag-y", moveY.toFixed(1) + "px");
          btn.classList.add("is-magnetic");
        });

        btn.addEventListener("mouseleave", function () {
          btn.style.setProperty("--mag-x", "0px");
          btn.style.setProperty("--mag-y", "0px");
          btn.classList.remove("is-magnetic");
        });
      });
    }

    // ---------------------------------------------------------
    // 4. SPRING-OVERSHOOT SCROLL REVEAL WITH OVERLAPPING STAGGER
    //    Safely skips hidden tabs/sliders/modals & GSAP-animated elements
    // ---------------------------------------------------------
    if (typeof window.IntersectionObserver !== "function") return;

    var revealTargets = document.querySelectorAll(
      ".shery-feature-card, .shery-stat-item, .card, .comp-card, .unit-card, .cheat-card, .sim-card, .question-card, .contact-form-box, .ready-section, .shery-section-head, .comparison-header"
    );

    var eligible = [];
    revealTargets.forEach(function (el) {
      // Never hide elements inside horizontal slide tracks, hidden tab panels, modals, or flip cards
      if (
        el.closest(".pdf-slide") ||
        el.closest(".tab-panel") ||
        el.closest(".modal-overlay") ||
        el.closest(".modal-card") ||
        el.closest(".sim-modal-box") ||
        el.closest(".flip-card") ||
        el.closest("#mobile-lock-screen") ||
        el.classList.contains("mob-editor-card") ||
        el.classList.contains("mob-output-card") ||
        el.classList.contains("tg") ||
        el.classList.contains("hero-actions") ||
        el.classList.contains("comparison-container")
      ) {
        return;
      }

      // Skip elements already completely above or in initial top viewport so hero loads instantaneously
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        return;
      }

      eligible.push(el);
    });

    if (eligible.length === 0) return;

    // Assign overlapping stagger delays within each parent container
    var parentCounts = new Map();
    eligible.forEach(function (el) {
      var parent = el.parentElement || document.body;
      var idx = parentCounts.get(parent) || 0;
      parentCounts.set(parent, idx + 1);
      var delayMs = Math.min(idx * 65, 325);
      el.style.setProperty("--ft-delay", delayMs + "ms");
      el.classList.add("ft-reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("ft-in");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -36px 0px"
      }
    );

    eligible.forEach(function (el) {
      observer.observe(el);
    });

    // ---------------------------------------------------------
    // 5. SMOOTH NUMBER COUNT-UP ANIMATION (0 -> 30+, 5 Labs, 100%)
    // ---------------------------------------------------------
    var counterEls = document.querySelectorAll("[data-count-target]");
    if (counterEls.length > 0) {
      function runCountUp(el, startDelay) {
        if (el.getAttribute("data-counting") === "1") return;
        var target = parseInt(el.getAttribute("data-count-target"), 10);
        if (isNaN(target)) return;
        var prefix = el.getAttribute("data-count-prefix") || "";
        var suffix = el.getAttribute("data-count-suffix") || "";
        var duration = parseInt(el.getAttribute("data-count-duration"), 10) || 1500;

        el.setAttribute("data-counting", "1");
        el.classList.remove("is-counted");
        el.textContent = prefix + "0" + suffix;

        setTimeout(function () {
          var startTime = null;
          function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var elapsed = timestamp - startTime;
            var progress = Math.min(elapsed / duration, 1);
            // Smooth easeOutQuart deceleration so the final digits land naturally
            var eased = 1 - Math.pow(1 - progress, 4);
            var current = Math.round(eased * target);
            el.textContent = prefix + current + suffix;

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = prefix + target + suffix;
              el.removeAttribute("data-counting");
              el.classList.add("is-counted");
            }
          }
          requestAnimationFrame(step);
        }, startDelay || 0);
      }

      counterEls.forEach(function (el, idx) {
        var prefix = el.getAttribute("data-count-prefix") || "";
        var suffix = el.getAttribute("data-count-suffix") || "";
        el.textContent = prefix + "0" + suffix;

        // Allow re-triggering count-up when clicking/tapping the stat card
        var parentCard = el.closest(".shery-stat-item") || el;
        parentCard.style.cursor = "pointer";
        parentCard.addEventListener("click", function () {
          runCountUp(el, 0);
        });

        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          // Sync with hero entrance fade-in
          runCountUp(el, 320 + idx * 120);
        } else if (typeof window.IntersectionObserver === "function") {
          var cObserver = new IntersectionObserver(
            function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  runCountUp(el, idx * 120);
                  cObserver.unobserve(el);
                }
              });
            },
            { threshold: 0.2 }
          );
          cObserver.observe(el);
        } else {
          runCountUp(el, 250);
        }
      });
    }
  });
})();
