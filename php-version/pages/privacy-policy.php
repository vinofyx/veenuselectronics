<?php
declare(strict_types=1);
$meta = [
    'title' => 'Privacy Policy - Veenus Electronics',
    'description' => 'Privacy policy for Veenus Electronics TV repair services.',
    'path' => '/privacy-policy',
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/privacy-policy">Privacy Policy</a></nav>
    <h1 class="hero-title">Privacy Policy</h1>
  </div>
</section>
<section class="section">
  <div class="container prose-box">
    <p><?= h(BUSINESS['name']) ?> respects your privacy. Contact details shared via phone, WhatsApp, email or booking forms are used solely to respond to your TV repair enquiry and coordinate service.</p>
    <p>For questions about your data, contact us at <a href="mailto:<?= h(BUSINESS['email']) ?>"><?= h(BUSINESS['email']) ?></a>.</p>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
