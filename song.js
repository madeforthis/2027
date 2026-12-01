(function () {
  var link = document.querySelector('.song');
  var box = document.querySelector('.player');
  if (!link || !box) return;
  link.setAttribute('role', 'button');
  link.setAttribute('aria-expanded', 'false');
  function toggle(event) {
    event.preventDefault();
    var open = box.hidden;
    box.textContent = '';
    if (open) {
      var frame = document.createElement('iframe');
      frame.src = 'https://open.spotify.com/embed/track/1muR6CRm9uQ76HaJ7YBQaa?theme=0';
      frame.title = 'Spotify player: made for this, Gunna';
      frame.allow = 'autoplay; encrypted-media';
      box.appendChild(frame);
    }
    box.hidden = !open;
    link.setAttribute('aria-expanded', String(open));
  }
  link.addEventListener('click', toggle);
  link.addEventListener('keydown', function (event) { if (event.key === ' ') toggle(event); });
})();
