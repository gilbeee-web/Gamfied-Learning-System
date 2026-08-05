export default{

    intro: {                        // scene
      blocks: [{ id: 'default', lines: [
        {
          text:'Hello there, its me again. Today we will talk about...',
          audio: '/audio/grade1/pattern/english/Pattern-Intro-Line1.mp3'
        },
        {  
            text:'Patterns!',
            audio: '/audio/grade1/pattern/english/Pattern-Intro-Line2.mp3'
        },
        {  
            text:'A Pattern is something that happens again and again. And When something happens again and again, we say it repeats!',
            audio: '/audio/grade1/pattern/english/Pattern-Intro-Line3.mp3'
        }
    ]}]
  },

  
  
    firstPattern: {
        blocks: [{ id: 'default', lines: [
            {
                text:'Oooh look, circles and triangles! What do you notice?',
                audio: '/audio/grade1/pattern/english/Pattern-First-Line1.mp3'
            },
            {
                text:'That’s right! First a circle,then a triangle... then circle... and then triangle. That’s a pattern! Shapes that repeat.',
                audio: '/audio/grade1/pattern/english/Pattern-First-Line2.mp3'
            }
        ]}]
    },


    patternPiece:{
        order: ['intro','patternPiece_demo'], 
        blocks: [
            { id: 'intro', lines: [
                {
                    text:'See this part? Circle, triangle. This is the pattern piece.',
                    audio: '/audio/grade1/pattern/english/Pattern-First-Line3.mp3'
                },
                {
                    text:'The pattern keeps using this piece again and again: Circle, triangle and then...',
                    audio: '/audio/grade1/pattern/english/Pattern-First-Line4.mp3'
                },
                {
                    text: 'Circle, triangle.', 
                    audio: '/audio/grade1/pattern/english/Pattern-First-Line5.mp3'
                },
            ]},
            { id: 'patternPiece_demo', lines: [
                {
                    text: 'Here’s another pattern!', 
                    audio: '/audio/grade1/pattern/english/Pattern-Second-Line1.mp3'
                },
                {
                    text: 'Triangle, Triangle, Circle', 
                    audio: '/audio/grade1/pattern/english/Pattern-Second-Line2.mp3'
                },
                {
                    text: 'Then Triangle, Triangle, Circle. Do you see the pattern piece?', 
                    audio: '/audio/grade1/pattern/english/Pattern-Second-Line3.mp3'
                },
                {
                    text: 'Yes! that is the pattern piece', 
                    audio: '/audio/grade1/pattern/english/Pattern-Second-Line4.mp3'
                },
            ]},  
        ]
    },


    prediction: {
        blocks: [{ id: 'default', lines: [
            {
                text:'Here’s another pattern.',
                audio: '/audio/grade1/pattern/english/Pattern-Second-Line1.mp3'
            },
            {
                text:'Circle...Square...Circle...Square... And then Circle,',
                audio: '/audio/grade1/pattern/english/Pattern-Prediction-Line2.mp3'
            },
            {
                text: 'What comes next?', 
                audio: '/audio/grade1/pattern/english/Pattern-Prediction-Line3.mp3'
            },
            {
                text: 'That’s right Square is the next!', 
                audio: '/audio/grade1/pattern/english/Pattern-Prediction-Line4.mp3'
            }
        ]}]
    },


    interactivity: {
        order: ['intro', 'patternPieceQuestion', 'missingShapeQuestion'],
        blocks: [
            {id: 'intro', lines: [
                {
                text: 'Now, let’s have a fun game, finding the right shape and pattern piece to complete the pattern!', 
                audio: '/audio/grade1/pattern/english/interactivity/Pattern-Interactivity-Line1.mp3'
                },
            ]},

            {
                id: 'patternPieceQuestion', 
                lines: [
                {
                    text: 'Find the patter piece to complete the pattern!', 
                    audio: '/audio/grade1/pattern/english/interactivity/Pattern-Interactivity-Line2.mp3'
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
                        img_highlighted: '/images/grade1/lessons/geometryMeasurement/pattern/pattern-question1-choice3-highlighted.png', 
                        isCorrect: false
                    }
                ],
                correct: "triangleSquare",
                feedback: {
                    correct: {
                        text: "Correct! That’s the pattern piece!", 
                        audio: '/audio/grade1/pattern/english/interactivity/Pattern-Interactivity-Correct1.mp3'
                    },
                    hints:{
                        text: [
                            "Great try! Remember, the pattern piece is the part that repeats again and again. Let's look at the sequence carefully!",
                            "Nice effort! Look for the two shapes that keep repeating in the same order. You can do this!",
                            "You're thinking hard! The pattern goes triangle then square, then triangle then square. Which choice matches this repeating piece?",
                            "Great persistence! The pattern piece is triangle then square, just like we learned about repeating sequences. You'll get the next one!"
                        ],
                        audio: [
                            '/audio/grade1/pattern/english/interactivity/pattern-piece-hint1.mp3', 
                            '/audio/grade1/pattern/english/interactivity/pattern-piece-hint2.mp3',
                            '/audio/grade1/pattern/english/interactivity/pattern-piece-hint3.mp3',
                            '/audio/grade1/pattern/english/interactivity/pattern-piece-hint4.mp3'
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
                    text: 'Find the missing shape to complete the pattern!', 
                    audio: '/audio/grade1/pattern/english/interactivity/Pattern-Interactivity-Line3.mp3'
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
                            text: "Very good! That’s the missing shape!", 
                            audio: '/audio/grade1/pattern/english/interactivity/Pattern-Interactivity-Correct2.mp3'
                        },
                        hints:{
                            text: [
                                "Good attempt! Remember our circle-square pattern? Look for what shape should come next in the repeating sequence!",
                                "Nice thinking! The pattern goes circle then triangle, then circle then... what comes after circle? You've got this!",
                                "You're working hard! Look at the pattern - it alternates between circle and triangle. Which shape should follow the circle?",
                                "Great effort! The missing shape is triangle, because the pattern repeats circle then triangle. You're becoming a pattern expert!"
                            ],
                            audio: [
                                '/audio/grade1/pattern/english/interactivity/pattern-missingShape-hint1.mp3', 
                                '/audio/grade1/pattern/english/interactivity/pattern-missingShape-hint2.mp3',
                                '/audio/grade1/pattern/english/interactivity/pattern-missingShape-hint3.mp3',
                                '/audio/grade1/pattern/english/interactivity/pattern-missingShape-hint4.mp3'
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
            text: 'Great Job! Now can you help me guess the missing shapes to complete the pattern? I believe you can figure it out!', 
            audio: '/audio/grade1/pattern/english/pattern-assessment-eng.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }





  



}