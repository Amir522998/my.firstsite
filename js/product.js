function selectThumb(index, btnElement) {
    const mainImg = document.getElementById('main-product-image');
    const allButtons = document.querySelectorAll('#thumbnail-row button');
    
    // بروزرسانی استایل‌های کادر تصاویر بندانگشتی
    allButtons.forEach(btn => {
      btn.classList.remove('outline-2', 'outline-primary');
      btn.classList.add('outline-1', 'outline-surface-container-highest');
    });
    
    btnElement.classList.remove('outline-1', 'outline-surface-container-highest');
    btnElement.classList.add('outline-2', 'outline-primary');
    
    // کپی داده از تامبنیل به تصویر اصلی
    const clickedImg = btnElement.querySelector('img');
    if (clickedImg && mainImg) {
      mainImg.src = clickedImg.src;
      if (clickedImg.hasAttribute('data-alt')) {
        mainImg.setAttribute('data-alt', clickedImg.getAttribute('data-alt'));
      }
    }
  }
