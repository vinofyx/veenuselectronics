<?php
declare(strict_types=1);

if (php_sapi_name() === 'cli-server') {
    $staticPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    $staticFile = __DIR__ . $staticPath;
    if ($staticPath !== '/' && is_file($staticFile)) {
        return false;
    }
}

require_once __DIR__ . '/config/site.php';
require_once __DIR__ . '/config/contact.php';
require_once __DIR__ . '/config/routes.php';
require_once __DIR__ . '/includes/navigation.php';
require_once __DIR__ . '/includes/seo.php';
require_once __DIR__ . '/includes/business-schema.php';
require_once __DIR__ . '/includes/photo.php';

$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = '/' . trim($uriPath, '/');
if ($path !== '/') {
    $path = rtrim($path, '/');
}

// 301 Redirects for removed non-TV electronics routes
if (preg_match('#^/electronics-repair(/.*)?$#', $path)) {
    $qs = !empty($_SERVER['QUERY_STRING']) ? '?' . $_SERVER['QUERY_STRING'] : '';
    header('Location: /tv-repair' . $qs, true, 301);
    exit;
}

$staticPages = [
    '/' => __DIR__ . '/pages/home.php',
    '/about-us' => __DIR__ . '/pages/about-us.php',
    '/book-repair' => __DIR__ . '/pages/book-repair.php',
    '/contact-us' => __DIR__ . '/pages/contact-us.php',
    '/customer-reviews' => __DIR__ . '/pages/customer-reviews.php',
    '/faq' => __DIR__ . '/pages/faq.php',
    '/how-it-works' => __DIR__ . '/pages/how-it-works.php',
    '/privacy-policy' => __DIR__ . '/pages/privacy-policy.php',
    '/service-areas' => __DIR__ . '/pages/service-areas.php',
    '/terms-and-conditions' => __DIR__ . '/pages/terms-and-conditions.php',
    '/tv-repair' => __DIR__ . '/pages/tv-repair.php',
    '/tv-problems' => __DIR__ . '/pages/tv-problems.php',
    '/tv-brand-repair' => __DIR__ . '/pages/tv-brand-repair.php',
    '/blog' => __DIR__ . '/pages/blog.php',
];

if (isset($staticPages[$path])) {
    require $staticPages[$path];
    exit;
}

// Dynamic: /tv-repair/{slug}
if (preg_match('#^/tv-repair/([a-z0-9-]+)$#', $path, $m)) {
    $items = json_decode(file_get_contents(__DIR__ . '/data/tv-services.json'), true) ?: [];
    foreach ($items as $item) {
        if ($item['slug'] === $m[1]) {
            $page = $item;
            $basePath = '/tv-repair';
            $variant = 'service';
            $breadcrumbs = [
                ['name' => 'TV Repair', 'href' => '/tv-repair'],
                ['name' => $page['title'], 'href' => $path],
            ];
            require __DIR__ . '/includes/landing-template.php';
            exit;
        }
    }
}

// Dynamic: /tv-problems/{slug}
if (preg_match('#^/tv-problems/([a-z0-9-]+)$#', $path, $m)) {
    $items = json_decode(file_get_contents(__DIR__ . '/data/tv-problems.json'), true) ?: [];
    foreach ($items as $item) {
        if ($item['slug'] === $m[1]) {
            $page = $item;
            $basePath = '/tv-problems';
            $variant = 'problem';
            $breadcrumbs = [
                ['name' => 'TV Problems', 'href' => '/tv-problems'],
                ['name' => $page['title'], 'href' => $path],
            ];
            require __DIR__ . '/includes/landing-template.php';
            exit;
        }
    }
}

// Dynamic: /tv-brand-repair/{slug}
if (preg_match('#^/tv-brand-repair/([a-z0-9-]+)$#', $path, $m)) {
    $items = json_decode(file_get_contents(__DIR__ . '/data/brands.json'), true) ?: [];
    foreach ($items as $item) {
        if ($item['slug'] === $m[1]) {
            $page = $item;
            $basePath = '/tv-brand-repair';
            $variant = 'brand';
            $breadcrumbs = [
                ['name' => 'Brands We Repair', 'href' => '/tv-brand-repair'],
                ['name' => $page['title'], 'href' => $path],
            ];
            $formTitle = 'Book ' . ($page['brand'] ?? 'TV') . ' TV repair';
            require __DIR__ . '/includes/landing-template.php';
            exit;
        }
    }
}

// Dynamic: /blog/{slug}
if (preg_match('#^/blog/([a-z0-9-]+)$#', $path, $m)) {
    $items = json_decode(file_get_contents(__DIR__ . '/data/blog.json'), true) ?: [];
    foreach ($items as $item) {
        if ($item['slug'] === $m[1]) {
            $post = $item;
            require __DIR__ . '/pages/blog-post.php';
            exit;
        }
    }
}

require __DIR__ . '/404.php';
