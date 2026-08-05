<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('quiz_sessions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('quiz_id');
            $table->unsignedBigInteger('host_id');
            $table->string('join_code')->unique();
            $table->boolean('skip_question')->default(false);
            $table->boolean('shuffle_question')->default(false);
            $table->boolean('shuffle_choices')->default(false);
            $table->integer('max_attempt')->default(1);
            $table->timestamp('start_time')->nullable();
            $table->timestamp('end_time')->nullable();
            $table->string('status')->default('draft');
            $table->boolean('is_active')->default(false);
            $table->timestamps();


            $table->foreign("quiz_id")->references("id")->on("quizzes")->onDelete("cascade");
            $table->foreign("host_id")->references("teacher_id")->on("teachers")->onDelete("cascade");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quiz_sessions');
    }
};
