<?php

namespace App\Http\Controllers;

use App\Imports\StudentImport;
use App\Models\GradeLevel;
use App\Models\Lesson;
use App\Models\LessonProgress;
use App\Models\Quiz;
use App\Models\QuizRecord;
use App\Models\QuizSession;
use App\Models\Section;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;
use OwenIt\Auditing\Models\Audit;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class TeacherController extends Controller
{
    //

    public function index(Request $request){

        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;

        $teacher = Teacher::with(['section', 'gradeLevel'])
            ->where('teacher_id', $user->id)
            ->first();

        if (!$teacher) {
            // Handle case where user is logged in but has no teacher profile
            abort(403, 'Teacher profile not found or user is not a teacher.');
        }

        $scopedStudentIds = $teacher->scopedStudents()->pluck('student_id')->toArray();

        // Get all LessonProgress IDs for the teacher’s students
        $lessonProgressIds = LessonProgress::whereIn('student_id', $scopedStudentIds)
            ->pluck('id');

        // Get all QuizRecord IDs for the teacher’s students
        $quizRecordIds = QuizRecord::whereIn('student_id', $scopedStudentIds)
            ->pluck('id');


        $query = Audit::with([
            'user:id,username,role',
            'user.studentProfile:student_id,firstName,lastName',
            'user.teacherProfile:teacher_id,firstName,lastName',
        ])
        ->where(function ($q) use ($lessonProgressIds) {
            $q->where('auditable_type', LessonProgress::class)
            ->whereIn('auditable_id', $lessonProgressIds);
        })
        ->orWhere(function ($q) use ($quizRecordIds) {
            $q->where('auditable_type', QuizRecord::class)
            ->whereIn('auditable_id', $quizRecordIds);
        })
        ->latest();

        // $monitoredModels = [
        //     LessonProgress::class,
        //     QuizRecord::class,
        // ];

        // $query = Audit::with([
        //     'user:id,username,role', // The Actor (who did the audit)
        //     'user.studentProfile:student_id,firstName,lastName', 
        //     'user.teacherProfile:teacher_id,firstName,lastName',
        // ])
        // ->whereIn('auditable_type', $monitoredModels) // Only look at audits for LessonProgress or QuizRecord
        // ->whereIn('auditable_id', $scopedStudentIds) // Only look at audit records belonging to the scoped students
        // ->latest();
        
        if($request->filled('filterDate')){
            $query->whereDate('created_at', $request->input('filterDate'));
        }


        $audits = $query->limit(5)->get();


        $total_students = Student::where('section_id', $teacher->section_id)->where('grade_level_id', $teacher->grade_level_id)->count();
        $total_quiz = Quiz::where('created_by', $teacher->teacher_id)->count();
        $active_quiz = QuizSession::where('host_id', $teacher->teacher_id)->where('status', 'active')->count();



        return Inertia(
            'Teacher/Dashboard', 
            [
                'profile_pic' => $userProfile, 
                'username' => $username,
                'teacher' => $teacher,
                'total_students' => $total_students,
                'quiz_created' => $total_quiz,
                'active_quiz' => $active_quiz,
                'audits' => $audits
            ]
        );
    }

    public function myStudentIndex(){

        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;
        $teacher_id = $user->id;


        $teacher = Teacher::join('sections', 'teachers.section_id', '=', 'sections.id')
            ->join('grade_levels', 'teachers.grade_level_id', '=', 'grade_levels.id')
            ->select(
                'grade_levels.id AS grade_level_id',
                'sections.id AS section_id',
                'grade_levels.name AS grade_level',
                'sections.name AS section'
            )
            ->where('teacher_id', $teacher_id)
            ->first();

        $grade_level_id = $teacher->grade_level_id;
        $section_id = $teacher->section_id;
        

        $students = Student::join('users', 'students.student_id', '=', 'users.id')
            ->where('grade_level_id', $grade_level_id)
            ->where('section_id', $section_id)
            ->orderBy('students.created_at', 'desc')->get();

        return Inertia(
            'Teacher/MyStudent', 
            [
                'profile_pic' => $userProfile, 
                'username' => $username, 
                'students' => $students,
                'section' => $teacher->section,
                'grade_level'=>$teacher->grade_level
            ]
        );
    }

    public function quizzesIndex(Request $request){

        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;
        
        $quiz_library = $request->input('library', 'my_library');
        $category = $request->input('category', 'all');

        $isQuizSession = $request->boolean('is_quizSession', false);

     

        $quizzes = null;

        if($quiz_library === 'public_library'){

            $query = Quiz::withCount('quiz_questions')
                    ->where('status', 'published')
                    ->where('visibility', 'public')
                    ->where('created_by', '!=', $user->id);

            if($category != 'all'){
                $query->where('grade_level_id', $category);
            }

            $quizzes = $query->orderBy('created_at', 'desc')->get();

        }else if($quiz_library === 'my_library'){

            $query = Quiz::withCount('quiz_questions')
                ->where('created_by', $user->id);

            if($category != 'all'){
                $query->where('status', $category);
            }

            $quizzes = $query->orderByRaw("FIELD(status, 'draft', 'published', 'archived')")
                ->orderBy('updated_at', 'desc')
                ->get();
        }
        
        return Inertia(
            'Teacher/Quizzes', 
            [
                'profile_pic' => $userProfile, 
                'username' => $username,
                'quizzes' => $quizzes,
                'isQuizSession' => $isQuizSession
            ]
        );
    }

    public function reportsIndex(){

        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;

        $teacher = Teacher::join('sections', 'teachers.section_id', '=', 'sections.id')
            ->join('grade_levels', 'teachers.grade_level_id', '=', 'grade_levels.id')
            ->select(
                'grade_levels.id AS grade_level_id',
                'sections.id AS section_id',
                'grade_levels.name AS grade_level',
                'sections.name AS section'
            )
            ->where('teacher_id', $user->id)
            ->first();
        
        

        

        $grade_level_id = $teacher->grade_level_id;
        $section_id = $teacher->section_id;
        $grade_level_name = $teacher->grade_level;

        $numberOperationTotal_lesson = 0;
        $geometryMeasurementTotal_lesson = 0;

        if($grade_level_name === 'Grade 1'){
            $numberOperationTotal_lesson = 3;
            $geometryMeasurementTotal_lesson = 3;
        }else{
            $numberOperationTotal_lesson = 2;
        }


        $lesson_progress = Student::leftJoin('lesson_progress', function ($j) {
            $j->on('students.student_id', '=', 'lesson_progress.student_id')
                ->where('lesson_progress.status', 'completed'); 
            })
            ->leftJoin('lessons', function ($j) {
                $j->on('lesson_progress.lesson_id', '=', 'lessons.id');
            })
            ->where('students.grade_level_id', $grade_level_id)
            ->where('students.section_id', $section_id)
            ->groupBy('students.student_id', 'students.firstName', 'students.lastName')
            ->orderBy('students.lastName')
            ->select([
                'students.student_id',
                DB::raw("CONCAT(students.lastName, ', ', students.firstName) AS student_name"),
                DB::raw('COUNT(DISTINCT lessons.id) AS completed_lesson'),
                DB::raw('COALESCE(SUM(lesson_progress.stars_earned), 0) AS total_stars'),
                DB::raw("
                    COALESCE(
                    ROUND(
                        100 * COUNT(DISTINCT CASE WHEN lessons.chapter_id = 1 THEN lessons.id END)
                        / NULLIF($numberOperationTotal_lesson, 0), 1
                    ),
                    0.0) AS numberOperation_progressPercent
                "),

            
                DB::raw("
                    COALESCE(
                    ROUND(
                        100 * COUNT(DISTINCT CASE WHEN lessons.chapter_id = 2 THEN lessons.id END)
                        / NULLIF($geometryMeasurementTotal_lesson, 0), 1
                    ),
                    0.0) AS geometryMeasurement_progressPercent
                "),
            ])
            ->get();

            foreach ($lesson_progress as $student) {
                $quiz_total = QuizRecord::where('student_id', $student->student_id)
                    ->selectRaw('MAX(score) as max_score')
                    ->groupBy('quiz_id', 'quiz_session_id')
                    ->pluck('max_score')
                    ->sum();

                $student->quiz_earned_star = (int) $quiz_total;
                $student->total_stars = (int) $student->total_stars + (int) $quiz_total;
            }

            


        return Inertia(
            'Teacher/Reports', 
            [
                'profile_pic' => $userProfile, 
                'username' => $username,
                'lesson_progress'=>$lesson_progress,
                'section' => $teacher->section,
                'grade_level'=>$teacher->grade_level
            ]
        );
    }


    public function searchStudentProgress(Request $request){

        $search = $request->query('q');

        $user = Auth::user();

        $teacher = Teacher::join('sections', 'teachers.section_id', '=', 'sections.id')
            ->join('grade_levels', 'teachers.grade_level_id', '=', 'grade_levels.id')
            ->select(
                'grade_levels.id AS grade_level_id',
                'sections.id AS section_id',
                'grade_levels.name AS grade_level',
                'sections.name AS section'
            )
            ->where('teacher_id', $user->id)
            ->first();

        $grade_level_id = $teacher->grade_level_id;
        $grade_level_name = $teacher->grade_level;

        $numberOperationTotal_lesson = 0;
        $geometryMeasurementTotal_lesson = 0;

        if($grade_level_name === 'Grade 1'){
            $numberOperationTotal_lesson = 3;
            $geometryMeasurementTotal_lesson = 3;
        }

        $lesson_progress = Student::leftJoin('lesson_progress', function ($j) {
            $j->on('students.student_id', '=', 'lesson_progress.student_id')
                ->where('lesson_progress.status', 'completed'); 
            })
            ->leftJoin('lessons', function ($j) {
                $j->on('lesson_progress.lesson_id', '=', 'lessons.id');
            })
            ->where('students.grade_level_id', $grade_level_id)
            ->when($search, function ($q) use ($search) {
                $like = '%'.trim($search).'%';
                $q->where(function ($w) use ($like, $search) {
                    $w->where('students.lrn', 'LIKE', $like)
                    ->orWhere('students.student_id', $search)
                    ->orWhere('students.firstName', 'LIKE', $like)
                    ->orWhere('students.lastName',  'LIKE', $like)
                    ->orWhere(DB::raw("CONCAT(students.lastName, ', ', students.firstName)"), 'LIKE', $like)
                    ->orWhere(DB::raw("CONCAT(students.firstName, ' ', students.lastName)"), 'LIKE', $like);
                });
            })
            ->groupBy('students.student_id', 'students.firstName', 'students.lastName')
            ->orderBy('students.lastName')
            ->select([
                'students.student_id',
                DB::raw("CONCAT(students.lastName, ', ', students.firstName) AS student_name"),
                DB::raw('COUNT(DISTINCT lessons.id) AS completed_lesson'),
                DB::raw('COALESCE(SUM(lesson_progress.stars_earned), 0) AS total_stars'),
                DB::raw("
                    COALESCE(
                    ROUND(
                        100 * COUNT(DISTINCT CASE WHEN lessons.chapter_id = 1 THEN lessons.id END)
                        / NULLIF($numberOperationTotal_lesson, 0), 1
                    ),
                    0.0) AS numberOperation_progressPercent
                "),

            
                DB::raw("
                    COALESCE(
                    ROUND(
                        100 * COUNT(DISTINCT CASE WHEN lessons.chapter_id = 2 THEN lessons.id END)
                        / NULLIF($geometryMeasurementTotal_lesson, 0), 1
                    ),
                    0.0) AS geometryMeasurement_progressPercent
                "),
            ])
            ->get();

        return response()->json($lesson_progress);
    }


    public function getStudentProgress(Request $request){

        $student_id = $request->student_id;


        $student = Student::join('users', 'students.student_id', '=', 'users.id')
            ->join('grade_levels', 'students.grade_level_id', '=', 'grade_levels.id')
            ->join('sections', 'students.section_id', '=', 'sections.id')
            ->leftJoin('lesson_progress', 'students.student_id', '=', 'lesson_progress.student_id') // Changed to leftJoin
            ->select(
                'users.profile_pic',
                'students.lrn',
                'sections.name AS section',
                'grade_levels.name AS grade_level',
                DB::raw('COALESCE(SUM(lesson_progress.stars_earned), 0) AS total_stars'),
                DB::raw('COALESCE(COUNT(lesson_progress.id), 0) AS lesson_completed'), 
                DB::raw("CONCAT(students.lastName, ', ', students.firstName) AS student_name")
            )
            ->where('students.student_id', $student_id)
            ->groupBy(
                'users.profile_pic',
                'students.lrn',
                'students.lastName',
                'students.firstName',
                'sections.name',
                'grade_levels.name'
            )
            ->first();
    


        $geometryProgress = LessonProgress::join('lessons', 'lesson_progress.lesson_id', '=', 'lessons.id')
            ->where('lessons.chapter_id', 2)
            ->where('lesson_progress.status', "completed")
            ->where('lesson_progress.student_id',$student_id)
            ->select(
                'lesson_progress.status',
                'lesson_progress.completed_at AS date_completed',
                'lessons.title AS stage_name',
                'lesson_progress.stars_earned'
            )
            ->get();
        
        $numberProgress = LessonProgress::join('lessons', 'lesson_progress.lesson_id', '=', 'lessons.id')
            ->where('lessons.chapter_id', 1)
            ->where('lesson_progress.status', "completed")
            ->where('lesson_progress.student_id',$student_id)
            ->select(
                'lesson_progress.status',
                'lesson_progress.completed_at AS date_completed',
                'lessons.title AS stage_name',
                'lesson_progress.stars_earned'
            )
            ->get();

        return response()->json([
            'geometryProgress' => $geometryProgress,
            'numberProgress' => $numberProgress,
            'studentInfo' => $student
        ]);
    }



    public function storeStudent(Request $request){

        $teacher_id = Auth::id();

        $teacher = Teacher::select('grade_level_id', 'section_id')
            ->where('teacher_id', $teacher_id)
            ->first();


        $grade_level_id = $teacher->grade_level_id;
        $section_id = $teacher->section_id;


        try{

            $messages = [
                'lrn.regex' => 'The LRN must start with 105373.',
                'lrn.size' => 'The LRN must be exactly 12 characters long.'
            ];

            $validatedStudentData = $request->validate([
                'profile_pic' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
                'lrn' => [
                    'required', 'string', 
                    Rule::unique('students', 'lrn'),
                    'regex:/^105373/',
                    'size:12'
                ],
                'firstName' => 'string|required',
                'middleName' => 'string|nullable',
                'lastName' => 'string|required'
            ], $messages);


            DB::beginTransaction();

            $baseUsername = strtolower($validatedStudentData['firstName']);
            $username = $baseUsername;
            $counter = 1;

            while (User::where('username', $username)->exists()) {
                $username = $baseUsername . $counter; // username + counter if the username exist
                $counter++;
            }
    
            $userData = [
                'username' => $username,
                'password' => Hash::make($validatedStudentData['lrn']),
                'role' => 'Student'
            ];

            if($request->hasFile('profile_pic')){
                $file = $request->file('profile_pic');

                $fileName = $validatedStudentData['lrn'] . '_' . $request->file('profile_pic')->getClientOriginalName();

                $path = $file->storeAs('student_profile', $fileName, 'public');

                $userData['profile_pic'] = $path;
            }

            $user = User::create($userData);


            $student_lrn = $validatedStudentData['lrn'];
            $qrCodePath = "qrcodes/studentQr/{$student_lrn}.png";


            Storage::disk('public')->put($qrCodePath, QrCode::format('png')
                ->size(100)
                ->errorCorrection('H')
                ->generate($student_lrn));

            $studentData = [
                'student_id' => $user->id,
                'lrn' => $validatedStudentData['lrn'],
                'firstName' => $validatedStudentData['firstName'],
                'middleName' => $validatedStudentData['middleName'],
                'lastName' => $validatedStudentData['lastName'],
                'grade_level_id' => $grade_level_id,
                'section_id' => $section_id,
                'qr_code' => $qrCodePath
            ];

            $student = Student::create($studentData);

            DB::commit();

            return redirect()->back()->with(['success' => "Student Added successfully!"]);

        }catch (ValidationException $e) {
            DB::rollBack();
            return redirect()->back()->withErrors($e->errors())->withInput();
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with('error', 'Failed to add Student!');
        }
    }


    public function editStudent(Request $request, $id){
        

        $student = Student::join('users', 'students.student_id', '=', 'users.id')
                ->select('students.*', 'users.profile_pic AS profile_pic', 'users.username AS username')
                ->where('students.student_id', $id)
                ->first();

        if(!$student){
            return response()->json(['error' => 'Student not found'], 404);
        }

        return response()->json($student);
    }


    public function updateStudent(Request $request, $id){

        $teacher_id = Auth::id();

        $teacher = Teacher::select('grade_level_id', 'section_id')
            ->where('teacher_id', $teacher_id)
            ->first();


        $grade_level_id = $teacher->grade_level_id;
        $section_id = $teacher->section_id;

        $student = Student::find($id);

        $oldLrn = $student->lrn;

        if (!$student) {
            return redirect()->back()->with(['error' => 'Student not found!']);
        }

        $user = User::find($student->student_id);

        if(!$user){
            return redirect()->back()->with(['error' => 'Student not found!']);
        }


        try{
            $messages = [
                'lrn.regex' => 'The LRN must start with 105373.',
                'lrn.size' => 'The LRN must be exactly 12 characters long.',
            ];

            $validatedStudentData = $request->validate([
                'profile_pic' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
                'lrn' => [
                    'required', 'string', 
                    Rule::unique('students', 'lrn')->ignore($student->student_id, 'student_id'),
                    'regex:/^105373/',
                    'size:12',
                ],
                'firstName' => 'string|required',
                'middleName' => 'string|nullable',
                'lastName' => 'string|required',
            ],$messages);

            DB::beginTransaction();

            
            $updateUserData = [];

            if($request->hasFile('profile_pic')){
                if ($user->profile_pic && Storage::disk('public')->exists($user->profile_pic)) {
                    Storage::disk('public')->delete($user->profile_pic);
                }

                $file = $request->file('profile_pic');

                $fileName = $validatedStudentData['lrn'] . '_' . $file->getClientOriginalName();

                $path = $file->storeAs('student_profile', $fileName, 'public');

                $updateUserData['profile_pic'] = $path;
            }

            

            $studentData = [
                'firstName' => $validatedStudentData['firstName'],
                'middleName' => $validatedStudentData['middleName'],
                'lastName' => $validatedStudentData['lastName'],
                'grade_level_id' => $grade_level_id,
                'section_id' => $section_id,
            ];

            $newLrn = $validatedStudentData['lrn'];

            if($newLrn !== $oldLrn){
                $oldQrPath = "qrcodes/studentQr/{$oldLrn}.png";
                
                if (Storage::disk('public')->exists($oldQrPath)) {
                    Storage::disk('public')->delete($oldQrPath);
                }

                $newQrPath = "qrcodes/studentQr/{$newLrn}.png";
                Storage::disk('public')->put($newQrPath, QrCode::format('png')
                ->size(100)
                ->errorCorrection('H')
                ->generate($newLrn));

                // $updateUserData['username'] = $newLrn;
                // $updateUserData['password'] = Hash::make($newLrn);

                $studentData['lrn'] = $newLrn;
                $studentData['qr_code']= $newQrPath; 
            }

            $user->update($updateUserData);
            $student->update($studentData);

            DB::commit();

            return redirect()->back()->with(['success' => "Student Updated successfully!"]);

        }catch(ValidationException $e){
            DB::rollBack();
            return redirect()->back()->withErrors($e->errors())->withInput();
        }
    }


    public function destroyStudent(Request $request, $id){

        $student = Student::find($id);
        $user = User::find($student->student_id);
        $profilePath = null;
        $qrCodePath = null;

        if(!$student || !$user){
            return redirect()->back()->with(['error'=>"Student not found"]);
        }


        $hasQuizRecord = QuizRecord::where('student_id', $student->student_id)->exists();
        $hasLessonProgress = LessonProgress::where('student_id',$student->student_id)->exists();


        if($hasQuizRecord || $hasLessonProgress){
            return redirect()->back()->with('error', 'Cannot delete this student because activity records exist.');
        }


        if ($user->profile_pic) {
            $profilePath = storage_path("app/public/{$user->profile_pic}");
        }

        if($student->qr_code){
            $qrCodePath = storage_path("app/public/{$student->qr_code}");
        }

        DB::beginTransaction();

        try{

            $student->delete();
            $user->delete();


            DB::afterCommit(function () use ($profilePath, $qrCodePath){
                if ($profilePath && file_exists($profilePath)) {
                    unlink($profilePath);
                } else {
                    Log::warning("Student Profile not found for deletion: {$profilePath}");
                }

                if ($qrCodePath && file_exists($qrCodePath)) {
                    unlink($qrCodePath);
                } else {
                    Log::warning("Student Qr Code not found for deletion: {$qrCodePath}");
                }
            });
            
            DB::commit();

            return redirect()->route('teacher.myStudentIndex')->with('success', 'Student deleted successfully!');

        }catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with(['error' => 'Cannot Delete this student due to important data.']);
        }
    }

    //import student excel file method
    public function importStudent(Request $request){

        // dd($request->all());

        $teacher_id = Auth::id();

        $teacher = Teacher::select('grade_level_id', 'section_id')
            ->where('teacher_id', $teacher_id)
            ->first();


        $grade_level_id = $teacher->grade_level_id;
        $section_id = $teacher->section_id;


        $request->validate([
            'studentFile' => ['required', 'file', 'mimes:xlsx,xls,csv']
        ]);

         try {
            Excel::import(new StudentImport($grade_level_id,$section_id), $request->file('studentFile'));
            return back()->with('success', 'Student imported successfully!');
        } catch (ValidationException $e) {
            return back()->with('error', 'Excel file validation failed. Please check your file format.');
        }

        return redirect()->back()->with(['success' => "Student imported successfully!"]);
    }

}
