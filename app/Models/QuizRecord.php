<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use OwenIt\Auditing\Contracts\Auditable;
use OwenIt\Auditing\Auditable as AuditableTrait;

class QuizRecord extends Model implements Auditable
{
    //
    use AuditableTrait;

    protected $fillable = ['quiz_id','quiz_session_id', 'student_id', 'score', 'question_order', 'started_at', 'completed_at'];

    protected $casts = [
        'question_order' => 'array', // Laravel will automatically cast JSON <-> PHP array
    ];

    protected $auditInclude = [
        'score',
        'completed_at',
        'quiz_id'
    ];

    public function isEventAuditable($event): bool
    {
        // Only fire for normal 'updated' events
        return $event === 'updated' && $this->completed_at != null;
    }

    public function getAuditEvent(): string
    {
        return 'updated';
    }

    public function getAuditCustomFields(): array
    {
        return [
            'quiz_title' => optional($this->quiz)->title ?? 'N/A',
            'star_earned'  => $this->score ?? 0,
        ];
    }


    

    // protected static function booted(): void
    // {
    //     static::updated(function (self $record) {
    //         // Check if the 'completed_at' timestamp was just set
    //         if ($record->isDirty('completed_at') && $record->completed_at !== null) {
                
    //             // Set a clear, descriptive event name
    //             $record->setAuditEvent('quiz-completed');
                
                
    //             // Manually trigger the audit, logging the final score
    //             // $record->audit();
    //         }
    //     });
    // }


    


    public function finalizeQuizRecord() {
        $quiz = $this->quiz;
        $answeredIds = $this->quiz_answers->pluck('question_bank_id')->toArray();

        // Fetch all quiz questions
        $allQuestions = $quiz->quiz_questions;

        foreach ($allQuestions as $question) {
            if (!in_array($question->question_bank_id, $answeredIds)) {
                $this->quiz_answers()->create([
                    'question_bank_id' => $question->question_bank_id,
                    'selected_choice_id' => null,
                    'is_correct' => false,
                ]);
            }
        }

        // fetch all the answers
        $answers = $this->quiz_answers()->get();

        // Get points for each question (keyed by question_bank_id)
        $questionPoints = $quiz->quiz_questions->pluck('points', 'question_bank_id');

        // Compute score
        $totalScore = 0;
        foreach ($answers as $answer) {
            if ($answer->is_correct && isset($questionPoints[$answer->question_bank_id])) {
                $totalScore += $questionPoints[$answer->question_bank_id] ?? 1;
            }
        }

        $this->score = $totalScore;
        $this->completed_at = now();
        $this->save();
    }



    public function quiz(){
        return $this->belongsTo(Quiz::class);
    }

    public function student(){
        return $this->belongsTo(Student::class, 'student_id');
    }

    public function quiz_answers(){
        return $this->hasMany(QuizAnswer::class);
    }

    public function session()
    {
        return $this->belongsTo(QuizSession::class, 'quiz_session_id');
    }
}
