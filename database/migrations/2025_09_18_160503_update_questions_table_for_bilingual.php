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
        //
        Schema::table('questions', function (Blueprint $table) {

            $table->dropColumn('question_text');

            $table->text('question_text_en')->after('lesson_id');
            $table->text('question_text_fil')->nullable()->after('question_text_en');
            $table->string('question_image')->after('question_text_fil')->nullable();
            $table->boolean('is_active')->default(true)->after('question_image');


        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
        Schema::table('questions', function (Blueprint $table) {
            $table->dropColumn(['question_text_en', 'question_text_fil', 'question_image', 'is_active']);
            $table->text('question_text'); // restore old column
        });

    }
};
