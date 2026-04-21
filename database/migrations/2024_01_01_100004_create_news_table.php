<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('news', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('content');
            $table->string('tag');
            $table->date('published_date');
            $table->boolean('is_visible')->default(true);
            $table->timestamps();

            $table->index('published_date');
            $table->index('is_visible');
            $table->index('tag');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('news');
    }
};
