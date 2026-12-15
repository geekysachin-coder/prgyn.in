document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.doc-section');
  const searchInput = document.getElementById('searchInput');
  const searchCount = document.getElementById('searchCount');
  const backToTopBtn = document.getElementById('backToTop');

  // 1. Mobile Sidebar Drawer Toggle
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking a chapter link on mobile
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        sidebar.classList.remove('open');
      });
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (
        sidebar.classList.contains('open') &&
        !sidebar.contains(e.target) &&
        e.target !== menuToggle
      ) {
        sidebar.classList.remove('open');
      }
    });
  }

  // 2. Copy Code Buttons (with fallback for local file:// testing)
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const codeBlock = btn.closest('.code-block');
      const codeEl = codeBlock ? codeBlock.querySelector('pre code') : null;
      if (!codeEl) return;

      const textToCopy = codeEl.innerText;

      const showCopiedState = () => {
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove('copied');
        }, 1500);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy).then(showCopiedState);
      } else {
        const tempArea = document.createElement('textarea');
        tempArea.value = textToCopy;
        tempArea.style.position = 'fixed';
        tempArea.style.opacity = '0';
        document.body.appendChild(tempArea);
        tempArea.select();
        document.execCommand('copy');
        document.body.removeChild(tempArea);
        showCopiedState();
      }
    });
  });

  // 3. Live Topic & Keyword Search Filter
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      let matchedCards = 0;

      sections.forEach((section) => {
        const sectionTitle = section.querySelector('h2')?.innerText.toLowerCase() || '';
        const cards = section.querySelectorAll('.card');
        const sectionMatchesTitle = query !== '' && sectionTitle.includes(query);
        let sectionVisibleCards = 0;

        cards.forEach((card) => {
          const cardText = card.innerText.toLowerCase();
          const isMatch = query === '' || sectionMatchesTitle || cardText.includes(query);

          card.classList.toggle('hidden', !isMatch);
          if (isMatch) {
            sectionVisibleCards++;
            matchedCards++;
          }
        });

        // Hide grid wrappers if all child cards inside them are hidden
        section.querySelectorAll('.grid-2, .grid-3').forEach((grid) => {
          const visibleInGrid = grid.querySelectorAll('.card:not(.hidden)').length;
          grid.classList.toggle('hidden', visibleInGrid === 0);
        });

        // Hide entire section if no cards matched
        section.classList.toggle('hidden', sectionVisibleCards === 0);
      });

      if (searchCount) {
        searchCount.textContent = query ? `${matchedCards} found` : '';
      }
    });
  }

  // 4. Scroll Spy (Active Chapter Highlighting) & Back-to-Top Visibility
  let isTicking = false;

  const handleScroll = () => {
    const scrollPos = window.scrollY;

    // Toggle Back-to-Top button
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollPos > 350);
    }

    // Highlight current chapter in sidebar
    let currentSectionId = '';
    const offset = 140;

    sections.forEach((section) => {
      if (section.classList.contains('hidden')) return;
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentSectionId}`;
        link.classList.toggle('active', isActive);
      });
    }

    isTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!isTicking) {
      window.requestAnimationFrame(handleScroll);
      isTicking = true;
    }
  }, { passive: true });

  // 5. Back-to-Top Smooth Scroll
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});