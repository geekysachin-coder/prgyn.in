let currentSlide = 0;

const sliderTrack = document.getElementById('sliderTrack');
const slideGlider = document.getElementById('slideGlider');
const slideTabs = document.querySelectorAll('.slide-tab');
const slides = document.querySelectorAll('.pdf-slide');
const prevBtn = document.getElementById('prevSlideBtn');
const nextBtn = document.getElementById('nextSlideBtn');
const sliderViewport = document.getElementById('sliderViewport');
const notesWrapper = document.querySelector('.notes-wrapper');

const totalSlides = slides.length;

// Set dynamic track & slide widths based on number of slides (2 for Math, 4 for Web Dev)
if (sliderTrack && totalSlides > 0) {
  sliderTrack.style.width = `${totalSlides * 100}%`;
  slides.forEach(slide => {
    slide.style.width = `${100 / totalSlides}%`;
  });
}

// Position blue glider dynamically on the active tab (works across desktop & 2x2 mobile grid)
function updateGlider() {
  const activeTab = slideTabs[currentSlide];
  if (!slideGlider || !activeTab) return;

  slideGlider.style.width = `${activeTab.offsetWidth}px`;
  slideGlider.style.height = `${activeTab.offsetHeight}px`;
  slideGlider.style.transform = `translate(${activeTab.offsetLeft - 5}px, ${activeTab.offsetTop - 5}px)`;
}

// 1. Switch Slide Function
function goToSlide(index) {
  if (index < 0 || index >= totalSlides) return;
  currentSlide = index;

  // Reveal all slides briefly during slide transition
  slides.forEach(s => {
    s.style.maxHeight = 'none';
    s.style.visibility = 'visible';
  });

  // Slide horizontal track
  const stepPercent = 100 / totalSlides;
  sliderTrack.style.transform = `translateX(-${currentSlide * stepPercent}%)`;

  // Update active tab styling
  slideTabs.forEach((tab, i) => {
    const isActive = i === currentSlide;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  updateGlider();

  // Update Prev / Next buttons
  if (prevBtn) prevBtn.disabled = currentSlide === 0;
  if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;

  // Collapse inactive slides after transition so page height fits current module cleanly
  setTimeout(() => {
    slides.forEach((s, i) => {
      if (i !== currentSlide) {
        s.style.maxHeight = '0px';
        s.style.visibility = 'hidden';
      }
    });
  }, 460);

  // Smooth scroll back to switcher if user clicked bottom button
  const switcherBox = document.querySelector('.pdf-switcher-box');
  if (switcherBox && window.scrollY > switcherBox.offsetTop + 120) {
    switcherBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Tab click listeners
slideTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetIndex = parseInt(tab.getAttribute('data-slide'), 10);
    goToSlide(targetIndex);
  });
});

// Arrow button listeners
if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

// Recalculate glider position on window resize
window.addEventListener('resize', updateGlider);

// 2. Touch Swipe Support (Mobile Left / Right Swipe)
let touchStartX = 0;
let touchStartY = 0;

if (sliderViewport) {
  sliderViewport.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  sliderViewport.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;
    const diffX = touchStartX - touchEndX;
    const diffY = Math.abs(touchStartY - touchEndY);

    if (Math.abs(diffX) > 60 && diffY < 80) {
      if (diffX > 0 && currentSlide < totalSlides - 1) {
        goToSlide(currentSlide + 1);
      } else if (diffX < 0 && currentSlide > 0) {
        goToSlide(currentSlide - 1);
      }
    }
  }, { passive: true });
}

// Keyboard Left / Right Arrow Support
document.addEventListener('keydown', (e) => {
  if (document.activeElement.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
  if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
});

// 3. Live Search Across All Slides (Updates match count on each tab)
const searchInput = document.getElementById('noteSearch');
const allNoteBoxes = document.querySelectorAll('.note-box');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();

    slides.forEach((slide, slideIdx) => {
      const boxes = slide.querySelectorAll('.note-box');
      let visibleCount = 0;

      boxes.forEach(box => {
        const match = box.innerText.toLowerCase().includes(query);
        box.classList.toggle('hidden', !match);
        if (match) visibleCount++;
      });

      const countBadge = document.getElementById(`countSlide${slideIdx}`);
      if (countBadge) {
        countBadge.textContent = query ? `${visibleCount} Matches` : `${boxes.length} Topics`;
      }
    });
  });
}

// 4. Copy Code / Formula Button
function copyCode(button) {
  const text = button.nextElementSibling.innerText;
  navigator.clipboard.writeText(text).then(() => {
    const oldText = button.innerText;
    button.innerText = 'Copied!';
    setTimeout(() => {
      button.innerText = oldText;
    }, 1500);
  });
}

// 5. Independent Revision Progress Tracker per Subject Page
const STORAGE_KEY = (notesWrapper && notesWrapper.getAttribute('data-storage-key')) || 'prgyn_sec_math_revised';
let revisedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

function updateProgressUI() {
  const total = allNoteBoxes.length;
  allNoteBoxes.forEach(box => {
    const id = box.getAttribute('data-id');
    const btn = box.querySelector('.revise-check');
    if (revisedIds.includes(id)) {
      box.classList.add('revised');
      if (btn) btn.textContent = '✓ Revised';
    } else {
      box.classList.remove('revised');
      if (btn) btn.textContent = '✓ Mark Revised';
    }
  });

  const progressText = document.getElementById('progressText');
  if (progressText) {
    progressText.textContent = `${revisedIds.length} / ${total} Topics Revised`;
  }
}

function toggleRevised(btn) {
  const card = btn.closest('.note-box');
  const id = card.getAttribute('data-id');
  if (revisedIds.includes(id)) {
    revisedIds = revisedIds.filter(item => item !== id);
  } else {
    revisedIds.push(id);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(revisedIds));
  updateProgressUI();
}

const resetBtn = document.getElementById('resetProgress');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    revisedIds = [];
    localStorage.removeItem(STORAGE_KEY);
    updateProgressUI();
  });
}

// Initialize Slide 0 & Progress
goToSlide(0);
updateProgressUI();