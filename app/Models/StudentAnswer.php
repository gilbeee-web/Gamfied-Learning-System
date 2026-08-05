<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudentAnswer extends Model
{
    //
    protected $fillable = [
        'student_assessment_id',
        'question_id',
        'choice_id',
        'is_correct',
    ];

    public function studentAssessment()
    {
        return $this->belongsTo(StudentAssessment::class);
    }

    public function question()
    {
        return $this->belongsTo(Question::class);
    }

    public function choice()
    {
        return $this->belongsTo(Choice::class);
    }

}
