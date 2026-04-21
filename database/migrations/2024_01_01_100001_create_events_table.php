<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('emoji')->default('📅');
            $table->date('event_date');
            $table->string('location');
            $table->integer('capacity');
            $table->string('duration');
            $table->enum('status', ['upcoming', 'open', 'soon'])->default('upcoming');
            $table->text('gradient');
            $table->string('image_url')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_visible')->default(true);
            $table->timestamps();

            $table->index('event_date');
            $table->index('status');
            $table->index('is_visible');
            $table->index('sort_order');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
