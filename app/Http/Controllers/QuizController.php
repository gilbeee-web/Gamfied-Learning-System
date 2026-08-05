<?php

namespace App\Http\Controllers;

use App\Models\QuestionBank;
use App\Models\Quiz;
use App\Models\QuizChoice;
use App\Models\QuizQuestion;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Str;
use Inertia\Inertia;

use function Laravel\Prompts\error;

class QuizController extends Controller
{

    //store initial data of newly created quiz
    public function store(Request $request){
       
        $teacher_id = Auth::id();
        $teacher = Teacher::where('teacher_id', $teacher_id)->first();

        $quiz = Quiz::create([
            'created_by' => $teacher_id,
            'grade_level_id' => $teacher->grade_level_id,
            'title' => 'Untitled Quiz',
            'status' => 'temp'
        ]);

        return redirect()->route('quiz.edit', $quiz->id);
    }

    // editing quiz
    public function edit(Request $request, $id){

        $quiz = Quiz::with('quiz_questions.question_bank.quiz_choices')
            ->findOrFail($id);


        // Check if quiz has existing sessions
        $hasSessions = $quiz->quiz_sessions()->exists();


        // If the quiz has sessions, duplicate it first
        if ($hasSessions) {

            //saving duplicate quiz info and set the status to draft
            $newQuiz = $quiz->replicate();
            $newQuiz->status = 'draft';
            $newQuiz->title = $quiz->title . ' (2)';
            $newQuiz->save();

            //duplicate related questions
            foreach ($quiz->quiz_questions as $question) {
                $newQuestion = $question->replicate();
                $newQuestion->quiz_id = $newQuiz->id;
                $newQuestion->save();
            }


            return Inertia(
                'Teacher/Quiz/EditQuiz', 
                [
                    'quiz' => $newQuiz
                ]
            );
        }

        if ($quiz->status === 'published') {
            $quiz->status = 'draft';
            $quiz->save();
        }

        return Inertia(
            'Teacher/Quiz/EditQuiz', 
            [
                'quiz' => $quiz
            ]
        );
    }



    public function duplicateQuiz($id){
        
        $quiz = Quiz::with('quiz_questions.question_bank.quiz_choices')
            ->findOrFail($id);


        $newQuiz = $quiz->replicate();
        $newQuiz->created_by = Auth::id();
        $newQuiz->status = 'draft';
        $newQuiz->title = $quiz->title . ' (Copy)';
        $newQuiz->save();


        foreach ($quiz->quiz_questions as $question) {
            $newQuestion = $question->replicate();
            $newQuestion->quiz_id = $newQuiz->id;
            $newQuestion->save();
        }

        return redirect(route('quiz.edit', $newQuiz->id));
    }


    public function viewQuiz(Request $request, $id){
        
        $user = Auth::user();

        $username = $user->username;
        $userProfile = $user->profile_pic;

        $quiz = Quiz::with('quiz_questions.question_bank.quiz_choices')
            ->withCount(['quiz_questions as question_count'])
            ->findOrFail($id);

        
        $isOwnQuiz = false;    

        // dd("Created by: " . $quiz->created_by . "Current User ID: " . $user->id);

        if($quiz->created_by === $user->id){
            $isOwnQuiz = true;
        }

        // dd($isOwnQuiz);
        
        return Inertia(
            'Teacher/Quiz/ViewQuiz', 
            [   
                'username' => $username,
                'profile_pic' => $userProfile, 
                'selectedQuiz' => $quiz,
                'isOwnQuiz' => $isOwnQuiz
            ]
        );


    }


    public function refreshQuizData($id)
    {
        $quiz = Quiz::with('quiz_questions.question_bank.quiz_choices')
            ->findOrFail($id);

        return response()->json($quiz);
    }



    public function handleBackRedirect(Request $request){
        
        $quiz = Quiz::findOrfail($request->quiz_id);

        // dd($quiz->status);

        if (!$quiz) {
            // Just in case quiz not found
            return redirect()->route('teacher.quizzes')->with('error', 'Quiz not found.');
        }

        if($quiz->status === 'temp'){
            $quiz->delete();
            return redirect()->route('teacher.quizzes');
        }

        return redirect()->route('teacher.quizzes');
    }


