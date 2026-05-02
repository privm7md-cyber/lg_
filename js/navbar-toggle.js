/**
 * Navbar Mobile Toggle - Shared Component
 * Used across all pages for consistent mobile menu behavior.
 * Handles: hamburger click -> navbar.active / overlay.active toggle
 * Also auto-highlights the active nav link based on the current page.
 */
(function () {
  // ====== Mobile Menu Toggle ======
  var hamburger = document.getElementById('hamburger');
  var navbar = document.querySelector('.header .navbar');
  var overlay = document.getElementById('navOverlay');

  if (hamburger && navbar) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navbar.classList.toggle('active');
      if (overlay) overlay.classList.toggle('active');
    });

    if (overlay) {
      overlay.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
        overlay.classList.remove('active');
      });
    }

    // Close menu when a nav link is clicked (mobile UX)
    var navLinks = navbar.querySelectorAll('a');
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener('click', function () {
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
      });
    }
  }

  // ====== Active Link Highlighting ======
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('.header .navbar ul li a');
  for (var j = 0; j < links.length; j++) {
    var href = links[j].getAttribute('href');
    if (href) {
      var linkPage = href.split('/').pop();
      if (linkPage === currentPage) {
        links[j].classList.add('active');
      }
    }
  }
})();
