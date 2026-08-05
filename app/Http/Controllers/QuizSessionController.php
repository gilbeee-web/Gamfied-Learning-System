<?php

namespace App\Http\Controllers;

use App\Models\LessonProgress;
use App\Models\Quiz;
use App\Models\QuizAnswer;
use App\Models\QuizChoice;
use App\Models\QuizQuestion;
use App\Models\QuizRecord;
use App\Models\QuizSession;
use App\Models\Student;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class QuizSessionController extends Controller
{
    //


    public function QuizSessionView(Request $request, $id){
        
        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;

        $quiz_session = QuizSession::with(['quiz', 'section.gradeLevel'])->findOrFail($id);


        $questionCount = $quiz_session->quiz->quiz_questions()->count();
        $gradeSectionName = $quiz_session->section->gradeLevel->name . ' - ' . $quiz_session->section->name;


        // $quiz_session->refreshStatus();
        $quiz_session->refreshStatusAndFinalize();
        

        // $participants = QuizRecord::where('quiz_session_id', $quiz_session->id)->with('student')->orderBy('started_at', 'desc')->get()->unique('student_id'); 
        $participants = QuizRecord::where('quiz_session_id', $quiz_session->id)
            ->with('student')
            ->orderBy('started_at', 'desc')
            ->get()
            ->groupBy('student_id')
            ->map(function ($records) {
                return [
                    'student' => $records->first()->student,
                    'latest_attempt' => $records->sortByDesc('started_at')->first(),
                    'all_attempts' => $records->sortBy('started_at')->values(),
                ];
            })
            ->values();

        

        $totalPoints = $quiz_session->quiz->quiz_questions->sum('points');

        $participantCount = $participants->count();

        $participantCompleted = QuizRecord::where('quiz_session_id', $quiz_session->id)
                ->distinct('student_id')
                ->whereNotNull('completed_at')
                ->count();

        $participantAnswering = $participantCount - $participantCompleted;

        // Calculate average and highest scores
        $scores = $quiz_session->quiz_records->pluck('score')->filter(); // remove nulls
        $averageScore = $scores->count() > 0 ? round($scores->avg(), 2) : 0;
        $highestScore = $scores->count() > 0 ? $scores->max() : 0;


        return Inertia(
            'Teacher/Quiz/QuizSessionView',
            [
                'username' => $username,
                'profile_pic' => $userProfile, 
                'participants' => $participants,
                'total_points'=> $totalPoints,
                'quiz_session' => $quiz_session,
                'totalParticipant' => $participantCount,
                'participantCompleted' => $participantCompleted,
                'participantAnswering' => $participantAnswering,
                'questionCount' => $questionCount,
                'gradeSectionName' => $gradeSectionName,
                'average_score' => $averageScore,
                'highest_score' => $highestScore
            ]
        );

    }


    public function fetchParticipants($id) {
        $quiz_session = QuizSession::with(['quiz', 'section.gradeLevel'])->findOrFail($id);

        // $participants = QuizRecord::where('quiz_session_id', $quiz_session->id)
        //     ->with('student')
        //     ->orderBy('started_at', 'desc')
        //     ->get()
        //     ->unique('student_id');

        $participants = QuizRecord::where('quiz_session_id', $quiz_session->id)
            ->with('student')
            ->orderBy('started_at', 'desc')
            ->get()
            ->groupBy('student_id')
            ->map(function ($records) {
                return [
                    'student' => $records->first()->student,
                    'latest_attempt' => $records->sortByDesc('started_at')->first(),
                    'all_attempts' => $records->values(),
                ];
            })
            ->values();

        $totalPoints = $quiz_session->quiz->quiz_questions->sum('points');

        $participantCount = $participants->count();

        $participantCompleted = QuizRecord::where('quiz_session_id', $quiz_session->id)
            ->distinct('student_id')
            ->whereNotNull('completed_at')
            ->count();

        $participantAnswering = $participantCount - $participantCompleted;

        return response()->json([
            'participants' => $participants,
            'total_points' => $totalPoints,
            'quiz_session' => $quiz_session,
            'totalParticipant' => $participantCount,
            'participantCompleted' => $participantCompleted,
            'participantAnswering' => $participantAnswering,
        ]);
    }


    public function store(Request $request, $id){

        // dd($request->all(), $id);

        $quiz = Quiz::findOrFail($id);
        $teacher_id = Auth::id();


        // in max attempt 0 is equals to unlimited
        $validated = $request->validate([
            'max_attempt' => 'required|integer|min:0',
            'section_id' => 'required|exists:sections,id',
            'shuffle_question' => 'required|boolean',
            'shuffle_choices' => 'required|boolean',
            'start_date' => 'nullable|date',
            'start_time' => 'nullable|date_format:H:i',
            'end_date' => 'nullable|date',
            'end_time' => 'nullable|date_format:H:i',
        ]);


        // Combine date + time
        $startDateTime = null;
    
        if ($request->filled(['start_date', 'start_time'])) {
            $startDateTime = Carbon::parse($request->start_date . ' ' . $request->start_time);
        } else {
            // Default- start now if no schedule provided
            $startDateTime = now();
        }


        $endDateTime = null;

        if ($request->end_date && $request->end_time) {
            $endDateTime = Carbon::parse($request->end_date . ' ' . $request->end_time);
        }


        // lt means less than, i do this because it is best practice when comparing time than using symbol <
        if ($request->filled(['start_date', 'start_time']) && $startDateTime->lt(now())) {
            return back()->withErrors(['start_date' => 'Start date/time cannot be in the past.'])->withInput();
        }

        if ($endDateTime && $endDateTime->lt($startDateTime)) {
            return back()->withErrors(['end_date' => 'End date/time must be after start date/time.'])->withInput();
        }



        $status = null;

        if ($startDateTime->isFuture()) {
            $status = 'scheduled';
        } else if (is_null($endDateTime) || now()->between($startDateTime, $endDateTime)) {
            $status = 'active';
        } else {
            $status = 'ended';
        }


        //return if same section assigned the same quiz to avoid duplication
        $existingSession = QuizSession::where('quiz_id', $quiz->id)
            ->where('section_id', $validated['section_id']) 
            ->whereIn('status', ['scheduled', 'active'])
            ->exists();

        if ($existingSession) {
            return response()->json([
                'error' => 'There is already an active or scheduled session for this quiz in section.'
            ], 400);
        }



        $maxAttempt = $validated['max_attempt'] ?? null;

        // Treat 0 or null as unlimited
        if ($maxAttempt === 0 || $maxAttempt === null) {
            $maxAttempt = 0;
        }

        do {
            $joinCode = strtoupper(Str::random(6));
        } while(QuizSession::where('join_code', $joinCode)->exists());

        $quiz_session = QuizSession::create([
            'quiz_id' => $quiz->id,
            'host_id' => $teacher_id,
            'section_id' => $validated['section_id'] ?? null,
            'join_code' => $joinCode,
            'shuffle_question' => $validated['shuffle_question'] ?? false,
            'shuffle_choices' => $validated['shuffle_choices'] ?? false,
            'max_attempt' => $maxAttempt,
            'start_time' => $startDateTime,
            'end_time' => $endDateTime,
            'status' => $status
        ]);


        $latestAudit = $quiz_session->audits()->latest()->first();
        if ($latestAudit) {
            $latestAudit->custom_properties = [
                'quiz_id' => $quiz_session->quiz_id,
                'quiz_title' => optional($quiz_session->quiz)->title ?? 'N/A'
            ];
            $latestAudit->save();
        }

        if($status === 'active'){
            return redirect(route('quiz_session.view', $quiz_session->id));
        }else{
            return redirect(route('quiz.view', $quiz->id));
        }
    }


    public function editQuizSession($id){
        $quiz_session = QuizSession::with('quiz')->findOrFail($id);


        return response()->json($quiz_session);
    }


    public function updateQuizSession(Request $request,$id){

        // dd($request->all(), $id);

        $quiz_session = QuizSession::findOrFail($id);

        // in max attempt 0 is equals to unlimited
        $validated = $request->validate([
            'max_attempt' => 'required|integer|min:0',
            'section_id' => 'required|exists:sections,id',
            'shuffle_question' => 'required|boolean',
            'shuffle_choices' => 'required|boolean',
            'start_date' => 'nullable|date',
            'start_time' => 'nullable|date_format:H:i',
            'end_date' => 'nullable|date',
            'end_time' => 'nullable|date_format:H:i',
        ]);


        // Combine date + time
        $startDateTime = null;
    
        if ($request->filled(['start_date', 'start_time'])) {
            $startDateTime = Carbon::parse($request->start_date . ' ' . $request->start_time);
        } else {
            // Default- start now if no schedule provided
            $startDateTime = now();
        }


        $endDateTime = null;

        if ($request->end_date && $request->end_time) {
            $endDateTime = Carbon::parse($request->end_date . ' ' . $request->end_time);
        }


        // lt means less than, i do this because it is best practice when comparing time than using symbol <
        if ($request->filled(['start_date', 'start_time']) && $startDateTime->lt(now())) {
            return back()->withErrors(['start_date' => 'Start date/time cannot be in the past.'])->withInput();
        }

        if ($endDateTime && $endDateTime->lt($startDateTime)) {
            return back()->withErrors(['end_date' => 'End date/time must be after start date/time.'])->withInput();
        }


        $status = null;

        if ($startDateTime->isFuture()) {
            $status = 'scheduled';
        } else if (is_null($endDateTime) || now()->between($startDateTime, $endDateTime)) {
            $status = 'active';
        } else {
            $status = 'ended';
        }


        $maxAttempt = $validated['max_attempt'] ?? null;

        // Treat 0 or null as unlimited
        if ($maxAttempt === 0 || $maxAttempt === null) {
            $maxAttempt = 0;
        }


        $quiz_session->update([
            'shuffle_question' => $validated['shuffle_question'] ?? false,
            'shuffle_choices' => $validated['shuffle_choices'] ?? false,
            'section_id' => $validated['section_id'] ?? null,
            'max_attempt' => $maxAttempt,
            'start_time' => $startDateTime,
            'end_time' => $endDateTime,
            'status' => $status
        ]);


        return redirect()->back()->with('success', 'Quiz session updated successfully!');
    }


    public function updateQuizSessionTime(Request $request, $id){

        $quiz_session = QuizSession::findOrFail($id);

        
        $validated = $request->validate([
            'end_date' => 'nullable|date',
            'end_time' => 'nullable|date_format:H:i',
        ]);


        $endDateTime = null;

        if ($validated['end_date'] && $validated['end_time']) {
            $endDateTime = Carbon::parse($validated['end_date'] . ' ' . $validated['end_time']);
        }


        if ($endDateTime && $endDateTime->lt($quiz_session->start_time)) {
            return response()->json([
                'success' => false,
                'message' => 'End date/time must be after start date/time.',
            ], 422);
        }

        // Must not be in the past
        if ($endDateTime && $endDateTime->lt(now())) {
            return response()->json([
                'success' => false,
                'message' => 'End date/time cannot be in the past.',
            ], 422);
        }

        if ($endDateTime) {
            $quiz_session->end_time = $endDateTime;
            $quiz_session->save();
        }


        return response()->json([
            'success' => true,
            'message' => 'Quiz session time updated successfully!',
            'end_time' => $quiz_session->end_time->toDateTimeString()
        ]);

    }




    protected function finalizeQuizRecord($record)
    {
        $quiz = $record->quiz;
        $answeredIds = $record->quiz_answers->pluck('question_bank_id')->toArray();

        // Fetch all quiz questions
        $allQuestions = $quiz->quiz_questions;

        foreach ($allQuestions as $question) {
            if (!in_array($question->question_bank_id, $answeredIds)) {
                // Save unanswered question as incorrect
                $record->quiz_answers()->create([
                    'question_bank_id' => $question->question_bank_id,
                    'selected_choice_id' => null,
                    'is_correct' => false,
                ]);
            }
        }


        
        $answers = $record->quiz_answers()->get();
        
        // Get points for each question (keyed by question_bank_id)
        $questionPoints = $quiz->quiz_questions->pluck('points', 'question_bank_id');

        // Compute score
        $totalScore = 0;
        foreach ($answers as $answer) {
            if ($answer->is_correct && isset($questionPoints[$answer->question_bank_id])) {
                $totalScore += $questionPoints[$answer->question_bank_id] ?? 1;
            }
        }

        $record->score = $totalScore;
        $record->completed_at = now();
        $record->save();
    }







    public function getQuizSession(Request $request){
        $teacher_id = Auth::id();
        $status = $request->status;
        $search = $request->searchInput;       // text to search in quiz title
        $startTime = $request->start_time; // date in 'YYYY-MM-DD' format

        // $now = now();

        $query = QuizSession::with('quiz')
            ->withCount('quiz_records')
            ->where('host_id', $teacher_id);

        // $sessions = QuizSession::with('quiz')->where('host_id', $teacher_id)->get();

    
        // Filter by status if provided
        if ($status && $status !== 'all') {
            $query->where('status', $status);
        }


        if ($search) {
            $query->whereHas('quiz', function($q) use ($search) {
                $q->where('title', 'like', '%' . $search . '%');
            });
        }

        if ($startTime) {
            $query->whereDate('start_time', $startTime);
        }

        $sessions = $query->get();


        // Loop and auto-update statuses based on time - centralized logic in QuizSession model
        foreach ($sessions as $session) {
            // $session->refreshStatus();
            $session->refreshStatusAndFinalize();
            $session->is_empty = ($session->status === 'ended' && $session->quiz_records_count === 0);
        }

        return response()->json($sessions);
    }



    

    public function endQuizSession(Request $request, $id){
        $teacher = Auth::user();

        $session = QuizSession::findOrFail($id);

        // Authorization check
        if ($session->host_id !== $teacher->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $session->refreshStatusAndFinalize();


        if($session->status !== 'active'){
            return response()->json(['message' => 'Quiz has already ended'], 403);
        }

        // Update status and end time
        $session->update([
            'status' => 'ended',
            'end_time' => now(),
        ]);
      

        $updatedSession = QuizSession::with(['quiz', 'quiz_records.student'])->find($session->id);

        $participants = $updatedSession->quiz_records
            ->unique('student_id')
            ->sortByDesc('score')
            ->values()
            ->map(function ($record) {
                return [
                    'id' => $record->id,
                    'student_name' => $record->student->name,
                    'score' => $record->score,
                    'status' => $record->completed_at ? 'Completed' : 'In Progress',
                    'started_at' => $record->started_at,
                    'completed_at' => $record->completed_at,
                ];
            });



        //Calculate average and highest scores
        $scores = $updatedSession->quiz_records->pluck('score')->filter(); // remove nulls
        $averageScore = $scores->count() > 0 ? round($scores->avg(), 2) : 0;
        $highestScore = $scores->count() > 0 ? $scores->max() : 0;



        $latestAudit = $session->audits()->latest()->first();
        if ($latestAudit) {
            $latestAudit->custom_properties = [
                'quiz_id' => $session->quiz_id,
                'quiz_title' => optional($session->quiz)->title ?? 'N/A'
            ];
            $latestAudit->save();
        }


        return response()->json([
            'message' => 'Quiz ended successfully.',
            'quiz_session' => $updatedSession,
            'participants' => $participants,
            'highest_score' => $highestScore,
            'average_score' => $averageScore
        ]);
    }


    public function verifyJoin(Request $request)
    {
        // dd($request->all());

        $student_id = Auth::id();

        $session = QuizSession::where('join_code', $request->joinCode)
            ->with('quiz')
            ->first();

        if (!$session) {
            return response()->json(['error' => 'Invalid join code.'], 404);
        }


        $session->refreshStatus();

        // 1. Check status
        if ($session->status !== 'active') {
            return response()->json(['error' => 'The quiz is not ready yet.'], 403);
        }

        //check the time explicitly if ended
        if ($session->end_time && now()->gte($session->end_time)) {
            return response()->json(['error' => 'Quiz has ended.'], 403);
        }

        // 2. Check section match
        $student = Student::where('student_id', $student_id)->first();
        if ($session->section_id !== $student->section_id) {
            return response()->json(['error' => 'You are not assigned to this quiz.'], 403);
        }
        

        // 3. Check attempts
        $attempts = QuizRecord::where('quiz_id', $session->quiz_id)
            ->where('quiz_session_id', $session->id)
            ->where('student_id', $student_id)
            ->count();

        if ($session->max_attempt > 0 && $attempts >= $session->max_attempt) {
            return response()->json(['error' => 'You have no remaining attempts.'], 403);
        }

        // if ($session->max_attempt > 0 && $attempts >= $session->max_attempt) {
        //     return response()->json(['error' => 'You have no remaining attempts.'], 403);
        // }

        

        //check if the quiz is still visible
        if ($session->quiz->status !== 'published' || !$session->quiz->visibility) {
            return response()->json(['error' => 'This quiz is no longer available.'], 403);
        }


        return response()->json([
            'success' => true,
            'session_id' => $session->id
        ]);
    }


    public function showQuizPlay(Request $request){

        $student = Auth::user();
        $username = $student->username;
        $userProfile = $student->profile_pic;

        $session = QuizSession::where('id', $request->session_id)
            ->with('quiz.quiz_questions')
            ->first();
        
        if (!$session) {
            return response()->json(['error' => 'No questions found in that quiz session.'], 404);
        }


        // Refresh status again for safety
        $session->refreshStatus();

        // Double check status (defense in depth)
        if ($session->status !== 'active') {
            return response()->json(['message' => 'Quiz is not active.'], 403);
        }

        // Fetch the quiz
        $quiz = $session->quiz;

        // Calculate total number of questions and total time
        $questionCount = $quiz->quiz_questions->count();
        $totalTime = $quiz->quiz_questions->sum('time_limit_seconds');

        $total_score = QuizRecord::where('student_id', $student->id)
        ->selectRaw('MAX(score) as max_score')
        ->groupBy('quiz_id', 'quiz_session_id')
        ->get()
        ->sum('max_score');


        $lessonProgress_totalStar = (int) LessonProgress::where('student_id', $student->id)->sum('stars_earned');
        $total_star = (int) $total_score +  $lessonProgress_totalStar;


        // $total_star = (int) LessonProgress::where('student_id', $student->id)->sum('stars_earned');


        return Inertia('Student/Quiz/QuizSessionPlay', [
            'username' => $username,
            'avatar' => $userProfile,
            'session' => $session,
            'quiz' => $quiz,
            'total_star' => $total_star,
            'questionCount' => $questionCount,
            'totalTime' => $totalTime,
        ]);

    }


    public function startQuiz(Request $request){

        $student = Auth::user();


        $request->validate([
            'session_id' => 'required|integer|exists:quiz_sessions,id',
        ]);


        $session = QuizSession::where('id', $request->session_id)
            ->with('quiz.quiz_questions.question_bank.quiz_choices')
            ->first();


        
        if (!$session) {
            return response()->json(['error' => 'No questions found in that quiz session.'], 404);
        }


        // Refresh status again for safety
        $session->refreshStatus();

        // Double check status (defense in depth)
        if ($session->status !== 'active') {
            return response()->json(['message' => 'Quiz is not active.'], 403);
        }


        // Fetch the quiz
        $quiz = $session->quiz;

        // Log::info('Shuffling questions for quiz: ' . $quiz);
        
        //check if there is existing quiz record for that quiz session 
        $quizRecord = QuizRecord::with('quiz_answers.quiz_choice')
            ->where('quiz_id', $quiz->id)
            ->where('quiz_session_id', $session->id) 
            ->where('student_id', $student->id)
            ->where('completed_at', null)
            ->first();

        //check the attempt count
        $attemptsCount = QuizRecord::where('quiz_id', $quiz->id)
            ->where('quiz_session_id', $session->id)
            ->where('student_id', $student->id)
            ->count();


        if(!$quizRecord){
            if ($session->max_attempt > 0 && $attemptsCount >= $session->max_attempt) {
                return response()->json(['message' => 'Maximum attempts reached.'], 403);
            }

            $quizRecord = QuizRecord::create([
                'quiz_id' => $quiz->id,
                'quiz_session_id' => $session->id,
                'student_id' => $student->id,
                'score' => 0,
                'started_at' => now(),
                'completed_at' => null
            ]);
        }

        
        if (empty($quizRecord->question_order)) {
            Log::info("First start for record ID {$quizRecord->id}");
        } else {
            Log::info("Resuming quiz record ID {$quizRecord->id} with order:", $quizRecord->question_order);
        }



        // Handle shuffle logic
        $questions = $quiz->quiz_questions;


        //If this record has no saved question_order, then saved one: generate & save order
        if(empty($quizRecord->question_order)){


            //shuffle the question for first time generate questions
            if ($session->shuffle_question) {
                $questions = $questions->shuffle();
            }


            // Save the order as question_bank_id array (keeps mapping stable with frontend)
            $questionOrder = $questions->map(function ($q) {

                // ensure question_bank_id exists
                return $q->question_bank_id ?? null;

            })->filter()->values()->toArray();

            // Persist order to the record
            $quizRecord->update([
                'question_order' => $questionOrder
            ]);

        }else{
            // Resuming: reorder questions using saved question_bank_id order
            $questionOrder = $quizRecord->question_order;

            // Reorder the current questions collection according to saved order.
            // If some saved IDs are not present (deleted/changed), those are skipped.
            $questions = $questions->sortBy(function ($q) use ($questionOrder) {
                $idx = array_search($q->question_bank_id, $questionOrder);
                // if not found, give a large index so it goes to the end
                return $idx === false ? PHP_INT_MAX : $idx;
            })->values();
        }


        //shuffle choices of every questions if the choices shuffle is true (this does not affect question order)
        $questions = $questions->map(function ($question) use ($session) {

            //check if the data exist and if the shuffle choices
            if ($session->shuffle_choices && $question->question_bank && $question->question_bank->quiz_choices) {
                $question->question_bank->quiz_choices = $question->question_bank->quiz_choices->shuffle();
            }
            return $question;
        });



        //return the new set of questions with shuffle questions or choices
        // $quiz->quiz_questions = $questions;

        $quiz->setRelation('quiz_questions', $questions);
        $session->quiz->setRelation('quiz_questions', $questions);

        $quizRecord->load('quiz_answers');

        return response()->json([
            'session' => $session,
            'quiz' => $quiz,
            'quiz_record' => $quizRecord,
        ]);

    }



    public function storeQuizAnswer(Request $request){
        $student = Auth::user();

        // dd($request->all());

        $validated = $request->validate([
            'quiz_record_id' => 'required|exists:quiz_records,id',
            'question_bank_id' => 'required|exists:question_banks,id',
            'selected_choice_id' => 'nullable|exists:quiz_choices,id',
            'answer_text' => 'nullable|string',
        ]);

        $quiz_recordId = $validated['quiz_record_id'];

        // $quizRecord = QuizRecord::findOrFail($quiz_recordId);

        $quizRecord = QuizRecord::where('id', $quiz_recordId)
            ->where('student_id', $student->id)
            ->first();

        // dd($quizRecord);

        if(!$quizRecord){
            return response()->json(['message' => 'No record found'], 403);
        }

        $session = QuizSession::where('id', $quizRecord->quiz_session_id)->first();

        $session->refreshStatus();

        if ($session->status !== 'active') {
            return response()->json(['error' => 'Quiz has already ended'], 403);
        }

        // Get question and choice
        $question = QuizQuestion::where('question_bank_id', $validated['question_bank_id'])
            ->where('quiz_id', $quizRecord->quiz_id)
            ->first();

        if (!$question) {
            return response()->json(['message' => 'Question not found'], 404);
        }

        $isCorrect = false; // default
        $correctChoice = null;
        $correctChoiceId = null; // default

        //get the type of the question
        $type = $question->question_bank->type;


        if($type === 'multiple_choice'){
            $choice = QuizChoice::find($validated['selected_choice_id']);
            // Check correctness
            $isCorrect = $choice && $choice->is_correct;

            // Get the correct choice from the same question bank
            $correctChoice = QuizChoice::where('question_bank_id', $question->question_bank_id)
                ->where('is_correct', true)
                ->first();
            
            $correctChoiceId = $correctChoice ? $correctChoice->id : null;
            

        }else if($type === 'fill_blank'){
            $correctChoice = $question->question_bank->quiz_choices->first();

            if ($correctChoice && isset($validated['answer_text'])) {
                $isCorrect = strtolower(trim($validated['answer_text'])) === strtolower(trim($correctChoice->choice_text));
            }

        }

    

        $quizAnswer = QuizAnswer::updateOrCreate(
            [
                'quiz_record_id' => $quizRecord->id,
                'question_bank_id' => $validated['question_bank_id']
            ],
            [
                'selected_choice_id' => $validated['selected_choice_id'] ?? null,
                'answer_text' => $validated['answer_text'] ?? null,
                'is_correct' => $isCorrect
            ]
        );

        return response()->json([
            'is_correct' => $isCorrect,
            'correct_choice_id' => $correctChoiceId,
            'points' => $isCorrect ? $question->points : 0,
        ]);
    }


    public function finishQuiz(Request $request)
    {

        $student = Auth::user();

        $validated = $request->validate([
            'quiz_record_id' => 'required|integer|exists:quiz_records,id',
            'quiz_session_id' => 'required|integer|exists:quiz_sessions,id',
        ]);


        $record = QuizRecord::where('id', $validated['quiz_record_id'])
            ->where('quiz_session_id', $validated['quiz_session_id'])
            ->where('student_id', $student->id)
            ->first();

        if(!$record){
            return response()->json(['error' => 'No record found to update the score and complete.'], 403);
        }


        if ($record->completed_at) {
            return response()->json(['message' => 'This quiz is already completed.'], 400);
        }

        $score = QuizAnswer::where('quiz_answers.quiz_record_id', $record->id)
            ->where('quiz_answers.is_correct', true)
            ->join('quiz_questions', 'quiz_questions.question_bank_id', '=', 'quiz_answers.question_bank_id')
            ->where('quiz_questions.quiz_id', $record->quiz_id)
            ->sum('quiz_questions.points');


        $record->update([
            'score' => $score,
            'completed_at' => now(),
        ]);


        //saving audit
        $latestAudit = $record->audits()->latest()->first();
        if ($latestAudit) {
            $latestAudit->custom_properties = [
                'quiz_id' => $record->quiz_id,
                'quiz_title' => optional($record->quiz)->title ?? 'N/A',
                'star_earned' => $score,
            ];
            $latestAudit->save();
        }


        return response()->json([
            'message' => 'Quiz completed successfully!',
            'score' => $score,
            'record' => $record,
        ]);
    }






    public function getQuizRecordHistory(Request $request){
        $student = Auth::user();

        $studentId = null;

        if($request->student_id){
            $studentId = $request->student_id;
        }else{
            $studentId = $student->id;
        }


        $query = QuizRecord::with(['quiz.quiz_questions:id,quiz_id,points'])
            ->where('student_id', $studentId);

        if ($request->start_date) {
            $query->whereDate('started_at', $request->start_date);
        }
        
        $records = $query->orderBy('created_at', 'desc')->get()
            ->map(function ($record) {
                $totalPoints = $record->quiz->quiz_questions->sum('points');

                return [
                    'quiz_title' => $record->quiz->title ?? 'Untitled Quiz',
                    'attempt_number' => QuizRecord::where('quiz_id', $record->quiz_id)
                        ->where('student_id', $record->student_id)
                        ->where('id', '<=', $record->id)
                        ->count(),
                    'score_display' => "{$record->score} / {$totalPoints}",
                    'status' => $record->completed_at ? 'Completed' : 'In Progress',
                    'started_at' => $record->started_at ? Carbon::parse($record->started_at)->format('Y-m-d H:i:s') : null,
                    'completed_at' => $record->completed_at ? Carbon::parse($record->completed_at)->format('Y-m-d H:i:s') : null,
                ];
            });

        $unfinished = QuizRecord::where('student_id', $student->id)
            ->whereNull('completed_at')
            ->latest()
            ->first();

        $unfinishedQuiz = null;

        if ($unfinished) {
            $answeredCount = $unfinished->quiz_answers()->count();
            $totalQuestions = $unfinished->quiz->quiz_questions->count();

            $unfinishedQuiz = [
                'record_id' => $unfinished->id,
                'quiz_id' => $unfinished->quiz_id,
                'quiz_session_id' => $unfinished->quiz_session_id,
                'title' => $unfinished->quiz->title,
                'answered_count' => $answeredCount,
                'total_questions' => $totalQuestions,
                'started_at' => $unfinished->started_at,
            ];
        }


        return response()->json([
            'history' => $records,
            'unfinished_quiz' => $unfinishedQuiz,
        ]);
    }



    public function getUnfinishQuiz(Request $request){
        $student = Auth::user();


        $record = QuizRecord::where('student_id', $student->id)
            ->whereNull('completed_at')
            ->latest()
            ->first();


        return response()->json($record);
    }

















}
