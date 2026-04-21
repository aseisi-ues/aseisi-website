<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('gallery', function (Blueprint $table) {
            $table->id();
            $table->string('caption');
            $table->string('emoji')->default('📷');
            $table->text('gradient');
            $table->string('image_url')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_visible')->default(true);
            $table->timestamps();

            $table->index('sort_order');
            $table->index('is_visible');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('gallery');
    }
};
