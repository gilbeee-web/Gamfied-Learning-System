export default{
    
    intro: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Hello friends! Today we're going to explore the wonderful world of division!",
                        audio: "/audio/grade2/division/english/division-intro-1.mp3"
                    },
                    {
                        text: "Division is all about sharing fairly and making equal groups.",
                        audio: "/audio/grade2/division/english/division-intro-2.mp3"
                    },
                    {
                        text: "We'll learn two super ways to understand division: equal sharing and repeated subtraction!",
                        audio: "/audio/grade2/division/english/division-intro-3.mp3"
                    }
                ]
            }
        ]
    },



    equalSharing: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Let's start with Equal Sharing! This is like sharing foods with friends.", //highlight NPC
                        audio: "/audio/grade2/division/english/equal-sharing/line1.mp3"
                    },
                    {
                        text: " I have 12 cookies and 3 friends. I want to share them equally.",
                        audio: "/audio/grade2/division/english/equal-sharing/line2.mp3"
                    },
                    {
                        text: "Let's give cookies to each friend",
                        audio: "/audio/grade2/division/english/equal-sharing/line3.mp3"
                    },
                    {
                        text: "4 cookies for marlo, 4 cookies for karlo and 4 cookies for kiyo",
                        audio: "/audio/grade2/division/english/equal-sharing/line4.mp3"
                    },
                    {
                        text: "Now each friend has 4 cookies. That's fair!",
                        audio: "/audio/grade2/division/english/equal-sharing/line5.mp3"
                    },
                    {
                        text: "We can write this as: 12 ÷ 3 = 4.",
                        audio: "/audio/grade2/division/english/equal-sharing/line6.mp3"
                    }
                ]
            }
        ]
    },


    
    repeatedSubtraction: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Now let's learn Repeated Subtraction! We subtract the same number again and again.", //highlight NPC
                        audio: "/audio/grade2/division/english/repeated-subtraction/line1.mp3"
                    },
                    {
                        text: "Imagine I have 20 cupcakes, and I place them on trays, with 5 cupcakes on each tray.",
                        audio: "/audio/grade2/division/english/repeated-subtraction/line2.mp3"
                    },
                    {
                        text: "Start with 20. Subtract 5: 20 − 5 = 15 (that’s 1 tray filled).",
                        audio: "/audio/grade2/division/english/repeated-subtraction/line3.mp3"
                    },
                    {
                        text: "Subtract 5 again: 15 − 5 = 10 (that’s 2 trays filled)",
                        audio: "/audio/grade2/division/english/repeated-subtraction/line4.mp3"
                    },
                    {
                        text: "Subtract 5 again: 10 − 5 = 5 (that’s 3 trays filled)",
                        audio: "/audio/grade2/division/english/repeated-subtraction/line5.mp3"
                    },
                    {
                        text: "Subtract 5 again: 5 − 5 = 0 (that’s 4 trays filled).",
                        audio: "/audio/grade2/division/english/repeated-subtraction/line6.mp3"
                    },
                    {
                        text: "We subtracted 5 four times! So 20 ÷ 5 = 4.",
                        audio: "/audio/grade2/division/english/repeated-subtraction/line7.mp3"
                    }
                ]
            }
        ]
    },








    interactivity: {
        order: ['intro', 'equalSharing', 'repeatedSubtraction'],
        blocks: [
            {
            id: 'intro', 
            lines: [
                {
                text: "Amazing! You've learned two powerful ways to understand division! Now let's practice choosing the right method for each situation.", 
                audio: "/audio/grade2/division/english/interactivity-intro.mp3"
                },
            ]
            },
            {
            id: 'equalSharing', 
                lines: [
                    {
                        text: "You have 8 cupcakes to share equally among 2 friends. How many cupcakes does each friend get?", 
                        audio: "/audio/grade2/division/english/interactivity/equalSharing_question/equalSharing-question.mp3"
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'choice1', 
                        img:'/images/grade2/lessons/division/interactivity/equalSharingQuestion/choice1.png', 
                        img_highlighted: '/images/grade2/lessons/division/interactivity/equalSharingQuestion/choice1-highlighted.png', 
                        isCorrect: true
                    },
                    {
                        key:'choice2',
                        img:'/images/grade2/lessons/division/interactivity/equalSharingQuestion/choice2.png', 
                        img_highlighted: '/images/grade2/lessons/division/interactivity/equalSharingQuestion/choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'choice3', 
                        img:'/images/grade2/lessons/division/interactivity/equalSharingQuestion/choice3.png', 
                        img_highlighted: '/images/grade2/lessons/division/interactivity/equalSharingQuestion/choice3-highlighted.png', 
                        isCorrect: false
                    }
                    ],
                    correct: "choice1",
                    feedback: {
                    correct: {
                        text: "Great job! 8 ÷ 2 = 4. Each friend gets 4 cupcakes.", 
                        audio: "/audio/grade2/division/english/interactivity/equalSharing_question/equalSharing-correct.mp3"
                    },

                    hints: {
                        text: [
                            "Good try! Remember, equal sharing means everyone gets the same amount. Let's try again!",
                            "Nice thinking! Start with 8 cupcakes and give one to each friend until they're gone. How many does each get?",
                            "You're working hard! Let's share: 8 cupcakes, 2 friends. If we give 1 each time around, how many will each have?",
                            "Great effort! The answer is 4, 8 ÷ 2 = 4. You will get the next question!"
                        ],
                        audio: [
                            "/audio/grade2/division/english/interactivity/equalSharing_question/hint1.mp3", 
                            "/audio/grade2/division/english/interactivity/equalSharing_question/hint2.mp3", 
                            "/audio/grade2/division/english/interactivity/equalSharing_question/hint3.mp3", 
                            "/audio/grade2/division/english/interactivity/equalSharing_question/hint4.mp3", 
                        ],
                        img: [
                           
                        ]
                    },

                    }
                }
            },
            {
            id: 'repeatedSubtraction', 
                lines: [
                    {
                        text: "A baker has 9 donuts. He puts them on trays that hold 3 donuts each. How many trays does he fill? Use repeated subtraction!", 
                        audio: "/audio/grade2/division/english/interactivity/repeatedSubtraction_question/repeatedSubtraction-question.mp3", 
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'three', 
                        img:'/images/grade2/lessons/division/interactivity/repeated-subtraction/choice1.png', 
                        img_highlighted: '/images/grade2/lessons/division/interactivity/repeated-subtraction/choice1-highlighted.png', 
                        isCorrect: true
                    },
                    {
                        key:'seven',
                        img:'/images/grade2/lessons/division/interactivity/repeated-subtraction/choice2.png', 
                        img_highlighted: '/images/grade2/lessons/division/interactivity/repeated-subtraction/choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'twelve', 
                        img:'/images/grade2/lessons/division/interactivity/repeated-subtraction/choice3.png', 
                        img_highlighted: '/images/grade2/lessons/division/interactivity/repeated-subtraction/choice3-highlighted.png', 
                        isCorrect: false
                    }
                    ],
                    correct: "three",
                    feedback: {
                    correct: {
                        text: "9 - 3 = 6 (1 tray), 6 - 3 = 3 (2 trays), 3 - 3 = 0 (3 trays). So 3 trays, very good!", 
                        audio: "/audio/grade2/division/english/interactivity/repeatedSubtraction_question/repeatedSubtraction-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Great attempt! Start with 9 and keep subtracting 3 until you reach 0. How many times did you subtract?",
                            "Nice effort! 9 - 3 = 6, then 6 - 3 = 12, then... keep going! Count the subtractions!",
                            "You're thinking hard! Each subtraction of 3 represents one tray of donuts. How many times can you subtract 3 from 9?",
                            "Nice try! You need to subtract 3 from 9 a total of 3 times to use all the donuts. You can answer it next time!"
                        ],
                        audio: [
                           "/audio/grade2/division/english/interactivity/repeatedSubtraction_question/hint1.mp3",
                           "/audio/grade2/division/english/interactivity/repeatedSubtraction_question/hint2.mp3",
                           "/audio/grade2/division/english/interactivity/repeatedSubtraction_question/hint3.mp3",
                           "/audio/grade2/division/english/interactivity/repeatedSubtraction_question/hint4.mp3",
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
            text: "Wow, you have learned division super powers! Let's see how you can apply those powers, you can do it!", 
            audio: '/audio/grade2/division/english/assessment-intro.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }






}