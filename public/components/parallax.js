export const parallax = () => {
  (() => {
  const section = document.querySelector('.spotlight');
  const bg = section?.querySelector('.spotlight__bg');
  if (!section || !bg) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  // сила эффекта в пикселях от центра
  const strengthX = 20; // по вкусу
  const strengthY = 12;

  let targetX = 0, targetY = 0;   // куда хотим прийти
  let currentX = 0, currentY = 0; // где находимся сейчас
  const ease = 0.08;              // плавность

  function onMove(e) {
    const rect = section.getBoundingClientRect();
    // позиция курсора внутри секции, нормализована от -1 до 1
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    // двигаем фон в противоположную сторону, чтобы создать глубину
    targetX = -x * strengthX;
    targetY = -y * strengthY;
  }

  // если курсор вне секции — плавно возвращаемся к центру
  function onLeave() {
    targetX = 0;
    targetY = 0;
  }

  function tick() {
    // сглаживание
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;

    bg.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(1.05)`;
    requestAnimationFrame(tick);
  }

  section.addEventListener('mousemove', onMove);
  section.addEventListener('mouseleave', onLeave);

  // стартуем
  tick();
})();

}