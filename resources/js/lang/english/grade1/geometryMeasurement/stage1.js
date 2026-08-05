export default {

  intro: {                        // scene
    blocks: [{ id: 'default', lines: [
      {
        text:'Hi there! I am Marco. Today, we are going to learn how to identify simple 2 dimensional shapes, Are you ready?',
        audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Intro-Line1.mp3'
      },
    {  
      text:'What are 2D shapes? 2 dimensional shapes are flat shapes and they have sides and corners!',
      audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Intro-Line2.mp3'
    }
    ]}]
  },

  
  shapesExample: {                // scene
    blocks: [{ id: 'default', lines: [
      {text:'Here are some 2D shapes!', audio:'/audio/grade1/2d-shapes-audio/English/2dShapes-Example-Line1.mp3'},
      {text:'This is a Triangle', audio:'/audio/grade1/2d-shapes-audio/English/2dShapes-Example-Line2.mp3'},
      {text:'This is a Square', audio:'/audio/grade1/2d-shapes-audio/English/2dShapes-Example-Line3.mp3'},
      {text:'And this is a Rectangle', audio:'/audio/grade1/2d-shapes-audio/English/2dShapes-Example-Line4.mp3'},
      {text:'Let’s explore them one by one!', audio:'/audio/grade1/2d-shapes-audio/English/2dShapes-Example-Line5.mp3'}
    ]}]
  },


  triangle: {                     // scene with sub-scenes
    order: ['intro','draw','facts','examples'],    //sub-scene order
    blocks: [
      { id: 'intro', lines: [
        {
          text:'Our first shape is the Triangle! Triangles can be big or small… and they can even be upside down!',
          audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Triangle-Line1.mp3'
        },
        {
          text:'Let’s draw a Triangle together. Count with me!',
          audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Triangle-Line2.mp3'
        },
      ]},
      { id: 'draw', lines: [
        {text: 'One line', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-1Line.mp3'},
        {text: 'Two lines', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-2Line.mp3'},
        {text: 'Three lines!', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-3Line.mp3'},
      ]},
      { id: 'facts', lines: [
        {text:'Look! That’s 3 sides!',audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Triangle-Line3.mp3' },
        {text:'Triangle has also 3 corners!',audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Triangle-Line4.mp3' },        
      ]},
      { id: 'examples', lines: [
        {text: 'Now let’s have example of triangles!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Triangle-Line5.mp3'},
        {text: 'A Watermelon!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Triangle-Line6.mp3'},
        {text: 'A Pizza!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Triangle-Line7.mp3'},
        {text: 'And a slice of cake, What else?', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Triangle-Line8.mp3'},
      ]},
    ]
  },


  square: {
    order: ['intro','draw','facts','examples'],
    blocks: [
      { id: 'intro', lines: [
        {text: 'Now, let’s meet the Square!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line1.mp3'},
        {text: 'A square is special because all 4 sides are the same length.', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line2.mp3'},
        {text: 'Let’s draw a Square together. Count with me!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line3.mp3'},
      ]},
      { id: 'draw', lines: [
        {text: 'One line', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-1Line.mp3'},
        {text: 'Two lines', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-2Line.mp3'},
        {text: 'Three lines!', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-3Line.mp3'},
        {text: 'Four lines!', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-4Line.mp3'}
      ]},
      { id: 'facts', lines: [
        {text: 'These are the four sides of Square!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line4.mp3'},
        {text: 'Square has also 4 corners!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line5.mp3'}
      ]},
      { id: 'examples', lines: [
        {text: 'Let’s have some examples of square!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line6.mp3'},
        {text: 'A picture frame', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line7.mp3'},
        {text: 'A clock', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line8.mp3'},
        {text: 'And a window, Can you give me more?', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Square-Line9.mp3'}
      ]},
    ]
  },


  rectangle: {
    order: ['intro','draw','facts','examples'],
    blocks: [
      { id: 'intro', lines: [
        {text: 'This shape is a Rectangle!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line1.mp3'},
        {text: 'Rectangle can lie down or stand tall', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line2.mp3'},
        {text: 'Let’s draw a rectangle together!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line3.mp3'}        
      ]},
      { id: 'draw', lines: [
        {text: 'One line', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-1Line.mp3'},
        {text: 'Two lines', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-2Line.mp3'},
        {text: 'Three lines!', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-3Line.mp3'},
        {text: 'Four lines!', audio: '/audio/grade1/2d-shapes-audio/English/2dShape-Interactivity-4Line.mp3'}
      ]},
      { id: 'facts', lines: [
        {text: 'A rectangle has 4 sides too! But 2 are long, and 2 are short. These are the four sides of Rectangle!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line4.mp3'},
        {text: 'Rectangle has also 4 corners!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line5.mp3'}
      ]},
      { id: 'examples', lines: [
        {text: 'Here are some rectangles we see every day!', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line6.mp3'},
        {text: 'A door', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line7.mp3'},
        {text: 'A table', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line8.mp3'},
        {text: 'And a classroom board, Can you give me more?', audio: '/audio/grade1/2d-shapes-audio/English/2dShapes-Rectangle-Line9.mp3'}
      ]},
    ]
  },


  interactivity: {
    order: ['intro', 'triangleQuestion', 'squareQuestion', 'rectangleQuestion'],
    blocks: [
      {id: 'intro', lines: [
        {
          text: 'Let’s play a guessing game! I’ll show you a shape, and you choose the right answer.', 
          audio: '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-Interactivity-Line1.mp3'
        },
      ]},

      {
        id: 'triangleQuestion', 
        lines: [
          {
            text: 'Here’s the first one!, What shape is it?', 
            audio: '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-Interactivity-Line2.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'triangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-text.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-word-highlighted.png', 
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-wrong-highlighted.png',
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/triangle.mp3',
              isCorrect: true
            },
            {
              key:'square', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-text.png',
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-word-highlighted.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-wrong-highlighted.png',
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/square.mp3',
              isCorrect: false
            },
            {
              key:'rectangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-text.png',
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-word-highlighted.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-wrong-highlighted.png',
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/rectangle.mp3',
              isCorrect: false
            }
          ],
          correct: "triangle",
          feedback: {
            correct: {
              text: "Yes, that’s a Triangle!", 
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-Interactivity-correctTriangle.mp3'
            },
            hints:   {
              text: [
                "Great try! Remember our watermelon and pizza slices? They were like this shapes with 3 sides! Let's try again!", 
                "Nice effort! Think about the slice of cake we saw - it had 3 corners just like this shape! You can do this!",
                "You're thinking hard! Look for the shape that matches the triangle we drew with 3 lines. Let's find it together!",
                "Great persistence! This is a triangle, just like the watermelon, pizza, and cake slices we saw earlier. You'll get the next one!"
              ], 
              audio: [
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-triangle-hint1.mp3',
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-triangle-hint2.mp3',
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-triangle-hint3.mp3',
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-triangle-hint4.mp3',
              ],
              img:[
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/triangleQuestion/hint1.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/triangleQuestion/hint2.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/triangleQuestion/hint3.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/triangleQuestion/hint4.png',
              ]
            },
          }
        }
      },
      
      {
        id: 'squareQuestion', 
        lines: [
          {
            text: 'Another one, What shape is it?', 
            audio: '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-Interactivity-Line3.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'rectangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-text.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-word-highlighted.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-wrong-highlighted.png', 
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/rectangle.mp3',
              isCorrect: false
            },
            {
              key:'triangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-text.png',
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-word-highlighted.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-wrong-highlighted.png',
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/triangle.mp3', 
              isCorrect: false
            },
            {
              key:'square', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-text.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-word-highlighted.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-wrong-highlighted.png',
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/square.mp3', 
              isCorrect: true
            },
          ],
          correct: "square",
          feedback: {
            correct: {
              text: "Square, Very good!", 
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-Interactivity-correctSquare.mp3'
            },
            hints:   {
              text: [
                "Great try! Remember the picture frame and clock we saw? They were squares with 4 equal sides! Let's try again!",
                "Nice thinking! Think about the window we saw - all four sides were the same length, just like this shape! You've got this!",
                "You're working hard! Look for the shape that matches the square we drew with 4 equal lines. Let's find it together!",
                "Great effort! This is a square, just like the picture frame, clock, and window we saw earlier. You're becoming a shape expert!"
              ], 
              audio: [
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-square-hint1.mp3', 
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-square-hint2.mp3', 
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-square-hint3.mp3', 
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-square-hint4.mp3'
              ],
              img: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/squareQuestion/hint1.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/squareQuestion/hint2.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/squareQuestion/hint3.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/squareQuestion/hint4.png',
              ]
            },
          }
        }
      },

      {
        id: 'rectangleQuestion', 
        lines: [
          {
            text: 'Here’s the other one!, What shape is it?', 
            audio: '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-Interactivity-Line4.mp3'
          },
          
        ],
        question: {
          choices: [
            {
              key:'square', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-text.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-word-highlighted.png', 
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-wrong-highlighted.png',
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/square.mp3',
              isCorrect: false
            },
            {
              key:'rectangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-text.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-word-highlighted.png', 
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-wrong-highlighted.png',
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/rectangle.mp3',
              isCorrect: true
            },
            {
              key:'triangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-text.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-word-highlighted.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-wrong-highlighted.png',
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity-choices/triangle.mp3', 
              isCorrect: false
            },
          ],
          correct: "rectangle",
          feedback: {
            correct: {
              text: "Rectangle, Great job!", 
              audio: '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-Interactivity-correctRectangle.mp3'
            },
            hints:   {
              text: [
                "Good try! Remember the door and table we saw? They were rectangles with 2 long sides and 2 short sides! Let's try again!",
                "Nice effort! Think about the classroom board we saw - it had 4 corners with opposite sides equal, just like this shape! You can do this!",
                "You're thinking well! Look for the shape that can lie down or stand tall, like the rectangle we drew. Let's find it together!",
                "Great persistence! This is a rectangle, just like the door, table, and classroom board we saw earlier. You're learning so much!"
              ], 
              audio: [
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-rectangle-hint1.mp3',  
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-rectangle-hint2.mp3',
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-rectangle-hint3.mp3',
                '/audio/grade1/2d-shapes-audio/English/interactivity/2dShapes-rectangle-hint4.mp3'
              ],
              img: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/rectangleQuestion/hint1.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/rectangleQuestion/hint2.png',
                '',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/rectangleQuestion/hint4.png',
              ]
            },
          }
        }
      }
    ],
  },


  assessment: {
    intro: {
      text: 'Great job! Now can you help me to choose the shapes of these objects? You can do it!', 
      audio: '/audio/grade1/2d-shapes-audio/English/shapes-assessment-eng.mp3'
    },

    question: {
      feedback: {
        correctAudio: '/audio/common/correct.mp3',
        wrongAudio: '/audio/common/wrong.mp3'
      }
    }
  }












  
}