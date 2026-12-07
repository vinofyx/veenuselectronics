<?php
declare(strict_types=1);
$meta = [
    'title' => 'TV Repair Guides & Blog',
    'description' => 'Practical TV troubleshooting guides from Veenus Electronics, including the torch test, voltage protection and finding your TV model number.',
    'path' => '/blog',
];
require __DIR__ . '/../includes/header.php';
$posts = json_decode(file_get_contents(__DIR__ . '/../data/blog.json'), true) ?: [];
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/blog">Repair Guides</a></nav>
    <p class="eyebrow eyebrow-light">Guides</p>
    <h1 class="hero-title">TV Repair Guides</h1>
    <p class="hero-summary">Helpful information for TV owners before booking a repair.</p>
  </div>
</section>
<section class="section">
  <div class="container cards-grid cols-3">
    <?php foreach ($posts as $post): ?>
      <a href="/blog/<?= h($post['slug']) ?>" class="card card-link">
        <h2><?= h($post['title']) ?></h2>
        <p><?= h($post['summary'] ?? $post['metaDescription'] ?? '') ?></p>
        <span class="card-more">Read guide &rarr;</span>
      </a>
    <?php endforeach; ?>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
