<?php

namespace App\Http\Controllers;

use App\Imports\StudentImport;
use App\Models\GradeLevel;
use App\Models\Section;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Facades\Auth;
use OwenIt\Auditing\Models\Audit;

use function Pest\Laravel\json;

class AdminController extends Controller
{
    // handle display for each TAB //
    public function index(Request $request){
        $grade_levels = GradeLevel::all();

        $total_students = Student::count(); 
        $total_teachers = Teacher::count();
        $total_sections = Section::count();

        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;


        $query = Audit::with([
            'user:id,username,role', // Load base user details
            'user.studentProfile:student_id,firstName,lastName', // Load student name if user is a student
            'user.teacherProfile:teacher_id,firstName,lastName',
        ])
        ->latest();
        
        if($request->filled('filterDate')){
            $query->whereDate('created_at', $request->input('filterDate'));
        }

        $audits = $query->take(5)->get();



        return Inertia(
            'Admin/Dashboard', 
            [
                'grade_levels' => $grade_levels, 
                'username' => $username, 
                'userProfile' => $userProfile,
                'total_students' => $total_students,
                'total_teachers' => $total_teachers,
                'total_sections' => $total_sections,
                'audits' => $audits
            ]
        );
    }

    public function teacherIndex(Request $request){

        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;

        $grade_level = $request->get('grade_level');
        $section = $request->get('section');

        $query = Teacher::join('grade_levels', 'teachers.grade_level_id', '=', 'grade_levels.id')
                ->join('sections', 'teachers.section_id', '=', 'sections.id')
                ->join('users', 'teachers.teacher_id', '=', 'users.id')
                ->select(
                    'teachers.*', 
                    'grade_levels.name AS grade_level', 
                    'sections.name AS section',
                    'users.username'
                );

        if ($grade_level) {
            $query->where('grade_levels.id', $grade_level);
        }

        if ($section) {
            $query->where('sections.id', $section);
        }

        $teachers = $query->orderBy('teachers.created_at', 'desc')->get();

        $grade_levels = GradeLevel::all();

        return Inertia('Admin/Teacher', ['grade_levels' => $grade_levels, 'teachers'=>$teachers, 'username' => $username, 'userProfile' => $userProfile]);
    }

    public function studentIndex(Request $request){

        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;

        $grade_level = $request->get('grade_level');
        $section = $request->get('section');

        $query = Student::join('grade_levels', 'students.grade_level_id', '=', 'grade_levels.id')
                ->join('sections', 'students.section_id', '=', 'sections.id')
                ->join('users', 'students.student_id', '=', 'users.id')
                ->select(
                    'students.*', 
                    'grade_levels.name AS grade_level', 
                    'sections.name AS section',
                    'users.username'
                );;


        if ($grade_level) {
            $query->where('grade_levels.id', $grade_level);
        }

        if ($section) {
            $query->where('sections.id', $section);
        }

        $students = $query->orderBy('students.created_at', 'desc')->get();


        $grade_levels = GradeLevel::all();

        return Inertia('Admin/Student', ['grade_levels' => $grade_levels, 'students' => $students, 'username' => $username, 'userProfile' => $userProfile]);
    }

    public function gradeLevelAndSecManagementIndex(Request $request){

        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;

        $grade_levels = GradeLevel::all();

        $grade_level = $request->get('grade_level');
        $section = $request->get('section');

        $query = Section::join('grade_levels', 'grade_levels.id', '=', 'sections.grade_level_id')
                ->leftJoin('teachers', 'teachers.teacher_id', '=', 'sections.adviser_id')
                ->select(
                    'grade_levels.name as gradeLevelName',
                    'sections.name as sectionName',
                    'sections.id as section_id',
                    'grade_levels.id as grade_level_id',
                    DB::raw("CONCAT(teachers.firstName, ' ', teachers.lastName) as adviser_name")
                );


        if ($grade_level) {
            $query->where('sections.grade_level_id', $grade_level);
        }

        if ($section) {
            $query->where('sections.id', $section);
        }

        $grade_levelSec = $query->orderBy('sections.created_at', 'desc')->get();
    


        return Inertia(
            'Admin/GlevelAndSecManagement', 
            [
                'grade_levelSec' => $grade_levelSec, 
                'grade_level' => $grade_levels,
                'username' => $username, 
                'profilePic' => $userProfile
            ]
        );
    }

