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
        Schema::table('choices', function (Blueprint $table) {

            $table->dropColumn('choice_text');

            $table->text('choice_text_en')->after('question_id');
            $table->text('choice_text_fil')->nullable()->after('choice_text_en');
            $table->string('choice_image')->after('choice_text_fil')->nullable();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
        Schema::table('choices', function (Blueprint $table) {
            $table->dropColumn(['choice_text_en', 'choice_text_fil', 'choice_image']);
            $table->text('choice_text'); // restore old column
        });
    }
};
