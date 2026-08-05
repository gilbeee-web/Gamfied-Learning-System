<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\QuizSessionController;
use App\Http\Controllers\StageController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\TeacherController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return inertia('Welcome');
})->name('welcome');

// Route::get('/', function () {
//     return inertia('Welcome');
// })->name('login');

Route::prefix('/login')->group(function(){
    Route::controller(UserController::class)->group(function(){
        Route::post('/login-credentials', 'login')->name('user.loginCredentials');
        Route::post('/login-qr', 'loginQr')->name('user.loginQr');
        Route::post('/logout', 'logout')->name('user.logout');
        Route::post('/verify-username', 'verifyUsername')->name('user.verifyUsername');
        Route::put('/update-pass/{id}', 'updatePassword')->name('user.updatePassword');
    });
});


// Route::post('/scan-result', [LoginController::class, 'processScan'])->name('qr.processScan');


//Admin Routes
Route::middleware('auth')->group(function(){
    Route::prefix('/admin')->group(function(){
        Route::controller(AdminController::class)->group(function(){
            Route::get('/', 'index')->name('admin.dashboard');
            Route::get('/teacher', 'teacherIndex')->name('admin.teacherIndex');
            Route::get('/student', 'studentIndex')->name('admin.studentIndex');
            Route::get('/section-management', 'gradeLevelAndSecManagementIndex')->name('admin.sectionManagement');
            Route::get('/get-section/{id}', 'getSection')->name('admin.getSection');
            Route::post('/section', 'storeSection')->name('admin.storeSection');
            Route::post('/teacher', 'storeTeacher')->name('admin.storeTeacher');
            Route::post('/student', 'storeStudent')->name('admin.storeStudent');

            Route::get('/get-teacher-details/{id}', 'editTeacher')->name('admin.editTeacher');
            Route::get('/get-student-details/{id}', 'editStudent')->name('admin.editStudent');

            Route::get('/get-grade-level-sec', 'editGradeLevelAndSection')->name('admin.editGradeLevelAndSection');
            Route::put('/update-section', 'updateSection')->name('admin.updateSection');

            Route::put('/credentials/{id}', 'updateCredentials')->name('admin.updateCredentials');

            Route::get('/search-teacher', 'searchTeacher')->name('admin.searchTeacher');
            Route::get('/search-student', 'searchStudent')->name('admin.searchStudent');

            Route::put('/teacher/{id}', 'updateTeacher')->name('admin.updateTeacher');
            Route::put('/student/{id}', 'updateStudent')->name('admin.updateStudent');
            Route::delete('/teacher/{id}', 'destroyTeacher')->name('admin.destroyTeacher');
            Route::delete('/student/{id}', 'destroyStudent')->name('admin.destroyStudent');
            Route::delete('/section/{id}', 'destroySection')->name('admin.destroySection');


            Route::post('/student-import', 'importStudent')->name('admin.importStudent');

        });
    });
});


//Teacher Routes
Route::middleware('auth')->group(function(){
    Route::prefix('/teacher')->group(function(){
        Route::controller(TeacherController::class)->group(function(){
            Route::get('/', 'index')->name('teacher.index');
            Route::get('/my-student','myStudentIndex')->name('teacher.myStudent');
            Route::post('/my-student', 'storeStudent')->name('teacher.storeStudent');
            Route::get('/my-student/{id}/edit', 'editStudent')->name('teacher.editStudent');
            Route::put('/my-student/{id}', 'updateStudent')->name('teacher.updateStudent');
            Route::post('/my-student/import', 'importStudent')->name('teacher.importStudent');
            Route::delete('/my-student/{id}', 'destroyStudent')->name('teacher.destroyStudent');        

            Route::get('/quizzes', 'quizzesIndex')->name('teacher.quizzes');
            Route::get('/reports', 'reportsIndex')->name('teacher.reports');
            Route::get('/reports-search', 'searchStudentProgress')->name('teacher.reportSearch');
            Route::get('/reports/get-student-progress', 'getStudentProgress')->name('teacher.getStudentProgress');
        });
    });
});


