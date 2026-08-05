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
        Schema::table('quiz_records', function (Blueprint $table) {
            //
            $table->unsignedBigInteger('quiz_session_id')->after('quiz_id')->nullable();

            $table->foreign('quiz_session_id')
                  ->references('id')
                  ->on('quiz_sessions')
                  ->onDelete('cascade');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('quiz_records', function (Blueprint $table) {
            //
            $table->dropForeign(['quiz_session_id']);
            $table->dropColumn('quiz_session_id');
        });
    }
};
