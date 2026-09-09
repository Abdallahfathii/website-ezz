<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Paymob (Accept) Gateway
    |--------------------------------------------------------------------------
    | All credentials live in .env only. Never expose these to the frontend.
    |
    | Steps to obtain from the Paymob dashboard:
    | 1. Account Settings -> API Key  (api_key)
    | 2. Developers -> Keypad/Integration: create an online card
    |    integration (integration_id) and an iframe (iframe_id).
    | 3. The HMAC secret is shown when editing the webhook endpoint
    |    (https://your-domain/api/v1/payment/paymob/webhook).
    */

    'api_key' => env('PAYMOB_API_KEY'),

    'integration_id' => env('PAYMOB_INTEGRATION_ID'),

    'iframe_id' => env('PAYMOB_IFRAME_ID'),

    'hmac_secret' => env('PAYMOB_HMAC_SECRET'),

    'currency' => env('PAYMOB_CURRENCY', 'EGP'),

];