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
    WhatsApp
  </a>

  <script src="/js/main.js" defer></script>
</body>
</html>
