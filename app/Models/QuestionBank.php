<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuestionBank extends Model
{
    //

    protected $fillable = [
        'created_by', 
        'question_text',
        'question_image',
        'type',
        'tags'
    ];

    public function teacher(){
        return $this->belongsTo(Teacher::class);
    }

    public function quiz_choices(){
        return $this->hasMany(QuizChoice::class, 'question_bank_id');
    }

    public function quiz_questions(){
        return $this->hasMany(QuizQuestion::class);
    }

    public function question_answers(){
        return $this->hasMany(QuizAnswer::class);
    }
}
