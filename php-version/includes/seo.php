<?php
declare(strict_types=1);

function render_seo_tags(array $meta): void {
    $title = $meta['title'] ?? 'TV Repair in Secunderabad - LED, Smart & OLED TVs';
    $fullTitle = str_contains($title, SITE_NAME) ? $title : $title . ' | ' . SITE_NAME;
    $description = $meta['description'] ?? 'Independent TV repair in Secunderabad and surrounding areas for LED, LCD, Smart, OLED and QLED TVs. Call or WhatsApp Veenus Electronics.';
    $path = $meta['path'] ?? '/';
    $canonical = absolute_url($path);
    $ogImage = absolute_url('/og-image.png');
    ?>
    <title><?= h($fullTitle) ?></title>
    <meta name="description" content="<?= h($description) ?>">
    <link rel="canonical" href="<?= h($canonical) ?>">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="<?= h(SITE_NAME) ?>">
    <meta property="og:title" content="<?= h($fullTitle) ?>">
    <meta property="og:description" content="<?= h($description) ?>">
    <meta property="og:url" content="<?= h($canonical) ?>">
    <meta property="og:image" content="<?= h($ogImage) ?>">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?= h($fullTitle) ?>">
    <meta name="twitter:description" content="<?= h($description) ?>">
    <meta name="twitter:image" content="<?= h($ogImage) ?>">
    <?php
}
