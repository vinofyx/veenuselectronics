<?php
declare(strict_types=1);
$meta = [
    'title' => 'Customer Reviews & Feedback Policy',
    'description' => 'Veenus Electronics customer reviews policy. We only publish verified feedback from genuine customers.',
    'path' => '/customer-reviews',
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/customer-reviews">Customer Reviews</a></nav>
    <p class="eyebrow eyebrow-light">Feedback</p>
    <h1 class="hero-title">Customer Reviews</h1>
    <p class="hero-summary">We only publish verified feedback from genuine customers who have used our TV repair service.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="card">
      <h2>Verified Customer Feedback</h2>
      <p>We do not invent ratings or testimonials. If you have used our service, feel free to share your feedback directly via phone, WhatsApp or email.</p>
      <div style="margin-top:1.25rem;">
        <a href="/contact-us" class="btn btn-accent">Contact Us</a>
      </div>
    </div>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
