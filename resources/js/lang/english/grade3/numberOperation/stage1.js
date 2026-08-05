export default{
    intro: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Hello math explorers! Welcome to our multiplication adventure!",
                        audio: "/audio/grade3/multiplication-intermediate/english/multiplication-intro-1.mp3"
                    },
                    {
                        text: "Today we will discover powerful properties that make multiplication easier: commutative, distributive, and associative!",
                        audio: "/audio/grade3/multiplication-intermediate/english/multiplication-intro-2.mp3"
                    }
                ]
            }
        ]
    },


    multiplicationReview: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "First let's review how powerful the multiplication is",
                        audio: "/audio/grade3/multiplication-intermediate/english/multiplication-review/line1.mp3"
                    },
                    {
                        text:'Look at this frame with 7 trays, and each tray has 6 sandwiches.',
                        audio: "/audio/grade3/multiplication-intermediate/english/multiplication-review/line2.mp3"
                    },
                    {
                        text:'Instead of counting them one by one, let’s use multiplication: 7 × 6.',
                        audio: "/audio/grade3/multiplication-intermediate/english/multiplication-review/line3.mp3"
                    },
                    {
                        text:'We can think of it as 6 + 6 + 6 + 6 + 6 + 6 + 6 = 42.',
                        audio: "/audio/grade3/multiplication-intermediate/english/multiplication-review/line4.mp3"
                    },
                    {
                        text:'So, 7 × 6 = 42! See how multiplication saves time?',
                        audio: "/audio/grade3/multiplication-intermediate/english/multiplication-review/line5.mp3"
                    },
                ]
            }
        ]
    },

    commutativeProperty: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Remember our friend, the Commutative Property? Let's review! It says we can swap the order of numbers and get the same product.",
                        audio: "/audio/grade3/multiplication-intermediate/english/commutative-property/line1.mp3"
                    },
                    {
                        text: "So if 6 × 7 = 42, then 7 × 6 also equals 42!",
                        audio: "/audio/grade3/multiplication-intermediate/english/commutative-property/line2.mp3"
                    },
                    {
                        text: "If 8 × 9 = 72, then 9 × 8 also equals 72!",
                        audio: "/audio/grade3/multiplication-intermediate/english/commutative-property/line3.mp3"
                    },
                    {
                        text: "This property is super helpful when memorizing facts. You only need to learn half!",
                        audio: "/audio/grade3/multiplication-intermediate/english/commutative-property/line4.mp3"
                    },
                ]
            }
        ]
    },


    distributiveProperty: {                     // scene with sub-scenes
        order: ['intro','firstExample','secondExample'],    //sub-scene order
        blocks: [
            { id: 'intro', lines: [
                {
                    text: "Get ready for a new superpower: the Distributive Property!",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line1.mp3"
                },
                {
                    text: "This helps us break big problems into smaller, easier ones.",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line2.mp3"
                },
            ]},
            { id: 'firstExample', lines: [
                {
                    text:"Let's solve 6 × 15. ",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line3.mp3"
                },
                {
                    text:"Fifteen is big, but we can split it! We say 15 = 10 + 5.",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line4.mp3"
                },
                {
                    text:"So we can do: 6 × 10 = 60, and 6 × 5 = 30.",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line5.mp3"
                },
                {
                    text:'Now add them together: 60 + 30 = 90.',
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line6.mp3"
                },
                {
                    text:"So 6 × 15 = 90! We distributed the 6 to both 10 and 5.",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line7.mp3"
                },
            ]},

            { id: 'secondExample', lines: [
                {
                    text: "Let's try another: 8 × 14. Split 14 into 10 and 4.",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line8.mp3"
                },
                {
                    text:" 8 × 10 = 80, and 8 × 4 = 32.",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line9.mp3"
                },
                {
                    text:"Then add: 80 + 32 = 112.",
                    audio: "/audio/grade3/multiplication-intermediate/english/distributive-property/line10.mp3"
                },
                {
                    text:"So 8 × 14 = 112. The distributive property makes hard problems easy!",
                    audio: "/audio/grade3/multiplication-intermediate/english//distributive-property/line11.mp3"
                }
            ]},
        ]
    },


    associativeProperty: {                     // scene with sub-scenes
        order: ['intro','firstExample','secondExample'],    //sub-scene order
        blocks: [
            { id: 'intro', lines: [
                {
                    text: "Now for our third superpower: the Associative Property!",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line1.mp3"
                },
                {
                    text: "This is about how we GROUP numbers when we multiply three factors.",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line2.mp3"
                },
            ]},
            { id: 'firstExample', lines: [
                {
                    text:"Look at 3 × 4 × 5. We can group them in different ways!",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line3.mp3"
                },
                {
                    text:"The first way is: (3 × 4) × 5 = 12 × 5 = 60.",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line4.mp3"
                },
                {
                    text:"And then second way is: 3 × (4 × 5) = 3 × 20 = 60.",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line5.mp3"
                },
                {
                    text:"Same answer! The grouping doesn't change the product.",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line6.mp3"
                }
            ]},

            { id: 'secondExample', lines: [
                {
                    text: "Let's try with 2 × 7 × 5.",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line7.mp3"
                },
                {
                    text:"Again the first way is: (2 × 7) × 5 = 14 × 5 = 70.",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line8.mp3"
                },
                {
                    text:"And the second way is: 2 × (7 × 5) = 2 × 35 = 70",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line9.mp3"
                },
                {
                    text:"See? You can choose the grouping that makes the math easiest!",
                    audio: "/audio/grade3/multiplication-intermediate/english/associative-property/line10.mp3"
                }
            ]},
        ]
    },



    interactivity: {
        order: ['intro', 'distributivePropertyQuestion', 'associativePropertyQuestion'],
        blocks: [
            {
            id: 'intro', 
            lines: [
                {
                    text: "Fantastic! You've learned so many multiplication superpowers! Now let's practice with some challenges.", 
                    audio: "/audio/grade3/multiplication-intermediate/english/interactivity-intro.mp3"
                },
            ]
            },
            {
            id: 'distributivePropertyQuestion', 
                lines: [
                    {
                        text: "Let's use the distributive property! How would you solve 5 × 12? Hint: Break 12 into 10 and 2.", 
                        audio: "/audio/grade3/multiplication-intermediate/english/interactivity/distributive-property/distributiveProperty-question.mp3"
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'choice1', 
                        img:'/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/choice1.png', 
                        img_highlighted: '/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/choice1-highlighted.png', 
                        isCorrect: true
                    },
                    {
                        key:'choice2',
                        img:'/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/choice2.png', 
                        img_highlighted: '/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'choice3', 
                        img:'/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/choice3.png', 
                        img_highlighted: '/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/choice3-highlighted.png', 
                        isCorrect: false
                    }
                    ],
                    correct: "choice1",
                    feedback: {
                    correct: {
                        text: "Perfect! 5 × 10 = 50 and 5 × 2 = 10. 50 + 10 = 60! You distributed like a pro!", 
                        audio: "/audio/grade3/multiplication-intermediate/english/interactivity/distributive-property/distributiveProperty-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Great attempt! Remember to break the big number into tens and ones. Let's try again!",
                            "Nice effort! Split 12 into 10 and 2, then multiply 5 by each part. You've got this!",
                            "You're thinking hard! 5 × 10 = 50 and 5 × 2 = 10 Then add them together!",
                            " Great persistence! 5 × 10 = 50, 5 × 2 = 10, and 50 + 10 = 60. You're getting the next question!"
                        ],
                        audio: [
                            "/audio/grade3/multiplication-intermediate/english/interactivity/distributive-property/hint1.mp3", 
                            "/audio/grade3/multiplication-intermediate/english/interactivity/distributive-property/hint2.mp3",
                            "/audio/grade3/multiplication-intermediate/english/interactivity/distributive-property/hint3.mp3",
                            "/audio/grade3/multiplication-intermediate/english/interactivity/distributive-property/hint4.mp3",
                        ],
                        img: [
                            '',
                            '/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/hint2.png',
                            '/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/hint3.png',
                            '/images/grade3/lessons/multiplication-intermediate/interactivity/distributive-question/hint4.png',
                        ]
                    },
                    }
                }
            },
            {
            id: 'associativePropertyQuestion', 
                lines: [
                    {
                    text: "Time for the associative property! Which grouping makes 4 × 5 × 2 easiest to solve?", 
                    audio: "/audio/grade3/multiplication-intermediate/english/interactivity/associative-property/associativeProperty-question.mp3"
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'choice1', 
                        img:'/images/grade3/lessons/multiplication-intermediate/interactivity/associative-question/choice1.png', 
                        img_highlighted: '/images/grade3/lessons/multiplication-intermediate/interactivity/associative-question/choice1-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'choice2',
                        img:'/images/grade3/lessons/multiplication-intermediate/interactivity/associative-question/choice2.png', 
                        img_highlighted: '/images/grade3/lessons/multiplication-intermediate/interactivity/associative-question/choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'choice3', 
                        img:'/images/grade3/lessons/multiplication-intermediate/interactivity/associative-question/choice3.png', 
                        img_highlighted: '/images/grade3/lessons/multiplication-intermediate/interactivity/associative-question/choice3-highlighted.png', 
                        isCorrect: true
                    }
                    ],
                    correct: "choice3",
                    feedback: {
                    correct: {
                        text: "Wonderful! 4 × (5 × 2) = 4 × 10 = 40 is the easiest way! You grouped them smartly!", 
                        audio: "/audio/grade3/multiplication-intermediate/english/interactivity/associative-property/associativeProperty-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Good try! Look for numbers that multiply to make 10 or other easy numbers. Let's think again!",
                            "Nice thinking! 5 × 2 = 10, and multiplying by 10 is easy. Which grouping gives us that?",
                            "You're working hard! second option gives us 5 × 2 first, which equals 10. Then 4 × 10 is easy!",
                            "Great effort! The easiest way is 4 × (5 × 2) because 5 × 2 = 10, and 4 × 10 = 40. You will get this next time!"
                        ],
                        audio: [
                           "/audio/grade3/multiplication-intermediate/english/interactivity/associative-property/hint1",
                           "/audio/grade3/multiplication-intermediate/english/interactivity/associative-property/hint2",
                           "/audio/grade3/multiplication-intermediate/english/interactivity/associative-property/hint3",
                           "/audio/grade3/multiplication-intermediate/english/interactivity/associative-property/hint4",
                        ],
                        img: [
                            
                        ]
                    },
                    }
                }
            },
        ]
    },


    assessment: {
        intro: {
        text: "Amazing! You've learned how the commutative, distributive, and associative properties make multiplication easier. Now let's see you put them into action. Ready to show what you've learned? I know you can do it!", 
        audio: '/audio/grade3/multiplication-intermediate/english/assessment-intro.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }







}