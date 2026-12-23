/* Plays the failed-page example once when it comes into view. Without this script the error state stays on screen. */
(function () {
  'use strict';
  var demo = document.querySelector('.net-demo');
  if (!demo) return;
  var status = demo.querySelector('.net-status');
  var steps = [
    ['loading', 'Page 3 is loading.', 0],
    ['error', 'The connection drops. The loaded posts stay.', 1600],
    ['error', 'The user scrolls again, and the app asks for page 3 again.', 4600, true],
    ['loaded', 'Page 3 arrives and the feed carries on.', 6400]
  ];
  var timers = [];
  function play() {
    timers.forEach(clearTimeout);
    timers = steps.map(function (step) {
      return setTimeout(function () {
        demo.setAttribute('data-state', step[0]);
        demo.toggleAttribute('data-nudge', !!step[3]);
        status.textContent = step[1];
      }, step[2]);
    });
  }
  demo.classList.add('net-ready');
  demo.querySelector('.net-replay').addEventListener('click', play);
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  new IntersectionObserver(function (entries, observer) {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    play();
  }, { threshold: 0.6 }).observe(demo);
})();
