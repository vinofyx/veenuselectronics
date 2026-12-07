<?php
declare(strict_types=1);

$meta = [
    'title' => 'TV Repair in Secunderabad - LED, Smart & OLED TVs',
    'description' => 'TV repair in Secunderabad and surrounding areas for LED, LCD, Smart, OLED and QLED TVs. Call or WhatsApp Veenus Electronics to book a repair.',
    'path' => '/',
];
require __DIR__ . '/../includes/header.php';

$services = [
    ['slug' => 'led-tv-repair', 'name' => 'LED TV Repair', 'line' => 'Backlight strips, power boards, and display troubleshooting for all LED sets.'],
    ['slug' => 'smart-tv-repair', 'name' => 'Smart TV Repair', 'line' => 'Boot loops, app crashes, Wi-Fi connectivity, and smart mainboard faults.'],
    ['slug' => '4k-tv-repair', 'name' => '4K TV Repair', 'line' => 'Ultra HD panels, 4K video processors, and HDR display circuit repair.'],
    ['slug' => 'oled-tv-repair', 'name' => 'OLED TV Repair', 'line' => 'Specialised board, power rail, and sub-pixel control for premium OLEDs.'],
    ['slug' => 'qled-tv-repair', 'name' => 'QLED TV Repair', 'line' => 'Quantum dot layers, full-array local dimming, and high-efficiency boards.'],
    ['slug' => 'android-tv-repair', 'name' => 'Android TV Repair', 'line' => 'Google TV / Android OS recovery, firmware flashing, and hardware fixes.'],
    ['slug' => 'lcd-tv-repair', 'name' => 'LCD TV Repair', 'line' => 'Inverter boards, CCFL backlight tubes, and legacy power supply repairs.'],
];

$problems = [
    ['slug' => 'tv-not-turning-on', 'name' => 'TV Not Turning ON', 'line' => 'No power, no standby light, or clicking without starting.', 'photo' => 'tvOff'],
    ['slug' => 'tv-black-screen', 'name' => 'Black Screen', 'line' => 'The screen stays completely dark, with or without sound.', 'photo' => 'tvBlackScreen'],
    ['slug' => 'tv-sound-but-no-picture', 'name' => 'Sound But No Picture', 'line' => 'Audio plays clearly, but the screen remains dark.', 'photo' => 'tvDarkScreen'],
    ['slug' => 'tv-screen-lines', 'name' => 'Display Lines', 'line' => 'Horizontal or vertical colored lines, bands, or split picture.', 'photo' => 'screenLines'],
    ['slug' => 'tv-backlight-repair', 'name' => 'Backlight Problem', 'line' => 'A dim, dark or patchy picture visible with flashlight.', 'photo' => 'circuitSolderingBench'],
    ['slug' => 'tv-motherboard-repair', 'name' => 'Motherboard Problem', 'line' => 'Stuck on the brand logo, boot loops, or HDMI ports unresponsive.', 'photo' => 'tvBoardDiagnostics'],
];

$brands = [
    ['name' => 'Sony', 'href' => '/tv-brand-repair/sony-tv-repair'],
    ['name' => 'LG', 'href' => '/tv-brand-repair/lg-tv-repair'],
    ['name' => 'Samsung', 'href' => '/tv-brand-repair/samsung-tv-repair'],
    ['name' => 'Panasonic', 'href' => '/tv-brand-repair/panasonic-tv-repair'],
    ['name' => 'OnePlus', 'href' => '/tv-brand-repair/oneplus-tv-repair'],
    ['name' => 'Vu', 'href' => '/contact-us', 'note' => 'contact us'],
    ['name' => 'Hisense', 'href' => '/tv-brand-repair/hisense-tv-repair'],
    ['name' => 'Xiaomi', 'href' => '/tv-brand-repair/mi-tv-repair'],
    ['name' => 'Haier', 'href' => '/tv-brand-repair/haier-tv-repair'],
    ['name' => 'TCL', 'href' => '/tv-brand-repair/tcl-tv-repair'],
];
?>

<!-- HERO -->
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-content">
      <div class="hero-pill">Independent TV Repair Specialist</div>
      <h1 class="hero-h1">
        Professional TV Repair <span>in <?= h(SITE_PRIMARY_AREA) ?> &amp; Hyderabad</span>
      </h1>
      <p class="hero-lead">
        LED, LCD, Smart, Android, 4K, OLED and QLED television repair across <?= h(SITE_PRIMARY_AREA) ?> and surrounding areas. Tell us your TV brand and the fault for an upfront estimate.
      </p>
      <div class="hero-actions">
        <a href="<?= h(tel_href()) ?>" class="btn btn-accent btn-lg hero-call">Call Now: <?= h(BUSINESS['phoneDisplay']) ?></a>
        <a href="/book-repair" class="btn btn-ghost-light">Book TV Repair</a>
        <a href="<?= h(whatsapp_href()) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">WhatsApp</a>
      </div>
      <ul class="hero-trust-strip">
        <li>Component-Level Diagnosis</li>
        <li>Doorstep &amp; Workshop Service</li>
        <li>Transparent Written Estimates</li>
      </ul>
    </div>
    <div class="hero-visual">
      <div class="hero-photo-frame">
        <?php render_photo('workshopTv', 1156, 770, true, '(min-width:1440px) 800px, (min-width:1024px) 56vw, 100vw'); ?>
      </div>
    </div>
  </div>
</section>

