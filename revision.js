(function () {
  var REVISED_KEY = "prgyn_revision_done_v1";

  var REVISION_ITEMS = [
    // MATHEMATICS (CALCULUS)
    {
      id: "math-u1-1",
      subject: "maths",
      subjectName: "Mathematics",
      unit: "Unit 1",
      high: true,
      type: "Formula + Theorem",
      q: "Leibniz Theorem for the n-th derivative of a product u(x)·v(x)",
      ans: "If $u$ and $v$ are $n$-times differentiable functions of $x$, then:",
      formula: "$$(uv)_n = \\sum_{r=0}^{n} \\binom{n}{r} u_{n-r} v_r = u_n v + n u_{n-1} v_1 + \\frac{n(n-1)}{2!} u_{n-2} v_2 + \\cdots + u v_n$$",
      tip: "Exam Tip: Choose $v$ as the polynomial factor (like $x^2$) so its higher derivatives vanish quickly.",
      link: "mathsnepsem1.html"
    },
    {
      id: "math-u1-2",
      subject: "maths",
      subjectName: "Mathematics",
      unit: "Unit 1",
      high: true,
      type: "Important Question",
      q: "State & apply Lagrange's Mean Value Theorem (LMVT) and Rolle's Theorem.",
      ans: "If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, there exists $c \\in (a,b)$ such that:",
      formula: "$$f'(c) = \\frac{f(b) - f(a)}{b - a} \\quad \\text{(Rolle's: } f(a)=f(b) \\Rightarrow f'(c)=0\\text{)}$$",
      tip: "High-frequency 5–7 mark proof + inequality verification question in BHU Sem I.",
      link: "calculus.html"
    },
    {
      id: "math-u2-1",
      subject: "maths",
      subjectName: "Mathematics",
      unit: "Unit 2",
      high: true,
      type: "Formula + Theorem",
      q: "Euler's Theorem on Homogeneous Functions of degree n (First & Second Order)",
      ans: "If $u(x,y)$ is homogeneous of degree $n$, i.e. $u(tx, ty) = t^n u(x,y)$, then:",
      formula: "$$x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y} = n u, \\qquad x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = n(n-1)u$$",
      tip: "If $u = \\sin^{-1}\\!\\left(\\frac{x+y}{\\sqrt{x}+\\sqrt{y}}\\right)$, let $z = \\sin u$ first so $z$ is homogeneous!",
      link: "mathsnepsem1.html"
    },
    {
      id: "math-u3-1",
      subject: "maths",
      subjectName: "Mathematics",
      unit: "Unit 3",
      high: true,
      type: "Formula",
      q: "Radius of Curvature (Cartesian & Parametric forms) and Reduction Formula for sin^n(x)",
      ans: "Curvature radius $\\rho$ and Wallis' definite integral for $\\int_0^{\\pi/2} \\sin^n x\\,dx$:",
      formula: "$$\\rho = \\frac{\\left(1 + y_1^2\\right)^{3/2}}{y_2}, \\qquad \\int_{0}^{\\pi/2} \\sin^n x\\,dx = \\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots K$$",
      tip: "Here $K = \\pi/2$ when $n$ is even, and $K = 1$ when $n$ is odd.",
      link: "extrareference.html"
    },
    {
      id: "math-u4-1",
      subject: "maths",
      subjectName: "Mathematics",
      unit: "Unit 4",
      high: false,
      type: "Important Question",
      q: "D'Alembert's Ratio Test & Cauchy's Root Test for Convergence of Positive Series",
      ans: "For $\\sum u_n$ with $u_n > 0$, evaluate $L = \\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n}$ or $L = \\lim_{n\\to\\infty} (u_n)^{1/n}$:",
      formula: "$$L < 1 \\Rightarrow \\text{Convergent}, \\quad L > 1 \\Rightarrow \\text{Divergent}, \\quad L = 1 \\Rightarrow \\text{Test Fails (use Raabe's)}$$",
      tip: "When Ratio Test fails at $L=1$, immediately apply Raabe's test: $\\lim n\\left(\\frac{u_n}{u_{n+1}} - 1\\right)$.",
      link: "calculus.html"
    },

    // PHYSICS (MECHANICS & RELATIVITY)
    {
      id: "phy-u1-1",
      subject: "physics",
      subjectName: "Physics",
      unit: "Unit 1",
      high: true,
      type: "Important Question",
      q: "Coriolis Force & Centrifugal Force in a Rotating Frame of Reference",
      ans: "For a particle of mass $m$ moving with velocity $\\vec{v}'$ in a frame rotating at angular velocity $\\vec{\\omega}$:",
      formula: "$$\\vec{F}_{\\text{eff}} = \\vec{F}_{\\text{real}} - 2m(\\vec{\\omega} \\times \\vec{v}') - m\\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$$",
      tip: "Frequently asked: Prove eastward deflection of a freely falling body & cyclone rotation direction.",
      link: "physicsnepsem1.html"
    },
    {
      id: "phy-u2-1",
      subject: "physics",
      subjectName: "Physics",
      unit: "Unit 2",
      high: true,
      type: "Formula + Derivation",
      q: "Moment of Inertia: Parallel & Perpendicular Axes Theorems + Solid Sphere",
      ans: "Relating $I$ about any axis at distance $d$ from CM, and $I$ of a solid sphere of mass $M$, radius $R$:",
      formula: "$$I = I_{\\text{CM}} + M d^2, \\qquad I_z = I_x + I_y \\;(\\text{lamina}), \\qquad I_{\\text{sphere}} = \\frac{2}{5}MR^2$$",
      tip: "Remember hollow sphere is $\\frac{2}{3}MR^2$, solid cylinder is $\\frac{1}{2}MR^2$.",
      link: "physicsnotessem1.html"
    },
    {
      id: "phy-u3-1",
      subject: "physics",
      subjectName: "Physics",
      unit: "Unit 3",
      high: true,
      type: "Formula",
      q: "Relations Between Elastic Constants (Y, K, η, σ)",
      ans: "Connect Young's modulus ($Y$), Bulk modulus ($K$), Modulus of rigidity ($\\eta$), and Poisson's ratio ($\\sigma$):",
      formula: "$$Y = 3K(1 - 2\\sigma) = 2\\eta(1 + \\sigma), \\qquad \\frac{9}{Y} = \\frac{1}{K} + \\frac{3}{\\eta}$$",
      tip: "Limiting theoretical values of Poisson's ratio: $-1 \\le \\sigma \\le 0.5$ (practical: $0$ to $0.5$).",
      link: "physicsnotessem1.html"
    },
    {
      id: "phy-u4-1",
      subject: "physics",
      subjectName: "Physics",
      unit: "Unit 4",
      high: true,
      type: "Important Question",
      q: "Lorentz Transformation Equations, Time Dilation & Relativistic Energy-Momentum",
      ans: "For frame $S'$ moving along $+x$ with speed $v$ and $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$:",
      formula: "$$x' = \\gamma(x - vt), \\quad t' = \\gamma\\!\\left(t - \\frac{vx}{c^2}\\right), \\quad E^2 = p^2 c^2 + m_0^2 c^4$$",
      tip: "Also revise Michelson–Morley null result & relativistic velocity addition $u_x = \\frac{u'_x + v}{1 + u'_x v/c^2}$.",
      link: "physicsnepsem1.html"
    },

    // CHEMISTRY
    {
      id: "chem-u1-1",
      subject: "chemistry",
      subjectName: "Chemistry",
      unit: "Unit 1",
      high: true,
      type: "Formula + Concept",
      q: "Schrödinger Wave Equation, de Broglie Wavelength & Heisenberg Uncertainty Principle",
      ans: "Time-independent 3D wave equation and minimum position-momentum uncertainty:",
      formula: "$$\\nabla^2 \\psi + \\frac{8\\pi^2 m}{h^2}(E - V)\\psi = 0, \\qquad \\lambda = \\frac{h}{mv}, \\qquad \\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$$",
      tip: "Memorize physical significance of $\\psi$ (wave amplitude) vs $|\\psi|^2$ (probability density).",
      link: "chemnepsem1.html"
    },
    {
      id: "chem-u2-1",
      subject: "chemistry",
      subjectName: "Chemistry",
      unit: "Unit 2",
      high: true,
      type: "Important Question",
      q: "VSEPR Theory, Hybridization & Fajans' Rules for Covalent Character",
      ans: "Steric number formula $H$ and Bond Order in Molecular Orbital Theory (MOT):",
      formula: "$$H = \\frac{1}{2}(V + M - C + A), \\qquad \\text{Bond Order} = \\frac{N_b - N_a}{2}$$",
      tip: "Fajans' Rules: Small cation + large anion + high charge = higher polarization & covalent character.",
      link: "chemnepsem1.html"
    },
    {
      id: "chem-u3-1",
      subject: "chemistry",
      subjectName: "Chemistry",
      unit: "Unit 3",
      high: false,
      type: "Important Question",
      q: "Born–Haber Cycle & Lattice Energy (Born–Landé Equation)",
      ans: "Relates enthalpy of formation $\\Delta H_f$ to sublimation, ionization, dissociation, electron affinity & lattice energy $U_0$:",
      formula: "$$U_0 = -\\frac{N_A A z^+ z^- e^2}{4\\pi\\varepsilon_0 r_0}\\left(1 - \\frac{1}{n}\\right)$$",
      tip: "Draw the complete Hess's Law cycle diagram for NaCl to score full marks.",
      link: "chemnepsem1.html"
    },
    {
      id: "chem-u4-1",
      subject: "chemistry",
      subjectName: "Chemistry",
      unit: "Unit 4",
      high: true,
      type: "Concept + Mechanism",
      q: "Inductive, Resonance & Hyperconjugation Effects — Carbocation Stability Order",
      ans: "Hyperconjugation (no-bond resonance) + $+I$ effect governs alkyl carbocation stability:",
      formula: "$$3^\\circ \\text{ (Tertiary)} > 2^\\circ \\text{ (Secondary)} > 1^\\circ \\text{ (Primary)} > \\text{CH}_3^+$$",
      tip: "For Carbanions, the stability order reverses ($\\text{CH}_3^- > 1^\\circ > 2^\\circ > 3^\\circ$).",
      link: "chemnepsem1.html"
    },

    // COMPUTER SCIENCE (C PROGRAMMING)
    {
      id: "cs-u1-1",
      subject: "cs",
      subjectName: "Computer Science",
      unit: "Unit 1",
      high: true,
      type: "Important Question",
      q: "Call by Value vs Call by Reference in C (Swap Two Numbers Using Pointers)",
      ans: "Call by Value passes copies (original variables unchanged). Call by Reference passes addresses using pointers:",
      formula: "<code>void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }</code>",
      tip: "Always write a 3-line dry run with memory addresses (e.g., 1000, 1004) in the exam.",
      link: "cs-nepsem1.html"
    },
    {
      id: "cs-u2-1",
      subject: "cs",
      subjectName: "Computer Science",
      unit: "Unit 2",
      high: true,
      type: "Important Question",
      q: "Recursion in C — Factorial, Fibonacci & Base Case Importance",
      ans: "A function calling itself directly or indirectly until a terminating base case is reached:",
      formula: "<code>long fact(int n) { return (n <= 1) ? 1 : n * fact(n - 1); }</code>",
      tip: "Without a base case, stack overflow occurs. Mention call-stack frame overhead vs iteration.",
      link: "c.html"
    },
    {
      id: "cs-u3-1",
      subject: "cs",
      subjectName: "Computer Science",
      unit: "Unit 3",
      high: true,
      type: "Important Question",
      q: "Dynamic Memory Allocation (malloc, calloc, realloc, free) & Structure vs Union",
      ans: "malloc allocates uninitialized bytes; calloc allocates zero-initialized blocks; free prevents memory leaks:",
      formula: "<code>int *p = (int *)calloc(n, sizeof(int)); /* ... */ free(p);</code>",
      tip: "Structure allocates sum of all member sizes; Union allocates only the size of the largest member.",
      link: "c.html"
    },
    {
      id: "cs-u4-1",
      subject: "cs",
      subjectName: "Computer Science",
      unit: "Unit 4",
      high: false,
      type: "Concept",
      q: "Storage Classes in C (auto, static, extern, register)",
      ans: "Compare Scope, Lifetime, Default Value, and Memory Location across all four storage classes:",
      formula: "<code>static int count = 0; // Retains value between function calls</code>",
      tip: "Default value: auto/register = garbage; static/extern = 0.",
      link: "cs-nepsem1.html"
    },

    // STATISTICS (STAMN11 / STAMJ11)
    {
      id: "stat-u1-1",
      subject: "stats",
      subjectName: "Statistics",
      unit: "Unit 1",
      high: true,
      type: "Formula",
      q: "Empirical Relation Between Mean, Median & Mode + AM >= GM >= HM",
      ans: "For a moderately asymmetrical (skewed) distribution and positive observations:",
      formula: "$$\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}, \\qquad \\text{AM} \\ge \\text{GM} \\ge \\text{HM}$$",
      tip: "For two positive numbers $a, b$: $\\text{GM}^2 = \\text{AM} \\times \\text{HM}$.",
      link: "statistics.html"
    },
    {
      id: "stat-u2-1",
      subject: "stats",
      subjectName: "Statistics",
      unit: "Unit 2",
      high: true,
      type: "Formula",
      q: "Central Moments, Variance, Skewness (β1) & Kurtosis (β2)",
      ans: "Pearson's coefficients of skewness and kurtosis from central moments $\\mu_2, \\mu_3, \\mu_4$:",
      formula: "$$\\beta_1 = \\frac{\\mu_3^2}{\\mu_2^3}, \\qquad \\beta_2 = \\frac{\\mu_4}{\\mu_2^2} \\;(\\text{Normal: } \\beta_2 = 3,\\; \\gamma_2 = \\beta_2 - 3)$$",
      tip: "$\\beta_2 > 3$: Leptokurtic, $\\beta_2 = 3$: Mesokurtic, $\\beta_2 < 3$: Platykurtic.",
      link: "statistics.html"
    },
    {
      id: "stat-u3-1",
      subject: "stats",
      subjectName: "Statistics",
      unit: "Unit 3",
      high: true,
      type: "Formula + Theorem",
      q: "Karl Pearson's Correlation Coefficient (r) & Regression Coefficients (b_yx, b_xy)",
      ans: "Correlation is the geometric mean of the two regression coefficients (with same sign):",
      formula: "$$r = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y}, \\qquad r^2 = b_{yx} \\cdot b_{xy}, \\qquad -1 \\le r \\le 1$$",
      tip: "If $b_{yx} > 1$, then $b_{xy}$ MUST be less than $1$ since $r^2 \\le 1$.",
      link: "statistics.html"
    },
    {
      id: "stat-u4-1",
      subject: "stats",
      subjectName: "Statistics",
      unit: "Unit 4",
      high: true,
      type: "Formula",
      q: "Yule's Coefficient of Association (Q) & Coefficient of Colligation (Y)",
      ans: "For a $2\\times 2$ contingency table with frequencies $(AB), (A\\beta), (\\alpha B), (\\alpha\\beta)$:",
      formula: "$$Q = \\frac{(AB)(\\alpha\\beta) - (A\\beta)(\\alpha B)}{(AB)(\\alpha\\beta) + (A\\beta)(\\alpha B)}, \\qquad Y = \\frac{1 - \\sqrt{\\frac{(A\\beta)(\\alpha B)}{(AB)(\\alpha\\beta)}}}{1 + \\sqrt{\\frac{(A\\beta)(\\alpha B)}{(AB)(\\alpha\\beta)}}}, \\qquad Q = \\frac{2Y}{1 + Y^2}$$",
      tip: "Very high-weightage numerical & proof question in BHU STAMN11.",
      link: "statistics.html"
    },

    // AYURVEDA (VAC)
    {
      id: "ayur-u1-1",
      subject: "ayurveda",
      subjectName: "Ayurveda",
      unit: "Unit 1",
      high: true,
      type: "Important Question",
      q: "Panchamahabhuta Siddhanta & Tridosha Theory (Vata, Pitta, Kapha)",
      ans: "Every matter is composed of 5 elements (Akasha, Vayu, Agni, Jala, Prithvi) forming the 3 biological humors:",
      formula: "$$\\text{Vata} = \\text{Akasha} + \\text{Vayu}, \\quad \\text{Pitta} = \\text{Agni} + \\text{Jala}, \\quad \\text{Kapha} = \\text{Jala} + \\text{Prithvi}$$",
      tip: "Always mention Swastha definition: Samadosha, Samagnischa, Samadhatu Malakriya.",
      link: "ayurvedasem1.html"
    },
    {
      id: "ayur-u2-1",
      subject: "ayurveda",
      subjectName: "Ayurveda",
      unit: "Unit 2",
      high: true,
      type: "Concept",
      q: "Sapta Dhatu (7 Body Tissues) & Tri-Mala (Waste Products) in Sequence",
      ans: "Progressive tissue nourishment sequence (Dhatu Parinama) from digested food (Ahara Rasa):",
      formula: "$$\\text{Rasa} \\to \\text{Rakta} \\to \\text{Mamsa} \\to \\text{Meda} \\to \\text{Asthi} \\to \\text{Majja} \\to \\text{Shukra}$$",
      tip: "Tri-Mala: Purisha (faeces), Mutra (urine), and Sweda (sweat). Mention Ojas as final essence.",
      link: "ayurvedapyqsem1.html"
    },
    {
      id: "ayur-u3-1",
      subject: "ayurveda",
      subjectName: "Ayurveda",
      unit: "Unit 3",
      high: false,
      type: "Important Question",
      q: "Dinacharya (Daily Regimen), Ritucharya (Seasonal Regimen) & Shad Rasa (6 Tastes)",
      ans: "Six tastes balance specific doshas in diet (Ahara Vidhi):",
      formula: "$$\\text{Madhura, Amla, Lavana} \\downarrow \\text{Vata} \\quad | \\quad \\text{Katu, Tikta, Kashaya} \\downarrow \\text{Kapha}$$",
      tip: "Mention Brahma Muhurta awakening, Abhyanga, Vyayama, and 6 Indian seasons (Ritus).",
      link: "ayurvedasem1.html"
    }
  ];

  var activeSubject = "all";
  var activeUnit = "all";
  var highOnly = false;
  var recallMode = false;
  var searchQuery = "";
  var revisedMap = {};

  function loadRevised() {
    try {
      var raw = localStorage.getItem(REVISED_KEY);
      if (raw) revisedMap = JSON.parse(raw) || {};
    } catch (e) {
      revisedMap = {};
    }
  }

  function saveRevised() {
    try {
      localStorage.setItem(REVISED_KEY, JSON.stringify(revisedMap));
    } catch (e) {}
  }

  function updateStats(filtered) {
    var totalEl = document.getElementById("revTotalCount");
    var doneEl = document.getElementById("revDoneCount");
    var barFill = document.getElementById("revProgressFill");

    var total = REVISION_ITEMS.length;
    var done = 0;
    for (var i = 0; i < REVISION_ITEMS.length; i++) {
      if (revisedMap[REVISION_ITEMS[i].id]) done++;
    }
    if (totalEl) totalEl.textContent = String(filtered.length);
    if (doneEl) doneEl.textContent = done + " / " + total + " Revised";
    if (barFill) {
      var pct = total > 0 ? Math.round((done / total) * 100) : 0;
      barFill.style.width = pct + "%";
    }
  }

  function renderMath(container) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function renderCards() {
    var grid = document.getElementById("revisionGrid");
    if (!grid) return;

    var q = searchQuery.toLowerCase().trim();
    var filtered = REVISION_ITEMS.filter(function (item) {
      if (activeSubject !== "all" && item.subject !== activeSubject) return false;
      if (activeUnit !== "all" && item.unit !== activeUnit) return false;
      if (highOnly && !item.high) return false;
      if (q) {
        var hay = (item.subjectName + " " + item.unit + " " + item.q + " " + item.ans + " " + item.tip + " " + item.type).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    updateStats(filtered);

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="card rev-empty-card">' +
          '<h3>No matching revision cards</h3>' +
          '<p>Try switching back to All Subjects / All Units or clearing the search filter.</p>' +
        '</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (item) {
      var isDone = Boolean(revisedMap[item.id]);
      var maskedClass = recallMode ? " is-masked" : "";
      var highTag = item.high ? '<span class="rev-high-pill">🔥 High Weightage</span>' : "";
      return (
        '<article class="card rev-card' + (isDone ? ' is-revised' : '') + '" data-rev-id="' + item.id + '">' +
          '<div class="rev-card-top">' +
            '<div class="rev-badges">' +
              '<span class="badge">' + item.subjectName + ' • ' + item.unit + '</span>' +
              highTag +
            '</div>' +
            '<button type="button" class="rev-check-btn' + (isDone ? ' active' : '') + '" data-toggle-done="' + item.id + '">' +
              (isDone ? '✓ Revised' : '○ Mark Revised') +
            '</button>' +
          '</div>' +
          '<h3 class="rev-question">' + item.q + '</h3>' +
          '<div class="rev-answer-wrap' + maskedClass + '" data-reveal-box="' + item.id + '">' +
            '<div class="rev-mask-overlay">' +
              '<button type="button" class="btn-primary rev-reveal-btn">👁 Tap to Recall Formula &amp; Answer</button>' +
            '</div>' +
            '<div class="rev-answer-inner">' +
              '<p class="rev-ans-text">' + item.ans + '</p>' +
              '<div class="formula rev-formula-box">' + item.formula + '</div>' +
              '<div class="rev-tip-line"><strong>⚡ Tip:</strong> ' + item.tip + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="rev-card-foot">' +
            '<span class="rev-type-label">' + item.type + '</span>' +
            '<a href="' + item.link + '" class="shery-card-link">Open Full Module →</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    // Bind Mark Revised buttons
    grid.querySelectorAll("[data-toggle-done]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-toggle-done");
        revisedMap[id] = !revisedMap[id];
        if (!revisedMap[id]) delete revisedMap[id];
        saveRevised();
        renderCards();
      });
    });

    // Bind Individual Recall Reveal toggle
    grid.querySelectorAll("[data-reveal-box]").forEach(function (box) {
      box.addEventListener("click", function () {
        if (box.classList.contains("is-masked")) {
          box.classList.remove("is-masked");
        }
      });
    });

    renderMath(grid);
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadRevised();

    document.querySelectorAll("[data-rev-subj]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeSubject = btn.getAttribute("data-rev-subj");
        document.querySelectorAll("[data-rev-subj]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderCards();
      });
    });

    var unitSelect = document.getElementById("revUnitFilter");
    if (unitSelect) {
      unitSelect.addEventListener("change", function () {
        activeUnit = unitSelect.value;
        renderCards();
      });
    }

    var searchEl = document.getElementById("revSearchInput");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        searchQuery = searchEl.value;
        renderCards();
      });
    }

    var highBtn = document.getElementById("revHighToggle");
    if (highBtn) {
      highBtn.addEventListener("click", function () {
        highOnly = !highOnly;
        highBtn.classList.toggle("active", highOnly);
        highBtn.textContent = highOnly ? "🔥 High-Weightage: ON" : "🔥 High-Weightage Only";
        renderCards();
      });
    }

    var recallBtn = document.getElementById("revRecallToggle");
    if (recallBtn) {
      recallBtn.addEventListener("click", function () {
        recallMode = !recallMode;
        recallBtn.classList.toggle("active", recallMode);
        recallBtn.textContent = recallMode ? "🧠 Formula Recall: ON (Hidden)" : "🧠 Quick Formula Recall Mode";
        renderCards();
      });
    }

    // Re-render KaTeX once deferred KaTeX script finishes if not yet ready
    renderCards();
    window.addEventListener("load", function () {
      var grid = document.getElementById("revisionGrid");
      if (grid) renderMath(grid);
    });
  });
})();
