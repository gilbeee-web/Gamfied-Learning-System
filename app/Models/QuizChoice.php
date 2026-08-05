<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuizChoice extends Model
{
    //

    protected $fillable = ['question_bank_id','choice_text','choice_image','is_correct'];

    public function question_bank(){
        return $this->belongsTo(QuestionBank::class, 'question_bank_id');
    }

    public function question_answers(){
        return $this->hasMany(QuizAnswer::class);
    }
}
