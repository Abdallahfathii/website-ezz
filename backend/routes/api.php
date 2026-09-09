<?php

use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\NewsletterController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Storefront API (prefix: /api/v1)
|--------------------------------------------------------------------------
| Guest checkout only for now — Sanctum-backed user auth can be layered
| on later without breaking these routes.
*/

Route::get('categories', [CategoryController::class, 'index']);
Route::get('categories/{slug}', [CategoryController::class, 'show']);

Route::get('products', [ProductController::class, 'index']);
Route::get('products/{slug}', [ProductController::class, 'show']);

Route::get('orders/{id}', [OrderController::class, 'show']);

Route::middleware('throttle:orders')->post('orders', [OrderController::class, 'store']);

Route::middleware('throttle:newsletter')->post('newsletter/subscribe', [NewsletterController::class, 'subscribe']);

Route::middleware('throttle:orders')->post('payment/paymob/initiate', [PaymentController::class, 'paymobInitiate']);
// Webhook must NOT require CSRF or auth tokens — Paymob posts server-to-server.
Route::middleware('throttle:paymob_webhook')->post('payment/paymob/webhook', [PaymentController::class, 'paymobWebhook']);