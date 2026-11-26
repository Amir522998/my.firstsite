(function initFAQ() {
      const searchInput = document.getElementById('faq-search-input');
      const searchCount = document.getElementById('search-count');
      const searchCountBadge = searchCount ? searchCount.querySelector('span') : null;
      const filterPills = document.querySelectorAll('.filter-pill');
      const faqItems = document.querySelectorAll('.faq-item');
      const emptyState = document.getElementById('faq-empty-state');
      const resetBtn = document.getElementById('faq-reset-search');

      let currentCategory = 'all';
      let searchQuery = '';

      function applyFilters() {
        let visibleCount = 0;
        const normalizedQuery = searchQuery.trim().toLowerCase();

        faqItems.forEach(item => {
          const itemCategory = item.getAttribute('data-category');
          const textContent = item.textContent.toLowerCase();

          const matchesCategory = (currentCategory === 'all' || itemCategory === currentCategory);
          const matchesSearch = (!normalizedQuery || textContent.includes(normalizedQuery));

          if (matchesCategory && matchesSearch) {
            item.classList.remove('hidden');
            visibleCount++;
            if (normalizedQuery) {
              item.setAttribute('open', 'true');
            }
          } else {
            item.classList.add('hidden');
            item.removeAttribute('open');
          }
        });

        // Toggle Empty state
        if (visibleCount === 0) {
          emptyState?.classList.remove('hidden');
        } else {
          emptyState?.classList.add('hidden');
        }

        // Update Search Counter Badge
        if (searchQuery.trim() && searchCountBadge) {
          searchCount.classList.remove('hidden');
          searchCountBadge.textContent = visibleCount.toLocaleString('fa-IR') + ' نتیجه';
        } else if (searchCount) {
          searchCount.classList.add('hidden');
        }
      }

      // Filter Pill Clicking
      filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
          filterPills.forEach(p => {
            p.classList.remove('bg-inverse-surface', 'text-inverse-on-surface', 'shadow-sm', 'active-pill');
            p.classList.add('bg-surface-container', 'text-on-surface');
          });

          pill.classList.remove('bg-surface-container', 'text-on-surface');
          pill.classList.add('bg-inverse-surface', 'text-inverse-on-surface', 'shadow-sm', 'active-pill');

          currentCategory = pill.getAttribute('data-category') || 'all';
          applyFilters();
        });
      });

      // Search Input Typing
      searchInput?.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        applyFilters();
      });

      // Reset Button
      resetBtn?.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = '';
          searchQuery = '';
        }
        currentCategory = 'all';
        filterPills.forEach((p, idx) => {
          if (idx === 0) {
            p.classList.remove('bg-surface-container', 'text-on-surface');
            p.classList.add('bg-inverse-surface', 'text-inverse-on-surface', 'shadow-sm', 'active-pill');
          } else {
            p.classList.remove('bg-inverse-surface', 'text-inverse-on-surface', 'shadow-sm', 'active-pill');
            p.classList.add('bg-surface-container', 'text-on-surface');
          }
        });
        applyFilters();
      });

      // Exclusive Accordion Behavior (Optional polish: smooth interaction)
      faqItems.forEach(item => {
        item.addEventListener('toggle', () => {
          if (item.open && !searchQuery.trim()) {
            faqItems.forEach(other => {
              if (other !== item && other.open) {
                other.removeAttribute('open');
              }
            });
          }
        });
      });
    })();