    // publishing quiz or finalizing its data
    public function publish(Request $request,$id)
    {   

        // dd($request->all(), $request->file('quiz_image'));

        $quiz = Quiz::findOrFail($id);

        // dd($quiz->quiz_questions()->count());

        if ($quiz->quiz_questions()->count() < 5) {
            return redirect()->back()->with('error', 'You must add at least five questions before publishing.');
        }


        $new_quiz = $request->validate([
            'title' => 'required|string',
            'quiz_image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'description' => 'nullable|string',
            'visibility' => 'string',
            'grade_level_id' => 'required' 
        ]);

        if($request->hasFile('quiz_image')){

            $file = $request->file('quiz_image');

            $fileName = Str::slug($new_quiz['title']) . '_' . $request->file('quiz_image')->getClientOriginalName();

            $path = $file->storeAs('quiz_coverImage', $fileName, 'public');

            $new_quiz['quiz_image'] = $path;
        }else {
            unset($new_quiz['quiz_image']);
        }
        
        $new_quiz['status'] = "published";

        $quiz->update($new_quiz);

        $latestAudit = $quiz->audits()->latest()->first();
        if($latestAudit){
            $latestAudit->custom_properties = [
                'quiz_title' => $new_quiz['title']
            ];
            $latestAudit->save();
        }

        //change this to redirect to view quiz page either to assign or edit again
        return redirect()->route('quiz.view',$id)->with('success', 'Quiz published successfully!');
    }



    //updating quiz
    public function update(Request $request,$id){
        $selected_quiz = Quiz::findOrFail($id);

        if(!$selected_quiz){
            return redirect()->back()->with('error', 'Quiz not found.');
        }

        $validated_quizData = $request->validate([
            'title' => 'required|string',
            'description' => 'nullable|string',
            'visibility' => 'string',
            'status' => 'string'
        ]);

        $updated = $selected_quiz->update($validated_quizData); 

        if(!$updated){
            return redirect()->back()->with('error', 'Failed to update the quiz. Please try again.');
        }

        $latestAudit = $selected_quiz->audits()->latest()->first();
        if($latestAudit){
            $latestAudit->custom_properties = [
                'quiz_title' => $validated_quizData['title']
            ];
            $latestAudit->save();
        }


        return redirect()->back()->with('success', 'Quiz updated successfully!');
    }



    //destroying quiz except to the quiz that has active quiz session
    public function destroy($id){

        $selected_quiz = Quiz::findOrFail($id);

        if(!$selected_quiz){
            return redirect()->back()->with('error', 'Quiz not found.');
        }

        if ($selected_quiz->quiz_sessions()->exists()) {
            return redirect()->back()->with('error', 'Cannot delete this quiz because it has associated quiz sessions.');
        }


        $selected_quiz->delete();

        $latestAudit = $selected_quiz->audits()->latest()->first();
        if($latestAudit){
            $latestAudit->custom_properties = [
                'quiz_title' => $selected_quiz->title
            ];
            $latestAudit->save();
        }

        return redirect()->route('teacher.quizzes')->with('success', 'Quiz deleted successfully.');
        // return redirect()->back()->with('success', 'Quiz deleted successfully.');

    }


    public function archiveQuiz($id){
        $quiz = Quiz::findOrFail($id);

        $quiz->update([
            'status' => 'archive'
        ]);


        $latestAudit = $quiz->audits()->latest()->first();
        if($latestAudit){
            $latestAudit->custom_properties = [
                'quiz_title' => $quiz->title
            ];
            $latestAudit->save();
        }


        return redirect()->back()->with('Quiz archive successfully!');

    }


    public function unArchiveQuiz(Request $request,$id){
        $selected_quiz = Quiz::findOrFail($id);

        $selected_quiz->update([
            "status" => 'published'
        ]);


        $latestAudit = $selected_quiz->audits()->latest()->first();
        if($latestAudit){
            $latestAudit->custom_properties = [
                'quiz_title' => $selected_quiz->title
            ];
            $latestAudit->save();
        }

        return redirect()->back()->with('success', 'Quiz unarchive successfully.');

    }


