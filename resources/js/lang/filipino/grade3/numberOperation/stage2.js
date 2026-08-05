export default{
    intro: {
        blocks: [
            {
                id: "default",
                lines: [
                    {
                        text: "Hello, mga kaibigan! Ngayon, tayo ay sasabak sa isang Fraction Adventure!",
                        audio: "/audio/grade3/fractions/filipino/intro-1.mp3"
                    },
                    {
                        text: "Ang fractions ay tumutulong sa atin na ipakita ang parts ng isang whole. Kapag ang isang bagay ay hinati sa magkakapantay na piraso, maaari tayong gumamit ng fractions para ilarawan kung ilan ang meron tayo!",
                        audio: "/audio/grade3/fractions/filipino/intro-2.mp3"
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
                        text: "Basahin natin ang isang fraction! Ang fraction ay may dalawang numero.",
                        audio: "/audio/grade3/fractions/filipino/fractionParts/line1.mp3"
                    },
                    {
                        text: "Ang numero sa itaas — tinatawag na numerator. Ito ang nagsasabi kung ilang bahagi ang MERON tayo.",
                        audio: "/audio/grade3/fractions/filipino/fractionParts/line2.mp3"
                    },
                    {
                        text: "At ang numero sa ibaba — tinatawag na denominator. Ito ang nagsasabi kung ilang equal parts hinati ang whole.",
                        audio: "/audio/grade3/fractions/filipino/fractionParts/line3.mp3"
                    },
                    {
                        text: "Ngayon tingnan natin ang pizza na ito. Kung hiniwa ko ito sa 4 na magkakapantay na slices, ibig sabihin ang denominator ay 4.",
                        audio: "/audio/grade3/fractions/filipino/fractionParts/line4.mp3"
                    },
                    {
                        text: "Ngayon… kung kinuha ko ang 1 slice ng pizza, ilang slices ang natira?",
                        audio: "/audio/grade3/fractions/filipino/fractionParts/line5.mp3"
                    },
                    {
                        text: "Three! Iyan ang ating numerator—ang mga slices o bahagi na meron tayo.",
                        audio: "/audio/grade3/fractions/filipino/fractionParts/line6.mp3"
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
                    text: "Magsimula tayo sa madali—1/2!",
                    audio: "/audio/grade3/fractions/filipino/fractionExample/oneHalf-1.mp3"
                },
                {
                    text: "Kapag hinati ko ang isang pizza sa 2 magkakapantay na bahagi, bawat bahagi ay one-half.",
                    audio: "/audio/grade3/fractions/filipino/fractionExample/oneHalf-2.mp3"
                },
                {
                    text: "Kung kinuha ko ang 1 sa 2 piraso, iyon ay 1/2.",
                    audio: "/audio/grade3/fractions/filipino/fractionExample/oneHalf-3.mp3"
                }
            ]},

            { id: 'oneFourth', lines: [
               {
                    text: "Ngayon subukan naman natin ang one-fourth o 1/4!",
                    audio: "/audio/grade3/fractions/filipino/fractionExample/oneFourth-1.mp3"
                },
                {
                    text: "Kapag hinati natin ang cake sa 4 magkakapantay na piraso, bawat isa ay 1/4.",
                    audio: "/audio/grade3/fractions/filipino/fractionExample/oneFourth-2.mp3"
                },
                {
                    text: "Mas maraming bahagi, mas maliliit ang piraso—kaya mas maliit ang fourths kaysa halves.",
                    audio: "/audio/grade3/fractions/filipino/fractionExample/oneFourth-3.mp3"
                }
            ]},

            { id: 'oneWhole', lines: [
                {
                    text: "Minsan ang fraction ay katumbas ng isang buo.",
                    audio: "/audio/grade3/fractions/filipino/fractionExample/oneWhole-1.mp3"
                },
                {
                    text: "Kapag pareho ang numerator at denominator, ibig sabihin kumpleto ang lahat ng bahagi.",
                    audio: "/audio/grade3/fractions/filipino/fractionExample/oneWhole-2.mp3"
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
                    text: "Ang galing! Natutunan mo kung paano gumagana ang fractions. Ngayon, magpraktis tayo gamit ang bago mong number skills!", 
                    audio: "/audio/grade3/fractions/filipino/interactivity-intro.mp3"
                },
            ]
            },
            {
            id: 'oneHalfQuestion', 
                lines: [
                    {
                        text: "Kung ang pizza ay hiniwa sa 2 magkakapantay na slices, at kinain mo ang 1 slice, anong fraction ang kinain mo?", 
                        audio: "/audio/grade3/fractions/filipino/interactivity/oneHalf-question/oneHalfQuestion.mp3"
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
                        text: "Great job! Ang pagkain ng 1 sa 2 piraso ay 1/2!", 
                        audio: "/audio/grade3/fractions/filipino/interactivity/oneHalf-question/oneHalfQuestion-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Nice try! Tandaan, ang half ay kapag ang buo ay hinati sa 2 pantay na bahagi. Subukan uli!",
                            "Great effort! Isipin mo ang 1 slice mula sa 2 kabuuang slices! Hanapin natin ang sagot!",
                            "NNice attempt! Kanina sinabi natin, 1 bahagi mula sa 2 kabuuang bahagi—ano iyon? Tuloy lang!",
                            "Great persistence! Ang sagot ay 1/2, handa ka na para sa susunod na tanong!"
                        ],
                        audio: [
                            "/audio/grade3/fractions/filipino/interactivity/oneHalf-question/hint1.mp3", 
                            "/audio/grade3/fractions/filipino/interactivity/oneHalf-question/hint2.mp3",
                            "/audio/grade3/fractions/filipino/interactivity/oneHalf-question/hint3.mp3",
                            "/audio/grade3/fractions/filipino/interactivity/oneHalf-question/hint4.mp3",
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
                    text: "Kung ang cake ay hinati sa 4 na magkakapantay na piraso, at kinuha mo ang 1 piraso, anong fraction ang meron ka?", 
                    audio: "/audio/grade3/fractions/filipino/interactivity/oneFourth-question/oneFourthQuestion.mp3"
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
                        text: "Yes! Ang pagkuha ng 1 mula sa 4 pantay na piraso ay 1/4!", 
                        audio: "/audio/grade3/fractions/filipino/interactivity/oneFourth-question/oneFourthQuestion-correct.mp3"
                    },
                    hints: {
                        text: [
                            "Good try! Isipin mo ang bilang ng pantay na piraso ng cake. Subukan ulit!",
                            "Nice thinking! Ang 1 mula sa 4 ay one-fourth! Kaya mo ‘yan!",
                            "Great effort! Tandaan: kapag mas malaki ang denominator, mas maliit ang slice. Tuloy lang!",
                            "You're close! Ang 1 piraso mula sa 4 na kabuuan ay 1/4. Kaya mo iyan sa susunod!"
                        ],
                        audio: [
                           "/audio/grade3/fractions/filipino/interactivity/oneFourth-question/hint1.mp3",
                           "/audio/grade3/fractions/filipino/interactivity/oneFourth-question/hint2.mp3",
                           "/audio/grade3/fractions/filipino/interactivity/oneFourth-question/hint3.mp3",
                           "/audio/grade3/fractions/filipino/interactivity/oneFourth-question/hint4.mp3",
                         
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
        text: "Ang galing! Isa ka nang fraction expert. Ngayon, tingnan natin kung kaya mong gamitin ang mga natutunan mo. Handa ka bang ipakita ang iyong galing? Alam kong kaya mo yan!", 
        audio: '/audio/grade3/fractions/filipino/assessment-intro.mp3'
        },

        question: {
            feedback: {
                correctAudio: '/audio/common/correct.mp3',
                wrongAudio: '/audio/common/wrong.mp3'
            }
        }
    }



}