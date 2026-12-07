<?php
declare(strict_types=1);
http_response_code(404);
require_once __DIR__ . '/config/site.php';
require_once __DIR__ . '/config/contact.php';
require_once __DIR__ . '/includes/navigation.php';
require_once __DIR__ . '/includes/seo.php';
require_once __DIR__ . '/includes/business-schema.php';
require_once __DIR__ . '/includes/photo.php';

$meta = [
    'title' => 'Page Not Found (404)',
    'description' => 'The requested page could not be found on Veenus Electronics.',
    'path' => '/404',
];
require __DIR__ . '/includes/header.php';
?>
<section class="section">
  <div class="container" style="text-align:center; padding: 4rem 1rem;">
    <p class="eyebrow">404 Error</p>
    <h1>Page Not Found</h1>
    <p style="margin: 1rem auto 2rem; max-width: 32rem;">The page you are looking for does not exist or has been moved.</p>
    <a href="/" class="btn btn-accent">Return to Homepage</a>
  </div>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
