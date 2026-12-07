<?php
declare(strict_types=1);
$meta = [
    'title' => 'TV Brands We Repair - Sony, LG, Samsung & More',
    'description' => 'Independent multi-brand TV repair in Secunderabad for Sony, LG, Samsung, Panasonic, OnePlus, Vu, Hisense, Xiaomi, Haier and TCL.',
    'path' => '/tv-brand-repair',
];
require __DIR__ . '/../includes/header.php';
$brands = [
    ['name' => 'Sony', 'href' => '/tv-brand-repair/sony-tv-repair'],
    ['name' => 'LG', 'href' => '/tv-brand-repair/lg-tv-repair'],
    ['name' => 'Samsung', 'href' => '/tv-brand-repair/samsung-tv-repair'],
    ['name' => 'Panasonic', 'href' => '/tv-brand-repair/panasonic-tv-repair'],
    ['name' => 'OnePlus', 'href' => '/tv-brand-repair/oneplus-tv-repair'],
    ['name' => 'Vu', 'href' => '/contact-us', 'note' => 'contact us'],
    ['name' => 'Hisense', 'href' => '/tv-brand-repair/hisense-tv-repair'],
    ['name' => 'Xiaomi', 'href' => '/tv-brand-repair/mi-tv-repair'],
    ['name' => 'Haier', 'href' => '/tv-brand-repair/haier-tv-repair'],
    ['name' => 'TCL', 'href' => '/tv-brand-repair/tcl-tv-repair'],
];
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/tv-brand-repair">Brands We Repair</a></nav>
    <p class="eyebrow eyebrow-light">Independent multi-brand repair</p>
    <h1 class="hero-title">TV BRANDS (Independent Repair for All Listed Makes)</h1>
    <p class="hero-summary">We repair televisions from the major brands sold in India as an independent repair service - we are not an authorised service centre of any manufacturer.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <ul class="brands-grid" aria-label="TV brands">
      <?php foreach ($brands as $b): ?>
        <li>
          <a href="<?= h($b['href']) ?>" class="brand-tile">
            <span><?= h($b['name']) ?></span>
            <?php if (!empty($b['note'])): ?><small>(<?= h($b['note']) ?>)</small><?php endif; ?>
          </a>
        </li>
      <?php endforeach; ?>
    </ul>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
