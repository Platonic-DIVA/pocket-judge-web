function updateHomeRegion() {
  var regions = document.querySelectorAll('.content-region');
  if (!regions.length) {
    return;
  }

  regions.forEach(function (region) {
    region.style.display = 'none';
  });

  var menuLinks = document.querySelectorAll('.main-menu a');
  menuLinks.forEach(function (link) {
    link.classList.remove('active');
  });

  var regionHash = location.hash || (menuLinks[0] && menuLinks[0].getAttribute('href'));
  if (regionHash === '#about' || regionHash === '#contact') {
    window.location.replace(regionHash.slice(1) + '.html');
    return;
  }

  var activeRegion = regionHash && document.getElementById(regionHash.slice(1));
  if (activeRegion) {
    activeRegion.style.display = regionHash === '#home' ? 'flex' : 'block';
  }

  menuLinks.forEach(function (link) {
    if (link.getAttribute('href') === regionHash) {
      link.classList.add('active');
    }
  });
}

updateHomeRegion();
window.addEventListener('hashchange', updateHomeRegion);

function showMenu(tabName) {
  document.querySelectorAll('.tab-button').forEach(function (button) {
    var isActive = button.dataset.tab === tabName;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });

  document.querySelectorAll('.tab-panel').forEach(function (panel) {
    var isActive = panel.id === tabName;
    panel.classList.toggle('active', isActive);
    panel.hidden = !isActive;
  });
}

document.querySelectorAll('.tab-button').forEach(function (button, index, buttons) {
  button.addEventListener('click', function () {
    showMenu(button.dataset.tab);
  });

  button.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }

    event.preventDefault();
    var offset = event.key === 'ArrowRight' ? 1 : -1;
    var nextIndex = (index + offset + buttons.length) % buttons.length;
    buttons[nextIndex].focus();
    showMenu(buttons[nextIndex].dataset.tab);
  });
});

var imageLightbox = document.querySelector('.image-lightbox');
if (imageLightbox) {
  var lightboxImage = imageLightbox.querySelector('img');

  document.querySelectorAll('.image-expand-button').forEach(function (button) {
    button.addEventListener('click', function () {
      var thumbnail = button.querySelector('img');
      lightboxImage.src = thumbnail.currentSrc || thumbnail.src;
      lightboxImage.alt = thumbnail.alt;
      imageLightbox.showModal();
    });
  });

  imageLightbox.querySelector('.image-lightbox-close').addEventListener('click', function () {
    imageLightbox.close();
  });

  imageLightbox.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      imageLightbox.close();
    }
  });

  imageLightbox.addEventListener('click', function (event) {
    if (event.target === imageLightbox) {
      imageLightbox.close();
    }
  });

  imageLightbox.addEventListener('close', function () {
    lightboxImage.removeAttribute('src');
    lightboxImage.alt = '';
  });
}
