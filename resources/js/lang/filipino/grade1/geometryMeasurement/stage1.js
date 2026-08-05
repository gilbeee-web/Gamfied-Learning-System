export default {
  intro: {                        // scene
    blocks: [{ id: 'default', lines: [
      {
        text:'Kumusta! Ako si Marko. Ngayon, matututo tayo kung paano kilalanin ang simpleng dalawang dimensyonal na hugis. Handa na ba kayo?',
        audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Intro-Line1.mp3'
      },
    {  
      text:'Ano ba ang dalawang dimensyonal na hugis? Ang dalawang dimensyonal na hugis ay flat na hugis na may mga gilid at mga sulok',
      audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Intro-Line2.mp3'
    }
    ]}]
  },


  shapesExample: {                // scene
    blocks: [{ id: 'default', lines: [
      {text:'Eto ang mga 2 dimensoyanal na hugis!', audio:'/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Example-Line1.mp3'},
      {text:'Ito ay Tatsulok', audio:'/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Example-Line2.mp3'},
      {text:'Ito naman ay Parisukat', audio:'/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Example-Line3.mp3'},
      {text:'At ito ay Parihaba', audio:'/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Example-Line4.mp3'},
      {text:'Tara, explore natin sila isa-isa!', audio:'/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Example-Line5.mp3'}
    ]}]
  },


  triangle: {                     // scene with sub-scenes
    order: ['intro','draw','facts','examples'],    //sub-scene order
    blocks: [
      { id: 'intro', lines: [
        {
          text:'Unang hugis natin ay ang Tatsulok! Ang tatsulok pwedeng malaki o maliit… at minsan naka-baliktad pa!',
          audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Triangle-Line1.mp3'
        },
        {
          text:'Gawin natin ang isang tatsulok, sabay tayo magbilang!',
          audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Triangle-Line2.mp3'
        },
      ]},
      { id: 'draw', lines: [
        {text: 'Isa', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-1Line.mp3'},
        {text: 'Dalawa', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-2Line.mp3'},
        {text: 'Tatlo!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-3Line.mp3'},
      ]},
      { id: 'facts', lines: [
        {text:'O ayan! May 3 sides!',audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Triangle-Line3.mp3' },
        {text:'At syempre, may 3 corner din!',audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Triangle-Line4.mp3' },        
      ]},
      { id: 'examples', lines: [
        {text: 'Ito ang mga halimbawa ng tatsulok', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Triangle-Line5.mp3'},
        {text: 'Isang hiwa ng pakwan!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Triangle-Line6.mp3'},
        {text: 'Pizza!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Triangle-Line7.mp3'},
        {text: 'At cake, ano pa kaya?', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Triangle-Line8.mp3'},
      ]},
    ]
  },


  square: {
    order: ['intro','draw','facts','examples'],
    blocks: [
      { id: 'intro', lines: [
        {text: 'Ngayon, kilalanin natin si Parisukat!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line1.mp3'},
        {text: 'Espesyal ang parisukat kasi lahat ng 4 sides niya ay magkakasing haba.', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line2.mp3'},
        {text: 'Gumawa tayo ng parisukat, sabay magbilang!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line3.mp3'},
      ]},
       { id: 'draw', lines: [
        {text: 'Isa', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-1Line.mp3'},
        {text: 'Dalawa', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-2Line.mp3'},
        {text: 'Tatlo', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-3Line.mp3'},
        {text: 'Apat!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-4Line.mp3'}
      ]},
      { id: 'facts', lines: [
        {text: 'Eto ang 4 sides ng parisukat!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line4.mp3'},
        {text: 'At may 4 corner din!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line5.mp3'}
      ]},
      { id: 'examples', lines: [
        {text: 'Ito ang mga halimbawa ng Parisukat', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line6.mp3'},
        {text: 'Picture frame', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line7.mp3'},
        {text: 'Orasan', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line8.mp3'},
        {text: 'At bintana may alam pa ba kayo?', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShapes-Square-Line9.mp3'}
      ]},
    ]
  },


  rectangle: {
    order: ['intro','draw','facts','examples'],
    blocks: [
      { id: 'intro', lines: [
        {text: 'Eto naman si Parihaba!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line1.mp3'},
        {text: 'Ang Parihaba ay pwedeng nakahiga o nakatayo!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line2.mp3'},
        {text: 'Tara, sabay tayo gumuhit ng Parihaba', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line3.mp3'}        
      ]},
      { id: 'draw', lines: [
        {text: 'Isa', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-1Line.mp3'},
        {text: 'Dalawa', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-2Line.mp3'},
        {text: 'Tatlo', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-3Line.mp3'},
        {text: 'Apat!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Interactivity-4Line.mp3'}
      ]},
      { id: 'facts', lines: [
        {text: 'May 4 na sides din ang Parihaba, Pero 2 ay maikli, at 2 ay mahaba.', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line4(first).mp3'},
        {text: 'At siyempre may 4 na sulok din', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line4(second).mp3'}
      ]},
      { id: 'examples', lines: [
        {text: 'Ito ang halimbawa ng parihaba!', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line5.mp3'},
        {text: 'Pinto', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line6.mp3'},
        {text: 'Mesa', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line7.mp3'},
        {text: 'At Pisara, Meron pa ba kayong naiisip?', audio: '/audio/grade1/2d-shapes-audio/Filipino/2dShape-Rectangle-Line8.mp3'}
      ]},
    ]
  },

  interactivity: {
    order: ['intro', 'triangleQuestion', 'squareQuestion', 'rectangleQuestion'],
    blocks: [
      {id: 'intro', lines: [
        {
          text: 'Game time! Magpapakita ako ng hugis, tapos piliin niyo ang tamang sagot.', 
          audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity/2dShape-Interactivity-Line1.mp3'
        },
      ]},

      {
        id: 'triangleQuestion', 
        lines: [
          {
            text: 'Unang hugis!, Anong hugis ito?', 
            audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity/2dShape-Interactivity-Line2.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'triangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-wrong-highlighted-fil.png',
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/triangle.mp3',
              isCorrect: true
            },
            {
              key:'square', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-wrong-highlighted-fil.png', 
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/square.mp3',
              isCorrect: false
            },
            {
              key:'rectangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-wrong-highlighted-fil.png', 
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/rectangle.mp3',
              isCorrect: false
            }
          ],
          correct: "triangle",
          feedback: {
            correct: {
              text: "Tama, tatsulok yan!", 
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity/2dShape-Interactivity-correctTriangle.mp3'
            },
            hints:  {
              text: [
                "Nice Try! Naalala mo yung watermelon at pizza slices natin? parang ganitong hugis na may 3 sides, subukan natin ulit!",
                "Nice effort! Isipin mo yung slice ng cake na nakita natin may tatlong corners din katulad ng hugis nito, kaya mo ito!",
                "Nagiisip ka ng mabuti! hanapin mo yung hugis na kapareho ng triangle na ginawa natin na may 3 lines, hanapin natin ng sabay!",
                "Ang tiyaga mo! Eto ay triangle, parang yung watermelon, pizza slices at cake slices na nakita natin kanina, makukuha mo rin yung next one!"
              ], 
              audio: [
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/triangleQuestion/hint1.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/triangleQuestion/hint2.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/triangleQuestion/hint3.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/triangleQuestion/hint4.mp3'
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
            text: 'Isa pa, Anong hugis ito?', 
            audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity/2dShape-Interactivity-Line3.mp3'
          },
        ],
        question: {
          choices: [
            {
              key:'rectangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-wrong-highlighted-fil.png', 
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/rectangle.mp3',
              isCorrect: false
            },
            {
              key:'triangle', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-wrong-highlighted-fil.png', 
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/triangle.mp3',
              isCorrect: false
            },
            {
              key:'square', img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-wrong-highlighted-fil.png',
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/square.mp3', 
              isCorrect: true
            },
          ],
          correct: "square",
          feedback: {
            correct: {
              text: "Parisukat, tama!", 
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity/2dShape-Interactivity-correctSquare.mp3'
            },
            hints: {
              text: [
                "Great try! Naalala mo yung picture frame at clock na nakita natin, square sila na may apat na equal sides, subakan natin ulit!",
                "Nice thinking! Isipin mo yung window na nakita natin, pare-pareho ang haba ng 4 sides, katulad ng hugis na ito, kaya mo ito!",
                "Ang sipag mo naman! hanapin mo yung hugis na kapareho ng square na drawing natin na may 4 na equal lines, hanapin natin ng sabay!",
                "Great effort! Eto ay square tulad ng picture frame, clock at window na nakita natin kanina, kaya mo na ang susunod na tanong!"
              ], 
              audio: [
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/squareQuestion/hint1.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/squareQuestion/hint2.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/squareQuestion/hint3.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/squareQuestion/hint4.mp3',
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
            text: 'Eto pa ang isa!, Anong hugis ito?', 
            audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity/2dShape-Interactivity-Line4.mp3'
          },
          
        ],
        question: {
          choices: [
            {
              key:'square', 
              img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/square-choice-wrong-highlighted-fil.png', 
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/square.mp3',
              isCorrect: false
            },
            {
              key:'rectangle', img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/rectangle-choice-wrong-fil.png',
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/rectangle.mp3',
              isCorrect: true
            },
            {
              key:'triangle', img:'/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-text-fil.png', 
              img_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-word-highlighted-fil.png',
              img_wrong_highlighted: '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-choices/triangle-choice-wrong-highlighted-fil.png',
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity-choices/triangle.mp3', 
              isCorrect: false
            },
          ],
          correct: "rectangle",
          feedback: {
            correct: {
              text: "Parihaba, tama!", 
              audio: '/audio/grade1/2d-shapes-audio/Filipino/interactivity/2dShape-Interactivity-correctRectangle.mp3'
            },
            hints: {
              text: [
                "Good try! naalala mo yung door at table na nakita natin, rectangle sila may 2 long sides at 2 short sides, subukan natin ulit!",
                "Nice effort! isipin mo yung classroom board na nakita natin, may 4 na corners at equal ang opposite sides, tulad ng hugis na ito, kaya mo ito!",
                "Ang galing ng isip mo! hanapin mo yung hugis na pwedeng nakahiga at nakatayo, katulad ng rectangle na dinrawing natin, hanapin natin together!",
                "Ang tiyaga mo! Ito ay rectangle, tulad ng door, table at classroom board na nakita natin kanina, ang dami mo ng natutunan!"
              ], 
              audio: [
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/squareQuestion/hint1.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/squareQuestion/hint2.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/squareQuestion/hint3.mp3',
                '/audio/grade1/2d-shapes-audio/Filipino/interactivity/squareQuestion/hint3.mp3', //kulang
                
              ],
              img: [
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/rectangleQuestion/hint1.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/rectangleQuestion/hint2.png',
                '/images/grade1/lessons/geometryMeasurement/2dShapes/interactivity-hint/rectangleQuestion/hint3.png',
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
      text: 'Magaling! ngayon subukan mong piliin ang tamang hugis ng mga bagay na ito, kaya mo yan!', 
      audio: '/audio/grade1/2d-shapes-audio/Filipino/shapes-assessment-fil.mp3'
    },

    question: {
      feedback: {
        correctAudio: '/audio/common/correct.mp3',
        wrongAudio: '/audio/common/wrong.mp3'
      }
    }
  }

  
    
   
  




}