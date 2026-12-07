<?php
declare(strict_types=1);
$meta = [
    'title' => 'Frequently Asked Questions - TV Repair',
    'description' => 'Answers to common questions about TV repair, estimates, home visits, brands supported and workshop service at Veenus Electronics.',
    'path' => '/faq',
];
require __DIR__ . '/../includes/header.php';
$faqs = [
    ['q' => 'Which TV brands do you repair?', 'a' => 'We repair Sony, LG, Samsung, Panasonic, OnePlus, Vu, Hisense, Xiaomi, Haier, TCL and other major TV brands as an independent repair service.'],
    ['q' => 'Are you an authorised service centre?', 'a' => 'No. Veenus Electronics is an independent TV repair centre and is not an authorised service centre of any TV manufacturer.'],
    ['q' => 'Do you give an estimate before repairing?', 'a' => 'Yes. We diagnose the fault first and share a clear estimate before starting any repair work.'],
    ['q' => 'Do you offer home visits and workshop repair?', 'a' => 'Yes. Depending on the fault, we offer doorstep inspection across Secunderabad and surrounding areas as well as workshop bench repair.'],
];
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/faq">FAQ</a></nav>
    <p class="eyebrow eyebrow-light">Help</p>
    <h1 class="hero-title">Frequently Asked Questions</h1>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="faq-list">
      <?php foreach ($faqs as $faq): ?>
        <details class="faq-item">
          <summary><?= h($faq['q']) ?></summary>
          <p><?= h($faq['a']) ?></p>
        </details>
      <?php endforeach; ?>
    </div>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
