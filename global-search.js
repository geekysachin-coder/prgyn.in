(function () {
  var SEARCH_INDEX = [
    // NEP PYQs
    {
      title: "Mathematics Sem I PYQs (Calculus)",
      sub: "BHU NEP Mid-Term & End-Term Solved Papers",
      url: "mathsnepsem1.html",
      cat: "pyqs",
      tag: "NEP PYQ",
      icon: "∫",
      keys: "math maths mathematics calculus sem 1 pyq bhu mid term end term limits continuity differentiation integration series euler"
    },
    {
      title: "Physics Sem I PYQs (Mechanics & Relativity)",
      sub: "BHU NEP Mid-Term & End-Term Solved Papers",
      url: "physicsnepsem1.html",
      cat: "pyqs",
      tag: "NEP PYQ",
      icon: "⚡",
      keys: "physics mechanics relativity sem 1 pyq bhu newtonian rotational gravitation oscillations waves"
    },
    {
      title: "Chemistry Sem I PYQs",
      sub: "BHU NEP Mid-Term & End-Term Solved Papers",
      url: "chemnepsem1.html",
      cat: "pyqs",
      tag: "NEP PYQ",
      icon: "⚗",
      keys: "chemistry chem inorganic organic physical sem 1 pyq bhu atomic structure bonding hybridization"
    },
    {
      title: "Computer Science Sem I PYQs (C Programming)",
      sub: "Mid-Term, End-Term & Practical Solved Papers",
      url: "cs-nepsem1.html",
      cat: "pyqs",
      tag: "NEP PYQ",
      icon: "</>",
      keys: "cs computer science c programming sem 1 pyq practical pointers arrays loops functions"
    },
    {
      title: "Ayurveda Sem I PYQs (Hindi & English)",
      sub: "BHU NEP Mid-Term & End-Term Solved Papers",
      url: "ayurvedapyqsem1.html",
      cat: "pyqs",
      tag: "NEP PYQ",
      icon: "🌿",
      keys: "ayurveda ayurved sem 1 pyq bhu hindi english dosha tridosha prakriti dinacharya"
    },
    {
      title: "All NEP 2020 PYQs Hub",
      sub: "Browse all university previous year question papers",
      url: "Nep.html",
      cat: "pyqs",
      tag: "HUB",
      icon: "📄",
      keys: "nep pyq previous year question papers bhu hub all subjects"
    },
    {
      title: "Question Bank",
      sub: "Curated important exam questions & practice sets",
      url: "question.html",
      cat: "pyqs",
      tag: "PRACTICE",
      icon: "❓",
      keys: "question bank important questions practice exam prep"
    },

    {
      title: "Exam Mode — Choose Subject (Mock Tests)",
      sub: "Select subject exam — Ayurveda 90 Extra OMR Questions live now",
      url: "exam-mode.html",
      cat: "pyqs",
      tag: "EXAM MODE",
      icon: "🎯",
      keys: "exam mode mock test choose subject ayurveda extra questions omr practice timer"
    },
    {
      title: "Ayurveda Sem I — 90-Q Interactive OMR Mock Test",
      sub: "Live BHU OMR Bubble Sheet, 90:00 Timer, Exam/Practice Modes & Score Analytics",
      url: "ayurveda-omr-mock.html",
      cat: "pyqs",
      tag: "OMR MOCK",
      icon: "📝",
      keys: "ayurveda omr mock test 90 questions bhu nep sem 1 ayuva 11 bhuva 13 mcq practice bubble sheet timer"
    },

    // Notes
    {
      title: "Physics Sem I Complete Notes (Units 1–5)",
      sub: "All-in-one interactive notes, derivations & flashcards",
      url: "physicsnotessem1.html",
      cat: "notes",
      tag: "NOTES",
      icon: "🔭",
      keys: "physics notes sem 1 units 1 2 3 4 5 mechanics relativity flashcards derivations"
    },
    {
      title: "Statistics Complete Notes (STAMN11 / STAMJ11)",
      sub: "Descriptive stats, KaTeX formulas & live calculators",
      url: "statistics.html",
      cat: "notes",
      tag: "NOTES • KaTeX",
      icon: "📊",
      keys: "statistics stats stamn11 stamj11 yule colligation mean median mode variance correlation regression katex calculator"
    },
    {
      title: "Mathematics: Calculus Notes & Formulas",
      sub: "Unit-wise short notes, theorems & quick revision",
      url: "calculus.html",
      cat: "notes",
      tag: "NOTES",
      icon: "Σ",
      keys: "calculus maths notes limits derivatives partial integration maxima minima formulas"
    },
    {
      title: "Ayurveda Complete Notes (Units 1–5)",
      sub: "Structured unit notes, flashcards & cheat sheets",
      url: "ayurvedasem1.html",
      cat: "notes",
      tag: "NOTES",
      icon: "🍃",
      keys: "ayurveda notes sem 1 units tridosha panchmahabhuta dhatu mala flashcards"
    },
    {
      title: "Extra Reference: Derivations, Proofs & Formulas",
      sub: "High-yield mathematical proofs & formula handbook",
      url: "extrareference.html",
      cat: "notes",
      tag: "FORMULAS",
      icon: "📐",
      keys: "extra reference derivations proofs formulas theorems handbook"
    },
    {
      title: "Computer Science Notes Hub",
      sub: "CS modules, C programming & core concepts",
      url: "cs.html",
      cat: "notes",
      tag: "NOTES",
      icon: "💻",
      keys: "computer science cs notes hub programming"
    },
    {
      title: "All Handwritten & Short Notes Hub",
      sub: "Browse all subject notes, SEC & MD handbooks",
      url: "notes.html",
      cat: "notes",
      tag: "HUB",
      icon: "📘",
      keys: "handwritten short notes hub all subjects revision"
    },

    // SEC & MD Courses
    {
      title: "Complete C Programming (17 Chapters)",
      sub: "SEC • Setup, memory, recursion, pointers, DMA & files",
      url: "c.html",
      cat: "sec",
      tag: "SEC",
      icon: "C",
      keys: "c programming language sec 17 chapters pointers recursion arrays strings structs file handling dma"
    },
    {
      title: "Web Designing Master Notes (HTML, CSS, JS, PHP)",
      sub: "SEC • Tags, flexbox, grid, responsive UI & ES6+",
      url: "sec-web-design.html",
      cat: "sec",
      tag: "SEC",
      icon: "🌐",
      keys: "web design designing html html5 css css3 flexbox grid javascript js php mysql sec"
    },
    {
      title: "Mathematical Problem Solving Skills",
      sub: "SEC • Analytical optimization & applied calculus",
      url: "sec-mathematical-problem-solving.html",
      cat: "sec",
      tag: "SEC",
      icon: "🧮",
      keys: "mathematical problem solving skills sec optimization calculus"
    },
    {
      title: "Skill Enhancement Courses (SEC) Hub",
      sub: "All NEP 2020 SEC courses in one place",
      url: "sec.html",
      cat: "sec",
      tag: "SEC HUB",
      icon: "✦",
      keys: "sec skill enhancement courses hub"
    },
    {
      title: "Elementary Marketing — Unit 1",
      sub: "MD • Intro, core concepts & market segmentation",
      url: "marketing-unit-1.html",
      cat: "sec",
      tag: "MD",
      icon: "📣",
      keys: "marketing unit 1 md multidisciplinary segmentation concepts"
    },
    {
      title: "Elementary Marketing — Unit 2",
      sub: "MD • Product, PLC, branding & marketing mix",
      url: "marketing-unit-2.html",
      cat: "sec",
      tag: "MD",
      icon: "📦",
      keys: "marketing unit 2 md product plc branding mix 4ps"
    },
    {
      title: "Elementary Marketing — Unit 3",
      sub: "MD • Pricing decisions, strategies & methods",
      url: "marketing-unit-3.html",
      cat: "sec",
      tag: "MD",
      icon: "🏷",
      keys: "marketing unit 3 md pricing decisions methods strategies"
    },
    {
      title: "Multidisciplinary Courses (MD) Hub",
      sub: "Browse all NEP 2020 MD course units",
      url: "md.html",
      cat: "sec",
      tag: "MD HUB",
      icon: "📚",
      keys: "md multidisciplinary courses hub"
    },

    {
      title: "Important Questions & Formula Revision Mode",
      sub: "Filter high-weightage topics by subject/unit + active formula recall",
      url: "revision.html",
      cat: "notes",
      tag: "REVISION",
      icon: "⚡",
      keys: "important questions formula revision mode high weightage recall flashcards math physics chemistry cs stats ayurveda"
    },

    // Interactive Study Labs
    {
      title: "Code & LaTeX Live Studio",
      sub: "All-Language OneCompiler IDE + KaTeX PDF Export (Laptop Only)",
      url: "compiler.html",
      cat: "labs",
      tag: "LAPTOP LAB",
      icon: "</>",
      keys: "code lab compiler ide python c cpp java javascript latex studio katex pdf"
    },
    {
      title: "Smart Notes Workspace",
      sub: "Rich text editor, Pomodoro study timer & PDF export",
      url: "notesmaking.html",
      cat: "labs",
      tag: "TOOL",
      icon: "📝",
      keys: "smart notes maker editor bold italic pomodoro timer pdf export workspace"
    },
    {
      title: "Graph Lab (2D / 3D Plotter)",
      sub: "Interactive Desmos 2D & 3D mathematical grapher",
      url: "graph.html",
      cat: "labs",
      tag: "LAB",
      icon: "📈",
      keys: "graph lab 2d 3d plotter desmos functions curves"
    },
    {
      title: "Virtual Science Lab (14+ Simulations)",
      sub: "PhET Physics optics, circuits & 3D Chemistry models (Laptop Only)",
      url: "science-lab.html",
      cat: "labs",
      tag: "LAPTOP LAB",
      icon: "🔬",
      keys: "science lab simulations phet physics optics pendulum waves circuits chemistry vsepr periodic table molview"
    },
    {
      title: "PDF Studio (Edit / Merge / Annotate)",
      sub: "Merge, reorder, highlight & export study PDFs in browser",
      url: "pdf-editor.html",
      cat: "labs",
      tag: "TOOL",
      icon: "📑",
      keys: "pdf studio editor merge split annotate highlight"
    },

    // Portal & Community
    {
      title: "Send Your Notes (Telegram Hub)",
      sub: "Share handwritten notes or PYQs for verification",
      url: "send-file.html",
      cat: "portal",
      tag: "COMMUNITY",
      icon: "📤",
      keys: "send file upload notes telegram share submit"
    },
    {
      title: "About Prgyn",
      sub: "Our mission, NEP 2020 focus & student community",
      url: "about.html",
      cat: "portal",
      tag: "INFO",
      icon: "✦",
      keys: "about us prgyn mission team story"
    },
    {
      title: "Contact Us",
      sub: "Reach out via Instagram, Telegram, email or message form",
      url: "contact.html",
      cat: "portal",
      tag: "SUPPORT",
      icon: "✉",
      keys: "contact us support email instagram telegram help"
    },
    {
      title: "Contribute & Support Prgyn",
      sub: "Help keep Prgyn free for every B.Sc. student",
      url: "contribute.html",
      cat: "portal",
      tag: "SUPPORT",
      icon: "💚",
      keys: "contribute donate support upi qr"
    }
  ];

  var modalEl = null;
  var inputEl = null;
  var listEl = null;
  var activeCat = "all";
  var activeIdx = 0;
  var currentItems = [];

  function buildModal() {
    if (modalEl) return;

    var wrap = document.createElement("div");
    wrap.id = "prgynSearchModal";
    wrap.className = "prgyn-search-backdrop";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Search Prgyn Notes, PYQs and Labs");

    wrap.innerHTML =
      '<div class="prgyn-search-box">' +
        '<div class="prgyn-search-head">' +
          '<svg class="prgyn-search-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
          '</svg>' +
          '<input type="search" id="prgynGlobalSearchInput" class="prgyn-search-field" placeholder="Search PYQs, notes, formulas, labs (e.g. Calculus, Physics, C, Stats)..." autocomplete="off" spellcheck="false">' +
          '<button type="button" class="prgyn-search-esc" id="prgynSearchClose" aria-label="Close search">ESC</button>' +
        '</div>' +
        '<div class="prgyn-search-cats" role="tablist" aria-label="Filter category">' +
          '<button type="button" class="prgyn-cat-pill active" data-scat="all">All</button>' +
          '<button type="button" class="prgyn-cat-pill" data-scat="pyqs">NEP PYQs</button>' +
          '<button type="button" class="prgyn-cat-pill" data-scat="notes">Notes</button>' +
          '<button type="button" class="prgyn-cat-pill" data-scat="sec">SEC / MD</button>' +
          '<button type="button" class="prgyn-cat-pill" data-scat="labs">Labs</button>' +
        '</div>' +
        '<div class="prgyn-search-results" id="prgynSearchResults" role="listbox"></div>' +
        '<div class="prgyn-search-foot">' +
          '<span>↑↓ Navigate</span>' +
          '<span>↵ Open</span>' +
          '<span>ESC Close</span>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    modalEl = wrap;
    inputEl = document.getElementById("prgynGlobalSearchInput");
    listEl = document.getElementById("prgynSearchResults");

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closeSearch();
    });

    var closeBtn = document.getElementById("prgynSearchClose");
    if (closeBtn) closeBtn.addEventListener("click", closeSearch);

    wrap.querySelectorAll(".prgyn-cat-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        activeCat = pill.getAttribute("data-scat");
        wrap.querySelectorAll(".prgyn-cat-pill").forEach(function (p) {
          p.classList.toggle("active", p === pill);
        });
        activeIdx = 0;
        renderResults();
        if (inputEl) inputEl.focus();
      });
    });

    inputEl.addEventListener("input", function () {
      activeIdx = 0;
      renderResults();
    });

    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentItems.length > 0) {
          activeIdx = (activeIdx + 1) % currentItems.length;
          highlightActive();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentItems.length > 0) {
          activeIdx = (activeIdx - 1 + currentItems.length) % currentItems.length;
          highlightActive();
        }
      } else if (e.key === "Enter") {
        if (currentItems[activeIdx]) {
          e.preventDefault();
          window.location.href = currentItems[activeIdx].url;
        }
      } else if (e.key === "Escape") {
        closeSearch();
      }
    });
  }

  function renderResults() {
    if (!listEl || !inputEl) return;
    var q = inputEl.value.toLowerCase().trim();
    var terms = q ? q.split(/\s+/) : [];

    currentItems = SEARCH_INDEX.filter(function (item) {
      if (activeCat !== "all" && item.cat !== activeCat) return false;
      if (terms.length === 0) return true;
      var hay = (item.title + " " + item.sub + " " + item.tag + " " + item.keys).toLowerCase();
      for (var i = 0; i < terms.length; i++) {
        if (hay.indexOf(terms[i]) === -1) return false;
      }
      return true;
    });

    if (currentItems.length === 0) {
      listEl.innerHTML =
        '<div class="prgyn-search-empty">No matching module found. Try "Calculus", "Physics", "Statistics", "C", or "LaTeX".</div>';
      return;
    }

    var maxShow = q ? currentItems.length : Math.min(currentItems.length, 10);
    var html = [];
    for (var i = 0; i < maxShow; i++) {
      var it = currentItems[i];
      var isAct = i === activeIdx ? " is-active" : "";
      html.push(
        '<a href="' + it.url + '" class="prgyn-search-item' + isAct + '" data-sidx="' + i + '" role="option">' +
          '<span class="prgyn-si-icon" aria-hidden="true">' + it.icon + '</span>' +
          '<span class="prgyn-si-body">' +
            '<span class="prgyn-si-title">' + it.title + '</span>' +
            '<span class="prgyn-si-sub">' + it.sub + '</span>' +
          '</span>' +
          '<span class="prgyn-si-tag">' + it.tag + '</span>' +
        '</a>'
      );
    }
    listEl.innerHTML = html.join("");

    listEl.querySelectorAll(".prgyn-search-item").forEach(function (row) {
      row.addEventListener("mouseenter", function () {
        activeIdx = parseInt(row.getAttribute("data-sidx"), 10) || 0;
        highlightActive();
      });
    });
  }

  function highlightActive() {
    if (!listEl) return;
    var rows = listEl.querySelectorAll(".prgyn-search-item");
    rows.forEach(function (r, idx) {
      r.classList.toggle("is-active", idx === activeIdx);
    });
    if (rows[activeIdx] && rows[activeIdx].scrollIntoView) {
      rows[activeIdx].scrollIntoView({ block: "nearest" });
    }
  }

  function openSearch(presetCat) {
    buildModal();
    activeCat = presetCat || "all";
    activeIdx = 0;
    modalEl.querySelectorAll(".prgyn-cat-pill").forEach(function (p) {
      p.classList.toggle("active", p.getAttribute("data-scat") === activeCat);
    });
    if (inputEl) inputEl.value = "";
    renderResults();
    modalEl.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(function () {
      if (inputEl) inputEl.focus();
    }, 30);
  }

  function closeSearch() {
    if (!modalEl) return;
    modalEl.classList.remove("open");
    document.body.style.overflow = "";
  }

  window.openPrgynSearch = openSearch;

  document.addEventListener("DOMContentLoaded", function () {
    // Inject a single minimal search trigger button into #navcontent (zero clutter!)
    var nav = document.getElementById("navcontent");
    if (nav && !document.getElementById("prgynNavSearchBtn")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = "prgynNavSearchBtn";
      btn.className = "prgyn-nav-search-btn";
      btn.setAttribute("aria-label", "Search Notes and PYQs (Ctrl+K)");
      btn.setAttribute("title", "Search Notes & PYQs (Ctrl+K)");
      btn.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
        '</svg>' +
        '<span class="prgyn-nav-search-lbl">Search</span>' +
        '<kbd class="prgyn-nav-kbd">⌘K</kbd>';

      btn.addEventListener("click", function () {
        // Close mobile drawer if open
        nav.classList.remove("show");
        var mt = document.getElementById("menuToggle");
        if (mt) {
          mt.classList.remove("open");
          mt.setAttribute("aria-expanded", "false");
        }
        openSearch("all");
      });

      var cta = nav.querySelector(".nav-cta");
      if (cta) {
        nav.insertBefore(btn, cta);
      } else {
        nav.appendChild(btn);
      }
    }

    // Bind any in-page quick search trigger buttons
    document.querySelectorAll("[data-open-search]").forEach(function (el) {
      el.addEventListener("click", function () {
        openSearch(el.getAttribute("data-open-search") || "all");
      });
    });
  });

  // Global Keyboard Shortcut: Ctrl+K / Cmd+K
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modalEl && modalEl.classList.contains("open")) {
        closeSearch();
      } else {
        openSearch("all");
      }
    } else if (e.key === "Escape" && modalEl && modalEl.classList.contains("open")) {
      closeSearch();
    }
  });
})();
