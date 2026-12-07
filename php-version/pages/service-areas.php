<?php
declare(strict_types=1);

$meta = [
    'title' => 'Service Areas - TV Repair in Secunderabad',
    'description' => 'TV repair service areas covered by Veenus Electronics around Secunderabad, Alwal, Sainikpuri, ECIL, Kompally and nearby localities.',
    'path' => '/service-areas',
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/service-areas">Service Areas</a>
    </nav>
    <p class="eyebrow eyebrow-light">Coverage</p>
    <h1 class="hero-title">Service Areas</h1>
    <p class="hero-summary">Doorstep TV inspection, pickup and workshop repair across <?= h(SITE_PRIMARY_AREA) ?> and surrounding localities.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <h2>Localities We Serve</h2>
    <ul class="areas-list" aria-label="Service areas" style="margin-top:1.5rem;">
      <?php foreach (SERVICE_AREAS as $area): ?>
        <li class="area-pill"><?= h($area) ?></li>
      <?php endforeach; ?>
    </ul>
    <div style="margin-top:2rem;">
      <a href="/book-repair" class="btn btn-accent">Book TV Repair</a>
      <a href="/tv-brand-repair" class="btn btn-outline">TV brands we repair</a>
      <a href="<?= h(BUSINESS['mapsUrl']) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Get Directions &rarr;</a>
    </div>
    <div class="map-container" style="margin-top:2rem;">
      <iframe
        title="Veenus Electronics Service Area Map"
        src="https://maps.google.com/maps?q=<?= h(BUSINESS['geo']['lat']) ?>,<?= h(BUSINESS['geo']['lng']) ?>&z=15&output=embed"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
      ></iframe>
    </div>
  </div>
</section>

<?php require __DIR__ . '/../includes/footer.php'; ?>
