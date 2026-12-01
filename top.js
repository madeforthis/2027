(function () {
  var arrow = document.querySelector('.top');
  if (!arrow) return;
  function update() { arrow.classList.toggle('away', window.scrollY < 200); }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
