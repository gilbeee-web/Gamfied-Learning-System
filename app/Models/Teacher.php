<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use OwenIt\Auditing\Contracts\Auditable;
use OwenIt\Auditing\Auditable as AuditableTrait;

class Teacher extends Model implements Auditable
{
    //
    use AuditableTrait;

    protected $auditExclude = [
        'created_at',
        'updated_at'
    ];

    protected $primaryKey = 'teacher_id';

    public $incrementing = false;

    protected $fillable = [
        'teacher_id',
        'firstName',
        'middleName',
        'lastName',
        'grade_level_id',
        'section_id',
    ];

    public function gradeLevel()
    {
        return $this->belongsTo(GradeLevel::class);
    }

    public function section()
    {
        return $this->belongsTo(Section::class);
    }


    public function quizzes(){
        return $this->hasMany(Quiz::class);
    }

    public function question_banks(){
        return $this->hasMany(QuestionBank::class);
    }

    public function quiz_session(){
        return $this->hasMany(QuizSession::class);
    }

    public function sections(){
        return $this->hasMany(Section::class);
    }

    //get all the students with same section and grade level
    // public function scopedStudents()
    // {
    //     return $this->hasMany(Student::class, 'grade_level_id', 'grade_level_id')
    //         ->where('section_id', $this->section_id);
    // }

    public function scopedStudents()
    {
        return Student::where('grade_level_id', $this->grade_level_id)
            ->where('section_id', $this->section_id);
    }


}
