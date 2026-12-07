<?php
declare(strict_types=1);
$year = (int) date('Y');
?>
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <a href="/" class="logo-link" aria-label="<?= h(SITE_NAME) ?> home">
          <img src="/brand/veenus-logo-light.png" alt="<?= h(SITE_NAME) ?>" width="156" height="40" class="logo-img">
        </a>
        <p class="footer-tagline">Professional TV repair in <?= h(SITE_PRIMARY_AREA) ?> and surrounding areas.</p>
        <ul class="footer-contact-list">
          <li><a href="<?= h(tel_href(BUSINESS['phone'])) ?>"><?= h(BUSINESS['phoneDisplay']) ?></a></li>
          <li><a href="<?= h(tel_href(BUSINESS['phoneSecondary'])) ?>"><?= h(BUSINESS['phoneSecondaryDisplay']) ?></a></li>
          <li><a href="<?= h(whatsapp_href()) ?>" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          <li><a href="mailto:<?= h(BUSINESS['email']) ?>"><?= h(BUSINESS['email']) ?></a></li>
          <li class="footer-address">
            <span><?= h(BUSINESS['address']['full']) ?></span>
            <a href="<?= h(BUSINESS['mapsUrl']) ?>" target="_blank" rel="noopener noreferrer" class="footer-directions">Get directions &rarr;</a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h2>TV Repair</h2>
        <ul>
          <li><a href="/tv-repair/led-tv-repair">LED TV Repair</a></li>
          <li><a href="/tv-repair/lcd-tv-repair">LCD TV Repair</a></li>
          <li><a href="/tv-repair/smart-tv-repair">Smart TV Repair</a></li>
          <li><a href="/tv-repair/oled-tv-repair">OLED TV Repair</a></li>
          <li><a href="/tv-repair/qled-tv-repair">QLED TV Repair</a></li>
          <li><a href="/tv-repair/android-tv-repair">Android TV Repair</a></li>
          <li><a href="/tv-repair/4k-tv-repair">4K TV Repair</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h2>TV Problems</h2>
        <ul>
          <li><a href="/tv-problems/tv-not-turning-on">TV Not Turning ON</a></li>
          <li><a href="/tv-problems/tv-black-screen">TV Black Screen</a></li>
          <li><a href="/tv-problems/tv-sound-but-no-picture">Sound But No Picture</a></li>
          <li><a href="/tv-problems/tv-screen-lines">TV Display Lines</a></li>
          <li><a href="/tv-problems/tv-backlight-repair">TV Backlight Repair</a></li>
          <li><a href="/tv-problems/tv-motherboard-repair">TV Motherboard Repair</a></li>
          <li><a href="/tv-problems" class="footer-more">All TV problems &rarr;</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h2>TV BRANDS (Independent Repair for All Listed Makes)</h2>
        <ul>
          <li><a href="/tv-brand-repair/sony-tv-repair">Sony</a></li>
          <li><a href="/tv-brand-repair/lg-tv-repair">LG</a></li>
          <li><a href="/tv-brand-repair/samsung-tv-repair">Samsung</a></li>
          <li><a href="/tv-brand-repair/panasonic-tv-repair">Panasonic</a></li>
          <li><a href="/tv-brand-repair/oneplus-tv-repair">OnePlus</a></li>
          <li><a href="/contact-us">Vu (contact us)</a></li>
          <li><a href="/tv-brand-repair/hisense-tv-repair">Hisense</a></li>
          <li><a href="/tv-brand-repair/mi-tv-repair">Xiaomi</a></li>
          <li><a href="/tv-brand-repair/haier-tv-repair">Haier</a></li>
          <li><a href="/tv-brand-repair/tcl-tv-repair">TCL</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h2>Company</h2>
        <ul>
          <?php foreach (FOOTER_COMPANY_LINKS as $link): ?>
            <li><a href="<?= h($link['href']) ?>"><?= h($link['label']) ?></a></li>
          <?php endforeach; ?>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p>&copy; <?= $year ?> <?= h(BUSINESS['name']) ?>. All Rights Reserved.</p>
        <ul class="footer-legal">
          <?php foreach (FOOTER_LEGAL_LINKS as $link): ?>
            <li><a href="<?= h($link['href']) ?>"><?= h($link['label']) ?></a></li>
          <?php endforeach; ?>
        </ul>
      </div>
    </div>
  </footer>

  <!-- Mobile Sticky Action Bar -->
  <div class="mobile-sticky-bar" aria-label="Quick contact actions">
    <a href="<?= h(tel_href()) ?>" class="btn btn-accent">Call Now</a>
    <a href="<?= h(whatsapp_href()) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">WhatsApp</a>
  </div>

  <!-- Floating WhatsApp Button (Desktop) -->
  <a href="<?= h(whatsapp_href('Hello Veenus Electronics, I need help with a TV repair.')) ?>" target="_blank" rel="noopener noreferrer" class="floating-whatsapp" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.58.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z"/></svg>
  </a>

  <script src="/js/main.js" defer></script>
</body>
</html>
