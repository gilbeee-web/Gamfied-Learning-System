<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudentAssessment extends Model
{
    //

    protected $fillable = [
        'student_id',
        'lesson_id',
        'attempt_number',
        'score',
        'started_at',
        'completed_at',
    ];

    protected $dates = [
        'started_at',
        'completed_at',
    ];

    public function student()
    {
        return $this->belongsTo(Student::class);
    }

    public function lesson()
    {
        return $this->belongsTo(Lesson::class);
    }


    public function answers()
    {
        return $this->hasMany(StudentAnswer::class);
    }

}
