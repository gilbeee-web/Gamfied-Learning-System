<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuizAnswer extends Model
{
    //

    protected $fillable = ['quiz_record_id', 'question_bank_id', 'selected_choice_id', 'answer_text','is_correct'];

    public function quiz_record(){
        return $this->belongsTo(QuizRecord::class);
    }

    public function question_bank(){
        return $this->belongsTo(QuestionBank::class);
    }

    public function quiz_choice(){
        return $this->belongsTo(QuizChoice::class);
    }
}
