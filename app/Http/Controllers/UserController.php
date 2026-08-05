<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Models\User;
use Dotenv\Exception\ValidationException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    //

    public function loginQr(Request $request)
    {   

        $validated = $request->validate([
            'qrData' => 'required|string'
        ]);

        $scannedData = trim($validated['qrData']);
        
        $student = Student::where('lrn', $scannedData)->first();

        if(!$student){
            return back()->with('error', 'Invalid QR code.');
        }

        Auth::login($student);

        $request->session()->regenerate();

        return $this->roleBasedAccess(Auth::user());
    }



    public function login(Request $request){

        // dd($request->all());

        try{
            $user = $request->validate([
                'username' => ['required', 'string'],
                'password' => ['required', 'string'],
            ]);

           
            if(!Auth::attempt($user)){
                // dd("Error username or password");
                return redirect()->back()->with('error', 'Incorrect username or password');
            }

            $request->session()->regenerate();

            return $this->roleBasedAccess(Auth::user());

        }catch(ValidationException $e){
            // dd($e);
            return redirect()->back()->with('error', 'Error login: ' . $e);
        }
    }

    public function roleBasedAccess($user){

        // dd($user->role);

        switch($user->role){
            case 'Admin':
                return redirect()->route('admin.dashboard');
            case 'Teacher':
                return redirect()->route('teacher.index');
            case 'Student':
                return redirect()->route('student.index');
            default:
                Auth::logout();
                return redirect()->route('welcome')->with('error', 'Unauthorized role');
        }
    }



    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate(); // destroy session
        $request->session()->regenerateToken();

        return redirect(route('welcome'));
    }


    public function verifyUsername(Request $request){

        $validated = $request->validate([
            'username' => 'required|string',
        ]);

        $user = User::where('username', $validated['username'])->first();

        if(!$user){
            return response()->json(['error' => 'Try again or ask admin for help'], 404);
        }

        return response()->json($user->id);

    }



    public function updatePassword(Request $request, $id)
    {
        $user = User::findOrFail($id);

        // Validate only new password and its confirmation
        $validated = $request->validate([
            'new_password' => 'required|string|min:8|confirmed',
        ]);

        // Save new password
        $user->password = Hash::make($validated['new_password']);
        $user->save();

        return redirect()->back()->with(['success' => 'Password updated successfully!']);
    }




}
