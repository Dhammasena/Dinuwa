(() => {
  const buttons = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-category]');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    button.classList.add('active'); button.setAttribute('aria-pressed', 'true');
    const filter = button.dataset.filter;
    items.forEach(item => { item.hidden = filter !== 'all' && item.dataset.category !== filter; });
  }));
})();
