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
        Schema::table('quiz_sessions', function (Blueprint $table) {
            //
            $table->dropColumn(['skip_question', 'is_active']);

            $table->dateTime('start_time')->change();
            $table->dateTime('end_time')->change();

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('quiz_sessions', function (Blueprint $table) {
            //
            $table->boolean('skip_question')->default(false);
            $table->boolean('is_active')->default(false);

            $table->timestamp('start_time')->change();
            $table->timestamp('end_time')->change();
        });
    }
};
