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
        Schema::table('quizzes', function (Blueprint $table) {
            //

            $table->dropColumn(['time_limit_minutes', 'passing_score']);

            $table->string('status')->default('draft')->after('created_by');
            $table->string('visibility')->default('private')->after('status');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('quizzes', function (Blueprint $table) {
            //
            $table->integer('time_limit_minutes')->nullable();
            $table->integer('passing_score')->nullable();

            $table->dropColumn(['status', 'visibility']);
        });
    }
};
