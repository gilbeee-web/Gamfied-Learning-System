<?php

namespace App\Imports;

use App\Models\GradeLevel;
use App\Models\Section;
use App\Models\Student;
use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Imports\HeadingRowFormatter;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class StudentImport implements ToCollection, WithHeadingRow
{
    /**
    * @param Collection $collection
    */

    protected $gradeLevelId;
    protected $sectionId;

    public function __construct(?int $gradeLevelId = null, ?int $sectionId = null) //get the passed id
    {
        HeadingRowFormatter::default('none');

        $this->gradeLevelId = $gradeLevelId; //store the passed id to global variable
        $this->sectionId    = $sectionId; 
    }

    public function collection(Collection $rows)
    {
        
        foreach ($rows as $row) 
        {
            DB::beginTransaction();

            try{
                

                //check if there is passed id value and assign it to variable if not find the id by name in column
                if(!empty($this->gradeLevelId) && !empty($this->sectionId)){
                    $gradeLevelId = $this->gradeLevelId;
                    $sectionId    = $this->sectionId;
                }else{
                    //find grade by name
                    $gradeLevel = GradeLevel::where('name', $row['Grade Level'])->first();

                    if(!$gradeLevel){
                        DB::rollBack();
                        continue;
                    }

                    //find section by name
                    $section = Section::where('name', $row['Section'])->first();

                    if(!$section){
                        DB::rollBack();
                        continue;
                    }

                    $gradeLevelId = $gradeLevel->id;
                    $sectionId    = $section->id;

                }


               


                $existStudent = Student::where('lrn', $row['LRN'])->first();

                // check if the student already exists update or create 
                if($existStudent){
                    
                    //update student
                    $existStudent->update([
                        'firstName'      => $row['First Name'],
                        'lastName'       => $row['Last Name'],
                        'grade_level_id' => $gradeLevelId,
                        'section_id'     => $sectionId,
                    ]);

                    if ($existStudent->lrn !== $row['LRN']) {
                        $student_lrn = $row['LRN'];
                        $qrCodePath = "qrcodes/studentQr/{$student_lrn}.png";

                        // Delete old QR codee
                        if (Storage::disk('public')->exists($existStudent->qr_code)) {
                            Storage::disk('public')->delete($existStudent->qr_code);
                        }

                        // Generate new QR
                        Storage::disk('public')->put(
                            $qrCodePath,
                            QrCode::format('png')
                                ->size(100)
                                ->errorCorrection('H')
                                ->generate($student_lrn)
                        );

                        // Update student record with new LRN and QR
                        $existStudent->update([
                            'lrn'    => $row['LRN'],
                            'qr_code'=> $qrCodePath,
                        ]);
                    }

                    DB::commit();

                }else{
                    // Create User
                    $user = User::create([
                        'username' => $row['First Name'],
                        'password' => Hash::make($row['LRN']),
                        'role' => 'Student'
                    ]);
                    
                    // create qr
                    $student_lrn = $row['LRN'];
                    $qrCodePath = "qrcodes/studentQr/{$student_lrn}.png";

                    Storage::disk('public')->put(
                        $qrCodePath,
                        QrCode::format('png')
                            ->size(100)
                            ->errorCorrection('H')
                            ->generate($student_lrn)
                    );

                    //create student
                    Student::create([
                        'student_id' => $user->id,
                        'lrn' => $row['LRN'],
                        'firstName' => $row['First Name'],
                        'lastName' => $row['Last Name'],
                        'grade_level_id' => $gradeLevelId,
                        'section_id' => $sectionId,
                        'qr_code' => $qrCodePath
                    ]);

                    DB::commit();
                }   
            }catch (\Exception $e) {
                DB::rollBack();
                Log::warning("Error in importing student: " . $e);
            }
        }
    }
}