    // create new question that both saved in question bank and quiz questions
    public function storeNewQuestion(Request $request){

        // dd($request->all());

        $teacher_id = Auth::id();

        $messages = [
            'question.image.mimes' => "The question image file type must be: jpg, jpeg, png.",
            'choices.*.image.mimes' => "The choices image file type must be: jpg, jpeg, png."
        ];

        $validatedData = $request->validate([
            'quiz_id' => 'required|exists:quizzes,id',
            'question.text' => 'nullable|string',
            'question.image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'question.points' => 'required|integer|min:1',
            'question.time_limit_seconds' => 'required|integer|min:5',
            'type' => 'required|string',
            'tags' => 'nullable|string',

            'choices' => 'nullable|required_if:type,multiple_choice|array|min:2|max:4',
            'choices.*.text' => 'nullable|string',
            'choices.*.image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'choices.*.is_correct' => 'boolean',

            'answer_text' => 'nullable|required_if:type,fill_blank|string',
        ], $messages);

        
        $questionText = trim($validatedData['question']['text'] ?? '');
        if (empty($validatedData['question']['image']) && $questionText === '') {
            return back()->withErrors(['question.text' => 'Please provide either a question text or an image.']);
        }

        $validatedData['created_by'] = $teacher_id;


        //insert into question_bank for reusable question
        $question = QuestionBank::create([
            'created_by' => $teacher_id,
            'question_text' => $validatedData['question']['text'],
            'question_image' => $validatedData['question']['image'] ?? null,
            'type' => $validatedData['type']
        ]);

        //save the file to the storage and its path to the database
        if ($request->hasFile('question.image')) {
            $file = $request->file('question.image');

            $extension = $file->getClientOriginalExtension();
            $timestamp = now()->format('Ymd_His');
            $fileName = 'question_' . $question->id . '_' . $timestamp . '.' . $extension;

            $question_path = $file->storeAs('question_images', $fileName, 'public');

            $question->update(['question_image' => $question_path]);
        }



        if ($validatedData['type'] === 'multiple_choice') {


            // Loop through each choice and validate that at least one field is filled
            foreach ($validatedData['choices'] as $index => $choiceData) {
                $hasText = trim($choiceData['text'] ?? '') !== '';
                $hasImage = !empty($choiceData['image'] ?? '');

                if (!$hasText && !$hasImage) {
                    return back()->withErrors([
                        "choices.$index.text" => "Choice " . ($index + 1) . " must have either text or an image."
                    ])->withInput();
                }
            }



            foreach ($validatedData['choices'] as $index => $choiceData) {

                $choice_path = null;

                // If an image file exists for this choice
                if (isset($choiceData['image']) && $choiceData['image'] instanceof \Illuminate\Http\UploadedFile) {

                    $timestamp = now()->format('Ymd_His');
                    $ext = $choiceData['image']->getClientOriginalExtension();

                    $fileName = 'choice_' . $question->id . '_' . ($index + 1) . '_'. $timestamp . '.' . $ext;

                    $choice_path = $choiceData['image']->storeAs('choice_images', $fileName, 'public');
                }

                QuizChoice::create([
                    'question_bank_id' => $question->id,
                    'choice_text' => $choiceData['text'],
                    'choice_image' => $choice_path ?? null,
                    'is_correct' => $choiceData['is_correct'] ?? false,
                ]);
            }
        }else if($validatedData['type'] === 'fill_blank') {

            // store correct answer as one choice only, pretended to be a choices but if the question is fill_blank you would compare the choice text no the is_correct value
            QuizChoice::create([
                'question_bank_id' => $question->id,
                'choice_text' => $validatedData['answer_text'],
                'is_correct' => true,
            ]);
        }


        //insert into quiz question or the actual question of the quiz
        $quiz_id = $validatedData['quiz_id'];
        $nextOrder = QuizQuestion::where('quiz_id', $quiz_id)->max('order_no');

        if ($nextOrder === null) {
            $nextOrder = 1;
        } else {
            $nextOrder = $nextOrder + 1;
        }

        QuizQuestion::create([
            'quiz_id' => $quiz_id,
            'question_bank_id' => $question->id,
            'time_limit_seconds' => $validatedData['question']['time_limit_seconds'],
            'points' => $validatedData['question']['points'],
            'order_no' => $nextOrder
        ]);


        //update the quiz status if first time to add a question or newly created quiz
        $quiz = Quiz::findOrFail($quiz_id);
        if($quiz->status === 'temp'){
            $quiz->update(['status' => 'draft']);
        }


        return redirect()->back()->with('success', 'New question added successfully!');
    }



