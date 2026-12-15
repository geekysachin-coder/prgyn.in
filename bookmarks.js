(function () {
  var STORAGE_KEY = "prgyn_exam_bookmarks_v1";

  var PAGE_META_MAP = {
    "mathsnepsem1.html": { title: "Mathematics Sem I PYQs (Calculus)", tag: "NEP PYQ" },
    "physicsnepsem1.html": { title: "Physics Sem I PYQs (Mechanics)", tag: "NEP PYQ" },
    "chemnepsem1.html": { title: "Chemistry Sem I PYQs", tag: "NEP PYQ" },
    "cs-nepsem1.html": { title: "CS Sem I PYQs (C Programming)", tag: "NEP PYQ" },
    "ayurvedapyqsem1.html": { title: "Ayurveda Sem I PYQs", tag: "NEP PYQ" },
    "physicsnotessem1.html": { title: "Physics Sem I Complete Notes", tag: "NOTES" },
    "statistics.html": { title: "Statistics Notes (STAMN11)", tag: "NOTES" },
    "calculus.html": { title: "Mathematics: Calculus Notes", tag: "NOTES" },
    "ayurvedasem1.html": { title: "Ayurveda Complete Notes", tag: "NOTES" },
    "extrareference.html": { title: "Extra Derivations & Formulas", tag: "FORMULAS" },
    "c.html": { title: "Complete C Programming (17 Ch.)", tag: "SEC" },
    "sec-web-design.html": { title: "Web Designing Master Notes", tag: "SEC" },
    "sec-mathematical-problem-solving.html": { title: "Math Problem Solving (SEC)", tag: "SEC" },
    "marketing-unit-1.html": { title: "Elementary Marketing — Unit 1", tag: "MD" },
    "marketing-unit-2.html": { title: "Elementary Marketing — Unit 2", tag: "MD" },
    "marketing-unit-3.html": { title: "Elementary Marketing — Unit 3", tag: "MD" },
    "revision.html": { title: "Important Qs & Formula Revision", tag: "REVISION" },
    "exam-mode.html": { title: "Exam Mode — Choose Your Subject", tag: "EXAM MODE" },
    "ayurveda-omr-mock.html": { title: "Ayurveda Extra Qs (90-Q OMR Exam)", tag: "EXAM MODE" },
    "Nep.html": { title: "BHU NEP 2020 PYQs Hub", tag: "HUB" },
    "notes.html": { title: "Short Notes Hub", tag: "HUB" },
    "question.html": { title: "Curated Question Bank", tag: "PYQS" },
    "cs.html": { title: "Computer Science Notes Hub", tag: "NOTES" },
    "sec.html": { title: "SEC Courses Hub", tag: "SEC" },
    "md.html": { title: "MD Courses Hub", tag: "MD" }
  };

  var NON_SAVEABLE_PAGES = {
    "index.html": true,
    "": true,
    "about.html": true,
    "contact.html": true,
    "contribute.html": true,
    "send-file.html": true,
    "notesmaking.html": true,
    "graph.html": true,
    "pdf-editor.html": true,
    "compiler.html": true,
    "science-lab.html": true
  };

  var drawerBackdrop = null;
  var toastEl = null;
  var toastTimer = null;

  function getCurrentFileName() {
    var path = window.location.pathname || "";
    var parts = path.split("/");
    var last = parts[parts.length - 1] || "index.html";
    return last.split("?")[0].split("#")[0] || "index.html";
  }

  function loadBookmarks() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveBookmarks(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function isBookmarked(url) {
    var list = loadBookmarks();
    for (var i = 0; i < list.length; i++) {
      if (list[i].url === url) return true;
    }
    return false;
  }

  function showBmToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "prgyn-bm-toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2200);
  }

  function toggleBookmark(item) {
    var list = loadBookmarks();
    var idx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i].url === item.url) {
        idx = i;
        break;
      }
    }
    var added = false;
    if (idx !== -1) {
      list.splice(idx, 1);
      showBmToast("Removed from Exam List");
    } else {
      list.unshift({
        url: item.url,
        title: item.title,
        tag: item.tag || "STUDY",
        savedAt: Date.now()
      });
      added = true;
      showBmToast("Saved for Exam ★");
    }
    saveBookmarks(list);
    syncAllBookmarkUI();
    renderDrawerList();
    return added;
  }

  function removeBookmark(url) {
    var list = loadBookmarks().filter(function (it) {
      return it.url !== url;
    });
    saveBookmarks(list);
    syncAllBookmarkUI();
    renderDrawerList();
  }

  function clearAllBookmarks() {
    saveBookmarks([]);
    syncAllBookmarkUI();
    renderDrawerList();
    showBmToast("Exam list cleared");
  }

  function buildDrawer() {
    if (drawerBackdrop) return;

    var wrap = document.createElement("div");
    wrap.id = "prgynBmDrawer";
    wrap.className = "prgyn-bm-backdrop";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Saved for Exam Quick List");

    wrap.innerHTML =
      '<div class="prgyn-bm-drawer">' +
        '<div class="prgyn-bm-head">' +
          '<div>' +
            '<span class="prgyn-bm-eyebrow">★ QUICK LIST</span>' +
            '<h3>Saved for Exam</h3>' +
          '</div>' +
          '<button type="button" class="prgyn-bm-close" id="prgynBmClose" aria-label="Close Saved List">✕</button>' +
        '</div>' +
        '<div class="prgyn-bm-body" id="prgynBmList"></div>' +
        '<div class="prgyn-bm-foot">' +
          '<a href="revision.html" class="prgyn-bm-rev-link">⚡ Open Formula Revision →</a>' +
          '<button type="button" class="prgyn-bm-clear" id="prgynBmClear">Clear All</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    drawerBackdrop = wrap;

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closeDrawer();
    });

    var cBtn = document.getElementById("prgynBmClose");
    if (cBtn) cBtn.addEventListener("click", closeDrawer);

    var clrBtn = document.getElementById("prgynBmClear");
    if (clrBtn) clrBtn.addEventListener("click", clearAllBookmarks);
  }

  function renderDrawerList() {
    var body = document.getElementById("prgynBmList");
    var clrBtn = document.getElementById("prgynBmClear");
    if (!body) return;

    var list = loadBookmarks();
    if (clrBtn) clrBtn.style.display = list.length > 0 ? "inline-flex" : "none";

    if (list.length === 0) {
      body.innerHTML =
        '<div class="prgyn-bm-empty">' +
          '<div class="prgyn-bm-empty-star">☆</div>' +
          '<strong>No saved pages yet</strong>' +
          '<p>Tap <strong>☆ Save</strong> on any PYQ, Notes, or Revision page to pin it here for 1-click exam night access.</p>' +
        '</div>';
      return;
    }

    body.innerHTML = list.map(function (it) {
      return (
        '<div class="prgyn-bm-row">' +
          '<a href="' + it.url + '" class="prgyn-bm-row-link">' +
            '<span class="prgyn-bm-row-tag">' + (it.tag || "STUDY") + '</span>' +
            '<span class="prgyn-bm-row-title">' + it.title + '</span>' +
          '</a>' +
          '<button type="button" class="prgyn-bm-del" data-bm-remove="' + it.url + '" title="Remove" aria-label="Remove bookmark">✕</button>' +
        '</div>'
      );
    }).join("");

    body.querySelectorAll("[data-bm-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        removeBookmark(btn.getAttribute("data-bm-remove"));
      });
    });
  }

  function openDrawer() {
    buildDrawer();
    renderDrawerList();
    drawerBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawerBackdrop) return;
    drawerBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function syncAllBookmarkUI() {
    var list = loadBookmarks();
    var count = list.length;

    // Update all drawer trigger count badges
    document.querySelectorAll(".prgyn-bm-count").forEach(function (el) {
      el.textContent = String(count);
      el.style.display = count > 0 ? "inline-flex" : "none";
    });

    // Update floating current-page Save toggle button
    var curFile = getCurrentFileName();
    var pageBtn = document.getElementById("prgynPageSaveBtn");
    if (pageBtn) {
      var saved = isBookmarked(curFile);
      pageBtn.classList.toggle("is-saved", saved);
      pageBtn.innerHTML = saved
        ? '<span aria-hidden="true">★</span><span>Saved</span>'
        : '<span aria-hidden="true">☆</span><span>Save for Exam</span>';
    }

    // Update card-level bookmark buttons
    document.querySelectorAll(".prgyn-card-bm-btn").forEach(function (btn) {
      var url = btn.getAttribute("data-bm-url");
      var saved = isBookmarked(url);
      btn.classList.toggle("is-saved", saved);
      btn.textContent = saved ? "★" : "☆";
      btn.setAttribute("title", saved ? "Saved for Exam (click to remove)" : "Save for Exam");
      btn.setAttribute("aria-label", saved ? "Remove from Saved for Exam" : "Save for Exam");
    });
  }

  window.openPrgynBookmarks = openDrawer;
  window.togglePrgynBookmark = toggleBookmark;

  document.addEventListener("DOMContentLoaded", function () {
    var curFile = getCurrentFileName();
    var isFullApp = Boolean(
      document.querySelector(".main-workspace") || document.querySelector(".graph-workspace")
    );

    // 1. Add compact ★ Saved trigger into #navcontent (right beside Search)
    var nav = document.getElementById("navcontent");
    if (nav && !document.getElementById("prgynNavBmBtn")) {
      var navBtn = document.createElement("button");
      navBtn.type = "button";
      navBtn.id = "prgynNavBmBtn";
      navBtn.className = "prgyn-nav-bm-btn";
      navBtn.setAttribute("aria-label", "Open Saved for Exam Quick List");
      navBtn.setAttribute("title", "Saved for Exam Quick List");
      navBtn.innerHTML =
        '<span class="prgyn-nav-bm-star" aria-hidden="true">★</span>' +
        '<span class="prgyn-nav-bm-lbl">Saved</span>' +
        '<span class="prgyn-bm-count">0</span>';

      navBtn.addEventListener("click", function () {
        nav.classList.remove("show");
        var mt = document.getElementById("menuToggle");
        if (mt) {
          mt.classList.remove("open");
          mt.setAttribute("aria-expanded", "false");
        }
        openDrawer();
      });

      var cta = nav.querySelector(".nav-cta");
      if (cta) {
        nav.insertBefore(navBtn, cta);
      } else {
        nav.appendChild(navBtn);
      }
    }

    // 2. Floating Bottom-Right Exam Save Dock on study/PYQ/notes pages (NEVER collides with mascot on index.html)
    var hasMascot = Boolean(document.getElementById("mascotWidget"));
    if (!hasMascot && !isFullApp && !NON_SAVEABLE_PAGES[curFile]) {
      var dock = document.createElement("div");
      dock.className = "prgyn-bm-dock";

      var pageMeta = PAGE_META_MAP[curFile] || {
        title: (document.title || curFile).split("—")[0].split("|")[0].trim(),
        tag: "STUDY"
      };

      var saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.id = "prgynPageSaveBtn";
      saveBtn.className = "prgyn-page-save-btn";
      saveBtn.addEventListener("click", function () {
        toggleBookmark({
          url: curFile,
          title: pageMeta.title,
          tag: pageMeta.tag
        });
      });
      dock.appendChild(saveBtn);

      // On pages without #navcontent (like Sem 1 PYQ/Notes standalone pages), also include quick drawer opener right beside Save
      if (!nav) {
        var listBtn = document.createElement("button");
        listBtn.type = "button";
        listBtn.className = "prgyn-dock-list-btn";
        listBtn.setAttribute("aria-label", "Open Saved for Exam List");
        listBtn.setAttribute("title", "Open Saved for Exam List");
        listBtn.innerHTML = '<span>★ List</span><span class="prgyn-bm-count">0</span>';
        listBtn.addEventListener("click", openDrawer);
        dock.appendChild(listBtn);
      }

      document.body.appendChild(dock);
    }

    // 3. Bind card-level ☆ bookmark buttons (on Nep.html, notes.html, index.html, etc.)
    document.querySelectorAll(".prgyn-card-bm-btn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark({
          url: btn.getAttribute("data-bm-url"),
          title: btn.getAttribute("data-bm-title"),
          tag: btn.getAttribute("data-bm-tag") || "STUDY"
        });
      });
    });

    syncAllBookmarkUI();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawerBackdrop && drawerBackdrop.classList.contains("open")) {
      closeDrawer();
    }
  });
})();
