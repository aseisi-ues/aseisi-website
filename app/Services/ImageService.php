<?php

declare(strict_types=1);

namespace App\Services;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use InvalidArgumentException;

class ImageService
{
    public function uploadBase64(string $base64Data, string $folder = 'uploads'): string
    {
        // Handle data URI format: data:image/jpeg;base64,/9j/...
        if (str_contains($base64Data, ';base64,')) {
            [$mimeType, $base64Data] = explode(';base64,', $base64Data);
            $mimeType = str_replace('data:', '', $mimeType);
        } else {
            $mimeType = 'image/jpeg';
        }

        $extension = match ($mimeType) {
            'image/jpeg', 'image/jpg' => 'jpg',
            'image/png' => 'png',
            'image/gif' => 'gif',
            'image/webp' => 'webp',
            default => throw new InvalidArgumentException("Unsupported image type: {$mimeType}"),
        };

        $decoded = base64_decode($base64Data, strict: true);

        if ($decoded === false) {
            throw new InvalidArgumentException('Invalid base64 data.');
        }

        $filename = Str::uuid()->toString() . '.' . $extension;
        $path = "{$folder}/{$filename}";

        Storage::disk('public')->put($path, $decoded);

        return Storage::disk('public')->url($path);
    }

    public function uploadFile(\Illuminate\Http\UploadedFile $file, string $folder = 'uploads'): string
    {
        $path = $file->store($folder, 'public');
        return Storage::disk('public')->url($path);
    }

    public function delete(string $url): bool
    {
        $path = str_replace(Storage::disk('public')->url(''), '', $url);
        return Storage::disk('public')->delete($path);
    }
}