    public function editGradeLevelAndSection(Request $request)
    {
        $request->validate([
            'section_id' => ['required','integer','exists:sections,id'],
        ]);

        $data = Section::join('grade_levels', 'grade_levels.id', '=', 'sections.grade_level_id')
            ->where('sections.id', $request->input('section_id'))
            ->select(
                'sections.id as section_id',
                'sections.name as sectionName',
                'grade_levels.id as grade_level_id',
                'grade_levels.name as gradeLevelName'
            )
            ->first();  // <-- execute

        if (!$data) {
            return response()->json(['error' => 'Section not found'], 404);
        }

        return response()->json($data);
    }


    public function updateSection(Request $request){

        $validated = $request->validate([
            'section_id'     => 'required|integer|exists:sections,id',
            'grade_level_id' => 'required|integer|exists:grade_levels,id',
            'name'           => 'required|string|max:100|unique:sections,name,' .
                                $request->section_id . ',id,grade_level_id,' .
                                $request->grade_level_id,
        ]);

        $section = Section::findOrFail($validated['section_id']);

        $section->update([
            'name'           => trim($validated['name']),
            'grade_level_id' => $validated['grade_level_id'],
        ]);

        return back()->with('success', 'Section updated successfully.');
    }





    // Methods of STORING data //
    public function storeTeacher(Request $request){

        // dd($request->all());
        try{

            $validatedTeacherData = $request->validate([
                'username' => 'required',
                'password' => ['required', 'string', 'min:8', 'confirmed', 'regex:/[0-9]/'],
                'profile_pic' => 'nullable|image|mimes:jpg,jpeg,png|max:2048', 
                'firstName' => 'string|required',
                'middleName' => 'string|nullable',
                'lastName' => 'string|required',
                'grade_level_id' => 'required|exists:grade_levels,id',
                'section_id' => 'required|exists:sections,id'
            ]);

            $section = Section::find($validatedTeacherData['section_id']);

            if ($section->adviser_id !== null) {
                return redirect()->back()->with('error', 'This section already has an adviser. Please remove the current adviser first.');
            }

            DB::beginTransaction();


            $userData = [
                'username' => $validatedTeacherData['username'],
                'password' => Hash::make($validatedTeacherData['password']),
                'role' => 'Teacher'
            ];

            if($request->hasFile('profile_pic')){
                $file = $request->file('profile_pic');

                $fileName = $validatedTeacherData['firstName'] . '-' . $validatedTeacherData['lastName'] . '_' . $request->file('profile_pic')->getClientOriginalName();

                $path = $file->storeAs('teacher_profile', $fileName, 'public');
                $userData['profile_pic'] = $path;
            }


            $user = User::create($userData);

            $teacherData = [
                'firstName' => $validatedTeacherData['firstName'],
                'middleName' => $validatedTeacherData['middleName'] ?? null,
                'lastName' => $validatedTeacherData['lastName'],
                'grade_level_id' => $validatedTeacherData['grade_level_id'],
                'section_id' => $validatedTeacherData['section_id'],
                'teacher_id' => $user->id
            ];
                    
            Teacher::create($teacherData);

            
            $section->update(['adviser_id'=> $user->id]);

            DB::commit();

            return redirect()->back()->with('success', 'Teacher account created!');
            
        } catch (ValidationException $e) {
            DB::rollBack();
            return redirect()->back()->withErrors($e->errors())->withInput();
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with('error', 'Teacher Failed To create');
        }
    }



