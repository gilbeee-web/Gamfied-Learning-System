<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use OwenIt\Auditing\Contracts\Auditable;
use OwenIt\Auditing\Auditable as AuditableTrait;

class QuizSession extends Model implements Auditable
{
    //

    use AuditableTrait;

    protected $auditExclude = [
        'created_at',
        'updated_at'
    ];
    

    protected $fillable = [
        'quiz_id',
        'host_id',
        'section_id',
        'join_code',
        'shuffle_question',
        'shuffle_choices',
        'max_attempt',
        'start_time',
        'end_time',
        'status'
    ];


    public function refreshStatus()
    {
        $now = now();
        $original = $this->status;

        if ($this->status === 'scheduled' && $now->gte($this->start_time)) {
            $this->status = 'active';
        }

        if ($this->status === 'active' && $this->end_time && $now->gte($this->end_time)) {
            $this->status = 'ended';
        }

        if ($this->status !== $original) {
            $this->save();

            //create audit trail
            $this->audits()->create([
                'user_id' => null,                 // System-triggered
                'event' => 'updated',              // Standard audit event
                'old_values' => ['status' => $original],
                'new_values' => ['status' => $this->status],
                'custom_properties' => [
                    'quiz_id' => $this->quiz_id,
                    'quiz_title' => optional($this->quiz)->title
                ],
            ]);
        }

        return $this;
    }


    public function refreshStatusAndFinalize(){
        $this->refreshStatus();
        if ($this->status === 'ended') {
            QuizRecord::where('quiz_session_id', $this->id)
                ->whereNull('completed_at')
                ->each(fn($record) => $record->finalizeQuizRecord());
        }
    }




    public function quiz(){
        return $this->belongsTo(Quiz::class);
    }

    public function teacher(){
        return $this->belongsTo(Teacher::class);
    }

    public function quiz_records(){
        return $this->hasMany(QuizRecord::class);
    }

    public function section(){
        return $this->belongsTo(Section::class);
    }
}
