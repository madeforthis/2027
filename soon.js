(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var abc = 'abcdefghijklnoprstuvxyz';
  document.querySelectorAll('.soon .row').forEach(function (row) {
    var cells = row.querySelectorAll('.ch');
    var stars = Array.prototype.map.call(cells, function (c) { return c.innerHTML; });
    var last = -1, timer = 0, end = 0;
    function restore() {
      if (last > -1) cells[last].innerHTML = stars[last];
      last = -1;
    }
    function step() {
      restore();
      last = Math.floor(Math.random() * cells.length);
      cells[last].textContent = abc.charAt(Math.floor(Math.random() * abc.length));
    }
    function start() { clearTimeout(end); if (!timer) { step(); timer = setInterval(step, 380); } }
    function stop() { clearInterval(timer); clearTimeout(end); timer = 0; restore(); }
    row.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') start(); });
    row.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') stop(); });
    /* aanraken: een paar tellen, daarna weer alleen sterren */
    row.addEventListener('click', function (e) {
      if (e.pointerType === 'mouse') return;
      start(); end = setTimeout(stop, 2600);
    });
  });
})();
