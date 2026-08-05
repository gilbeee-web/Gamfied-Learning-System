<?php

namespace App\Http\Controllers;

use App\Models\InstructionProgress;
use App\Models\Lesson;
use App\Models\LessonProgress;
use App\Models\Question;
use App\Models\QuizRecord;
use App\Models\Student;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class StageController extends Controller
{
    //

    public function stageIndex(Request $request)
    {

        
        $stageName = $request->stageName;
        $stageStatus = $request->stageStatus;
        $stageCategory = $request->stageCategory;

        $student = Auth::user();

        // $total_star = (int) LessonProgress::where('student_id', $student->id)->sum('stars_earned');

        $total_score = QuizRecord::where('student_id', $student->id)
            ->selectRaw('MAX(score) as max_score')
            ->groupBy('quiz_id', 'quiz_session_id')
            ->get()
            ->sum('max_score');


        $lessonProgress_totalStar = (int) LessonProgress::where('student_id', $student->id)->sum('stars_earned');
        $total_star = (int) $total_score +  $lessonProgress_totalStar;

        $studentInfo = Student::join('grade_levels', 'students.grade_level_id', '=', 'grade_levels.id')
            ->where('students.student_id', $student->id)
            ->select('students.*', 'grade_levels.name as grade_level_name')
            ->first();




        $student_grade_level = $studentInfo->grade_level_name;

        $username = "";

        if (!$student) {
            abort(403, 'Unauthorized');
        }

        if (str_starts_with($student->username, '1053')) {
            $username = $studentInfo->firstName;
        }else{
            $username = $student->username;
        }



        return Inertia::render('Student/Stage', [
            'stageName'   => $stageName,
            'stageStatus' => $stageStatus,
            'stageCategory' => $stageCategory,
            'username'    => $username,
            'profile_pic' => $student->profile_pic,
            'totalStar' => $total_star,
            'grade_level' => $student_grade_level
            
        ]);
    }



    public function getQuestionData(Request $request, $lesson_id){
        $student_id = Auth::id();

        //check the latest progress of the student in this lesson
        $progress = LessonProgress::where('student_id', $student_id)
            ->where('lesson_id', $lesson_id)
            ->first();

        $isCompleted = false;
        if($progress && $progress->status === 'completed'){
            $isCompleted = true;
        }

        $questions = Question::where('lesson_id', $lesson_id)
                    ->where('is_active', true)
                    ->inRandomOrder()
                    ->limit(5)
                    ->with(['choices' => function($q) {
                        $q->inRandomOrder();
                    }])
                    ->get();

        return response()->json([
            'is_completed' => $isCompleted,
            'questions' => $questions
        ]);
    }


    public function saveLessonProgress(Request $request){
        // dd($request->all());
        $validated = $request->validate([
            'lesson_id' => 'required|exists:lessons,id',
            'status' => 'required|string',
            'stars_earned'=> 'required|integer'
        ]);

        $student_id = Auth::id();

        //check if there is existing progress
        $progress = LessonProgress::where('student_id', $student_id)
            ->where('lesson_id', $validated['lesson_id'])
            ->first();


        // 3) Completed_at logic (preserve first completion time)
        $completed_at = null;
        if($validated['status'] === 'completed'){
            if ($progress && $progress->completed_at) {
                $completed_at = $progress->completed_at;
            } else {
                $completed_at = Carbon::now();
            }
        }
        
        $star_earned = (int) $validated['stars_earned'];
        LessonProgress::updateOrCreate(
            [
                'student_id' => $student_id,
                'lesson_id' => $validated['lesson_id']
            ],
            [
                'status' =>  $validated['status'],
                'stars_earned' => $star_earned,
                'completed_at' => $completed_at
            ]

        );

        if($progress){
            $latestAudit = $progress->audits()->latest()->first() ?? null;

            if($latestAudit && $validated['status'] === 'completed'){

                $latestAudit->custom_properties = [
                    'lesson_id' => $validated['lesson_id'],
                    'lesson_title' => $progress->lesson->title ?? 'N/A',
                    'star_earned' => $star_earned
                ];
                $latestAudit->save();

            }
        }
        
    }


    public function getLessonProgress(Request $request){

        $studentId = Auth::id(); 

        $lessonProgress = Lesson::join('lesson_progress', 'lessons.id', '=', 'lesson_progress.lesson_id')
                    ->join('chapters', 'lessons.chapter.id', '=', 'chapters.id')
                    ->where('lesson_progress.student_id', $studentId)
                    ->select('lessons.title', 'lesson_progress.status', 'lesson_progress.completed_at AS date_completed')
                    ->get();

        return response()->json($lessonProgress);
    }



    public function saveInstructionProgress(Request $request){
        // dd($request->all());
        $validated = $request->validate([
            'lesson_id' => 'required|exists:lessons,id',
            'scene_index' => 'required|integer',
            'block_index'=> 'required|integer',
            'line_index'=> 'required|integer'
        ]);

        $student_id = Auth::id();

        //check if there is existing progress
        $progress = InstructionProgress::where('student_id', $student_id)
            ->where('lesson_id', $validated['lesson_id'])
            ->first();

        
        
        InstructionProgress::updateOrCreate(
            [
                'student_id' => $student_id,
                'lesson_id' => $validated['lesson_id']
            ],
            [
                'scene_index' => $validated['scene_index'],
                'block_index' => $validated['block_index'],
                'line_index' => $validated['line_index']
            ]
        );
    }


    public function getInstructionProgress(Request $request){
        $studentId = Auth::id(); 

        $progress = InstructionProgress::where('student_id', $studentId)->where('lesson_id', $request->lesson_id)->first();

        return response()->json($progress);

    }

}
