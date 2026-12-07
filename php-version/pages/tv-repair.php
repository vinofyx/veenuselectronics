<?php
declare(strict_types=1);
$meta = [
    'title' => 'TV Repair Services - LED, LCD, Smart, OLED & QLED',
    'description' => 'Independent TV repair services in Secunderabad for LED, LCD, Smart, Android, 4K, OLED and QLED televisions.',
    'path' => '/tv-repair',
];
require __DIR__ . '/../includes/header.php';
$items = json_decode(file_get_contents(__DIR__ . '/../data/tv-services.json'), true) ?: [];
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/tv-repair">TV Repair</a></nav>
    <div class="page-hero-grid has-photo">
      <div>
        <p class="eyebrow eyebrow-light">Services</p>
        <h1 class="hero-title">TV Repair Services</h1>
        <p class="hero-summary">Component-level repair for LED, LCD, Smart, Android, 4K, OLED and QLED televisions.</p>
      </div>
      <div class="page-hero-photo"><div class="photo-frame"><?php render_photo('workshopTv', 620, 496, true, '(min-width:1024px) 40vw, 100vw'); ?></div></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container cards-grid cols-3">
    <?php foreach ($items as $it): ?>
      <a href="/tv-repair/<?= h($it['slug']) ?>" class="card card-link">
        <h2><?= h($it['title']) ?></h2>
        <p><?= h($it['summary']) ?></p>
        <span class="card-more">View details &rarr;</span>
      </a>
    <?php endforeach; ?>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
