(function () {
  var menuBtn = document.querySelector('.mobile-menu-btn');
  var drawer = document.getElementById('mobile-drawer');

  if (menuBtn && drawer) {
    var openDrawer = function () {
      drawer.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };
    var closeDrawer = function () {
      drawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    menuBtn.addEventListener('click', openDrawer);
    drawer.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
    });
  }

  var bookingForm = document.getElementById('whatsapp-booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('bk-name').value || '').trim();
      var brand = (document.getElementById('bk-brand').value || '').trim();
      var area = (document.getElementById('bk-area').value || '').trim();
      var issue = (document.getElementById('bk-issue').value || '').trim();

      var lines = [
        'Hello Veenus Electronics, I would like to book a TV repair.',
        name ? 'Name: ' + name : '',
        brand ? 'TV Brand: ' + brand : '',
        area ? 'Area: ' + area : '',
        issue ? 'Problem: ' + issue : '',
      ].filter(Boolean);

      var url = 'https://wa.me/916300473113?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
