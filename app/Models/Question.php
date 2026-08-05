<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Question extends Model
{
    //

    protected $fillable = [
        'lesson_id',
        'question_text_en',
        'question_text_fil',
        'question_image',
        'type',
        'is_active',
        'difficulty',
    ];

    public function lesson()
    {
        return $this->belongsTo(Lesson::class);
    }

    public function choices()
    {
        return $this->hasMany(Choice::class);
    }

    public function answers()
    {
        return $this->hasMany(StudentAnswer::class);
    }
}
