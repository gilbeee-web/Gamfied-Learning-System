export default {

    intro: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Hello friends! Welcome back to math time! Today we will discover the amazing world of multiplication.",
                        audio: "/audio/grade2/multiplication/english/multiplication-Intro-1.mp3"
                    },
                    {
                        text: "Multiplication is a fast way to add equal groups together.",
                        audio: "/audio/grade2/multiplication/english/multiplication-Intro-2.mp3"
                    },
                    {
                        text: "We'll learn about two special superpowers of multiplication: the Zero Property and the Commutative Property!",
                        audio: "/audio/grade2/multiplication/english/multiplication-Intro-3.mp3"
                    }
                ]
            }
        ]
    },



    repeatedAdditionDemo: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Let's start by seeing how multiplication connects to something we already know... addition!", //highlight NPC
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line1.mp3"
                    },
                    {
                        text: "When we see 3 groups with 2 cookies in each group, we can add them: 2 + 2 + 2 = 6",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line2.mp3"
                    },
                    {
                        text: "But multiplication gives us a shortcut! Instead of adding again and again, we can multiply.",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line3.mp3"
                    },
                    {
                        text: "There are 3 trays, and each tray has 2 cookies. ",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line4.mp3"
                    },
                    {
                        text: "So we multiply the number of trays by the number of cookies on each tray. Written as 3 x 2.",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line5.mp3"
                    },
                    {
                        text: "3 × 2 also equals 6! It's much faster than adding over and over.",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line6.mp3"
                    },
                    {
                        text: "So, multiplication is just repeated addition. Let's see another one!",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line7.mp3"
                    },
                    {
                        text: " Look! 4 baskets with 3 apples each. That's 3 + 3 + 3 + 3 = 12",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line8.mp3"
                    },
                    {
                        text: " So we will multiply again the number of baskets by the number of apples on each basket.",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line9.mp3"
                    },
                    {
                        text: "Our multiplication shortcut is 4 × 3 = 12. Easy, right?",
                        audio: "/audio/grade2/multiplication/english/repeated-addition/line10.mp3"
                    }
                ]
            }
        ]
    },


    zeroPropertyExample: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Now, let's learn a magical property of multiplication: the Zero Property!",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line1.mp3"
                    },
                    {
                        text: "Imagine you have 5 empty trays. How many cookies are on them? ",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line2.mp3"
                    },
                    {
                        text: "Zero! So, 5 trays × 0 cookies = 0 cookies.",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line3.mp3"
                    },
                    {
                        text: "Now imagine you have 0 trays, and each trays is supposed to have 7 cupcakes. How many cupcakes do you have in total?",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line4.mp3"
                    },
                    {
                        text: "Since there are no trays at all, you still have zero cupcakes!",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line5.mp3"
                    },
                    {
                        text: "So, 0 trays × 7 cupcakes = 0 cupcakes.",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line6.mp3"
                    },
                    {
                        text: "It doesn't matter what the other number is! Any number multiplied by ZERO is always ZERO.",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line7.mp3"
                    },
                    {
                        text: "That's the magic of the Zero Property!",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line8.mp3"
                    },
                    {
                        text: "Let's say it together: Anything times zero is zero!",
                        audio: "/audio/grade2/multiplication/english/zeroProperty/line9.mp3"
                    }
                ]
            }
        ]
    },


    commutativePropertyExample: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Get ready for another multiplication superpower: the Commutative Property!",
                        audio: "/audio/grade2/multiplication/english/commutativeProperty/line1.mp3"
                    },
                    {
                        text: "This is a fancy word that means you can swap the numbers and get the same answer!",
                        audio: "/audio/grade2/multiplication/english/commutativeProperty/line2.mp3"
                    },
                    {
                        text: "Let's use donuts to see this. Here are 2 rows of 4 donuts. That's 2 × 4 = 8.",
                        audio: "/audio/grade2/multiplication/english/commutativeProperty/line3.mp3"
                    },
                    {
                        text: "Now look! It's 4 rows of 2 donuts. That's 4 × 2 = 8. The product is the same! 2 × 6 = 6 × 2.",
                        audio: "/audio/grade2/multiplication/english/commutativeProperty/line4.mp3"
                    },
                    {
                        text: "Let's try with cupcakes! 4 groups of 3 cupcakes is 4 × 3 = 12.",
                        audio: "/audio/grade2/multiplication/english/commutativeProperty/line5.mp3"
                    },
                    {
                        text: "Now it's 3 groups of 4 cupcakes! 3 × 4 = 12.",
                        audio: "/audio/grade2/multiplication/english/commutativeProperty/line6.mp3"
                    },
                    {
                        text: " See? The order doesn't matter! The product stays the same. That's the Commutative Property!",
                        audio: "/audio/grade2/multiplication/english/commutativeProperty/line7.mp3"
                    },
                ]
            }
        ]
    },


    interactivity: {
        order: ['intro', 'repeatedAdditionQuestion', 'zeroPropertyQuestion', 'commutativePropertyQuestion'],
        blocks: [
            {
            id: 'intro', 
            lines: [
                {
                text: "Fantastic learning! Now let's play a game to practice what we've discovered.", 
                audio: "/audio/grade2/multiplication/english/interactivity/multiplication-interactivity-intro.mp3"
                },
            ]
            },
            {
            id: 'repeatedAdditionQuestion', 
                lines: [
                    {
                        text: "Which multiplication sentence matches this picture?", 
                        audio: "/audio/grade2/multiplication/english/interactivity/repeated-addition/repeatedAdditionQuestion.mp3"
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'choice1', 
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/repeated-addition/choice1.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/repeated-addition/choice1-highlighted.png', 
                        isCorrect: true
                    },
                    {
                        key:'choice2',
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/repeated-addition/choice2.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/repeated-addition/choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'choice3', 
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/repeated-addition/choice3.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/repeated-addition/choice3-highlighted.png', 
                        isCorrect: false
                    }
                    ],
                    correct: "choice1",
                    feedback: {
                    correct: {
                        text: "Excellent! 2 groups of 3 is 2 × 3 = 6. You used repeated multiplication perfectly!", 
                        audio: "/audio/grade2/multiplication/english/interactivity/repeated-addition/correct.mp3"
                    },
                    hints: {
                        text: [
                            "Good try! Remember, count how many groups there are, and how many are in each group. Let's try again!",
                            "Nice thinking! The number of groups is one number, and the number in each group is the other. You can do it!",
                            "You're working hard! Let's count together: 3 + 3. That's 2 groups of 3. What's the multiplication sentence?",
                            "Great effort! The correct sentence is 2 × 3. You can answer the next question!"
                        ],
                        audio: [
                            "/audio/grade2/multiplication/english/interactivity/repeated-addition/hint1.mp3", 
                            "/audio/grade2/multiplication/english/interactivity/repeated-addition/hint2.mp3",
                            "/audio/grade2/multiplication/english/interactivity/repeated-addition/hint3.mp3",
                            "/audio/grade2/multiplication/english/interactivity/repeated-addition/hint4.mp3",
                        ],
                        img: [
                           "/images/grade2/lessons/multiplication/interactivity/question1-hint1.png",
                           "/images/grade2/lessons/multiplication/interactivity/question1-hint2.png",
                           "/images/grade2/lessons/multiplication/interactivity/question1-hint3.png",
                           "/images/grade2/lessons/multiplication/interactivity/question1-hint3.png",
                        ]
                    },
                    }
                }
            },
            {
            id: 'zeroPropertyQuestion', 
                lines: [
                    {
                    text: "Ready for some magic? What is 5 × 0?", 
                    audio: "/audio/grade2/multiplication/english/interactivity/zero-property/zeroPropertyQuestion.mp3"
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'five', 
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/zero-property/choice1.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/zero-property/choice1-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'zero',
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/zero-property/choice2.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/zero-property/choice2-highlighted.png', 
                        isCorrect: true
                    },
                    {
                        key:'ten', 
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/zero-property/choice3.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/zero-property/choice3-highlighted.png', 
                        isCorrect: false
                    }
                    ],
                    correct: "zero",
                    feedback: {
                    correct: {
                        text: "That's right! 5 times zero is zero! The Zero Property is so powerful!", 
                        audio: "/audio/grade2/multiplication/english/interactivity/zero-property/zeroPropertyQuestion-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Great attempt! Remember our rule: any number multiplied by zero is...? Let's think!",
                            "Nice effort! Think about 5 empty trays. How many cookies are there? You've got this!",
                            "You're thinking hard! What did we learn about the magic of zero? Anything times zero is...?",
                            "Great persistence! The answer is 0! 5 × 0 = 0. You will get the next question!"
                        ],
                        audio: [
                           "/audio/grade2/multiplication/english/interactivity/zero-property/hint1.mp3",
                           "/audio/grade2/multiplication/english/interactivity/zero-property/hint2.mp3",
                           "/audio/grade2/multiplication/english/interactivity/zero-property/hint3.mp3",
                           "/audio/grade2/multiplication/english/interactivity/zero-property/hint4.mp3",
                        ],
                        img: [
                            "",
                            "/images/grade2/lessons/multiplication/zero-property/trays.png",
                            "",
                            ""
                        ]
                    },
                    }
                }
            },

            {
            id: 'commutativePropertyQuestion', 
                lines: [
                    {
                    text: "Let's use the Commutative Property! If 3 × 5 = 15, what is 5 × 3?", 
                    audio: "/audio/grade2/multiplication/english/interactivity/commutative-property/commutativePropertyQuestion.mp3"
                    },
                ],
                question: {
                    choices: [
                    {
                        key:'eight', 
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/commutative-property/choice1.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/commutative-property/choice1-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'six',
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/commutative-property/choice2.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/commutative-property/choice2-highlighted.png', 
                        isCorrect: false
                    },
                    {
                        key:'fifteen', 
                        img:'/images/grade2/lessons/multiplication/interactivity-choices/commutative-property/choice3.png', 
                        img_highlighted: '/images/grade2/lessons/multiplication/interactivity-choices/commutative-property/choice3-highlighted.png', 
                        isCorrect: true
                    }
                    ],
                    correct: "fifteen",
                    feedback: {
                    correct: {
                        text: "Wonderful! You swapped the numbers and the product stayed the same! 5 × 3 = 15!", 
                        audio: "/audio/grade2/multiplication/english/interactivity/commutative-property/commutativePropertyQuestion-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Good try! Remember, the Commutative Property says we can change the order! What is 5 × 3?",
                            "Nice thinking! We know 3 groups of 5 is 15. What about 5 groups of 3? You can do it!",
                            "You're working hard! Think about our donuts. The order doesn't change the product!",
                            "Great effort! The answer is 15! 5 × 3 is the same as 3 × 5. You've mastered the commutative property!"
                        ],
                        audio: [
                            "/audio/grade2/multiplication/english/interactivity/commutative-property/hint1.mp3",
                            "/audio/grade2/multiplication/english/interactivity/commutative-property/hint2.mp3",
                            "/audio/grade2/multiplication/english/interactivity/commutative-property/hint3.mp3",
                            "/audio/grade2/multiplication/english/interactivity/commutative-property/hint4.mp3",

                        ],
                        img: [
                            "",
                            "/images/grade2/lessons/multiplication/interactivity/question3-hint2.png",
                            "/images/grade2/lessons/multiplication/interactivity/question3-hint3.png",
                            "/images/grade2/lessons/multiplication/interactivity/question3-hint3.png",
                        ]
                    },
                    }
                }
            }, 
        ]
    },


    assessment: {
        intro: {
            text: "Wow, you've become a multiplication master! Let's see how well you can use repeated multiplication and multiplication properties. Ready to show off your math superpowers? You can do it!", 
            audio: '/audio/grade2/multiplication/english/assessment-intro.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }









}