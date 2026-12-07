<?php
declare(strict_types=1);

ini_set('display_errors', '0');

define('SITE_URL', 'https://veenuselectronics.com');
define('SITE_NAME', 'Veenus Electronics');
define('SITE_TAGLINE', 'Expert TV Repair in Secunderabad & Surrounding Areas');
define('SITE_PRIMARY_AREA', 'Secunderabad');
define('SITE_SPECIALITY', 'LED, LCD, Smart, OLED & QLED TV Repair');

function absolute_url(string $path = '/'): string {
    $clean = '/' . ltrim($path, '/');
    return $clean === '/' ? SITE_URL : SITE_URL . $clean;
}

function h(string $str): string {
    return htmlspecialchars($str, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}
