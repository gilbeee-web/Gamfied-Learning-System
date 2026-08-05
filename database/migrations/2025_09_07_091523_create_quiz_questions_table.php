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
        Schema::create('quiz_questions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger("quiz_id");
            $table->unsignedBigInteger("question_bank_id");
            $table->integer("order_no");
            $table->timestamps();

            $table->foreign("quiz_id")->references("id")->on("quizzes")->onDelete("cascade");
            $table->foreign("question_bank_id")->references("id")->on("question_banks")->onDelete("cascade");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quiz_questions');
    }
};