    // add question just in quiz questions got from question bank
    public function storeReusableQuestion(Request $request){

        // dd($request->all());

        $validatedData = $request->validate([
            'quiz_id' => 'required|exists:quizzes,id',
            'question_bank_id' => 'required|exists:question_banks,id'
        ]);


        $nextOrder = QuizQuestion::where('quiz_id', $validatedData['quiz_id'])->max('order_no');

        if ($nextOrder === null) {
            $nextOrder = 1;
        } else {
            $nextOrder = $nextOrder + 1;
        }

        // Check if the question already exists in this quiz
        $exists = QuizQuestion::where('quiz_id', $validatedData['quiz_id'])
            ->where('question_bank_id', $validatedData['question_bank_id'])
            ->exists();

        if ($exists) {
            return response()->json([
                'success' => false,
                'message' => 'This question is already added to the quiz.',
            ], 409); // 409 Conflict
        }


        QuizQuestion::create([
            'quiz_id' => $validatedData['quiz_id'],
            'question_bank_id' => $validatedData['question_bank_id'],
            'order_no' => $nextOrder
        ]);

        //update the quiz status if first time to add a question or newly created quiz
        $quiz = Quiz::findOrFail($validatedData['quiz_id']);
        
        if($quiz->status === 'temp'){
            $quiz->update(['status' => 'draft']);
        }

        return response()->json([
            'success' => true,
            'message' => 'New question added successfully!',
        ]);
    }


