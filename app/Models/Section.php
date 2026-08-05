<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use OwenIt\Auditing\Contracts\Auditable;
use OwenIt\Auditing\Auditable as AuditableTrait;

class Section extends Model implements Auditable
{
    //
    use AuditableTrait;

    protected $auditExclude = [
        'created_at',
        'updated_at'
    ];

    protected $fillable = [
        'name',
        'grade_level_id',
        'adviser_id'
    ];

    public function gradeLevel()
    {
        return $this->belongsTo(GradeLevel::class);
    }

    public function adviser(){
        return $this->belongsTo(Teacher::class);
    }   

    public function quiz_sessions(){
        return $this->hasMany(QuizSession::class);
    }
}
