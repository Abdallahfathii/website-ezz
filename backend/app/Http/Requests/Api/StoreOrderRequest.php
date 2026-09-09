<?php

namespace App\Http\Requests\Api;

use App\Enums\PaymentMethod;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
            'whatsapp_number' => ['required', 'string', 'regex:/^\+?\d{7,15}$/'],
            'shipping_address' => ['required', 'string', 'max:1000'],

            // Items are validated here only for shape; existence, stock and
            // prices are re-checked inside OrderService.
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'integer', 'exists:products,id'],
            'items.*.variant_id' => ['nullable', 'integer', 'exists:product_variants,id'],
            'items.*.quantity' => ['required', 'integer', 'between:1,99'],
        ];
    }

    public function messages(): array
    {
        return [
            'whatsapp_number.regex' => 'The WhatsApp number must be a valid phone number (e.g. +201012345678).',
        ];
    }
}