    public function storeBulkReuseQuestions(Request $request){
        
        $validated = $request->validate([
            'target_quiz_id' => 'required|exists:quizzes,id',
            'source_quiz_id' => 'required|exists:quizzes,id',
        ]);


        $targetQuizId = $validated['target_quiz_id'];
        $sourceQuizId = $validated['source_quiz_id'];


        // Get all question IDs from the source quiz
        $sourceQuestions = QuizQuestion::where('quiz_id', $sourceQuizId)
            ->pluck('question_bank_id')
            ->toArray();

        
        if (empty($sourceQuestions)) {
            return response()->json([
                'success' => false,
                'message' => 'The selected quiz has no questions to reuse.',
            ], 404);
        }


        // Get existing question IDs already in the target quiz (to avoid duplicates)
        $existingQuestions = QuizQuestion::where('quiz_id', $targetQuizId)
            ->pluck('question_bank_id')
            ->toArray();

        // Filter out questions that already exist
        $newQuestions = array_diff($sourceQuestions, $existingQuestions);


        if (empty($newQuestions)) {
            return response()->json([
                'success' => false,
                'message' => 'All questions from this quiz are already added.',
            ], 409);
        }

        // Prepare bulk insert data
        $insertData = [];
        $nextOrder = QuizQuestion::where('quiz_id', $targetQuizId)->max('order_no') ?? 0;

        foreach ($newQuestions as $questionId) {
            $nextOrder++;
            $insertData[] = [
                'quiz_id' => $targetQuizId,
                'question_bank_id' => $questionId,
                'order_no' => $nextOrder,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        // Perform bulk insert
        QuizQuestion::insert($insertData);


        // Update quiz status if needed
        $quiz = Quiz::findOrFail($targetQuizId);
        if ($quiz->status === 'temp') {
            $quiz->update(['status' => 'draft']);
        }


        return response()->json([
            'success' => true,
            'message' => count($insertData) . ' questions successfully added!',
        ]);

    }


    public function duplicateQuestion(Request $request){


        // dd($request->all());

        $teacher_id = Auth::id();

        $validated = $request->validate([
            'quiz_id' => 'required|exists:quizzes,id',
            'question_bank_id' => 'required|exists:question_banks,id',
        ]);

        $quizId = $validated['quiz_id'];
        $questionBankId = $validated['question_bank_id'];
        
        // Fetch the question and its choices
        $question = QuestionBank::with('quiz_choices')->findOrFail($questionBankId);


        // Duplicate the question in question_banks table
        $newQuestion = QuestionBank::create([
            'created_by' => $teacher_id,
            'question_text' => $question->question_text,
            'type' => $question->type,
            'question_image' => $question->question_image ?? null
        ]);


        // Duplicate all its choices
        foreach ($question->quiz_choices as $choice) {
            QuizChoice::create([
                'question_bank_id' => $newQuestion->id,
                'choice_text' => $choice->choice_text,
                'choice_image' => $choice->choice_image ?? null,
                'is_correct' => $choice->is_correct,
            ]);
        }


        $nextOrder = QuizQuestion::where('quiz_id', $quizId)->max('order_no');

        if ($nextOrder === null) {
            $nextOrder = 1;
        } else {
            $nextOrder = $nextOrder + 1;
        }

        QuizQuestion::create([
            'quiz_id' => $quizId,
            'question_bank_id' => $newQuestion->id,
            'order_no' => $nextOrder,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Question duplicated successfully!'
        ]);

    }




    //get question data to edit
    public function editQuestion($id){


        $quizQuestion = QuizQuestion::with('question_bank.quiz_choices')
            ->findOrFail($id);

        if (!$quizQuestion) {
            return response()->json(['error' => 'Question not found'], 404);
        }

        return response()->json($quizQuestion);        
    }



    // update question, if only belong to the quiz newly created edit it also in question bank, 
    // if question is from question bank, clone it and this will be the one edited and assign that to this quiz created
    public function updateQuestion(Request $request, $id){

        // dd($request->all());

        $validatedData = $request->validate([
            'question.text' => 'required|string',
            'question.image' => 'nullable',
            'question.points' => 'required|integer|min:1',
            'question.time_limit_seconds' => 'required|integer|min:5',

            'type' => 'required|string',
            'tags' => 'nullable|string',

            'choices' => 'nullable|required_if:type,multiple_choice|array',
            'choices.*.text' => 'nullable|required_if:type,multiple_choice|string',
            'choices.*.image' => 'nullable',
            'choices.*.is_correct' => 'boolean',

            'answer_text' => 'nullable|required_if:type,fill_blank|string',
        ]);


        if ($validatedData['type'] === 'multiple_choice' && count($validatedData['choices']) < 2) {
            return back()->withErrors(['choices' => 'The choices field must have at least 2 items.']);
        }

        $questionImagePath = null;


        // dd($validatedData);


        $teacher_id = Auth::id();

        DB::beginTransaction();

        try{

            // Step 1: Get the quiz_question record
            $quizQuestion = QuizQuestion::findOrFail($id);
            $questionBankId = $quizQuestion->question_bank_id;

            // Step 2: Update quiz-specific settings (these belong only to this quiz)
            $quizQuestion->update([
                'points' => $validatedData['question']['points'],
                'time_limit_seconds' => $validatedData['question']['time_limit_seconds']
            ]);

            


            // Step 3: Check if the question is reused in other quizzes
            $usedInOtherQuizzes = QuizQuestion::where('question_bank_id', $questionBankId)
                ->where('quiz_id', '!=', $quizQuestion->quiz_id)
                ->exists();

            //function to save choices of the question
            $saveChoices = function ($question, $validatedData) use ($request) {

                //only delete old image of choices if updating new one
                foreach ($question->quiz_choices as $index => $choice) {
                    if ($choice->choice_image && $request->hasFile("choices.$index.image")) {
                        Storage::disk('public')->delete($choice->choice_image);
                    }
                }

                // Delete existing choices
                $question->quiz_choices()->delete();

                if ($validatedData['type'] === 'multiple_choice') {

                    foreach ($validatedData['choices'] as $index => $choiceData) {
                        $choice_path = null;

                        if ($request->hasFile("choices.$index.image")) {
                            $file = $request->file("choices.$index.image");
                            $timestamp = now()->format('Ymd_His');
                            $ext = $file->getClientOriginalExtension();
                            $fileName = 'choice_' . $question->id . '_' . ($index + 1) . '_' . $timestamp . '.' . $ext;
                            $choice_path = $file->storeAs('choice_images', $fileName, 'public');
                        }elseif (!empty($choiceData['image']) && is_string($choiceData['image'])) {
                            // Existing path sent as string — keep it
                            $choice_path = $choiceData['image'];
                        }

                        $question->quiz_choices()->create([
                            'choice_text' => $choiceData['text'] ?? null,
                            'choice_image' => $choice_path,
                            'is_correct' => $choiceData['is_correct'] ?? false,
                        ]);
                    }
                } else if ($validatedData['type'] === 'fill_blank') {
                    $question->quiz_choices()->create([
                        'choice_text' => $validatedData['answer_text'],
                        'is_correct' => true,
                    ]);
                }

                // if ($validatedData['type'] === 'multiple_choice') {
                //     foreach ($validatedData['choices'] as $choice) {
                //         $question->quiz_choices()->create([
                //             'choice_text' => $choice['text'],
                //             'is_correct' => $choice['is_correct'] ?? false,
                //         ]);
                //     }
                // } else if ($validatedData['type'] === 'fill_blank') {
                //     // Only one correct answer
                //     $question->quiz_choices()->create([
                //         'choice_text' => $validatedData['answer_text'],
                //         'is_correct' => true,
                //     ]);
                // }
            };

            


            // Step 4: If question is unique to this quiz, update it directly
            if (!$usedInOtherQuizzes) {
                $question = QuestionBank::findOrFail($questionBankId);

                $questionImagePath = $question->question_image; // keep old image by default
                if ($request->hasFile('question.image')) {
                    $file = $request->file('question.image');

                    $extension = $file->getClientOriginalExtension();
                    $timestamp = now()->format('Ymd_His');
                    $fileName = 'question_' . $question->id . '_' . $timestamp . '.' . $extension;

                    $questionImagePath = $file->storeAs('question_images', $fileName, 'public');
                }
                

                $question->update([
                    'question_text' => $validatedData['question']['text'],
                    'question_image' => $questionImagePath,
                    'type' => $validatedData['type'],
                ]);

                $saveChoices($question, $validatedData);
            }else{
                // Step 5: If reused in other quizzes, clone it
                $original = QuestionBank::findOrFail($questionBankId);

                $questionImagePath = $original->question_image; // keep old image by default
                
                if ($request->hasFile('question.image')) {
                    $file = $request->file('question.image');

                    $extension = $file->getClientOriginalExtension();
                    $timestamp = now()->format('Ymd_His');
                    $fileName = 'question_' . $original->id . '_' . $timestamp . '.' . $extension;

                    $questionImagePath = $file->storeAs('question_images', $fileName, 'public');
                }

                $newQuestion = QuestionBank::create([
                    'question_text' => $validatedData['question']['text'],
                    'question_image' => $questionImagePath,
                    'type' => $validatedData['type'],
                    'created_by' => $teacher_id,
                ]);

                $saveChoices($newQuestion,$validatedData);

                // Update current quiz_question to link to new question
                $quizQuestion->update(['question_bank_id' => $newQuestion->id]);
            }


            
            DB::commit();

            return redirect()->back()->with('success', 'Question updated successfully!');

        }catch(\Exception $e){
            DB::rollBack();

            return redirect()->back()->with('error', 'Something went wrong: ' . $e->getMessage());
        }
    }


    //update specific question time limit and points
    public function updateQuestionSettings(Request $request, $id){
        $validated = $request->validate([
            'points' => 'nullable|integer|min:1',
            'time_limit_seconds' => 'nullable|integer|min:5'
        ]);

        $quizQuestion = QuizQuestion::find($id);

        if (!$quizQuestion) {
            return response()->json(['success' => false, 'message' => 'Question not found.'], 404);
        }

        $quizQuestion->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Question settings updated successfully!',
            'data' => $quizQuestion
        ]);
    }


