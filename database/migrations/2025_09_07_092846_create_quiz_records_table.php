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
        Schema::create('quiz_records', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger("quiz_id");
            $table->unsignedBigInteger("student_id");
            $table->integer("score");
            $table->dateTime("started_at");
            $table->dateTime("completed_at");
            $table->timestamps();

            $table->foreign("quiz_id")->references("id")->on("quizzes")->onDelete("cascade");
            $table->foreign("student_id")->references("student_id")->on("students")->onDelete("cascade");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quiz_records');
    }
};
