<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'total' => (float) $this->total,
            'payment_method' => $this->payment_method->value,
            'payment_status' => $this->payment_status->value,
            'payment_status_label' => $this->payment_status->label(),
            'deposit_amount' => $this->deposit_amount !== null ? (float) $this->deposit_amount : null,
            'remaining_amount' => $this->remaining_amount !== null ? (float) $this->remaining_amount : null,
            'whatsapp_number' => $this->whatsapp_number,
            'shipping_address' => $this->shipping_address,
            'items' => OrderItemResource::collection($this->whenLoaded('items')),
            'created_at' => $this->created_at?->toISOString(),
        ];
    }
}