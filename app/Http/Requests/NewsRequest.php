<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class NewsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'tag' => ['required', 'string', 'max:100'],
            'published_date' => ['required', 'date'],
            'is_visible' => ['nullable', 'boolean'],
        ];
    }
}
