(function initProductFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    const items = document.querySelectorAll('.product-item');
    const emptyState = document.getElementById('filter-empty-state');
    const countLabel = document.getElementById('product-count-label');
    const resetBtn = document.getElementById('reset-filter-btn');

    const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    function toPersianDigits(n) {
      return n.toString().replace(/\d/g, d => persianNumbers[d]);
    }

    function applyFilter(category) {
      let visibleCount = 0;

      // Update Tab Styles
      tabs.forEach(tab => {
        const isCurrent = tab.dataset.category === category;
        if (isCurrent) {
          tab.classList.remove('bg-surface-container', 'text-on-surface', 'hover:bg-surface-container-high');
          tab.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');
        } else {
          tab.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
          tab.classList.add('bg-surface-container', 'text-on-surface', 'hover:bg-surface-container-high');
        }
      });

      // Filter Product Items
      items.forEach(item => {
        const itemCategory = item.dataset.category;
        if (category === 'all' || itemCategory === category) {
          item.classList.remove('hidden');
          visibleCount++;
        } else {
          item.classList.add('hidden');
        }
      });

      // Update live counter & empty state
      if (countLabel) {
        countLabel.textContent = `نمایش ${toPersianDigits(visibleCount)} سازه آماده ساخت`;
      }

      if (emptyState) {
        if (visibleCount === 0) {
          emptyState.classList.remove('hidden');
        } else {
          emptyState.classList.add('hidden');
        }
      }
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.category;
        applyFilter(cat);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        applyFilter('all');
      });
    }
  })();