Route::middleware('auth')->group(function () {
    Route::prefix('/quiz')->controller(QuizController::class)->group(function () {

        //no parameter quiz routes
        Route::post('/', 'store')->name('quiz.store');
        Route::get('/get-quizzes', 'getQuizzes')->name('quiz.getQuizzes');
        Route::get('/search-my-quiz', 'searchMyQuizzes')->name('quiz.searchMyQuizzes');
        Route::get('/search-public-quiz', 'searchPublicQuizzes')->name('quiz.searchPublicQuizzes');
        Route::get('/filter-quiz', 'filterQuizzes')->name('quiz.filterQuizzes');
        Route::post('/back', 'handleBackRedirect')->name('quiz.back');


        //question no parameter
        Route::post('/question', 'storeNewQuestion')->name('quiz.question.store');
        Route::post('/question/reusable', 'storeReusableQuestion')->name('quiz.question.storeReusable');
        Route::post('/question/reusable-bulk', 'storeBulkReuseQuestions')->name('quiz.question.storeReusableBulk');
        Route::post('/question/duplicate', 'duplicateQuestion')->name('quiz.question.duplicate');


        //QUIZ — PARAM ROUTES (SPECIFIC PARAMS FIRST)
        Route::post('/{id}/duplicate', 'duplicateQuiz')->name('quiz.duplicate');
        Route::put('/publish/{id}', 'publish')->name('quiz.publish');


        //QUESTION — PARAM ROUTES (SPECIFIC FIRST)
        Route::get('/question/{id}', 'getQuizQuestions')->name('quiz.getQuestions');
        Route::get('/question/{id}/edit', 'editQuestion')->name('quiz.question.edit');
        Route::put('/question/{id}', 'updateQuestion')->name('quiz.question.update');
        Route::delete('/question/{id}', 'destroyQuestion')->name('quiz.question.destroy');

        // Settings (even more specific)
        Route::put('/question/settings/single/{id}', 'updateQuestionSettings')
            ->name('quiz.question.settings.update');
        Route::put('/question/settings/batch/{id}', 'updateQuestionSettingsBatch')
            ->name('quiz.question.settings.updateBatch');

        Route::get('/{id}/edit', 'edit')->name('quiz.edit');
        Route::get('/{id}/view', 'viewQuiz')->name('quiz.view');
        Route::get('/{id}/refresh', 'refreshQuizData')->name('quiz.refresh');
        Route::put('/{id}', 'update')->name('quiz.update');
        Route::put('/{id}/archive', 'archiveQuiz')->name('quiz.archive');
        Route::put('/{id}/unarchive', 'unArchiveQuiz')->name('quiz.unarchive');
        Route::delete('/{id}', 'destroy')->name('quiz.destroy');
    });
});





// Route::middleware('auth')->group(function(){
//     Route::prefix('/quiz-session')->group(function(){
//         Route::controller(QuizSessionController::class)->group(function(){

//             //quiz session general
//             Route::get('/','getQuizSession')->name('quiz_session.getQuizSession');
//             Route::post('/verify', 'verifyJoin')->name('quiz_session.verifyCode');
//             Route::get('/play', 'showQuizPlay')->name('quiz_session.play');
            

//             Route::get('/quiz-record-history', 'getQuizRecordHistory')->name('quiz_session.getRecordHistory');

//             //start or finish quiz
//             Route::post('/start-quiz', 'startQuiz')->name('quiz_session.startQuiz');
//             Route::put('/finish-quiz', 'finishQuiz')->name('quiz_session.finishQuiz');


//             //quiz answers
//             Route::post('/quiz-answer', 'storeQuizAnswer')->name('quiz_session.quiz_answer.storeQuizAnswer');
//             Route::get('/{id}/quiz-answer', 'getQuizAnswer')->name('quiz_session.quiz_answer.getQuizAnswer');

