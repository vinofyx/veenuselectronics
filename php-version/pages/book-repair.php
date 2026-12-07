<?php
declare(strict_types=1);

$meta = [
    'title' => 'Book TV Repair - Call or WhatsApp',
    'description' => 'Book a TV repair with Veenus Electronics in Secunderabad by phone, WhatsApp or SMS.',
    'path' => '/book-repair',
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/book-repair">Book Repair</a>
    </nav>
    <p class="eyebrow eyebrow-light">Book a service</p>
    <h1 class="hero-title">Book TV Repair</h1>
    <p class="hero-summary">Tell us your TV brand, model and the problem. We explain the fault and quote an estimate before any repair work.</p>
  </div>
</section>

<section class="section">
  <div class="container contact-grid">
    <div class="card">
      <h2>Quick WhatsApp Booking</h2>
      <form id="whatsapp-booking-form" class="booking-form">
        <div class="form-group">
          <label for="bk-name">Your Name</label>
          <input id="bk-name" name="name" type="text" required placeholder="e.g. Rajesh Kumar">
        </div>
        <div class="form-group">
          <label for="bk-brand">TV Brand</label>
          <select id="bk-brand" name="brand" required>
            <option value="">Select TV brand...</option>
            <?php foreach (TV_BRANDS as $brand): ?>
              <option value="<?= h($brand) ?>"><?= h($brand) ?></option>
            <?php endforeach; ?>
            <option value="Other">Other</option>
          </select>
        </div>
        <div class="form-group">
          <label for="bk-area">Area / Locality</label>
          <select id="bk-area" name="area" required>
            <option value="">Select your area...</option>
            <?php foreach (SERVICE_AREAS as $area): ?>
              <option value="<?= h($area) ?>"><?= h($area) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div class="form-group">
          <label for="bk-issue">TV Problem</label>
          <textarea id="bk-issue" name="issue" rows="3" placeholder="Describe the issue (e.g. no power, black screen, sound but no picture)"></textarea>
        </div>
        <button type="submit" class="btn btn-whatsapp btn-full">Send Booking via WhatsApp</button>
      </form>
    </div>

    <div class="card">
      <h2>Call or Visit Workshop</h2>
      <p>Prefer to speak directly with a technician?</p>
      <div class="cta-card-actions" style="margin-top:1rem;">
        <a href="<?= h(tel_href(BUSINESS['phone'])) ?>" class="btn btn-accent btn-full">Call <?= h(BUSINESS['phoneDisplay']) ?></a>
        <a href="<?= h(tel_href(BUSINESS['phoneSecondary'])) ?>" class="btn btn-outline btn-full">Call <?= h(BUSINESS['phoneSecondaryDisplay']) ?></a>
        <a href="<?= h(sms_href('Hello Veenus Electronics, I need a TV repair.')) ?>" class="btn btn-outline btn-full">Send SMS</a>
      </div>
      <p style="margin-top:1.25rem; font-size:0.9375rem;">
        <strong>Workshop:</strong> <?= h(BUSINESS['address']['full']) ?><br>
        <a href="<?= h(BUSINESS['mapsUrl']) ?>" target="_blank" rel="noopener noreferrer">Get directions &rarr;</a>
      </p>
    </div>
  </div>
</section>

<?php require __DIR__ . '/../includes/footer.php'; ?>
