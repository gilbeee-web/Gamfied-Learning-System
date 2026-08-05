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
        Schema::create('quiz_answers', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger("quiz_record_id");
            $table->unsignedBigInteger("question_bank_id");
            $table->unsignedBigInteger("selected_choice_id")->nullable();
            $table->boolean("is_correct");
            $table->timestamps();
            
            $table->foreign("quiz_record_id")->references("id")->on("quiz_records")->onDelete("cascade");
            $table->foreign("question_bank_id")->references("id")->on("question_banks")->onDelete("cascade");
            $table->foreign("selected_choice_id")->references("id")->on("quiz_choices")->onDelete("cascade");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quiz_answers');
    }
};
