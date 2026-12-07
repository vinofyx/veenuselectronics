<?php
declare(strict_types=1);
$meta = [
    'title' => 'Terms and Conditions - Veenus Electronics',
    'description' => 'Terms and conditions for Veenus Electronics independent TV repair services.',
    'path' => '/terms-and-conditions',
];
require __DIR__ . '/../includes/header.php';
?>
<section class="page-hero">
  <div class="container">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/terms-and-conditions">Terms and Conditions</a></nav>
    <h1 class="hero-title">Terms and Conditions</h1>
  </div>
</section>
<section class="section">
  <div class="container prose-box">
    <p><?= h(BUSINESS['name']) ?> is an independent television repair service and is not an authorised service centre of any TV manufacturer.</p>
    <p>All repair work begins only after fault diagnosis and customer approval of the quoted estimate.</p>
  </div>
</section>
<?php require __DIR__ . '/../includes/footer.php'; ?>
