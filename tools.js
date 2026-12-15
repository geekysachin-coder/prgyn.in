document.addEventListener("DOMContentLoaded", () => {
  // 1. Prefetch heavy tool pages on hover for instant loading
  const toolRoutes = ["compiler.html", "notesmaking.html", "graph.html", "science-lab.html", "pdf-editor.html"];
  toolRoutes.forEach((route) => {
    document.querySelectorAll(`a[href="${route}"]`).forEach((linkEl) => {
      linkEl.addEventListener(
        "mouseenter",
        () => {
          if (document.querySelector(`link[data-prefetch="${route}"]`)) return;
          const prefetch = document.createElement("link");
          prefetch.rel = "prefetch";
          prefetch.href = route;
          prefetch.setAttribute("data-prefetch", route);
          document.head.appendChild(prefetch);
        },
        { once: true }
      );
    });
  });

  // 2. Toggle Labs Dropdown on click (for mobile & touch devices)
  document.querySelectorAll(".nav-dropdown-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = btn.closest(".nav-dropdown");
      parent.classList.toggle("open");
    });
  });

  document.addEventListener("click", () => {
    document.querySelectorAll(".nav-dropdown.open").forEach((el) => {
      el.classList.remove("open");
    });
  });
});