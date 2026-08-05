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
        Schema::table('instruction_progress', function (Blueprint $table) {
            //
            $table->dropColumn(['scene_name', 'block_name']);

            // Add new integer columns
            $table->unsignedInteger('scene_index')->after('lesson_id');
            $table->unsignedInteger('block_index')->after('scene_index');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('instruction_progress', function (Blueprint $table) {
            //
            // Rollback changes: remove new columns
            $table->dropColumn(['scene_index', 'block_index']);

            // Restore old columns
            $table->string('scene_name')->after('lesson_id');
            $table->string('block_name')->after('scene_name');
        });
    }
};
