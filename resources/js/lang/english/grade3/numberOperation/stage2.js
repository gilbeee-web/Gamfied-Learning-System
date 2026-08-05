export default{
    intro: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Hello, friends! Today, we’re going on a Fraction Adventure!",
                        audio: "/audio/grade3/fractions/english/intro-1.mp3"
                    },
                    {
                        text: "Fractions help us show parts of a whole. Whenever something is divided into equal pieces, we can use fractions to describe how many pieces we have!",
                        audio: "/audio/grade3/fractions/english/intro-2.mp3"
                    }
                ]
            }
        ]
    },


    fractionParts: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Let’s read a fraction! A fraction has two numbers.",
                        audio: "/audio/grade3/fractions/english/fractionParts/line1.mp3"
                    },
                    {
                        text: "The top number — called the numerator. It tells us how many parts we HAVE.",
                        audio: "/audio/grade3/fractions/english/fractionParts/line2.mp3"
                    },
                    {
                        text: "And the bottom number -- called the denominator. It tells us how many equal parts the whole is divided into.",
                        audio: "/audio/grade3/fractions/english/fractionParts/line3.mp3"
                    },
                    {
                        text: "Now lets take a look in this pizza. If i cut this into 4 equal slices. That means the denominator is 4.",
                        audio: "/audio/grade3/fractions/english/fractionParts/line4.mp3"
                    },
                    {
                        text: "Now… if I took away 1 slice of the pizza, how many slices are left?",
                        audio: "/audio/grade3/fractions/english/fractionParts/line5.mp3"
                    },
                    {
                        text: "Three! That's is our numerator the slices or parts we have.",
                        audio: "/audio/grade3/fractions/english/fractionParts/line6.mp3"
                    },

                ]
            }
        ]
    },


    fractionExample: {                     // scene with sub-scenes
        order: ['oneHalf','oneFourth', 'oneWhole'],    //sub-scene order
        blocks: [
            { id: 'oneHalf', lines: [
                {
                    text: "Let’s start with an easy one—1/2! ",
                    audio: "/audio/grade3/fractions/english/fractionExample/oneHalf-1.mp3"
                },
                {
                    text: "If I cut a pizza into 2 equal parts, each part is one-half.",
                    audio: "/audio/grade3/fractions/english/fractionExample/oneHalf-2.mp3"
                },
                {
                    text: "If I take 1 of the 2 pieces, that’s also 1/2.",
                    audio: "/audio/grade3/fractions/english/fractionExample/oneHalf-3.mp3"
                }
            ]},

            { id: 'oneFourth', lines: [
               {
                    text: "Now let’s try one-fourth or 1/4!",
                    audio: "/audio/grade3/fractions/english/fractionExample/oneFourth-1.mp3"
                },
                {
                    text: "If we cut a cake into 4 equal pieces, each piece is 1/4.",
                    audio: "/audio/grade3/fractions/english/fractionExample/oneFourth-2.mp3"
                },
                {
                    text: "More parts means smaller pieces, so fourths are smaller than halves.",
                    audio: "/audio/grade3/fractions/english/fractionExample/oneFourth-3.mp3"
                }
            ]},

            { id: 'oneWhole', lines: [
                {
                    text: "Sometimes a fraction equals one whole.",
                    audio: "/audio/grade3/fractions/english/fractionExample/oneWhole-1.mp3"
                },
                {
                    text: "When the numerator and denominator are the same, you have all the parts.",
                    audio: "/audio/grade3/fractions/english/fractionExample/oneWhole-2.mp3"
                }
            ]},
        ]
    },


    interactivity: {
        order: ['intro', 'oneHalfQuestion', 'oneFourthQuestion'],
        blocks: [
            {
            id: 'intro', 
            lines: [
                {
                    text: "Amazing! You have learned how fraction works, now lets practice our new number skills!", 
                    audio: "/audio/grade3/fractions/english/interactivity-intro.mp3"
                },
            ]
            },
            {
            id: 'oneHalfQuestion', 
                lines: [
                    {
                        text: "If a pizza is cut into 2 equal slices, and you eat 1 slice, what fraction did you eat?", 
                        audio: "/audio/grade3/fractions/english/interactivity/oneHalf-question/oneHalfQuestion.mp3"
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'choice1', 
                        img:'/images/grade3/lessons/fractions/interactivity/oneHalf-question/choice1.png', 
                        img_highlighted: '/images/grade3/lessons/fractions/interactivity/oneHalf-question/choice1-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'choice2',
                        img:'/images/grade3/lessons/fractions/interactivity/oneHalf-question/choice2.png', 
                        img_highlighted: '/images/grade3/lessons/fractions/interactivity/oneHalf-question/choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'choice3', 
                        img:'/images/grade3/lessons/fractions/interactivity/oneHalf-question/choice3.png', 
                        img_highlighted: '/images/grade3/lessons/fractions/interactivity/oneHalf-question/choice3-highlighted.png', 
                        isCorrect: true
                    }
                    ],
                    correct: "choice3",
                    feedback: {
                    correct: {
                        text: "Great job! Eating 1 out of 2 pieces is 1/2!", 
                        audio: "/audio/grade3/fractions/english/interactivity/oneHalf-question/oneHalfQuestion-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Nice try! remember half means the whole is divided into 2 equal parts. Let's try again!",
                            "Great effort! Think of 1 slice out of 2 total! Let's find the answer together!",
                            "Nice attempt! Earlier we said 1 part eaten out of 2 parts total—what is that? Keep trying!",
                            "Great persistence! The answer is 1/2, ready to answer the next question!"
                        ],
                        audio: [
                            "/audio/grade3/fractions/english/interactivity/oneHalf-question/hint1.mp3", 
                            "/audio/grade3/fractions/english/interactivity/oneHalf-question/hint2.mp3",
                            "/audio/grade3/fractions/english/interactivity/oneHalf-question/hint3.mp3",
                            "/audio/grade3/fractions/english/interactivity/oneHalf-question/hint4.mp3",
                        ],
                        img: [

                        ]
                    },
                    }
                }
            },
            {
            id: 'oneFourthQuestion', 
                lines: [
                    {
                    text: "If a cake is cut into 4 equal pieces, and you take 1 piece, what fraction do you have?", 
                    audio: "/audio/grade3/fractions/english/interactivity/oneFourth-question/oneFourthQuestion.mp3"
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'choice1', 
                        img:'/images/grade3/lessons/fractions/interactivity/oneFourth-question/choice1.png', 
                        img_highlighted: '/images/grade3/lessons/fractions/interactivity/oneFourth-question/choice1-highlighted.png', 
                        isCorrect: true
                    },
                    {
                        key:'choice2',
                        img:'/images/grade3/lessons/fractions/interactivity/oneFourth-question/choice2.png', 
                        img_highlighted: '/images/grade3/lessons/fractions/interactivity/oneFourth-question/choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'choice3', 
                        img:'/images/grade3/lessons/fractions/interactivity/oneFourth-question/choice3.png', 
                        img_highlighted: '/images/grade3/lessons/fractions/interactivity/oneFourth-question/choice3-highlighted.png', 
                        isCorrect: false
                    }
                    ],
                    correct: "choice1",
                    feedback: {
                    correct: {
                        text: "Yes! Taking 1 out of 4 equal pieces is 1/4!", 
                        audio: "/audio/grade3/fractions/english/interactivity/oneFourth-question/oneFourthQuestion-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Good try! Think about the number of equal cake pieces, let's try again!",
                            "Nice thinking! 1 out of 4 means one-fourth! you can do it!",
                            "Great effort! Remember: a bigger denominator means smaller slices. Keep trying!",
                            "You're close! 1 piece from 4 total is 1/4. you can answer it next time!"
                        ],
                        audio: [
                           "/audio/grade3/fractions/english/interactivity/oneFourth-question/hint1.mp3",
                           "/audio/grade3/fractions/english/interactivity/oneFourth-question/hint2.mp3",
                           "/audio/grade3/fractions/english/interactivity/oneFourth-question/hint3.mp3",
                           "/audio/grade3/fractions/english/interactivity/oneFourth-question/hint4.mp3",
                         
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
        text: "Amazing! You've become fraction expert. Now let's see you put them into action. Ready to show what you've learned? I know you can do it!", 
        audio: '/audio/grade3/fractions/english/assessment-intro.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }



}