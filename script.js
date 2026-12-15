// 1. Mobile Navigation Drawer Toggle
const menuToggle = document.getElementById("menuToggle");
const navContent = document.getElementById("navcontent");

if (menuToggle && navContent) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navContent.classList.toggle("show");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close drawer when clicking a link
  navContent.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navContent.classList.remove("show");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Close drawer when clicking outside
  document.addEventListener("click", (e) => {
    if (!navContent.contains(e.target) && !menuToggle.contains(e.target)) {
      navContent.classList.remove("show");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// 2. Contact Form Handler (Index Page)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    formStatus.style.color = "#767067";
    formStatus.textContent = "Sending message...";

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    })
      .then(async (response) => {
        const result = await response.json();
        if (response.status === 200) {
          formStatus.style.color = "#0F8B72";
          formStatus.textContent = "Message sent successfully! We will reply soon.";
          contactForm.reset();
        } else {
          formStatus.style.color = "#DC2626";
          formStatus.textContent = result.message || "Something went wrong, please try again.";
        }
      })
      .catch(() => {
        formStatus.style.color = "#DC2626";
        formStatus.textContent = "Network error! Please check your internet connection.";
      });
  });
}

// 3. Mascot Widget Mobile Tap & Close Support
const mascotWidget = document.getElementById("mascotWidget");
const mascotCharacter = document.getElementById("mascotCharacter");
const closeMascot = document.getElementById("closeMascot");

if (closeMascot && mascotWidget) {
  closeMascot.addEventListener("click", () => {
    mascotWidget.style.display = "none";
  });
}

if (mascotCharacter && mascotWidget) {
  mascotCharacter.addEventListener("click", () => {
    mascotWidget.classList.toggle("active");
  });
}

// 4. Subject Live Search Filter (PYQs, Notes, Question Bank Pages)
const subjectSearch = document.getElementById("subjectSearch");
const cardsGrid = document.getElementById("cardsGrid");

if (subjectSearch && cardsGrid) {
  subjectSearch.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const cards = cardsGrid.querySelectorAll(".card");
    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? "flex" : "none";
    });
  });
}

// 5. GSAP Animations (Only runs if GSAP is loaded on the page)
if (typeof gsap !== "undefined") {
  const tl = gsap.timeline();

  if (document.querySelector("#title")) {
    tl.from("#title", {
      y: -25,
      duration: 0.7,
      opacity: 0,
    });
  }

  if (document.querySelector("#tagline")) {
    tl.from(
      "#tagline",
      {
        y: 25,
        duration: 0.7,
        opacity: 0,
      },
      "-=0.5"
    );
  }

  if (document.querySelector(".tg")) {
    tl.from(
      ".tg",
      {
        y: 20,
        duration: 0.6,
        opacity: 0,
        stagger: 0.15,
      },
      "-=0.4"
    );
  }

  
  if (document.querySelector(".hero-actions")) {
    tl.from(
      ".hero-actions",
      {
        y: 20,
        duration: 0.6,
        opacity: 0,
        stagger: 0.15,
      },
      "-=0.3"
    );
  }

  if (document.querySelector(".comparison-container")) {
    tl.from(
      ".comparison-container",
      {
        y: 30,
        duration: 0.7,
        opacity: 0,
      },
      "-=0.2"
    );
  }
}