//             //routes with id
//             Route::get('/{id}/edit', 'editQuizSession')->name('quiz_session.edit');
//             Route::post('/{id}/store', 'store')->name('quiz_session.store');


//             Route::get('/{id}/fetch-participants', 'fetchParticipants')->name('quiz_session.fetchParticipants');
            
//             Route::put('/{id}/update', 'updateQuizSession')->name('quiz_session.update');
//             Route::put('/{id}/update-time', 'updateQuizSessionTime')->name('quiz_session.updateTime');
//             Route::put('/{id}/end-quiz', 'endQuizSession')->name('quiz_session.end');

//             Route::get('/{id}', 'QuizSessionView')->name('quiz_session.view');

//         });
//     });
// });


Route::middleware('auth')->group(function () {
    Route::prefix('/quiz-session')->controller(QuizSessionController::class)->group(function () {

        /**
         * STATIC ROUTES — NO PARAMS (always first)
         */
        Route::get('/', 'getQuizSession')->name('quiz_session.getQuizSession');
        Route::post('/verify', 'verifyJoin')->name('quiz_session.verifyCode');
        Route::get('/play', 'showQuizPlay')->name('quiz_session.play');

        Route::get('/quiz-record-history', 'getQuizRecordHistory')->name('quiz_session.getRecordHistory');

        /**
         * START / FINISH QUIZ — STATIC ROUTES
         */
        Route::post('/start-quiz', 'startQuiz')->name('quiz_session.startQuiz');
        Route::put('/finish-quiz', 'finishQuiz')->name('quiz_session.finishQuiz');

        /**
         * QUIZ ANSWERS — STILL STATIC BEFORE PARAMS
         */
        Route::post('/quiz-answer', 'storeQuizAnswer')->name('quiz_session.quiz_answer.storeQuizAnswer');

        /**
         * PARAM ROUTES — MOST SPECIFIC FIRST
         */
        Route::get('/{id}/quiz-answer', 'getQuizAnswer')->name('quiz_session.quiz_answer.getQuizAnswer');

        Route::get('/{id}/edit', 'editQuizSession')->name('quiz_session.edit');
        Route::post('/{id}/store', 'store')->name('quiz_session.store');
        Route::get('/{id}/fetch-participants', 'fetchParticipants')->name('quiz_session.fetchParticipants');

        Route::put('/{id}/update', 'updateQuizSession')->name('quiz_session.update');
        Route::put('/{id}/update-time', 'updateQuizSessionTime')->name('quiz_session.updateTime');
        Route::put('/{id}/end-quiz', 'endQuizSession')->name('quiz_session.end');

        /**
         * WILDCARD ROUTE — ALWAYS LAST
         */
        Route::get('/{id}', 'QuizSessionView')->name('quiz_session.view');
    });
});


//Student Routes
Route::middleware('auth')->group(function(){
    Route::prefix('/student')->group(function(){
        Route::controller(StudentController::class)->group(function(){
            Route::get('/', 'index')->name('student.index');
            Route::get('/student-info', 'getStudentInfo')->name('student.getStudentInfo');
            Route::get('/leaderboards', 'getLeaderBoardData')->name('student.getLeaderboardData');
            Route::post('/student-info', 'updateStudentInfo')->name('student.updateStudentInfo');
            
        });
    });
});

Route::middleware('auth')->group(function(){
    Route::prefix('/stage')->group(function(){
        Route::controller(StageController::class)->group(function(){
            Route::get('/', 'stageIndex')->name('stage.index');
            Route::get('/get-assessment-data/{lesson_id}', 'getQuestionData')->name('stage.getAssessmentData');
            Route::get('/get-instruction-progress', 'getInstructionProgress')->name('stage.getInstructionProgress');
            Route::post('/lesson-progress', 'saveLessonProgress')->name('stage.saveLessonProgress');
            Route::post('/instruction-progress', 'saveInstructionProgress')->name('stage.saveInstructionProgress');
        });
   });
});
