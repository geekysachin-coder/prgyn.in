document.addEventListener("DOMContentLoaded", function () {
  var STORAGE_KEY = "prgyn_mobile_weblab_v15";

  var codeInput = document.getElementById("mobile-code-input");
  var lineNums = document.getElementById("mobile-line-nums");
  var previewFrame = document.getElementById("mobile-preview-frame");
  var consoleOutput = document.getElementById("mobile-console-out");
  var consoleBadge = document.getElementById("console-count-badge");

  var runBtn = document.getElementById("runMobileBtn");
  var runFsBtn = document.getElementById("runFullScreenBtn");
  var openFsBtn = document.getElementById("openFullScreenBtn");
  var resetBtn = document.getElementById("resetMobileBtn");
  var clearConsoleBtn = document.getElementById("clearConsoleBtn");
  var downloadBtn = document.getElementById("downloadHtmlBtn");
  var autoRunCheck = document.getElementById("autoRunToggle");

  // Fullscreen Output Overlay Elements
  var fsOverlay = document.getElementById("fs-output-overlay");
  var fsFrame = document.getElementById("fs-preview-frame");
  var fsConsoleOut = document.getElementById("fs-console-out");
  var fsConsoleBadge = document.getElementById("fs-console-badge");
  var fsCloseBtn = document.getElementById("fsCloseBtn");
  var fsRerunBtn = document.getElementById("fsRerunBtn");
  var fsPanePreview = document.getElementById("fs-pane-preview");
  var fsPaneConsole = document.getElementById("fs-pane-console");

  var defaultFiles = {
    html:
      '<div class="hero-box">\n' +
      '  <span class="tag">PRGYN MOBILE LAB</span>\n' +
      '  <h2>Hello, Coder!</h2>\n' +
      '  <p>Edit HTML, CSS, or JS above and tap Run.</p>\n' +
      '  <button id="tapBtn">Click Me</button>\n' +
      '  <p id="counterText">Clicks: 0</p>\n' +
      '</div>',
    css:
      'body {\n' +
      '  margin: 0;\n' +
      '  min-height: 100vh;\n' +
      '  display: grid;\n' +
      '  place-items: center;\n' +
      '  font-family: system-ui, sans-serif;\n' +
      '  background: #FAF6F0;\n' +
      '  color: #171614;\n' +
      '}\n' +
      '.hero-box {\n' +
      '  background: #ffffff;\n' +
      '  padding: 24px 20px;\n' +
      '  border-radius: 16px;\n' +
      '  text-align: center;\n' +
      '  width: 86%;\n' +
      '  max-width: 320px;\n' +
      '  box-shadow: 0 10px 26px rgba(23, 22, 20, 0.08);\n' +
      '}\n' +
      '.tag {\n' +
      '  font-size: 11px;\n' +
      '  font-weight: 700;\n' +
      '  letter-spacing: 1px;\n' +
      '  color: #0F8B72;\n' +
      '}\n' +
      'button {\n' +
      '  background: #171614;\n' +
      '  color: #FAF6F0;\n' +
      '  border: none;\n' +
      '  padding: 10px 22px;\n' +
      '  border-radius: 999px;\n' +
      '  font-weight: 700;\n' +
      '  cursor: pointer;\n' +
      '}',
    js:
      'let count = 0;\n' +
      'const btn = document.getElementById("tapBtn");\n' +
      'const text = document.getElementById("counterText");\n\n' +
      'console.log("Mobile Web Lab ready!");\n\n' +
      'if (btn) {\n' +
      '  btn.addEventListener("click", function () {\n' +
      '    count++;\n' +
      '    text.textContent = "Clicks: " + count;\n' +
      '    console.log("Button clicked -> count =", count);\n' +
      '  });\n' +
      '}'
  };

  var files = {
    html: defaultFiles.html,
    css: defaultFiles.css,
    js: defaultFiles.js
  };

  try {
    var saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("prgyn_mobile_weblab_v14");
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed && typeof parsed.html === "string") files.html = parsed.html;
      if (parsed && typeof parsed.css === "string") files.css = parsed.css;
      if (parsed && typeof parsed.js === "string") files.js = parsed.js;
    }
  } catch (e) {}

  var activeFile = "html";
  var logCount = 0;

  function saveFiles() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
    } catch (e) {}
  }

  function updateLineNumbers() {
    if (!codeInput || !lineNums) return;
    var lines = codeInput.value.split("\n").length;
    var nums = [];
    for (var i = 1; i <= Math.max(lines, 10); i++) {
      nums.push(i);
    }
    lineNums.textContent = nums.join("\n");
  }

  function renderConsoleEmpty(el) {
    if (el) {
      el.innerHTML = '<div class="console-empty">Console output (console.log / errors) will appear here...</div>';
    }
  }

  function appendConsoleTo(el, type, msg, isFirst) {
    if (!el) return;
    if (isFirst) el.innerHTML = "";
    var row = document.createElement("div");
    row.className = "console-line console-" + type;
    var prefix = type === "error" ? "✖ " : type === "warn" ? "⚠ " : "› ";
    row.textContent = prefix + msg;
    el.appendChild(row);
    el.scrollTop = el.scrollHeight;
  }

  function appendConsole(type, msg) {
    var isFirst = logCount === 0;
    logCount++;
    if (consoleBadge) consoleBadge.textContent = String(logCount);
    if (fsConsoleBadge) fsConsoleBadge.textContent = String(logCount);
    appendConsoleTo(consoleOutput, type, msg, isFirst);
    appendConsoleTo(fsConsoleOut, type, msg, isFirst);
  }

  function clearConsole() {
    logCount = 0;
    if (consoleBadge) consoleBadge.textContent = "0";
    if (fsConsoleBadge) fsConsoleBadge.textContent = "0";
    renderConsoleEmpty(consoleOutput);
    renderConsoleEmpty(fsConsoleOut);
  }

  window.addEventListener("message", function (event) {
    if (!event.data || event.data.source !== "prgyn-mobile-preview") return;
    appendConsole(event.data.level || "log", event.data.message || "");
  });

  function buildFullDocument() {
    var sOpen = "<" + "script>";
    var sClose = "<" + "/script>";
    var consoleHook =
      '(function(){' +
      'function send(lvl,args){try{var txt=[];for(var i=0;i<args.length;i++){var a=args[i];txt.push(typeof a==="object"?JSON.stringify(a):String(a));}parent.postMessage({source:"prgyn-mobile-preview",level:lvl,message:txt.join(" ")},"*");}catch(e){}}' +
      'var oLog=console.log,oErr=console.error,oWarn=console.warn;' +
      'console.log=function(){send("log",arguments);if(oLog)oLog.apply(console,arguments);};' +
      'console.error=function(){send("error",arguments);if(oErr)oErr.apply(console,arguments);};' +
      'console.warn=function(){send("warn",arguments);if(oWarn)oWarn.apply(console,arguments);};' +
      'window.onerror=function(msg,src,ln){send("error",[msg+" (line "+ln+")"]);};' +
      '})();';

    var htmlTrim = (files.html || "").trim();
    var lowerHtml = htmlTrim.toLowerCase();

    // Smart Mode: if user pasted a complete <!DOCTYPE html> or <html> document, render it cleanly without double-wrapping!
    if (lowerHtml.indexOf("<!doctype") === 0 || lowerHtml.indexOf("<html") !== -1) {
      var doc = htmlTrim;
      var hookTag = sOpen + consoleHook + sClose;
      var headIdx = doc.toLowerCase().indexOf("<head>");
      if (headIdx !== -1) {
        doc = doc.slice(0, headIdx + 6) + hookTag + doc.slice(headIdx + 6);
      } else {
        doc = hookTag + doc;
      }
      return doc;
    }

    return (
      '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0">' +
      "<style>" + files.css + "</style>" +
      sOpen + consoleHook + sClose +
      "</head><body>" +
      files.html +
      sOpen + files.js + sClose +
      "</body></html>"
    );
  }

  function runPreview() {
    if (!codeInput) return;
    files[activeFile] = codeInput.value;
    saveFiles();
    clearConsole();
    var doc = buildFullDocument();
    if (previewFrame) previewFrame.srcdoc = doc;
    if (fsOverlay && fsOverlay.classList.contains("open") && fsFrame) {
      fsFrame.srcdoc = doc;
    }
  }

  // ==================== FULL SCREEN OUTPUT OVERLAY ====================
  function openFullScreenOutput() {
    if (!fsOverlay || !fsFrame) return;
    if (codeInput) {
      files[activeFile] = codeInput.value;
      saveFiles();
    }
    clearConsole();
    var doc = buildFullDocument();
    fsFrame.srcdoc = doc;
    if (previewFrame) previewFrame.srcdoc = doc;

    // Default to preview pane inside fullscreen
    switchFsTab("preview");
    fsOverlay.classList.add("open");
    document.body.classList.add("fs-output-active");

    // Hide floating theme toggle while in fullscreen output so nothing covers the screen
    var themeBtn = document.getElementById("prgynThemeToggle");
    if (themeBtn) themeBtn.style.display = "none";
  }

  function closeFullScreenOutput() {
    if (!fsOverlay) return;
    fsOverlay.classList.remove("open");
    document.body.classList.remove("fs-output-active");
    if (fsFrame) fsFrame.srcdoc = "";

    var themeBtn = document.getElementById("prgynThemeToggle");
    if (themeBtn) themeBtn.style.display = "";
  }

  var fsTabs = document.querySelectorAll("[data-fs-tab]");
  function switchFsTab(target) {
    fsTabs.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-fs-tab") === target);
    });
    if (fsPanePreview) fsPanePreview.classList.toggle("active", target === "preview");
    if (fsPaneConsole) fsPaneConsole.classList.toggle("active", target === "console");
  }

  fsTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchFsTab(btn.getAttribute("data-fs-tab"));
    });
  });

  if (runFsBtn) runFsBtn.addEventListener("click", openFullScreenOutput);
  if (openFsBtn) openFsBtn.addEventListener("click", openFullScreenOutput);
  if (fsCloseBtn) fsCloseBtn.addEventListener("click", closeFullScreenOutput);
  if (fsRerunBtn) {
    fsRerunBtn.addEventListener("click", function () {
      clearConsole();
      if (fsFrame) fsFrame.srcdoc = buildFullDocument();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && fsOverlay && fsOverlay.classList.contains("open")) {
      closeFullScreenOutput();
    }
  });

  // ==================== FILE TABS (HTML / CSS / JS) ====================
  var fileTabs = document.querySelectorAll("[data-mobile-file]");
  fileTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var nextFile = btn.getAttribute("data-mobile-file");
      if (codeInput) files[activeFile] = codeInput.value;
      activeFile = nextFile;
      fileTabs.forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-mobile-file") === nextFile);
      });
      if (codeInput) {
        codeInput.value = files[nextFile];
        updateLineNumbers();
      }
    });
  });

  // Inline Output View Tabs (Preview / Console)
  var outTabs = document.querySelectorAll("[data-out-tab]");
  var previewPane = document.getElementById("pane-preview");
  var consolePane = document.getElementById("pane-console");

  outTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-out-tab");
      outTabs.forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-out-tab") === target);
      });
      if (previewPane) previewPane.classList.toggle("active", target === "preview");
      if (consolePane) consolePane.classList.toggle("active", target === "console");
    });
  });

  // Quick Coding Keys Bar
  var symbolButtons = document.querySelectorAll("[data-insert-sym]");
  symbolButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!codeInput) return;
      var sym = btn.getAttribute("data-insert-sym");
      if (sym === "TAB") sym = "  ";
      var start = codeInput.selectionStart || 0;
      var end = codeInput.selectionEnd || 0;
      var val = codeInput.value;
      codeInput.value = val.substring(0, start) + sym + val.substring(end);
      codeInput.focus();
      var cursorOffset = (sym === "{}" || sym === "()" || sym === "<>" || sym === '""') ? 1 : sym.length;
      codeInput.selectionStart = codeInput.selectionEnd = start + cursorOffset;
      files[activeFile] = codeInput.value;
      updateLineNumbers();
      saveFiles();
    });
  });

  // Editor Input & Scroll Sync
  var autoRunTimer = null;
  if (codeInput) {
    codeInput.value = files.html;
    updateLineNumbers();

    codeInput.addEventListener("scroll", function () {
      if (lineNums) lineNums.scrollTop = codeInput.scrollTop;
    });

    codeInput.addEventListener("input", function () {
      files[activeFile] = codeInput.value;
      updateLineNumbers();
      saveFiles();
      if (autoRunCheck && autoRunCheck.checked) {
        clearTimeout(autoRunTimer);
        autoRunTimer = setTimeout(runPreview, 450);
      }
    });
  }

  if (runBtn) runBtn.addEventListener("click", runPreview);
  if (clearConsoleBtn) clearConsoleBtn.addEventListener("click", clearConsole);

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      files.html = defaultFiles.html;
      files.css = defaultFiles.css;
      files.js = defaultFiles.js;
      if (codeInput) {
        codeInput.value = files[activeFile];
        updateLineNumbers();
      }
      saveFiles();
      runPreview();
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener("click", function () {
      files[activeFile] = codeInput ? codeInput.value : files[activeFile];
      var sOpen = "<" + "script>";
      var sClose = "<" + "/script>";
      var htmlTrim = (files.html || "").trim();
      var exportHtml =
        htmlTrim.toLowerCase().indexOf("<!doctype") === 0 || htmlTrim.toLowerCase().indexOf("<html") !== -1
          ? htmlTrim
          : '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Prgyn Web Project</title>\n  <style>\n' +
            files.css +
            '\n  </style>\n</head>\n<body>\n' +
            files.html +
            '\n  ' + sOpen + '\n' +
            files.js +
            '\n  ' + sClose + '\n</body>\n</html>';
      var blob = new Blob([exportHtml], { type: "text/html" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "prgyn-web-project.html";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  runPreview();
});
