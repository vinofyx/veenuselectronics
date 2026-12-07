<?php
declare(strict_types=1);

$meta = [
    'title' => 'Contact Us - Veenus Electronics TV Repair',
    'description' => 'Call, WhatsApp or visit Veenus Electronics in Alwal, Secunderabad for LED, LCD, Smart, OLED and QLED TV repair.',
    'path' => '/contact-us',
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/contact-us">Contact Us</a>
    </nav>
    <p class="eyebrow eyebrow-light">Get in touch</p>
    <h1 class="hero-title">Contact <?= h(BUSINESS['name']) ?></h1>
    <p class="hero-summary">Call, WhatsApp or visit our workshop in <?= h(BUSINESS['address']['locality'] . ', ' . BUSINESS['address']['city']) ?>.</p>
  </div>
</section>

<section class="section">
  <div class="container contact-grid">
    <div class="card">
      <h2>Direct Contact</h2>
      <ul class="contact-details-list">
        <li><strong>Primary Phone:</strong> <a href="<?= h(tel_href(BUSINESS['phone'])) ?>"><?= h(BUSINESS['phoneDisplay']) ?></a></li>
        <li><strong>Alternate Phone:</strong> <a href="<?= h(tel_href(BUSINESS['phoneSecondary'])) ?>"><?= h(BUSINESS['phoneSecondaryDisplay']) ?></a></li>
        <li><strong>WhatsApp:</strong> <a href="<?= h(whatsapp_href()) ?>" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
        <li><strong>Email:</strong> <a href="mailto:<?= h(BUSINESS['email']) ?>"><?= h(BUSINESS['email']) ?></a></li>
        <li>
          <strong>Workshop Address:</strong><br>
          <span><?= h(BUSINESS['address']['full']) ?></span><br>
          <a href="<?= h(BUSINESS['mapsUrl']) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="margin-top:0.75rem;">Open in Google Maps &rarr;</a>
        </li>
      </ul>
    </div>

    <div class="card">
      <h2>Service Areas</h2>
      <p>We provide TV repair across <?= h(SITE_PRIMARY_AREA) ?> and surrounding localities:</p>
      <ul class="areas-list" aria-label="Service areas">
        <?php foreach (SERVICE_AREAS as $area): ?>
          <li class="area-pill"><?= h($area) ?></li>
        <?php endforeach; ?>
      </ul>
    </div>
  </div>
</section>

<section class="section bg-surface">
  <div class="container">
    <div class="section-heading-row">
      <div>
        <p class="eyebrow">Workshop Location</p>
        <h2>Find Us on Google Maps</h2>
        <p class="section-intro"><?= h(BUSINESS['address']['full']) ?></p>
      </div>
      <a href="<?= h(BUSINESS['mapsUrl']) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-accent">Get Directions &rarr;</a>
    </div>
    <div class="map-container">
      <iframe
        title="Veenus Electronics Workshop Location"
        src="https://maps.google.com/maps?q=<?= h(BUSINESS['geo']['lat']) ?>,<?= h(BUSINESS['geo']['lng']) ?>&z=16&output=embed"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen
      ></iframe>
    </div>
  </div>
</section>

<?php require __DIR__ . '/../includes/footer.php'; ?>
