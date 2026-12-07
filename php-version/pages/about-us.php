<?php
declare(strict_types=1);

$meta = [
    'title' => 'About Us - TV Repair Specialists',
    'description' => 'About Veenus Electronics - an independent TV repair specialist for LED, LCD, Smart, OLED and QLED televisions in Secunderabad.',
    'path' => '/about-us',
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/about-us">About Us</a>
    </nav>
    <p class="eyebrow eyebrow-light">Who we are</p>
    <h1 class="hero-title">About <?= h(BUSINESS['name']) ?></h1>
  </div>
</section>

<section class="section">
  <div class="container about-grid">
    <div>
      <h2>TV repair is what we do</h2>
      <p class="lead-para">
        <?= h(BUSINESS['name']) ?> is an independent repair service that focuses exclusively on televisions &mdash; LED, LCD, Smart, OLED and QLED TVs from the brands found in Indian homes, in <?= h(SITE_PRIMARY_AREA) ?> and surrounding areas.
      </p>
      <ul class="bullet-list">
        <li><strong>Diagnose first:</strong> We find the actual fault before talking about a repair.</li>
        <li><strong>Estimate before work:</strong> Nothing is repaired without your approval.</li>
        <li><strong>Honest advice:</strong> If a repair isn't worth it, we will tell you.</li>
      </ul>
      <p class="muted-note">We are not an authorised service centre of any TV manufacturer.</p>
    </div>
    <div class="about-photos">
      <div class="photo-frame-lg"><?php render_photo('workshopTv', 640, 400, true, '(min-width:1024px) 45vw, 100vw'); ?></div>
      <div class="about-photos-row">
        <div class="photo-frame-sm"><?php render_photo('technicianPanelRepair', 320, 200, false, '(min-width:1024px) 22vw, 50vw'); ?></div>
        <div class="photo-frame-sm"><?php render_photo('tvBoardDiagnostics', 320, 200, false, '(min-width:1024px) 22vw, 50vw'); ?></div>
      </div>
      <p class="photo-caption">Veenus TV workshop facility &mdash; panel testing, component diagnostics, and bench repairs</p>
    </div>
  </div>
</section>

<?php require __DIR__ . '/../includes/footer.php'; ?>
