document.addEventListener("DOMContentLoaded", function () {
  var laptopWorkspace = document.getElementById("laptop-workspace");
  var mobileLockScreen = document.getElementById("mobile-lock-screen");

  var ideSection = document.getElementById("desktop-ide-section");
  var ideWrapper = document.getElementById("desktop-ide-wrapper");
  var ideIframe = document.getElementById("desktop-ide-iframe");
  var ideLoader = document.getElementById("compiler-loader");
  var fullscreenBtn = document.getElementById("desktopFullscreenBtn");

  var latexView = document.getElementById("latex-view");
  var latexActions = document.getElementById("latex-actions");
  var latexInput = document.getElementById("latex-input");
  var latexPreview = document.getElementById("latex-preview");
  var latexSaveStatus = document.getElementById("latex-save-status");
  var latexPdfBtn = document.getElementById("latex-pdf-btn");

  var ideLoaded = false;

  function isMobileOrSmallScreen() {
    var smallViewport = window.innerWidth <= 900;
    var mobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent);
    return smallViewport || mobileUA;
  }

  function syncDeviceAccess() {
    var blocked = isMobileOrSmallScreen();
    if (blocked) {
      if (laptopWorkspace) laptopWorkspace.style.display = "none";
      if (mobileLockScreen) mobileLockScreen.style.display = "flex";
    } else {
      if (mobileLockScreen) mobileLockScreen.style.display = "none";
      if (laptopWorkspace) laptopWorkspace.style.display = "block";
      if (!ideLoaded && ideIframe) {
        ideLoaded = true;
        ideIframe.src = "https://onecompiler.com/embed/?theme=dark";
      }
    }
  }

  syncDeviceAccess();
  window.addEventListener("resize", syncDeviceAccess);

  // ---------- MODE SWITCHER (All-Language IDE vs LaTeX Studio) ----------
  var modeButtons = document.querySelectorAll("[data-desktop-mode]");
  modeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-desktop-mode");
      modeButtons.forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-desktop-mode") === mode);
      });
      if (ideSection) ideSection.style.display = mode === "ide" ? "block" : "none";
      if (latexView) latexView.classList.toggle("active", mode === "latex");
      if (latexActions) latexActions.classList.toggle("visible", mode === "latex");
      if (fullscreenBtn) fullscreenBtn.style.display = mode === "ide" ? "inline-flex" : "none";
      if (mode === "latex") compileLatex();
    });
  });

  if (ideIframe && ideLoader) {
    ideIframe.addEventListener("load", function () {
      if (ideIframe.src && ideIframe.src.indexOf("onecompiler.com") !== -1) {
        ideLoader.style.display = "none";
      }
    });
  }

  if (fullscreenBtn && ideWrapper) {
    fullscreenBtn.addEventListener("click", function () {
      if (!document.fullscreenElement) {
        if (ideWrapper.requestFullscreen) ideWrapper.requestFullscreen().catch(function () {});
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    });
  }

  // ---------- LIVE LATEX STUDIO ----------
  var LATEX_STORAGE_KEY = "prgyn_latex_doc_v1";
  var DEFAULT_LATEX = [
    "\\title{B.Sc. Mathematics — Calculus Assignment}",
    "\\author{Prgyn Study Portal • NEP 2020}",
    "",
    "\\section*{1. Convergence of Series}",
    "Test the convergence of the positive-term series using D'Alembert's Ratio Test:",
    "$$\\sum_{n=1}^{\\infty} \\frac{n!}{n^n}$$",
    "",
    "Let $u_n = \\frac{n!}{n^n}$. Then:",
    "$$\\lim_{n \\to \\infty} \\frac{u_{n+1}}{u_n} = \\lim_{n \\to \\infty} \\frac{1}{\\left(1 + \\frac{1}{n}\\right)^n} = \\frac{1}{e} < 1$$",
    "Hence, by the Ratio Test, the given series is \\textbf{convergent}.",
    "",
    "\\section*{2. Euler's Theorem on Homogeneous Functions}",
    "If $u(x,y)$ is a homogeneous function of degree $n$, then:",
    "$$x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = n u$$"
  ].join("\n");

  function escapeHtml(str) {
    return str
      .split("&").join("&amp;")
      .split("<").join("&lt;")
      .split(">").join("&gt;");
  }

  function compileLatex() {
    if (!latexInput || !latexPreview) return;
    var raw = latexInput.value;
    try { localStorage.setItem(LATEX_STORAGE_KEY, raw); } catch (e) {}
    if (latexSaveStatus) latexSaveStatus.textContent = "Auto-saved ✓";

    var mathBlocks = [];
    var mathRe = new RegExp("(\\$\\$[\\s\\S]*?\\$\\$|\\$[^$\\n]+?\\$)", "g");
    var protectedText = raw.replace(mathRe, function (match) {
      mathBlocks.push(match);
      return "@@MATH_" + (mathBlocks.length - 1) + "@@";
    });

    var html = escapeHtml(protectedText)
      .replace(new RegExp("\\\\title\\{([^}]*)\\}", "g"), "<h1>$1</h1>")
      .replace(new RegExp("\\\\author\\{([^}]*)\\}", "g"), '<div class="doc-author">$1</div>')
      .replace(new RegExp("\\\\section\\*?\\{([^}]*)\\}", "g"), "<h2>$1</h2>")
      .replace(new RegExp("\\\\subsection\\*?\\{([^}]*)\\}", "g"), "<h3>$1</h3>")
      .replace(new RegExp("\\\\textbf\\{([^}]*)\\}", "g"), "<strong>$1</strong>")
      .replace(new RegExp("\\\\textit\\{([^}]*)\\}", "g"), "<em>$1</em>")
      .replace(new RegExp("\\\\underline\\{([^}]*)\\}", "g"), "<u>$1</u>");

    var chunks = html.split(new RegExp("\\n{2,}"));
    var built = [];
    chunks.forEach(function (block) {
      var t = block.trim();
      if (!t) return;
      if (t.indexOf("<h1") === 0 || t.indexOf("<h2") === 0 || t.indexOf("<h3") === 0 || t.indexOf("<div") === 0) {
        built.push(t);
      } else {
        built.push("<p>" + t.split("\n").join("<br>") + "</p>");
      }
    });

    html = built.join("").replace(new RegExp("@@MATH_(\\d+)@@", "g"), function (_, idx) {
      return mathBlocks[Number(idx)];
    });
    latexPreview.innerHTML = html;

    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(latexPreview, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }
  }

  var snippetMap = {
    frac: "\\frac{a}{b}",
    integral: "\\int_{0}^{\\infty} e^{-x^2}\\,dx",
    limit: "\\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n = e",
    matrix: "$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$$"
  };

  document.querySelectorAll("[data-latex-snippet]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!latexInput) return;
      var snippet = snippetMap[btn.getAttribute("data-latex-snippet")] || "";
      var start = latexInput.selectionStart || 0;
      var end = latexInput.selectionEnd || 0;
      var text = latexInput.value;
      latexInput.value = text.substring(0, start) + snippet + text.substring(end);
      latexInput.focus();
      latexInput.selectionStart = latexInput.selectionEnd = start + snippet.length;
      compileLatex();
    });
  });

  if (latexPdfBtn) {
    latexPdfBtn.addEventListener("click", function () {
      if (!latexPreview || typeof window.html2pdf !== "function") return;
      latexPdfBtn.disabled = true;
      latexPdfBtn.textContent = "Generating PDF...";
      window.html2pdf()
        .set({
          margin: 14,
          filename: "Prgyn-LaTeX-Document.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
        })
        .from(latexPreview)
        .save()
        .finally(function () {
          latexPdfBtn.disabled = false;
          latexPdfBtn.textContent = "Export PDF ↓";
        });
    });
  }

  if (latexInput) {
    var savedDoc = null;
    try { savedDoc = localStorage.getItem(LATEX_STORAGE_KEY); } catch (e) {}
    latexInput.value = savedDoc !== null ? savedDoc : DEFAULT_LATEX;
    latexInput.addEventListener("input", function () {
      if (latexSaveStatus) latexSaveStatus.textContent = "Compiling...";
      compileLatex();
    });
  }
});
