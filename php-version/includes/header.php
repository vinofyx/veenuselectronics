<?php
declare(strict_types=1);
/**
 * Expected $meta = ['title' => ..., 'description' => ..., 'path' => ...];
 * Optional $extraSchemas = [...];
 */
$currentPath = $meta['path'] ?? '/';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <?php render_seo_tags($meta ?? []); ?>
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/brand/apple-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
  <?php
  render_json_ld(local_business_schema());
  if (!empty($extraSchemas) && is_array($extraSchemas)) {
      foreach ($extraSchemas as $schema) {
          render_json_ld($schema);
      }
  }
  ?>
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <!-- Utility Bar (Desktop) -->
  <div class="utility-bar">
    <div class="container utility-bar-inner">
      <p class="utility-text">
        <strong>Independent TV repair specialist</strong> &middot; <?= h(BUSINESS['address']['locality'] . ', ' . BUSINESS['address']['city']) ?>
      </p>
      <ul class="utility-phones">
        <li><a href="<?= h(tel_href(BUSINESS['phone'])) ?>"><span class="u-icon" aria-hidden="true">&#9742;</span> <?= h(BUSINESS['phoneDisplay']) ?></a></li>
        <li><a href="<?= h(tel_href(BUSINESS['phoneSecondary'])) ?>"><span class="u-icon" aria-hidden="true">&#9742;</span> <?= h(BUSINESS['phoneSecondaryDisplay']) ?></a></li>
        <li><a href="mailto:<?= h(BUSINESS['email']) ?>"><span class="u-icon" aria-hidden="true">&#9993;</span> <?= h(BUSINESS['email']) ?></a></li>
      </ul>
    </div>
  </div>

  <!-- Sticky Header -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="logo-link" aria-label="<?= h(SITE_NAME) ?> home">
        <img src="/brand/veenus-logo.png" alt="<?= h(SITE_NAME) ?>" width="156" height="40" class="logo-img">
      </a>

      <nav class="main-nav" aria-label="Main">
        <ul class="nav-list">
          <?php foreach (MAIN_NAV as $item): ?>
            <?php $hasChildren = !empty($item['children']); ?>
            <li class="nav-item <?= $hasChildren ? 'has-dropdown' : '' ?>">
              <a href="<?= h($item['href']) ?>" class="nav-link <?= $currentPath === $item['href'] ? 'is-active' : '' ?>">
                <?= h($item['label']) ?>
                <?php if ($hasChildren): ?><span class="caret" aria-hidden="true">&#9662;</span><?php endif; ?>
              </a>
              <?php if ($hasChildren): ?>
                <ul class="dropdown-menu">
                  <?php foreach ($item['children'] as $child): ?>
                    <li><a href="<?= h($child['href']) ?>" class="dropdown-link"><?= h($child['label']) ?></a></li>
                  <?php endforeach; ?>
                </ul>
              <?php endif; ?>
            </li>
          <?php endforeach; ?>
        </ul>
      </nav>

      <div class="header-actions">
        <a href="<?= h(tel_href()) ?>" class="btn-icon-phone" aria-label="Call <?= h(BUSINESS['phoneDisplay']) ?>">&#9742;</a>
        <a href="/book-repair" class="btn btn-accent btn-sm">Book Repair</a>
        <button type="button" class="mobile-menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Drawer -->
  <div id="mobile-drawer" class="mobile-drawer" hidden>
    <div class="mobile-drawer-backdrop" data-close-drawer></div>
    <div class="mobile-drawer-panel" role="dialog" aria-label="Mobile navigation">
      <div class="mobile-drawer-head">
        <span class="mobile-drawer-title"><?= h(SITE_NAME) ?></span>
        <button type="button" class="mobile-close-btn" data-close-drawer aria-label="Close menu">&times;</button>
      </div>
      <nav aria-label="Mobile">
        <ul class="mobile-nav-list">
          <?php foreach (MAIN_NAV as $item): ?>
            <li>
              <a href="<?= h($item['href']) ?>" class="mobile-nav-link"><?= h($item['label']) ?></a>
              <?php if (!empty($item['children'])): ?>
                <ul class="mobile-sub-list">
                  <?php foreach ($item['children'] as $child): ?>
                    <li><a href="<?= h($child['href']) ?>" class="mobile-sub-link"><?= h($child['label']) ?></a></li>
                  <?php endforeach; ?>
                </ul>
              <?php endif; ?>
            </li>
          <?php endforeach; ?>
        </ul>
      </nav>
      <div class="mobile-drawer-footer">
        <a href="<?= h(tel_href()) ?>" class="btn btn-accent btn-full">Call <?= h(BUSINESS['phoneDisplay']) ?></a>
        <a href="<?= h(whatsapp_href()) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-full">WhatsApp Us</a>
        <p class="mobile-drawer-address"><?= h(BUSINESS['address']['full']) ?></p>
      </div>
    </div>
  </div>

  <main id="main-content">
