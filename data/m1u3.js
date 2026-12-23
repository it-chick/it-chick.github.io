/* Music Foundations, Unit 3 (test lesson). Made by dev/music-track/build_m1u3.js */
ICA.addUnit({
 "id": "m1u3",
 "track": "m1",
 "n": 3,
 "title": "Reading Pitch",
 "icon": "🎼",
 "blurb": "Find your way around the piano keys, learn the names of the notes, and read a melody from the page.",
 "goals": [
  "Find any C on a piano in a second or two",
  "Say what an octave is, and hear one",
  "Play a short tune with three keys"
 ],
 "lessons": [
  {
   "id": "m1u3-l1",
   "title": "Meet the keyboard: finding C",
   "minutes": 45,
   "goals": [
    "Tell which side of the keyboard is low, and which is high",
    "Use the black keys as a map",
    "Find every C, and middle C",
    "Play a three-note tune"
   ],
   "hook": {
    "q": "A full-size piano has 88 keys, and 52 of them are white. How many **different letter names** do the white keys need?",
    "options": [
     "52",
     "26, one for each letter of the alphabet",
     "7"
    ],
    "answer": 2,
    "reveal": "**Only seven: A, B, C, D, E, F and G.** After G, the names start again at A. The same small pattern repeats from one end of the piano to the other. Learn it once, and you know the whole keyboard."
   },
   "learn": [
    {
     "h": "Go on, press something",
     "body": [
      {
       "lead": "You don’t need to know anything yet. Here’s a piano. Tap the keys and listen."
      },
      {
       "piano": {
        "range": "full",
        "start": "C4",
        "say": "Play anything you like. Two fingers at once work, too."
       },
       "cap": "The little keyboard at the top is the **whole piano**. The gold frame shows the part in front of you. Slide it to travel, or tap **Big piano** to fill your screen."
      },
      "Did some keys sound nice together, and others a little sour? Good. You’re already listening like a musician.",
      {
       "tip": "No sound? Check your phone’s volume, and Settings → Sound effects. Phone speakers are weak on low notes, so headphones help."
      }
     ]
    },
    {
     "h": "Left is low, right is high",
     "body": [
      "On a piano, the sound gets **higher** as you move to the right, and **lower** as you move to the left. Musicians call this highness or lowness of a sound its **[[music-pitch|pitch]]**.",
      "It’s about the sound, not the place. The keys are all at the same height, and a high note can be very quiet.",
      {
       "piano": {
        "range": "full",
        "start": "C4",
        "steps": [
         {
          "ask": "Press the **lowest** key on the whole piano.",
          "ok": [
           "low"
          ],
          "name": false,
          "hint": "Slide the gold frame all the way to the left.",
          "yes": "That deep growl is the lowest note."
         },
         {
          "ask": "Now press the **highest** key.",
          "ok": [
           "high"
          ],
          "name": false,
          "hint": "Slide the gold frame all the way to the right.",
          "yes": "And that tiny “ping” is the highest."
         }
        ],
        "done": "You’ve just crossed all 88 keys."
       }
      }
     ]
    },
    {
     "h": "The black keys are your map",
     "body": [
      "Without the black keys, every white key would look the same. You’d be lost. But look at the black keys: they come in groups of **two** and **three**, again and again.",
      {
       "fig": "<svg viewBox=\"0 0 340 126\"><rect class=\"kw\" x=\"2.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"26.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"74.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"98.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"122.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"146.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"170.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"194.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"218.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"266.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kw\" x=\"314.0\" y=\"26\" width=\"24.0\" height=\"96\" rx=\"3\"/><rect class=\"kb\" x=\"16.9\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"45.2\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"88.2\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"115.0\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"141.9\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"184.9\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"213.2\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"256.2\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"283.0\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><rect class=\"kb\" x=\"309.9\" y=\"26\" width=\"13.9\" height=\"57.6\" rx=\"2\"/><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M16.9 22v-5H59.1v5\"/><text class=\"d-inkf\" x=\"38.0\" y=\"12\" text-anchor=\"middle\">two</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M88.2 22v-5H155.8v5\"/><text class=\"d-inkf\" x=\"122.0\" y=\"12\" text-anchor=\"middle\">three</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M184.9 22v-5H227.1v5\"/><text class=\"d-inkf\" x=\"206.0\" y=\"12\" text-anchor=\"middle\">two</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M256.2 22v-5H323.8v5\"/><text class=\"d-inkf\" x=\"290.0\" y=\"12\" text-anchor=\"middle\">three</text></svg>",
       "alt": "Two groups of piano keys. The black keys are marked from left to right: two, three, two, three.",
       "cap": "Two, three, two, three. The pattern never changes."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press a black key in a group of **two**.",
          "ok": [
           "black2"
          ],
          "name": false,
          "hint": "Look for two black keys with a wide gap on both sides.",
          "yes": "Yes, a group of two."
         },
         {
          "ask": "Now a black key in a group of **three**.",
          "ok": [
           "black3"
          ],
          "name": false,
          "hint": "Count the black keys that stand together.",
          "yes": "Yes, a group of three."
         }
        ],
        "done": "Now you can read the map."
       }
      }
     ]
    },
    {
     "h": "Meet C",
     "body": [
      "Here’s the one rule to remember:",
      {
       "key": "**C** is the white key just to the **left of two black keys**."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 128\"><rect class=\"kw on\" x=\"2.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"98.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"146.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"194.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kb\" x=\"31.8\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><rect class=\"kb\" x=\"88.4\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><rect class=\"kb\" x=\"174.3\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><rect class=\"kb\" x=\"228.1\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><rect class=\"kb\" x=\"281.8\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><text class=\"kt\" x=\"26.0\" y=\"115\" text-anchor=\"middle\">C</text></svg>",
       "alt": "Seven white keys and five black keys. The first white key, just left of the two black keys, is marked C.",
       "cap": "Two black keys, then one step to the left: C."
      },
      {
       "h": "Your turn"
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press any **C**.",
          "ok": [
           "C"
          ],
          "hint": "Find two black keys. C is the white key just left of them.",
          "yes": "That’s C!"
         },
         {
          "ask": "Now find **every C** in the bright part of the piano.",
          "ok": [
           "C"
          ],
          "all": true,
          "hint": "Find two black keys. C is the white key just left of them.",
          "yes": "You found them all."
         }
        ],
        "done": "There are three: one low, one in the middle and one high."
       }
      },
      "Did you press **F** by mistake? It happens a lot. F is also just left of a black group, but that group has **three** keys. Count first, then press."
     ]
    },
    {
     "h": "Same name, different height",
     "body": [
      "Press one C, and then the next C to the right. One is clearly higher. But they also sound strangely alike, as if they were the same note in different clothes.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "marks": [
         "C4",
         "C5",
         "C6"
        ],
        "say": "The three Cs are marked. Try them one after another, and then two together."
       }
      },
      "The distance from one C to the next is called an **[[music-octave|octave]]**. The word comes from “eight”: count the white keys from C to C, with both Cs, and you get 8. Notes that are an octave apart share one letter name.",
      "You may have heard this many times. When men, women and children sing “the same tune” together, they often sing it an octave apart."
     ]
    },
    {
     "h": "Middle C",
     "body": [
      "A full-size piano has eight Cs, so people needed a way to talk about one of them. The most famous is **[[music-middle-c|middle C]]**. It’s the fourth C from the left, close to the middle of the piano.",
      "Musicians often add a number: middle C is **C4**, and the next one up is C5.",
      {
       "table": [
        [
         "Name",
         "Which C",
         "How it sounds"
        ],
        [
         "C3",
         "One octave below middle C",
         "Low, like a deep speaking voice"
        ],
        [
         "**C4**",
         "**Middle C**",
         "**In the middle: most people can sing it**"
        ],
        [
         "C5",
         "One octave above middle C",
         "High and bright"
        ]
       ]
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "G3",
        "steps": [
         {
          "ask": "The bright part goes from C3 to C5. Press **middle C**.",
          "ok": [
           "C4"
          ],
          "name": false,
          "hint": "There are three Cs here. Middle C is the one in the middle.",
          "yes": "That’s middle C, or C4."
         }
        ],
        "done": "Look at the little piano at the top: it’s close to the middle. Now try to sing it."
       }
      },
      {
       "tip": "Some small keyboards have fewer keys, so middle C isn’t the fourth C there. Look for the C closest to the middle, or check the manual."
      }
     ]
    },
    {
     "h": "Your first tune",
     "body": [
      "You know C. Put one finger on it. The next two white keys to the right are **D** and **E**. Three keys are enough for a real song.",
      "“Hot Cross Buns” started in the streets of England. Sellers called it out to sell warm spiced buns at Easter time. The cry was already known in 1733. Later it became a children’s song, and many beginners learn it first.",
      {
       "piano": {
        "from": "C4",
        "to": "G4",
        "names": true,
        "say": "Tap **Hear it** first. Then tap **Follow the lights** and play it yourself.",
        "tune": [
         [
          "E4",
          1
         ],
         [
          "D4",
          1
         ],
         [
          "C4",
          2
         ],
         [
          "E4",
          1
         ],
         [
          "D4",
          1
         ],
         [
          "C4",
          2
         ],
         [
          "C4",
          0.5
         ],
         [
          "C4",
          0.5
         ],
         [
          "C4",
          0.5
         ],
         [
          "C4",
          0.5
         ],
         [
          "D4",
          0.5
         ],
         [
          "D4",
          0.5
         ],
         [
          "D4",
          0.5
         ],
         [
          "D4",
          0.5
         ],
         [
          "E4",
          1
         ],
         [
          "D4",
          1
         ],
         [
          "C4",
          2
         ]
        ],
        "bpm": 100,
        "tuneDone": "**You just played a whole tune!** Turn the letters off with **Letters**, and try it from memory."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "The first three notes go **down**: E, D, C.",
        "Then the same three again.",
        "Four quick Cs and four quick Ds in the middle.",
        "E, D, C to finish. The last C sounds like coming home."
       ]
      },
      "It doesn’t matter if it was slow. Slow and right is how everyone starts, on every instrument."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "The same black-and-white pattern is on pianos, organs, accordions with keys, toy keyboards and music apps. If you can find C on one, you can find it on all of them.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Pressing F instead of C",
         "Count the black keys to the right. C has two, F has three"
        ],
        [
         "Looking for C in the very middle of the piano",
         "Middle C is a little left of the middle. Use the black keys"
        ],
        [
         "Thinking that “high” means “loud”",
         "High is about pitch. You can play a high note very softly"
        ],
        [
         "Counting 7 white keys from C to C",
         "Count both Cs. Then it’s 8, and that’s an octave"
        ]
       ]
      },
      {
       "terms": [
        "music-pitch",
        "music-octave",
        "music-middle-c",
        "music-keyboard-pattern"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u3-l1-x1",
     "after": 3,
     "type": "keys",
     "q": "No letters this time. Find **C**, three times.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press the **lowest C**.",
        "ok": [
         "C4"
        ],
        "hint": "Find two black keys. C is the white key just left of them.",
        "yes": "Yes."
       },
       {
        "ask": "Press the **C in the middle**.",
        "ok": [
         "C5"
        ],
        "hint": "It’s one octave higher. Find two black keys. C is the white key just left of them.",
        "yes": "Yes."
       },
       {
        "ask": "Press the **highest C**.",
        "ok": [
         "C6"
        ],
        "hint": "It’s the last key on the right.",
        "yes": "Yes."
       }
      ],
      "done": "All three."
     },
     "why": "Every C is just left of two black keys. The part that you can play stops at the last C, but the pattern goes on: look at the little piano at the top."
    },
    {
     "id": "m1u3-l1-x2",
     "after": 3,
     "type": "mcq",
     "q": "Which marked key is **C**?",
     "fig": "<svg viewBox=\"0 0 340 118\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"44.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"86.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"128.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"170.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"212.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"254.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"296.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"68.8\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"115.8\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"162.9\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"238.0\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"287.6\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"65.0\" y=\"105\" text-anchor=\"middle\">1</text><text class=\"kt\" x=\"149.0\" y=\"105\" text-anchor=\"middle\">2</text><text class=\"kt\" x=\"233.0\" y=\"105\" text-anchor=\"middle\">3</text><text class=\"kt\" x=\"275.0\" y=\"105\" text-anchor=\"middle\">4</text></svg>",
     "alt": "White keys from left to right, with four of them marked. Key 1 is just left of three black keys. Key 2 is between the second and third of those black keys. Key 3 is just left of the next group, which has two black keys. Key 4 is between those two.",
     "options": [
      {
       "t": "1",
       "why": "There are three black keys to its right. That’s F."
      },
      {
       "t": "2",
       "why": "It’s between two keys of a group of three. That’s A."
      },
      {
       "t": "3",
       "ok": true,
       "why": "There are two black keys to its right. That’s C."
      },
      {
       "t": "4",
       "why": "It’s between two black keys, one white key too far to the right. That’s D."
      }
     ]
    },
    {
     "id": "m1u3-l1-x3",
     "after": 4,
     "type": "match",
     "q": "Match each word with its meaning.",
     "pairs": [
      [
       "Pitch",
       "How high or low a sound is",
       "It isn’t about how loud the sound is."
      ],
      [
       "Octave",
       "The distance from one C to the next C",
       "Notes an octave apart share a letter name."
      ],
      [
       "Middle C",
       "The C near the center of a piano",
       "Its number name is C4."
      ],
      [
       "Black-key pattern",
       "Groups of two and three",
       "It repeats along the whole keyboard."
      ]
     ]
    },
    {
     "id": "m1u3-l1-x4",
     "after": 5,
     "type": "number",
     "q": "Suppose a small keyboard starts on a C and ends on a C. It has **four** Cs. How many octaves is it from the first C to the last?",
     "answer": 3,
     "tol": 0,
     "unit": "octaves",
     "why": "Count the jumps, not the keys: C to C, to C, to C. That’s 3 jumps.",
     "wrongs": [
      {
       "v": 4,
       "why": "That’s the number of Cs. Between four Cs there are only three jumps."
      },
      {
       "v": 8,
       "why": "Eight is the number of white keys in one octave, from C to C."
      }
     ],
     "hint2": "Draw four dots, and count the spaces between them."
    },
    {
     "id": "m1u3-l1-x5",
     "after": 5,
     "type": "order",
     "q": "You’re in front of a full-size piano. Put the steps to **middle C** in order.",
     "items": [
      {
       "t": "Look at the middle of the piano",
       "why": "It saves you from searching all 88 keys."
      },
      {
       "t": "Find the closest group of two black keys",
       "why": "The black keys are the map."
      },
      {
       "t": "Go to the white key just to their left",
       "why": "That’s always a C."
      },
      {
       "t": "Play it, and count the Cs from the left end to check",
       "why": "Middle C is the fourth C from the left."
      }
     ]
    },
    {
     "id": "m1u3-l1-x6",
     "after": 7,
     "type": "spot",
     "q": "Imagine a friend sends you these notes about the piano. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "The sound gets higher when you move to the right.",
       "flag": false,
       "why": "Right is high, and left is low."
      },
      " ",
      {
       "t": "C is just left of three black keys.",
       "flag": true,
       "why": "That’s F. C is just left of two black keys."
      },
      " ",
      {
       "t": "Two Cs that are next to each other are an octave apart.",
       "flag": false,
       "why": "From one C to the next is one octave."
      },
      " ",
      {
       "t": "The white keys use all 26 letters.",
       "flag": true,
       "why": "They use seven, A to G, and then start again."
      },
      " ",
      {
       "t": "A high note is always a loud note.",
       "flag": true,
       "why": "Pitch and loudness are two different things."
      }
     ]
    },
    {
     "id": "m1u3-l1-x7",
     "after": 6,
     "type": "keys",
     "q": "Play the first line of “Hot Cross Buns” without the letters: **E, D, C**.",
     "piano": {
      "from": "C4",
      "to": "G4",
      "steps": [
       {
        "ask": "**E**. It’s just right of the two black keys.",
        "ok": [
         "E"
        ],
        "hint": "E is just right of the two black keys.",
        "yes": "E."
       },
       {
        "ask": "**D**. It’s between the two black keys.",
        "ok": [
         "D"
        ],
        "hint": "D is between the two black keys.",
        "yes": "D."
       },
       {
        "ask": "**C**. You know this one!",
        "ok": [
         "C"
        ],
        "hint": "Find two black keys. C is the white key just left of them.",
        "yes": "C."
       }
      ],
      "done": "That’s the whole first line."
     },
     "why": "E, D, C goes down three white keys in a row. Two black keys give you all three names."
    }
   ],
   "apply": {
    "intro": "Take the map out into the world. No instrument is needed.",
    "tasks": [
     {
      "t": "Find C somewhere else",
      "how": [
       "Find another keyboard: a real piano, a toy, a music app or a photo of a piano.",
       "Find the groups of two black keys.",
       "Put your finger on every C. How many are there?"
      ],
      "write": "I found a keyboard in/on… It has … Cs. The hardest part was…"
     },
     {
      "t": "Play the tune from memory",
      "how": [
       "Go back to the piano in “Your first tune”, and turn the letters off.",
       "Play “Hot Cross Buns” without the lights, as slowly as you like.",
       "Sing or hum along. Did your voice go down when your finger did?"
      ],
      "write": "I needed … tries. The place where I got stuck was…"
     }
    ],
    "proof": "The number of Cs that you found, or one sentence about playing the tune."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “The Keyboard and the Grand Staff” (the first part, on the keyboard)",
     "note": "The second part is about the staff. That comes later in this unit."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: The Keyboard and the Grand Staff",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/the-keyboard-and-grand-staff/"
    },
    {
     "t": "Baylor University, Piano Basics: the keyboard (groups of black keys, low and high, 88 keys)",
     "url": "https://openbooks.library.baylor.edu/pianobasics/?p=721"
    },
    {
     "t": "Milne Publishing, Fundamentals, Function, and Form: Pitch (middle C, the octave)",
     "url": "https://milnepublishing.geneseo.edu/fundamentals-function-form/chapter/5-pitch/"
    },
    {
     "t": "Musopen: Reading Music, Pitch (C1 to C4, middle C)",
     "url": "https://musopen.org/es/education/misc/music-theory/reading-music-pitch"
    },
    {
     "t": "The Traditional Ballad Index: Hot Cross Buns (a street cry, mentioned in 1733)",
     "url": "https://balladindex.org/Ballads/OpOx084.html"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "m1u3-q01",
   "lesson": "m1u3-l1",
   "level": 1,
   "q": "Where is C on a piano?",
   "options": [
    {
     "t": "Just left of two black keys",
     "ok": true,
     "why": "Two black keys to the right means C."
    },
    {
     "t": "Just left of three black keys",
     "why": "That’s where F is."
    },
    {
     "t": "Just right of two black keys",
     "why": "That’s where E is."
    },
    {
     "t": "Between two black keys",
     "why": "D, G and A are between black keys. C isn’t."
    }
   ]
  },
  {
   "id": "m1u3-q02",
   "lesson": "m1u3-l1",
   "level": 1,
   "q": "You move your finger to the **right** on a piano. What happens to the sound?",
   "options": [
    {
     "t": "It gets lower",
     "why": "That happens when you move to the left."
    },
    {
     "t": "It gets higher",
     "ok": true,
     "why": "Right is high, and left is low."
    },
    {
     "t": "It gets louder",
     "why": "Loudness depends on how you press the key, not on the place."
    },
    {
     "t": "It gets longer",
     "why": "The place doesn’t decide how long you hold a note."
    }
   ]
  },
  {
   "id": "m1u3-q03",
   "lesson": "m1u3-l1",
   "level": 2,
   "q": "You press a white key with **three** black keys just to its right. Which note is it?",
   "options": [
    {
     "t": "C",
     "why": "C has two black keys to its right."
    },
    {
     "t": "E",
     "why": "E has a white key right next to it, and no black key between them."
    },
    {
     "t": "F",
     "ok": true,
     "why": "F is just left of the group of three."
    },
    {
     "t": "B",
     "why": "B is just right of a group of three, not left of it."
    }
   ]
  },
  {
   "id": "m1u3-q04",
   "lesson": "m1u3-l1",
   "level": 2,
   "q": "Two notes have the same letter name and are next to each other on the piano, such as C4 and C5. How far apart are they?",
   "options": [
    {
     "t": "One white key",
     "why": "The next white key after C is D."
    },
    {
     "t": "Four keys",
     "why": "The 4 in C4 is only a number for the place on the piano."
    },
    {
     "t": "Three black keys",
     "why": "Black keys are the map. They aren’t a unit of distance."
    },
    {
     "t": "One octave",
     "ok": true,
     "why": "From one C to the next C is an octave."
    }
   ]
  },
  {
   "id": "m1u3-q05",
   "lesson": "m1u3-l1",
   "level": 3,
   "q": "Suppose a keyboard’s lowest key is C, and it has 15 white keys. How many Cs does it have?",
   "options": [
    {
     "t": "3",
     "ok": true,
     "why": "Keys 1, 8 and 15 are Cs."
    },
    {
     "t": "2",
     "why": "That’s only one octave: 8 white keys."
    },
    {
     "t": "4",
     "why": "For four Cs you’d need 22 white keys."
    },
    {
     "t": "15",
     "why": "Only every seventh white key after the first one is a C."
    }
   ]
  },
  {
   "id": "m1u3-q06",
   "lesson": "m1u3-l1",
   "level": 3,
   "q": "A woman and her young son sing the same song. Her notes and his have the same names, but his sound higher. What’s the best explanation?",
   "options": [
    {
     "t": "He’s singing louder",
     "why": "Louder doesn’t mean higher."
    },
    {
     "t": "They’re singing an octave apart",
     "ok": true,
     "why": "Notes an octave apart share a name and sound alike."
    },
    {
     "t": "One of them is singing the wrong song",
     "why": "The note names match, so the song is right."
    },
    {
     "t": "Their notes only look the same on paper",
     "why": "They share names because they really are octaves of each other."
    }
   ]
  }
 ],
 "checkpoint": [
  "m1u3-q01",
  "m1u3-q02",
  "m1u3-q03",
  "m1u3-q04",
  "m1u3-q05",
  "m1u3-q06"
 ],
 "codex": [
  {
   "id": "music-keyboard-map",
   "title": "The piano keyboard: a map in twos and threes",
   "aka": [
    "piano keys",
    "keyboard layout",
    "finding C",
    "middle C"
   ],
   "tags": [
    "music",
    "piano"
   ],
   "checked": "2026-12-23",
   "summary": "How to find any note on a piano by looking at the black keys.",
   "levels": {
    "starter": [
     "The black keys come in groups of two and three. They tell you where you are.",
     {
      "key": "C is just left of two black keys. F is just left of three."
     },
     "Left is low, and right is high. After seven white keys, the names start again."
    ],
    "builder": [
     {
      "fig": "<svg viewBox=\"0 0 340 118\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"98.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"146.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"194.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"31.8\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"88.4\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"174.3\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"228.1\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"281.8\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"26.0\" y=\"105\" text-anchor=\"middle\">C</text><text class=\"kt\" x=\"74.0\" y=\"105\" text-anchor=\"middle\">D</text><text class=\"kt\" x=\"122.0\" y=\"105\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"170.0\" y=\"105\" text-anchor=\"middle\">F</text><text class=\"kt\" x=\"218.0\" y=\"105\" text-anchor=\"middle\">G</text><text class=\"kt\" x=\"266.0\" y=\"105\" text-anchor=\"middle\">A</text><text class=\"kt\" x=\"314.0\" y=\"105\" text-anchor=\"middle\">B</text></svg>",
      "alt": "Seven white keys with their names from left to right: C, D, E, F, G, A, B.",
      "cap": "The seven white keys and their names."
     },
     "**Around the two black keys:** C, D, E. **Around the three black keys:** F, G, A, B.",
     "**[[music-octave|Octave]]:** the distance from any note to the next one with the same name. From C to C, that’s 8 white keys, counting both.",
     "**[[music-middle-c|Middle C]]** is also called C4."
    ],
    "pro": [
     "A full-size piano has 88 keys: 52 white and 36 black. That’s a little more than seven octaves. The lowest key is an A, and the highest is a C.",
     "**Why octaves sound alike:** when a note goes up an octave, its sound wave vibrates twice as fast. The A above middle C is usually tuned to 440 vibrations a second, so the next A has 880.",
     "Between two Cs there are 12 different keys: 7 white and 5 black."
    ]
   }
  }
 ],
 "terms": [
  {
   "id": "music-pitch",
   "term": "Pitch",
   "def": "How high or low a sound is.",
   "codex": "music-keyboard-map"
  },
  {
   "id": "music-octave",
   "term": "Octave",
   "def": "The distance from one note to the next one with the same letter name, such as from C to the next C.",
   "codex": "music-keyboard-map"
  },
  {
   "id": "music-middle-c",
   "term": "Middle C",
   "def": "The C near the center of a piano, the fourth C from the left on a full-size one. It’s also called C4.",
   "codex": "music-keyboard-map"
  },
  {
   "id": "music-keyboard-pattern",
   "term": "Black-key pattern",
   "def": "The groups of two and three black keys that repeat along a piano. They show you which white key is which.",
   "codex": "music-keyboard-map"
  }
 ]
});
