/* Music Foundations, Unit 3. Made by dev/music-track/build_m1u3.js */
ICA.addUnit({
 "id": "m1u3",
 "track": "m1",
 "n": 3,
 "title": "Reading Pitch",
 "icon": "🎼",
 "blurb": "Find your way around the piano keys, learn the names of the notes, and read a melody from the page.",
 "goals": [
  "Find any note on a piano, black or white, and say its name",
  "Know do-re-mi and the German H, and what they mean on your keyboard",
  "Read notes in the treble clef and the bass clef from a few landmarks",
  "Read groups of notes as steps, skips and jumps",
  "Read and play sharps, flats and naturals",
  "Play a whole melody from sheet music, one phrase at a time"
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
     "why": "Every C is just to the left of two black keys. The keys that you can play stop at the last C, but the pattern goes on. You can see it on the little piano at the top."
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
       "why": "Key 1 has three black keys to its right, so it’s F."
      },
      {
       "t": "2",
       "why": "Key 2 is between two black keys in a group of three. This one is A."
      },
      {
       "t": "3",
       "ok": true,
       "why": "Key 3 has two black keys to its right, so it’s C."
      },
      {
       "t": "4",
       "why": "Key 4 is between the two black keys, one white key too far to the right. That’s D."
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
       "A sound’s pitch tells you if it’s high or low, but not how loud it is."
      ],
      [
       "Octave",
       "The distance from one C to the next C",
       "Two notes that are an octave apart have the same letter name."
      ],
      [
       "Middle C",
       "The C near the center of a piano",
       "Middle C is also called C4."
      ],
      [
       "Black-key pattern",
       "Groups of two and three",
       "The groups of two and three repeat along the whole keyboard."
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
     "why": "Count the jumps, not the keys. You go from C to C, to C, to C, and that’s 3 jumps.",
     "wrongs": [
      {
       "v": 4,
       "why": "There are four Cs, but there are only three jumps between them."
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
       "why": "If you start in the middle, you don’t have to search all 88 keys."
      },
      {
       "t": "Find the closest group of two black keys",
       "why": "The black keys show you where you are, like a map."
      },
      {
       "t": "Go to the white key just to their left",
       "why": "The white key just to the left of two black keys is always a C."
      },
      {
       "t": "Play it, and count the Cs from the left end to check",
       "why": "Middle C is the fourth C from the left, so you can count to check."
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
       "why": "This note is right. High sounds are on the right, and low sounds are on the left."
      },
      " ",
      {
       "t": "C is just left of three black keys.",
       "flag": true,
       "why": "The key just left of three black keys is F. C is just left of two black keys."
      },
      " ",
      {
       "t": "Two Cs that are next to each other are an octave apart.",
       "flag": false,
       "why": "This note is right. From one C to the next is one octave."
      },
      " ",
      {
       "t": "The white keys use all 26 letters.",
       "flag": true,
       "why": "The white keys use only seven letters, from A to G, and then they start again."
      },
      " ",
      {
       "t": "A high note is always a loud note.",
       "flag": true,
       "why": "Pitch and loudness are two different things. A high note can also be quiet."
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
     "why": "E, D and C are three white keys in a row, going down. You can find all three with the help of the two black keys."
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
  },
  {
   "id": "m1u3-l2",
   "title": "Names of the notes: A to G, do-re-mi and other countries",
   "minutes": 45,
   "goals": [
    "Name every white key, and find it",
    "Translate between letters and do-re-mi",
    "Know why a German “B” may surprise you",
    "Play the name of a famous composer"
   ],
   "hook": {
    "q": "A concert poster in Berlin says “Messe in **h**-Moll”. A poster in London says “Mass in **B** minor”. It’s the same piece by Johann Sebastian Bach. What happened?",
    "options": [
     "One of the posters has a printing mistake",
     "The London choir sings it on a different note",
     "The same note has two names"
    ],
    "answer": 2,
    "reveal": "**One note, two names.** What English speakers call B is called H in German. Notes have names as people do, and the names change when they cross a border. The keys on the piano stay where they are."
   },
   "learn": [
    {
     "h": "Walk up eight keys",
     "body": [
      {
       "lead": "Start with your ears. Listen to eight white keys in a row, from one C to the next."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "tune": [
         [
          "C4",
          1
         ],
         [
          "D4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "B4",
          1
         ],
         [
          "C5",
          2
         ]
        ],
        "bpm": 100,
        "say": "Tap **Hear it**. Then tap **Follow the lights** and walk up yourself.",
        "tuneDone": "**That’s the whole staircase.** Play the first and the last key again. Do they sound alike?"
       }
      },
      "The first key and the last key share a name, because they’re an [[music-octave|octave]] apart. In between, there are six more names to learn. You already know two of them, D and E."
     ]
    },
    {
     "h": "Seven letters, and then again",
     "body": [
      "The white keys use the letters **A, B, C, D, E, F, G**. After G comes A again. There’s no H here, and we’ll come back to that.",
      {
       "fig": "<svg viewBox=\"0 0 340 128\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"98.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"146.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"194.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"4\" width=\"48.0\" height=\"120\" rx=\"3\"/><rect class=\"kb\" x=\"31.8\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><rect class=\"kb\" x=\"88.4\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><rect class=\"kb\" x=\"174.3\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><rect class=\"kb\" x=\"228.1\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><rect class=\"kb\" x=\"281.8\" y=\"4\" width=\"27.8\" height=\"72.0\" rx=\"2\"/><text class=\"kt\" x=\"26.0\" y=\"115\" text-anchor=\"middle\">C</text><text class=\"kt\" x=\"74.0\" y=\"115\" text-anchor=\"middle\">D</text><text class=\"kt\" x=\"122.0\" y=\"115\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"170.0\" y=\"115\" text-anchor=\"middle\">F</text><text class=\"kt\" x=\"218.0\" y=\"115\" text-anchor=\"middle\">G</text><text class=\"kt\" x=\"266.0\" y=\"115\" text-anchor=\"middle\">A</text><text class=\"kt\" x=\"314.0\" y=\"115\" text-anchor=\"middle\">B</text></svg>",
       "alt": "Seven white keys with their letter names from left to right: C, D, E, F, G, A, B. C, D and E are around the two black keys. F, G, A and B are around the three black keys.",
       "cap": "Between one C and the next, you meet all seven letters."
      },
      "Your map of black keys helps again. Think of two small families:",
      {
       "list": [
        "**C, D, E** are around the **two** black keys.",
        "**F, G, A, B** are around the **three** black keys."
       ]
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press any **D**.",
          "ok": [
           "D"
          ],
          "hint": "D is in the middle of its family, between the two black keys.",
          "yes": "D, right between the two black keys."
         },
         {
          "ask": "Press any **G**.",
          "ok": [
           "G"
          ],
          "hint": "Find F first, just left of the three black keys. G is the next white key.",
          "yes": "G, one step up from F."
         },
         {
          "ask": "Press any **B**.",
          "ok": [
           "B"
          ],
          "hint": "B is just right of the three black keys.",
          "yes": "B, the last one before C."
         },
         {
          "ask": "Press any **A**.",
          "ok": [
           "A"
          ],
          "hint": "A is between the second and third of the three black keys.",
          "yes": "A. This is where the alphabet starts."
         }
        ],
        "done": "That’s four new names, and no list to memorize."
       }
      },
      "Why do we start at C, and not at A? The letters begin at A. But the white keys from C to C make that familiar staircase you’ve just played, so many first lessons start there."
     ]
    },
    {
     "h": "Which G do you mean?",
     "body": [
      "There are seven Gs on a full-size piano. To name one of them, add a number, as you did with [[music-middle-c|middle C]], C4. The G just above it is G4.",
      "One small surprise: the number changes at **C**, not at A. So the white key just below C4 isn’t B4. It’s **B3**.",
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "G3",
        "steps": [
         {
          "ask": "Press **C4**, middle C.",
          "ok": [
           "C4"
          ],
          "name": false,
          "hint": "There are three Cs here. C4 is the one in the middle.",
          "yes": "C4."
         },
         {
          "ask": "Go one white key to the left: **B3**.",
          "ok": [
           "B3"
          ],
          "name": false,
          "hint": "It’s the white key next to middle C, on the left.",
          "yes": "B3. The number changed."
         },
         {
          "ask": "Now press **G4**.",
          "ok": [
           "G4"
          ],
          "name": false,
          "hint": "Start at middle C and go up: C, D, E, F, G.",
          "yes": "G4."
         }
        ],
        "done": "From each C up to the next B, the number stays the same."
       }
      }
     ]
    },
    {
     "h": "Do, re, mi",
     "body": [
      "In many countries, nobody says “C”. In France, Italy, Spain, Latin America and many other places, that key is **do**. Then come **re, mi, fa, sol, la, si**.",
      {
       "table": [
        [
         "Letter",
         "Do-re-mi",
         "Its place"
        ],
        [
         "C",
         "do",
         "Just left of the two black keys"
        ],
        [
         "D",
         "re",
         "Between the two"
        ],
        [
         "E",
         "mi",
         "Just right of the two"
        ],
        [
         "F",
         "fa",
         "Just left of the three black keys"
        ],
        [
         "G",
         "sol",
         "After the first of the three"
        ],
        [
         "A",
         "la",
         "After the second"
        ],
        [
         "B",
         "si",
         "Just right of the three"
        ]
       ]
      },
      "These syllables are about a thousand years old. An Italian monk, Guido of Arezzo, took the first ones from the lines of a Latin hymn: *ut, re, mi, fa, sol, la*. Later, *ut* mostly became *do*, and *si* was added.",
      "Many singing teachers in English-speaking countries use the same words in another way. There, *do* isn’t always C. It’s the **home note** of the song, wherever that is. (And *si* is often called *ti*.)",
      {
       "hear": [
        {
         "t": "Do-re-mi from C",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "D4",
           1
          ],
          [
           "E4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "G4",
           2
          ]
         ],
         "bpm": 110,
         "say": "C, D, E, F, G"
        },
        {
         "t": "Do-re-mi from G",
         "seq": [
          [
           "G4",
           1
          ],
          [
           "A4",
           1
          ],
          [
           "B4",
           1
          ],
          [
           "C5",
           1
          ],
          [
           "D5",
           2
          ]
         ],
         "bpm": 110,
         "say": "G, A, B, C, D"
        }
       ],
       "cap": "Two different places, one shape. In Paris, only the first one is “do, re, mi, fa, sol”. A singing teacher in Chicago may call both of them that."
      },
      {
       "tip": "Neither way is wrong. This course uses letters. If do-re-mi is what you grew up with, keep it: C is your do."
      }
     ]
    },
    {
     "h": "The mystery of B and H",
     "body": [
      "In German, the seven white keys are C, D, E, F, G, A, **H**. The name **B** belongs to a different key: the black one just to the left of H. English speakers call that black key *B flat*, and you’ll meet flats later in this unit.",
      "You’ll find H in Germany and Austria, and also in Poland, the Czech Republic, Denmark, Norway and Finland, for example. Habits differ, and English names are spreading there too. So if you play with friends from there and someone says “B”, ask: “Yours or mine?”",
      "The German names have a lovely side effect. The composer’s name, **B-A-C-H**, can be played. Bach used it himself, near the end of his last great work, *The Art of Fugue*.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "marks": [
         "A#4",
         "A4",
         "C5",
         "B4"
        ],
        "tune": [
         [
          "Bb4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "C5",
          1
         ],
         [
          "B4",
          2
         ]
        ],
        "bpm": 72,
        "say": "The four keys of the name are marked. Hear it, and then play it: B, A, C, H.",
        "tuneDone": "**You’ve just played “Bach”.** Many people hear something mysterious in it. Other composers have hidden these four notes in their music, too."
       }
      }
     ]
    },
    {
     "h": "Ha, ni, ho and Sa, Re, Ga",
     "body": [
      "In Japan, people often say do-re-mi, but there’s also an older set: **ハ ニ ホ ヘ ト イ ロ** (ha, ni, ho, he, to, i, ro). They come from *i-ro-ha*, a traditional order of the Japanese syllables. It works like an alphabet: *i* is A, *ro* is B, and *ha* is C.",
      "Indian classical music has seven names as well: **Sa, Re, Ga, Ma, Pa, Dha, Ni**. Together they’re called *sargam*. But Sa isn’t one fixed key. The singer or player chooses a comfortable pitch for Sa, and the others take their places around it. (In South India, Re is usually called Ri.)",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "say": "Choose any white key and call it **Sa**. Play it a few times, until it feels like home. Then wander away, and come back."
       },
       "cap": "This gives you the idea of a home note. Real sargam has finer shades of pitch than piano keys can show."
      },
      "So there are two kinds of names. Some point to a **place**: C, H, *ha*, and *do* in France. Others describe a **relationship**: Sa, and *do* for many singing teachers. Musicians need both."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Letters are on tuner apps, guitar chords, keyboards and sheet music in English. Do-re-mi is on song sheets from Lisbon to Lima.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Looking for an H after G",
         "In English, the names go back to A after G"
        ],
        [
         "Thinking that do is C everywhere",
         "Ask if do is a fixed key or the home note"
        ],
        [
         "Mixing up F and C",
         "C is left of two black keys, F is left of three"
        ],
        [
         "Calling the key below C4 “B4”",
         "The number changes at C, so it’s B3"
        ]
       ]
      },
      {
       "terms": [
        "music-note-names",
        "music-pitch",
        "music-octave"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u3-l2-x1",
     "after": 1,
     "type": "keys",
     "q": "The letters are off. Find these four white keys.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press any **E**.",
        "ok": [
         "E"
        ],
        "hint": "E is just right of the two black keys.",
        "yes": "E."
       },
       {
        "ask": "Press any **A**.",
        "ok": [
         "A"
        ],
        "hint": "A is between the second and third of the three black keys.",
        "yes": "A."
       },
       {
        "ask": "Press any **F**.",
        "ok": [
         "F"
        ],
        "hint": "F is just left of the three black keys.",
        "yes": "F."
       },
       {
        "ask": "Now find **every G** here.",
        "ok": [
         "G"
        ],
        "all": true,
        "hint": "G comes right after F, between the first and second of the three black keys.",
        "yes": "Both Gs."
       }
      ],
      "done": "You didn’t need a single letter on the keys."
     },
     "why": "C, D and E are around the two black keys. F, G, A and B are around the three black keys. If you know these two groups, you can name any white key."
    },
    {
     "id": "m1u3-l2-x2",
     "after": 1,
     "type": "order",
     "q": "Start at A and go **up**, one white key at a time. Put the next five keys in order.",
     "items": [
      {
       "t": "B",
       "why": "B comes right after A."
      },
      {
       "t": "C",
       "why": "After B comes C. The number changes here too: B3 is followed by C4."
      },
      {
       "t": "D",
       "why": "D is the white key between the two black keys."
      },
      {
       "t": "E",
       "why": "E is the last white key in the group around the two black keys."
      },
      {
       "t": "F",
       "why": "F is the first white key in the group around the three black keys."
      }
     ]
    },
    {
     "id": "m1u3-l2-x3",
     "after": 3,
     "type": "match",
     "q": "You find an old songbook from Italy. Match its names with the letters.",
     "pairs": [
      [
       "do",
       "C",
       "Do is the first of the seven names, and the key is just left of the two black keys."
      ],
      [
       "mi",
       "E",
       "Count up from C: do is C, re is D and mi is E."
      ],
      [
       "sol",
       "G",
       "Count up to the fifth name: do, re, mi, fa, sol. The fifth white key from C is G."
      ],
      [
       "la",
       "A",
       "La comes right after sol, just as A comes right after G."
      ],
      [
       "si",
       "B",
       "Si is the last name before the next do, and B is the last letter before the next C."
      ]
     ]
    },
    {
     "id": "m1u3-l2-x4",
     "after": 3,
     "type": "mcq",
     "q": "All three sounds start on C. Which one plays **C, D, E, F, G** in that order?",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
        [
         "C4",
         1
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
         "F4",
         1
        ],
        [
         "G4",
         2
        ]
       ],
       "bpm": 92
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "C4",
         1
        ],
        [
         "D4",
         1
        ],
        [
         "E4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "G4",
         2
        ]
       ],
       "bpm": 92
      },
      {
       "t": "Sound C",
       "seq": [
        [
         "C4",
         1
        ],
        [
         "D4",
         1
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
       "bpm": 92
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "The second and third notes have changed places here: C, E, D, F, G. Listen for the little zigzag."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "Sound B climbs one step at a time, all the way to G."
      },
      {
       "t": "Sound C",
       "why": "Sound C turns around after E and goes back to C."
      }
     ]
    },
    {
     "id": "m1u3-l2-x5",
     "after": 2,
     "type": "number",
     "q": "Start on C4 and go up to the A above it, on white keys only. How many white keys do you touch, counting **both** C and A?",
     "answer": 6,
     "tol": 0,
     "unit": "keys",
     "why": "You touch C, D, E, F, G and A, so that’s 6 keys.",
     "wrongs": [
      {
       "v": 5,
       "why": "5 is the number of moves. Count the first key too."
      },
      {
       "v": 7,
       "why": "With 7 keys you go one key too far, to B."
      },
      {
       "v": 8,
       "why": "With eight white keys you get to the next C."
      }
     ],
     "hint2": "Say the letters aloud and count them on your fingers."
    },
    {
     "id": "m1u3-l2-x6",
     "after": 4,
     "type": "mcq",
     "q": "You’re playing with a Norwegian friend. The sheet from Oslo uses the name **H**. Which key should you press?",
     "fig": "<svg viewBox=\"0 0 340 118\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"98.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"146.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"194.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"242.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"30.3\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"84.1\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"137.8\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"223.8\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"280.4\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"122.0\" y=\"105\" text-anchor=\"middle\">1</text><text class=\"kt\" x=\"170.0\" y=\"105\" text-anchor=\"middle\">2</text><text class=\"kt\" x=\"218.0\" y=\"105\" text-anchor=\"middle\">3</text><text class=\"kt\" x=\"266.0\" y=\"105\" text-anchor=\"middle\">4</text></svg>",
     "alt": "White keys from left to right, with four of them marked. Key 1 is between the second and third of three black keys. Key 2 is just right of those three. Key 3 is just left of two black keys. Key 4 is between those two.",
     "options": [
      {
       "t": "1",
       "why": "Key 1 is A, and it has the same name in Norwegian."
      },
      {
       "t": "2",
       "ok": true,
       "why": "The key just right of the three black keys is called H in Norwegian. English speakers call it B."
      },
      {
       "t": "3",
       "why": "Key 3 is C, the next key after H."
      },
      {
       "t": "4",
       "why": "Key 4 is D, between the two black keys."
      }
     ]
    },
    {
     "id": "m1u3-l2-x7",
     "after": 5,
     "type": "spot",
     "q": "Suppose a travel blog explains note names. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "In France, the name of C is “do”.",
       "flag": false,
       "why": "The blog is right here. In France, “do” always means C."
      },
      " ",
      {
       "t": "After G, the letters go on to H, I and J.",
       "flag": true,
       "why": "After G, the letters start again at A. H is a German name for B."
      },
      " ",
      {
       "t": "In Indian classical music, Sa is always the key C.",
       "flag": true,
       "why": "The musician chooses the pitch of Sa, so it isn’t always C."
      },
      " ",
      {
       "t": "In Japan, *ha* is another name for C.",
       "flag": false,
       "why": "The blog is right here. I, ro, ha are the Japanese names for A, B, C."
      },
      " ",
      {
       "t": "If the names are different, the piano keys are different, too.",
       "flag": true,
       "why": "Only the names are different. The keys are the same everywhere."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Names stick when you use them for something of your own.",
    "tasks": [
     {
      "t": "Play a word",
      "how": [
       "Think of a word that uses only the letters A to G, such as CAFE, BEAD or FACE.",
       "Find the letters on the piano in Lesson 1, “Go on, press something”, or on any keyboard.",
       "Play the word slowly, and then again with a rhythm that you like."
      ],
      "write": "My word was… It sounded…"
     },
     {
      "t": "Ask someone how they say it",
      "how": [
       "Ask a friend, a relative or a coworker from another place: “What did you call the notes at school?”",
       "Compare their names with yours.",
       "No one to ask? Look for a children’s song sheet in another language, and see which names it uses."
      ],
      "write": "In… they say… for my C."
     }
    ],
    "proof": "The word that you played, or one note name that was new to you."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “The Keyboard and the Grand Staff” (the names of the white keys)",
     "note": "It shows the letters on the keyboard, and a little more than you need today."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: The Keyboard and the Grand Staff (letter names)",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/the-keyboard-and-grand-staff/"
    },
    {
     "t": "LilyPond Notation Reference: note names in other languages (German h and b, do-re-mi)",
     "url": "https://lilypond.org/doc/v2.25/Documentation/notation/note-names-in-other-languages"
    },
    {
     "t": "University of the Arts Helsinki, Music theory 1: Pitch names and octave ranges (H, C4)",
     "url": "https://sites.uniarts.fi/en/web/musiikin-teoria-1/notation/pitch-names-and-octave-ranges"
    },
    {
     "t": "The Canadian Encyclopedia: Solmization (Guido, fixed and movable do)",
     "url": "https://thecanadianencyclopedia.ca/en/article/solmization-emc"
    },
    {
     "t": "The Diapason, Jan Overduin: Bach and Die Kunst der Fuge (B-A-C-H)",
     "url": "https://www.thediapason.com/content/bach-and-die-kunst-der-fuge"
    },
    {
     "t": "Stanford University, CCRMA, Arvindh: 12 Notes (the seven names in North and South India, the choice of Sa)",
     "url": "https://ccrma.stanford.edu/~arvindh/cmt/the_12_notes.html"
    }
   ]
  },
  {
   "id": "m1u3-l3",
   "title": "The staff and the treble clef",
   "minutes": 50,
   "goals": [
    "See from the page if a tune goes up or down",
    "Use the treble clef to find G",
    "Read a note and press its key",
    "Play a small tune from sheet music"
   ],
   "hook": {
    "q": "Look at any page of sheet music. Which question can you answer **before** you know a single note name?",
    "options": [
     "Which key the first note is",
     "If the tune goes up or down",
     "If the composer was happy or sad"
    ],
    "answer": 1,
    "reveal": "**Up or down.** Notes that are higher on the page sound higher, and time goes from left to right. A line of notes is a little like a drawing of a hill path. You can already read that much today."
   },
   "learn": [
    {
     "h": "Hear it, then see it",
     "body": [
      {
       "lead": "Here are three short sounds. Which one climbs? Which one goes down? Which one stays where it is?"
      },
      {
       "hear": [
        {
         "t": "Sound 1",
         "seq": [
          [
           "E4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "A4",
           1
          ]
         ],
         "bpm": 96,
         "say": "four notes, going up"
        },
        {
         "t": "Sound 2",
         "seq": [
          [
           "A4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "E4",
           1
          ]
         ],
         "bpm": 96,
         "say": "four notes, going down"
        },
        {
         "t": "Sound 3",
         "seq": [
          [
           "G4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "G4",
           1
          ]
         ],
         "bpm": 96,
         "say": "the same note, four times"
        }
       ]
      },
      "Now look at the same three sounds, drawn one after another. Tap any note to hear it.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nE F G A | A G F E | G G G G |]",
       "alt": "Three bars of sheet music. In the first, four notes climb. In the second, four notes go down. In the third, four notes stay at the same height.",
       "bpm": 96,
       "cap": "Up, down, the same. Your eyes and your ears agree."
      }
     ]
    },
    {
     "h": "Five lines and four spaces",
     "body": [
      "The five lines are called the **[[music-staff|staff]]** (in British English, often *stave*). They’re like the rungs of a ladder for sound. We count them from the bottom, because low sounds are at the bottom.",
      {
       "fig": "<svg viewBox=\"0 0 340 150\"><path class=\"d-ink\" stroke-width=\"1.6\" d=\"M34 108H306\"/><text x=\"16\" y=\"113\" text-anchor=\"middle\">1</text><path class=\"d-ink\" stroke-width=\"1.6\" d=\"M34 88H306\"/><text x=\"16\" y=\"93\" text-anchor=\"middle\">2</text><path class=\"d-ink\" stroke-width=\"1.6\" d=\"M34 68H306\"/><text x=\"16\" y=\"73\" text-anchor=\"middle\">3</text><path class=\"d-ink\" stroke-width=\"1.6\" d=\"M34 48H306\"/><text x=\"16\" y=\"53\" text-anchor=\"middle\">4</text><path class=\"d-ink\" stroke-width=\"1.6\" d=\"M34 28H306\"/><text x=\"16\" y=\"33\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"324\" y=\"103\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"324\" y=\"83\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"324\" y=\"63\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"324\" y=\"43\" text-anchor=\"middle\">4</text><ellipse class=\"d-inkf\" cx=\"110\" cy=\"88\" rx=\"12\" ry=\"9\"/><ellipse class=\"d-inkf\" cx=\"225\" cy=\"78\" rx=\"12\" ry=\"9\"/><text x=\"110\" y=\"142\" text-anchor=\"middle\">on a line</text><text x=\"225\" y=\"142\" text-anchor=\"middle\">in a space</text></svg>",
       "alt": "Five horizontal lines, numbered 1 to 5 from the bottom on the left. The four spaces between them are numbered 1 to 4 from the bottom on the right. One note is on line 2, and the line goes through it. Another note is in space 2, between lines 2 and 3.",
       "cap": "Lines are numbered on the left, spaces on the right. A note “on a line” has the line going through its middle."
      },
      "That’s different from handwriting. When you write words *on a line*, they stand on top of it. A note wears the line like a belt.",
      "Reading goes from left to right, as in this sentence. The left note is played first. If two notes are drawn exactly one above the other, they’re played together.",
      "Go up from a line, and you reach a space. Go up from that space, and you reach the next line. **Line, space, line, space:** every place counts as one step."
     ]
    },
    {
     "h": "The clef tells you where G is",
     "body": [
      "Five lines alone don’t tell you which notes they are. For that, there’s a sign at the start of every staff: the **clef**. The word is French for “key”, the kind that opens a door.",
      "This curly one is the **[[music-treble-clef|treble clef]]**, also called the G clef. It began as a letter G. Look at its inner curl: it goes around the **second line**. That line is G, the one just above middle C.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nG4 |]\nw: G",
       "alt": "A treble clef and one note. The note is on the second line from the bottom, the line that the clef’s inner curl goes around. Its name is G.",
       "cap": "Find the curl, and you’ve found G."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "That note is **G4**. Press it.",
          "ok": [
           "G4"
          ],
          "hint": "Start at middle C, the first key on the left here, and go up: C, D, E, F, G.",
          "yes": "That’s your anchor note."
         }
        ],
        "done": "One dot on paper, one key under your finger. **You’ve just read music.**"
       }
      }
     ]
    },
    {
     "h": "Walk up from G",
     "body": [
      "From G, you can work out the rest. The next place up is the space above it. The next letter after G is A. So that space is A. On the piano, that’s the next white key to the right.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nG A B c | c B A G |]\nw: G A B C C B A G",
       "alt": "Two bars. Four notes climb from the G line, one step at a time: G, A, B, C. Then the same four come down again.",
       "bpm": 90
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "tune": [
         [
          "G4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "B4",
          1
         ],
         [
          "C5",
          1
         ],
         [
          "C5",
          1
         ],
         [
          "B4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "G4",
          1
         ]
        ],
        "bpm": 90,
        "say": "Follow the lights, and look at the notes above. Up on the page, right on the piano.",
        "tuneDone": "**Up and back down.** One step on the staff was always one white key."
       }
      },
      "You don’t have to remember those four names as a list. If you know G, you can count to the others in a second. After some days, you’ll stop counting without noticing it.",
      {
       "tip": "Did you see that some stems point up and some point down? That’s only for neatness. It keeps the stems inside the staff. The round part tells you the note."
      }
     ]
    },
    {
     "h": "Walk down to middle C",
     "body": [
      "Now the other way. Below G come F, E and D. And then the staff runs out of lines, just before middle C.",
      "So [[music-middle-c|middle C]] brings its own. It gets a short extra line, only as wide as the note. That’s a **[[music-ledger-line|ledger line]]** (British: *leger line*).",
      {
       "score": "M:4/4\nL:1/4\nK:C\nG F E D | C4 |]\nw: G F E D C",
       "alt": "Notes go down one step at a time from the G line: G, F, E, D. The last note, middle C, is below the staff, with its own short line through it.",
       "bpm": 90,
       "cap": "D hangs under the bottom line. Middle C wears its own little belt."
      },
      {
       "key": "Two anchors are enough for today: **G** is on the line in the curl, and **middle C** is on its own short line below."
      }
     ]
    },
    {
     "h": "See it, then press it",
     "body": [
      "Here’s the heart of this unit. There are no letters under the notes now. Look at a note, find its key, and take all the time you like. For each note, ask three small questions:",
      {
       "ol": [
        "Where was the last note?",
        "Is this one higher, lower or the same?",
        "How many steps is it?"
       ]
      },
      {
       "score": "M:4/4\nL:1/4\nK:C\nG A G F | E2 C2 |]",
       "alt": "Six notes. The first is on the second line. Then: one step up, one step back down, one more step down, one more step down to the bottom line, and last the note on its own short line below the staff.",
       "bpm": 80
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "G4"
          ],
          "hint": "It’s on the second line, where the clef curls. That’s G.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "A4"
          ],
          "hint": "It’s in the second space, one step above G.",
          "yes": "**A**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "G4"
          ],
          "hint": "It’s on the second line, where the clef curls. That’s G.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "F4"
          ],
          "hint": "One step below G. On the piano, one white key to the left.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "E4"
          ],
          "hint": "It’s on the bottom line, two steps below G.",
          "yes": "**E**."
         },
         {
          "ask": "Press **note 6**.",
          "ok": [
           "C4"
          ],
          "hint": "It has its own short line below the staff. That’s middle C.",
          "yes": "**C**."
         }
        ],
        "done": "**Six notes, straight from the page.** Tap “Hear it” above the piano. Is that what you played?"
       }
      },
      "A wrong key is no problem. The piano tells you which key you pressed, and you try again.",
      "If you counted steps from G, that’s reading. People who’ve played for years do the same, only faster."
     ]
    },
    {
     "h": "A small tune",
     "body": [
      "This small tune was written for this lesson. It uses only notes that you’ve met. The half notes (the hollow ones with a stem) last two beats, and the last note lasts four.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nG2 E2 | F E D2 | C D E F | G4 |]",
       "alt": "A tune of four bars. G and E, two beats each. F, E, one beat each, and D for two beats. C, D, E, F, one beat each. G for four beats.",
       "bpm": 92
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "tune": [
         [
          "G4",
          2
         ],
         [
          "E4",
          2
         ],
         [
          "F4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "D4",
          2
         ],
         [
          "C4",
          1
         ],
         [
          "D4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "G4",
          4
         ]
        ],
        "bpm": 92,
        "say": "Try it from the page first. If you get lost, **Follow the lights** will help you.",
        "tuneDone": "**A whole tune from sheet music!** It ends on G, so it sounds a little like a question."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "You began on the line in the curl.",
        "Your lowest note was middle C, at the start of bar 3.",
        "The last five notes climbed a staircase: C, D, E, F, G."
       ]
      }
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Lines for music are an old idea. Guido of Arezzo, the monk of *ut, re, mi*, taught with them about a thousand years ago. With his method, singers could learn new chants much faster. Today you read a new tune from lines and spaces, too.",
      "Violin, flute, trumpet and guitar music uses this clef, and so do most song sheets. Pianists often use it for the right hand. This five-line system is one good way to write music. Others use numbers, letters or pictures of strings, and plenty of music isn’t written down at all.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Counting the lines from the top",
         "Start at the bottom. Low sounds are low on the page"
        ],
        [
         "Reading only the lines",
         "The spaces count, too. Every line and every space is one step"
        ],
        [
         "Thinking that D is on the bottom line",
         "E is on the bottom line. D hangs under it"
        ],
        [
         "Reading the stem",
         "Look at the round part. The stem doesn’t change the pitch"
        ]
       ]
      },
      {
       "terms": [
        "music-staff",
        "music-treble-clef",
        "music-ledger-line"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u3-l3-x1",
     "after": 4,
     "type": "keys",
     "q": "Read the notes, and press the keys.",
     "score": "M:4/4\nL:1/4\nK:C\nG F E D | C2 G2 |]",
     "scoreAlt": "Six notes. The first is on the second line from the bottom. The next three go down one step each. The fifth is on its own short line below the staff. The last is on the second line again.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "G4"
        ],
        "hint": "It’s on the second line, where the clef curls. That’s G.",
        "yes": "**G**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "F4"
        ],
        "hint": "It’s in the first space from the bottom, one step below G.",
        "yes": "**F**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "E4"
        ],
        "hint": "It’s on the bottom line, two steps below G.",
        "yes": "**E**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "D4"
        ],
        "hint": "It hangs just under the bottom line, one step above middle C.",
        "yes": "**D**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "C4"
        ],
        "hint": "It has its own short line below the staff. That’s middle C.",
        "yes": "**C**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "G4"
        ],
        "hint": "It’s on the second line, where the clef curls. That’s G.",
        "yes": "**G**."
       }
      ],
      "done": "Down the stairs, and one big jump back up."
     },
     "why": "Use G and middle C as your anchors. The three notes between them are one step apart: F, E, D."
    },
    {
     "id": "m1u3-l3-x2",
     "after": 3,
     "type": "mcq",
     "q": "What’s the name of this note?",
     "score": "M:4/4\nL:1/4\nK:C\nB4 |]",
     "scoreAlt": "A treble clef and one note. The note is on the middle line of the staff.",
     "options": [
      {
       "t": "G",
       "why": "G is on the second line, inside the curl of the clef. This note is on the third line."
      },
      {
       "t": "A",
       "why": "A is in the space between the G line and this note."
      },
      {
       "t": "B",
       "ok": true,
       "why": "Start from the G line. One step up is a space (A), and the next step is a line (B)."
      },
      {
       "t": "C",
       "why": "C is one step higher, in the next space."
      }
     ]
    },
    {
     "id": "m1u3-l3-x3",
     "after": 3,
     "type": "order",
     "q": "You see a note and don’t know its name. Put the steps in order.",
     "items": [
      {
       "t": "Find the curl of the treble clef",
       "why": "You need the clef first, because it tells you which line is which."
      },
      {
       "t": "Say “G” for the line in the curl",
       "why": "Now you know one note for sure, and you can count from it."
      },
      {
       "t": "Count lines and spaces from there to the note",
       "why": "Every line and every space counts as one step."
      },
      {
       "t": "Say one letter for each step, forward if you go up and backward if you go down",
       "why": "If you go up, you say G, A, B, C. If you go down, you say G, F, E, D."
      },
      {
       "t": "Press the key",
       "why": "Now you know the letter, and the black keys help you find the right key."
      }
     ]
    },
    {
     "id": "m1u3-l3-x4",
     "after": 4,
     "type": "match",
     "q": "Match each thing with what it does.",
     "pairs": [
      [
       "Staff",
       "Five lines that show how high or low notes are",
       "A note can be on a line or in a space, and both count."
      ],
      [
       "Treble clef",
       "Shows which line is G",
       "The inner curl of this clef goes around the G line."
      ],
      [
       "Ledger line",
       "Adds room for a note outside the staff",
       "Middle C is outside the staff, so it has a ledger line."
      ],
      [
       "Stem",
       "Helps to show the length, not the pitch",
       "The stem can point up or down, and the note name stays the same."
      ]
     ]
    },
    {
     "id": "m1u3-l3-x5",
     "after": 5,
     "type": "mcq",
     "q": "Look first, then listen. Which sound matches the notes?",
     "score": "M:4/4\nL:1/4\nK:C\nC D E G |]",
     "scoreAlt": "Four notes. The first is on a short line below the staff, and the next two go up one step each. The last one is a bigger jump up, to the second line.",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
        [
         "G4",
         1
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
         1
        ]
       ],
       "bpm": 88
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "C4",
         1
        ],
        [
         "D4",
         1
        ],
        [
         "E4",
         1
        ],
        [
         "G4",
         1
        ]
       ],
       "bpm": 88
      },
      {
       "t": "Sound C",
       "seq": [
        [
         "C4",
         1
        ],
        [
         "C4",
         1
        ],
        [
         "D4",
         1
        ],
        [
         "E4",
         1
        ]
       ],
       "bpm": 88
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "Sound A goes down, but the notes on the page go up."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "The notes go up two small steps, and then they make a bigger move up."
      },
      {
       "t": "Sound C",
       "why": "Sound C begins with the same note twice. On the page, the second note is already higher."
      }
     ]
    },
    {
     "id": "m1u3-l3-x6",
     "after": 6,
     "type": "keys",
     "q": "One more tune from the page. It’s short, and it ends at home.",
     "score": "M:4/4\nL:1/4\nK:C\nE D C D | E E E2 | D D C2 |]",
     "scoreAlt": "Three bars. The first note is on the bottom line. Then: a step down, a step down to the short line below the staff, a step up. In bar 2, the bottom-line note three times. In bar 3, the note just under the bottom line twice, and then the one on the short line.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "E4"
        ],
        "hint": "It’s on the bottom line, two steps below G.",
        "yes": "**E**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "D4"
        ],
        "hint": "It hangs just under the bottom line, one step above middle C.",
        "yes": "**D**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "C4"
        ],
        "hint": "It has its own short line below the staff. That’s middle C.",
        "yes": "**C**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "D4"
        ],
        "hint": "It hangs just under the bottom line, one step above middle C.",
        "yes": "**D**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "E4"
        ],
        "hint": "It’s on the bottom line, two steps below G.",
        "yes": "**E**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "E4"
        ],
        "hint": "It’s on the bottom line, two steps below G.",
        "yes": "**E**."
       },
       {
        "ask": "Press **note 7**.",
        "ok": [
         "E4"
        ],
        "hint": "It’s on the bottom line, two steps below G.",
        "yes": "**E**."
       },
       {
        "ask": "Press **note 8**.",
        "ok": [
         "D4"
        ],
        "hint": "It hangs just under the bottom line, one step above middle C.",
        "yes": "**D**."
       },
       {
        "ask": "Press **note 9**.",
        "ok": [
         "D4"
        ],
        "hint": "It hangs just under the bottom line, one step above middle C.",
        "yes": "**D**."
       },
       {
        "ask": "Press **note 10**.",
        "ok": [
         "C4"
        ],
        "hint": "It has its own short line below the staff. That’s middle C.",
        "yes": "**C**."
       }
      ],
      "done": "Ten notes, and only three keys."
     },
     "why": "Notes at the same height are on the same key. So you can see that a note repeats even before you know its name."
    },
    {
     "id": "m1u3-l3-x7",
     "after": 6,
     "type": "spot",
     "q": "Imagine that a classmate made these study notes. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "The staff has five lines and four spaces.",
       "flag": false,
       "why": "This note is right, and you can write notes on the lines and in the spaces."
      },
      " ",
      {
       "t": "Line 1 is the top line.",
       "flag": true,
       "why": "We count the lines from the bottom, so line 1 is the lowest one."
      },
      " ",
      {
       "t": "The treble clef’s curl goes around the G line.",
       "flag": false,
       "why": "This note is right. Because of the curl, the treble clef is also called the G clef."
      },
      " ",
      {
       "t": "Middle C is on the bottom line.",
       "flag": true,
       "why": "E is on the bottom line. Middle C has its own short line below the staff."
      },
      " ",
      {
       "t": "If a stem points down, the note is lower.",
       "flag": true,
       "why": "Stems point up or down only to keep the page neat. The round part of the note shows the pitch."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Paper and a pen are enough here.",
    "tasks": [
     {
      "t": "Write three notes by hand",
      "how": [
       "Draw five lines with a ruler, or use five lines of a lined notebook.",
       "Try a treble clef. Start inside, curl around the second line, go up over the top and come straight down.",
       "Draw G, A and middle C. Give middle C its short line."
      ],
      "write": "My clef looks like… The hardest part was…"
     },
     {
      "t": "Go on a G hunt",
      "how": [
       "Find any sheet music with a treble clef: a songbook, a hymn book, or a free score online.",
       "Look only for notes on the second line. Touch each one and say “G”.",
       "If there are sharps or flats next to the clef, don’t worry about them today."
      ],
      "write": "I found … Gs in…"
     }
    ],
    "proof": "A photo of your three notes, or the number of Gs that you found."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Notation of Notes, Clefs, and Ledger Lines”",
     "note": "The part on the staff, note heads and ledger lines fits this lesson."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Notation of Notes, Clefs, and Ledger Lines",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/notation-of-notes-clefs-and-ledger-lines/"
    },
    {
     "t": "Open Music Theory, version 2: Reading Clefs",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/clefs/"
    },
    {
     "t": "OpenLearn, An introduction to music theory: 2.2 (the staff and clefs)",
     "url": "https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-2.2"
    },
    {
     "t": "Smithsonian Magazine: The Evolution of the Treble Clef",
     "url": "https://www.smithsonianmag.com/arts-culture/the-evolution-of-the-treble-clef-87122373/"
    },
    {
     "t": "Lumen Learning, Music Appreciation: Medieval composers (Guido of Arezzo)",
     "url": "https://courses.lumenlearning.com/suny-musicappreciationtheory/chapter/medieval-composers/"
    }
   ]
  },
  {
   "id": "m1u3-l4",
   "title": "Lines, spaces and small patterns",
   "minutes": 50,
   "goals": [
    "Hear and see the difference between a step and a skip",
    "Use three landmark notes",
    "Read groups of notes, not one at a time",
    "Play a tune by its shape"
   ],
   "hook": {
    "q": "Suppose you read this sentence letter by letter: t-h-e c-a-t. You’d be slow. How do people who read music every day go so fast?",
    "options": [
     "They see small patterns, such as “three steps up”",
     "They know the name of every note by heart, and say each one",
     "They look at their hands all the time"
    ],
    "answer": 0,
    "reveal": "**They read patterns.** They notice “same, same, step up, skip down”, as you notice whole words. That’s good news: you need only a few landmarks and three small moves. You don’t need a big chart in your head."
   },
   "learn": [
    {
     "h": "Same, step, skip",
     "body": [
      {
       "lead": "Three little sounds. One stays, one walks, and one hops. Listen, and then look at how each one is written."
      },
      {
       "hear": [
        {
         "t": "Stay",
         "seq": [
          [
           "E4",
           1
          ],
          [
           "E4",
           1
          ],
          [
           "E4",
           2
          ]
         ],
         "bpm": 92,
         "say": "E, E, E: the same note"
        },
        {
         "t": "Walk",
         "seq": [
          [
           "E4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "G4",
           2
          ]
         ],
         "bpm": 92,
         "say": "E, F, G: neighbors"
        },
        {
         "t": "Hop",
         "seq": [
          [
           "E4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "B4",
           2
          ]
         ],
         "bpm": 92,
         "say": "E, G, B: one key is left out each time"
        }
       ]
      },
      {
       "score": "M:4/4\nL:1/4\nK:C\nE E E2 | E F G2 | E G B2 |]",
       "alt": "Three bars. In the first, three notes are on the same line. In the second, the notes go line, space, line. In the third, they go from line to line to line, and leave out the spaces.",
       "bpm": 92
      },
      {
       "table": [
        [
         "Move",
         "On the staff",
         "On the piano"
        ],
        [
         "**Same**",
         "The same line or space",
         "The same key again"
        ],
        [
         "**Step**",
         "Line to the next space, or space to the next line",
         "The next white key"
        ],
        [
         "**Skip**",
         "Line to the next line, or space to the next space",
         "Leave out one white key"
        ]
       ]
      },
      "These three moves make up most of the melodies that you know. Hum the start of a song that you like. Is it mostly walking, or mostly hopping?",
      "You don’t need a single letter name for this. You only need to look."
     ]
    },
    {
     "h": "Steps: line, space, line",
     "body": [
      "A step always changes the kind of place: from a line to a space, or from a space to a line. So one quick look is enough. If one note has a line through it and the next one doesn’t, and they’re close together, it’s a step.",
      "Put a finger on the first note. After that, let the shape tell you where to go. Going up means right, and going down means left.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nG A B A | G F G2 |]",
       "alt": "Seven notes that begin on the G line. Up a step, up a step, down a step, down a step, down a step, up a step.",
       "bpm": 88
      },
      {
       "piano": {
        "from": "C4",
        "to": "F5",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "G4"
          ],
          "hint": "It’s on the second line, where the clef curls. That’s G.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "A4"
          ],
          "hint": "Up one step: the next white key to the right.",
          "yes": "**A**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "B4"
          ],
          "hint": "Up one more step.",
          "yes": "**B**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "A4"
          ],
          "hint": "Down one step: the next white key to the left.",
          "yes": "**A**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "G4"
          ],
          "hint": "Down one step.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 6**.",
          "ok": [
           "F4"
          ],
          "hint": "Down one more step.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 7**.",
          "ok": [
           "G4"
          ],
          "hint": "Up one step, back to where you began.",
          "yes": "**G**."
         }
        ],
        "done": "After the first note, you only needed “up” and “down”."
       }
      }
     ]
    },
    {
     "h": "Skips: line to line, space to space",
     "body": [
      "When a note jumps from a line to the **next line**, it leaves out the space between them. On the piano, you leave out one white key, too. The same goes for space to space.",
      {
       "fig": "<svg viewBox=\"0 0 340 118\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"44.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"86.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"128.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"170.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"212.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"254.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"296.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"28.0\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"77.6\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"152.8\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"199.8\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"246.9\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"107.0\" y=\"105\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"191.0\" y=\"105\" text-anchor=\"middle\">G</text><text class=\"kt\" x=\"275.0\" y=\"105\" text-anchor=\"middle\">B</text></svg>",
       "alt": "Eight white keys from C to C. E, G and B are marked. There’s one white key between E and G, and one between G and B.",
       "cap": "E, G and B: the three lowest lines. One key is left out each time."
      },
      {
       "score": "M:4/4\nL:1/4\nK:C\nE G B G | E4 |]",
       "alt": "Notes on the lines: bottom line, second line, middle line, second line, bottom line.",
       "bpm": 88
      },
      {
       "piano": {
        "from": "C4",
        "to": "F5",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "E4"
          ],
          "hint": "It’s on the bottom line, two steps below G.",
          "yes": "**E**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "G4"
          ],
          "hint": "Up a skip: leave out F.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "B4"
          ],
          "hint": "Up a skip: leave out A.",
          "yes": "**B**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "G4"
          ],
          "hint": "Down a skip: leave out A.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "E4"
          ],
          "hint": "Down a skip: leave out F.",
          "yes": "**E**."
         }
        ],
        "done": "Line to line to line. Your hand feels the gaps, too."
       }
      }
     ]
    },
    {
     "h": "Three landmarks",
     "body": [
      "Every group of notes has to start somewhere. When you travel, you look for a tower or a bridge. On the staff, look for one of these three:",
      {
       "list": [
        "**Middle C:** on its own short line below the staff.",
        "**G:** on the second line, in the curl of the clef.",
        "**High C** (C5): in the third space from the bottom, an octave above middle C."
       ]
      },
      {
       "score": "M:4/4\nL:1/4\nK:C\nC2 G2 | c4 |]\nw: C G C",
       "alt": "The three landmarks: middle C on its short line below the staff, G on the second line, and high C in the third space.",
       "bpm": 80
      },
      "Look at the picture for a moment, and then close your eyes. Can you still see where each one is? Then you’re ready.",
      "Know these three by sight, and every other note is at most three steps away.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nG c G C | c2 G2 |]",
       "alt": "Six notes, all of them landmarks: second line, third space, second line, short line below the staff, third space, second line.",
       "bpm": 80
      },
      {
       "piano": {
        "from": "C4",
        "to": "F5",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "G4"
          ],
          "hint": "It’s on the second line, where the clef curls. That’s G.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "C5"
          ],
          "hint": "It’s in the third space from the bottom. That’s high C.",
          "yes": "**C**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "G4"
          ],
          "hint": "It’s on the second line, where the clef curls. That’s G.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "C4"
          ],
          "hint": "It has its own short line below the staff. That’s middle C.",
          "yes": "**C**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "C5"
          ],
          "hint": "It’s in the third space from the bottom. That’s high C.",
          "yes": "**C**."
         },
         {
          "ask": "Press **note 6**.",
          "ok": [
           "G4"
          ],
          "hint": "It’s on the second line, where the clef curls. That’s G.",
          "yes": "**G**."
         }
        ],
        "done": "If you missed one, play it again. These three are worth a little time."
       }
      }
     ]
    },
    {
     "h": "All the lines and spaces",
     "body": [
      "Now you can work out the whole staff yourself. Start at the bottom line, E, and skip from line to line. Then start at F, and skip from space to space.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nE G B d | f4 | F A c e |]\nw: E G B D F F A C E",
       "alt": "First the five lines from the bottom: E, G, B, D, F. Then the four spaces from the bottom: F, A, C, E.",
       "bpm": 92,
       "cap": "Lines: E, G, B, D, F. Spaces: F, A, C, E."
      },
      "Do you see the word in the spaces? It spells **FACE**. For the lines, some people learn a sentence, such as “Every Good Bird Does Fly”. Use it if you like it. But a landmark and a skip or two will usually get you there sooner.",
      {
       "piano": {
        "from": "C4",
        "to": "F5",
        "steps": [
         {
          "ask": "High C is in the third space. The **fourth line** is one step above it. Press it.",
          "ok": [
           "D5"
          ],
          "hint": "Find high C, just left of the second group of two black keys. Go one white key to the right.",
          "yes": "D5."
         },
         {
          "ask": "The **top space** is one more step up.",
          "ok": [
           "E5"
          ],
          "hint": "The next white key after D5.",
          "yes": "E5."
         },
         {
          "ask": "And the **top line** is one step above that.",
          "ok": [
           "F5"
          ],
          "hint": "It’s the last key on this piano.",
          "yes": "F5."
         }
        ],
        "done": "You’ve now met every line and every space on this staff."
       }
      }
     ]
    },
    {
     "h": "Bigger jumps",
     "body": [
      "Some jumps are bigger than a skip. You could count every line and space. It’s quicker to ask, “Where does it land? Is that near a landmark?”",
      {
       "hear": [
        {
         "t": "A skip",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "E4",
           2
          ]
         ],
         "bpm": 80,
         "say": "C to E"
        },
        {
         "t": "A bigger jump",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "G4",
           2
          ]
         ],
         "bpm": 80,
         "say": "C to G"
        },
        {
         "t": "A whole octave",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "C5",
           2
          ]
         ],
         "bpm": 80,
         "say": "middle C to high C"
        }
       ]
      },
      "For example, you see a note in the third space, far above the last one. You don’t have to count. It’s high C, so your hand can go straight there.",
      "The wider the gap on the page, the wider the gap you hear, and the further your hand moves."
     ]
    },
    {
     "h": "Read a tune by its shape",
     "body": [
      "Here’s a small tune written for this lesson. Before you play, look it over like this:",
      {
       "ol": [
        "**Clef:** a treble clef, so the curl shows G.",
        "**First note:** middle C, a landmark.",
        "**Shape:** up by skips, up by steps, and then a long walk down.",
        "**Play:** say “step” or “skip” instead of letters."
       ]
      },
      {
       "score": "M:4/4\nL:1/4\nK:C\nC E G E | F G A2 | G F E D | C4 |]",
       "alt": "Four bars. C, E, G, E. Then F, G, and A for two beats. Then G, F, E, D. Then C for four beats.",
       "bpm": 88
      },
      {
       "piano": {
        "from": "C4",
        "to": "F5",
        "tune": [
         [
          "C4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "A4",
          2
         ],
         [
          "G4",
          1
         ],
         [
          "F4",
          1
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
          4
         ]
        ],
        "bpm": 88,
        "say": "Try it from the page first. The lights are here if you want them.",
        "tuneDone": "**You read the shape, and the tune came out.**"
       }
      },
      "Did you notice that you looked ahead a little? While one finger is playing, your eyes can already visit the next note. That grows by itself with practice.",
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Bar 1 has all the skips: up, up, down.",
        "From E in bar 1 to the end, every move is one step.",
        "You finished on the landmark where you started."
       ]
      }
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "This way of reading works for a voice, a flute or a violin, too. Singers often think “up a step” without any letters at all.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Line to the next line feels like one step",
         "There’s a space between them. It’s a skip"
        ],
        [
         "Mixing up A and C",
         "A is just above the G line. C is one space higher"
        ],
        [
         "Stopping after a wrong note",
         "Look at the next landmark, and go on from there"
        ],
        [
         "Writing a letter under every note",
         "Write only the landmarks, and read the moves between them"
        ]
       ]
      },
      {
       "terms": [
        "music-staff",
        "music-note-names",
        "music-ledger-line"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u3-l4-x1",
     "after": 0,
     "type": "sort",
     "q": "What kind of move is it? You can check on a piano, or count the letters.",
     "buckets": [
      "Step",
      "Skip"
     ],
     "items": [
      {
       "t": "C up to D",
       "b": 0,
       "why": "D is the very next white key after C."
      },
      {
       "t": "E up to G",
       "b": 1,
       "why": "You leave out F when you go from E to G."
      },
      {
       "t": "A up to B",
       "b": 0,
       "why": "A and B are next to each other."
      },
      {
       "t": "F up to A",
       "b": 1,
       "why": "You leave out G when you go from F to A."
      },
      {
       "t": "G down to F",
       "b": 0,
       "why": "F is just one white key to the left of G."
      },
      {
       "t": "D down to B",
       "b": 1,
       "why": "You leave out C when you go from D to B."
      }
     ]
    },
    {
     "id": "m1u3-l4-x2",
     "after": 2,
     "type": "keys",
     "q": "Steps or skips? Look before each note.",
     "score": "M:4/4\nL:1/4\nK:C\nG B d B | c A F2 |]",
     "scoreAlt": "Seven notes. The first is on the second line. Up a skip to the middle line, up a skip to the fourth line, down a skip. Up a step to the third space, down a skip, and down a skip to the first space.",
     "piano": {
      "from": "C4",
      "to": "F5",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "G4"
        ],
        "hint": "It’s on the second line, where the clef curls. That’s G.",
        "yes": "**G**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "B4"
        ],
        "hint": "It’s on the middle line, two steps above G.",
        "yes": "**B**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "D5"
        ],
        "hint": "It’s on the fourth line, one step above high C.",
        "yes": "**D**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "B4"
        ],
        "hint": "It’s on the middle line, two steps above G.",
        "yes": "**B**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "C5"
        ],
        "hint": "It’s in the third space from the bottom. That’s high C.",
        "yes": "**C**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "A4"
        ],
        "hint": "It’s in the second space, one step above G.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 7**.",
        "ok": [
         "F4"
        ],
        "hint": "It’s in the first space from the bottom, one step below G.",
        "yes": "**F**."
       }
      ],
      "done": "Lines first, and then spaces."
     },
     "why": "G, B, D are on three lines in a row, and C, A, F are in three spaces in a row, so these are skips. The only step is between B and C."
    },
    {
     "id": "m1u3-l4-x3",
     "after": 2,
     "type": "number",
     "q": "How many **skips** are in this line of notes?",
     "score": "M:4/4\nL:1/4\nK:C\nC E F G | B A G E |]",
     "scoreAlt": "Eight notes. The first is on the short line below the staff. The others: bottom line, first space, second line, middle line, second space, second line, bottom line.",
     "answer": 3,
     "tol": 0,
     "unit": "skips",
     "why": "The skips are C to E, G to B, and G to E at the end. The other four moves are steps.",
     "wrongs": [
      {
       "v": 4,
       "why": "Four is the number of steps. To find the skips, look for moves from line to line."
      },
      {
       "v": 2,
       "why": "You’ve missed one skip. Look at the bar line in the middle, and at the very last move."
      },
      {
       "v": 7,
       "why": "Seven is the number of all the moves together."
      }
     ],
     "hint2": "Look at two notes at a time: line to line, or line to space?"
    },
    {
     "id": "m1u3-l4-x4",
     "after": 3,
     "type": "mcq",
     "q": "What’s the quickest way to name this note?",
     "score": "M:4/4\nL:1/4\nK:C\nd4 |]",
     "scoreAlt": "A treble clef and one note. The note is on the fourth line from the bottom.",
     "options": [
      {
       "t": "Go up one step from high C: it’s D",
       "ok": true,
       "why": "High C is in the third space, and this note is on the line just above it, so it’s D."
      },
      {
       "t": "Go up one step from high C: it’s B",
       "why": "One step up from C is D. B is one step below C."
      },
      {
       "t": "It’s in the curl of the clef, so it’s G",
       "why": "The curl goes around the second line, but this note is on the fourth line."
      },
      {
       "t": "Count from middle C: it’s C again",
       "why": "High C is in the space below this line."
      }
     ]
    },
    {
     "id": "m1u3-l4-x5",
     "after": 5,
     "type": "mcq",
     "q": "Look first, then listen. Which sound matches the notes?",
     "score": "M:4/4\nL:1/4\nK:C\nE G F E |]",
     "scoreAlt": "Four notes. The first is on the bottom line. The second is on the next line up. The third and the fourth each go down one step.",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
        [
         "E4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "E4",
         1
        ]
       ],
       "bpm": 88
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "E4",
         1
        ],
        [
         "C4",
         1
        ],
        [
         "D4",
         1
        ],
        [
         "E4",
         1
        ]
       ],
       "bpm": 88
      },
      {
       "t": "Sound C",
       "seq": [
        [
         "E4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "E4",
         1
        ]
       ],
       "bpm": 88
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "Sound A goes up in steps first and then skips down. On the page, the skip up comes first."
      },
      {
       "t": "Sound B",
       "why": "Sound B is upside down. It skips down and then goes up two steps."
      },
      {
       "t": "Sound C",
       "ok": true,
       "why": "Sound C skips up and then goes down two steps, just as on the page."
      }
     ]
    },
    {
     "id": "m1u3-l4-x6",
     "after": 5,
     "type": "keys",
     "q": "Start at a landmark, and read the shape.",
     "score": "M:4/4\nL:1/4\nK:C\nc B A G | E F G2 | C4 |]",
     "scoreAlt": "Eight notes. The first is in the third space. Three steps down. Then a skip down, and two steps up to the second line. The last note is a bigger jump down, to the short line below the staff.",
     "piano": {
      "from": "C4",
      "to": "F5",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "C5"
        ],
        "hint": "It’s in the third space from the bottom. That’s high C.",
        "yes": "**C**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "B4"
        ],
        "hint": "It’s on the middle line, two steps above G.",
        "yes": "**B**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "A4"
        ],
        "hint": "It’s in the second space, one step above G.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "G4"
        ],
        "hint": "It’s on the second line, where the clef curls. That’s G.",
        "yes": "**G**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "E4"
        ],
        "hint": "It’s on the bottom line, two steps below G.",
        "yes": "**E**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "F4"
        ],
        "hint": "It’s in the first space from the bottom, one step below G.",
        "yes": "**F**."
       },
       {
        "ask": "Press **note 7**.",
        "ok": [
         "G4"
        ],
        "hint": "It’s on the second line, where the clef curls. That’s G.",
        "yes": "**G**."
       },
       {
        "ask": "Press **note 8**.",
        "ok": [
         "C4"
        ],
        "hint": "It has its own short line below the staff. That’s middle C.",
        "yes": "**C**."
       }
      ],
      "done": "All three landmarks in one line."
     },
     "why": "High C, G and middle C are your landmarks. You reached the notes between them by steps and skips."
    },
    {
     "id": "m1u3-l4-x7",
     "after": 6,
     "type": "spot",
     "q": "Suppose someone describes the tune **C, E, G, F, E, D, C** in words. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "It begins with two skips up.",
       "flag": false,
       "why": "This part is right. C to E is a skip, and so is E to G."
      },
      " ",
      {
       "t": "Then it skips down from G to F.",
       "flag": true,
       "why": "G and F are next to each other, so this move is a step."
      },
      " ",
      {
       "t": "After G, every move is a step down.",
       "flag": false,
       "why": "This part is right. After G come F, E, D and C, and each one is a step down."
      },
      " ",
      {
       "t": "The first note and the last note are an octave apart.",
       "flag": true,
       "why": "The first and the last note are the same C, so the tune ends where it began."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Look for shapes in something that you like.",
    "tasks": [
     {
      "t": "Mark the moves",
      "how": [
       "Find a short piece of sheet music with a treble clef, on paper or on a screen. A children’s song is good.",
       "Take the first eight notes. Between every two notes, say or write **same**, **step**, **skip** or **jump**.",
       "Which move is the most common?"
      ],
      "write": "In eight notes I found … steps, … skips and … bigger jumps."
     },
     {
      "t": "Write a shape, and play it",
      "how": [
       "On paper, draw a line with four dots: for example up, up, down.",
       "Choose a landmark for the first note, and decide if each move is a step or a skip.",
       "Play it. Change one move, and play it again."
      ],
      "write": "My shape was… I liked it better when…"
     }
    ],
    "proof": "Your count of steps and skips, or the shape that you made."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Reading Clefs”",
     "note": "Look at the treble clef part. It also has practice pages."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Reading Clefs",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/clefs/"
    },
    {
     "t": "musictheory.net: The Staff, Clefs, and Ledger Lines",
     "url": "https://www.musictheory.net/lessons/10"
    },
    {
     "t": "Open Music Theory, version 2: Notation of Notes, Clefs, and Ledger Lines (stems)",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/notation-of-notes-clefs-and-ledger-lines/"
    },
    {
     "t": "OpenLearn, An introduction to music theory: 2.2, Clefs",
     "url": "https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-2.2"
    }
   ]
  },
  {
   "id": "m1u3-l5",
   "title": "The bass clef, and where the clefs meet",
   "minutes": 50,
   "goals": [
    "Say why low notes get their own clef",
    "Use the bass clef to find F",
    "Read notes in the bass clef and play them",
    "Follow a tune from one staff to the other"
   ],
   "hook": {
    "q": "Piano music has **two** staffs, one above the other. Between them there’s a gap. How many white-key notes belong in that gap, between the top line of the lower staff and the bottom line of the upper one?",
    "options": [
     "Three: B, middle C and D",
     "Seven, a whole octave",
     "None. The two staffs are two different pianos"
    ],
    "answer": 0,
    "reveal": "**Only three: B, middle C and D.** The two staffs are close neighbors, and middle C is the bridge between them. When you see it that way, piano music stops looking like two puzzles. It’s one tall ladder."
   },
   "learn": [
    {
     "h": "Go down, and see what happens",
     "body": [
      {
       "lead": "Listen to four low notes. They’re below middle C."
      },
      {
       "hear": [
        {
         "t": "Four low notes",
         "seq": [
          [
           "A3",
           1
          ],
          [
           "G3",
           1
          ],
          [
           "F3",
           1
          ],
          [
           "E3",
           2
          ]
         ],
         "bpm": 84,
         "say": "A, G, F, E, walking down"
        }
       ],
       "cap": "On a phone, headphones help with low sounds."
      },
      "In the treble clef, they look like this:",
      {
       "score": "M:4/4\nL:1/4\nK:C\nA, G, F, E, |]",
       "alt": "Four notes far below a treble staff, going down. The first two need two short lines each, and the last two need three.",
       "bpm": 84
      },
      "So many little lines! You’d have to count them every time. Here are **exactly the same four notes** with another clef:",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=bass\nA, G, F, E, |]",
       "alt": "The same four notes on a staff with a bass clef. Now they’re all on the staff, from the top line down to the third space. No short lines are needed.",
       "bpm": 84,
       "cap": "Tap the notes in both pictures. They sound the same."
      },
      "The first picture isn’t wrong. It’s only hard to read, like a sign that’s too far away.",
      "Count the lines in each picture, and you’ll see how much work the second one saves.",
      "That’s all a clef does. It moves the window, so that the notes you need fit on five lines."
     ]
    },
    {
     "h": "Two dots around F",
     "body": [
      "This sign is the **[[music-bass-clef|bass clef]]**, also called the F clef. It began as a letter F. Its two dots are above and below the **fourth line**. That line is F, the one just below middle C: **F3**.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=bass\nF,4 |]\nw: F",
       "alt": "A bass clef and one note. The note is on the fourth line from the bottom, between the clef’s two dots. Its name is F.",
       "cap": "Find the dots, and you’ve found F."
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "C3",
        "steps": [
         {
          "ask": "Press **F3**, the F just below middle C.",
          "ok": [
           "F3"
          ],
          "hint": "Find the lower group of three black keys. F is just left of it.",
          "yes": "F3. That’s your new anchor."
         },
         {
          "ask": "Now press **middle C**, C4. How far is it?",
          "ok": [
           "C4"
          ],
          "hint": "Go up from F3: G, A, B, C.",
          "yes": "Four steps up from F3."
         }
        ],
        "done": "The treble clef’s G is four steps **above** middle C. The bass clef’s F is four steps **below** it. It’s like a mirror."
       }
      }
     ]
    },
    {
     "h": "Walk from F, up and down",
     "body": [
      "You don’t have to start from zero with this clef. Up is still up, and time still goes from left to right.",
      "The moves haven’t changed. Line to space is a step, and line to line is a skip. Only the anchor is new.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=bass\nF, G, A, B, | C4 |]\nw: F G A B C",
       "alt": "Notes climb one step at a time from the F line: F, G, A, B. The last one, middle C, is above the staff on its own short line.",
       "bpm": 88,
       "cap": "Going up, you leave the staff and meet middle C again. This time it’s **above** the lines."
      },
      {
       "score": "M:4/4\nL:1/4\nK:C clef=bass\nF, E, D, C, |]\nw: F E D C",
       "alt": "Notes go down one step at a time from the F line: F, E, D, C. The last one is in the second space from the bottom.",
       "bpm": 88,
       "cap": "Going down, you get to low C (C3), in the second space."
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "C3",
        "tune": [
         [
          "F3",
          1
         ],
         [
          "G3",
          1
         ],
         [
          "A3",
          1
         ],
         [
          "B3",
          1
         ],
         [
          "C4",
          4
         ],
         [
          "F3",
          1
         ],
         [
          "E3",
          1
         ],
         [
          "D3",
          1
         ],
         [
          "C3",
          1
         ]
        ],
        "bpm": 88,
        "say": "Follow the lights: up to middle C, and then down to low C.",
        "tuneDone": "You’ve walked a whole octave, from C3 to C4, in two parts."
       }
      },
      {
       "key": "Three landmarks for the bass clef: **low C** in the second space, **F** between the dots, and **middle C** on its short line above."
      }
     ]
    },
    {
     "h": "See it, then press it",
     "body": [
      "No letters now. Find the anchor, look at the shape, and press.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=bass\nF, G, F, E, | C,2 F,2 |]",
       "alt": "Six notes in the bass clef. The first is on the line between the dots. Up a step, down a step, down a step. Then a skip down to the second space, and a bigger jump back up to the line between the dots.",
       "bpm": 80
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "C3",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "F3"
          ],
          "hint": "It’s on the line between the clef’s two dots. That’s F.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "G3"
          ],
          "hint": "It’s in the top space, one step above F.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "F3"
          ],
          "hint": "It’s on the line between the clef’s two dots. That’s F.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "E3"
          ],
          "hint": "It’s in the third space, one step below F.",
          "yes": "**E**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "C3"
          ],
          "hint": "It’s in the second space from the bottom. That’s low C.",
          "yes": "**C**."
         },
         {
          "ask": "Press **note 6**.",
          "ok": [
           "F3"
          ],
          "hint": "It’s on the line between the clef’s two dots. That’s F.",
          "yes": "**F**."
         }
        ],
        "done": "**You can read a second clef.**"
       }
      },
      "Do you want another small help? The spaces of the bass clef, from the bottom up, are **A, C, E, G**. Low C is the second one.",
      "If your brain said “G” when it saw the second line, that’s normal. It learned the treble clef first. Look at the clef again, and give it a moment."
     ]
    },
    {
     "h": "The same place, another name",
     "body": [
      "Here’s the one thing to be careful with. A place on the staff has no name until you’ve looked at the clef.",
      {
       "table": [
        [
         "Place",
         "Treble clef",
         "Bass clef"
        ],
        [
         "Bottom line",
         "E",
         "G"
        ],
        [
         "Second line",
         "G",
         "B"
        ],
        [
         "Second space",
         "A",
         "C"
        ],
        [
         "Middle line",
         "B",
         "D"
        ],
        [
         "Fourth line",
         "D",
         "F"
        ],
        [
         "Top line",
         "F",
         "A"
        ]
       ]
      },
      {
       "hear": [
        {
         "t": "Second line, treble",
         "seq": [
          [
           "G4",
           2
          ]
         ],
         "bpm": 80,
         "say": "G4"
        },
        {
         "t": "Second line, bass",
         "seq": [
          [
           "B2",
           2
          ]
         ],
         "bpm": 80,
         "say": "B2"
        }
       ],
       "cap": "The dot is at the same height on the page. The sounds are far apart."
      },
      "Think of a house number. Number 12 is in every town, but it’s a different house. The clef tells you the town.",
      "So make it a habit: **clef first**, then the notes."
     ]
    },
    {
     "h": "Where the clefs meet",
     "body": [
      "For the piano, the two staffs are joined by a curly **brace**. Together they’re called the **[[music-grand-staff|grand staff]]** (in Britain, often *great stave*). Middle C belongs to both.",
      {
       "score": "%%score {R L}\nM:4/4\nL:1/4\nK:C\nV:R clef=treble\nC4 | z4 |]\nV:L clef=bass\nz4 | C4 |]",
       "alt": "A treble staff above a bass staff, joined by a curly brace. In bar 1, middle C is on a short line below the treble staff. In bar 2, middle C is on a short line above the bass staff.",
       "bpm": 80,
       "cap": "Two ways to write **one key**. Hear it: nothing changes."
      },
      "Which one do writers choose? Usually the staff of the hand that plays it. The upper staff is mostly for the right hand, and the lower one for the left.",
      "In piano music, what’s written one above the other on the two staffs is played at the same time. You’ll get to that later. Today, only one staff speaks at a time.",
      "Now watch a line of notes cross the bridge:",
      {
       "score": "%%score {R L}\nM:4/4\nL:1/4\nK:C\nV:R clef=treble\nz4 | C D E F | G4 |]\nV:L clef=bass\nF, G, A, B, | z4 | z4 |]",
       "alt": "A line of nine notes that climbs one step at a time. F, G, A, B are on the bass staff. C, D, E, F and G continue on the treble staff, with C on a short line below it.",
       "bpm": 96
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "F3",
        "tune": [
         [
          "F3",
          1
         ],
         [
          "G3",
          1
         ],
         [
          "A3",
          1
         ],
         [
          "B3",
          1
         ],
         [
          "C4",
          1
         ],
         [
          "D4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "G4",
          4
         ]
        ],
        "bpm": 96,
        "say": "From the F in the dots to the G in the curl. Follow the lights across.",
        "tuneDone": "**No gap at all.** The keys just go on, and so do the notes."
       }
      }
     ]
    },
    {
     "h": "A small conversation",
     "body": [
      "This little piece was written for this lesson. The low staff asks, and the high staff answers. One finger is enough, because only one note sounds at a time.",
      {
       "score": "%%score {R L}\nM:4/4\nL:1/4\nK:C\nV:R clef=treble\nz4 | E D C2 | z4 | E D C2 |]\nV:L clef=bass\nC, E, G,2 | z4 | F, A, G,2 | z4 |]",
       "alt": "Four bars on the grand staff. Bar 1, bass staff: C, E, and G for two beats. Bar 2, treble staff: E, D, and middle C for two beats. Bar 3, bass staff: F, A, and G for two beats. Bar 4, treble staff: E, D, and middle C for two beats.",
       "bpm": 88
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "C3",
        "tune": [
         [
          "C3",
          1
         ],
         [
          "E3",
          1
         ],
         [
          "G3",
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
          "F3",
          1
         ],
         [
          "A3",
          1
         ],
         [
          "G3",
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
         ]
        ],
        "bpm": 88,
        "say": "Read it if you can. The lights are here to help you.",
        "tuneDone": "**You’ve just read piano music on two staffs.**"
       }
      },
      "It’s normal to stop for a moment when you change staffs. Your eyes have to move, and so does your hand. Play it three times, and the stop gets shorter.",
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Bar 1 starts on low C and skips up twice.",
        "Bars 2 and 4 are the same. Three steps in a row, down to middle C: E, D, C.",
        "Bar 3 starts in the dots, on F."
       ]
      }
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Cellos, bassoons, trombones, tubas, bass guitars and low voices usually read the bass clef. There are a few more clefs. Viola players use the **alto clef**, which marks middle C on the middle line.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Reading the bass clef as if it were treble",
         "Say the clef’s name before the first note"
        ],
        [
         "Looking for F on the second line",
         "F is on the fourth line, between the dots"
        ],
        [
         "Thinking the two middle Cs are two keys",
         "They’re the same key, C4"
        ],
        [
         "Thinking the bass clef is only for the left hand",
         "It’s for low notes. Either hand can play them"
        ]
       ]
      },
      {
       "terms": [
        "music-bass-clef",
        "music-grand-staff",
        "music-ledger-line",
        "music-middle-c"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u3-l5-x1",
     "after": 3,
     "type": "keys",
     "q": "Read the bass clef, and press the keys.",
     "score": "M:4/4\nL:1/4\nK:C clef=bass\nF, E, D, C, | A,2 C2 |]",
     "scoreAlt": "Six notes in the bass clef. The first is on the line between the clef’s dots. Three steps down, to the second space. Then a jump up to the top line, and a skip up to the short line above the staff.",
     "piano": {
      "from": "C3",
      "to": "C5",
      "start": "C3",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "F3"
        ],
        "hint": "It’s on the line between the clef’s two dots. That’s F.",
        "yes": "**F**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "E3"
        ],
        "hint": "It’s in the third space, one step below F.",
        "yes": "**E**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "D3"
        ],
        "hint": "It’s on the middle line, two steps below F.",
        "yes": "**D**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "C3"
        ],
        "hint": "It’s in the second space from the bottom. That’s low C.",
        "yes": "**C**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "A3"
        ],
        "hint": "It’s on the top line, two steps above F.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "C4"
        ],
        "hint": "It has its own short line above the staff. That’s middle C.",
        "yes": "**C**."
       }
      ],
      "done": "From the dots down to low C, and up to middle C."
     },
     "why": "F, low C and middle C are your landmarks. A is on the top line, a skip below middle C."
    },
    {
     "id": "m1u3-l5-x2",
     "after": 4,
     "type": "mcq",
     "q": "What’s the name of this note? Be careful!",
     "score": "M:4/4\nL:1/4\nK:C clef=bass\nD,4 |]",
     "scoreAlt": "A bass clef and one note. The note is on the middle line of the staff.",
     "options": [
      {
       "t": "B",
       "why": "The note on this line would be B in the treble clef, but this is a bass clef."
      },
      {
       "t": "D",
       "ok": true,
       "why": "The dots show that F is on the fourth line. One line down is a skip, so this note is D."
      },
      {
       "t": "E",
       "why": "E is in the space between this line and the F line."
      },
      {
       "t": "F",
       "why": "F is on the line between the dots, one line higher than this note."
      }
     ]
    },
    {
     "id": "m1u3-l5-x3",
     "after": 5,
     "type": "keys",
     "q": "Now both staffs. Read from left to right, wherever the note is.",
     "score": "%%score {R L}\nM:4/4\nL:1/4\nK:C\nV:R clef=treble\nz2 C D | E2 z2 |]\nV:L clef=bass\nA, B, z2 | z2 C2 |]",
     "scoreAlt": "Six notes on the grand staff, from left to right. Two on the bass staff: on the top line, and just above it. Then three on the treble staff: on the short line below it, just under the bottom line, and on the bottom line. The last one is on the short line above the bass staff.",
     "piano": {
      "from": "C3",
      "to": "C5",
      "start": "F3",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "A3"
        ],
        "hint": "It’s on the top line, two steps above F.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "B3"
        ],
        "hint": "It’s just above the top line, one step below middle C.",
        "yes": "**B**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "C4"
        ],
        "hint": "It has its own short line below the staff. That’s middle C.",
        "yes": "**C**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "D4"
        ],
        "hint": "It hangs just under the bottom line, one step above middle C.",
        "yes": "**D**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "E4"
        ],
        "hint": "It’s on the bottom line, two steps below G.",
        "yes": "**E**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "C4"
        ],
        "hint": "It has its own short line above the bass staff. You’ve pressed this key already.",
        "yes": "**C**."
       }
      ],
      "done": "You crossed the bridge, and came back to it."
     },
     "why": "Notes 3 and 6 look different on paper, but both of them are middle C."
    },
    {
     "id": "m1u3-l5-x4",
     "after": 5,
     "type": "match",
     "q": "Match each sign or place with its meaning.",
     "pairs": [
      [
       "The curl of the treble clef",
       "Shows G4",
       "The curl goes around the second line, and that line is G4."
      ],
      [
       "The dots of the bass clef",
       "Show F3",
       "One dot is above the fourth line and the other is below it, so that line is F3."
      ],
      [
       "The short line between the staffs",
       "Holds middle C",
       "Middle C is between the two staffs, so it can belong to either of them."
      ],
      [
       "The curly brace",
       "Joins two staffs into a grand staff",
       "You see the brace at the far left of the page."
      ]
     ]
    },
    {
     "id": "m1u3-l5-x5",
     "after": 4,
     "type": "sort",
     "q": "Each note is in the **bass clef**. Is it a C, an F or an A?",
     "buckets": [
      "C",
      "F",
      "A"
     ],
     "items": [
      {
       "t": "On the line between the dots",
       "b": 1,
       "why": "The two dots mark the F line."
      },
      {
       "t": "In the second space",
       "b": 0,
       "why": "The note in the second space is low C."
      },
      {
       "t": "On the short line above the staff",
       "b": 0,
       "why": "The note on the short line above the staff is middle C."
      },
      {
       "t": "On the top line",
       "b": 2,
       "why": "Start at the dots’ line and go up two steps: F, G, A."
      },
      {
       "t": "In the lowest space",
       "b": 2,
       "why": "The lowest space is a skip below low C: C, B, A."
      }
     ]
    },
    {
     "id": "m1u3-l5-x6",
     "after": 6,
     "type": "mcq",
     "q": "Look first, then listen. Which sound matches the notes?",
     "score": "M:4/4\nL:1/4\nK:C clef=bass\nC, E, F, D, |]",
     "scoreAlt": "Four notes in the bass clef: in the second space, in the third space, on the fourth line, and on the middle line.",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
        [
         "C3",
         1
        ],
        [
         "E3",
         1
        ],
        [
         "F3",
         1
        ],
        [
         "D3",
         1
        ]
       ],
       "bpm": 84
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "C3",
         1
        ],
        [
         "D3",
         1
        ],
        [
         "F3",
         1
        ],
        [
         "E3",
         1
        ]
       ],
       "bpm": 84
      },
      {
       "t": "Sound C",
       "seq": [
        [
         "F3",
         1
        ],
        [
         "E3",
         1
        ],
        [
         "C3",
         1
        ],
        [
         "D3",
         1
        ]
       ],
       "bpm": 84
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "ok": true,
       "why": "The notes go up a skip, then up a step, and then down a skip."
      },
      {
       "t": "Sound B",
       "why": "Sound B begins with a step. On the page, the first move goes from space to space, so it’s a skip."
      },
      {
       "t": "Sound C",
       "why": "Sound C begins high and goes down. The notes on the page begin low and go up."
      }
     ]
    },
    {
     "id": "m1u3-l5-x7",
     "after": 6,
     "type": "spot",
     "q": "Suppose a friend explains piano music to you. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "The lower staff usually has a bass clef.",
       "flag": false,
       "why": "Your friend is right. The bass clef is for the lower notes."
      },
      " ",
      {
       "t": "The bass clef’s dots show where F is.",
       "flag": false,
       "why": "Your friend is right. The dots show F3, on the fourth line."
      },
      " ",
      {
       "t": "There’s a whole octave missing between the two staffs.",
       "flag": true,
       "why": "Only B, middle C and D are between the two staffs, so there’s no missing octave."
      },
      " ",
      {
       "t": "A note on the second line is always G.",
       "flag": true,
       "why": "The second line is G only in the treble clef. In the bass clef, it’s B."
      },
      " ",
      {
       "t": "Middle C can be written near either staff.",
       "flag": false,
       "why": "Your friend is right. You press the same key both times."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Look and listen for the low part of music.",
    "tasks": [
     {
      "t": "Follow the low line",
      "how": [
       "Play a song that you like, with headphones if you can.",
       "Don’t listen to the singer. Follow the lowest sound: a bass guitar, a cello, a left hand or a low voice.",
       "Does it mostly stay, step or jump?"
      ],
      "write": "The low part in… mostly…"
     },
     {
      "t": "Find the bridge",
      "how": [
       "Find a page of piano music, in a book or a free score online.",
       "Point to the brace, the two clefs and one middle C.",
       "Is that middle C near the upper staff or the lower one?"
      ],
      "write": "I found middle C near the … staff in…"
     }
    ],
    "proof": "One sentence about a low part that you followed, or the piece where you found middle C."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “The Keyboard and the Grand Staff” (the part on the grand staff)",
     "note": "You read the first part earlier in this unit. This is the rest."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: The Keyboard and the Grand Staff",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/the-keyboard-and-grand-staff/"
    },
    {
     "t": "Open Music Theory, version 2: Reading Clefs (treble, bass, alto and tenor)",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/clefs/"
    },
    {
     "t": "OpenLearn, An introduction to music theory: 2.4",
     "url": "https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-2.4"
    },
    {
     "t": "MacEwan University, Intro to Music Theory: The Staff, Grand Staff, and Clefs",
     "url": "https://openbooks.macewan.ca/introtomusictheory/chapter/the-grand-staff/"
    },
    {
     "t": "University of the Arts Helsinki, Music theory 1: Clefs",
     "url": "https://sites.uniarts.fi/en/web/musiikin-teoria-1/notation/clefs"
    }
   ]
  },
  {
   "id": "m1u3-l6",
   "title": "Sharps, flats and the black keys",
   "minutes": 50,
   "goals": [
    "Find any sharp or flat on the piano",
    "Explain why F♯ and G♭ can be one key",
    "Read ♯, ♭ and ♮ on the staff",
    "Know how long a sharp or flat lasts"
   ],
   "hook": {
    "q": "The black keys have no letters of their own. How do musicians name the one between F and G?",
    "options": [
     "F and a half",
     "By its neighbor: F sharp or G flat",
     "They use the letter H"
    ],
    "answer": 1,
    "reveal": "**By its neighbor.** It’s a little higher than F, so it can be F sharp. It’s also a little lower than G, so it can be G flat. Two names, and one key."
   },
   "learn": [
    {
     "h": "The sound in between",
     "body": [
      {
       "lead": "Play F and G, one after the other. Then try the black key between them."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **F**.",
          "ok": [
           "F4"
          ],
          "hint": "F is just left of the three black keys.",
          "yes": "F."
         },
         {
          "ask": "Press **G**.",
          "ok": [
           "G4"
          ],
          "hint": "G is the next white key to the right of F.",
          "yes": "G."
         },
         {
          "ask": "Now the **black key between them**.",
          "ok": [
           "F#4"
          ],
          "name": false,
          "hint": "It’s the first of the three black keys.",
          "yes": "Do you hear it? It’s between the other two."
         }
        ],
        "done": "That’s one of the notes that the white keys leave out."
       }
      },
      "You can’t hear well right now? Watch your finger. It moves only a tiny bit to the side each time.",
      "Now hear all three in a row, going up. The sound rises in very small moves.",
      {
       "hear": [
        {
         "t": "F, the black key, G",
         "seq": [
          [
           "F4",
           1
          ],
          [
           "F#4",
           1
          ],
          [
           "G4",
           2
          ]
         ],
         "bpm": 80,
         "say": "three neighbors, each a little higher"
        },
        {
         "t": "F, then G",
         "seq": [
          [
           "F4",
           1
          ],
          [
           "G4",
           2
          ]
         ],
         "bpm": 80,
         "say": "the same path without the middle one"
        }
       ]
      }
     ]
    },
    {
     "h": "Sharp goes up, flat goes down",
     "body": [
      "Two little signs give the black keys their names:",
      {
       "list": [
        "**♯ [[music-sharp|sharp]]:** go to the very next key on the **right**.",
        "**♭ [[music-flat|flat]]:** go to the very next key on the **left**."
       ]
      },
      "The very next key means *any* color, black or white. From F, the next key on the right is black, so that’s F♯. From B, the next key on the left is black, so that’s B♭.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **F♯** (F sharp).",
          "ok": [
           "F#4"
          ],
          "name": false,
          "hint": "Look at the F key. F♯ is the black key just to its right.",
          "yes": "F♯."
         },
         {
          "ask": "Press **B♭** (B flat).",
          "ok": [
           "Bb4"
          ],
          "name": false,
          "hint": "Look at the B key. B♭ is the black key just to its left.",
          "yes": "B♭. In German, this key is called B."
         },
         {
          "ask": "Press **C♯**.",
          "ok": [
           "C#4"
          ],
          "name": false,
          "hint": "C♯ is the black key just to the right of C.",
          "yes": "C♯."
         },
         {
          "ask": "Press **E♭**.",
          "ok": [
           "Eb4"
          ],
          "name": false,
          "hint": "E♭ is the black key just to the left of E.",
          "yes": "E♭."
         }
        ],
        "done": "Letter first, and then right or left."
       }
      }
     ]
    },
    {
     "h": "One key, two names",
     "body": [
      "Go right from F, and you’re on F♯. Go left from G, and you’re on G♭. It’s the same key. Each of the five black keys has two names like this.",
      {
       "fig": "<svg viewBox=\"0 0 340 140\"><rect class=\"kw\" x=\"2.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"98.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"146.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"194.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"31.8\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"88.4\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"174.3\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"228.1\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"281.8\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"26.0\" y=\"127\" text-anchor=\"middle\">C</text><text class=\"kt\" x=\"74.0\" y=\"127\" text-anchor=\"middle\">D</text><text class=\"kt\" x=\"122.0\" y=\"127\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"170.0\" y=\"127\" text-anchor=\"middle\">F</text><text class=\"kt\" x=\"218.0\" y=\"127\" text-anchor=\"middle\">G</text><text class=\"kt\" x=\"266.0\" y=\"127\" text-anchor=\"middle\">A</text><text class=\"kt\" x=\"314.0\" y=\"127\" text-anchor=\"middle\">B</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M31.8 22v-5H59.6v5\"/><text class=\"d-inkf\" x=\"45.7\" y=\"12\" text-anchor=\"middle\">C♯/D♭</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M88.4 22v-5H116.2v5\"/><text class=\"d-inkf\" x=\"102.3\" y=\"12\" text-anchor=\"middle\">D♯/E♭</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M174.3 22v-5H202.2v5\"/><text class=\"d-inkf\" x=\"188.2\" y=\"12\" text-anchor=\"middle\">F♯/G♭</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M228.1 22v-5H255.9v5\"/><text class=\"d-inkf\" x=\"242.0\" y=\"12\" text-anchor=\"middle\">G♯/A♭</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M281.8 22v-5H309.7v5\"/><text class=\"d-inkf\" x=\"295.8\" y=\"12\" text-anchor=\"middle\">A♯/B♭</text></svg>",
       "alt": "Seven white keys from C to B and the five black keys between them. Each black key has two names: C sharp or D flat, D sharp or E flat, F sharp or G flat, G sharp or A flat, A sharp or B flat.",
       "cap": "Sharp of the left neighbor, flat of the right neighbor."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **G♭**.",
          "ok": [
           "Gb4"
          ],
          "name": false,
          "hint": "Go to G, and then one key to the left.",
          "yes": "G♭."
         },
         {
          "ask": "Press **F♯**.",
          "ok": [
           "F#4"
          ],
          "name": false,
          "hint": "Go to F, and then one key to the right.",
          "yes": "The same key again!"
         },
         {
          "ask": "Press **G♯**.",
          "ok": [
           "G#4"
          ],
          "name": false,
          "hint": "Go to G, and then one key to the right.",
          "yes": "G♯, which is also A♭."
         }
        ],
        "done": "The name tells you where you’re coming from."
       }
      },
      "Why keep two names? Because of the notes around it. In “F, F♯, G”, the line climbs, and the sharp shows that. In “G, G♭, F”, it falls, so a flat fits better. On a piano, the sound is the same. Singers and violinists can shade the two a little differently."
     ]
    },
    {
     "h": "How they look on the staff",
     "body": [
      "We say “F sharp”, letter first. On the page, the sign comes **first**, just to the left of the note. Your eye gets the warning in time. The sign is on the same line or in the same space as its note.",
      "So read it in two moves. First find the plain note by its line or space. Then let the sign push you one key to the side.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nF ^F G2 | B _B A2 |]",
       "alt": "Two bars. Bar 1: F, then a note in the same space with a sharp sign before it, then G for two beats. Bar 2: B on the middle line, then a note on the same line with a flat sign before it, then A for two beats.",
       "bpm": 80,
       "cap": "F, F♯, G. Then B, B♭, A."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "F4"
          ],
          "hint": "It’s in the first space from the bottom, one step below G.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "F#4"
          ],
          "hint": "There’s a sharp before it: the key just right of F.",
          "yes": "**F♯**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "G4"
          ],
          "hint": "It’s on the second line, where the clef curls. That’s G.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "B4"
          ],
          "hint": "It’s on the middle line, two steps above G.",
          "yes": "**B**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "Bb4"
          ],
          "hint": "There’s a flat before it: the key just left of B.",
          "yes": "**B♭**."
         },
         {
          "ask": "Press **note 6**.",
          "ok": [
           "A4"
          ],
          "hint": "It’s in the second space, one step above G.",
          "yes": "**A**."
         }
        ],
        "done": "You’ve read your first black keys."
       }
      }
     ]
    },
    {
     "h": "How long it lasts",
     "body": [
      "Here’s a rule that saves a lot of ink:",
      {
       "key": "A sharp or flat works **until the end of the bar**, for every later note on the same line or space. At the bar line, it’s over."
      },
      {
       "score": "M:4/4\nL:1/4\nK:C\n^F G F G | F G F2 |]",
       "alt": "Two bars that begin in the first space. In bar 1, there’s a sharp sign before the first F. The second F in the bar has no sign. In bar 2, there are no signs.",
       "bpm": 92,
       "cap": "In bar 1, **both** Fs are F♯, though only one has a sign. In bar 2, F is plain F again."
      },
      "And what if the writer wants plain F back **inside** the bar? Then there’s a third sign, ♮, the **[[music-natural|natural]]**. It cancels the sharp or flat. An F natural is the plain white key.",
      {
       "score": "M:4/4\nL:1/4\nK:C\n^F G =F G | E4 |]",
       "alt": "Two bars. In bar 1, there’s a sharp before the first F, and a natural sign before the second F. Bar 2 has one long E.",
       "bpm": 92,
       "cap": "F♯, G, F♮, G. And then E."
      },
      {
       "hear": [
        {
         "t": "With the sharp only",
         "seq": [
          [
           "F#4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "F#4",
           1
          ],
          [
           "G4",
           1
          ]
         ],
         "bpm": 92,
         "say": "F♯, G, F♯, G"
        },
        {
         "t": "With the natural",
         "seq": [
          [
           "F#4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "G4",
           1
          ]
         ],
         "bpm": 92,
         "say": "F♯, G, F, G"
        }
       ],
       "cap": "Listen to the third note. That’s the work of the ♮."
      },
      "Musicians call all three signs together **accidentals**, although nobody put them there by accident. Sometimes sharps or flats stand right after the clef. Those last for the whole line, and they’re a topic of their own."
     ]
    },
    {
     "h": "Where there’s no black key",
     "body": [
      "Look at the piano again. Between **E and F**, and between **B and C**, there’s no black key. They’re already neighbors.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **E**, and then we’ll go to the very next key on the right.",
          "ok": [
           "E4"
          ],
          "hint": "E is just right of the two black keys.",
          "yes": "E."
         },
         {
          "ask": "The very next key on the right, please.",
          "ok": [
           "F4"
          ],
          "name": false,
          "hint": "There’s no black key here. It’s the white key right next to this one.",
          "yes": "It’s F. So E♯ is the same key as F!"
         }
        ],
        "done": "A sharp isn’t always a black key. It’s always the very next key."
       }
      },
      "This also explains the shape of the keyboard. The groups of two and three black keys exist because two places have none.",
      "Try the other place, too. From B, the very next key on the right is C. So B♯ is the same key as C.",
      "You won’t meet E♯ or C♭ often. But if you do, you don’t have to guess. The rule is the same."
     ]
    },
    {
     "h": "A small tune with both colors",
     "body": [
      "A tune written for this lesson, with one sharp and one flat. Before you play, find both signs. Then find the F in bar 3. Which key is it?",
      {
       "score": "M:4/4\nL:1/4\nK:C\nE F ^F G | A G _B A | G F E D | C4 |]",
       "alt": "Four bars. Bar 1: E, F, then an F with a sharp sign, then G. Bar 2: A, G, then a B with a flat sign, then A. Bar 3: G, F, E, D, with no signs. Bar 4: a long middle C.",
       "bpm": 92
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "tune": [
         [
          "E4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "F#4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "Bb4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "F4",
          1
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
          4
         ]
        ],
        "bpm": 92,
        "say": "Read it first, or follow the lights.",
        "tuneDone": "**Black and white keys in one tune.** The F♯ slides into G like a small smile."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "In bar 1, F and F♯ come one after the other.",
        "In bar 2, B♭ is the highest note of the tune.",
        "In bar 3, F is plain again. The sharp ended at the bar line."
       ]
      }
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Sharps and flats are in chord names (F♯, B♭), on tuner apps and in the names of pieces. In German, F♯ is *Fis* and G♭ is *Ges*. In France, they’re *fa dièse* and *sol bémol*.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Thinking black keys are only sharps",
         "Every black key has a sharp name and a flat name"
        ],
        [
         "Forgetting the second F♯ in a bar",
         "The sign lasts until the bar line"
        ],
        [
         "Carrying the sharp into the next bar",
         "The bar line cancels it"
        ],
        [
         "Writing # for ♯",
         "A hashtag leans to the right. In ♯, the two long lines stand straight and the short ones climb"
        ]
       ]
      },
      {
       "terms": [
        "music-sharp",
        "music-flat",
        "music-natural"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u3-l6-x1",
     "after": 2,
     "type": "keys",
     "q": "Find these black keys by name.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "Press **A♭**.",
        "ok": [
         "Ab4"
        ],
        "name": false,
        "hint": "Go to A, and then one key to the left.",
        "yes": "A♭, or G♯."
       },
       {
        "ask": "Press **D♯**.",
        "ok": [
         "D#4"
        ],
        "name": false,
        "hint": "Go to D, and then one key to the right.",
        "yes": "D♯, or E♭."
       },
       {
        "ask": "Press **D♭**.",
        "ok": [
         "Db4"
        ],
        "name": false,
        "hint": "Go to D, and then one key to the left.",
        "yes": "D♭, or C♯."
       },
       {
        "ask": "Press **A♯**.",
        "ok": [
         "A#4"
        ],
        "name": false,
        "hint": "Go to A, and then one key to the right.",
        "yes": "A♯, or B♭."
       }
      ],
      "done": "Right for sharp, left for flat."
     },
     "why": "Find the letter first. A ♯ sends you one key to the right, and a ♭ sends you one key to the left."
    },
    {
     "id": "m1u3-l6-x2",
     "after": 2,
     "type": "match",
     "q": "Match the two names of each black key.",
     "pairs": [
      [
       "C♯",
       "D♭",
       "There’s one black key between C and D, and it has both names."
      ],
      [
       "D♯",
       "E♭",
       "There’s one black key between D and E, and you can name it after either of them."
      ],
      [
       "F♯",
       "G♭",
       "The black key between F and G is right of F and left of G."
      ],
      [
       "G♯",
       "A♭",
       "The black key between G and A is one key above G and one key below A."
      ],
      [
       "A♯",
       "B♭",
       "The black key between A and B is right of A and left of B."
      ]
     ]
    },
    {
     "id": "m1u3-l6-x3",
     "after": 4,
     "type": "keys",
     "q": "Read these notes. Remember how long a sharp lasts!",
     "score": "M:4/4\nL:1/4\nK:C\n^F G F A | F2 G2 |]",
     "scoreAlt": "Two bars. Bar 1 has four notes: first space with a sharp sign, second line, first space, second space. Bar 2 has two notes with no signs: first space, second line.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "F#4"
        ],
        "hint": "The sharp works for every note in this space, until the bar line.",
        "yes": "**F♯**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "G4"
        ],
        "hint": "It’s on the second line, where the clef curls. That’s G.",
        "yes": "**G**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "F#4"
        ],
        "hint": "The sharp works for every note in this space, until the bar line.",
        "yes": "**F♯**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "A4"
        ],
        "hint": "It’s in the second space, one step above G.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "F4"
        ],
        "hint": "A new bar began, so the sharp is over. This is plain F.",
        "yes": "**F**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "G4"
        ],
        "hint": "It’s on the second line, where the clef curls. That’s G.",
        "yes": "**G**."
       }
      ],
      "done": "Two sharps in bar 1, and none in bar 2."
     },
     "why": "The sign before note 1 also counts for note 3. It ends at the bar line, so note 5 is plain F."
    },
    {
     "id": "m1u3-l6-x4",
     "after": 4,
     "type": "mcq",
     "q": "Which sound matches the notes?",
     "score": "M:4/4\nL:1/4\nK:C\nG ^F G A |]",
     "scoreAlt": "Four notes: on the second line, in the first space with a sharp sign, on the second line, in the second space.",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
        [
         "G4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "A4",
         1
        ]
       ],
       "bpm": 84
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "G4",
         1
        ],
        [
         "A4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "F#4",
         1
        ]
       ],
       "bpm": 84
      },
      {
       "t": "Sound C",
       "seq": [
        [
         "G4",
         1
        ],
        [
         "F#4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "A4",
         1
        ]
       ],
       "bpm": 84
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "In sound A, the second note is plain F, so the dip is bigger. With the sharp, it stays closer to G."
      },
      {
       "t": "Sound B",
       "why": "Sound B goes up first. On the page, the second note is lower than the first."
      },
      {
       "t": "Sound C",
       "ok": true,
       "why": "Sound C dips a tiny bit to F♯, goes back to G, and then goes up a step to A."
      }
     ]
    },
    {
     "id": "m1u3-l6-x5",
     "after": 4,
     "type": "number",
     "q": "How many notes in this bar are played on **F♯**?",
     "score": "M:4/4\nL:1/4\nK:C\nF ^F F =F |]",
     "scoreAlt": "One bar with four notes, all in the first space. The second one has a sharp sign, and the fourth one has a natural sign.",
     "answer": 2,
     "tol": 0,
     "unit": "notes",
     "why": "Notes 2 and 3 are F♯. The sharp comes before note 2 and still counts for note 3. The natural cancels it for note 4.",
     "wrongs": [
      {
       "v": 1,
       "why": "A sharp doesn’t stop after one note. Look at note 3 again."
      },
      {
       "v": 3,
       "why": "Note 4 has a natural sign, and that cancels the sharp."
      },
      {
       "v": 4,
       "why": "Note 1 comes before the sharp, so it’s plain F."
      }
     ],
     "hint2": "Go from left to right, and ask at each note: which sign was the last one?"
    },
    {
     "id": "m1u3-l6-x6",
     "after": 5,
     "type": "mcq",
     "q": "Which marked key is **E♯**?",
     "fig": "<svg viewBox=\"0 0 340 118\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"50.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"98.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"146.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"194.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"31.8\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"88.4\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"174.3\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"228.1\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"281.8\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"74.0\" y=\"105\" text-anchor=\"middle\">1</text><text class=\"kt\" x=\"122.0\" y=\"105\" text-anchor=\"middle\">2</text><text class=\"kt\" x=\"170.0\" y=\"105\" text-anchor=\"middle\">3</text><text class=\"kt\" x=\"218.0\" y=\"105\" text-anchor=\"middle\">4</text></svg>",
     "alt": "Seven white keys from C to B, with four of them marked. Key 1 is between the two black keys. Key 2 is just right of them. Key 3 is just left of the three black keys, with no black key between it and key 2. Key 4 is one white key further right.",
     "options": [
      {
       "t": "1",
       "why": "Key 1 is D. From E, a sharp takes you to the right."
      },
      {
       "t": "2",
       "why": "Key 2 is E itself. The sharp moves it one key to the right."
      },
      {
       "t": "3",
       "ok": true,
       "why": "There’s no black key between E and F. So the very next key after E is the white key F."
      },
      {
       "t": "4",
       "why": "Key 4 is G, so it’s too far to the right."
      }
     ]
    },
    {
     "id": "m1u3-l6-x7",
     "after": 6,
     "type": "spot",
     "q": "Imagine that you find these rules on a poster. Tap the ones that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "A flat takes you one key to the left.",
       "flag": false,
       "why": "This rule is right. When you go left, the notes get lower."
      },
      " ",
      {
       "t": "A natural sign cancels a sharp or a flat.",
       "flag": false,
       "why": "This rule is right. After a natural sign, you play the plain note again."
      },
      " ",
      {
       "t": "A sharp in bar 1 also counts in bar 2.",
       "flag": true,
       "why": "The sharp stops at the bar line, so it doesn’t count in bar 2."
      },
      " ",
      {
       "t": "On a piano, F♯ and G♭ are two different keys.",
       "flag": true,
       "why": "F♯ and G♭ are two names for the same key."
      },
      " ",
      {
       "t": "The sharp sign is written to the right of the note.",
       "flag": true,
       "why": "The sharp sign is on the left of the note, so that you see it in time."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Try the black keys as a place to play, before you worry about their names.",
    "tasks": [
     {
      "t": "Play only black keys",
      "how": [
       "Open the piano in “Go on, press something” in the first lesson of this unit, or use any keyboard.",
       "For one minute, play only black keys, in any order.",
       "Many people find that everything sounds good together. What do you hear?"
      ],
      "write": "It sounded like…"
     },
     {
      "t": "Change one note",
      "how": [
       "Play G, A, B, C, D.",
       "Now play it again with B♭ instead of B.",
       "How would you describe the change? Use a color, a place or the weather."
      ],
      "write": "With B it was like… With B♭ it was like…"
     }
    ],
    "proof": "A few words about what you heard."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Half Steps, Whole Steps, and Accidentals” (the part “Sharps, Flats, and Naturals”)",
     "note": "You can leave the part on half and whole steps for later."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Half Steps, Whole Steps, and Accidentals",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/half-and-whole-steps/"
    },
    {
     "t": "University of Puget Sound, Music Theory for the 21st-Century Classroom: Accidentals",
     "url": "https://musictheory.pugetsound.edu/mt21c/Accidentals.html"
    },
    {
     "t": "musictheory.net: Steps and Accidentals",
     "url": "https://musictheory.net/lessons/20"
    },
    {
     "t": "Understanding Basic Music Theory (Catherine Schmidt-Jones): Enharmonic Spelling",
     "url": "https://human.libretexts.org/Bookshelves/Music/Music_Theory/Understanding_Basic_Music_Theory_(Schmidt-Jones)/01%3A_Notation_-_Pitch/1.05%3A_Enharmonic_Spelling"
    },
    {
     "t": "Kent State University, Sebastian Birch: Accidentals (they last for the bar, in one octave)",
     "url": "https://www.personal.kent.edu/~sbirch/Common/Encyclopedia/Rudiments/ACCIDENTALS.htm"
    },
    {
     "t": "LilyPond Music Glossary: Pitch names (Fis, Ges, fa dièse, sol bémol)",
     "url": "https://lilypond.org/doc/v2.25/Documentation/music-glossary/pitch-names"
    }
   ]
  },
  {
   "id": "m1u3-l7",
   "title": "Hands-on: your first real melody",
   "minutes": 50,
   "goals": [
    "Look over a piece before you play it",
    "Learn a melody one phrase at a time",
    "Play a tune of twelve bars from the page",
    "Play the same tune in the bass clef"
   ],
   "hook": {
    "q": "You have a new piece of twelve bars in front of you. What do experienced players often do first?",
    "options": [
     "Play it from beginning to end, as fast as they can",
     "Look it over without playing, and find the parts that repeat",
     "Learn the names of all the notes by heart"
    ],
    "answer": 1,
    "reveal": "**They look first.** Music repeats itself a lot. In today’s melody, you’ll learn three short phrases, and you’ll have all twelve bars. Your eyes do a good part of the work."
   },
   "learn": [
    {
     "h": "Listen: do you know it?",
     "body": [
      {
       "lead": "Close your eyes if you like, and listen to the whole melody."
      },
      {
       "hear": [
        {
         "t": "The whole melody",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "C4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "A4",
           1
          ],
          [
           "A4",
           1
          ],
          [
           "G4",
           2
          ],
          [
           "F4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "E4",
           1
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
           "D4",
           1
          ],
          [
           "C4",
           2
          ],
          [
           "G4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "E4",
           1
          ],
          [
           "E4",
           1
          ],
          [
           "D4",
           2
          ],
          [
           "G4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "E4",
           1
          ],
          [
           "E4",
           1
          ],
          [
           "D4",
           2
          ],
          [
           "C4",
           1
          ],
          [
           "C4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "A4",
           1
          ],
          [
           "A4",
           1
          ],
          [
           "G4",
           2
          ],
          [
           "F4",
           1
          ],
          [
           "F4",
           1
          ],
          [
           "E4",
           1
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
           "D4",
           1
          ],
          [
           "C4",
           2
          ]
         ],
         "bpm": 104,
         "say": "C C G G A A G, F F E E D D C, and so on: three parts, and the last part is the same as the first"
        }
       ]
      },
      "Many people know this tune from childhood, with different words in different languages. In English, it’s often “Twinkle, Twinkle, Little Star” or an alphabet song. If it’s new to you, that’s fine, too. You’ll read it from the page.",
      "It’s an old tune with a French title, **“Ah ! vous dirai-je, maman”** (“Ah! Shall I tell you, Mama”). It has been known since the 1760s. Nobody knows who made it, or even for sure where. Mozart wrote twelve piano variations on it in 1781 or 1782. The English “star” poem, by Jane Taylor, came later, in 1806."
     ]
    },
    {
     "h": "Look before you play",
     "body": [
      "Here’s the page. Don’t play yet. Take one minute, and let your eyes walk through it.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nC C G G | A A G2 | F F E E | D D C2 | G G F F | E E D2 | G G F F | E E D2 |]",
       "alt": "The first eight bars of the melody. Bars 1 to 4: C C G G, A A G, F F E E, D D C. Bars 5 and 6: G G F F, E E D. Bars 7 and 8 are the same as bars 5 and 6. The last note of every second bar lasts two beats.",
       "bpm": 104,
       "cap": "Bars 1 to 8. After them, you play **bars 1 to 4 once more**, and that’s the end."
      },
      {
       "ol": [
        "**Clef:** treble. The curl shows G.",
        "**Beats:** four in each bar.",
        "**First note:** middle C, a landmark.",
        "**Lowest and highest note:** middle C, and A just above the G line.",
        "**Sharps or flats:** none. Only white keys.",
        "**Repeats:** almost every note comes twice. And bars 7 and 8 are the same as bars 5 and 6."
       ]
      },
      {
       "tip": "Your hand can stay in one place. Put your right thumb on middle C, and one finger on each white key up to G. For A, the little finger reaches one key further. Or use one finger for everything. That’s fine, too."
      }
     ]
    },
    {
     "h": "Phrase 1: the jump",
     "body": [
      "A **phrase** in music is a bit like a phrase in speech: a few notes that belong together, and then a small breath. Here’s the first one.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nC C G G | A A G2 |]",
       "alt": "Two bars: C, C, G, G, one beat each. A, A, one beat each, and G for two beats.",
       "bpm": 88
      },
      "Say the rhythm aloud before you play: “one, two, three, four, one, two, three-four”.",
      "It begins with a big jump, but both ends are landmarks: middle C and G. Then there’s one step up to A, and back.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "C4"
          ],
          "hint": "It has its own short line below the staff. That’s middle C.",
          "yes": "**C**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "C4"
          ],
          "hint": "The same note again.",
          "yes": "**C**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "G4"
          ],
          "hint": "A big jump up to the line in the curl: G.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "G4"
          ],
          "hint": "The same note again.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "A4"
          ],
          "hint": "It’s in the second space, one step above G.",
          "yes": "**A**."
         },
         {
          "ask": "Press **note 6**.",
          "ok": [
           "A4"
          ],
          "hint": "The same note again.",
          "yes": "**A**."
         },
         {
          "ask": "Press **note 7**.",
          "ok": [
           "G4"
          ],
          "hint": "One step back down, to G.",
          "yes": "**G**."
         }
        ],
        "done": "**Phrase 1 is yours.** The last G lasts two beats. Let it ring."
       }
      }
     ]
    },
    {
     "h": "Phrase 2: the stairs home",
     "body": [
      "The second phrase answers the first. It walks down from F to middle C, one step at a time, and says each note twice.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nF F E E | D D C2 |]",
       "alt": "Two bars: F, F, E, E, one beat each. D, D, one beat each, and C for two beats.",
       "bpm": 88
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "F4"
          ],
          "hint": "It’s in the first space from the bottom, one step below G.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "F4"
          ],
          "hint": "The same note again.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "E4"
          ],
          "hint": "It’s on the bottom line, two steps below G.",
          "yes": "**E**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "E4"
          ],
          "hint": "The same note again.",
          "yes": "**E**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "D4"
          ],
          "hint": "It hangs just under the bottom line, one step above middle C.",
          "yes": "**D**."
         },
         {
          "ask": "Press **note 6**.",
          "ok": [
           "D4"
          ],
          "hint": "The same note again.",
          "yes": "**D**."
         },
         {
          "ask": "Press **note 7**.",
          "ok": [
           "C4"
          ],
          "hint": "It has its own short line below the staff. That’s middle C.",
          "yes": "**C**."
         }
        ],
        "done": "Home again."
       }
      },
      "Now put the two together. Go slowly, and don’t stop between them.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "tune": [
         [
          "C4",
          1
         ],
         [
          "C4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "G4",
          2
         ],
         [
          "F4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "E4",
          1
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
          "D4",
          1
         ],
         [
          "C4",
          2
         ]
        ],
        "bpm": 92,
        "say": "Phrases 1 and 2: out, and back home. Try it from the page above first.",
        "tuneDone": "**Four bars.** And that’s also the end of the piece, so you’ve already learned eight of the twelve bars."
       }
      },
      "If the change between them feels bumpy, play only the last note of phrase 1 and the first note of phrase 2. G, F. G, F. It’s one small step down.",
      "Many people hear phrase 1 as a question and phrase 2 as an answer. Do you?"
     ]
    },
    {
     "h": "Phrase 3: the middle",
     "body": [
      "Now comes the only other music on the page. The notes walk down again, and each one comes twice, as in phrase 2.",
      "The middle part begins higher and stops on D. It doesn’t go home, so it sounds unfinished. That’s why the first part has to come back.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nG G F F | E E D2 |]",
       "alt": "Two bars: G, G, F, F, one beat each. E, E, one beat each, and D for two beats.",
       "bpm": 88
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **note 1**.",
          "ok": [
           "G4"
          ],
          "hint": "It’s on the second line, where the clef curls. That’s G.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 2**.",
          "ok": [
           "G4"
          ],
          "hint": "The same note again.",
          "yes": "**G**."
         },
         {
          "ask": "Press **note 3**.",
          "ok": [
           "F4"
          ],
          "hint": "It’s in the first space from the bottom, one step below G.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 4**.",
          "ok": [
           "F4"
          ],
          "hint": "The same note again.",
          "yes": "**F**."
         },
         {
          "ask": "Press **note 5**.",
          "ok": [
           "E4"
          ],
          "hint": "It’s on the bottom line, two steps below G.",
          "yes": "**E**."
         },
         {
          "ask": "Press **note 6**.",
          "ok": [
           "E4"
          ],
          "hint": "The same note again.",
          "yes": "**E**."
         },
         {
          "ask": "Press **note 7**.",
          "ok": [
           "D4"
          ],
          "hint": "One step down. Don’t go to C this time: stop just under the staff.",
          "yes": "**D**."
         }
        ],
        "done": "Play it twice in a row, and you have bars 5 to 8."
       }
      },
      {
       "tip": "Stuck in one place? Play only the two notes around it, back and forth, five times. Then play the whole phrase again. Professional players do this, too."
      }
     ]
    },
    {
     "h": "All twelve bars",
     "body": [
      "Go back to the page in “Look before you play”. Play bars 1 to 8, and then bars 1 to 4 again.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "tune": [
         [
          "C4",
          1
         ],
         [
          "C4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "G4",
          2
         ],
         [
          "F4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "E4",
          1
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
          "D4",
          1
         ],
         [
          "C4",
          2
         ],
         [
          "G4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "D4",
          2
         ],
         [
          "G4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "E4",
          1
         ],
         [
          "D4",
          2
         ],
         [
          "C4",
          1
         ],
         [
          "C4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "G4",
          2
         ],
         [
          "F4",
          1
         ],
         [
          "F4",
          1
         ],
         [
          "E4",
          1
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
          "D4",
          1
         ],
         [
          "C4",
          2
         ]
        ],
        "bpm": 92,
        "say": "**Follow the lights** checks your keys. The rhythm is up to you: count 1, 2, 3, 4.",
        "tuneDone": "**You’ve played a real melody, 42 notes long.** Take a bow!"
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "The last note of every phrase was longer: two beats.",
        "You kept the beat, even if it was slow. A steady slow beat sounds better than a fast one with stops.",
        "You went on after a wrong note.",
        "The end felt like coming home."
       ]
      },
      "Not there yet? Keep only phrases 1 and 2 for today, and play them again tomorrow. Short practice on several days works better than one long evening."
     ]
    },
    {
     "h": "The same tune, down low",
     "body": [
      "One more surprise. You can read this tune in the **bass clef**, too. It starts on low C, in the second space.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=bass\nC, C, G, G, | A, A, G,2 | F, F, E, E, | D, D, C,2 |]",
       "alt": "The first four bars of the melody in the bass clef: C C G G, A A G, F F E E, D D C, one octave lower than before. It starts in the second space from the bottom.",
       "bpm": 88
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "C3",
        "tune": [
         [
          "C3",
          1
         ],
         [
          "C3",
          1
         ],
         [
          "G3",
          1
         ],
         [
          "G3",
          1
         ],
         [
          "A3",
          1
         ],
         [
          "A3",
          1
         ],
         [
          "G3",
          2
         ],
         [
          "F3",
          1
         ],
         [
          "F3",
          1
         ],
         [
          "E3",
          1
         ],
         [
          "E3",
          1
         ],
         [
          "D3",
          1
         ],
         [
          "D3",
          1
         ],
         [
          "C3",
          2
         ]
        ],
        "bpm": 88,
        "say": "The same shape, an octave lower. Use your left hand if you like.",
        "tuneDone": "**One tune, two clefs.** The names, the moves and the rhythm stayed the same. Only the height changed."
       }
      }
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Look, find the repeats, learn one phrase, join them: this works for any piece, on any instrument, and for songs in a choir.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Starting from bar 1 after every mistake",
         "Go back only to the start of the phrase"
        ],
        [
         "Playing G where the A belongs in bar 2",
         "Look: the note is above the G line"
        ],
        [
         "Going home to C at the end of bar 6",
         "The middle part stops on D"
        ],
        [
         "Playing the parts that you know faster",
         "Choose a speed for the hardest bar, and keep it everywhere"
        ]
       ]
      },
      {
       "terms": [
        "music-treble-clef",
        "music-bass-clef",
        "music-staff",
        "music-octave",
        "music-phrase"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u3-l7-x1",
     "after": 1,
     "type": "tap",
     "q": "First only the rhythm, without the notes. Tap the first four bars. The hollow notes last two beats.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B | B B B2 | B B B B | B B B2 |]",
     "scoreAlt": "A rhythm of four bars. Bars 1 and 3: four quarter notes. Bars 2 and 4: two quarter notes and a half note.",
     "bpm": 80,
     "why": "You tap four quarter notes, and then two quarter notes and a half note. Every phrase of this melody has the same rhythm."
    },
    {
     "id": "m1u3-l7-x2",
     "after": 3,
     "type": "keys",
     "q": "Play bars 2 and 3 on their own. That’s where one phrase ends and the next one begins.",
     "score": "M:4/4\nL:1/4\nK:C\nA A G2 | F F E2 |]",
     "scoreAlt": "Two bars. The second space twice, and then the second line, held for two beats. The first space twice, and then the bottom line, held for two beats.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "A4"
        ],
        "hint": "It’s in the second space, one step above G.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "A4"
        ],
        "hint": "It’s in the second space, one step above G.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "G4"
        ],
        "hint": "It’s on the second line, where the clef curls. That’s G.",
        "yes": "**G**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "F4"
        ],
        "hint": "It’s in the first space from the bottom, one step below G.",
        "yes": "**F**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "F4"
        ],
        "hint": "It’s in the first space from the bottom, one step below G.",
        "yes": "**F**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "E4"
        ],
        "hint": "It’s on the bottom line, two steps below G.",
        "yes": "**E**."
       }
      ],
      "done": "No gap between the phrases now."
     },
     "why": "The line goes down one step at a time, right through the bar line: A, G, F, E. (We’ve made the E one long note here.)"
    },
    {
     "id": "m1u3-l7-x3",
     "after": 4,
     "type": "mcq",
     "q": "Someone plays bars 5 and 6. Which sound matches the page?",
     "score": "M:4/4\nL:1/4\nK:C\nG G F F | E E D2 |]",
     "scoreAlt": "Two bars. The second line twice, the first space twice. Then the bottom line twice, and a longer note that hangs just under the staff.",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
        [
         "G4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "E4",
         1
        ],
        [
         "E4",
         1
        ],
        [
         "C4",
         2
        ]
       ],
       "bpm": 104
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "G4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "E4",
         1
        ],
        [
         "E4",
         1
        ],
        [
         "D4",
         2
        ]
       ],
       "bpm": 104
      },
      {
       "t": "Sound C",
       "seq": [
        [
         "G4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "A4",
         1
        ],
        [
         "A4",
         1
        ],
        [
         "E4",
         1
        ],
        [
         "E4",
         1
        ],
        [
         "D4",
         2
        ]
       ],
       "bpm": 104
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "The last note of sound A goes back to C. On the page, the melody stops one step earlier, on D."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "Sound B goes down one step at a time and stops on D, just as on the page."
      },
      {
       "t": "Sound C",
       "why": "The third and fourth notes of sound C go up to A. On the page, they go down to F."
      }
     ]
    },
    {
     "id": "m1u3-l7-x4",
     "after": 5,
     "type": "sort",
     "q": "What kind of move is it? These are all from the melody.",
     "buckets": [
      "The same note",
      "A step",
      "A bigger jump"
     ],
     "items": [
      {
       "t": "Bar 1: the first C to the second C",
       "b": 0,
       "why": "It’s the same key twice. In this melody, nearly every note comes twice."
      },
      {
       "t": "Bar 1: C to G",
       "b": 2,
       "why": "You jump from one landmark to another, and G is four steps above C."
      },
      {
       "t": "From bar 1 to bar 2: G to A",
       "b": 1,
       "why": "A is in the space just above the G line, so it’s a step."
      },
      {
       "t": "From bar 2 to bar 3: G to F",
       "b": 1,
       "why": "F is in the space just below the G line, so it’s a step."
      },
      {
       "t": "From bar 4 to bar 5: C to G",
       "b": 2,
       "why": "The middle part begins with the same big jump as the start of the melody."
      },
      {
       "t": "Bar 6: the first E to the second E",
       "b": 0,
       "why": "You press the same key again."
      }
     ]
    },
    {
     "id": "m1u3-l7-x5",
     "after": 5,
     "type": "order",
     "q": "Put the steps for learning a new piece in order.",
     "items": [
      {
       "t": "Look over the whole page, and find what repeats",
       "why": "When you see what repeats, you know how little is really new."
      },
      {
       "t": "Learn the first phrase slowly",
       "why": "It’s enough to learn a few notes at a time."
      },
      {
       "t": "Learn the other phrases in the same way",
       "why": "Each phrase needs a little practice of its own."
      },
      {
       "t": "Join the phrases without a stop between them",
       "why": "Going from one phrase to the next needs practice too."
      },
      {
       "t": "Play the whole piece with a steady beat",
       "why": "At the end, you put it all together with a steady beat."
      }
     ]
    },
    {
     "id": "m1u3-l7-x6",
     "after": 6,
     "type": "keys",
     "q": "Phrase 1 in the **bass clef**. Read it from the page.",
     "score": "M:4/4\nL:1/4\nK:C clef=bass\nC, C, G, G, | A, A, G,2 |]",
     "scoreAlt": "Seven notes in the bass clef. The second space from the bottom twice, the top space twice, the top line twice, and the top space once more, held for two beats.",
     "piano": {
      "from": "C3",
      "to": "C5",
      "start": "C3",
      "steps": [
       {
        "ask": "Press **note 1**.",
        "ok": [
         "C3"
        ],
        "hint": "It’s in the second space from the bottom. That’s low C.",
        "yes": "**C**."
       },
       {
        "ask": "Press **note 2**.",
        "ok": [
         "C3"
        ],
        "hint": "It’s in the second space from the bottom. That’s low C.",
        "yes": "**C**."
       },
       {
        "ask": "Press **note 3**.",
        "ok": [
         "G3"
        ],
        "hint": "It’s in the top space, one step above F.",
        "yes": "**G**."
       },
       {
        "ask": "Press **note 4**.",
        "ok": [
         "G3"
        ],
        "hint": "It’s in the top space, one step above F.",
        "yes": "**G**."
       },
       {
        "ask": "Press **note 5**.",
        "ok": [
         "A3"
        ],
        "hint": "It’s on the top line, two steps above F.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 6**.",
        "ok": [
         "A3"
        ],
        "hint": "It’s on the top line, two steps above F.",
        "yes": "**A**."
       },
       {
        "ask": "Press **note 7**.",
        "ok": [
         "G3"
        ],
        "hint": "It’s in the top space, one step above F.",
        "yes": "**G**."
       }
      ],
      "done": "You read one phrase in two clefs today."
     },
     "why": "Low C is in the second space. G is one step above F, and F is on the line between the dots."
    },
    {
     "id": "m1u3-l7-x7",
     "after": 5,
     "type": "spot",
     "q": "Imagine that a friend describes the melody. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "It begins and ends on C.",
       "flag": false,
       "why": "Your friend is right. The melody starts on C and comes back to it at the end."
      },
      " ",
      {
       "t": "The highest note is G.",
       "flag": true,
       "why": "The highest note is A, in bar 2."
      },
      " ",
      {
       "t": "Bars 7 and 8 are the same as bars 5 and 6.",
       "flag": false,
       "why": "Your friend is right. The middle phrase comes twice."
      },
      " ",
      {
       "t": "You need one black key.",
       "flag": true,
       "why": "There are no sharps or flats in this melody, so you play only white keys."
      },
      " ",
      {
       "t": "The last four bars are new.",
       "flag": true,
       "why": "The last four bars are the same as bars 1 to 4."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Now make the melody your own.",
    "tasks": [
     {
      "t": "Play it for someone, or for later",
      "how": [
       "Practice for five minutes on three different days.",
       "Play it for a friend, a child, a pet or a plant. Or record a voice memo on your phone, only for yourself.",
       "Listen once. Name one thing that you like, and one small thing to try next time."
      ],
      "write": "I like how… Next time I’ll…"
     },
     {
      "t": "Make one change",
      "how": [
       "Mozart changed this tune in twelve ways. Try one small change of your own.",
       "For example: play it an octave higher, make it very slow, or play every note four times and quickly.",
       "What happened to the feeling of the tune?"
      ],
      "write": "I changed… Now it sounds…"
     }
    ],
    "proof": "One sentence about your recording, or about the change that you made."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Notation of Notes, Clefs, and Ledger Lines”",
     "note": "Read it again now. You’ll be surprised how much of it you already use."
    }
   ],
   "sources": [
    {
     "t": "International Mozarteum Foundation, Köchel Catalogue: Twelve Variations in C on “Ah vous dirai-je, Maman” for clavier (K. 265)",
     "url": "https://kv.mozarteum.at/en/work/twelve-variations-in-c-on-4057"
    },
    {
     "t": "G. Henle Verlag: preface to Mozart’s Variations K. 265 (in German; the age of the melody)",
     "url": "https://www.henle.de/media/4c/7b/a4/1690886062/0165-1690886062-sync.pdf"
    },
    {
     "t": "IMSLP: Mozart, 12 Variations on “Ah, vous dirai-je maman”, K. 265 (free scores)",
     "url": "https://imslp.org/wiki/Ah!_vous_diraije%2C_Maman_(Mozart%2C_Wolfgang_Amadeus)"
    },
    {
     "t": "The Traditional Ballad Index: Twinkle, Twinkle, Little Star",
     "url": "https://balladindex.org/Ballads/OO2489.html"
    },
    {
     "t": "University of Toronto, Representative Poetry Online: Jane Taylor, “The Star”",
     "url": "https://rpo.library.utoronto.ca/content/star"
    },
    {
     "t": "University of Southern California, Sounding Childhood: Twinkle, Twinkle, Little Star",
     "url": "https://scalar.usc.edu/works/sounding-childhood/twinkle-twinkle-little-star"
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
     "why": "If you see two black keys just to the right of a white key, it’s a C."
    },
    {
     "t": "Just left of three black keys",
     "why": "The key just left of three black keys is F."
    },
    {
     "t": "Just right of two black keys",
     "why": "The key just right of two black keys is E."
    },
    {
     "t": "Between two black keys",
     "why": "D, G and A are between black keys, but C isn’t."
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
     "why": "The sound gets lower when you move to the left."
    },
    {
     "t": "It gets higher",
     "ok": true,
     "why": "High sounds are on the right side of the piano, and low sounds are on the left."
    },
    {
     "t": "It gets louder",
     "why": "A key sounds louder when you press it harder. It doesn’t matter where it is."
    },
    {
     "t": "It gets longer",
     "why": "You decide how long you hold a note. The place of the key doesn’t change that."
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
     "why": "C has two black keys to its right, not three."
    },
    {
     "t": "E",
     "why": "There’s no black key just to the right of E. The next key is white."
    },
    {
     "t": "F",
     "ok": true,
     "why": "F is just to the left of the group of three."
    },
    {
     "t": "B",
     "why": "B is just to the right of a group of three, not to the left of it."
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
     "why": "The 4 in C4 only tells you which C on the piano it is. It isn’t a distance."
    },
    {
     "t": "Three black keys",
     "why": "The black keys help you find your way, but we don’t measure distance with them."
    },
    {
     "t": "One octave",
     "ok": true,
     "why": "The distance from one C to the next C is an octave."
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
     "why": "Keys 1, 8 and 15 are Cs, so there are three."
    },
    {
     "t": "2",
     "why": "A keyboard with two Cs is only one octave long. It needs only 8 white keys."
    },
    {
     "t": "4",
     "why": "For four Cs, you’d need 22 white keys."
    },
    {
     "t": "15",
     "why": "After the first C, only every seventh white key is a C."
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
     "why": "A louder sound isn’t a higher sound."
    },
    {
     "t": "They’re singing an octave apart",
     "ok": true,
     "why": "Notes that are an octave apart have the same name and sound alike."
    },
    {
     "t": "One of them is singing the wrong song",
     "why": "The names of their notes match, so they’re singing the same song."
    },
    {
     "t": "Their notes only look the same on paper",
     "why": "Their notes share names because they really are octaves of each other, and you can hear that too."
    }
   ]
  },
  {
   "id": "m1u3-q07",
   "lesson": "m1u3-l2",
   "level": 1,
   "q": "You’re on **G**. What’s the name of the next white key to the right?",
   "options": [
    {
     "t": "A",
     "ok": true,
     "why": "After G, the letters start again at A."
    },
    {
     "t": "H",
     "why": "English note names stop at G. H is a German name for B."
    },
    {
     "t": "F",
     "why": "F is the next white key to the left of G."
    },
    {
     "t": "B",
     "why": "B is two white keys to the right of G."
    }
   ]
  },
  {
   "id": "m1u3-q08",
   "lesson": "m1u3-l2",
   "level": 1,
   "q": "A friend from Madrid says, “Play **sol**.” Which key is it?",
   "options": [
    {
     "t": "C",
     "why": "C is do, the first of the seven names."
    },
    {
     "t": "G",
     "ok": true,
     "why": "Count from do: do, re, mi, fa, sol are C, D, E, F, G."
    },
    {
     "t": "S",
     "why": "There’s no note called S. The letters go only from A to G."
    },
    {
     "t": "A",
     "why": "A is called la, and it’s one step above sol."
    }
   ]
  },
  {
   "id": "m1u3-q09",
   "lesson": "m1u3-l2",
   "level": 2,
   "q": "What does a German musician usually call the white key that English speakers call **B**?",
   "options": [
    {
     "t": "B",
     "why": "In German, B is the black key just to the left of this one."
    },
    {
     "t": "Si",
     "why": "Si is the name in Italian, French or Spanish."
    },
    {
     "t": "H",
     "ok": true,
     "why": "In German, this white key is called H. B is the black key to its left."
    },
    {
     "t": "A",
     "why": "The note A has the same name in both languages, and it’s a different key."
    }
   ]
  },
  {
   "id": "m1u3-q10",
   "lesson": "m1u3-l2",
   "level": 2,
   "q": "You’re on **B3**. You go up to the next white key. What’s its full name?",
   "options": [
    {
     "t": "C3",
     "why": "C3 is almost an octave lower than B3."
    },
    {
     "t": "A3",
     "why": "A3 is one white key lower, and you’re going up."
    },
    {
     "t": "B4",
     "why": "B4 is a whole octave higher than B3."
    },
    {
     "t": "C4",
     "ok": true,
     "why": "The number changes at C, so C4 comes right after B3."
    }
   ]
  },
  {
   "id": "m1u3-q11",
   "lesson": "m1u3-l2",
   "level": 3,
   "q": "A singer of Indian classical music has a cold. Today she chooses a lower pitch for **Sa**. What happens to Re, Ga and the others?",
   "options": [
    {
     "t": "They all move down with Sa",
     "ok": true,
     "why": "The places of the other notes depend on Sa, so they all move together with it."
    },
    {
     "t": "They stay on the same piano keys",
     "why": "Sargam names don’t belong to fixed keys on a piano."
    },
    {
     "t": "They get new names",
     "why": "The names stay the same. Only the pitch changes."
    },
    {
     "t": "Only Re moves, because it’s next to Sa",
     "why": "Re isn’t the only one. All the notes take their places from Sa."
    }
   ]
  },
  {
   "id": "m1u3-q12",
   "lesson": "m1u3-l2",
   "level": 3,
   "q": "Which three names mean **the same key**?",
   "options": [
    {
     "t": "A, la, ハ (ha)",
     "why": "A is la, but ha is C."
    },
    {
     "t": "G, sol, ト (to)",
     "ok": true,
     "why": "Ha, ni, ho, he, to are C, D, E, F, G, so *to* is G. Sol is G too."
    },
    {
     "t": "B, si, ニ (ni)",
     "why": "B is si, but ni is D."
    },
    {
     "t": "F, mi, ヘ (he)",
     "why": "F is he, but mi is E."
    }
   ]
  },
  {
   "id": "m1u3-q13",
   "lesson": "m1u3-l3",
   "level": 1,
   "q": "What does the inner curl of the treble clef show you?",
   "options": [
    {
     "t": "Where the note G is",
     "ok": true,
     "why": "The clef curls around the second line, and that line is G."
    },
    {
     "t": "How fast to play",
     "why": "Words or numbers above the staff tell you how fast to play."
    },
    {
     "t": "Which hand to use",
     "why": "A clef shows pitch. It doesn’t tell you which hand to use."
    },
    {
     "t": "Where middle C is",
     "why": "Middle C is on a short line below this staff."
    }
   ]
  },
  {
   "id": "m1u3-q14",
   "lesson": "m1u3-l3",
   "level": 1,
   "q": "Two notes are on the same staff. One is higher on the page. What do you know?",
   "options": [
    {
     "t": "It’s louder",
     "why": "There are other signs that tell you how loud a note is."
    },
    {
     "t": "It sounds higher",
     "ok": true,
     "why": "A note that’s higher on the staff has a higher pitch."
    },
    {
     "t": "It’s longer",
     "why": "The shape of a note shows how long it is."
    },
    {
     "t": "It’s played earlier",
     "why": "You read time from left to right, not from top to bottom."
    }
   ]
  },
  {
   "id": "m1u3-q15",
   "lesson": "m1u3-l3",
   "level": 2,
   "q": "In the treble clef, a note is in the space **just above the G line**. Which note is it?",
   "options": [
    {
     "t": "F",
     "why": "F is in the space just below the G line."
    },
    {
     "t": "B",
     "why": "B is on the next line, two steps above G."
    },
    {
     "t": "A",
     "ok": true,
     "why": "One step up from G is A."
    },
    {
     "t": "H",
     "why": "There’s no H in English note names. After G, the letters start again."
    }
   ]
  },
  {
   "id": "m1u3-q16",
   "lesson": "m1u3-l3",
   "level": 2,
   "q": "Which note is this?",
   "score": "M:4/4\nL:1/4\nK:C\nE4 |]",
   "scoreAlt": "A treble clef and one note. The note is on the bottom line of the staff.",
   "options": [
    {
     "t": "G",
     "why": "G is one line higher, where the clef curls."
    },
    {
     "t": "F",
     "why": "F is one step higher, in the first space."
    },
    {
     "t": "C",
     "why": "Middle C is lower, on its own short line."
    },
    {
     "t": "E",
     "ok": true,
     "why": "This note is on the bottom line. Count down from the G line: G, F, E."
    }
   ]
  },
  {
   "id": "m1u3-q17",
   "lesson": "m1u3-l3",
   "level": 3,
   "q": "Why does middle C have a short line of its own in the treble clef?",
   "options": [
    {
     "t": "It’s lower than the five lines can show",
     "ok": true,
     "why": "The staff ends at E, and D is just under it. For C, you need one more line."
    },
    {
     "t": "It’s the most important note, so it’s underlined",
     "why": "The line doesn’t make a note more important. Other notes outside the staff get one too."
    },
    {
     "t": "It’s held longer than other notes",
     "why": "A ledger line doesn’t tell you anything about length."
    },
    {
     "t": "It’s a black key",
     "why": "Middle C is a white key."
    }
   ]
  },
  {
   "id": "m1u3-q18",
   "lesson": "m1u3-l3",
   "level": 3,
   "q": "A tune starts on the G line. It goes up two steps, and then down three steps. Where does it end?",
   "options": [
    {
     "t": "On G, where it began",
     "why": "If you went up two and down two, you’d be back on G. This tune goes down one more step."
    },
    {
     "t": "On F, in the first space",
     "ok": true,
     "why": "From G, you go up to A and B. Then you go down to A, G and F."
    },
    {
     "t": "On E, on the bottom line",
     "why": "E is four steps down from B, and the tune goes down only three."
    },
    {
     "t": "On A, in the second space",
     "why": "A is only one step down from B, and the tune goes down three."
    }
   ]
  },
  {
   "id": "m1u3-q19",
   "lesson": "m1u3-l4",
   "level": 1,
   "q": "On the staff, a note moves from a line to the **next space** up. What kind of move is it?",
   "options": [
    {
     "t": "A step",
     "ok": true,
     "why": "Every line and every space counts as one step, so this is a step."
    },
    {
     "t": "A skip",
     "why": "A skip goes from a line to the next line, or from a space to the next space."
    },
    {
     "t": "The same note",
     "why": "If it were the same note, it would stay on the same line."
    },
    {
     "t": "An octave",
     "why": "An octave is seven steps up, and this move is much smaller."
    }
   ]
  },
  {
   "id": "m1u3-q20",
   "lesson": "m1u3-l4",
   "level": 1,
   "q": "Which letters do the four **spaces** of the treble clef spell, from the bottom up?",
   "options": [
    {
     "t": "CAGE",
     "why": "The lowest space is F. Also, C and G aren’t neighbors in the spaces."
    },
    {
     "t": "FACE",
     "ok": true,
     "why": "The spaces are F, A, C and E, and each move is a skip."
    },
    {
     "t": "EGBD",
     "why": "E, G, B and D are the four lowest lines, not the spaces."
    },
    {
     "t": "DEAF",
     "why": "The letters are right, but not the order. From one space to the next, you skip a letter."
    }
   ]
  },
  {
   "id": "m1u3-q21",
   "lesson": "m1u3-l4",
   "level": 2,
   "q": "You’re on **E4**, and the next note is a **skip up**. Which key do you press?",
   "options": [
    {
     "t": "F4",
     "why": "F4 is only a step up from E4."
    },
    {
     "t": "C4",
     "why": "C4 is a skip down, not up."
    },
    {
     "t": "G4",
     "ok": true,
     "why": "You leave out F and land on G."
    },
    {
     "t": "A4",
     "why": "A4 is further away. You’d leave out two keys."
    }
   ]
  },
  {
   "id": "m1u3-q22",
   "lesson": "m1u3-l4",
   "level": 2,
   "q": "How do these four notes move?",
   "score": "M:4/4\nL:1/4\nK:C\nC E G F |]",
   "scoreAlt": "Four notes in the treble clef: on the short line below the staff, on the bottom line, on the second line, and in the first space.",
   "options": [
    {
     "t": "Three steps up",
     "why": "The notes go from line to line, so they skip. The last move also goes down, not up."
    },
    {
     "t": "Two steps up, and then a skip down",
     "why": "It’s the other way around: the notes skip up first, and the step comes at the end."
    },
    {
     "t": "A skip up, a step up and a skip down",
     "why": "The second move goes from E to G, so it’s a skip too."
    },
    {
     "t": "Two skips up, and then a step down",
     "ok": true,
     "why": "C to E and E to G are skips up, and G to F is a step down."
    }
   ]
  },
  {
   "id": "m1u3-q23",
   "lesson": "m1u3-l4",
   "level": 3,
   "q": "A tune begins on middle C. It goes **up a skip, up a step, up a skip**. Where are you now?",
   "options": [
    {
     "t": "On A",
     "ok": true,
     "why": "You go from C to E, from E to F, and from F to A."
    },
    {
     "t": "On G",
     "why": "To get to G, you’d go up a skip, a step and a step."
    },
    {
     "t": "On B",
     "why": "B is one step too far."
    },
    {
     "t": "On high C",
     "why": "High C is seven steps above middle C, but this tune climbed only five."
    }
   ]
  },
  {
   "id": "m1u3-q24",
   "lesson": "m1u3-l4",
   "level": 3,
   "q": "You’re playing from sheet music and lose your place. What helps you most to go on?",
   "options": [
    {
     "t": "Go back to the clef and name every note from there",
     "why": "It takes too long to name every note, and the music has already moved on."
    },
    {
     "t": "Find the next landmark note, and start again there",
     "ok": true,
     "why": "You only need one note that you’re sure of. From there, you can read the shape again."
    },
    {
     "t": "Guess, and play louder",
     "why": "Playing louder doesn’t help you find the right key."
    },
    {
     "t": "Look at the direction of the stems",
     "why": "Stems point up or down only to keep the page neat. They don’t show where the tune goes."
    }
   ]
  },
  {
   "id": "m1u3-q25",
   "lesson": "m1u3-l5",
   "level": 1,
   "q": "What do the two dots of the bass clef show?",
   "options": [
    {
     "t": "The line of the note F",
     "ok": true,
     "why": "One dot is above the F line, and the other is below it."
    },
    {
     "t": "The line of the note G",
     "why": "The treble clef shows you G, but this is a bass clef."
    },
    {
     "t": "That a part is repeated",
     "why": "Repeat signs have dots too, but those are next to a bar line."
    },
    {
     "t": "Two notes to play together",
     "why": "The dots are part of the clef, so you don’t play them."
    }
   ]
  },
  {
   "id": "m1u3-q26",
   "lesson": "m1u3-l5",
   "level": 1,
   "q": "Why do low notes have their own clef?",
   "options": [
    {
     "t": "Because they have other letter names",
     "why": "Low notes use the same seven letters as high notes."
    },
    {
     "t": "So that they fit on the staff",
     "ok": true,
     "why": "In the treble clef, low notes would need many short extra lines."
    },
    {
     "t": "Because they’re played more slowly",
     "why": "A clef doesn’t tell you how fast to play."
    },
    {
     "t": "Because only the left hand may play them",
     "why": "Either hand can play any key."
    }
   ]
  },
  {
   "id": "m1u3-q27",
   "lesson": "m1u3-l5",
   "level": 2,
   "q": "What’s the name of this note?",
   "score": "M:4/4\nL:1/4\nK:C clef=bass\nC,4 |]",
   "scoreAlt": "A bass clef and one note. The note is in the second space from the bottom.",
   "options": [
    {
     "t": "A",
     "why": "A is in the second space of the treble clef. Look at the clef again."
    },
    {
     "t": "F",
     "why": "F is on the line between the dots."
    },
    {
     "t": "C",
     "ok": true,
     "why": "The note is in the second space. This is low C, three steps below F."
    },
    {
     "t": "E",
     "why": "E is one space higher than this note."
    }
   ]
  },
  {
   "id": "m1u3-q28",
   "lesson": "m1u3-l5",
   "level": 2,
   "q": "A note is on the **second line** from the bottom. What’s its name?",
   "options": [
    {
     "t": "G, in every kind of clef",
     "why": "Only the treble clef has G on the second line."
    },
    {
     "t": "B, in every kind of clef",
     "why": "Only the bass clef has B on the second line."
    },
    {
     "t": "It has no name, because it’s on a line",
     "why": "Every note has a name, whether it’s on a line or in a space."
    },
    {
     "t": "It depends on the clef",
     "ok": true,
     "why": "The second line is G in the treble clef and B in the bass clef."
    }
   ]
  },
  {
   "id": "m1u3-q29",
   "lesson": "m1u3-l5",
   "level": 3,
   "q": "You see middle C written just below the upper staff, and later just above the lower staff. What’s the difference when you play?",
   "options": [
    {
     "t": "None. It’s the same key",
     "ok": true,
     "why": "These are two ways to write C4. Often they tell you which hand should play it."
    },
    {
     "t": "The second one sounds an octave lower",
     "why": "A note an octave lower would be C3, in the second space of the bass clef."
    },
    {
     "t": "The first one sounds an octave higher",
     "why": "A note an octave higher would be high C, in the third space of the treble clef."
    },
    {
     "t": "The second one is a black key",
     "why": "Middle C is a white key both times."
    }
   ]
  },
  {
   "id": "m1u3-q30",
   "lesson": "m1u3-l5",
   "level": 3,
   "q": "You start on the F between the bass clef’s dots and go up **five steps**. Where are you?",
   "options": [
    {
     "t": "On middle C, between the staffs",
     "why": "Middle C is only four steps above F."
    },
    {
     "t": "On D, just under the treble staff",
     "ok": true,
     "why": "Your five steps are G, A, B, C and D. On the way, you’ve crossed middle C."
    },
    {
     "t": "On E, on the bottom line of the treble staff",
     "why": "E is six steps above F, so you went one step too far."
    },
    {
     "t": "On A, on the top line of the bass staff",
     "why": "A is only two steps above F."
    }
   ]
  },
  {
   "id": "m1u3-q31",
   "lesson": "m1u3-l6",
   "level": 1,
   "q": "What does a **flat** (♭) tell you to do?",
   "options": [
    {
     "t": "Play the very next key to the left",
     "ok": true,
     "why": "A flat takes you to the left, where the notes are lower."
    },
    {
     "t": "Play the very next key to the right",
     "why": "A sharp takes you to the right."
    },
    {
     "t": "Play the note more softly than the others",
     "why": "A flat changes the pitch, not how loud you play."
    },
    {
     "t": "Go back to the plain note",
     "why": "The natural sign takes you back to the plain note."
    }
   ]
  },
  {
   "id": "m1u3-q32",
   "lesson": "m1u3-l6",
   "level": 1,
   "q": "What’s another name for the black key **F♯**?",
   "options": [
    {
     "t": "E♭",
     "why": "E♭ is the black key between D and E."
    },
    {
     "t": "G♭",
     "ok": true,
     "why": "This black key is to the right of F and to the left of G, so it has both names."
    },
    {
     "t": "F♭",
     "why": "F♭ would be the next key to the left of F, and that’s the white key E."
    },
    {
     "t": "G♯",
     "why": "G♯ is the black key between G and A."
    }
   ]
  },
  {
   "id": "m1u3-q33",
   "lesson": "m1u3-l6",
   "level": 2,
   "q": "There’s a sharp before the first F in a bar. Later in the **same bar**, there’s another F in the same space, without a sign. What do you play?",
   "options": [
    {
     "t": "Plain F",
     "why": "You’d play plain F only if there were a natural sign."
    },
    {
     "t": "G",
     "why": "A sharp doesn’t move the note to the next letter."
    },
    {
     "t": "F♯ again",
     "ok": true,
     "why": "The sharp counts until the end of the bar."
    },
    {
     "t": "Nothing, because a sign is missing",
     "why": "The second F doesn’t need its own sign, because the first one still counts."
    }
   ]
  },
  {
   "id": "m1u3-q34",
   "lesson": "m1u3-l6",
   "level": 2,
   "q": "Which key is **B♯** on the piano?",
   "options": [
    {
     "t": "The black key to the left of B",
     "why": "The black key to the left of B is B♭."
    },
    {
     "t": "The black key to the right of C",
     "why": "The black key to the right of C is C♯, and that’s one key too far."
    },
    {
     "t": "There’s no such note",
     "why": "B♯ is rare, but it does exist. You find it with the same rule as every other sharp."
    },
    {
     "t": "The white key C",
     "ok": true,
     "why": "There’s no black key between B and C, so the very next key after B is C."
    }
   ]
  },
  {
   "id": "m1u3-q35",
   "lesson": "m1u3-l6",
   "level": 3,
   "q": "What are these four notes?",
   "score": "M:4/4\nL:1/4\nK:C\n^F G F G |]",
   "scoreAlt": "One bar with four notes: first space with a sharp sign, second line, first space, second line.",
   "options": [
    {
     "t": "F♯, G, F♯, G",
     "ok": true,
     "why": "The sharp in front of the first F counts for the whole bar."
    },
    {
     "t": "F♯, G, F, G",
     "why": "For a plain F, there would have to be a natural sign."
    },
    {
     "t": "F, G, F, G",
     "why": "Look at the sign before the first note."
    },
    {
     "t": "G♭, G, F, G",
     "why": "G♭ would be written on the G line. The second F also isn’t plain, because the sharp still counts."
    }
   ]
  },
  {
   "id": "m1u3-q36",
   "lesson": "m1u3-l6",
   "level": 3,
   "q": "A tune goes down: **A, then the black key just below it, then G**. Which name fits that black key best?",
   "options": [
    {
     "t": "G♯",
     "why": "G♯ is the same key, but a sharp usually shows a line that goes up."
    },
    {
     "t": "A♭",
     "ok": true,
     "why": "The line goes down, so a flat fits better. A♭ is a lowered A."
    },
    {
     "t": "B♭",
     "why": "B♭ is above A, and this tune goes down."
    },
    {
     "t": "G♭",
     "why": "G♭ is below G, and the tune hasn’t gone that far down yet."
    }
   ]
  },
  {
   "id": "m1u3-q37",
   "lesson": "m1u3-l7",
   "level": 1,
   "q": "You’re going to learn a new piece from the page. What’s a good first step?",
   "options": [
    {
     "t": "Look it over, and find what repeats",
     "ok": true,
     "why": "You see how the piece is built before your fingers start."
    },
    {
     "t": "Play it at full speed, to see what goes wrong",
     "why": "It’s better to begin slowly and play the right notes."
    },
    {
     "t": "Write a letter under every single note",
     "why": "You’d read only the letters, and you wouldn’t learn to read the notes."
    },
    {
     "t": "Learn the last bar by heart",
     "why": "A single bar doesn’t show you how the whole piece is built."
    }
   ]
  },
  {
   "id": "m1u3-q38",
   "lesson": "m1u3-l7",
   "level": 1,
   "q": "What’s a **phrase** in music?",
   "options": [
    {
     "t": "The words of a song",
     "why": "A melody without words has phrases too."
    },
    {
     "t": "A few notes that belong together",
     "ok": true,
     "why": "A phrase is like a group of words in speech, with a small breath after it."
    },
    {
     "t": "A sign at the start of the staff",
     "why": "The sign at the start of the staff is a clef."
    },
    {
     "t": "Any two notes with the same name",
     "why": "Notes with the same name can be anywhere in a piece."
    }
   ]
  },
  {
   "id": "m1u3-q39",
   "lesson": "m1u3-l7",
   "level": 2,
   "q": "How does this phrase begin?",
   "score": "M:4/4\nL:1/4\nK:C\nC C G G |]",
   "scoreAlt": "One bar with four notes: twice on the short line below the staff, and twice on the second line.",
   "options": [
    {
     "t": "Four steps up in a row",
     "why": "Notes 1 and 2 are at the same height, and so are notes 3 and 4. So it doesn’t go up four times."
    },
    {
     "t": "A big jump down, and then the same note twice",
     "why": "The third note is higher than the second, so the jump goes up."
    },
    {
     "t": "The same note twice, and then a big jump up",
     "ok": true,
     "why": "You see middle C twice, and then G twice."
    },
    {
     "t": "Two skips up, and then a step down to the end",
     "why": "The phrase moves up only once here, and that move is bigger than a skip."
    }
   ]
  },
  {
   "id": "m1u3-q40",
   "lesson": "m1u3-l7",
   "level": 2,
   "q": "You know a melody in the treble clef, starting on **middle C**. Now you read it in the bass clef, starting on **low C** (C3). What’s different?",
   "options": [
    {
     "t": "The rhythm is slower",
     "why": "The clef doesn’t change the rhythm."
    },
    {
     "t": "The melody goes in the other direction",
     "why": "The melody still goes up and down in the same places."
    },
    {
     "t": "It needs black keys now",
     "why": "If you start on any C and make the same moves on the white keys, you get the same tune."
    },
    {
     "t": "It sounds an octave lower",
     "ok": true,
     "why": "C3 is one octave below C4. The shape of the melody stays the same."
    }
   ]
  },
  {
   "id": "m1u3-q41",
   "lesson": "m1u3-l7",
   "level": 3,
   "q": "A piece has **twelve bars**. Bars 7 and 8 are the same as bars 5 and 6, and bars 9 to 12 are the same as bars 1 to 4. How many **different** bars do you have to learn?",
   "options": [
    {
     "t": "Six",
     "ok": true,
     "why": "You learn bars 1 to 6, and all the others are repeats."
    },
    {
     "t": "Four",
     "why": "Bars 5 and 6 are new too, so four aren’t enough."
    },
    {
     "t": "Eight",
     "why": "Bars 7 and 8 are the same as bars 5 and 6, so you don’t have to learn them again."
    },
    {
     "t": "Twelve",
     "why": "Half of the bars in this piece are repeats."
    }
   ]
  },
  {
   "id": "m1u3-q42",
   "lesson": "m1u3-l7",
   "level": 3,
   "q": "You always make the same mistake in the middle of a phrase. Which plan will probably help most?",
   "options": [
    {
     "t": "Start again from bar 1 each time, and hurry through the hard spot",
     "why": "You’d practice the beginning again and again, and you’d also practice the mistake."
    },
    {
     "t": "Repeat the two notes around it, and then play the phrase",
     "ok": true,
     "why": "You practice only the small spot that’s difficult, so it gets the time it needs."
    },
    {
     "t": "Leave the phrase out, and play the rest",
     "why": "The hard spot would still be waiting for you."
    },
    {
     "t": "Play the whole piece faster, so that nobody notices it",
     "why": "The hard spot gets even harder when you play faster."
    }
   ]
  }
 ],
 "checkpoint": [
  "m1u3-q01",
  "m1u3-q04",
  "m1u3-q08",
  "m1u3-q10",
  "m1u3-q13",
  "m1u3-q18",
  "m1u3-q21",
  "m1u3-q28",
  "m1u3-q30",
  "m1u3-q32",
  "m1u3-q33",
  "m1u3-q41"
 ],
 "codex": [
  {
   "id": "music-keyboard-map", "related": ["music-note-names-world","music-sharps-flats"],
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
  },
  {
   "id": "music-note-names-world", "related": ["music-keyboard-map","music-scale-systems"],
   "title": "Note names around the world",
   "aka": [
    "do re mi",
    "solfege",
    "solfège",
    "A to G",
    "H note",
    "German B",
    "ハニホヘトイロ",
    "iroha",
    "sargam"
   ],
   "tags": [
    "music",
    "notes"
   ],
   "checked": "2026-12",
   "summary": "The same keys, with the names that different countries give them.",
   "levels": {
    "starter": [
     "The white keys use seven letters: A, B, C, D, E, F, G. After G comes A again.",
     {
      "key": "C = do, D = re, E = mi, F = fa, G = sol, A = la, B = si."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "English",
        "French, Italian, Spanish",
        "German",
        "Japanese"
       ],
       [
        "C",
        "do",
        "C",
        "ハ ha"
       ],
       [
        "D",
        "re",
        "D",
        "ニ ni"
       ],
       [
        "E",
        "mi",
        "E",
        "ホ ho"
       ],
       [
        "F",
        "fa",
        "F",
        "ヘ he"
       ],
       [
        "G",
        "sol",
        "G",
        "ト to"
       ],
       [
        "A",
        "la",
        "A",
        "イ i"
       ],
       [
        "B",
        "si",
        "**H**",
        "ロ ro"
       ],
       [
        "B♭",
        "si bemol",
        "**B**",
        "変ロ hen-ro"
       ]
      ]
     },
     "Spellings vary a little: *ré*, *sí*, *si bémol*. In French, *ut* is an old name for *do*."
    ],
    "pro": [
     "**Fixed do:** do is always C, as in France, Italy, Spain and Latin America. **Movable do:** do is the home note of the piece, as in much singing teaching in English-speaking countries. There, *si* is often called *ti*.",
     "**Sargam:** Sa, Re (in South India, Ri), Ga, Ma, Pa, Dha, Ni. The musician chooses the pitch of Sa, and the other notes follow it.",
     "**Guido of Arezzo**, about a thousand years ago, took *ut, re, mi, fa, sol, la* from the lines of the hymn “Ut queant laxis”. Each line began one step higher.",
     "**B-A-C-H** in German names is B♭, A, C, B in English ones."
    ]
   }
  },
  {
   "id": "music-reading-staff", "related": ["music-ways-to-write-music","music-note-values"],
   "title": "Reading the staff: clefs, landmarks and moves",
   "aka": [
    "staff",
    "stave",
    "treble clef",
    "bass clef",
    "grand staff",
    "FACE",
    "lines and spaces",
    "sheet music"
   ],
   "tags": [
    "music",
    "reading"
   ],
   "checked": "2026-12",
   "summary": "How to turn a dot on five lines into a key on the piano.",
   "levels": {
    "starter": [
     "Notes that are higher on the staff sound higher. Time goes from left to right.",
     {
      "score": "M:4/4\nL:1/4\nK:C\nC2 G2 | c4 |]\nw: C G C",
      "alt": "Three landmarks in the treble clef: middle C on a short line below the staff, G on the second line, high C in the third space.",
      "cap": "Three landmarks in the **[[music-treble-clef|treble clef]]**."
     },
     {
      "key": "From a landmark, read the moves. Line to space is a step. Line to line is a skip."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "Clef",
        "Lines, from the bottom",
        "Spaces, from the bottom"
       ],
       [
        "Treble",
        "E G B D F",
        "F A C E"
       ],
       [
        "Bass",
        "G B D F A",
        "A C E G"
       ]
      ]
     },
     "**[[music-treble-clef|Treble clef]]:** the curl goes around G, just above middle C. **[[music-bass-clef|Bass clef]]:** the two dots are around F, just below middle C.",
     {
      "score": "%%score {R L}\nM:4/4\nL:1/4\nK:C\nV:R clef=treble\nC4 | z4 |]\nV:L clef=bass\nz4 | C4 |]",
      "alt": "A treble staff and a bass staff joined by a brace. First, middle C is written on a short line below the treble staff. Then it’s written on a short line above the bass staff.",
      "cap": "Middle C, written in two places. It’s the same key."
     }
    ],
    "pro": [
     "**Where the clefs come from:** they’re old letters. The treble clef was a G, and the bass clef was an F.",
     "**The C clef** marks middle C. Viola players read it with middle C on the middle line, and call it the alto clef.",
     "**Stems:** a note below the middle line usually has its stem up. Above the middle line, it points down. On the middle line, both are possible, and down is common. It doesn’t change the pitch.",
     "**[[music-ledger-line|Ledger lines]]** can go on above and below, but three or four are already slow to read. That’s one reason for having more than one clef."
    ]
   }
  },
  {
   "id": "music-sharps-flats", "related": ["music-key-signatures","music-scales-steps"],
   "title": "Sharps, flats and naturals",
   "aka": [
    "accidentals",
    "black keys",
    "F sharp",
    "G flat",
    "B flat",
    "enharmonic",
    "♯",
    "♭",
    "♮"
   ],
   "tags": [
    "music",
    "reading"
   ],
   "checked": "2026-12",
   "summary": "What ♯, ♭ and ♮ do, how long they last, and why one key has two names.",
   "levels": {
    "starter": [
     "**♯ sharp:** the very next key on the right. **♭ flat:** the very next key on the left. **♮ natural:** back to the plain note.",
     {
      "key": "On a piano, F♯ and G♭ are the same key."
     }
    ],
    "builder": [
     {
      "fig": "<svg viewBox=\"0 0 340 140\"><rect class=\"kw\" x=\"2.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"98.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"146.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"194.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"26\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"31.8\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"88.4\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"174.3\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"228.1\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"281.8\" y=\"26\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"26.0\" y=\"127\" text-anchor=\"middle\">C</text><text class=\"kt\" x=\"74.0\" y=\"127\" text-anchor=\"middle\">D</text><text class=\"kt\" x=\"122.0\" y=\"127\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"170.0\" y=\"127\" text-anchor=\"middle\">F</text><text class=\"kt\" x=\"218.0\" y=\"127\" text-anchor=\"middle\">G</text><text class=\"kt\" x=\"266.0\" y=\"127\" text-anchor=\"middle\">A</text><text class=\"kt\" x=\"314.0\" y=\"127\" text-anchor=\"middle\">B</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M31.8 22v-5H59.6v5\"/><text class=\"d-inkf\" x=\"45.7\" y=\"12\" text-anchor=\"middle\">C♯/D♭</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M88.4 22v-5H116.2v5\"/><text class=\"d-inkf\" x=\"102.3\" y=\"12\" text-anchor=\"middle\">D♯/E♭</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M174.3 22v-5H202.2v5\"/><text class=\"d-inkf\" x=\"188.2\" y=\"12\" text-anchor=\"middle\">F♯/G♭</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M228.1 22v-5H255.9v5\"/><text class=\"d-inkf\" x=\"242.0\" y=\"12\" text-anchor=\"middle\">G♯/A♭</text><path class=\"d-rosel\" fill=\"none\" stroke-width=\"2.5\" d=\"M281.8 22v-5H309.7v5\"/><text class=\"d-inkf\" x=\"295.8\" y=\"12\" text-anchor=\"middle\">A♯/B♭</text></svg>",
      "alt": "Seven white keys from C to B. The five black keys are named C sharp or D flat, D sharp or E flat, F sharp or G flat, G sharp or A flat, A sharp or B flat.",
      "cap": "Each black key has two names."
     },
     "The sign is written before the note, on the same line or space. It lasts until the end of the bar.",
     "Between E and F, and between B and C, there’s no black key. So E♯ is the key F, and C♭ is the key B."
    ],
    "pro": [
     "Two names for one key are called **enharmonic**: F♯ and G♭, for example. The writer chooses the name that fits the notes around it.",
     "On a piano, the two sound the same. In other tunings, and for singers and string players, they can differ a little.",
     "A sharp or flat counts only for its own octave: F♯4 doesn’t change F5. Many writers add a reminder sign anyway.",
     "**In other languages:** German usually adds *-is* for sharp and *-es* for flat (Fis, Ges). E♭ is Es, A♭ is As, and B♭ is just B. French says *dièse*, *bémol* and *bécarre*."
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
  },
  {
   "id": "music-note-names",
   "term": "Note names",
   "def": "The names of the notes. English uses the letters A to G. Many countries use do, re, mi, fa, sol, la, si.",
   "codex": "music-note-names-world"
  },
  {
   "id": "music-staff",
   "term": "Staff",
   "def": "The five lines, and the spaces between them, that notes are written on. British English also says stave.",
   "codex": "music-reading-staff"
  },
  {
   "id": "music-treble-clef",
   "term": "Treble clef",
   "def": "The curly sign at the start of a staff that shows where G is: on the second line, just above middle C. Also called the G clef.",
   "codex": "music-reading-staff"
  },
  {
   "id": "music-ledger-line",
   "term": "Ledger line",
   "def": "A short extra line for a note above or below the staff, such as middle C. British English often says leger line.",
   "codex": "music-reading-staff"
  },
  {
   "id": "music-bass-clef",
   "term": "Bass clef",
   "def": "The clef for low notes. Its two dots are above and below the line of F, just below middle C. Also called the F clef.",
   "codex": "music-reading-staff"
  },
  {
   "id": "music-grand-staff",
   "term": "Grand staff",
   "def": "A treble staff and a bass staff joined by a brace, as in piano music. Middle C is written between them.",
   "codex": "music-reading-staff"
  },
  {
   "id": "music-sharp",
   "term": "Sharp (♯)",
   "def": "A sign that moves a note to the very next key on the right, a little higher. F♯ is the black key just right of F.",
   "codex": "music-sharps-flats"
  },
  {
   "id": "music-flat",
   "term": "Flat (♭)",
   "def": "A sign that moves a note to the very next key on the left, a little lower. B♭ is the black key just left of B.",
   "codex": "music-sharps-flats"
  },
  {
   "id": "music-natural",
   "term": "Natural (♮)",
   "def": "A sign that cancels a sharp or a flat. An F natural is the plain white key F.",
   "codex": "music-sharps-flats"
  }
 ],
 "cpBank": [
  {
   "id": "m1u3-cp01",
   "lesson": "m1u3-l1",
   "level": 1,
   "q": "Which clue takes you to the key **F**?",
   "options": [
    {
     "t": "It’s just left of three black keys",
     "ok": true,
     "why": "F has a group of three black keys just to its right."
    },
    {
     "t": "It’s just left of two black keys",
     "why": "The key just left of two black keys is C."
    },
    {
     "t": "It’s just right of three black keys",
     "why": "The key just right of three black keys is B."
    },
    {
     "t": "It’s the middle key of the piano",
     "why": "F isn’t in the middle of the piano, and the exact middle is hard to see."
    }
   ]
  },
  {
   "id": "m1u3-cp02",
   "lesson": "m1u3-l1",
   "level": 2,
   "q": "You play G3, and then G4. What will you hear?",
   "options": [
    {
     "t": "The same sound twice, because both are G",
     "why": "Both notes are called G, but they have a different pitch."
    },
    {
     "t": "Two notes that sound alike, the second one higher",
     "ok": true,
     "why": "The two notes are an octave apart, so they share a name and sound alike."
    },
    {
     "t": "The second one louder than the first",
     "why": "The number tells you about the pitch, not about how loud the note is."
    },
    {
     "t": "Two notes that are neighbors on the keyboard",
     "why": "There are six white keys between G3 and G4."
    }
   ]
  },
  {
   "id": "m1u3-cp03",
   "lesson": "m1u3-l2",
   "level": 1,
   "q": "An Italian teacher asks for **mi**. Which key do you play?",
   "options": [
    {
     "t": "M",
     "why": "Note letters go only from A to G, so there’s no M."
    },
    {
     "t": "D",
     "why": "D is called re, and it’s one step lower than mi."
    },
    {
     "t": "E",
     "ok": true,
     "why": "Count from C: do is C, re is D and mi is E."
    },
    {
     "t": "F",
     "why": "F is called fa, and it’s one step higher than mi."
    }
   ]
  },
  {
   "id": "m1u3-cp04",
   "lesson": "m1u3-l2",
   "level": 3,
   "q": "A German sheet says **B**, and an English sheet says **B**. Do you press the same key?",
   "options": [
    {
     "t": "Yes. Letters mean the same thing all over the world",
     "why": "Most letters mean the same thing, but B is the famous exception."
    },
    {
     "t": "No. The German B is always one octave higher",
     "why": "The German B is a different key, but it isn’t an octave higher."
    },
    {
     "t": "No. The German B is C on an English keyboard, one step up",
     "why": "C is also called C in German."
    },
    {
     "t": "No. The German B is the black key just left of the English B",
     "ok": true,
     "why": "Germans call the white key H, and they use B for the black key to its left."
    }
   ]
  },
  {
   "id": "m1u3-cp05",
   "lesson": "m1u3-l3",
   "level": 1,
   "q": "How do you count the lines of a staff?",
   "options": [
    {
     "t": "From the bottom up",
     "ok": true,
     "why": "Low sounds are at the bottom of the staff, so line 1 is there too."
    },
    {
     "t": "From the top down",
     "why": "The top line is line 5, not line 1."
    },
    {
     "t": "From the middle outward",
     "why": "The middle line is line 3, not line 1."
    },
    {
     "t": "From left to right",
     "why": "From left to right you read time, not pitch."
    }
   ]
  },
  {
   "id": "m1u3-cp06",
   "lesson": "m1u3-l3",
   "level": 2,
   "q": "Name the note on this **treble clef** staff.",
   "score": "M:4/4\nL:1/4\nK:C\nF4 |]",
   "scoreAlt": "A treble clef and one note. The note is in the lowest space of the staff.",
   "options": [
    {
     "t": "A",
     "why": "A is in the space above the G line."
    },
    {
     "t": "F",
     "ok": true,
     "why": "The note is in the first space, one step below G."
    },
    {
     "t": "E",
     "why": "E is on the bottom line."
    },
    {
     "t": "D",
     "why": "D is just under the bottom line."
    }
   ]
  },
  {
   "id": "m1u3-cp07",
   "lesson": "m1u3-l4",
   "level": 2,
   "q": "You start on **high C** (C5). You go **down a skip**, and then **down a step**. Which key are you on?",
   "options": [
    {
     "t": "A",
     "why": "A is where you are after the skip. You still have to go down a step."
    },
    {
     "t": "F",
     "why": "To get to F, you’d go down two skips."
    },
    {
     "t": "G",
     "ok": true,
     "why": "From C to A is a skip, and from A to G is a step."
    },
    {
     "t": "B",
     "why": "B is only one step below C."
    }
   ]
  },
  {
   "id": "m1u3-cp08",
   "lesson": "m1u3-l4",
   "level": 3,
   "q": "A melody goes from a line to the next line, and then to the next line again. Which notes could it be?",
   "options": [
    {
     "t": "G, A, B",
     "why": "These notes are neighbors. They go line, space, line."
    },
    {
     "t": "F, G, A",
     "why": "These notes go space, line, space, so you’d move by two steps."
    },
    {
     "t": "C, G, C",
     "why": "These jumps are much bigger than a skip."
    },
    {
     "t": "G, B, D",
     "ok": true,
     "why": "These notes are on three lines in a row. A and C are left out."
    }
   ]
  },
  {
   "id": "m1u3-cp09",
   "lesson": "m1u3-l5",
   "level": 2,
   "q": "Name the note on this **bass clef** staff.",
   "score": "M:4/4\nL:1/4\nK:C clef=bass\nG,,4 |]",
   "scoreAlt": "A bass clef and one note. The note is on the bottom line of the staff.",
   "options": [
    {
     "t": "G",
     "ok": true,
     "why": "In the bass clef, the bottom line is G."
    },
    {
     "t": "E",
     "why": "The bottom line is E in the treble clef, but this is a bass clef."
    },
    {
     "t": "F",
     "why": "F is on the line between the dots."
    },
    {
     "t": "A",
     "why": "A is one step higher, in the lowest space."
    }
   ]
  },
  {
   "id": "m1u3-cp10",
   "lesson": "m1u3-l6",
   "level": 1,
   "q": "What does the sign **♮** do?",
   "options": [
    {
     "t": "It makes the note a little higher",
     "why": "A sharp makes a note a little higher."
    },
    {
     "t": "It cancels a sharp or a flat",
     "ok": true,
     "why": "After this sign, you play the plain note again."
    },
    {
     "t": "It repeats the bar",
     "why": "Repeat signs are at a bar line."
    },
    {
     "t": "It makes the note longer",
     "why": "Other signs, such as dots and ties, make a note longer."
    }
   ]
  },
  {
   "id": "m1u3-cp11",
   "lesson": "m1u3-l6",
   "level": 3,
   "q": "Bar 1 has a flat before the first B. Bar 1 has a second B in the same place, and bar 2 has a B, too. No other signs. Which notes are **B♭**?",
   "options": [
    {
     "t": "Only the first B in bar 1, because it has the sign",
     "why": "The flat also counts for later notes in the same bar."
    },
    {
     "t": "All three, because the flat was never canceled",
     "why": "The bar line cancels the flat, so it doesn’t count in bar 2."
    },
    {
     "t": "Both Bs in bar 1, but not the one in bar 2",
     "ok": true,
     "why": "The flat lasts until the end of its bar."
    },
    {
     "t": "Only the B in bar 2, after the bar line",
     "why": "The B in bar 2 is a plain B, because the flat ended at the bar line."
    }
   ]
  },
  {
   "id": "m1u3-cp12",
   "lesson": "m1u3-l7",
   "level": 2,
   "q": "You want to learn a melody in three phrases. What’s a good way to practice?",
   "options": [
    {
     "t": "All three from the start, at full speed each time",
     "why": "You learn better if you start slowly and keep a steady beat."
    },
    {
     "t": "Only the phrase that already sounds good",
     "why": "The other two phrases need more of your time."
    },
    {
     "t": "All the first notes of each bar, and nothing else",
     "why": "You wouldn’t learn the shape of any phrase."
    },
    {
     "t": "One phrase at a time, and then join them",
     "ok": true,
     "why": "It’s easier to learn small parts. When you join them, you also practice going from one phrase to the next."
    }
   ]
  }
 ]
});
