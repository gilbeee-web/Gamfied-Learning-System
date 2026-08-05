<?php

namespace App\Http\Controllers;

use App\Models\Lesson;
use App\Models\LessonProgress;
use App\Models\QuizRecord;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class StudentController extends Controller
{
    //

    public function index(Request $request){

        $category = $request->category;
        $isJoinQuiz = $request->isJoinQuiz;

        $student = Auth::user();
        $studentInfo = Student::where('student_id', $student->id)->first();


        $username = "";

        if (!$student) {
            abort(403, 'Unauthorized');
        }

        if (str_starts_with($student->username, '1053')) {
            $username = $studentInfo->firstName;
        }else{
            $username = $student->username;
        }   
        
        $total_score = QuizRecord::where('student_id', $student->id)
            ->selectRaw('MAX(score) as max_score')
            ->groupBy('quiz_id', 'quiz_session_id')
            ->get()
            ->sum('max_score');


        $lessonProgress_totalStar = (int) LessonProgress::where('student_id', $student->id)->sum('stars_earned');
        $total_star = (int) $total_score +  $lessonProgress_totalStar;

        $gradeLevel = User::join('students', 'users.id', '=', 'students.student_id')
            ->join('grade_levels', 'students.grade_level_id', '=', 'grade_levels.id')
            ->where('users.id', $student->id)
            ->select('grade_levels.name')
            ->first();

        // $progress = LessonProgress::where('student_id', $userId)->get();
        $progress = LessonProgress::join('lessons', 'lesson_progress.lesson_id', '=', 'lessons.id')
            ->where('student_id', $student->id)
            ->select(
                'lessons.title as stage_name', 
                'lesson_progress.status as status', 
                'lessons.id as lesson_id'
            )
            ->get();

        $numberStars = (int) LessonProgress::join('lessons', 'lesson_progress.lesson_id', '=', 'lessons.id')
            ->where('student_id', $student->id)->where('lessons.chapter_id', 1)->sum('stars_earned');

        $geometryStars = (int) LessonProgress::join('lessons', 'lesson_progress.lesson_id', '=', 'lessons.id')
            ->where('student_id', $student->id)->where('lessons.chapter_id', 2)->sum('stars_earned');
        



        return Inertia('Student/Index', 
            [
                'gradeLevel' => $gradeLevel, 
                'categoryParam' => $category, 
                'joinQuizParam' => $isJoinQuiz,
                'lesson_progress' => $progress,
                'total_star' => $total_star,
                'username' => $username,
                'profile_pic' => $student->profile_pic,
                'numberStars' => $numberStars,
                'geometryStars' => $geometryStars,
                'student_id' => $student->id
            ]);
    }


    public function updateStudentInfo(Request $request)
    {
        $studentId = Auth::id(); 
        $user = User::findOrFail($studentId);

        $validated = $request->validate([
            'username'    => 'nullable|string|unique:users,username,'. $user->id,
            'profile_pic' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'avatar_path' => 'nullable|string'
        ]);

        $updateData = [];

        // Username update only if provided
        if ($request->filled('username')) {
            $updateData['username'] = $validated['username'];
        }

        // Profile picture update only if a file is uploaded
        if ($request->hasFile('profile_pic')) {
            if ($user->profile_pic && Storage::disk('public')->exists($user->profile_pic)) {
                Storage::disk('public')->delete($user->profile_pic);
            }

            $file = $request->file('profile_pic');
            $fileName = $user->username . '_' . time() . '.' . $file->getClientOriginalExtension();
            $path = $file->storeAs('student_profile', $fileName, 'public');

            $updateData['profile_pic'] = $path;

        }else if($request->filled('avatar_path')){

            $updateData['profile_pic'] = $request->avatar_path;
        }

        // Update only if something changed
        if (!empty($updateData)) {
            $user->update($updateData);
        }

        return back()->with('success', 'Student info updated.');
    }



    public function getLessonProgress(Request $request){

        $studentId = Auth::id(); 
        $chapter = $request->chapter;

        $lessonProgress = Lesson::join('lesson_progress', 'lessons.id', '=', 'lesson_progress.lesson_id')
                    ->join('chapters', 'lessons.chapter.id', '=', 'chapters.id')
                    ->where('lesson_progress.student_id', $studentId)
                    ->where('chapters.title', $chapter)
                    ->select('lessons.title', 'lesson_progress.status')
                    ->get();

        return response()->json($lessonProgress);
    }


    public function getStudentInfo(Request $request){
        $studentId = Auth::id(); 

        $studentInfo = User::join('students', 'users.id', '=', 'students.student_id')
            ->join('grade_levels', 'students.grade_level_id', '=', 'grade_levels.id')
            ->join('sections', 'students.section_id', '=', 'sections.id')
            ->select(
                'users.id AS student_id',
                'users.username AS username',
                'users.profile_pic AS profile_pic',
                'students.lrn AS lrn',
                'students.firstName',
                'sections.name AS section',
                'grade_levels.name AS grade_level',
                
            )
            ->where('users.id', $studentId)
            ->first();
        
        if (str_starts_with($studentInfo->username, '1053')) {
            $studentInfo->username = $studentInfo->firstName;
        }

        $total_score = QuizRecord::where('student_id', $studentId)
            ->selectRaw('MAX(score) as max_score')
            ->groupBy('quiz_id', 'quiz_session_id')
            ->get()
            ->sum('max_score');


        $lessonProgress_totalStar = (int) LessonProgress::where('student_id', $studentId)->sum('stars_earned');
        $total_star = (int) $total_score +  $lessonProgress_totalStar;

        $stage_completed = LessonProgress::where('student_id', $studentId)
                ->where('status', 'completed')
                ->count();

        $studentInfo->total_star = $total_star;
        $studentInfo->stage_completed = $stage_completed;

         $lessonProgress = Lesson::join('lesson_progress', 'lessons.id', '=', 'lesson_progress.lesson_id')
                    ->where('lesson_progress.student_id', $studentId)
                    ->select(
                        'lessons.title AS stageName', 
                        'lesson_progress.status as stageStatus', 
                        'lesson_progress.completed_at AS dateCompleted',
                        'lesson_progress.updated_at AS updated_at'
                    )
                    ->get();



        return response()->json([
           'studentInfo' => $studentInfo,
           'stageProgress' => $lessonProgress
        ]);

    }


    function computeTotalStar($studentId)
    {
        // Total stars from lesson_progress
        $lessonStars = LessonProgress::where('student_id', $studentId)->sum('stars_earned');

        // Total quiz score (sum of max score per quiz per session)
        $quizScore = QuizRecord::where('student_id', $studentId)
            ->selectRaw('MAX(score) as max_score')
            ->groupBy('quiz_id', 'quiz_session_id')
            ->get()
            ->sum('max_score');

        return (int) $lessonStars + (int) $quizScore;
    }



    public function getLeaderBoardData(){
        $userId = Auth::id();

        // Get the student record
        $studentRecord = Student::where('student_id', $userId)->firstOrFail();
        $sectionId = $studentRecord->section_id;

        // $students = Student::where('section_id', $sectionId)->get();

        $students = Student::with('user')->where('section_id', $sectionId)->get();

        // Map + compute total star
        $ranked = $students->map(function ($student) {
            $student->full_name = $student->firstName . ' ' . $student->lastName;
            $student->total_star = $this->computeTotalStar($student->student_id);
            $student->username = $student->user->username ?? null;
            return $student;
        });

        // Sort descending by total_star
        $ranked = $ranked->sortByDesc('total_star')->values();

        // Add rank
        $ranked = $ranked->map(function ($student, $index) {
            $student->rank = $index + 1;
            return $student;
        });



        $current = $ranked->firstWhere('student_id', $userId);

        if (!$current) {
            return response()->json([
                'message' => 'Student not found in leaderboard.',
                'leaderboard' => []
            ], 404);
        }

        $currentRank = $current->rank;

        // choose 2 above + student + 2 below
        $start = max(0, $currentRank - 3);
        $leaderboard = $ranked->slice($start, 5)->values();


        return response()->json($leaderboard);

    }









}
