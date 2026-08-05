export default{
    intro: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Hello math explorers! Welcome sa ating multiplication adventure!",
                        audio: "/audio/grade3/multiplication-intermediate/filipino/multiplication-intro-1.mp3"
                    },
                    {
                        text: "Ngayon ay madidiskubre natin ang mga powerful properties na nagpapadali ng multiplication: commutative, distributive, at associative!",
                        audio: "/audio/grade3/multiplication-intermediate/filipino/multiplication-intro-2.mp3"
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
                        text: "Unahin muna natin ang pag-review kung gaano kapowerful ang multiplication.",
                        audio: "/audio/grade3/multiplication-intermediate/filipino/multiplication-review/line1.mp3"
                    },
                    {
                        text:'Tingnan ang frame na ito na may 7 trays, at bawat tray ay may 6 sandwiches.',
                        audio: "/audio/grade3/multiplication-intermediate/filipino/multiplication-review/line2.mp3"
                    },
                    {
                        text:'Sa halip na bilangin isa-isa, gamitin natin ang multiplication: 7 × 6.',
                        audio: "/audio/grade3/multiplication-intermediate/filipino/multiplication-review/line3.mp3"
                    },
                    {
                        text:'Maiisip natin ito bilang 6 + 6 + 6 + 6 + 6 + 6 + 6 = 42',
                        audio: "/audio/grade3/multiplication-intermediate/filipino/multiplication-review/line4.mp3"
                    },
                    {
                        text:'Kaya 7 × 6 = 42! Kita mo kung paano nakakatipid ng oras ang multiplication?',
                        audio: "/audio/grade3/multiplication-intermediate/filipino/multiplication-review/line5.mp3"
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
                        text: "Naalala pa ba natin ang Commutative Property? I-review natin! Sinasabi nito na puwedeng magkapalit ang order ng numbers at pareho pa rin ang sagot.",
                        audio: "/audio/grade3/multiplication-intermediate/filipino/commutative-property/line1.mp3"
                    },
                    {
                        text: "Kaya kung 6 × 7 = 42, ibig sabihin 7 × 6 ay 42 din!",
                        audio: "/audio/grade3/multiplication-intermediate/filipino/commutative-property/line2.mp3"
                    },
                    {
                        text: "Kung 8 × 9 = 72, ibig sabihin 9 × 8 ay 72 rin!",
                        audio: "/audio/grade3/multiplication-intermediate/filipino/commutative-property/line3.mp3"
                    },
                    {
                        text: "Super helpful ang property na ito sa pag-memorize. Kalahati lang ang kailangan mong tandaan!",
                        audio: "/audio/grade3/multiplication-intermediate/filipino/commutative-property/line4.mp3"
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
                    text: "Ready na ba para sa bagong superpower? Ito ang Distributive Property!",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line1.mp3"
                },
                {
                    text: "Tinutulungan tayo nitong hatiin ang malalaking problems sa mas maliliit at mas madali.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line2.mp3"
                },
            ]},
            { id: 'firstExample', lines: [
                {
                    text:"Solusyonan natin ang 6 × 15",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line3.mp3"
                },
                {
                    text:"Malaki ang 15, pero pwede natin itong hatiin! Ang 15 = 10 + 5",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line4.mp3"
                },
                {
                    text:"Kaya gawin natin: 6 × 10 = 60, at 6 × 5 = 30.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line5.mp3"
                },
                {
                    text:'Ngayon pagsamahin: 60 + 30 = 90.',
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line6.mp3"
                },
                {
                    text:"Kaya 6 × 15 = 90! Dinistribute natin ang 6 sa 10 at 5.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line7.mp3"
                },
            ]},

            { id: 'secondExample', lines: [
                {
                    text: "Subukan natin ang 8 × 14. Hatiin ang 14 sa 10 at 4.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line8.mp3"
                },
                {
                    text:"8 × 10 = 80, and 8 × 4 = 32.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line9.mp3"
                },
                {
                    text:"Pagsamahin: 80 + 32 = 112.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/distributive-property/line10.mp3"
                },
                {
                    text:"Kaya 8 × 14 = 112. Ginagawang madali ng distributive property ang mahihirap na multiplication!",
                    audio: "/audio/grade3/multiplication-intermediate/filipino//distributive-property/line11.mp3"
                }
            ]},
        ]
    },


    associativeProperty: {                     // scene with sub-scenes
        order: ['intro','firstExample','secondExample'],    //sub-scene order
        blocks: [
            { id: 'intro', lines: [
                {
                    text: "Ngayon naman ang ating ikatlong superpower: ang Associative Property!",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line1.mp3"
                },
                {
                    text: "Tungkol ito sa pag-GROUP ng numbers kapag may tatlong factors tayong imumultiply.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line2.mp3"
                },
            ]},
            { id: 'firstExample', lines: [
                {
                    text:"Tingnan ang 3 × 4 × 5. Maaari natin silang i-group sa iba’t ibang paraan!",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line3.mp3"
                },
                {
                    text:"Unang paraan: (3 × 4) × 5 = 12 × 5 = 60.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line4.mp3"
                },
                {
                    text:"Ikalawang paraan: 3 × (4 × 5) = 3 × 20 = 60.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line5.mp3"
                },
                {
                    text:"Pareho pa rin ang sagot! Hindi nagbabago ang product kahit iba ang grouping.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line6.mp3"
                }
            ]},

            { id: 'secondExample', lines: [
                {
                    text: "Subukan natin ang 2 × 7 × 5.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line7.mp3"
                },
                {
                    text:"Unang paraan: (2 × 7) × 5 = 14 × 5 = 70.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line8.mp3"
                },
                {
                    text:"Ikalawang paraan: 2 × (7 × 5) = 2 × 35 = 70.",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line9.mp3"
                },
                {
                    text:"Kita mo? Pipiliin mo lang ang grouping na mas madali para sa’yo!",
                    audio: "/audio/grade3/multiplication-intermediate/filipino/associative-property/line10.mp3"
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
                    text: "Fantastic! Ang dami mo nang natutunan tungkol sa multiplication superpowers! Ngayon, mag-practice naman tayo gamit ang ilang challenges.", 
                    audio: "/audio/grade3/multiplication-intermediate/filipino/interactivity-intro.mp3"
                },
            ]
            },
            {
            id: 'distributivePropertyQuestion', 
                lines: [
                    {
                        text: "Gamitin natin ang distributive property! Paano mo masosolve ang 5 × 12? Hint: Hatiin ang 12 sa 10 at 2.", 
                        audio: "/audio/grade3/multiplication-intermediate/filipino/interactivity/distributive-property/distributiveProperty-question.mp3"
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
                        text: "Perfect! 5 × 10 = 50 at 5 × 2 = 10. 50 + 10 = 60! Ang galing mo mag-distribute!", 
                        audio: "/audio/grade3/multiplication-intermediate/filipino/interactivity/distributive-property/distributiveProperty-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Great attempt! Tandaan, hatiin ang malaking number sa tens at ones. Try again!",
                            "Nice effort! Hatiin ang 12 sa 10 at 2, tapos i-multiply ang 5 sa bawat part. Kaya mo 'yan!",
                            "You're thinking hard! 5 × 10 = 50 at 5 × 2 = 10 — pagkatapos, idagdag!",
                            "Great persistence! 5 × 10 = 50, 5 × 2 = 10, at 50 + 10 = 60. Ready ka sa next question!"
                        ],
                        audio: [
                            "/audio/grade3/multiplication-intermediate/filipino/interactivity/distributive-property/hint1.mp3", 
                            "/audio/grade3/multiplication-intermediate/filipino/interactivity/distributive-property/hint2.mp3",
                            "/audio/grade3/multiplication-intermediate/filipino/interactivity/distributive-property/hint3.mp3",
                            "/audio/grade3/multiplication-intermediate/filipino/interactivity/distributive-property/hint4.mp3",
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
                    text: "Oras na para sa associative property! Alin ang pinakamadaling grouping para sa 4 × 5 × 2?", 
                    audio: "/audio/grade3/multiplication-intermediate/filipino/interactivity/associative-property/associativeProperty-question.mp3"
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
                        text: "Wonderful! 4 × (5 × 2) = 4 × 10 = 40 ang pinakamadaling paraan! Ang talino mong mag-group!", 
                        audio: "/audio/grade3/multiplication-intermediate/filipino/interactivity/associative-property/associativeProperty-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Good try! Hanapin ang numbers na mas madaling i-multiply, tulad ng paggawa ng 10. Try ulit!",
                            "Nice thinking! 5 × 2 = 10, at madali ang multiplying by 10. Aling grouping ang nagbibigay nito?",
                            "You're working hard! Ang second option ang nagmu-multiply muna ng 5 × 2, which equals 10. Madali na ang 4 × 10!",
                            "Great effort! Ang pinakamadaling paraan ay 4 × (5 × 2) dahil 5 × 2 = 10, at 4 × 10 = 40. Makukuha mo 'yan next time!"
                        ],
                        audio: [
                           "/audio/grade3/multiplication-intermediate/filipino/interactivity/associative-property/hint1.mp3",
                           "/audio/grade3/multiplication-intermediate/filipino/interactivity/associative-property/hint2.mp3",
                           "/audio/grade3/multiplication-intermediate/filipino/interactivity/associative-property/hint3.mp3",
                           "/audio/grade3/multiplication-intermediate/filipino/interactivity/associative-property/hint4.mp3",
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
        text: "Amazing! Natutunan mo kung paano nagpapadali ang commutative, distributive, at associative properties ng multiplication. Ngayon, tingnan natin kung paano mo sila gagamitin. Ready ka na? Kaya mo ‘yan!", 
        audio: '/audio/grade3/multiplication-intermediate/filipino/assessment-intro.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }







}