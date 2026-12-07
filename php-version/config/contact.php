<?php
declare(strict_types=1);

const BUSINESS = [
    'name' => 'Veenus Electronics',
    'phone' => '+916300473113',
    'phoneDisplay' => '+91 6300473113',
    'whatsapp' => '916300473113',
    'phoneSecondary' => '+916300985787',
    'phoneSecondaryDisplay' => '+91 6300985787',
    'whatsappSecondary' => '916300985787',
    'email' => 'n.vikram1086@gmail.com',
    'address' => [
        'doorNumber' => '24-38/T/2, Madhura Enclave',
        'street' => 'Sri Sai Colony',
        'locality' => 'Alwal',
        'city' => 'Secunderabad',
        'state' => 'Telangana',
        'postcode' => '500010',
        'country' => 'IN',
        'full' => '24-38/T/2, Madhura Enclave, Sri Sai Colony, Alwal, Secunderabad, Telangana – 500010, India',
    ],
    'geo' => [
        'lat' => '17.5107346',
        'lng' => '78.510582',
    ],
    'mapsUrl' => 'https://maps.app.goo.gl/BK8QAvhfKH7S4QW7A?g_st=awb',
];

const TV_BRANDS = [
    'Sony', 'LG', 'Samsung', 'Panasonic', 'OnePlus',
    'Vu', 'Hisense', 'Xiaomi', 'Haier', 'TCL',
];

const SERVICE_AREAS = [
    'Alwal', 'Bolarum', 'Trimulgherry', 'Sainikpuri', 'Yapral',
    'Kowkur', 'Lothkunta', 'Karkhana', 'Malkajgiri', 'Neredmet',
    'AS Rao Nagar', 'ECIL', 'Kompally', 'Bowenpally', 'Secunderabad',
];

function tel_href(string $phone = ''): string {
    $num = $phone ?: BUSINESS['phone'];
    return 'tel:' . preg_replace('/[^+\d]/', '', $num);
}

function whatsapp_href(string $message = '', string $number = ''): string {
    $wa = $number ?: BUSINESS['whatsapp'];
    $base = 'https://wa.me/' . preg_replace('/\D/', '', $wa);
    return $message !== '' ? $base . '?text=' . rawurlencode($message) : $base;
}

function sms_href(string $message = '', string $phone = ''): string {
    $num = preg_replace('/[^+\d]/', '', $phone ?: BUSINESS['phone']);
    return $message !== '' ? 'sms:' . $num . '?body=' . rawurlencode($message) : 'sms:' . $num;
}
