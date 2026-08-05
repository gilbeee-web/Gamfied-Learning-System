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
        Schema::create('instruction_progress', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->unsignedBigInteger('lesson_id');
            $table->string('scene_name');
            $table->string('block_name');
            $table->unsignedBigInteger('line_index');
            $table->timestamps();
            
            
            $table->foreign("student_id")->references("student_id")->on("students")->onDelete("cascade");
            $table->foreign("lesson_id")->references("id")->on("lessons")->onDelete("cascade");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('instruction_progress');
    }
};