    public function storeStudent(Request $request){

        // dd($request->all());

        try{

            $messages = [
                'lrn.regex' => 'The LRN must start with 105373.',
                'lrn.size' => 'The LRN must be exactly 12 characters long.',
            ];

            $validatedStudentData = $request->validate([
                'profile_pic' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
                'lrn' => [
                    'required', 'string', 
                    Rule::unique('students', 'lrn'),
                    'regex:/^105373/',
                    'size:12',
                ],
                'firstName' => 'string|required',
                'middleName' => 'string|nullable',
                'lastName' => 'string|required',
                'grade_level_id' => 'required|exists:grade_levels,id',
                'section_id' => 'required|exists:sections,id',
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

            // dd($qrCodePath);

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
                'grade_level_id' => $validatedStudentData['grade_level_id'],
                'section_id' => $validatedStudentData['section_id'],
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
            return redirect()->back()->with('error', $e->getMessage());
            // return redirect()->back()->with('error', 'Failed to add Student!');
        }
    }


    

    public function storeSection(Request $request)
    {
        try {
            $sectionValidated = $request->validate([
                'name' => 'required|string|max:255',
                'grade_level_id' => 'required|exists:grade_levels,id',
            ]);

            Section::create($sectionValidated);

            return redirect()->back()->with('success', 'Section added successfully!');

        } catch (ValidationException $e) {
          return redirect()->back()->withErrors($e->validator)->withInput();

        }
    }

    public function getSection(Request $request, $id){

        // dd($id);

        $sections = Section::where('grade_level_id', $id)->get();

        return response()->json($sections);
    }





    // methods for displaying data to EDIT //
    public function editTeacher(Request $request, $id){
        // $teacher = Teacher::find($id);

        $teacher = Teacher::join('users', 'teachers.teacher_id', '=', 'users.id')
                ->join('grade_levels', 'teachers.grade_level_id', '=', 'grade_levels.id')
                ->join('sections', 'teachers.section_id', '=', 'sections.id')
                ->select('teachers.*', 'users.profile_pic AS profilePic', 'users.username AS username', 'users.password AS password',  'grade_levels.name AS grade_level', 'sections.name AS section')
                ->where('teachers.teacher_id', $id)
                ->first();

        

        if(!$teacher){
            return response()->json(['error' => 'Teacher not found'], 404);
        }

        return response()->json($teacher);
    }


    public function editStudent(Request $request, $id){
        // $teacher = Teacher::find($id);

        $student = Student::join('users', 'students.student_id', '=', 'users.id')
                ->join('grade_levels', 'students.grade_level_id', '=', 'grade_levels.id')
                ->join('sections', 'students.section_id', '=', 'sections.id')
                ->select('students.*', 'users.profile_pic AS profilePic', 'users.username AS username', 'users.password AS password',  'grade_levels.name AS grade_level', 'sections.name AS section')
                ->where('students.student_id', $id)
                ->first();

        

        if(!$student){
            return response()->json(['error' => 'Student not found'], 404);
        }

        return response()->json($student);
    }




    // methods for DELETING data //
    public function destroyTeacher(Request $request, $id){
        $teacher = Teacher::find($id);
        $user = User::find($teacher->teacher_id);
        $profilePath = null;


        if (!$teacher || !$user) {
            return redirect()->back()->with(['error' => 'No teacher found!']);
        }


        DB::beginTransaction();

        try {

            // delete profile pic file if exists
            if ($user->profile_pic) {
                $profilePath = storage_path("app/public/{$user->profile_pic}");
                if (file_exists($profilePath)) {
                    unlink($profilePath);
                } else {
                    Log::warning("Teacher Profile not found for deletion: {$profilePath}");
                }
            }

            $teacher->delete();
            $user->delete();

            DB::commit();

            return redirect()->back()->with(['success' => 'Successfully deleted the Teacher!']);

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with(['error' => 'Failed to delete teacher.']);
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

            return redirect()->route('admin.studentIndex')->with('success', 'Student deleted successfully!');

        }catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with(['error' => 'Cannot Delete this student with important data.']);
        }
    }

    public function destroySection(Request $request, $id)
    {
      
        $section = Section::findOrFail($id);

        // Check if section has students
        $hasStudents = Student::where('section_id', $section->id)->exists();

        if ($hasStudents){
            return back()->with('error', 'This section cannot be deleted because students are assigned to it.');
        }

        // If no students → allow delete
        $section->delete();

        return back()->with('success', 'Section deleted successfully.');
    }






    //methods for UPDATING data //
    public function updateTeacher(Request $request, $id)
    {

        // dd($request->all());

        $teacher = Teacher::find($id);

        if (! $teacher) {
            return redirect()->back()->with(['error' => 'Teacher not found!']);
        }

        $user = User::find($teacher->teacher_id);

        try {
            $validatedData = $request->validate([
                'profile_pic' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
                'firstName' => 'string|required',
                'middleName' => 'string|nullable',
                'lastName' => 'string|required',
                'grade_level_id' => 'required|exists:grade_levels,id',
                'section_id' => 'required|exists:sections,id'
            ]);

            $section = Section::find($validatedData['section_id']);

            if ($section->adviser_id !== null && $section->adviser_id != $user->id) {
                return redirect()->back()->with('error', 'Cannot assign this teacher to the selected section because it already has an adviser.');
            }

            DB::beginTransaction();
            
            $userData = [
                'profile' => $validatedData['profile_pic']
            ];


            if ($request->hasFile('profile_pic')) {
                $fileName = $validatedData['firstName'] . '-' . $validatedData['lastName'] . '_' . $request->file('profile_pic')->getClientOriginalName();
                $path = $request->file('profile_pic')->storeAs('teacher_profile', $fileName, 'public');
                $userData['profile_pic'] = $path;
            }

            $user->update($userData);

            $teacherData = [
                'firstName' => $validatedData['firstName'],
                'middleName' => $validatedData['middleName'] ?? null,
                'lastName' => $validatedData['lastName'],
                'grade_level_id' => $validatedData['grade_level_id'],
                'section_id' => $validatedData['section_id']
            ];

            $teacher->update($teacherData);


            $section->update(['adviser_id'=> $user->id]);

            DB::commit();

            return redirect()->back()->with(['success' => 'Teacher account updated!']);

        } catch (ValidationException $e) {
            DB::rollBack();
            return redirect()->back()->withErrors($e->errors())->withInput();
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with(['error' => 'Failed to update teacher.']);
        }
    }

    public function updateCredentials(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'username'              => 'nullable|string|max:255|unique:users,username,' . $user->id,
            'current_password'      => 'required|string',
            'new_password'          => 'nullable|string|min:8|confirmed',
        ]);

