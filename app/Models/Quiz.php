<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use OwenIt\Auditing\Contracts\Auditable;
use OwenIt\Auditing\Auditable as AuditableTrait;

class Quiz extends Model implements Auditable
{
    /** @use HasFactory<\Database\Factories\QuizFactory> */
    use HasFactory;


    use AuditableTrait;

    protected $auditExclude = [
        'created_at',
        'updated_at',
    ];


    protected $fillable = ['title', 'description', 'grade_level_id', 'created_by', 'status', 'visibility', 'quiz_image', 'created_at'];


    public function isEventAuditable($event): bool
    {
        // Audit only if new status is NOT temp AND old status was NOT temp
        return $event === 'updated'
            && $this->status !== 'temp'
            && $this->getOriginal('status') !== 'temp';
    }

    public function getAuditEvent(): string
    {
        return 'updated';
    }




    public function teacher(){
        return $this->belongsTo(Teacher::class);
    }

    public function quiz_questions(){
        return $this->hasMany(QuizQuestion::class);
    }
    

    public function quiz_records(){
        return $this->hasMany(QuizRecord::class);
    }

    public function quiz_sessions(){
        return $this->hasMany(QuizSession::class);
    }

    public function gradeLevel()
    {
        return $this->belongsTo(GradeLevel::class);
    }

}
