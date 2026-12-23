/* Keeps the reader in the same section when they change the style. Without it the links still work. */
(function () {
  var links = document.querySelectorAll('.styles a');
  function section() {
    var ids = ['work', 'audio', 'experience', 'skills', 'education', 'contact'], found = '';
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) found = '#' + id;
    });
    return found;
  }
  [].forEach.call(links, function (a) {
    a.addEventListener('click', function (event) {
      if (a.hasAttribute('aria-current')) { event.preventDefault(); return; }
      a.href = a.getAttribute('href').split('#')[0] + section();
    });
  });

  /* Fonts can change the page height after the browser has jumped to the section, so line it up once more. */
  var target = location.hash && document.getElementById(location.hash.slice(1)), moved = false;
  ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (type) {
    addEventListener(type, function () { moved = true; }, { passive: true, once: true });
  });
  if (target) addEventListener("load", function () {
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
      if (!moved) target.scrollIntoView();
      requestAnimationFrame(function () { document.documentElement.style.scrollBehavior = ""; });
    });
  });
})();