<!-- WHY CHOOSE VEENUS -->
<section class="section bg-surface">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">Why Choose Us</p>
      <h2>Why Choose Veenus Electronics</h2>
      <p class="section-intro">Focused exclusively on television repair with component-level diagnostics and transparent estimates.</p>
    </div>
    <div class="cards-grid cols-4">
      <div class="card">
        <h3>Independent Multi-Brand Service</h3>
        <p>Expert servicing for Sony, LG, Samsung, Xiaomi, OnePlus, Panasonic and all major TV brands without dealer markups.</p>
      </div>
      <div class="card">
        <h3>Component-Level Board Diagnostics</h3>
        <p>We test and repair specific power, T-con, and backlight components rather than recommending unnecessary full-panel swaps.</p>
      </div>
      <div class="card">
        <h3>Estimate Approval Before Work</h3>
        <p>We explain the fault and quote a clear estimate first. No hidden fees, and work begins only after your approval.</p>
      </div>
      <div class="card">
        <h3>Protected Workshop Test Bench</h3>
        <p>Regulated bench power supplies prevent electrical surges during testing, followed by rigorous post-repair soak testing.</p>
      </div>
    </div>
  </div>
</section>

<!-- TV REPAIR SERVICES -->
<section class="section">
  <div class="container">
    <div class="section-heading-row">
      <div>
        <p class="eyebrow">Our Services</p>
        <h2>TV Repair Services</h2>
      </div>
      <a href="/tv-repair" class="section-action">All TV services &rarr;</a>
    </div>
    <div class="cards-grid cols-3">
      <?php foreach ($services as $s): ?>
        <a href="/tv-repair/<?= h($s['slug']) ?>" class="card card-link">
          <h3><?= h($s['name']) ?></h3>
          <p><?= h($s['line']) ?></p>
          <span class="card-more">Learn more &rarr;</span>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- TV BRANDS -->
<section class="section bg-surface">
  <div class="container">
    <div class="section-heading-row">
      <div>
        <p class="eyebrow">Multi-Brand Support</p>
        <h2>TV BRANDS (Independent Repair for All Listed Makes)</h2>
      </div>
      <a href="/tv-brand-repair" class="section-action">All TV brands &rarr;</a>
    </div>
    <ul class="brands-grid" aria-label="TV brands">
      <?php foreach ($brands as $b): ?>
        <li>
          <a href="<?= h($b['href']) ?>" class="brand-tile">
            <span><?= h($b['name']) ?></span>
            <?php if (!empty($b['note'])): ?><small>(<?= h($b['note']) ?>)</small><?php endif; ?>
          </a>
        </li>
      <?php endforeach; ?>
    </ul>
  </div>
</section>

<!-- COMMON TV PROBLEMS -->
<section class="section">
  <div class="container">
    <div class="section-heading-row">
      <div>
        <p class="eyebrow">Common Faults</p>
        <h2>Common TV Problems We Fix</h2>
      </div>
      <a href="/tv-problems" class="section-action">All TV problems &rarr;</a>
    </div>
    <div class="cards-grid cols-3">
      <?php foreach ($problems as $p): ?>
        <a href="/tv-problems/<?= h($p['slug']) ?>" class="card card-photo-link">
          <div class="card-photo">
            <?php render_photo($p['photo'], 440, 248, false, '(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw'); ?>
          </div>
          <div class="card-body">
            <h3><?= h($p['name']) ?></h3>
            <p><?= h($p['line']) ?></p>
          </div>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- SERVICE AREAS -->
<section class="section bg-surface">
  <div class="container">
    <div class="section-heading-row">
      <div>
        <p class="eyebrow">Coverage</p>
        <h2>Service Areas Around <?= h(SITE_PRIMARY_AREA) ?></h2>
      </div>
      <a href="/service-areas" class="section-action">View all areas &rarr;</a>
    </div>
    <ul class="areas-list" aria-label="Service areas">
      <?php foreach (SERVICE_AREAS as $area): ?>
        <li class="area-pill"><?= h($area) ?></li>
      <?php endforeach; ?>
    </ul>
  </div>
</section>

<!-- WORKSHOP GALLERY -->
<section class="section">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">Inside The Workshop</p>
      <h2>Workshop &amp; Repair Bench Gallery</h2>
      <p class="section-intro">A look at our TV repair workspace, diagnostic multimeters, and component-level circuit board service.</p>
    </div>
    <div class="gallery-grid">
      <div class="gallery-featured">
        <div class="gallery-photo-lg">
          <?php render_photo('technicianPanelRepair', 1024, 576, false, '(min-width:1024px) 55vw, 100vw'); ?>
        </div>
        <div class="gallery-caption">
          <h3>LED &amp; Smart TV Panel Diagnosis</h3>
          <p>Technician inspecting display lines, driver ICs, and backlights on the workshop workbench.</p>
        </div>
      </div>
      <div class="gallery-side">
        <div class="gallery-card">
          <div class="gallery-photo-sm"><?php render_photo('tvBoardDiagnostics', 480, 360, false, '200px'); ?></div>
          <div>
            <h4>Motherboard &amp; Power Supply Testing</h4>
            <p>Checking voltage rails, diode bridges, and processor boards with multimeters.</p>
          </div>
        </div>
        <div class="gallery-card">
          <div class="gallery-photo-sm"><?php render_photo('circuitSolderingBench', 480, 360, false, '200px'); ?></div>
          <div>
            <h4>Micro-Soldering &amp; Circuit Repair</h4>
            <p>Replacing surface-mount chips and damaged components to save original boards.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<?php require __DIR__ . '/../includes/footer.php'; ?>
