(function () {
  var modalEl = null;

  var ROMANS = ["I", "II", "III", "IV", "V", "VI"];

  function buildSemesterModal() {
    if (modalEl) return;

    var wrap = document.createElement("div");
    wrap.id = "prgynSemModal";
    wrap.className = "prgyn-sem-backdrop";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Choose Semester");

    wrap.innerHTML =
      '<div class="prgyn-sem-box">' +
        '<div class="prgyn-sem-head">' +
          '<div>' +
            '<span class="prgyn-sem-eyebrow" id="prgynSemType">NEP 2020 • SELECT SEMESTER</span>' +
            '<h3 class="prgyn-sem-title" id="prgynSemSubject">Choose Your Semester</h3>' +
          '</div>' +
          '<button type="button" class="prgyn-sem-close" id="prgynSemClose" aria-label="Close semester selector">✕</button>' +
        '</div>' +
        '<p class="prgyn-sem-sub">Select your semester below to open the curated study material.</p>' +
        '<div class="prgyn-sem-grid" id="prgynSemGrid"></div>' +
        '<div class="prgyn-sem-notice" id="prgynSemNotice" role="status" aria-live="polite"></div>' +
      '</div>';

    document.body.appendChild(wrap);
    modalEl = wrap;

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closeSemModal();
    });

    var closeBtn = document.getElementById("prgynSemClose");
    if (closeBtn) closeBtn.addEventListener("click", closeSemModal);
  }

  function openSemModal(cfg) {
    buildSemesterModal();

    var typeEl = document.getElementById("prgynSemType");
    var subjEl = document.getElementById("prgynSemSubject");
    var gridEl = document.getElementById("prgynSemGrid");
    var noticeEl = document.getElementById("prgynSemNotice");

    if (typeEl) typeEl.textContent = "NEP 2020 • " + (cfg.type || "SELECT SEMESTER").toUpperCase();
    if (subjEl) subjEl.textContent = cfg.subject || "Choose Your Semester";
    if (noticeEl) {
      noticeEl.innerHTML = "";
      noticeEl.classList.remove("show");
    }

    var urls = cfg.urls || {};
    var downloads = cfg.downloads || {};

    if (gridEl) {
      var cardsHtml = [];
      for (var n = 1; n <= 6; n++) {
        var semUrl = urls[n] || "";
        var isLive = Boolean(semUrl && semUrl !== "#");
        var isDl = Boolean(downloads[n]) || (isLive && semUrl.toLowerCase().indexOf(".pdf") !== -1);
        var roman = ROMANS[n - 1];

        if (isLive) {
          var dlAttr = isDl ? " download" : "";
          var noteText = isDl ? "PDF Ready" : "Available Now";
          cardsHtml.push(
            '<a href="' + semUrl + '"' + dlAttr + ' class="prgyn-sem-card is-live" data-sem-num="' + n + '"' + (isDl ? ' data-sem-dl="1"' : '') + '>' +
              '<div class="prgyn-sem-card-top">' +
                '<span class="prgyn-sem-roman">SEM ' + roman + '</span>' +
                '<span class="prgyn-sem-badge-live">OPEN →</span>' +
              '</div>' +
              '<strong class="prgyn-sem-name">Semester ' + n + '</strong>' +
              '<span class="prgyn-sem-meta">' + noteText + '</span>' +
            '</a>'
          );
        } else {
          cardsHtml.push(
            '<button type="button" class="prgyn-sem-card is-soon" data-sem-soon="' + n + '">' +
              '<div class="prgyn-sem-card-top">' +
                '<span class="prgyn-sem-roman">SEM ' + roman + '</span>' +
                '<span class="prgyn-sem-badge-soon">SOON</span>' +
              '</div>' +
              '<strong class="prgyn-sem-name">Semester ' + n + '</strong>' +
              '<span class="prgyn-sem-meta">Coming Soon</span>' +
            '</button>'
          );
        }
      }
      gridEl.innerHTML = cardsHtml.join("");

      gridEl.querySelectorAll('.prgyn-sem-card.is-live[data-sem-dl="1"]').forEach(function (link) {
        link.addEventListener("click", function () {
          setTimeout(closeSemModal, 180);
        });
      });

      gridEl.querySelectorAll("[data-sem-soon]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var sNum = btn.getAttribute("data-sem-soon");
          if (noticeEl) {
            noticeEl.innerHTML =
              '<span><strong>Semester ' + sNum + '</strong> material for ' + (cfg.subject || "this subject") + ' is being curated. Have PYQs or notes?</span> ' +
              '<a href="send-file.html">Share on Telegram →</a>';
            noticeEl.classList.add("show");
          }
        });
      });
    }

    modalEl.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeSemModal() {
    if (!modalEl) return;
    modalEl.classList.remove("open");
    document.body.style.overflow = "";
  }

  window.openPrgynSemesterPicker = openSemModal;

  document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest(".prgyn-card-bm-btn")) {
        return;
      }
      var trigger = e.target && e.target.closest ? e.target.closest("[data-sem-subject]") : null;
      if (!trigger) return;
      e.preventDefault();

      var urls = {};
      var downloads = {};

      for (var n = 1; n <= 6; n++) {
        var u = trigger.getAttribute("data-sem" + n + "-url");
        if (n === 1 && !u) u = trigger.getAttribute("href");
        if (u) urls[n] = u.trim();

        var dl = trigger.getAttribute("data-sem" + n + "-download") === "true";
        if (n === 1 && !dl && trigger.hasAttribute("download")) dl = true;
        if (dl) downloads[n] = true;
      }

      openSemModal({
        subject: trigger.getAttribute("data-sem-subject") || "Subject",
        type: trigger.getAttribute("data-sem-type") || "NEP 2020",
        urls: urls,
        downloads: downloads
      });
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalEl && modalEl.classList.contains("open")) {
      closeSemModal();
    }
  });
})();
