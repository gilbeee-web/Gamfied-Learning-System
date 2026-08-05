export default {
  
  intro: {
    blocks: [
      {
        id: "default",
        lines: [
          {
            text: "Hi friends! I’m Jane, today we’re going to learn about something super fun!",
            audio: "/audio/grade1/addition/english/addition-intro-1.mp3"
          },
          {
            text: "Composing and Decomposing numbers. These are special tricks that will help us add numbers easily!",
            audio: "/audio/grade1/addition/english/addition-intro-2.mp3"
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
            text: "Let’s start with composing numbers. Do you know what it means to compose?",
            audio: "/audio/grade1/addition/english/addition-ComposingIntro-1.mp3"
          },
          {
            text: "Composing means we put two numbers together to make a new, bigger number.",
            audio: "/audio/grade1/addition/english/addition-ComposingIntro-2.mp3"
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
          text: "Let's start with a simple example.",
          audio: "/audio/grade1/addition/english/addition-exampleFlower-1.mp3"
        },
        {
          text: "Okay, here you have some flowers, how many red flowers do you have?",
          audio: "/audio/grade1/addition/english/addition-exampleFlower-2.mp3"
        },
        {
          text: "Yes, two red flowers!",
          audio: "/audio/grade1/addition/english/addition-exampleFlower-3.mp3"
        },
        {
          text: "And how many yellow flowers do you have?",
          audio: "/audio/grade1/addition/english/addition-exampleFlower-4.mp3"
        },
        {
          text: "One! Great job!",
          audio: "/audio/grade1/addition/english/addition-exampleFlower-5.mp3"
        },
        
      ]},

      { id: 'numberBonds_intro', lines: [
        {
          text: "Now to combine them let's use number bonds!",
          audio: "/audio/grade1/addition/english/addition-numberBonds_intro-1.mp3"
        },
        {
          text: "Number bonds help you compose and decompose numbers easily. And we will also write it as an addition sentence.",
          audio: "/audio/grade1/addition/english/addition-numberBonds_intro-2.mp3"
        },
        
      ]},

      { id: 'numberBonds_flowers', lines: [
        {
          text: "When you combine two red flowers...",
          audio: "/audio/grade1/addition/english/addition-numberBonds_flowers-1.mp3"
        },
        {
          text: "And one white flower...",
          audio: "/audio/grade1/addition/english/addition-numberBonds_flowers-2.mp3"
        },
        {
          text: "Together you get three flowers!",
          audio: "/audio/grade1/addition/english/addition-numberBonds_flowers-3.mp3"
        },
        {
          text: "We write this as: two plus one equals three!",
          audio: "/audio/grade1/addition/english/addition-numberBonds_flowers-4.mp3"
        }
      ]},

      { id: 'exampleDonuts', lines: [
        {
          text: "Let's move on to another example.",
          audio: "/audio/grade1/addition/english/addition-exampleDonuts-1.mp3"
        },
        {
          text: "Here you have some yummy donuts! How many chocolate donuts are there?",
          audio: "/audio/grade1/addition/english/addition-exampleDonuts-2.mp3"
        },
        {
          text: "Three, perfect!",
          audio: "/audio/grade1/addition/english/addition-exampleDonuts-3.mp3"
        },
        {
          text: "And how many strawberry donuts are there?",
          audio: "/audio/grade1/addition/english/addition-exampleDonuts-4.mp3"
        },
        {
          text: "Two strawberry donuts!",
          audio: "/audio/grade1/addition/english/addition-exampleDonuts-5.mp3"
        },
      ]},

      { id: 'numberBonds_donuts', lines: [
        {
          text: "So when you combine three chocolate donuts...",
          audio: "/audio/grade1/addition/english/addition-numberBonds_donuts-1.mp3"
        },
        {
          text: "And two strawberry donuts...",
          audio: "/audio/grade1/addition/english/addition-numberBonds_donuts-2.mp3"
        },
        {
          text: "You get a total of five donuts!",
          audio: "/audio/grade1/addition/english/addition-numberBonds_donuts-3.mp3"
        },
        {
          text: "We write: three plus two equals five!",
          audio: "/audio/grade1/addition/english/addition-numberBonds_donuts-4.mp3"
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
            text: "Now let's learn decomposing with bigger numbers!",
            audio: "/audio/grade1/addition/english/addition-introDecomposing-1.mp3"
          },
          {
            text: "Decomposing is breaking down or splitting a number into smaller parts.",
            audio: "/audio/grade1/addition/english/addition-introDecomposing-2.mp3"
          }
        ]
      },

      {
        id: "example_intro",
        lines: [
          {
            text: "Let's decompose number twelve!",
            audio: "/audio/grade1/addition/english/addition-example_intro-1.mp3"
          },
          {
            text: "Here are twelve apples. How many red apples do you see?",
            audio: "/audio/grade1/addition/english/addition-example_intro-2.mp3"
          }
        ]
      },

      {
        id: "example_numberBonds",
        lines: [
          {
            text: "Seven, right! And how many yellow apples are there?",
            audio: "/audio/grade1/addition/english/addition-example_numberBonds-1.mp3"
          },
          {
            text: "Five, perfect!",
            audio: "/audio/grade1/addition/english/addition-example_numberBonds-2.mp3"
          },
          {
            text: "So when you decompose number twelve, you get seven and five!",
            audio: "/audio/grade1/addition/english/addition-example_numberBonds-3.mp3"
          },
          {
            text: "We write: seven plus five equals twelve!",
            audio: "/audio/grade1/addition/english/addition-example_numberBonds-4.mp3"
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
            text: "When we work with bigger numbers, there's a special trick called 'Making 10' that makes adding easier!",
            audio: "/audio/grade1/addition/english/addition-making10-1.mp3"
          },
          {
            text: "Look! We have eight plates here.",
            audio: "/audio/grade1/addition/english/addition-making10-2.mp3"
          },
          {
            text: "And we need to add five more plates.",
            audio: "/audio/grade1/addition/english/addition-making10-3.mp3"
          },
          {
            text: "Watch this magic trick! We take two from the five to make a complete ten!",
            audio: "/audio/grade1/addition/english/addition-making10-4.mp3"
          },
          {
            text: "Now we have ten plates...",
            audio: "/audio/grade1/addition/english/addition-making10-5.mp3"
          },
          {
            text: "Then plus three plates left over...",
            audio: "/audio/grade1/addition/english/addition-making10-6.mp3"
          },
          {
            text: "Ten and three makes thirteen!",
            audio: "/audio/grade1/addition/english/addition-making10-7.mp3"
          },
          {
            text: "So eight plus five equals thirteen!",
            audio: "/audio/grade1/addition/english/addition-making10-8.mp3"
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
          text: "Now let's practice with different types of addition problems! Sometimes we need to find the total, and sometimes we need to find a missing number.", 
          audio: '/audio/grade1/addition/english/addition-interactivity-1.mp3'
        },
      ]},
      {
        id: 'questionSum', 
        lines: [
          {
            text: "Let's start with finding the total. What is nine plus four? Remember our 'Making 10' trick!", 
            audio: '/audio/grade1/addition/english/addition-questionSum-intro.mp3'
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
              text: "Excellent! Nine plus four equals thirteen!", 
              audio: '/audio/grade1/addition/english/addition-questionSum-correct.mp3'
            },
            hints:{
               text: [
                "Great effort trying to solve this! Let's think about making 10 first. How many does 9 need to make 10? You can do this!",
                "I like how you're thinking! That’s right, 9 needs 1 more to make 10.",
                "You're getting closer! If 9 plus 1 equals 10, what’s 10 plus 3?",
                "Great persistence! The answer is 13. Remember, 9+4 is the same as 9+1+3, which is 10+3=13. You're getting better at using the making 10 strategy!"
              ],
              audio: [
                '/audio/grade1/addition/english/addition-questionSum-hint1.mp3', 
                '/audio/grade1/addition/english/addition-questionSum-hint2.mp3',
                '/audio/grade1/addition/english/addition-questionSum-hint3.mp3',
                '/audio/grade1/addition/english/addition-questionSum-hint4.mp3'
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
            text: "Now let's try a different type! We know the total is eight, and one number is five. What's the missing number?", 
            audio: '/audio/grade1/addition/english/addition-questionAddend-intro.mp3'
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
              text: "Great thinking! Five plus three equals eight!", 
              audio: '/audio/grade1/addition/english/addition-questionAddend-correct.mp3'
            },
            hints:{
              text: [
                "You're thinking hard about this! We have 5, we need 8 total.",
                "Nice try! Count up from five to eight: that's three steps.",
                "You're on the right track! remember how many steps to make 8, that's the answer!",
                "You've worked really hard! The missing number is 3. We know 5+3=8, or we can think of 8-5=3. Let's move on to the next challenge!"
              ],
              audio: [
                '/audio/grade1/addition/english/addition-questionAddend-hint1.mp3', 
                '/audio/grade1/addition/english/addition-questionAddend-hint2.mp3',
                '/audio/grade1/addition/english/addition-questionAddend-hint3.mp3',
                '/audio/grade1/addition/english/addition-questionAddend-hint4.mp3',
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
            text: "Last practice problem! We know two plus something equals ten. What number is missing?", 
            audio: '/audio/grade1/addition/english/addition-questionAddendStart-intro.mp3'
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
              text: "Perfect! Eight plus two equals ten!", 
              audio: '/audio/grade1/addition/english/addition-questionAddendStart-correct.mp3'
            },
            hints:{
              text: [
                "You're really trying hard! What number plus 2 equals 10?",
                "Good thinking! Find the pair where one number is 2.",
                "You're making progress! 2 needs 8 more to make 10.",
                "Excellent effort! The missing number is 8. We know 8+2=10, or we can think of 10-2=8. You're learning so much about addition!"
              ],
              audio: [
                '/audio/grade1/addition/english/addition-questionAddendStart-hint1.mp3', 
                '/audio/grade1/addition/english/addition-questionAddendStart-hint2.mp3',
                '/audio/grade1/addition/english/addition-questionAddendStart-hint3.mp3',
                '/audio/grade1/addition/english/addition-questionAddendStart-hint4.mp3'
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
      text: "Fantastic! You've learned a lot! Now let's play a game, you will complete addition sentence by choosing the missing number. Ready? Let’s go!", 
      audio: '/audio/grade1/addition/english/addition-assessment-intro.mp3'
    },

    question: {
      feedback: {
        correctAudio: '/audio/common/correct.mp3',
        wrongAudio: '/audio/common/wrong.mp3'
      }
    }
  }



  


}