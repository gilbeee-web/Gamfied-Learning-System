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
        Schema::table('quiz_questions', function (Blueprint $table) {
            //

            $table->integer('time_limit_seconds')->default(10)->after('question_bank_id');
            $table->integer('points')->default(1)->after('time_limit_seconds');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('quiz_questions', function (Blueprint $table) {
            //
            $table->dropColumn(['time_limit_seconds', 'points']);

        });
    }
};
