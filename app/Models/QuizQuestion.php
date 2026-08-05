<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuizQuestion extends Model
{
    /** @use HasFactory<\Database\Factories\QuizQuestionFactory> */
    use HasFactory;


    protected $fillable = ['quiz_id', 'question_bank_id', 'time_limit_seconds','points','order_no'];

    public function quiz(){
        return $this->belongsTo(Quiz::class);
    }

    public function question_bank(){
        return $this->belongsTo(QuestionBank::class,'question_bank_id');
    }
}
