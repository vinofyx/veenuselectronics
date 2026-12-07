<?php
declare(strict_types=1);

function local_business_schema(): array {
    return [
        '@context' => 'https://schema.org',
        '@type' => 'LocalBusiness',
        '@id' => absolute_url('/#business'),
        'name' => BUSINESS['name'],
        'description' => 'LED, LCD, Smart, Android, OLED and QLED TV repair in ' . SITE_PRIMARY_AREA . ' and surrounding areas.',
        'url' => SITE_URL,
        'image' => absolute_url('/og-image.png'),
        'logo' => absolute_url('/brand/veenus-logo.png'),
        'telephone' => [BUSINESS['phone'], BUSINESS['phoneSecondary']],
        'email' => BUSINESS['email'],
        'address' => [
            '@type' => 'PostalAddress',
            'streetAddress' => BUSINESS['address']['doorNumber'] . ', ' . BUSINESS['address']['street'],
            'addressLocality' => BUSINESS['address']['locality'],
            'addressRegion' => BUSINESS['address']['state'],
            'postalCode' => BUSINESS['address']['postcode'],
            'addressCountry' => BUSINESS['address']['country'],
        ],
        'geo' => [
            '@type' => 'GeoCoordinates',
            'latitude' => (float) BUSINESS['geo']['lat'],
            'longitude' => (float) BUSINESS['geo']['lng'],
        ],
        'hasMap' => BUSINESS['mapsUrl'],
        'areaServed' => array_map(fn($a) => ['@type' => 'Place', 'name' => $a], SERVICE_AREAS),
        'knowsAbout' => [
            'TV repair', 'LED TV repair', 'Smart TV repair', 'OLED TV repair',
            'QLED TV repair', 'TV backlight repair', 'TV motherboard repair',
            'TV screen repair', 'Android TV repair', 'LCD TV repair',
        ],
    ];
}

function service_schema(string $name, string $description, string $path): array {
    return [
        '@context' => 'https://schema.org',
        '@type' => 'Service',
        'name' => $name,
        'description' => $description,
        'url' => absolute_url($path),
        'provider' => ['@id' => absolute_url('/#business')],
        'areaServed' => array_map(fn($a) => ['@type' => 'Place', 'name' => $a], SERVICE_AREAS),
    ];
}

function render_json_ld(array $data): void {
    echo '<script type="application/ld+json">' . json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>' . "\n";
}
