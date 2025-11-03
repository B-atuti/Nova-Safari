// Smooth scroll for in-page nav links
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function (e) {
    var targetId = this.getAttribute('href');
    if (targetId.length > 1) {
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// Footer year
var yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Simple form handler (front-end only)
var form = document.getElementById('quoteForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var alertEl = document.getElementById('formAlert');
    if (alertEl) {
      alertEl.classList.remove('d-none');
      alertEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
  });
}

// Navbar transparent -> solid on scroll
var navbar = document.querySelector('.navbar');
function updateNavbar() {
  if (!navbar) return;
  var threshold = 80;
  if (window.scrollY > threshold) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
updateNavbar();
window.addEventListener('scroll', updateNavbar);

// Reveal on scroll
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealEls.forEach(function(el) { io.observe(el); });
} else {
  revealEls.forEach(function(el) { el.classList.add('in-view'); });
}

// Lightbox for gallery
var lightboxModal = document.getElementById('lightboxModal');
var lightboxImg = document.getElementById('lightboxImg');
if (lightboxModal && lightboxImg) {
  document.querySelectorAll('.gallery-item').forEach(function(item) {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      var imgEl = item.querySelector('img');
      var full = item.getAttribute('data-full');
      var fullList = (item.getAttribute('data-full-srcs') || '').split('|').filter(Boolean);
      var srcList = (imgEl ? (imgEl.getAttribute('data-srcs') || '') : '').split('|').filter(Boolean);
      var chosenFull = full;
      if (imgEl && fullList.length && srcList.length) {
        var currentIdx = srcList.indexOf(imgEl.getAttribute('src'));
        if (currentIdx >= 0 && fullList[currentIdx]) {
          chosenFull = fullList[currentIdx];
        }
      }
      if (chosenFull) {
        lightboxImg.setAttribute('src', chosenFull);
        var modal = new bootstrap.Modal(lightboxModal);
        modal.show();
      }
    });
  });
}

// Fallback for broken images (inline SVG placeholder)
(function(){
  var placeholder = "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect fill='%23e9ecef' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236c757d' font-family='Poppins,Arial' font-size='18'%3EImage unavailable%3C/text%3E%3C/svg%3E";
  document.querySelectorAll('img').forEach(function(img) {
    function tryNextSource() {
      var listAttr = img.getAttribute('data-srcs');
      if (!listAttr) return false;
      var sources = listAttr.split('|').filter(Boolean);
      var current = img.getAttribute('src');
      var idx = sources.indexOf(current);
      var next = sources[idx + 1];
      if (next) {
        img.setAttribute('src', next);
        return true;
      }
      return false;
    }
    function onErr() {
      // Try alternate sources first
      if (tryNextSource()) return;
      // Finally, fallback placeholder
      img.removeEventListener('error', onErr);
      img.src = placeholder;
    }
    img.addEventListener('error', onErr);
  });
})();


