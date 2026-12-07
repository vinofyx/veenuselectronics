<?php
declare(strict_types=1);
$meta = [
    'title' => 'How TV Repair Works - Veenus Electronics',
    'description' => 'Step-by-step TV repair process at Veenus Electronics: enquiry, diagnosis, upfront estimate approval, repair and testing.',
    'path' => '/how-it-works',
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/how-it-works">How It Works</a></nav>
    <div class="page-hero-grid has-photo">
      <div>
        <p class="eyebrow eyebrow-light">Process</p>
        <h1 class="hero-title">How It Works</h1>
        <p class="hero-summary">Clear communication and upfront estimates before any repair work begins.</p>
      </div>
      <div class="page-hero-photo"><div class="photo-frame"><?php render_photo('circuitSolderingBench', 620, 496, true, '(min-width:1024px) 40vw, 100vw'); ?></div></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container cards-grid cols-4">
    <div class="card"><span class="step-num">01</span><h2>Contact Us</h2><p>Call or WhatsApp with your TV brand and fault.</p></div>
    <div class="card"><span class="step-num">02</span><h2>Diagnosis</h2><p>We inspect the television at your home or our workshop.</p></div>
    <div class="card"><span class="step-num">03</span><h2>Estimate</h2><p>We explain the fault and quote a clear estimate first.</p></div>
    <div class="card"><span class="step-num">04</span><h2>Repair &amp; Test</h2><p>Work begins only after your approval, followed by bench testing.</p></div>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
