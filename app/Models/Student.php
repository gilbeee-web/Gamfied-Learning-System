<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use OwenIt\Auditing\Contracts\Auditable;
use OwenIt\Auditing\Auditable as AuditableTrait;

// use Illuminate\Foundation\Auth\User as Authenticatable;

class Student extends Model implements Auditable
{
    //

    use AuditableTrait;

    protected $auditExclude = [
        'created_at',
        'updated_at',
        'qr_code'
    ];

    protected $primaryKey = 'student_id';

    public $incrementing = false;

    protected $fillable = [
        'student_id',
        'lrn',
        'firstName',
        'middleName',
        'lastName',
        'grade_level_id',
        'section_id',
        'qr_code'
    ];

    public function gradeLevel()
    {
        return $this->belongsTo(GradeLevel::class);
    }

    public function section()
    {
        return $this->belongsTo(Section::class);
    }

    public function user()
    {
    return $this->belongsTo(User::class, 'student_id', 'id');
    }


    // public function lesson()
    // {
    //     return $this->belongsTo(Lesson::class);
    // }

    public function student_assessments()
    {
        return $this->hasMany(StudentAssessment::class);
    }

    public function lesson_progress()
    {
        return $this->hasMany(LessonProgress::class);
    }

    public function quiz_records(){
        return $this->hasMany(QuizRecord::class);
    }
}
