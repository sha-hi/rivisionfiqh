(function () {
  const items = document.querySelectorAll('.quiz-item');

  function nav(el) {
    const target = el.getAttribute('data-target');
    if (!target) return;
    // Navigate to the corresponding quiz page
    window.location.href = target;
  }

  items.forEach((item) => {
    item.addEventListener('click', () => nav(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nav(item);
      }
    });
  });
})();
