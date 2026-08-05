<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InstructionProgress extends Model
{
    //

    protected $fillable = [
        'student_id',
        'lesson_id',
        'scene_index',
        'block_index',
        'line_index'
    ];
    
}
