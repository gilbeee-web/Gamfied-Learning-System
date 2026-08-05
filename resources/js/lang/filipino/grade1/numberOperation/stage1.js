export default {
  
  intro: {
    blocks: [
      {
        id: "default",
        lines: [
          {
            text: "Kamusta mga kaibigan! Ako si Jane, ngayon matututo tayo ng isang sobrang nakakatuwang paksa!",
            audio: "/audio/grade1/addition/filipino/addition-intro-1.mp3"
          },
          {
            text: "Ang composing at decomposing ng mga numbers!. Mga espesyal na paraan ito para mas madali tayong makapag-add ng mga numbers!",
            audio: "/audio/grade1/addition/filipino/addition-intro-2.mp3"
          }
        ]
      }
    ]
  },

  composing_intro: {
    blocks: [
      {
        id: "default",
        lines: [
          {
            text: "Magsimula tayo sa composing numbers. Alam mo ba kung ano ang ibig sabihin ng compose?",
            audio: "/audio/grade1/addition/filipino/composing/intro-1.mp3"
          },
          {
            text: "Ang composing ay kapag pinagsama natin ang dalawang numero para makagawa ng bagong mas malaking numero.",
            audio: "/audio/grade1/addition/filipino/composing/intro-2.mp3"
          }
        ]
      }
    ]
  },


  composing_examples: {                     // scene with sub-scenes
    order: [ //sub-scene order
      'exampleFlower',
      'numberBonds_intro',
      'numberBonds_flowers',
      'exampleDonuts',
      'numberBonds_donuts'
    ],    
    blocks: [
      { id: 'exampleFlower', lines: [
        {
          text: "Magsimula tayo sa isang simpleng halimbawa.",
          audio: "/audio/grade1/addition/filipino/composing/exampleFlower-1.mp3"
        },
        {
          text: "okay, heto may mga flowers tayo. Ilang red flowers ang meron?",
          audio: "/audio/grade1/addition/filipino/composing/exampleFlower-2.mp3"
        },
        {
          text: "Tama, two red flowers!",
          audio: "/audio/grade1/addition/filipino/composing/exampleFlower-3.mp3"
        },
        {
          text: "At ilang yellow flowers naman?",
          audio: "/audio/grade1/addition/filipino/composing/exampleFlower-4.mp3"
        },
        {
          text: "One! Magaling!",
          audio: "/audio/grade1/addition/filipino/composing/exampleFlower-5.mp3"
        },
        
      ]},

      { id: 'numberBonds_intro', lines: [
        {
          text: "Ngayon, para pagsamahin sila, gagamit tayo ng number bonds!",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_intro-1.mp3"
        },
        {
          text: "Ang number bonds ay tumutulong sa atin na mas madaling mag-compose at mag-decompose ng mga numero. Isusulat din natin ito bilang addition sentence.",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_intro-2.mp3"
        },
        
      ]},

      { id: 'numberBonds_flowers', lines: [
        {
          text: "Kapag pinagsama mo ang two red flowers...",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_flowers-1.mp3"
        },
        {
          text: "At one yellow flower...",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_flowers-2.mp3"
        },
        {
          text: "Magkakaroon ka ng Three flowers!",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_flowers-3.mp3"
        },
        {
          text: "Ganito ang pagsulat nito sa addition sentence: 2 plus 1 equals 3!",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_flowers-4.mp3"
        }
      ]},

      { id: 'exampleDonuts', lines: [
        {
          text: "Lipat naman tayo sa isa pang halimbawa.",
          audio: "/audio/grade1/addition/filipino/composing/exampleDonuts-1.mp3"
        },
        {
          text: "Heto ang mga masasarap na donuts! Ilang chocolate donuts ang meron?",
          audio: "/audio/grade1/addition/filipino/composing/exampleDonuts-2.mp3"
        },
        {
          text: "Three! perfect!",
          audio: "/audio/grade1/addition/filipino/composing/exampleDonuts-3.mp3"
        },
        {
          text: "At ilang strawberry donuts naman?",
          audio: "/audio/grade1/addition/filipino/composing/exampleDonuts-4.mp3"
        },
        {
          text: "Two, strawberry donuts! Magaling!",
          audio: "/audio/grade1/addition/filipino/composing/exampleDonuts-5.mp3"
        },
      ]},

      { id: 'numberBonds_donuts', lines: [
        {
          text: "Kapag pinagsama mo ang three chocolate donuts...",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_donuts-1.mp3"
        },
        {
          text: "At two strawberry donuts...",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_donuts-2.mp3"
        },
        {
          text: "May total na five donuts ka!",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_donuts-3.mp3"
        },
        {
          text: "Ganito naman ang pagsulat nito sa addition sentence: 3 plus 2 equals 5",
          audio: "/audio/grade1/addition/filipino/composing/numberBonds_donuts-4.mp3"
        }
        
      ]},
    ]
  },
  
  decomposing: {
    order: ['intro', 'example_intro','example_numberBonds'],
    blocks: [
      {
        id: "intro",
        lines: [
          {
            text: "Ngayon naman, pag-aralan natin ang pag-decompose ng mas malalaking numbers!",
            audio: "/audio/grade1/addition/filipino/decomposing/decomposing_intro-1.mp3"
          },
          {
            text: "Ang pag-decompose ay ang paghahati o paghihiwalay ng isang number sa mas maliliit na bahagi",
            audio: "/audio/grade1/addition/filipino/decomposing/decomposing_intro-2.mp3"
          }
        ]
      },

      {
        id: "example_intro",
        lines: [
          {
            text: "Tara i-decompose natin ang number 12!",
            audio: "/audio/grade1/addition/filipino/decomposing/example_intro-1.mp3"
          },
          {
            text: "Heto ang 12 apples. Ilang red apples ang nakikita mo?",
            audio: "/audio/grade1/addition/filipino/decomposing/example_intro-2.mp3"
          }
        ]
      },

      {
        id: "example_numberBonds",
        lines: [
          {
            text: "Seven, tama! At ilang yellow na apples naman?",
            audio: "/audio/grade1/addition/filipino/decomposing/example_numberBonds-1.mp3"
          },
          {
            text: "Five, perfect!",
            audio: "/audio/grade1/addition/filipino/decomposing/example_numberBonds-2.mp3"
          },
          {
            text: "Kaya kapag hinati natin ang 12, makakakuha tayo ng seven at five!",
            audio: "/audio/grade1/addition/filipino/decomposing/example_numberBonds-3.mp3"
          },
          {
            text: "Ganito ang pagsulat nito sa addition sentence: 7 plus 5 equals 12!",
            audio: "/audio/grade1/addition/filipino/decomposing/example_numberBonds-4.mp3"
          }
        ]
      }
    ]
  },

  making10_strategy: {
    blocks: [
      {
        id: "default",
        lines: [
          {
            text: "Kapag gagamit tayo ng mas malalaking numero, may espesyal na tricks na tinatawag na “Making 10” para mas mapadali ang pag-add!",
            audio: "/audio/grade1/addition/filipino/making-10/making10-1.mp3"
          },
          {
            text: "Tingnan mo! May eight plates tayo dito.",
            audio: "/audio/grade1/addition/filipino/making-10/making10-2.mp3"
          },
          {
            text: "At kailangan nating magdagdag ng five pang mga plates.",
            audio: "/audio/grade1/addition/filipino/making-10/making10-3.mp3"
          },
          {
            text: "Tignan mo ang nakaka-manghang paraan! Kukuha tayo ng two plates galing sa five plates para makabuo tayo ng Ten!",
            audio: "/audio/grade1/addition/filipino/making-10/making10-4.mp3"
          },
          {
            text: "Ngayon, mayroon na tayong ten plates..",
            audio: "/audio/grade1/addition/filipino/making-10/making10-5.mp3"
          },
          {
            text: "At may natitirang three plates...",
            audio: "/audio/grade1/addition/filipino/making-10/making10-6.mp3"
          },
          {
            text: "So ang Ten at three ay equals thirteen ",
            audio: "/audio/grade1/addition/filipino/making-10/making10-7.mp3"
          },
          {
            text: "Kaya ang 8 plus 5 equals 13 din!",
            audio: "/audio/grade1/addition/filipino/making-10/making10-8.mp3"
          }
        ]
      }
    ]
  },

  interactivity: {
    order: ['intro', 'questionSum', 'questionAddend', 'questionAddendStart'],
    blocks: [
      {id: 'intro', lines: [
        {
          text: "Ngayon naman, magpraktis tayo gamit ang iba’t ibang types ng addition problems!! Minsan kailangan nating hanapin ang total, at minsan naman ang missing number.", 
          audio: '/audio/grade1/addition/filipino/interactivity/intro.mp3'
        },
      ]},
      {
        id: 'questionSum', 
        lines: [
          {
            text: "Magsimula tayo sa paghahanap ng total. Ano ang 9 plus 4? Tandaan ang “Making 10” na tricks natin!", 
            audio: '/audio/grade1/addition/filipino/interactivity/questionSum/questionSum.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'fifteen', 
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionSum_choices/choice1.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionSum_choices/choice1-highlighted.png', 
              isCorrect: false
            },
            {
              key:'thirteen',
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionSum_choices/choice2.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionSum_choices/choice2-highlighted.png', 
              isCorrect: true
            },
            {
              key:'twelve', 
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionSum_choices/choice3.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionSum_choices/choice3-highlighted.png', 
              isCorrect: false
            }
          ],
          correct: "thirteen",
          feedback: {
            correct: {
              text: "Mahusay! 9 plus 4 ay 13!", 
              audio: '/audio/grade1/addition/filipino/interactivity/questionSum/questionSum-correct.mp3'
            },
            hints:{
               text: [
                "Great effort! Isipin muna natin ang paggawa ng sampu. Ilan ang kailangan ni 9 para maging 10? Kaya mo ‘yan!",
                "Tama ang iniisip mo! Kailangan ni 9 ng isa pa para maging 10.",
                "Malapit na! Kung 9 plus 1 ay 10, ano naman ang 10 plus 3?",
                "Ang tiyaga mo! Ang sagot ay 13. Tandaan, 9+4 ay katulad ng 9+1+3, na 10+3=13. Gumagaling ka sa paggamit ng Making 10 strategy!"
              ],
              audio: [
                '/audio/grade1/addition/filipino/interactivity/questionSum/hint1.mp3', 
                '/audio/grade1/addition/filipino/interactivity/questionSum/hint2.mp3', 
                '/audio/grade1/addition/filipino/interactivity/questionSum/hint3.mp3', 
                '/audio/grade1/addition/filipino/interactivity/questionSum/hint4.mp3', 
              ],
              img: [
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionSum_hint1.png',
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionSum_hint2.png',
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionSum_hint3.png',
                ''
              ]
            },
          }
        }
        
      },
      {
        id: 'questionAddend', 
        lines: [
          {
            text: "Ngayon, subukan natin ang iba pang addition problem! Alam natin na ang total ay eight, at ang isang number ay 5. Ano ang nawawalang number?", 
            audio: '/audio/grade1/addition/filipino/interactivity/questionAddEnd/questionAddend.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'two', 
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionAddend_choices/choice1.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionAddend_choices/choice1-highlighted.png', 
              isCorrect: false
            },
            {
              key:'seven',
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionAddend_choices/choice2.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionAddend_choices/choice2-highlighted.png', 
              isCorrect: false
            },
            {
              key:'three', 
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionAddend_choices/choice3.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionAddend_choices/choice3-highlighted.png', 
              isCorrect: true
            }
          ],
          correct: "three",
          feedback: {
            correct: {
              text: "Ang galing! 5 plus 3 equals 8!", 
              audio: '/audio/grade1/addition/filipino/interactivity/questionAddEnd/questionAddend-correct.mp3'
            },
            hints:{
              text: [
                "Ang sipag mo mag-isip! Mayroon tayong 5, at kailangan natin ng total na 8.",
                "Nice Try! Magbilang tayo mula Five hanggang eight: three steps iyon.",
                "Tama ang iniisip mo! Tandaan kung ilang steps para maging 8, ‘yan ang sagot!",
                " Ang sipag mo talaga! Ang nawawalang numero ay 3. Alam natin na 5 + 3 = 8, o maaari rin nating isipin na 8-5=3. Tara, punta na tayo sa next challenge!"
              ],
              audio: [
                '/audio/grade1/addition/filipino/interactivity/questionAddEnd/hint1.mp3', 
                '/audio/grade1/addition/filipino/interactivity/questionAddEnd/hint2.mp3', 
                '/audio/grade1/addition/filipino/interactivity/questionAddEnd/hint3.mp3', 
                '/audio/grade1/addition/filipino/interactivity/questionAddEnd/hint4.mp3', 
                
              ],
              img: [
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionAddend_hint1.png',
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionAddend_hint2.png',
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionAddend_hint3.png',
                ''
              ]
            },
          }
        }
      },
      {
        id: 'questionAddendStart', 
        lines: [
          {
            text: "Last praktis! Alam natin na 2 plus sa nawawalang number ay 10. Ano ang nawawalang number?", 
            audio: '/audio/grade1/addition/filipino/interactivity/questionAddEndStart/questionAddendStart.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'nine', 
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionAddendStart_choices/choice1.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionAddendStart_choices/choice1-highlighted.png', 
              isCorrect: false
            },
            {
              key:'eight',
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionAddendStart_choices/choice2.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionAddendStart_choices/choice2-highlighted.png', 
              isCorrect: true
            },
            {
              key:'six', 
              img:'/images/grade1/lessons/numberOperations/addition/interactivity/questionAddendStart_choices/choice3.png', 
              img_highlighted: '/images/grade1/lessons/numberOperations/addition/interactivity/questionAddendStart_choices/choice3-highlighted.png', 
              isCorrect: false
            }
          ],
          correct: "eight",
          feedback: {
            correct: {
              text: "Perfect! 2 plus 8 ay 10!", 
              audio: '/audio/grade1/addition/filipino/interactivity/questionAddEndStart/questionAddendStart-correct.mp3'
            },
            hints:{
              text: [
                "Isa pa, kaya mo yan! Anong number ang dapat i-plus sa 2 para maging 10?",
                "Tama ang iniisip mo! Tignan mo ang pares na may 2.",
                "Magaling! Kailangan ni 2 ng 8 pa para maging 10.",
                "Great effort! Ang nawawalang numero ay 8. Alam natin na 8+2=10, o puwede rin nating isipin na 10-2=8. Ang dami mo nang natututunan tungkol sa addition!"
              ],
              audio: [
                '/audio/grade1/addition/filipino/interactivity/questionAddEndStart/hint1.mp3',
                '/audio/grade1/addition/filipino/interactivity/questionAddEndStart/hint2.mp3',
                '/audio/grade1/addition/filipino/interactivity/questionAddEndStart/hint3.mp3',
                '/audio/grade1/addition/filipino/interactivity/questionAddEndStart/hint4.mp3',
              ],
              img: [
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionAddendStart_hint1.png',
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionAddendStart_hint2.png',
                '/images/grade1/lessons/numberOperations/addition/interactivity/interactivity_questionAddendStart_hint3.png',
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
      text: "Napakagaling mo! Ang dami mong natutunan! Ngayon, maglaro naman tayo, kukumpletuhin mo ang mga addition sentence sa pamamagitan ng pagpili ng nawawalang number. Handa ka na ba? Tara, simulan na natin!", 
      audio: '/audio/grade1/addition/filipino/assessment-intro.mp3'
    },

    question: {
      feedback: {
        correctAudio: '/audio/common/correct.mp3',
        wrongAudio: '/audio/common/wrong.mp3'
      }
    }
  }



  


}