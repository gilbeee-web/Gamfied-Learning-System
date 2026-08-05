<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    //

    protected $fillable = [
        'chapter_id',
        'title'
    ];

    public function chapter()
    {
        return $this->belongsTo(Chapter::class);
    }

    public function questions()
    {
        return $this->hasMany(Question::class);
    }

    public function student_assessments()
    {
        return $this->hasMany(StudentAssessment::class);
    }

    public function lesson_progress()
    {
        return $this->hasMany(LessonProgress::class);
    }
}
