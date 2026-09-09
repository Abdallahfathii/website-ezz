<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\SubscribeNewsletterRequest;
use App\Models\NewsletterSubscriber;
use Illuminate\Http\JsonResponse;

class NewsletterController extends Controller
{
    public function subscribe(SubscribeNewsletterRequest $request): JsonResponse
    {
        NewsletterSubscriber::create($request->validated());

        return response()->json(['message' => 'Subscription successful. Welcome aboard!'], 201);
    }
}