    //update question points and time limit by batch
    public function updateQuestionSettingsBatch(Request $request, $id)
    {

        // dd($request->all());
        // dd($id);

        $validated = $request->validate([
            'points' => 'nullable|integer|min:1',
            'time_limit_seconds' => 'nullable|integer|min:5'
        ]);

        $quiz_id = $id;

        // Retrieve all questions for the quiz
        $quizQuestions = QuizQuestion::where('quiz_id', $quiz_id)->get();

        if ($quizQuestions->isEmpty()) {
            return response()->json([
                'success' => false,
                'message' => 'No questions found for this quiz.'
            ], 404);
        }


        $updateData = [];
        foreach ($validated as $key => $value) {
            if (!is_null($value)) {
                $updateData[$key] = $value;
            }
        }

        if (empty($updateData)) {
            return response()->json([
                'success' => false,
                'message' => 'No valid update fields provided.'
            ], 400);
        }


        // Update all in one query
        QuizQuestion::where('quiz_id', $quiz_id)->update($updateData);

        return response()->json([
            'success' => true,
            'message' => 'All question settings updated successfully!'
        ]);
    }


    //deleting question but if it is reused question it will not be deleted
    public function destroyQuestion($id){

        $quizQuestion = QuizQuestion::findOrFail($id);

        $question_bank_id = $quizQuestion->question_bank_id;

        //delete question from quiz question only
        $quizQuestion->delete();

        $usedInOtherQuizzes = QuizQuestion::where('question_bank_id', $question_bank_id)->exists();

        //if question is not used in other quizzes also delete it in question bank
        if (!$usedInOtherQuizzes) {
            QuestionBank::where('id', $question_bank_id)->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'Question deleted successfully!'
        ]);
    }


    //search my quizzes, ignore the status and visibility (all Quizzes)
    public function searchMyQuizzes(Request $request){
        // dd($request->all());
        $teacher_id = Auth::id();
        $searchInput = $request->keyword;

        $my_quizzes = Quiz::where('created_by', $teacher_id)
            ->withCount(['quiz_questions as question_count'])
            ->where('title', 'like', "%{$searchInput}%")
            ->get();

        return response()->json($my_quizzes);
    }

    //search public quizzes, for searching reusable question
    public function searchPublicQuizzes(Request $request){
        $teacher_id = Auth::id();
        $searchInput = $request->keyword;

        $public_quizzes = Quiz::where('created_by', '!=', $teacher_id)
            ->withCount(['quiz_questions as question_count'])
            ->where('title', 'like', "%{$searchInput}%")
            ->where('status', 'published')
            ->get();

        return response()->json($public_quizzes);
    }

    public function filterQuizzes(Request $request){

        // dd($request->all());

        $teacher_id = Auth::id();
        $category = $request->category;
        $grade_level_id = $request->grade_level_id;
        $totalQuestion = $request->total_question;

        $quizzes = null;

        if($category === 'public_library'){
            // dd($category);
            $query = Quiz::where('created_by', '!=', $teacher_id)
            ->where('visibility', 'public')
            ->where('status', 'published')
            ->withCount(['quiz_questions as question_count']);

            if (!empty($grade_level_id)) {
                $query->where('grade_level_id', $grade_level_id);
            }

            if (!empty($totalQuestion)) {
                if (strpos($totalQuestion, '-') !== false) {
                    [$min, $max] = explode('-', $totalQuestion);
                    $query->havingBetween('question_count', [(int)$min, (int)$max]);
                } else {
                    $query->having('question_count', '=', (int)$totalQuestion);
                }
            }



            $quizzes = $query->orderBy('created_at', 'desc')->get();

        }else if($category === 'my_library'){

            // dd($category);

            $query = Quiz::where('created_by', $teacher_id)
                ->where('status', 'published')
                ->withCount(['quiz_questions as question_count']);

            if (!empty($grade_level_id)) {
                $query->where('grade_level_id', $grade_level_id);
            }

            if (!empty($totalQuestion)) {
                if (strpos($totalQuestion, '-') !== false) {
                    [$min, $max] = explode('-', $totalQuestion);
                    $query->havingBetween('question_count', [(int)$min, (int)$max]);
                } else {
                    $query->having('question_count', '=', (int)$totalQuestion);
                }
            }



            $quizzes = $query->orderBy('created_at', 'desc')->get();
        }

        // dd($quizzes);

        return response()->json($quizzes);

    }




    //get quizzes list based on category
    public function getQuizzes(Request $request){
        $teacher_id = Auth::id();
        $category = $request->quiz_library;

        $quizzes = null;

        if($category === 'public_library'){

            $quizzes = Quiz::where('created_by', '!=', $teacher_id)
                ->where('visibility', 'public')
                ->where('status', 'published')
                ->withCount(['quiz_questions as question_count'])
                ->orderBy('created_at', 'desc') 
                ->take(20) 
                ->get();

        }else if($category === 'my_library'){

            $quizzes = Quiz::where('created_by', $teacher_id)
                ->where('status', 'published')
                ->withCount(['quiz_questions as question_count'])
                ->orderBy('created_at', 'desc') 
                ->take(20) 
                ->get();
        }

        return response()->json($quizzes);

    }


    // get quiz questions by selected quiz to be reusable 
    public function getQuizQuestions($id){  

        $quiz_questions = Quiz::with('quiz_questions.question_bank.quiz_choices')
            ->withCount(['quiz_questions as question_count'])
            ->findOrFail($id);

        // $quiz_questions = Quiz::with('quiz_questions.question_bank.quiz_choices')
        //     ->where('id', $id)
        //     ->get();

        // $question_count = $quiz_questions->count();


        
        return response()->json($quiz_questions);
    }







   



}
