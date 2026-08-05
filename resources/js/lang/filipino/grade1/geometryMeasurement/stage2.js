export default {
  intro: {                        // scene
      blocks: [{ id: 'default', lines: [
        {
          text:'Hello friends! Ngayon, matututo tayo kung paano magbasa ng oras gamit ang orasan!',
          audio: '/audio/grade1/clock-audio/filipino/clock-intro-line1.mp3'
        },
      {  
        text:'Ito ay orasan. Ang orasan ang tumutulong sa atin para malaman ang oras ng araw.',
        audio: '/audio/grade1/clock-audio/filipino/clock-intro-line2.mp3'
      }
    ]}]
  },

  clockParts: {                // scene
    blocks: [{ id: 'default', lines: [
      {
        text:'Itong buong bilog na may mga numero at guhit sa paligid ay tinatawag na face ng orasan. Ano pa ang napapansin ninyo sa orasan?', 
        audio:'/audio/grade1/clock-audio/filipino/clock-parts-line1.mp3'
      },
      {
        text:'Maraming numbers na paikot sa orasan. Ang mga numbers na ito ay kumakatawan sa oras o hours.', 
        audio:'/audio/grade1/clock-audio/filipino/clock-parts-line2.mp3'
      },
      {
        text:'Mapapansin nyo rin, may maliliit na guhit sa paligid ng orasan. May 60 guhit lahat! Ang maliliit na guhit na ito ay minuto o minutes. Mayroong 60 minutes sa isang oras. Ano pa ang nakikita ninyo sa orasan?', 
        audio:'/audio/grade1/clock-audio/filipino/clock-parts-line3.mp3'
      },
      {
        text:'Tama! Ang orasan ay may dalawang kamay, Magkasing laki ba sila?', 
        audio:'/audio/grade1/clock-audio/filipino/clock-parts-line4.mp3'
      },
      {
        text:'Hindi! Ang maikling kamay ay tinatawag na hour hand. Ito ang nagsasabi ng oras.', 
        audio:'/audio/grade1/clock-audio/filipino/clock-parts-line5.mp3'
      },
      {
        text:'Ang mahabang kamay ay tinatawag na minute hand. Ito ang nagsasabi ng minuto.', 
        audio:'/audio/grade1/clock-audio/filipino/clock-parts-line6.mp3'
      }
    ]}]
  },

  readingHour: {                // scene
    blocks: [{ id: 'default', lines: [
      {
        text:'Ngayon, alamin natin kung paano basahin ang oras sa orasan. Kapag ang mahabang kamay ay nakaturo sa 12, tinatawag natin itong o’clock.',
        audio: '/audio/grade1/clock-audio/filipino/clock-hours-line1.mp3'
      },
      {
        text:'Ngayon ang maikling kamay ay nakapoint sa number 3. That means 3 o’clock!',
        audio: '/audio/grade1/clock-audio/filipino/clock-hours-line2.mp3'
      },
      {
        text: 'Alam mo ba kung anong oras na ito?', 
        audio: '/audio/grade1/clock-audio/filipino/clock-hours-line3.mp3'
      },
      {
        text: 'Tama! It’s 7 o’clock! Ang hour hand ay nasa number 7 at ang minute hand ay nasa 12, kaya ito ay 7 o’clock!', 
        audio: '/audio/grade1/clock-audio/filipino/clock-hours-line4.mp3'
      }

    ]}]
  },


  readingHalfHour: {
    blocks: [{ id: 'default', lines: [
      {
        text:'Ngayon na alam ninyo kung ano ang o’clock, its time to learn half hours!.',
        audio: '/audio/grade1/clock-audio/filipino/clock-halfhours-line1.mp3'
      },
      {
        text:'Kapag ang mahabang kamay ay naka point sa 6, ibig sabihin ay kalahating oras o half an hour.',
        audio: '/audio/grade1/clock-audio/filipino/clock-halfhours-line2.mp3'
      },
      {
        text: 'Ang maliliit na numbers sa orasan ay minutes. Saang number huminto ang minute hand?', 
        audio: '/audio/grade1/clock-audio/filipino/clock-halfhours-line3.mp3'
      },
      {
        text: 'Nasa thirty-minute mark! Magaling! Halfway around the clock is thirty minutes!', 
        audio: '/audio/grade1/clock-audio/filipino/clock-halfhours-line4.mp3'
      },
      {
        text: 'Kapag ang maikling kamay ay nasa pagitan ng number 7 and 8, nakakalito minsan! Anong sa tingin ninyo ang oras? 7 or 8?', 
        audio: '/audio/grade1/clock-audio/filipino/clock-halfhours-line5.mp3'
      },
      {
        text: 'Seven pa rin! Hangga’t ’di pa nakaturo sa susunod na number. So that time means half past 7 or 7:30!', 
        audio: '/audio/grade1/clock-audio/filipino/clock-halfhours-line6.mp3'
      }
    ]}]
  },


  readingQuarterHour: {
    blocks: [{ id: 'default', lines: [
      {
        text:'Kapag ang mahabang kamay ay nakapoint sa number three, ibig sabihin ay quarter past to hour. Saang number nag stop ang minute hand?',
        audio: '/audio/grade1/clock-audio/filipino/clock-quarterhour-line1.mp3'
      },
      {
        text:'In the 15 minutes mark! Magaling, ang maikling kamay ay bahagyang lampas sa 4, kaya ito ay quarter past 4 o 4:15.',
        audio: '/audio/grade1/clock-audio/filipino/clock-quarterhour-line2.mp3'
      },
      {
        text: 'Kapag ang mahabang kamay ay nakaturo sa 9, ibig sabihin ay quarter to the next hour. Saang number huminto ang minute hand?', 
        audio: '/audio/grade1/clock-audio/filipino/clock-quarterhour-line3.mp3'
      },
      {
        text: 'In the 45 minutes mark! Magaling! Ang maikling kamay ay halos nasa number seven, kaya ito ay quarter to 7!', 
        audio: '/audio/grade1/clock-audio/filipino/clock-quarterhour-line4.mp3'
      }
    ]}]
  },



  interactivity: {
    order: ['intro', 'hourQuestion', 'halfHourQuestion', 'quarterPastHourQuestion', 'quarterNextHourQuestion'],
    blocks: [
      {id: 'intro', lines: [
        {
          text: 'Ngayon mag-practice tayo! Tignan ang orasan at sabihin kung anong oras na.', 
          audio: '/audio/grade1/clock-audio/filipino/clock-interactivity-line1.mp3'
        },
      ]},

      {
        id: 'hourQuestion', 
        lines: [
          {
            text: 'Anong oras na ito? Ang mahabang kamay ay nasa 12 kaya ito ay o’clock, at ang maikling kamay ay nasa 8', 
            audio: '/audio/grade1/clock-audio/filipino/clock-interactivity-hourquestion.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'eightOclock', 
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question1-choice1.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question1-choice1-highlighted.png', 
              isCorrect: true
            },
            {
              key:'fiveOclock',
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question1-choice2.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question1-choice2-highlighted.png', 
              isCorrect: false
            },
            {
              key:'sixOclock', 
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question1-choice3.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question1-choice3-highlighted.png', 
              isCorrect: false
            }
          ],
          correct: "eightOclock",
          feedback: {
            correct: {
              text: "Eight O’clock, great job!", 
              audio: '/audio/grade1/clock-audio/filipino/clock-interactivity-hourcorrect.mp3'
            },
            hints:{
              text: [
                "Nice try! Tandaan, pag yung long hand ay naka-turo sa 12, ibig sabihin o’clock. Tingnan ulit natin yung short hand!",
                "Great effort! Naalala mo yung lesson natin — yung short hand ang nagsasabi ng hour. Saang number siya naka-turo?", 
                "Nagiisip kang mabuti! Tingnan mong mabuti — yung short hand nasa 8 at yung long hand nasa 12. Hanapin natin ang tamang sagot!",
                "Ang tiyaga mo! Ito ay 8 o’clock, gaya ng natutunan natin pag parehong straight ang hands. Makukuha mo rin yan sa susunod!"
              ],
              audio: [
                '/audio/grade1/clock-audio/filipino/interactivity/hourQuestion/hint1.mp3', 
                '/audio/grade1/clock-audio/filipino/interactivity/hourQuestion/hint2.mp3', 
                '/audio/grade1/clock-audio/filipino/interactivity/hourQuestion/hint3.mp3', 
                '/audio/grade1/clock-audio/filipino/interactivity/hourQuestion/hint4.mp3', 
              ],
              img: [
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionHour/hint1.png',
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionHour/hint2.png',
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionHour/hint3.png',
              ]
            },
          }
        }
        
      },
      
      {
        id: 'halfHourQuestion', 
        lines: [
          {
            text: 'Ang mahabang kamay ay nasa number 6, that means half hour at ang maikling kamay ay nasa pagitan ng number 1 and 2. Anong oras na ito?', 
            audio: '/audio/grade1/clock-audio/filipino/clock-interactivity-halfhourquestion.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'nineOclock', 
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question2-choice1.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question2-choice1-highlighted.png', 
              isCorrect: false
            },
            {
              key:'twelveThrity',
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question2-choice2.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question2-choice2-highlighted.png', 
              isCorrect: false
            },
            {
              key:'oneThirty', 
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question2-choice3.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question2-choice3-highlighted.png', 
              isCorrect: true
            }
          ],
          correct: "oneThirty",
          feedback: {
            correct: {
              text: "Half past 1 or 1:30, very good!", 
              audio: '/audio/grade1/clock-audio/filipino/clock-interactivity-halfhourcorrect.mp3'
            },
            hints:{
              text: [
                "Good attempt! Tandaan, pag yung long hand naka-turo sa 6, ibig sabihin half past the hour. Subukan natin ulit!",
                "Nice thinking! Yung short hand nasa gitna ng 1 at 2, kaya half past 1 ito. Kaya mo 'to!",
                "Ang sipag mo! Tingnan mo yung short hand — lampas na siya sa 1 pero hindi pa 2, kaya 1:30 pa rin. Hanapin natin ng sabay!",
                "Great effort! Ito ay half past 1 o 1:30, tulad ng natutunan natin tungkol sa halfway sa clock. Ang dami mo nang natututunan!"
              ],
              audio: [
                '/audio/grade1/clock-audio/filipino/interactivity/halfHourQuestion/hint1.mp3',
                '/audio/grade1/clock-audio/filipino/interactivity/halfHourQuestion/hint2.mp3',  
                '/audio/grade1/clock-audio/filipino/interactivity/halfHourQuestion/hint3.mp3', 
                '/audio/grade1/clock-audio/filipino/interactivity/halfHourQuestion/hint4.mp3', 
              ],
              img: [
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionHalfHour/hint1.png',
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionHalfHour/hint2.png',
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionHalfHour/hint3.png',
              ]

            },
          }
        }
      },

      {
        id: 'quarterPastHourQuestion', 
        lines: [
          {
            text: 'Ang mahabang kamay ay nasa number three, that means quarter past the hour, at ang maikling kamay ay bahagyang lampas sa number three. Anong oras na ito?', 
            audio: '/audio/grade1/clock-audio/filipino/Clock-Interactivity-QuarterPastQuestion.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'twoFiteen', 
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question3-choice1.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question3-choice1-highlighted.png', 
              isCorrect: false
            },
            {
              key:'fiveFiteen',
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question3-choice2.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question3-choice2-highlighted.png', 
              isCorrect: false
            },
            {
              key:'threeFiteen', 
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question3-choice3.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question3-choice3-highlighted.png', 
              isCorrect: true
            }
          ],
          correct: "threeFiteen",
          feedback: {
            correct: {
              text: "Quarter past 3 or 3:15, correct!", 
              audio: '/audio/grade1/clock-audio/filipino/clock-interactivity-quarterpastcorrect.mp3'
            },
            hints:{
              text: [
                "Good try! Tandaan, pag yung long hand naka-turo sa 3, ibig sabihin quarter past the hour. Tingnan natin ulit!",
                "Nice effort! Yung short hand konting lampas sa 3, kaya quarter past 3 ito. Kaya mo 'to!",
                "Great thinking! Tingnan mo yung dalawang hands — pag long hand nasa 3, 15 minutes past yun, at yung short hand lampas lang ng kaunti sa 3. Hanapin natin ang sagot!",
                "Ang tiyaga mo! Ito ay quarter past 3 o 3:15, tulad ng practice natin. Nagiging time expert ka na!"
              ],
              audio: [
                '/audio/grade1/clock-audio/filipino/interactivity/quarterPastHourQuestion/hint1.mp3',  
                '/audio/grade1/clock-audio/filipino/interactivity/quarterPastHourQuestion/hint2.mp3',  
                '/audio/grade1/clock-audio/filipino/interactivity/quarterPastHourQuestion/hint3.mp3',  
                '/audio/grade1/clock-audio/filipino/interactivity/quarterPastHourQuestion/hint4.mp3'
              ],
              img: [
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionPastHour/hint1.png',
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionPastHour/hint2.png',
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionPastHour/hint3.png',
                
              ]
            },
           
          }
        }
      },

      {
        id: 'quarterNextHourQuestion', 
        lines: [
          {
            text: 'Ang mahabang kamay ay nakapoint sa number nine, that means quarter to the next hour, at ang maikling kamay ay halos nasa number seven. Anong oras na ito?', 
            audio: '/audio/grade1/clock-audio/filipino/clock-interactivity-quarternextquestion.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'sixFourthyFive', 
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question4-choice1.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question4-choice1-highlighted.png', 
              isCorrect: true
            },
            {
              key:'eightFifteen',
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question4-choice2.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question4-choice2-highlighted.png', 
              isCorrect: false
            },
            {
              key:'nineFourthyFive', 
              img:'/images/grade1/lessons/geometryMeasurement/time/hour-question4-choice3.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/time/hour-question4-choice3-highlighted.png', 
              isCorrect: false
            }
          ],
          correct: "sixFourthyFive",
          feedback: {
            correct: {
              text: "Quarter to 7 or 6:45, great Job!", 
              audio: '/audio/grade1/clock-audio/filipino/clock-interactivity-quarternextcorrect.mp3'
            },
            hints:{
              text: [
                "Good attempt! Tandaan, pag yung long hand naka-turo sa 9, ibig sabihin quarter to the next hour. Subukan natin ulit!",
                "Nice thinking! Yung short hand halos nasa 7 na, kaya quarter to 7 ito. Kaya mo 'to!",
                "Ang sipag mo! Tingnan mong mabuti — pag long hand nasa 9, 45 minutes yun; at yung short hand halos nasa 7, kaya 6:45 ito. Hanapin natin together!",
                "Great effort! Ito ay quarter to 7 o 6:45, tulad ng natutunan natin na malapit na sa next hour ang clock. Nice try!"
              ],
              audio: [
                '/audio/grade1/clock-audio/filipino/interactivity/quarterNextHourQuestion/hint1.mp3', 
                '/audio/grade1/clock-audio/filipino/interactivity/quarterNextHourQuestion/hint2.mp3',   
                '/audio/grade1/clock-audio/filipino/interactivity/quarterNextHourQuestion/hint3.mp3',   
                '/audio/grade1/clock-audio/filipino/interactivity/quarterNextHourQuestion/hint4.mp3',     
              ],
              img: [
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionQuarterHour/hint1.png',
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionQuarterHour/hint2.png',
                '/images/grade1/lessons/geometryMeasurement/time/interactivity-hint/questionQuarterHour/hint3.png',     
              ]
            },
          }
        }
      },
      
    ],
  },

  assessment: {
    intro: {
      text: 'Mahusay! Ngayon pwede mo ba akong tulungan basahin ang mga oras sa orasan? Alam kong kaya mo yan!', 
      audio: '/audio/grade1/clock-audio/filipino/clock-assessment-fil.mp3'
    },

    question: {
      feedback: {
        correctAudio: '/audio/common/correct.mp3',
        wrongAudio: '/audio/common/wrong.mp3'
      }
    }
  }

  






}