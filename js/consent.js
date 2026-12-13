// Google Consent Mode v2 defaults for Google Analytics 4, set before the GA4
// tag loads. Visitors in the EEA + UK + EFTA states and Switzerland stay at
// "denied": the site shows no consent message (the AdSense/Funding Choices
// banner was removed on 2026-12-13), so nothing ever updates these defaults
// there and GA4 sets no cookies for them. Everywhere else keeps the existing
// default-granted behavior.
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
window.gtag = gtag;

gtag('consent', 'default', {
    'ad_storage': 'granted',
    'ad_user_data': 'granted',
    'ad_personalization': 'granted',
    'analytics_storage': 'granted'
});
gtag('consent', 'default', {
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'analytics_storage': 'denied',
    'region': [
        'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
        'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
        'SI', 'ES', 'SE', // EEA (EU 27)
        'IS', 'LI', 'NO', // EEA (EFTA)
        'GB', 'CH'        // UK, Switzerland
    ],
    'wait_for_update': 500
});
