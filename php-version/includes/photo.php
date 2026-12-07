<?php
declare(strict_types=1);

const PHOTOS = [
    'workshopTv' => [
        'file' => 'veenus-workshop-smart-tv-v2',
        'width' => 1600,
        'height' => 900,
        'widths' => [480, 768, 1156, 1600],
        'alt' => 'Smart TV powered on and showing the Google TV start-up screen on a repair workshop bench',
    ],
    'technicianPanelRepair' => [
        'file' => 'tv-technician-panel-repair',
        'width' => 1024,
        'height' => 576,
        'widths' => [480, 768, 1024],
        'alt' => 'Technician inspecting and repairing a flat-screen television display at the workshop workbench',
    ],
    'tvBoardDiagnostics' => [
        'file' => 'tv-board-diagnostics-bench',
        'width' => 1024,
        'height' => 576,
        'widths' => [480, 768, 1024],
        'alt' => 'Television chassis opened on repair bench showing motherboard, power supply board, and test instruments',
    ],
    'circuitSolderingBench' => [
        'file' => 'tv-circuit-soldering-bench',
        'width' => 1024,
        'height' => 576,
        'widths' => [480, 768, 1024],
        'alt' => 'Technician soldering and troubleshooting circuit components on a television chassis',
    ],
    'smartTv' => [
        'file' => 'veenus-workshop-smart-tv',
        'width' => 1024,
        'height' => 576,
        'widths' => [480, 768, 1156],
        'alt' => 'Smart TV powered on with Google TV interface on workshop bench',
    ],
    'livingRoomTv' => [
        'file' => 'led-tv-living-room',
        'width' => 1440,
        'height' => 960,
        'widths' => [480, 768, 1080, 1440],
        'alt' => 'Flat-screen television in a living room',
    ],
    'modernTv' => [
        'file' => 'wall-mounted-tv-modern-room',
        'width' => 1440,
        'height' => 1920,
        'widths' => [480, 768, 1080, 1440],
        'alt' => 'Wall-mounted television in a modern living room',
    ],
    'tvOff' => [
        'file' => 'tv-not-turning-on',
        'width' => 1440,
        'height' => 1920,
        'widths' => [480, 768, 1080, 1440],
        'alt' => 'Wall-mounted flat-screen TV switched off above a white media unit',
    ],
    'tvDarkScreen' => [
        'file' => 'tv-dark-screen-no-picture',
        'width' => 1440,
        'height' => 2160,
        'widths' => [480, 768, 1080, 1440],
        'alt' => 'Flat-screen TV with a dark screen on a white cabinet',
    ],
    'tvBlackScreen' => [
        'file' => 'tv-black-screen',
        'width' => 1440,
        'height' => 1055,
        'widths' => [480, 768, 1080, 1440],
        'alt' => 'Living room with a wall-mounted TV showing a black screen',
    ],
    'screenLines' => [
        'file' => 'tv-screen-lines-fault',
        'width' => 1440,
        'height' => 782,
        'widths' => [480, 768, 1080, 1440],
        'alt' => 'Screen showing distorted horizontal lines and colour bands',
    ],
    'circuitDark' => [
        'file' => 'tv-power-supply-components',
        'width' => 1440,
        'height' => 960,
        'widths' => [480, 768, 1080, 1440],
        'alt' => 'Macro view of components on a dark circuit board',
    ],
];

function render_photo(string $key, int $width, int $height, bool $priority = false, string $sizes = '100vw', string $class = '', ?string $altOverride = null): void {
    $p = PHOTOS[$key] ?? PHOTOS['workshopTv'];
    $offered = array_values(array_filter($p['widths'], fn($w) => $w <= $width * 2));
    $widths = count($offered) ? $offered : [$p['widths'][0]];
    $avifSet = implode(', ', array_map(fn($w) => "/images/photos/{$p['file']}-{$w}.avif {$w}w", $widths));
    $webpSet = implode(', ', array_map(fn($w) => "/images/photos/{$p['file']}-{$w}.webp {$w}w", $widths));
    $fallbackW = $widths[count($widths) - 1];
    foreach ($widths as $w) {
        if ($w >= $width) {
            $fallbackW = $w;
            break;
        }
    }
    $alt = $altOverride ?? $p['alt'];
    $loading = $priority ? 'eager' : 'lazy';
    $fetchPriority = $priority ? 'high' : 'auto';
    ?>
    <picture>
      <source type="image/avif" srcset="<?= h($avifSet) ?>" sizes="<?= h($sizes) ?>">
      <img
        src="/images/photos/<?= h($p['file']) ?>-<?= (int)$fallbackW ?>.webp"
        srcset="<?= h($webpSet) ?>"
        sizes="<?= h($sizes) ?>"
        alt="<?= h($alt) ?>"
        width="<?= (int)$width ?>"
        height="<?= (int)$height ?>"
        loading="<?= h($loading) ?>"
        decoding="async"
        fetchpriority="<?= h($fetchPriority) ?>"
        class="photo-cover <?= h($class) ?>"
      >
    </picture>
    <?php
}