        // Verify current password if match sa user password store in database
        if (!Hash::check($validated['current_password'], $user->password)) {
            throw ValidationException::withMessages([
                'current_password' => 'The current password is incorrect.',
            ]);
        }

        // Update username
        if (!empty($validated['username'])) {
            $user->username = trim($validated['username']);
        }

        
        // $user->username = $validated['username'];

        // Update password if provided
        if (!empty($validated['new_password'])) {
            $user->password = Hash::make($validated['new_password']);
        }

        $user->save();

       return redirect()->back()->with(['success' => 'User Credentials updated!']);
    }


    public function updateStudent(Request $request, $id){

        // dd("Student update");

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
                'grade_level_id' => 'required|exists:grade_levels,id',
                'section_id' => 'required|exists:sections,id'
            ], $messages);

            DB::beginTransaction();

            
            $updateUserData = [];

            if($request->hasFile('profile_pic')){
                if ($user->profile_pic && Storage::disk('public')->exists($user->profile_pic)) {
                    Storage::disk('public')->delete($user->profile_pic);
                }
                 
                $file = $request->file('profile_pic');

                $fileName = $validatedStudentData['lrn'] . '_' . $file->getClientOriginalName();

                $path = $file->storeAs('student_profile', $fileName, 'public');
                Storage::disk('public')->setVisibility($path, 'public');

                $updateUserData['profile_pic'] = $path;
            }

            

            $studentData = [
                'firstName' => $validatedStudentData['firstName'],
                'middleName' => $validatedStudentData['middleName'],
                'lastName' => $validatedStudentData['lastName'],
                'grade_level_id' => $validatedStudentData['grade_level_id'],
                'section_id' => $validatedStudentData['section_id'],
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



    //methods for filtering DATA in the table //
    public function searchTeacher(Request $request){
        $search = $request->query('q');

        $teachers = Teacher::join('grade_levels', 'teachers.grade_level_id', '=', 'grade_levels.id')
                ->join('sections', 'teachers.section_id', '=', 'sections.id')
                ->select('teachers.*', 'grade_levels.name AS grade_level', 'sections.name AS section')
                ->where('teachers.firstName', 'like', '%' . $search . '%')
                ->orWhere('teachers.lastName', 'like', '%' . $search . '%')
                ->get();


        return response()->json($teachers);
    }


    public function searchStudent(Request $request){
        $search = $request->query('q');

        $students = Student::join('grade_levels', 'students.grade_level_id', '=', 'grade_levels.id')
                ->join('sections', 'students.section_id', '=', 'sections.id')
                ->select('students.*', 'grade_levels.name AS grade_level', 'sections.name AS section')
                ->where('students.firstName', 'like', '%' . $search . '%')
                ->orWhere('students.lastName', 'like', '%' . $search . '%')
                ->get();


        return response()->json($students);
    }



    //import student excel file method
    public function importStudent(Request $request){

        // dd($request->all());

        $request->validate([
            'studentFile' => ['required', 'file', 'mimes:xlsx,xls,csv']
        ]);

         try {
            Excel::import(new StudentImport, $request->file('studentFile'));
            return back()->with('success', 'Student imported successfully!');
        } catch (ValidationException $e) {
            return back()->with('error', 'Excel file validation failed. Please check your file format.');
        }

        return redirect()->back()->with(['success' => "Student imported successfully!"]);
    }




}
