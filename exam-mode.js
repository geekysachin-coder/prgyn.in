(function () {
  // Single source of truth for Exam Mode subjects.
  // Future subjects add karne ke liye sirf `url` aur `meta` update karo (null hata kar file name daal do).
  var PRGYN_EXAMS = [
    {
      id: "ayurveda",
      name: "Ayurveda (VAC)",
      shortTag: "SEM I • AYUVA-11",
      icon: "🌿",
      url: "ayurveda-omr-mock.html",
      pyqFallback: "ayurvedapyqsem1.html",
      meta: "90 Extra OMR Qs • 90 Mins",
      desc: "Units 1–3 ke 90 curated high-yield extra OMR questions with live bubble sheet, timer, aur unit-wise score analytics."
    },
    {
      id: "maths",
      name: "Mathematics — Calculus",
      shortTag: "SEM I • MATMJ11",
      icon: "∫",
      url: null,
      pyqFallback: "mathsnepsem1.html",
      meta: "Extra Qs Mock • Coming Soon",
      desc: "Sequences, series, Cauchy/Ratio/Raabe tests aur differential calculus ke extra practice sets jald aayenge."
    },
    {
      id: "physics",
      name: "Physics — Mechanics",
      shortTag: "SEM I • PHYMJ11",
      icon: "⚡",
      url: null,
      pyqFallback: "physicsnepsem1.html",
      meta: "Extra Qs Mock • Coming Soon",
      desc: "Rotating frames, moment of inertia, elastic constants aur relativity ke extra exam questions jald add honge."
    },
    {
      id: "chemistry",
      name: "Chemistry",
      shortTag: "SEM I • CHMMJ11",
      icon: "⚗",
      url: null,
      pyqFallback: "chemnepsem1.html",
      meta: "Extra Qs Mock • Coming Soon",
      desc: "Atomic structure, VSEPR, MOT aur organic mechanisms ke extra practice questions coming soon."
    },
    {
      id: "cs",
      name: "Computer Science (C)",
      shortTag: "SEM I • CSMJ11",
      icon: "</>",
      url: null,
      pyqFallback: "cs-nepsem1.html",
      meta: "Extra Qs Mock • Coming Soon",
      desc: "Pointers, recursion, arrays, DMA aur C dry-run MCQs ka timed extra exam set jald live hoga."
    },
    {
      id: "stats",
      name: "Statistics (STAMN11)",
      shortTag: "SEM I • STAMN11",
      icon: "📊",
      url: null,
      pyqFallback: "statistics.html",
      meta: "Extra Qs Mock • Coming Soon",
      desc: "Moments, skewness, kurtosis, correlation, regression aur Yule's Q extra numericals coming soon."
    }
  ];

  window.PRGYN_EXAMS = PRGYN_EXAMS;

  var modalEl = null;

  function buildExamModal() {
    if (modalEl) return;

    var wrap = document.createElement("div");
    wrap.id = "prgynExamModal";
    wrap.className = "prgyn-sem-backdrop";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Exam Mode — Select Your Exam");

    wrap.innerHTML =
      '<div class="prgyn-sem-box prgyn-exam-box">' +
        '<div class="prgyn-sem-head">' +
          '<div>' +
            '<span class="prgyn-sem-eyebrow">🎯 PRGYN EXAM MODE</span>' +
            '<h3 class="prgyn-sem-title">Kaun sa Exam dena hai?</h3>' +
          '</div>' +
          '<button type="button" class="prgyn-sem-close" id="prgynExamClose" aria-label="Close Exam Mode">✕</button>' +
        '</div>' +
        '<p class="prgyn-sem-sub">Subject choose karo — live exam select karte hi extra practice questions seedha timed OMR mode mein khulenge.</p>' +
        '<div class="prgyn-sem-grid" id="prgynExamGrid"></div>' +
        '<div class="prgyn-sem-notice" id="prgynExamNotice" role="status" aria-live="polite"></div>' +
        '<div class="prgyn-exam-modal-foot">' +
          '<a href="exam-mode.html" class="prgyn-bm-rev-link">Open Full Exam Mode Arena →</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    modalEl = wrap;

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closeExamModal();
    });

    var closeBtn = document.getElementById("prgynExamClose");
    if (closeBtn) closeBtn.addEventListener("click", closeExamModal);
  }

  function openExamModal() {
    buildExamModal();

    var gridEl = document.getElementById("prgynExamGrid");
    var noticeEl = document.getElementById("prgynExamNotice");

    if (noticeEl) {
      noticeEl.innerHTML = "";
      noticeEl.classList.remove("show");
    }

    if (gridEl) {
      gridEl.innerHTML = PRGYN_EXAMS.map(function (ex) {
        if (ex.url) {
          return (
            '<a href="' + ex.url + '" class="prgyn-sem-card is-live">' +
              '<div class="prgyn-sem-card-top">' +
                '<span class="prgyn-sem-roman">' + ex.icon + ' ' + ex.shortTag + '</span>' +
                '<span class="prgyn-sem-badge-live">START →</span>' +
              '</div>' +
              '<strong class="prgyn-sem-name">' + ex.name + '</strong>' +
              '<span class="prgyn-sem-meta">' + ex.meta + '</span>' +
            '</a>'
          );
        }
        return (
          '<button type="button" class="prgyn-sem-card is-soon" data-exam-soon="' + ex.id + '">' +
            '<div class="prgyn-sem-card-top">' +
              '<span class="prgyn-sem-roman">' + ex.icon + ' ' + ex.shortTag + '</span>' +
              '<span class="prgyn-sem-badge-soon">SOON</span>' +
            '</div>' +
            '<strong class="prgyn-sem-name">' + ex.name + '</strong>' +
            '<span class="prgyn-sem-meta">' + ex.meta + '</span>' +
          '</button>'
        );
      }).join("");

      gridEl.querySelectorAll("[data-exam-soon]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-exam-soon");
          var item = null;
          for (var i = 0; i < PRGYN_EXAMS.length; i++) {
            if (PRGYN_EXAMS[i].id === id) {
              item = PRGYN_EXAMS[i];
              break;
            }
          }
          if (noticeEl && item) {
            noticeEl.innerHTML =
              '<span><strong>' + item.name + '</strong> ka Extra Questions Exam Mode jald live hoga. Tab tak solved PYQs/Notes practice kar sakte ho:</span> ' +
              '<a href="' + item.pyqFallback + '">Open ' + item.name + ' →</a>';
            noticeEl.classList.add("show");
          }
        });
      });
    }

    modalEl.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeExamModal() {
    if (!modalEl) return;
    modalEl.classList.remove("open");
    document.body.style.overflow = "";
  }

  window.openPrgynExamMode = openExamModal;

  document.addEventListener("DOMContentLoaded", function () {
    // Bind any trigger with [data-open-exam-mode] across the site
    document.addEventListener("click", function (e) {
      var trg = e.target && e.target.closest ? e.target.closest("[data-open-exam-mode]") : null;
      if (!trg) return;
      e.preventDefault();

      // Close mobile nav drawer if open
      var nav = document.getElementById("navcontent");
      if (nav) nav.classList.remove("show");
      var mt = document.getElementById("menuToggle");
      if (mt) {
        mt.classList.remove("open");
        mt.setAttribute("aria-expanded", "false");
      }

      openExamModal();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalEl && modalEl.classList.contains("open")) {
      closeExamModal();
    }
  });
})();
