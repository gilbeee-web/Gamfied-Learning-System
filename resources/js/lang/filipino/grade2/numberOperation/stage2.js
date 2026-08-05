export default{
    
    intro: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Hello friends! Today, tuklasin natin ang kahanga-hangang mundo ng division!",
                        audio: "/audio/grade2/division/filipino/division-intro-1.mp3"
                    },
                    {
                        text: "Ang division ay tungkol sa patas na paghahati at paggawa ng equal groups.",
                        audio: "/audio/grade2/division/filipino/division-intro-2.mp3"
                    },
                    {
                        text: "Matututuhan natin ang dalawang paraan para maintindihan ang division: equal sharing at repeated subtraction!",
                        audio: "/audio/grade2/division/filipino/division-intro-3.mp3"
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
                        text: "Magsimula tayo sa Equal Sharing! Para itong pag-share ng pagkain sa mga kaibigan.", //highlight NPC
                        audio: "/audio/grade2/division/filipino/equal-sharing/line1.mp3"
                    },
                    {
                        text: "Mayroon akong 12 cookies at 3 friends. Gusto ko itong hatiin nang pantay.",
                        audio: "/audio/grade2/division/filipino/equal-sharing/line2.mp3"
                    },
                    {
                        text: "Magbigay tayo ng cookies sa bawat kaibigan",
                        audio: "/audio/grade2/division/filipino/equal-sharing/line3.mp3"
                    },
                    {
                        text: "4 cookies para kay Marlo, 4 cookies para kay Karlo, at 4 cookies para kay Kiyo.",
                        audio: "/audio/grade2/division/filipino/equal-sharing/line4.mp3"
                    },
                    {
                        text: "Ngayon, bawat kaibigan ay may 4 cookies. Pantay-pantay!",
                        audio: "/audio/grade2/division/filipino/equal-sharing/line5.mp3"
                    },
                    {
                        text: "Maaari natin itong isulat bilang: 12 ÷ 3 = 4.",
                        audio: "/audio/grade2/division/filipino/equal-sharing/line6.mp3"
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
                        text: "Ngayon naman, alamin natin ang Repeated Subtraction! Paulit-ulit tayong nagbabawas ng parehong numero.", //highlight NPC
                        audio: "/audio/grade2/division/filipino/repeated-subtraction/line1.mp3"
                    },
                    {
                        text: "Isipin mong may 20 cupcakes ako, at ilalagay ko ang mga ito sa trays, 5 cupcakes bawat tray.",
                        audio: "/audio/grade2/division/filipino/repeated-subtraction/line2.mp3"
                    },
                    {
                        text: "Start with 20. Subtract 5: 20 − 5 = 15 (that’s 1 tray filled).",
                        audio: "/audio/grade2/division/filipino/repeated-subtraction/line3.mp3"
                    },
                    {
                        text: "Subtract 5 again: 15 − 5 = 10 (that’s 2 trays filled)",
                        audio: "/audio/grade2/division/filipino/repeated-subtraction/line4.mp3"
                    },
                    {
                        text: "Subtract 5 again: 10 − 5 = 5 (that’s 3 trays filled)",
                        audio: "/audio/grade2/division/filipino/repeated-subtraction/line5.mp3"
                    },
                    {
                        text: "Subtract 5 again: 5 − 5 = 0 (that’s 4 trays filled).",
                        audio: "/audio/grade2/division/filipino/repeated-subtraction/line6.mp3"
                    },
                    {
                        text: "Nakapagbawas tayo ng 5 nang 4 na beses! Kaya 20 ÷ 5 = 4.",
                        audio: "/audio/grade2/division/filipino/repeated-subtraction/line7.mp3"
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
                text: "Amazing! Natutunan mo ang dalawang paraan para maintindihan ang division! Ngayon, mag-practice tayo ng pagpili ng tamang method para sa bawat sitwasyon.", 
                audio: "/audio/grade2/division/filipino/interactivity-intro.mp3"
                },
            ]
            },
            {
            id: 'equalSharing', 
                lines: [
                    {
                        text: "Mayroon kang 8 cupcakes para i-share equally sa 2 friends. Ilang cupcakes ang makukuha ng bawat isa?", 
                        audio: "/audio/grade2/division/filipino/interactivity/equalSharing_question/equalSharing-question.mp3"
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
                        text: "Great job! 8 ÷ 2 = 4. Bawat kaibigan ay may 4 cupcakes.", 
                        audio: "/audio/grade2/division/filipino/interactivity/equalSharing_question/equalSharing-correct.mp3"
                    },

                    hints: {
                        text: [
                            "Good try! Tandaan, equal sharing ay ibig sabihin pantay ang makukuha ng lahat. Subukan ulit!",
                            "Nice thinking! Simulan sa 8 cupcakes at bigyan ng isa bawat friend hanggang maubos. Ilan ang mauuwi nila?",
                            "You're working hard! I-share natin: 8 cupcakes, 2 friends. Kung bibigay tayo ng isa bawat round, ilang makukuha nila?",
                            "Great effort! Ang sagot ay 4, 8 ÷ 2 = 4. Kaya mo ang susunod!"
                        ],
                        audio: [
                            "/audio/grade2/division/filipino/interactivity/equalSharing_question/hint1.mp3", 
                            "/audio/grade2/division/filipino/interactivity/equalSharing_question/hint2.mp3", 
                            "/audio/grade2/division/filipino/interactivity/equalSharing_question/hint3.mp3", 
                            "/audio/grade2/division/filipino/interactivity/equalSharing_question/hint4.mp3", 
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
                        text: "May 9 donuts ang isang baker. Nilalagay niya ito sa trays na 3 donuts bawat isa. Ilang trays ang mapu-filled? Gamitin ang repeated subtraction!", 
                        audio: "/audio/grade2/division/filipino/interactivity/repeatedSubtraction_question/repeatedSubtraction-question.mp3", 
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
                        audio: "/audio/grade2/division/filipino/interactivity/repeatedSubtraction_question/repeatedSubtraction-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Great attempt! Simulan sa 9 at mag-subtract ng 3 hanggang maging 0. Ilang beses kang nagbawas?",
                            "Nice effort! 9 - 3 = 6, tapos 6 - 3 = 3, tapos… ituloy lang! Bilangin ang subtractions!",
                            "You're thinking hard! Bawat bawas ng 3 ay isang tray. Ilang beses mo kayang mag-subtract ng 3 mula 9?",
                            "Nice try! Kailangan mong mag-subtract ng 3 mula 9 nang 3 beses. Kaya mo ‘yan next time!"
                        ],
                        audio: [
                           "/audio/grade2/division/filipino/interactivity/repeatedSubtraction_question/hint1.mp3",
                           "/audio/grade2/division/filipino/interactivity/repeatedSubtraction_question/hint2.mp3",
                           "/audio/grade2/division/filipino/interactivity/repeatedSubtraction_question/hint3.mp3",
                           "/audio/grade2/division/filipino/interactivity/repeatedSubtraction_question/hint4.mp3",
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
            text: "Wow! Natutunan mo ang division superpowers! Tingnan natin kung paano mo magagamit ang powers na ‘yan — kaya mo ‘yan!", 
            audio: '/audio/grade2/division/filipino/assessment-intro.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }






}