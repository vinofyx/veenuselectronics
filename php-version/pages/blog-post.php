<?php
declare(strict_types=1);
/** Expects $post (array) */
$path = '/blog/' . $post['slug'];
$meta = [
    'title' => $post['metaTitle'] ?? $post['title'],
    'description' => $post['metaDescription'] ?? $post['summary'] ?? '',
    'path' => $path,
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a> <span aria-hidden="true">/</span>
      <a href="/blog">Repair Guides</a> <span aria-hidden="true">/</span>
      <a href="<?= h($path) ?>"><?= h($post['title']) ?></a>
    </nav>
    <p class="eyebrow eyebrow-light">Repair Guide</p>
    <h1 class="hero-title"><?= h($post['title']) ?></h1>
    <?php if (!empty($post['summary'])): ?><p class="hero-summary"><?= h($post['summary']) ?></p><?php endif; ?>
  </div>
</section>
<section class="section">
  <div class="container landing-grid">
    <article class="landing-article">
      <?php if (!empty($post['intro'])): ?>
        <div class="intro-block">
          <?php foreach ($post['intro'] as $p): ?><p><?= h($p) ?></p><?php endforeach; ?>
        </div>
      <?php endif; ?>
      <?php if (!empty($post['sections'])): ?>
        <div class="sections-list">
          <?php foreach ($post['sections'] as $sec): ?>
            <section class="content-section">
              <h2><?= h($sec['heading']) ?></h2>
              <?php if (!empty($sec['body'])): ?><p><?= h($sec['body']) ?></p><?php endif; ?>
              <?php if (!empty($sec['bullets'])): ?>
                <ul class="bullet-grid">
                  <?php foreach ($sec['bullets'] as $b): ?><li><?= h($b) ?></li><?php endforeach; ?>
                </ul>
              <?php endif; ?>
            </section>
          <?php endforeach; ?>
        </div>
      <?php endif; ?>
    </article>
    <aside class="landing-aside">
      <div class="cta-card">
        <span class="cta-badge">Need Help?</span>
        <h2>Book TV Repair</h2>
        <p>Call or WhatsApp Veenus Electronics with your TV brand and model number.</p>
        <div class="cta-card-actions">
          <a href="<?= h(tel_href()) ?>" class="btn btn-accent btn-full">Call <?= h(BUSINESS['phoneDisplay']) ?></a>
          <a href="<?= h(whatsapp_href()) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">WhatsApp</a>
        </div>
      </div>
    </aside>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
