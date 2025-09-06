export const glow = () => {

    // glow-on-hover для .benefits__item
document.querySelectorAll('.benefits').forEach((wrap) => {
  let ticking = false;

  const update = (e) => {
    const items = wrap.querySelectorAll('.benefits__item');
    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      item.style.setProperty('--mx', x + 'px');
      item.style.setProperty('--my', y + 'px');
    });
    ticking = false;
  };

  wrap.addEventListener('mousemove', (e) => {
    if (!ticking) {
      window.requestAnimationFrame(() => update(e));
      ticking = true;
    }
  });
});


}