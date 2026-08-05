<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use OwenIt\Auditing\Contracts\Auditable;
use OwenIt\Auditing\Auditable as AuditableTrait;

class LessonProgress extends Model implements Auditable
{
    //

    use AuditableTrait;

    protected $auditInclude = [
        'status',
        'lesson_id',
        'stars_earned',
        'completed_at',
    ];

    protected $fillable = [
        'student_id',
        'lesson_id',
        'status',
        'stars_earned',
        'completed_at'
    ];



    public function isEventAuditable($event): bool
    {
        // Only fire for normal 'updated' events
        return $event === 'updated' && $this->status === 'completed';
    }

    public function getAuditEvent(): string
    {
        return 'updated';
    }

    public function getAuditCustomFields(): array
    {
        return [
            'lesson_title' => optional($this->lesson)->title ?? 'N/A',
            'star_earned'  => $this->stars_earned ?? 0,
        ];
    }




    public function student()
    {
        return $this->belongsTo(Student::class);
    }


    public function lesson()
    {
        return $this->belongsTo(Lesson::class);
    }


}
