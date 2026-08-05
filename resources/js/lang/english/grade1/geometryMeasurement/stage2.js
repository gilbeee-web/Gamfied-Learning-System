export default {
  intro: {                        // scene
      blocks: [{ id: 'default', lines: [
        {
          text:'Hello there! Today, we will learn how to tell the time using a clock!',
          audio: '/audio/grade1/clock-audio/english/Clock-Intro-Line1.mp3'
        },
      {  
        text:'This is a clock. A clock helps us know the time of day.',
        audio: '/audio/grade1/clock-audio/english/Clock-Intro-Line2.mp3'
      }
    ]}]
  },

  clockParts: {                // scene
    blocks: [{ id: 'default', lines: [
      {
        text:'This whole circle that has all the numbers and lines on it is called the face of the clock. What else do you notice about the clock?', 
        audio:'/audio/grade1/clock-audio/english/Clock-Parts-Line1.mp3'
      },
      {
        text:'There are lots of numbers, that go all the way around the clock. These number represent Hours on the clock', 
        audio:'/audio/grade1/clock-audio/english/Clock-Parts-Line2.mp3'
      },
      {
        text:'You will also notice, that there are tiny lines that go all around the clock. There are 60 lines to be exact! These little lines represent minutes. There are 60 minutes in 1 hour. What other things do you see in the clock?', 
        audio:'/audio/grade1/clock-audio/english/Clock-Parts-Line3.mp3'
      },
      {
        text:'Yes, the clock has two hands, Are they the same size?', 
        audio:'/audio/grade1/clock-audio/english/Clock-Parts-Line4.mp3'
      },
      {
        text:'No! The short hand is the hour hand. It tells us the hour', 
        audio:'/audio/grade1/clock-audio/english/Clock-Parts-Line5.mp3'
      },
      {
        text:'The long hand is the minute hand. It tells us the minutes.', 
        audio:'/audio/grade1/clock-audio/english/Clock-Parts-Line6.mp3'
      }
    ]}]
  },

  readingHour: {                // scene
    blocks: [{ id: 'default', lines: [
      {
        text:'Now let’s learn how to read a time in the clock. When the long hand points to 12, we say o’clock.',
        audio: '/audio/grade1/clock-audio/english/Clock-Hour-Line1.mp3'
      },
      {
        text:'Now the short hand points to 3. That means it’s 3 o’clock!',
        audio: '/audio/grade1/clock-audio/english/Clock-Hour-Line2.mp3'
      },
      {
        text: 'Can you tell what time is it?', 
        audio: '/audio/grade1/clock-audio/english/Clock-Hour-Line3.mp3'
      },
      {
        text: 'Yes! it’s 7 o’clock. Hour hand points to 7 and minute hand at 12, so it’s 7 o’clock', 
        audio: '/audio/grade1/clock-audio/english/Clock-Hour-Line4.mp3'
      }

    ]}]
  },


  readingHalfHour: {
    blocks: [{ id: 'default', lines: [
      {
        text:'Now that you know what o’clock means, it’s time to learn about half hours',
        audio: '/audio/grade1/clock-audio/english/Clock-HalfHour-Line1.mp3'
      },
      {
        text:'When the long hand points to 6, that means half past the hour.',
        audio: '/audio/grade1/clock-audio/english/Clock-HalfHour-Line2.mp3'
      },
      {
        text: 'The small number on this clock are the minutes. The minute hand stop at what number?', 
        audio: '/audio/grade1/clock-audio/english/Clock-HalfHour-Line3.mp3'
      },
      {
        text: 'In the 30 minutes mark, great job! Halfway around the clock is 30 minutes', 
        audio: '/audio/grade1/clock-audio/english/Clock-HalfHour-Line4.mp3'
      },
      {
        text: 'While the short hand is between 7 and 8, this is confusing! What do you think the hour is, 7 or 8?', 
        audio: '/audio/grade1/clock-audio/english/Clock-HalfHour-Line5.mp3'
      },
      {
        text: 'The hour is still 7, even though it is past the 7, until it is not point to another number. So that time means half past 7 or 7:30', 
        audio: '/audio/grade1/clock-audio/english/Clock-HalfHour-Line6.mp3'
      }
    ]}]
  },


  readingQuarterHour: {
    blocks: [{ id: 'default', lines: [
      {
        text:'When the long hand points to 3, that means quarter past the hour. Look, what number that minute hand stop?',
        audio: '/audio/grade1/clock-audio/english/Clock-QuarterHour-Line1.mp3'
      },
      {
        text:'In the 15 minutes mark, very good! The short hand is just after 4, so this is quarter past 4 or 4:15.',
        audio: '/audio/grade1/clock-audio/english/Clock-QuarterHour-Line2.mp3'
      },
      {
        text: 'When the long hand points to 9, that means quarter to the next hour. Look, what number that minute hand stop?', 
        audio: '/audio/grade1/clock-audio/english/Clock-QuarterHour-Line3.mp3'
      },
      {
        text: 'In the 45 minutes mark, great job! The short hand is almost at 7, so it’s quarter to 7.', 
        audio: '/audio/grade1/clock-audio/english/Clock-QuarterHour-Line4.mp3'
      }
    ]}]
  },



  interactivity: {
    order: ['intro', 'hourQuestion', 'halfHourQuestion', 'quarterPastHourQuestion', 'quarterNextHourQuestion'],
    blocks: [
      {id: 'intro', lines: [
        {
          text: 'Now let’s practice together! Look at the clock and tell me the time.', 
          audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-Intro.mp3'
        },
      ]},

      {
        id: 'hourQuestion', 
        lines: [
          {
            text: 'What time is it? The long hand points to 12 means o’clock and the short hand point to 8.', 
            audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-HourQuestion.mp3'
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
              audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-HourCorrect.mp3'
            },
            hints:{
              text: [
                "Great try! Remember when the long hand points to 12, it means o'clock. Let's look at the short hand again!",
                "Nice effort! Think about our lesson - the short hand tells us the hour. Which number is it pointing to?",
                "You're thinking hard! Look carefully - the short hand is pointing to 8 and the long hand is at 12. Let's find the right answer together!",
                "Great persistence! This is 8 o'clock, just like we learned when both hands are straight. You'll get the next one!"
              ],
              audio: [
                '/audio/grade1/clock-audio/english/interactivity/time-hour-hint1.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-hour-hint2.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-hour-hint3.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-hour-hint4.mp3', 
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
            text: 'The long hand points to 6 means half way hour and the short hand point between 1 and 2. What time is it?', 
            audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-HalfHourQuestion.mp3'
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
              audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-HalfHourCorrect.mp3'
            },
            hints:{
              text: [
                "Good attempt! Remember when the long hand points to 6, it means half past the hour. Let's try again!",
                "Nice thinking! The short hand is between 1 and 2, so it's half past 1. You can do this!",
                "You're working hard! Look at the short hand - it's past 1 but not at 2 yet, so it's still 1:30. Let's find it together!",
                "Great effort! This is half past 1 or 1:30, just like we learned about halfway around the clock. You're learning so much!"
              ],
              audio: [
                '/audio/grade1/clock-audio/english/interactivity/time-halfHour-hint1.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-halfHour-hint2.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-halfHour-hint3.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-halfHour-hint4.mp3', 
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
            text: 'The long hand points to 3, means quarter past the hour, and the short hand points just after 3. What time is it?', 
            audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-QuarterPastQuestion.mp3'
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
              audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-QuarterPastCorrect.mp3'
            },
            hints:{
              text: [
                "Good try! Remember when the long hand points to 3, it means quarter past the hour. Let's look again!",
                "Nice effort! The short hand is just after 3, so it's quarter past 3. You've got this!",
                "You're thinking well! Look at both hands - long hand at 3 means 15 minutes past, short hand just past 3. Let's find the answer!",
                "Great persistence! This is quarter past 3 or 3:15, just like we practiced. You're becoming a time expert!"
              ],
              audio: [
                '/audio/grade1/clock-audio/english/interactivity/time-pastHour-hint1.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-pastHour-hint2.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-pastHour-hint3.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-pastHour-hint4.mp3', 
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
            text: 'The long hand points to 9 means quarter to the next hour, and the short hand points almost at 7. What time is it?', 
            audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-QuarterNextHourQuestion.mp3'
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
              audio: '/audio/grade1/clock-audio/english/interactivity/Clock-Interactivity-QuarterNextHourCorrect.mp3'
            },
            hints:{
              text: [
                "Good attempt! Remember when the long hand points to 9, it means quarter to the next hour. Let's try again!",
                "Nice thinking! The short hand is almost at 7, so it's quarter to 7. You can do it!",
                "You're working hard! Look carefully - long hand at 9 means 45 minutes, short hand almost at 7 means it's 6:45. Let's find it together!",
                "Great effort! This is quarter to 7 or 6:45, just like we learned about the clock being almost to the next hour. Nice try!"
              ],
              audio: [
                '/audio/grade1/clock-audio/english/interactivity/time-nextHour-hint1.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-nextHour-hint2.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-nextHour-hint3.mp3', 
                '/audio/grade1/clock-audio/english/interactivity/time-nextHour-hint4.mp3', 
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
      text: 'Well done! Now can you help me to read the time of these clocks? I know you can do it!', 
      audio: '/audio/grade1/clock-audio/english/clock-assessment-eng.mp3'
    },

    question: {
      feedback: {
        correctAudio: '/audio/common/correct.mp3',
        wrongAudio: '/audio/common/wrong.mp3'
      }
    }
  }

  






}