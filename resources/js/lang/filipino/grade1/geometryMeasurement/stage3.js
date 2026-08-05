export default{

    intro: {                        // scene
      blocks: [{ id: 'default', lines: [
        {
          text:'Kumusta, Ako ulit ito. Today paguusapan natin ang...',
          audio: '/audio/grade1/pattern/filipino/pattern-intro-line1.mp3'
        },
        {  
            text:'Patterns!',
            audio: '/audio/grade1/pattern/filipino/pattern-intro-line2.mp3'
        },
        {  
            text:'Ang pattern ay yung pa ulit-ulit na nangyayari. At kapag may bagay na pa ulit-ulit, ang tawag natin doon ay repeats!',
            audio: '/audio/grade1/pattern/filipino/pattern-intro-line3.mp3'
        }
    ]}]
  },

  
  
    firstPattern: {
        blocks: [{ id: 'default', lines: [
            {
                text:'Wow tignan mo, mga bilog at tatsulok! Anong napapansin mo?',
                audio: '/audio/grade1/pattern/filipino/pattern-first-line1.mp3'
            },
            {
                text:'Tama, una bilog... tapos tatsulok... then bilog... at tatsulok ulit, Yan ang pattern! Mga hugis na nauulit.',
                audio: '/audio/grade1/pattern/filipino/pattern-first-line2.mp3'
            }
        ]}]
    },


    patternPiece:{
        order: ['intro','patternPiece_demo'], 
        blocks: [
            { id: 'intro', lines: [
                {
                    text:'Kita mo ito? Bilog, tatsulok. Ito ang pattern piece.',
                    audio: '/audio/grade1/pattern/filipino/pattern-first-line3.mp3'
                },
                {
                    text:'Paulit-ulit ginagamit ng pattern itong piraso: Bilog, tatsulok...',
                    audio: '/audio/grade1/pattern/filipino/pattern-first-line4.mp3'
                },
                {
                    text: 'Bilog, tatsulok.', 
                    audio: '/audio/grade1/pattern/filipino/pattern-first-line5.mp3'
                },
            ]},
            { id: 'patternPiece_demo', lines: [
                {
                    text: 'Eto pa isang pattern!', 
                    audio: '/audio/grade1/pattern/filipino/pattern-second-prediction-line1.mp3'
                },
                {
                    text: 'Tatsulok, Tatsulok, Bilog', 
                    audio: '/audio/grade1/pattern/filipino/pattern-second-line2.mp3'
                },
                {
                    text: 'Tapos tatsulok, Tatsulok at bilog ulit. Nakikita mo ba ang pattern piece?', 
                    audio: '/audio/grade1/pattern/filipino/pattern-second-line3.mp3'
                },
                {
                    text: 'Oh! yan ang pattern piece!', 
                    audio: '/audio/grade1/pattern/filipino/pattern-second-line4.mp3'
                },
            ]},  
        ]
    },


    prediction: {
        blocks: [{ id: 'default', lines: [
            {
                text:'Eto pa isang pattern!',
                audio: '/audio/grade1/pattern/filipino/pattern-second-prediction-line1.mp3'
            },
            {
                text:'Bilog... Parisukat... Bilog... Parisukat... Bilog...',
                audio: '/audio/grade1/pattern/filipino/pattern-prediction-line2.mp3'
            },
            {
                text: 'Ano kaya ang kasunod?', 
                audio: '/audio/grade1/pattern/filipino/pattern-prediction-line3.mp3'
            },
            {
                text: 'Tama! parisukat ang kasunod.', 
                audio: '/audio/grade1/pattern/filipino/pattern-prediction-line4.mp3'
            }
        ]}]
    },


    interactivity: {
        order: ['intro', 'patternPieceQuestion', 'missingShapeQuestion'],
        blocks: [
            {id: 'intro', lines: [
                {
                text: 'Okay Game na tayo! Hanapin ang tamang hugis para ma-kumpleto ang tamang pattern!', 
                audio: '/audio/grade1/pattern/filipino/pattern-interactivity-line1.mp3'
                },
            ]},

            {
                id: 'patternPieceQuestion', 
                lines: [
                {
                    text: 'Hanapin ang pattern piece para ma-kumpleto ang pattern', 
                    audio: '/audio/grade1/pattern/filipino/interactivity/patternPieceQuestion/patternPieceQuestion.mp3'
                },
                ],
                question: {
                choices: [
                    {
                    key:'triangleSquare', 
                    img:'/images/grade1/lessons/geometryMeasurement/pattern/pattern-question1-choice1.png', 
                    img_highlighted: 'images/grade1/lessons/geometryMeasurement/pattern/pattern-question1-choice1-highlighted.png', 
                    isCorrect: true
                    },
                    {
                    key:'squareTriangle',
                    img:'/images/grade1/lessons/geometryMeasurement/pattern/pattern-question1-choice2.png', 
                    img_highlighted: 'images/grade1/lessons/geometryMeasurement/pattern/pattern-question1-choice2-highlighted.png', 
                    isCorrect: false
                    },
                    {
                    key:'circleTriangle', 
                    img:'/images/grade1/lessons/geometryMeasurement/pattern/pattern-question1-choice3.png', 
                    img_highlighted: 'images/grade1/lessons/geometryMeasurement/pattern/pattern-question1-choice3-highlighted.png', 
                    isCorrect: false
                    }
                ],
                correct: "triangleSquare",
                feedback: {
                    correct: {
                    text: "Tama! yan ang pattern piece!", 
                    audio: '/audio/grade1/pattern/filipino/interactivity/patternPieceQuestion/patternPieceQuestion-correct.mp3'
                    },
                    hints:{
                        text: [
                            "Great try! tandaan ang pattern piece ay ang bahagi na paulit-ulit na lumalabas, suriin natin ang pagkakasunod-sunod!",
                            "Nice effort! hanapin ang 2 hugis, na paulit ulit in the same order, kaya mo yan!",
                            "Ang galing mo magisip! ang pattern ay triangle tapos square, tapos triangle tapos square, alin sa mga pagpipilian ang tumutugma sa paulit ulit na squence na ito?",
                            "Great persistence! Ang pattern piece ay triangle tapos square gaya ng natutunan natin tungkol sa repeating sequences, makukuha mo ang susunod!"
                        ],
                        audio: [
                            '/audio/grade1/pattern/filipino/interactivity/patternPieceQuestion/hint1.mp3', 
                            '/audio/grade1/pattern/filipino/interactivity/patternPieceQuestion/hint2.mp3', 
                            '/audio/grade1/pattern/filipino/interactivity/patternPieceQuestion/hint3.mp3', 
                            '/audio/grade1/pattern/filipino/interactivity/patternPieceQuestion/hint4.mp3', 
                        ],
                        img: [
                            '',
                            '',
                            '/images/grade1/lessons/geometryMeasurement/pattern/interactivity-hint/question1-hint.png',
                            ''
                        ]
                    },
                }
                }
                
            },

            
            {
                id: 'missingShapeQuestion', 
                lines: [
                {
                    text: 'Alin kaya ang nawawalang hugis, para ma-kumpleto ang pattern?', 
                    audio: '/audio/grade1/pattern/filipino/interactivity/missingShapeQuestion/missingShapeQuestion.mp3'
                },
                ],
                question: {
                choices: [
                    {
                        key:'triangle', 
                        img:'/images/grade1/lessons/geometryMeasurement/pattern/pattern-question2-choice1.png', 
                        img_highlighted: 'images/grade1/lessons/geometryMeasurement/pattern/pattern-question2-choice1-highlighted.png', 
                        isCorrect: true
                    },
                    {
                        key:'square',
                        img:'/images/grade1/lessons/geometryMeasurement/pattern/pattern-question2-choice2.png', 
                        img_highlighted: 'images/grade1/lessons/geometryMeasurement/pattern/pattern-question2-choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'circle', 
                        img:'/images/grade1/lessons/geometryMeasurement/pattern/pattern-question2-choice3.png', 
                        img_highlighted: 'images/grade1/lessons/geometryMeasurement/pattern/pattern-question2-choice3-highlighted.png', 
                        isCorrect: false
                    }
                ],
                correct: "triangle",
                feedback: {
                        correct: {
                        text: "Napaka galing! yan ang nawawalang hugis", 
                        audio: '/audio/grade1/pattern/filipino/interactivity/missingShapeQuestion/missingShapeQuestion-correct.mp3'
                    },
                    hints:{
                        text: [
                            "Good attempt! tanda mo ba ang circle-square pattern, hanapin kung anong hugis ang susunod sa paulit ulit na sequence!",
                            "Nice thinking! Ang pattern ay circle tapos triangle, tapos circle, tapos ano ang kasunod ng circle, kaya mo yan!",
                            "You're working hard! tignan ang patter, sa salitan ng circle at triangle, alin ang dapat na sumunod sa circle?", 
                            "Great effort! ang nawawalang hugis ay triangle dahil ang pattern ay circle tapos triangle ng paulit ulit, expert ka na sa patterns!"
                        ],
                        audio: [
                            '/audio/grade1/pattern/filipino/interactivity/missingShapeQuestion/hint1.mp3', 
                            '/audio/grade1/pattern/filipino/interactivity/missingShapeQuestion/hint2.mp3', 
                            '/audio/grade1/pattern/filipino/interactivity/missingShapeQuestion/hint3.mp3', 
                            '/audio/grade1/pattern/filipino/interactivity/missingShapeQuestion/hint4.mp3'
                        ],
                        img: [
                            '/images/grade1/lessons/geometryMeasurement/pattern/interactivity-hint/question2-hint.png',
                            '',
                            '',
                            ''
                        ]
                    },
                }
                }
                
            },
        
        ],
    },

    assessment: {
        intro: {
            text: 'Magaling! Ngayon pwede mo ba akong tulungan hanapin ang nawawalang hugis para ma-kumpleto ang pattern? Alam ko na mahahanap mo yan!', 
            audio: '/audio/grade1/pattern/filipino/pattern-assessment-fil.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }





  



}