<?php
declare(strict_types=1);
/**
 * Reusable landing page template for TV Services, TV Problems, and TV Brands.
 * Expects: $page (array), $basePath (string), $variant ('service'|'problem'|'brand'), $breadcrumbs (array)
 */
$path = $basePath . '/' . $page['slug'];
$eyebrowMap = ['service' => 'TV repair', 'problem' => 'TV problem', 'brand' => 'Brand repair'];
$eyebrow = $eyebrowMap[$variant] ?? 'TV repair';
$photoMap = [
    '/tv-repair/led-tv-repair' => 'technicianPanelRepair',
    '/tv-repair/lcd-tv-repair' => 'circuitSolderingBench',
    '/tv-repair/smart-tv-repair' => 'smartTv',
    '/tv-repair/oled-tv-repair' => 'modernTv',
    '/tv-repair/android-tv-repair' => 'workshopTv',
    '/tv-repair/4k-tv-repair' => 'livingRoomTv',
    '/tv-problems/tv-not-turning-on' => 'tvOff',
    '/tv-problems/tv-sound-but-no-picture' => 'tvDarkScreen',
    '/tv-problems/tv-black-screen' => 'tvBlackScreen',
    '/tv-problems/tv-screen-lines' => 'screenLines',
    '/tv-problems/tv-backlight-repair' => 'circuitSolderingBench',
    '/tv-problems/tv-motherboard-repair' => 'tvBoardDiagnostics',
    '/tv-problems/tv-power-supply-repair' => 'tvBoardDiagnostics',
    '/tv-problems/tv-screen-repair' => 'technicianPanelRepair',
];
$photoKey = $variant === 'brand' ? null : ($photoMap[$path] ?? null);

$meta = [
    'title' => $page['metaTitle'],
    'description' => $page['metaDescription'],
    'path' => $path,
];
$extraSchemas = [service_schema($page['title'], $page['metaDescription'], $path)];
require __DIR__ . '/header.php';
?>

<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <?php foreach ($breadcrumbs as $bc): ?>
        <span aria-hidden="true">/</span>
        <a href="<?= h($bc['href']) ?>"><?= h($bc['name']) ?></a>
      <?php endforeach; ?>
    </nav>

    <div class="page-hero-grid <?= $photoKey ? 'has-photo' : '' ?>">
      <div>
        <p class="eyebrow eyebrow-light"><?= h($eyebrow) ?></p>
        <h1 class="hero-title"><?= h($page['title']) ?></h1>
        <p class="hero-summary"><?= h($page['summary']) ?></p>
      </div>
      <?php if ($photoKey): ?>
        <div class="page-hero-photo">
          <div class="photo-frame">
            <?php render_photo($photoKey, 620, 496, true, '(min-width:1024px) 40vw, 100vw'); ?>
          </div>
        </div>
      <?php endif; ?>
    </div>
  </div>
</section>

<section class="section">
  <div class="container landing-grid">
    <article class="landing-article">
      <?php if (!empty($page['intro'])): ?>
        <div class="intro-block">
          <?php foreach ($page['intro'] as $idx => $para): ?>
            <p class="<?= $idx === 0 ? 'lead-para' : '' ?>"><?= h($para) ?></p>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>

      <?php if ($variant === 'brand'): ?>
        <div class="notice-box">
          <strong>Independent Service Notice:</strong> Veenus Electronics is an independent TV repair centre. We are not an authorised service centre of <?= h($page['brand'] ?? 'any TV manufacturer') ?>.
        </div>
      <?php endif; ?>

      <div class="sections-list">
        <?php foreach ($page['sections'] as $i => $sec): ?>
          <section class="content-section">
            <h2>
              <?php if ($variant === 'problem'): ?>
                <span class="step-num"><?= str_pad((string)($i + 1), 2, '0', STR_PAD_LEFT) ?></span>
              <?php endif; ?>
              <?= h($sec['heading']) ?>
            </h2>
            <?php if (!empty($sec['body'])): ?>
              <p><?= h($sec['body']) ?></p>
            <?php endif; ?>
            <?php if (!empty($sec['bullets'])): ?>
              <ul class="bullet-grid">
                <?php foreach ($sec['bullets'] as $b): ?>
                  <li><?= h($b) ?></li>
                <?php endforeach; ?>
              </ul>
            <?php endif; ?>
          </section>
        <?php endforeach; ?>
      </div>

      <?php if (!empty($page['faqs'])): ?>
        <section class="faq-section">
          <h2>Questions</h2>
          <div class="faq-list">
            <?php foreach ($page['faqs'] as $faq): ?>
              <details class="faq-item">
                <summary><?= h($faq['q']) ?></summary>
                <p><?= h($faq['a']) ?></p>
              </details>
            <?php endforeach; ?>
          </div>
        </section>
      <?php endif; ?>
    </article>

    <aside class="landing-aside">
      <div class="cta-card">
        <span class="cta-badge">Direct Technician Consultation</span>
        <h2><?= h($formTitle ?? ('Book ' . $page['label'])) ?></h2>
        <p>Tell us your TV brand, model and the problem. We'll explain the fault and the estimate before any work.</p>
        <div class="cta-card-actions">
          <a href="<?= h(tel_href()) ?>" class="btn btn-accent btn-full">Call Now: <?= h(BUSINESS['phoneDisplay']) ?></a>
          <a href="<?= h(whatsapp_href('Hello Veenus Electronics, I need help with ' . $page['title'])) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">Book on WhatsApp</a>
        </div>
        <ul class="cta-card-checks">
          <li>Doorstep visit across <?= h(SITE_PRIMARY_AREA) ?></li>
          <li>Estimate approval before repair begins</li>
        </ul>
        <a href="/book-repair" class="cta-more-link">More booking options &rarr;</a>
      </div>
    </aside>
  </div>
</section>

<?php require __DIR__ . '/footer.php'; ?>
