<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EventResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'emoji' => $this->emoji,
            'event_date' => $this->event_date?->toDateString(),
            'location' => $this->location,
            'capacity' => $this->capacity,
            'duration' => $this->duration,
            'status' => $this->status,
            'gradient' => $this->gradient,
            'image_url' => $this->image_url,
            'sort_order' => $this->sort_order,
            'is_visible' => $this->is_visible,
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
