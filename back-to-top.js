/* "Back to top" pill: appears only when the reader scrolls back up,
   hides again while they read downwards. Styling lives in styles.css. */
(function () {
  var ARROW = '<svg aria-hidden="true" focusable="false" viewBox="0 37 43 43"><path fill="currentColor" d="M18.283,40.457l2.131-2.131a2.294,2.294,0,0,1,3.253,0L42.323,56.974a2.294,2.294,0,0,1,0,3.253L23.667,78.884a2.294,2.294,0,0,1-3.253,0l-2.131-2.131a2.306,2.306,0,0,1,.038-3.292L29.886,62.444H2.3a2.3,2.3,0,0,1-2.3-2.3V57.07a2.3,2.3,0,0,1,2.3-2.3H29.886L18.321,43.749a2.289,2.289,0,0,1-.038-3.292Z"/></svg>';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.innerHTML = ARROW + '<span>Back to top</span>';
  document.body.appendChild(btn);

  // Text width can be fractional (e.g. 101.3px), which would put the pill's left
  // edge between pixels. Round the width up to a whole pixel once the font is in.
  function snapWidth() {
    btn.style.width = '';
    btn.style.width = Math.ceil(btn.getBoundingClientRect().width) + 'px';
  }
  snapWidth();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(snapWidth);

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var lastY = window.scrollY;
  var ticking = false;

  function update() {
    var y = window.scrollY;
    if (y < window.innerHeight * 0.5) {
      btn.classList.remove('is-visible');   // near the top: not needed
    } else if (y < lastY - 2) {
      btn.classList.add('is-visible');      // scrolling up
    } else if (y > lastY + 2) {
      btn.classList.remove('is-visible');   // reading downwards
    }
    lastY = y;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    // Move keyboard focus to the page's first heading so it doesn't stay at the bottom.
    var heading = document.querySelector('header h1, main h2, main h1');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
    btn.classList.remove('is-visible');
  });
})();
