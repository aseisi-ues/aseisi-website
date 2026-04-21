<?php

declare(strict_types=1);

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

/* ── Public endpoints ─────────────────────────────────────── */
Route::prefix('public')->group(function () {
    Route::get('/counters',   [PublicController::class, 'counters']);
    Route::get('/events',     [PublicController::class, 'events']);
    Route::get('/team',       [PublicController::class, 'team']);
    Route::get('/committees', [PublicController::class, 'committees']);
    Route::get('/news',       [PublicController::class, 'news']);
    Route::get('/gallery',    [PublicController::class, 'gallery']);
});

Route::post('/contact', [ContactController::class, 'store']);

/* ── Auth ─────────────────────────────────────────────────── */
Route::post('/login',    [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me',        [AuthController::class, 'me']);
    Route::post('/logout',   [AuthController::class, 'logout']);
});
