<?php
declare(strict_types=1);
$meta = [
    'title' => 'Common TV Problems & Faults We Repair',
    'description' => 'TV not turning on, black screen, sound but no picture, display lines, backlight, motherboard and power supply repair in Secunderabad.',
    'path' => '/tv-problems',
];
require __DIR__ . '/../includes/header.php';
$items = json_decode(file_get_contents(__DIR__ . '/../data/tv-problems.json'), true) ?: [];
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/tv-problems">TV Problems</a></nav>
    <p class="eyebrow eyebrow-light">Troubleshooting</p>
    <h1 class="hero-title">Common TV Problems</h1>
    <p class="hero-summary">Select the symptom your television is showing to see how we diagnose and repair it.</p>
  </div>
</section>
<section class="section">
  <div class="container cards-grid cols-3">
    <?php foreach ($items as $it): ?>
      <a href="/tv-problems/<?= h($it['slug']) ?>" class="card card-link">
        <h2><?= h($it['title']) ?></h2>
        <p><?= h($it['summary']) ?></p>
        <span class="card-more">View details &rarr;</span>
      </a>
    <?php endforeach; ?>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
