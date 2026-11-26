(function() {
    // Specs drawer interaction
    const viewSpecsBtn = document.getElementById('view-specs-trigger');
    const closeSpecsBtn = document.getElementById('close-specs-btn');
    const specsDrawer = document.getElementById('specs-drawer');

    if (viewSpecsBtn && specsDrawer) {
      viewSpecsBtn.addEventListener('click', function(e) {
        e.preventDefault();
        specsDrawer.classList.toggle('hidden');
        if (!specsDrawer.classList.contains('hidden')) {
          specsDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }

    if (closeSpecsBtn && specsDrawer) {
      closeSpecsBtn.addEventListener('click', function() {
        specsDrawer.classList.add('hidden');
      });
    }
  })();
