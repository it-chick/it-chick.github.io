/* Music Foundations, Unit 4. Made by dev/music-track/build_m1u4.js */
ICA.addUnit({
 "id": "m1u4",
 "track": "m1",
 "n": 4,
 "title": "Scales, Keys and Distance",
 "icon": "🪜",
 "blurb": "Build scales on the piano, read key signatures, hear how far apart two notes are, and move a tune to a new key.",
 "goals": [
  "Build a major and a natural minor scale from any key",
  "Read key signatures with up to three sharps or flats",
  "Name the distance between two notes by eye and by ear",
  "Move a short melody to a new key"
 ],
 "lessons": [
  {
   "id": "m1u4-l1",
   "title": "Whole and half steps",
   "minutes": 40,
   "goals": [
    "Play a half step and a whole step from any key",
    "Find the two places where white keys have no black key between them",
    "Hear whether a step is small or a little bigger"
   ],
   "hook": {
    "q": "Go from one C to the next C on a piano. Between most white neighbors there’s a black key. How many pairs of white neighbors have **no** black key between them?",
    "options": [
     "None",
     "Two",
     "Five"
    ],
    "answer": 1,
    "reveal": "**Two: E and F, and B and C.** These two spots look like a gap in the pattern. They matter a lot, because they decide how a scale sounds. In this lesson your fingers will learn them."
   },
   "learn": [
    {
     "h": "The smallest walk",
     "body": [
      {
       "lead": "Start on middle C and press **every** key on your way up, black and white. Don’t leave any out."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "names": true,
        "say": "Tap **Hear it**, or tap **Follow the lights** and walk up yourself.",
        "tune": [
         [
          "C4",
          1
         ],
         [
          "C#4",
          1
         ],
         [
          "D4",
          1
         ],
         [
          "D#4",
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
          "F#4",
          1
         ],
         [
          "G4",
          1
         ],
         [
          "G#4",
          1
         ],
         [
          "A4",
          1
         ],
         [
          "A#4",
          1
         ],
         [
          "B4",
          1
         ],
         [
          "C5",
          1
         ]
        ],
        "bpm": 132,
        "tuneDone": "**You walked up a whole octave, one key at a time.** From C to C, that’s 12 small moves."
       }
      },
      "It sounds a bit like a cartoon character on tiptoe, doesn’t it? Each move was as small as a piano allows. That smallest move is a **[[music-half-step|half step]]**. In British English it’s a **semitone**.",
      {
       "key": "**Half step:** from one key to the very next key, black or white."
      }
     ]
    },
    {
     "h": "Leave one out: a whole step",
     "body": [
      "Now take two half steps at once. You leave out the key in the middle.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "names": true,
        "steps": [
         {
          "ask": "Press **C**, the first key.",
          "ok": [
           "C4"
          ],
          "hint": "It’s the first key on the left.",
          "yes": "C."
         },
         {
          "ask": "Leave out the black key, and press the next one.",
          "ok": [
           "D4"
          ],
          "hint": "The key after C♯ is the white key D.",
          "yes": "C to D: a whole step."
         },
         {
          "ask": "Again: leave out one key, and press the next.",
          "ok": [
           "E4"
          ],
          "hint": "Between D and E there’s one black key. Leave it out.",
          "yes": "D to E: another whole step."
         }
        ],
        "done": "Two whole steps in a row."
       }
      },
      "This bigger move is a **[[music-whole-step|whole step]]**. The British name is **tone**.",
      {
       "key": "**Whole step** = two half steps. There’s exactly **one** key between the two notes."
      }
     ]
    },
    {
     "h": "The two narrow places",
     "body": [
      "Look between the white keys. Most white neighbors have a black key between them, so they’re a whole step apart. Two pairs don’t.",
      {
       "fig": "<svg viewBox=\"0 0 340 118\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"44.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"86.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"128.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"170.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"212.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"254.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"296.0\" y=\"4\" width=\"42.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"28.0\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"77.6\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"152.8\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"199.8\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"246.9\" y=\"4\" width=\"24.4\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"107.0\" y=\"105\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"149.0\" y=\"105\" text-anchor=\"middle\">F</text><text class=\"kt\" x=\"275.0\" y=\"105\" text-anchor=\"middle\">B</text><text class=\"kt\" x=\"317.0\" y=\"105\" text-anchor=\"middle\">C</text></svg>",
       "alt": "Piano keys from C to the next C. E and F are marked, and B and C are marked. There’s no black key between E and F, and none between B and C.",
       "cap": "E–F and B–C: white neighbors with nothing between them."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press **E**, just right of two black keys.",
          "ok": [
           "E"
          ],
          "hint": "E is just right of a group of two black keys.",
          "yes": "E."
         },
         {
          "ask": "Go up a **half step**.",
          "ok": [
           "F"
          ],
          "hint": "Take the very next key. This time it’s white.",
          "yes": "E to F: a half step."
         },
         {
          "ask": "Press **B**, just right of three black keys.",
          "ok": [
           "B"
          ],
          "hint": "B is just right of a group of three black keys.",
          "yes": "B."
         },
         {
          "ask": "Go up a **half step**.",
          "ok": [
           "C"
          ],
          "hint": "Take the very next key. This time it’s white.",
          "yes": "B to C: a half step."
         }
        ],
        "done": "Those are the two narrow places. They come back in every octave."
       }
      },
      {
       "tip": "A small memory hook: say **“BC, EF”** a few times while you play the two pairs."
      }
     ]
    },
    {
     "h": "When a whole step ends on a black key",
     "body": [
      "If you start on E and want a whole step, F is too close. You need one more key. The same thing happens at B.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press the lower **E**, then we’ll go up a whole step.",
          "ok": [
           "E4"
          ],
          "hint": "It’s just right of the first two black keys.",
          "yes": "E."
         },
         {
          "ask": "A **whole step** up from E.",
          "ok": [
           "F#4"
          ],
          "hint": "F is only a half step away. Leave it out, and take the next key.",
          "yes": "That’s **F♯**."
         },
         {
          "ask": "Press the lower **B**.",
          "ok": [
           "B4"
          ],
          "hint": "It’s just right of the first three black keys.",
          "yes": "B."
         },
         {
          "ask": "A **whole step** up from B.",
          "ok": [
           "C#5"
          ],
          "hint": "C is only a half step away. Leave it out, and take the next key.",
          "yes": "That’s **C♯**."
         }
        ],
        "done": "You counted keys, and didn’t trust the colors. That’s the skill."
       }
      },
      "It works from black keys as well. From B♭, a whole step up is C, because B is the one key between them.",
      {
       "h": "Your turn"
      },
      "Find these with your finger. Which are half steps, and which are whole steps? **G to A · F to F♯ · A to B♭ · F♯ to G♯**",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "names": true,
        "say": "Try the four pairs here. Count the keys between them."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "**G to A:** a whole step. G♯ is between them.",
        "**F to F♯:** a half step. They’re neighbors.",
        "**A to B♭:** a half step. B♭ is the black key right after A.",
        "**F♯ to G♯:** a whole step. G is between them."
       ]
      }
     ]
    },
    {
     "h": "Now with your ears",
     "body": [
      "Close your eyes if you like. Listen to each pair a few times.",
      {
       "hear": [
        {
         "t": "Half step",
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
           "E4",
           1
          ],
          [
           "F4",
           2
          ]
         ],
         "bpm": 80,
         "say": "E, F, E, F. The two notes are very close together."
        },
        {
         "t": "Whole step",
         "seq": [
          [
           "F4",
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
           2
          ]
         ],
         "bpm": 80,
         "say": "F, G, F, G. There’s a little more space between the two notes."
        },
        {
         "t": "Both notes at once",
         "seq": [
          [
           [
            "E4",
            "F4"
           ],
           2
          ],
          [
           [
            "F4",
            "G4"
           ],
           2
          ]
         ],
         "bpm": 80,
         "say": "First E and F together: they rub hard against each other. Then F and G together: they still rub, but less."
        }
       ]
      },
      "Many people hear the half step as a squeeze, as if the first note leaned toward the second. Did you notice it? If not, play the pairs a few more times today and again tomorrow. Ears learn by meeting a sound often.",
      {
       "tip": "In a quiet place, or if hearing is hard for you? Open **In words** under each button. Distances can be seen on the keys and counted, too."
      }
     ]
    },
    {
     "h": "How it looks on the page",
     "body": [
      "On the staff, every step from one letter to the next looks the same size. But you know that they aren’t the same.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nC D E F|]",
       "alt": "Four quarter notes on the treble staff. Notes: C, D, E, F. Each one is one place higher than the last.",
       "cap": "C–D and D–E are whole steps. E–F is a half step. The picture doesn’t tell you: your knowledge of the keys does.",
       "bpm": 80
      },
      "A [[music-sharp|sharp]] (♯) moves a note up a half step, and a [[music-flat|flat]] (♭) moves it down a half step. So F♯ is the key right after F, and B♭ is the key right before B.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nF ^F G2|B _B A2|]",
       "alt": "Two bars on the treble staff. Notes: F, F♯, G, B, B♭, A.",
       "cap": "Up in half steps, then down in half steps. Tap a note to hear it.",
       "bpm": 80
      }
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "On a guitar, each fret is a half step, so you can count distances with your fingers. Singers talk about “going up a half step”. And the piano’s half step isn’t the smallest distance in all music: many traditions use notes between these keys. You’ll hear them in Unit 6.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "“White to white is always a whole step”",
         "Look for a black key between them. E–F and B–C have none"
        ],
        [
         "“A half step always uses a black key”",
         "E–F and B–C are half steps with two white keys"
        ],
        [
         "Counting the key you start on",
         "Count the moves. One move is a half step, and two moves are a whole step"
        ]
       ]
      },
      {
       "terms": [
        "music-half-step",
        "music-whole-step"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u4-l1-x1",
     "after": 1,
     "type": "keys",
     "q": "Walk up: **whole, whole, half**, starting on G.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press the lower **G**. It’s between the first and second of three black keys.",
        "ok": [
         "G4"
        ],
        "hint": "Look at the first group of three black keys. G is between its first and second key.",
        "yes": "That’s home: **G**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "A4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, G.",
        "yes": "**A**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "B4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, A.",
        "yes": "**B**."
       },
       {
        "ask": "**Half step** up.",
        "ok": [
         "C5"
        ],
        "hint": "Take the very next key, black or white. Start from the last note, B.",
        "yes": "And home again: **C**."
       }
      ],
      "done": "G, A, B, C."
     },
     "why": "G–A and A–B are whole steps, because there’s a black key between them. B–C is a narrow place, so it’s a half step."
    },
    {
     "id": "m1u4-l1-x2",
     "after": 2,
     "type": "sort",
     "q": "How far apart are these neighbors on the piano?",
     "buckets": [
      "Half step",
      "Whole step"
     ],
     "items": [
      {
       "t": "E and F",
       "b": 0,
       "why": "E and F are next to each other, with no key between them."
      },
      {
       "t": "C and D",
       "b": 1,
       "why": "C♯ is between C and D, so you move two half steps."
      },
      {
       "t": "B and C",
       "b": 0,
       "why": "B and C are next to each other, with no key between them."
      },
      {
       "t": "A and B",
       "b": 1,
       "why": "B♭ is between A and B, so you move two half steps."
      },
      {
       "t": "G and G♯",
       "b": 0,
       "why": "G♯ is the very next key after G."
      },
      {
       "t": "F and G",
       "b": 1,
       "why": "F♯ is between F and G, so you move two half steps."
      }
     ]
    },
    {
     "id": "m1u4-l1-x3",
     "after": 3,
     "type": "keys",
     "q": "Find the note that’s asked for. Count the keys, not the colors.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "A **whole step** up from **D**.",
        "ok": [
         "E4"
        ],
        "hint": "D is between the two black keys. Leave out one key.",
        "yes": "E."
       },
       {
        "ask": "A **half step** down from **B**.",
        "ok": [
         "A#4"
        ],
        "hint": "B is just right of three black keys. Take the very next key to the left.",
        "yes": "B♭, also called A♯."
       },
       {
        "ask": "A **whole step** down from **F**.",
        "ok": [
         "D#4"
        ],
        "hint": "F is just left of three black keys. E is only a half step below it, so leave E out.",
        "yes": "E♭, also called D♯."
       }
      ],
      "done": "All three."
     },
     "why": "Going down works the same way: a half step is the very next key, and a whole step leaves one out. From F down, E is the key that you leave out."
    },
    {
     "id": "m1u4-l1-x4",
     "after": 3,
     "type": "number",
     "q": "How many **half steps** is it from C up to F?",
     "answer": 5,
     "tol": 0,
     "unit": "half steps",
     "why": "Count the moves: C–C♯, C♯–D, D–D♯, D♯–E, E–F. There are 5.",
     "wrongs": [
      {
       "v": 3,
       "why": "You counted 3 moves on the white keys. Count the black keys as well."
      },
      {
       "v": 4,
       "why": "You counted the 4 white keys from C to F. For half steps, count every move from one key to the next, black keys too."
      },
      {
       "v": 6,
       "why": "You counted 6 keys, including C itself. Count the moves between them."
      }
     ],
     "hint2": "Put a finger on C. Say “one” when you move to the next key."
    },
    {
     "id": "m1u4-l1-x5",
     "after": 4,
     "type": "mcq",
     "q": "Listen to both sounds. Which one is the **half step**?",
     "hear": [
      {
       "t": "Sound A",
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
         "A4",
         2
        ]
       ],
       "bpm": 80
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "B4",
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
         "C5",
         2
        ]
       ],
       "bpm": 80
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "You heard G and A. There’s a black key between them, so that’s a whole step."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "You heard B and C, which are closer together than the notes in the other sound."
      },
      {
       "t": "Both",
       "why": "One distance is clearly smaller. Play the two sounds one right after the other."
      }
     ]
    },
    {
     "id": "m1u4-l1-x6",
     "after": 5,
     "type": "mcq",
     "q": "Which two of these notes are only a **half step** apart?",
     "score": "M:4/4\nL:1/4\nK:C\nG A B c|]",
     "scoreAlt": "Four quarter notes on the treble staff, going up one place at a time from the second line, which is G.",
     "options": [
      {
       "t": "The first and second",
       "why": "The first two notes are G and A, and there’s a black key between them."
      },
      {
       "t": "The second and third",
       "why": "The second and third notes are A and B, and there’s a black key between them."
      },
      {
       "t": "The third and fourth",
       "ok": true,
       "why": "The third and fourth notes are B and C, one of the two narrow places on the keyboard."
      },
      {
       "t": "None of them",
       "why": "Name the notes first: G, A, B, C. One of these pairs has no black key between them."
      }
     ]
    },
    {
     "id": "m1u4-l1-x7",
     "after": 6,
     "type": "match",
     "q": "Match each move with the note where you arrive.",
     "pairs": [
      [
       "A whole step up from E",
       "F♯",
       "F is only a half step above E, so a whole step takes you to F♯."
      ],
      [
       "A half step up from E",
       "F",
       "There’s no black key between E and F, so F is the very next key."
      ],
      [
       "A whole step up from A",
       "B",
       "On the way from A to B, you leave out one key, B♭."
      ],
      [
       "A half step down from A",
       "A♭",
       "A♭ is the black key just to the left of A."
      ]
     ]
    }
   ],
   "apply": {
    "intro": "Take the smallest distances into the day.",
    "tasks": [
     {
      "t": "Find narrow and wide steps",
      "how": [
       "Use the piano in this lesson, a real one, or a guitar (one fret is a half step).",
       "Play five half steps and five whole steps from different starting keys.",
       "Name both notes each time."
      ],
      "write": "My five whole steps: … The one that I got wrong at first was…"
     },
     {
      "t": "Listen for a squeeze",
      "how": [
       "Play E–F, then F–G, three times each.",
       "Describe the difference in your own words, as if to a friend.",
       "No sound today? Describe how the two pairs look on the keys."
      ],
      "write": "A half step sounds (or looks) … A whole step…"
     }
    ],
    "proof": "Your list of five whole steps, or your two descriptions."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Half Steps, Whole Steps, and Accidentals”",
     "note": "It goes a little further with sharps and flats."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Half Steps, Whole Steps, and Accidentals",
     "url": "https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_(Gotham_et_al.)/01%3A_Fundamentals/1.05%3A_Half_Steps_Whole_Steps_and_Accidentals"
    },
    {
     "t": "University of Edinburgh: Fundamentals of Music Theory (open textbook)",
     "url": "https://open.ed.ac.uk/fundamentals-of-music-theory-open-textbook/"
    },
    {
     "t": "The Open University, OpenLearn: An introduction to music theory",
     "url": "https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory"
    }
   ]
  },
  {
   "id": "m1u4-l2",
   "title": "The major scale",
   "minutes": 50,
   "goals": [
    "Say the step pattern of a major scale",
    "Build C, G, F and D major on the piano",
    "Explain why some scales need black keys",
    "Hear which note feels like home"
   ],
   "hook": {
    "q": "Play the white keys from C to C, and you get the well-known do-re-mi sound. What happens if you start on **D** and still use only white keys?",
    "options": [
     "The same tune, a little higher",
     "Exactly the same sound as C to C",
     "A different-sounding scale"
    ],
    "answer": 2,
    "reveal": "**It sounds different.** The narrow places, E–F and B–C, don’t move. So the small steps come at another point of the walk. What makes the do-re-mi sound is the **order of whole and half steps**."
   },
   "learn": [
    {
     "h": "Walk from C to C",
     "body": [
      {
       "lead": "Eight white keys, one after another. You may know the sound already."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "names": true,
        "say": "Tap **Hear it**, then **Follow the lights**.",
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
        "tuneDone": "**That was the C major scale.** Now play it back down, from right to left."
       }
      },
      "A **[[music-scale|scale]]** is a set of notes in order, like steps of a staircase. Tunes choose their notes from it. This one is a **[[music-major-scale|major scale]]**, and it’s one of the most used in Western music.",
      "Some people sing it with the words do, re, mi, fa, sol, la, ti, do."
     ]
    },
    {
     "h": "Measure the steps",
     "body": [
      "Now play it again slowly, and look between the keys. Is there a black key that you leave out, or not?",
      {
       "table": [
        [
         "From",
         "To",
         "Step"
        ],
        [
         "C",
         "D",
         "whole"
        ],
        [
         "D",
         "E",
         "whole"
        ],
        [
         "E",
         "F",
         "**half**"
        ],
        [
         "F",
         "G",
         "whole"
        ],
        [
         "G",
         "A",
         "whole"
        ],
        [
         "A",
         "B",
         "whole"
        ],
        [
         "B",
         "C",
         "**half**"
        ]
       ]
      },
      {
       "key": "**The major pattern:** whole, whole, **half**, whole, whole, whole, **half**."
      },
      "The half steps are between notes **3 and 4**, and between notes **7 and 8**. Say it while you tap on the table: “whole, whole, half · whole, whole, whole, half”.",
      {
       "tip": "It helps to think in two groups of four notes. Each group is whole, whole, half. The groups are joined by one whole step."
      }
     ]
    },
    {
     "h": "Same pattern, new start: G major",
     "body": [
      "Here’s the wonderful part. The pattern works from **any** key. Start on G, and trust the steps.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press the lower **G**.",
          "ok": [
           "G4"
          ],
          "hint": "G is between the first and second of three black keys.",
          "yes": "That’s home: **G**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "A4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, G.",
          "yes": "**A**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "B4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, A.",
          "yes": "**B**."
         },
         {
          "ask": "**Half step** up.",
          "ok": [
           "C5"
          ],
          "hint": "Take the very next key, black or white. Start from the last note, B.",
          "yes": "**C**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "D5"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, C.",
          "yes": "**D**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "E5"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, D.",
          "yes": "**E**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "F#5"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, E.",
          "yes": "**F♯**."
         },
         {
          "ask": "**Half step** up.",
          "ok": [
           "G5"
          ],
          "hint": "Take the very next key, black or white. Start from the last note, F♯.",
          "yes": "And home again: **G**."
         }
        ],
        "done": "That’s **G major**, and it sounds like the first scale, only higher."
       }
      },
      "Did you meet the surprise near the end? After E you needed a whole step, and F was too close. So G major uses **F♯**. Nobody chose it to be difficult. The pattern needed it.",
      {
       "hear": [
        {
         "t": "With F♯",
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
           1
          ],
          [
           "E5",
           1
          ],
          [
           "F#5",
           1
          ],
          [
           "G5",
           2
          ]
         ],
         "bpm": 132,
         "say": "Notes: G, A, B, C, D, E, F♯, G. It sounds like do-re-mi."
        },
        {
         "t": "With plain F",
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
           1
          ],
          [
           "E5",
           1
          ],
          [
           "F5",
           1
          ],
          [
           "G5",
           2
          ]
         ],
         "bpm": 132,
         "say": "Notes: G, A, B, C, D, E, F, G. The last step is wider than before, and the end sounds different."
        }
       ],
       "cap": "Neither is wrong as music. But only the first is a major scale."
      }
     ]
    },
    {
     "h": "F major needs a flat",
     "body": [
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press the lower **F**.",
          "ok": [
           "F4"
          ],
          "hint": "F is just left of three black keys.",
          "yes": "That’s home: **F**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "G4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, F.",
          "yes": "**G**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "A4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, G.",
          "yes": "**A**."
         },
         {
          "ask": "**Half step** up.",
          "ok": [
           "Bb4"
          ],
          "hint": "Take the very next key, black or white. Start from the last note, A.",
          "yes": "**B♭**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "C5"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, B♭.",
          "yes": "**C**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "D5"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, C.",
          "yes": "**D**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "E5"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, D.",
          "yes": "**E**."
         },
         {
          "ask": "**Half step** up.",
          "ok": [
           "F5"
          ],
          "hint": "Take the very next key, black or white. Start from the last note, E.",
          "yes": "And home again: **F**."
         }
        ],
        "done": "That’s **F major**."
       }
      },
      "This time the black key came early, at note 4. Why do we call it **B♭**, and not A♯? It’s the same key on the piano. But a major scale uses **each letter once**: F, G, A, **B♭**, C, D, E. With A♯, there’d be two As and no B."
     ]
    },
    {
     "h": "Your turn: D major",
     "body": [
      "Build it yourself first, without help. Start on D, and say the pattern as you go: whole, whole, half, whole, whole, whole, half.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "say": "Free piano. Start on the lower D, and build the scale by ear and by counting."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "fig": "<svg viewBox=\"0 0 340 118\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"39.3\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"76.7\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"114.0\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"151.3\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"188.7\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"226.0\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"263.3\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"300.7\" y=\"4\" width=\"37.3\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"25.1\" y=\"4\" width=\"21.7\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"69.2\" y=\"4\" width=\"21.7\" height=\"66.0\" rx=\"2\"/><rect class=\"kb on\" x=\"136.0\" y=\"4\" width=\"21.7\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"177.8\" y=\"4\" width=\"21.7\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"219.7\" y=\"4\" width=\"21.7\" height=\"66.0\" rx=\"2\"/><rect class=\"kb on\" x=\"286.5\" y=\"4\" width=\"21.7\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"58.0\" y=\"105\" text-anchor=\"middle\">D</text><text class=\"kt\" x=\"95.3\" y=\"105\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"170.0\" y=\"105\" text-anchor=\"middle\">G</text><text class=\"kt\" x=\"207.3\" y=\"105\" text-anchor=\"middle\">A</text><text class=\"kt\" x=\"244.7\" y=\"105\" text-anchor=\"middle\">B</text><text class=\"kt\" x=\"319.3\" y=\"105\" text-anchor=\"middle\">D</text></svg>",
       "alt": "Piano keys from C to the D above the next C. The marked keys are D, E, F♯, G, A, B, C♯ and D.",
       "cap": "D major: D, E, F♯, G, A, B, C♯, D. Two black keys, F♯ and C♯."
      },
      "If yours sounded odd in the middle, check E to F♯. If it sounded odd near the end, check B to C♯. Those are the two places where a white key was too close."
     ]
    },
    {
     "h": "The note that feels like home",
     "body": [
      "Listen to these two. Which one sounds finished?",
      {
       "hear": [
        {
         "t": "Stops on note 7",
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
           1
          ],
          [
           "A4",
           1
          ],
          [
           "B4",
           2
          ]
         ],
         "bpm": 120,
         "say": "Notes: C, D, E, F, G, A, B. It stops one step before the top."
        },
        {
         "t": "Goes on to note 8",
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
         "bpm": 120,
         "say": "Notes: C, D, E, F, G, A, B, C. It arrives on C."
        }
       ]
      },
      "If you grew up with a lot of Western music, the first one may feel like a story without its last word. The scale’s first note, which is also its last, works like **home**.",
      "When a tune uses mainly the notes of G major, and G feels like home, we say that it’s **in the [[music-key|key]] of G major**. Yes, “key” has two meanings: a thing you press, and a family of notes around a home note."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "You’ll find major scales in lullabies, dance music, hymns, pop songs and symphonies. They’re common, but they aren’t the only good scales. Many traditions build their music on other ones, and you’ll play some of them in Unit 6.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Using only white keys from any start",
         "That gives a major scale only from C. Follow the steps instead"
        ],
        [
         "Thinking that G major is “harder” than C major",
         "It’s the same pattern. One finger goes to a black key"
        ],
        [
         "Writing A♯ in F major",
         "Use each letter once: A, then B♭"
        ],
        [
         "Stopping after seven notes",
         "Play the home note again at the top. Then the pattern is complete"
        ]
       ]
      },
      {
       "terms": [
        "music-scale",
        "music-major-scale",
        "music-key"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u4-l2-x1",
     "after": 1,
     "type": "order",
     "q": "Put the steps of a major scale in order, from the bottom to the top.",
     "items": [
      {
       "t": "Home note, then whole, whole",
       "why": "The scale begins with two whole steps, from note 1 to 2 and from 2 to 3."
      },
      {
       "t": "The first half step",
       "why": "The first half step is between notes 3 and 4."
      },
      {
       "t": "Three whole steps in a row",
       "why": "The three whole steps take you from note 4 to note 7."
      },
      {
       "t": "The last half step, up to home",
       "why": "The last half step, between notes 7 and 8, brings you home."
      }
     ]
    },
    {
     "id": "m1u4-l2-x2",
     "after": 2,
     "type": "keys",
     "q": "Play only the **top half** of G major: from D up to G.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press the higher **D**. It’s between the next two black keys.",
        "ok": [
         "D5"
        ],
        "hint": "Find the second group of two black keys. D is between them.",
        "yes": "D."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "E5"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, D.",
        "yes": "**E**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "F#5"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, E.",
        "yes": "**F♯**."
       },
       {
        "ask": "**Half step** up.",
        "ok": [
         "G5"
        ],
        "hint": "Take the very next key, black or white. Start from the last note, F♯.",
        "yes": "And home again: **G**."
       }
      ],
      "done": "D, E, F♯, G."
     },
     "why": "The steps are whole, whole, half. From E, a whole step takes you to F♯, because F is only a half step away."
    },
    {
     "id": "m1u4-l2-x3",
     "after": 2,
     "type": "mcq",
     "q": "Two scales start on the same note. Which one is a **major** scale?",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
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
         "Bb4",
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
       "bpm": 132
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "D4",
         1
        ],
        [
         "E4",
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
         "B4",
         1
        ],
        [
         "C#5",
         1
        ],
        [
         "D5",
         2
        ]
       ],
       "bpm": 132
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "The third note in Sound A is only a half step above the second. In a major scale, that’s a whole step."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "Sound B starts with whole, whole, half and goes on with whole, whole, whole, half. You know it as do-re-mi."
      },
      {
       "t": "Both",
       "why": "Listen to the third note of each. In one of them it’s lower."
      }
     ]
    },
    {
     "id": "m1u4-l2-x4",
     "after": 3,
     "type": "spot",
     "q": "Someone wrote down the F major scale and a few notes about it. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "It starts on F.",
       "flag": false,
       "why": "The F major scale starts on F, because a scale gets its name from its first note."
      },
      " ",
      {
       "t": "It has one flat, B♭.",
       "flag": false,
       "why": "Note 4 has to be a half step above A, so it’s B♭."
      },
      " ",
      {
       "t": "B♭ and A♯ are different keys on the piano.",
       "flag": true,
       "why": "B♭ and A♯ are the same key on the piano. Which name you use depends on the scale."
      },
      " ",
      {
       "t": "The last step, E to F, is a whole step.",
       "flag": true,
       "why": "E to F is a half step, and the pattern needs a half step at the end."
      },
      " ",
      {
       "t": "Each letter appears once before F comes back.",
       "flag": false,
       "why": "The notes are F, G, A, B♭, C, D and E. That’s seven letters, once each."
      }
     ]
    },
    {
     "id": "m1u4-l2-x5",
     "after": 4,
     "type": "keys",
     "q": "Play the whole **D major** scale, up to the next D.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press the lower **D**.",
        "ok": [
         "D4"
        ],
        "hint": "It’s between the first two black keys.",
        "yes": "That’s home: **D**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "E4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, D.",
        "yes": "**E**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "F#4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, E.",
        "yes": "**F♯**."
       },
       {
        "ask": "**Half step** up.",
        "ok": [
         "G4"
        ],
        "hint": "Take the very next key, black or white. Start from the last note, F♯.",
        "yes": "**G**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "A4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, G.",
        "yes": "**A**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "B4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, A.",
        "yes": "**B**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "C#5"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, B.",
        "yes": "**C♯**."
       },
       {
        "ask": "**Half step** up.",
        "ok": [
         "D5"
        ],
        "hint": "Take the very next key, black or white. Start from the last note, C♯.",
        "yes": "And home again: **D**."
       }
      ],
      "done": "D major, complete."
     },
     "why": "The notes are D, E, F♯, G, A, B, C♯, D. The pattern needs an F♯ at note 3 and a C♯ at note 7."
    },
    {
     "id": "m1u4-l2-x6",
     "after": 5,
     "type": "mcq",
     "q": "A tune uses the notes G, A, B, C, D, E and F♯, and it comes to rest on G. Which key is it in?",
     "options": [
      {
       "t": "C major",
       "why": "C major has a plain F, not F♯, and a tune in C major comes to rest on C."
      },
      {
       "t": "G major",
       "ok": true,
       "why": "These are the notes of G major, and the tune comes to rest on G."
      },
      {
       "t": "F major",
       "why": "F major has a B♭, and it doesn’t have an F♯."
      },
      {
       "t": "D major",
       "why": "D major also has a C♯, and a tune in D major comes to rest on D."
      }
     ]
    },
    {
     "id": "m1u4-l2-x7",
     "after": 6,
     "type": "explain",
     "q": "A friend asks: “Why does G major have a black key, if C major has none?” Explain it in two or three sentences.",
     "model": "Every major scale has the same order of steps: whole, whole, half, whole, whole, whole, half. From C, that order fits the white keys exactly. From G, the step after E has to be a whole step, but F is only a half step away, so we need F♯.",
     "points": [
      "The pattern of steps stays the same",
      "E to F is only a half step",
      "So a whole step up from E gives F♯"
     ]
    }
   ],
   "apply": {
    "intro": "Make the pattern yours.",
    "tasks": [
     {
      "t": "Build one more",
      "how": [
       "Choose a starting key that wasn’t in this lesson: A, B♭ or E♭.",
       "Walk up: whole, whole, half, whole, whole, whole, half.",
       "Write the notes down, and use each letter once.",
       "Check: A major has three sharps, B♭ major has two flats, and E♭ major has three flats."
      ],
      "write": "I started on … My notes were…"
     },
     {
      "t": "Find home",
      "how": [
       "Play or hum the start of a song that you know.",
       "Stop one note before the end. How does it feel?",
       "Now finish it. Does the last note feel like home? (It isn’t always so, and that’s interesting too.)"
      ],
      "write": "I chose the song … The last note…"
     }
    ],
    "proof": "The notes of your scale, or one sentence about the last note of your song."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Major Scales, Scale Degrees, and Key Signatures” (the first part, on scales)",
     "note": "Key signatures come later in this unit."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory (Roger Williams University edition): Major Scales",
     "url": "https://rwu.pressbooks.pub/musictheory/chapter/major-scales/"
    },
    {
     "t": "Open Music Theory, version 2: Fundamentals (contents)",
     "url": "https://viva.pressbooks.pub/openmusictheory/part/fundamentals/"
    },
    {
     "t": "University of Edinburgh: Fundamentals of Music Theory (open textbook)",
     "url": "https://open.ed.ac.uk/fundamentals-of-music-theory-open-textbook/"
    },
    {
     "t": "The Open University, OpenLearn: An introduction to music theory",
     "url": "https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory"
    }
   ]
  },
  {
   "id": "m1u4-l3",
   "title": "The minor scale (and why “minor means sad” is too simple)",
   "minutes": 50,
   "goals": [
    "Build a natural minor scale from any note",
    "Hear the difference between major and minor",
    "Explain why “minor means sad” is a habit and not a law",
    "Name some things besides the scale that change the mood"
   ],
   "hook": {
    "q": "You may have heard: “Major is happy, and minor is sad.” Is that a law of music?",
    "options": [
     "No, it depends a lot on the music around you",
     "Yes, people everywhere hear it that way",
     "Yes, but only on the piano"
    ],
    "answer": 0,
    "reveal": "**It’s a strong habit in some musical cultures, and not a law.** Many people who grow up with Western music do connect the two. But studies in other places don’t always find the same pattern. And there are plenty of lively, joyful tunes in minor. You’ll play one today."
   },
   "learn": [
    {
     "h": "One tune, two versions",
     "body": [
      {
       "lead": "This is a small tune written for this lesson. Listen to it twice: only a few notes change."
      },
      {
       "hear": [
        {
         "t": "Version 1",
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
           "G4",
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
           1
          ],
          [
           "B3",
           1
          ],
          [
           "C4",
           4
          ]
         ],
         "bpm": 104,
         "say": "Notes: C, E, G, A, G, E, F, E, D, B, C. This one is in C major."
        },
        {
         "t": "Version 2",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "Eb4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "Ab4",
           1
          ],
          [
           "G4",
           2
          ],
          [
           "Eb4",
           2
          ],
          [
           "F4",
           1
          ],
          [
           "Eb4",
           1
          ],
          [
           "D4",
           1
          ],
          [
           "Bb3",
           1
          ],
          [
           "C4",
           4
          ]
         ],
         "bpm": 104,
         "say": "Notes: C, E♭, G, A♭, G, E♭, F, E♭, D, B♭, C. The same tune, but every E, A and B is a half step lower. This one is in C minor."
        }
       ]
      },
      "What word would you choose for each one? Bright, dark, warm, serious, mysterious? There’s no answer key for that. What we can say for sure is which notes changed: E, A and B each went down a half step.",
      "The second version uses a **[[music-minor-scale|minor scale]]**."
     ]
    },
    {
     "h": "Minor on the white keys",
     "body": [
      "There’s one place where minor needs no black keys at all: from **A to A**.",
      {
       "piano": {
        "from": "A4",
        "to": "A5",
        "names": true,
        "say": "Tap **Hear it**, then follow the lights.",
        "tune": [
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
          1
         ],
         [
          "E5",
          1
         ],
         [
          "F5",
          1
         ],
         [
          "G5",
          1
         ],
         [
          "A5",
          2
         ]
        ],
        "bpm": 100,
        "tuneDone": "**That was A minor.** Where were the half steps? Look for B–C and E–F."
       }
      },
      {
       "key": "**The natural minor pattern:** whole, **half**, whole, whole, **half**, whole, whole."
      },
      "The half steps are now between notes **2 and 3**, and between notes **5 and 6**. The third note is the one that most people notice first. It’s a half step lower than in major.",
      "We call this the **natural** minor scale, because there are other kinds of minor. You’ll meet a hint of one below."
     ]
    },
    {
     "h": "Build it from another key",
     "body": [
      "As with major, the pattern works from any start. Try E minor.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press the lower **E**.",
          "ok": [
           "E4"
          ],
          "hint": "It’s just right of the first two black keys.",
          "yes": "That’s home: **E**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "F#4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, E.",
          "yes": "**F♯**."
         },
         {
          "ask": "**Half step** up.",
          "ok": [
           "G4"
          ],
          "hint": "Take the very next key, black or white. Start from the last note, F♯.",
          "yes": "**G**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "A4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, G.",
          "yes": "**A**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "B4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, A.",
          "yes": "**B**."
         },
         {
          "ask": "**Half step** up.",
          "ok": [
           "C5"
          ],
          "hint": "Take the very next key, black or white. Start from the last note, B.",
          "yes": "**C**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "D5"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, C.",
          "yes": "**D**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "E5"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, D.",
          "yes": "And home again: **E**."
         }
        ],
        "done": "That’s **E natural minor**: E, F♯, G, A, B, C, D, E."
       }
      },
      {
       "h": "Your turn"
      },
      "Now build **C minor**. Start on middle C: whole, half, whole, whole, half, whole, whole.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "say": "Free piano. Say the pattern as you play."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "table": [
        [
         "Note",
         "C major",
         "C minor"
        ],
        [
         "1",
         "C",
         "C"
        ],
        [
         "2",
         "D",
         "D"
        ],
        [
         "3",
         "E",
         "**E♭**"
        ],
        [
         "4",
         "F",
         "F"
        ],
        [
         "5",
         "G",
         "G"
        ],
        [
         "6",
         "A",
         "**A♭**"
        ],
        [
         "7",
         "B",
         "**B♭**"
        ]
       ]
      },
      "Three notes are lower: 3, 6 and 7. The other four are the same."
     ]
    },
    {
     "h": "Two scales, one set of keys",
     "body": [
      "C major and A minor use exactly the same white keys. G major and E minor also share all their notes. So what’s the difference? **Home.**",
      {
       "hear": [
        {
         "t": "Home is C",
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
           "B3",
           1
          ],
          [
           "C4",
           2
          ]
         ],
         "bpm": 100,
         "say": "Notes: C, E, G, E, D, B, C. White keys only, and it comes to rest on C."
        },
        {
         "t": "Home is A",
         "seq": [
          [
           "A3",
           1
          ],
          [
           "C4",
           1
          ],
          [
           "E4",
           1
          ],
          [
           "C4",
           1
          ],
          [
           "B3",
           1
          ],
          [
           "G3",
           1
          ],
          [
           "A3",
           2
          ]
         ],
         "bpm": 100,
         "say": "Notes: A, C, E, C, B, G, A. White keys only, and it comes to rest on A."
        }
       ]
      },
      "Musicians call A minor the **relative minor** of C major. They’re like two families who share one house, but with a different person in charge."
     ]
    },
    {
     "h": "Now something lively",
     "body": [
      "“Korobeiniki” is a Russian folk song about traveling sellers. Its words come from a poem of 1861 by Nikolai Nekrasov. Some people sing it slowly. Others dance to it, and may play it faster and faster.",
      {
       "score": "M:4/4\nL:1/4\nK:Am\nB3/2 c/ d e|c A e d/c/|B3/2 c/ d e|c A A2|]",
       "alt": "Four bars of the folk song Korobeiniki on the treble staff, in A minor, without sharps or flats. Notes: B, C, D, E, C, A, E, D, C, B, C, D, E, C, A, A.",
       "cap": "“Korobeiniki”, first line, in A minor. Every note is a white key, and it comes home to A at the end.",
       "bpm": 132
      },
      "And here’s an old English Christmas song, “God Rest You Merry, Gentlemen”. It’s in E minor, and its words bring “comfort and joy”.",
      {
       "score": "M:4/4\nL:1/4\nK:Em\nE|E B B A|G F E D|E F G A|B3|]",
       "alt": "The first part of God Rest You Merry, Gentlemen on the treble staff, in E minor. Notes: E, E, B, B, A, G, F♯, E, D, E, F♯, G, A, B.",
       "cap": "The small sharp at the start of the line turns every F into F♯. The next lesson explains it.",
       "bpm": 144
      },
      "The opposite exists, too. The slow “Dead March” from Handel’s *Saul*, played at many funerals, is in a **major** key."
     ]
    },
    {
     "h": "So what makes music sound sad or happy?",
     "body": [
      "Try a small experiment. These two have the same notes, in the same order.",
      {
       "hear": [
        {
         "t": "Slow, low and soft",
         "seq": [
          [
           "B3",
           1.5,
           0.6
          ],
          [
           "C4",
           0.5,
           0.6
          ],
          [
           "D4",
           1,
           0.6
          ],
          [
           "E4",
           1,
           0.6
          ],
          [
           "C4",
           1,
           0.6
          ],
          [
           "A3",
           3,
           0.6
          ]
         ],
         "bpm": 50,
         "say": "The start of Korobeiniki, played slowly, softly, and an octave lower."
        },
        {
         "t": "Fast, high and strong",
         "seq": [
          [
           "B4",
           1.5,
           1.2
          ],
          [
           "C5",
           0.5,
           1.2
          ],
          [
           "D5",
           1,
           1.2
          ],
          [
           "E5",
           1,
           1.2
          ],
          [
           "C5",
           1,
           1.2
          ],
          [
           "A4",
           3,
           1.2
          ]
         ],
         "bpm": 160,
         "say": "The same notes, an octave higher, more than three times as fast, and louder."
        }
       ]
      },
      "Speed, loudness, height, rhythm, the words, and the memories that you bring all shape the mood. The scale is one color among many.",
      "**What has research found?** For a study published in 2022, people in a remote part of Papua New Guinea heard pairs of short chord patterns, and chose the one that made them happier. Groups who knew Western-style church songs mostly chose major. In the group with the least contact with such music, there was no strong sign of that. The scientists can’t rule out that a small part is shared by everyone. A 2021 study compared listeners in northwest Pakistan and in the UK. The link between major and happy, or minor and sad, depended on culture, too.",
      {
       "tip": "So if minor sounds sad to you, you’re not wrong. You’ve learned a musical language. Other people have learned other ones."
      }
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "In real pieces, the seventh note of a minor scale is often raised a half step, because it then leans toward home. In A minor, G becomes G♯. Listen:",
      {
       "hear": [
        {
         "t": "Natural minor",
         "seq": [
          [
           "E5",
           1
          ],
          [
           "F5",
           1
          ],
          [
           "G5",
           1
          ],
          [
           "A5",
           2
          ]
         ],
         "bpm": 90,
         "say": "Notes: E, F, G, A. The last step is a whole step."
        },
        {
         "t": "With G♯",
         "seq": [
          [
           "E5",
           1
          ],
          [
           "F5",
           1
          ],
          [
           "G#5",
           1
          ],
          [
           "A5",
           2
          ]
         ],
         "bpm": 90,
         "say": "Notes: E, F, G♯, A. The last step is a half step, and it pulls harder toward A."
        }
       ]
      },
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "“White keys from A to A are C major”",
         "The keys are the same, but home is A. Listen for where it rests"
        ],
        [
         "“Minor always has flats”",
         "A minor has none, and E minor has a sharp"
        ],
        [
         "“A slow song must be minor”",
         "Speed and scale are two different things. Check the third note"
        ]
       ]
      },
      {
       "terms": [
        "music-minor-scale"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u4-l3-x1",
     "after": 1,
     "type": "mcq",
     "q": "Listen to both. Which one is a **minor** scale?",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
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
         "Bb4",
         1
        ],
        [
         "C5",
         1
        ],
        [
         "D5",
         1
        ],
        [
         "E5",
         1
        ],
        [
         "F5",
         2
        ]
       ],
       "bpm": 132
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "F4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         "Ab4",
         1
        ],
        [
         "Bb4",
         1
        ],
        [
         "C5",
         1
        ],
        [
         "Db5",
         1
        ],
        [
         "Eb5",
         1
        ],
        [
         "F5",
         2
        ]
       ],
       "bpm": 132
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "The third note in Sound A is two whole steps above home, so the scale is major."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "The third note in Sound B is lower. It’s only a whole step and a half step above home."
      },
      {
       "t": "Neither",
       "why": "Listen to notes 1, 2 and 3 again. In one of the scales, the third note is lower."
      }
     ]
    },
    {
     "id": "m1u4-l3-x2",
     "after": 2,
     "type": "keys",
     "q": "Play the first **five** notes of D minor: whole, half, whole, whole.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "Press **D**.",
        "ok": [
         "D4"
        ],
        "hint": "It’s between the two black keys.",
        "yes": "That’s home: **D**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "E4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, D.",
        "yes": "**E**."
       },
       {
        "ask": "**Half step** up.",
        "ok": [
         "F4"
        ],
        "hint": "Take the very next key, black or white. Start from the last note, E.",
        "yes": "**F**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "G4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, F.",
        "yes": "**G**."
       },
       {
        "ask": "**Whole step** up.",
        "ok": [
         "A4"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, G.",
        "yes": "**A**."
       }
      ],
      "done": "D, E, F, G, A."
     },
     "why": "The five notes are D, E, F, G and A, all white. In D major, the third note would be F♯."
    },
    {
     "id": "m1u4-l3-x3",
     "after": 2,
     "type": "sort",
     "q": "Where are the **half steps**? Sort each pair of notes by the scale that has a half step there.",
     "buckets": [
      "Major scale",
      "Natural minor scale"
     ],
     "items": [
      {
       "t": "Between notes 3 and 4",
       "b": 0,
       "why": "In C major, for example, notes 3 and 4 are E and F."
      },
      {
       "t": "Between notes 2 and 3",
       "b": 1,
       "why": "In A minor, for example, notes 2 and 3 are B and C."
      },
      {
       "t": "Between notes 7 and 8",
       "b": 0,
       "why": "In C major, for example, notes 7 and 8 are B and C."
      },
      {
       "t": "Between notes 5 and 6",
       "b": 1,
       "why": "In A minor, for example, notes 5 and 6 are E and F."
      }
     ]
    },
    {
     "id": "m1u4-l3-x4",
     "after": 3,
     "type": "mcq",
     "q": "C major and A minor use the same seven notes. How can you tell which one a tune is in?",
     "options": [
      {
       "t": "Listen for the note where it comes to rest",
       "ok": true,
       "why": "If the tune feels at home on C, it’s in C major. If it feels at home on A, it’s in A minor."
      },
      {
       "t": "Check if the tune is slow",
       "why": "A tune can be slow or fast in either scale."
      },
      {
       "t": "Count the black keys",
       "why": "Neither of these scales uses any black keys, so you can’t tell them apart this way."
      },
      {
       "t": "See if the tune starts high",
       "why": "A tune in any key can start high or low."
      }
     ]
    },
    {
     "id": "m1u4-l3-x5",
     "after": 4,
     "type": "keys",
     "q": "Play the start of “Korobeiniki”: **B, C, D, E, C, A**.",
     "piano": {
      "from": "A4",
      "to": "A5",
      "steps": [
       {
        "ask": "**B**, the second white key.",
        "ok": [
         "B4"
        ],
        "hint": "It’s the second white key from the left on this piano.",
        "yes": "B."
       },
       {
        "ask": "Up a half step to **C**.",
        "ok": [
         "C5"
        ],
        "hint": "The white key right after B.",
        "yes": "C."
       },
       {
        "ask": "Up to **D**.",
        "ok": [
         "D5"
        ],
        "hint": "D is between the two black keys.",
        "yes": "D."
       },
       {
        "ask": "Up to **E**.",
        "ok": [
         "E5"
        ],
        "hint": "E is just right of the two black keys.",
        "yes": "E."
       },
       {
        "ask": "Down to **C**.",
        "ok": [
         "C5"
        ],
        "hint": "C is just left of the two black keys.",
        "yes": "C."
       },
       {
        "ask": "And home to **A**.",
        "ok": [
         "A4"
        ],
        "hint": "It’s the first white key on the left.",
        "yes": "A."
       }
      ],
      "done": "That’s how it begins. Try it faster!"
     },
     "why": "All six notes belong to A minor, and the last one, A, is the home note."
    },
    {
     "id": "m1u4-l3-x6",
     "after": 5,
     "type": "spot",
     "q": "Imagine a post online about major and minor. Tap the claims that go **too far**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "Many Western listeners connect minor with sadness.",
       "flag": false,
       "why": "This is a well-known habit, and the word “many” is careful enough."
      },
      " ",
      {
       "t": "So everyone in the world hears minor as sad.",
       "flag": true,
       "why": "Studies outside Western musical culture don’t support this claim."
      },
      " ",
      {
       "t": "Speed and loudness change the mood, too.",
       "flag": false,
       "why": "This is true. The same notes can sound calm or lively, depending on speed and loudness."
      },
      " ",
      {
       "t": "A joyful song can’t be in minor.",
       "flag": true,
       "why": "There are many joyful songs in minor. “God Rest You Merry, Gentlemen” is one of them."
      },
      " ",
      {
       "t": "If a tune is in minor, the composer must have been unhappy.",
       "flag": true,
       "why": "A scale tells us which notes the composer used, but nothing about the composer’s life."
      }
     ]
    },
    {
     "id": "m1u4-l3-x7",
     "after": 6,
     "type": "explain",
     "q": "A friend says: “I hate minor. It’s only for funerals.” What would you play for them, and what would you say?",
     "model": "I’d play “Korobeiniki” at full speed, because it’s in A minor and people dance to it. Then I’d say that minor is a pattern of steps. Speed, rhythm, loudness and our own musical habits also decide how it feels.",
     "points": [
      "A lively tune in minor",
      "Minor is a pattern of steps, not a feeling",
      "Something else that changes the mood, such as speed or habit"
     ]
    }
   ],
   "apply": {
    "intro": "Be a mood detective for a day.",
    "tasks": [
     {
      "t": "Same notes, new mood",
      "how": [
       "Play the first notes of “Korobeiniki” or your own small tune in A minor.",
       "Play it slowly and softly. Then play it fast and with a bounce.",
       "Without sound: tap the rhythm in both ways, and watch how your hands move."
      ],
      "write": "Slow, it felt … Fast, it felt…"
     },
     {
      "t": "Ask someone else",
      "how": [
       "Play the two versions from “One tune, two versions” for a friend or family member.",
       "Ask for one word for each. Don’t suggest any.",
       "Compare their words with yours."
      ],
      "write": "Their words: … My words: … What surprised me…"
     }
    ],
    "proof": "Two words for the same notes, from you or from someone else."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Minor Scales, Scale Degrees, and Key Signatures” (natural minor)",
     "note": "It also explains the other kinds of minor."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Minor Scales, Scale Degrees, and Key Signatures",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/minor-scales/"
    },
    {
     "t": "Smit and others (2022), PLOS ONE: Emotional responses in Papua New Guinea show negligible evidence for a universal effect of major versus minor music",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9242494/"
    },
    {
     "t": "Athanasopoulos and others (2021), PLOS ONE: Harmonic organisation conveys both universal and culture-specific cues for emotional expression in music",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7806179/"
    },
    {
     "t": "A-pesni songbook (in Russian): “Korobushka”, words, printed melody and history",
     "url": "http://a-pesni.org/popular20/ojpolna.htm"
    },
    {
     "t": "Discipleship Ministries, History of Hymns: “God Rest You Merry, Gentlemen”",
     "url": "https://www.umcdiscipleship.org/articles/history-of-hymns-god-rest-you-merry-gentleman"
    },
    {
     "t": "mfiles: Handel, Dead March from Saul (score in C major)",
     "url": "https://www.mfiles.co.uk/scores/handel-dead-march-from-saul.htm"
    }
   ]
  },
  {
   "id": "m1u4-l4",
   "title": "Key signatures",
   "minutes": 45,
   "goals": [
    "Read a key signature with up to three sharps or three flats",
    "Find the home note of a major key from its signature",
    "Explain why one signature can mean major or minor"
   ],
   "hook": {
    "q": "A tune in D major uses F♯ and C♯ again and again. Writing a sharp beside every one of them gets crowded. What do you think writers of music do?",
    "options": [
     "They leave the sharps out, and you guess",
     "They print those notes in another color",
     "They write the sharps once, at the start of the line"
    ],
    "answer": 2,
    "reveal": "**Once, at the start of each line.** It’s a promise: “from here on, play every F and every C as a sharp.” That small group of signs saves a lot of ink, and your eyes get a clean page."
   },
   "learn": [
    {
     "h": "One tune, written two ways",
     "body": [
      {
       "lead": "Play both lines. Do you hear a difference?"
      },
      {
       "score": "M:4/4\nL:1/4\nK:C\nD ^F A ^F|E ^C D2|]",
       "alt": "A short tune with a sharp sign beside each F and C. Notes: D, F♯, A, F♯, E, C♯, D.",
       "cap": "Every sharp is written beside its note.",
       "bpm": 96
      },
      {
       "score": "M:4/4\nL:1/4\nK:D\nD F A F|E C D2|]",
       "alt": "The same tune. Two sharp signs stand at the start of the line, and there are none beside the notes. Notes: D, F♯, A, F♯, E, C♯, D.",
       "cap": "The sharps are written once, right after the clef.",
       "bpm": 96
      },
      "They sound exactly the same. The signs at the start are the **[[music-key-signature|key signature]]**. It comes after the clef and before the time signature, and it’s repeated on every new line."
     ]
    },
    {
     "h": "What the promise covers",
     "body": [
      "A sharp on the F line doesn’t mean only that one F. It means **every F**, high or low, until the piece ends or the signature changes.",
      {
       "score": "M:4/4\nL:1/4\nK:G\nF G f g|f2 g2|]",
       "alt": "A line with one sharp at the start, on the F line. The tune has a low F and high Fs. Notes: F♯, G, F♯, G, F♯, G.",
       "cap": "One sharp in the signature, and both the low F and the high F become F♯.",
       "bpm": 90
      },
      "If the writer wants a plain F for a moment, a [[music-natural|natural sign]] (♮) goes beside the note. It works until the end of that bar. Then the promise is back. It’s like a friend who always takes sugar, and says “no sugar today, thanks”. Tomorrow, everything is as usual."
     ]
    },
    {
     "h": "Sharps: G, D and A major",
     "body": [
      "You’ve built G and D major with your fingers, so you already know their signatures. A major follows the same pattern.",
      {
       "score": "M:4/4\nL:1/4\nK:G\nG A B c|d e f g|]",
       "alt": "The G major scale with one sharp in the key signature. Notes: G, A, B, C, D, E, F♯, G.",
       "cap": "**G major:** one sharp, F♯.",
       "bpm": 120
      },
      {
       "score": "M:4/4\nL:1/4\nK:D\nD E F G|A B c d|]",
       "alt": "The D major scale with two sharps in the key signature. Notes: D, E, F♯, G, A, B, C♯, D.",
       "cap": "**D major:** two sharps, F♯ and C♯.",
       "bpm": 120
      },
      {
       "score": "M:4/4\nL:1/4\nK:A\nA B c d|e f g a|]",
       "alt": "The A major scale with three sharps in the key signature. Notes: A, B, C♯, D, E, F♯, G♯, A.",
       "cap": "**A major:** three sharps, F♯, C♯ and G♯.",
       "bpm": 120
      },
      "Look at how the family grows. G major has F♯. D major keeps it and adds C♯. A major keeps both and adds G♯. Nothing is thrown away, so the sharps always appear in the same order: F♯, C♯, G♯. And “one sharp” is always F♯."
     ]
    },
    {
     "h": "Flats: F, B♭ and E♭ major",
     "body": [
      {
       "score": "M:4/4\nL:1/4\nK:F\nF G A B|c d e f|]",
       "alt": "The F major scale with one flat in the key signature. Notes: F, G, A, B♭, C, D, E, F.",
       "cap": "**F major:** one flat, B♭.",
       "bpm": 120
      },
      {
       "score": "M:4/4\nL:1/4\nK:Bb\nB, C D E|F G A B|]",
       "alt": "The B♭ major scale with two flats in the key signature. Notes: B♭, C, D, E♭, F, G, A, B♭.",
       "cap": "**B♭ major:** two flats, B♭ and E♭.",
       "bpm": 120
      },
      {
       "score": "M:4/4\nL:1/4\nK:Eb\nE F G A|B c d e|]",
       "alt": "The E♭ major scale with three flats in the key signature. Notes: E♭, F, G, A♭, B♭, C, D, E♭.",
       "cap": "**E♭ major:** three flats, B♭, E♭ and A♭.",
       "bpm": 120
      },
      "Flats have a fixed order, too: B♭, then E♭, then A♭. Again, each new key keeps the old flats and adds one. You won’t see sharps and flats mixed in these signatures.",
      "Now try one with your fingers. It starts on a black key, and that’s perfectly normal:",
      {
       "piano": {
        "from": "A3",
        "to": "C5",
        "start": "A3",
        "steps": [
         {
          "ask": "Press the lowest **B♭**, the first black key.",
          "ok": [
           "Bb3"
          ],
          "hint": "It’s the black key furthest to the left.",
          "yes": "That’s home: **B♭**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "C4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, B♭.",
          "yes": "**C**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "D4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, C.",
          "yes": "**D**."
         },
         {
          "ask": "**Half step** up.",
          "ok": [
           "Eb4"
          ],
          "hint": "Take the very next key, black or white. Start from the last note, D.",
          "yes": "**E♭**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "F4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, E♭.",
          "yes": "**F**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "G4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, F.",
          "yes": "**G**."
         },
         {
          "ask": "**Whole step** up.",
          "ok": [
           "A4"
          ],
          "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, G.",
          "yes": "**A**."
         },
         {
          "ask": "**Half step** up.",
          "ok": [
           "Bb4"
          ],
          "hint": "Take the very next key, black or white. Start from the last note, A.",
          "yes": "And home again: **B♭**."
         }
        ],
        "done": "B♭ major, with two flats: B♭ and E♭."
       }
      }
     ]
    },
    {
     "h": "Two shortcuts, and no list to memorize",
     "body": [
      "You can always work out a signature from the pattern of steps. But when you’re reading, these save time:",
      {
       "key": "**Sharps:** go up a **half step** from the **last sharp**. That’s the major home note."
      },
      {
       "key": "**Flats:** the **second-to-last flat** is the major home note. (Only one flat? Then it’s F major.)"
      },
      {
       "h": "Your turn"
      },
      "Three sharps: the last one is G♯. What’s a half step above it? And two flats: B♭ and E♭. Which is second to last?",
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "A half step above G♯ is **A**, so three sharps is A major.",
        "The second-to-last flat is **B♭**, so two flats is B♭ major."
       ]
      },
      {
       "table": [
        [
         "Signature",
         "Major key",
         "Relative minor"
        ],
        [
         "none",
         "C",
         "A"
        ],
        [
         "1 sharp",
         "G",
         "E"
        ],
        [
         "2 sharps",
         "D",
         "B"
        ],
        [
         "3 sharps",
         "A",
         "F♯"
        ],
        [
         "1 flat",
         "F",
         "D"
        ],
        [
         "2 flats",
         "B♭",
         "G"
        ],
        [
         "3 flats",
         "E♭",
         "C"
        ]
       ]
      },
      "Come back to this table whenever you like. Nobody learns it in a day, and reading real tunes will teach it to you."
     ]
    },
    {
     "h": "Major or minor?",
     "body": [
      "Each signature belongs to two keys: a major one and its relative minor. Both of these lines have one sharp. Listen to where each one rests.",
      {
       "score": "M:4/4\nL:1/4\nK:G\nG B d B|A F G2|]",
       "alt": "A short tune with one sharp in the signature. Notes: G, B, D, B, A, F♯, G. The last note is G.",
       "cap": "It ends on G: **G major**.",
       "bpm": 100
      },
      {
       "score": "M:4/4\nL:1/4\nK:Em\nE G B G|F D E2|]",
       "alt": "A short tune with one sharp in the signature. Notes: E, G, B, G, F♯, D, E. The last note is E.",
       "cap": "It ends on E: **E minor**.",
       "bpm": 100
      },
      "The minor home is three half steps below the major one. From G, go down three: F♯, F, **E**. Then look at the **last note** of the tune, and listen. Most tunes in this system end at home, though not all of them.",
      "So when you open a new piece, take three short looks before you play: the **signature** (which notes change?), the **last note** (where’s home?), and the **first bar** (where do my fingers begin?). Ten calm seconds there save a lot of wrong notes later."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "You’ll see key signatures in songbooks, piano music, choir scores and music apps. Not all written music has one. Some traditions and some modern pieces work in other ways.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Playing the first few sharps, and then forgetting",
         "Before you start, touch the black keys that you’ll need"
        ],
        [
         "Changing only the F on the top line",
         "The signature is for every F, in every octave"
        ],
        [
         "“One sharp means G major”",
         "Or E minor. Check the last note"
        ],
        [
         "Mixing up the two signatures",
         "The key signature shows sharps or flats. The time signature shows numbers"
        ]
       ]
      },
      {
       "terms": [
        "music-key-signature"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u4-l4-x1",
     "after": 1,
     "type": "keys",
     "q": "Play this line, and keep the promise of the key signature.",
     "score": "M:4/4\nL:1/4\nK:G\nd e f g|]",
     "scoreAlt": "One sharp at the start of the line, on the F line. Then four quarter notes going up from D on the fourth line: D, E, the note on the F line, and G.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press the first note, the higher **D**.",
        "ok": [
         "D5"
        ],
        "hint": "Find the second group of two black keys. D is between them.",
        "yes": "D."
       },
       {
        "ask": "The second note.",
        "ok": [
         "E5"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, D.",
        "yes": "**E**."
       },
       {
        "ask": "The third note. Look at the signature!",
        "ok": [
         "F#5"
        ],
        "hint": "Leave out one key, black or white, and take the one after it. Start from the last note, E.",
        "yes": "**F♯**."
       },
       {
        "ask": "The last note.",
        "ok": [
         "G5"
        ],
        "hint": "Take the very next key, black or white. Start from the last note, F♯.",
        "yes": "**G**."
       }
      ],
      "done": "D, E, F♯, G."
     },
     "why": "The sharp in the key signature is on the F line, so you play F♯ for the third note."
    },
    {
     "id": "m1u4-l4-x2",
     "after": 4,
     "type": "mcq",
     "q": "Which **major** key has this signature?",
     "score": "M:4/4\nL:1/4\nK:D\nz4|]",
     "scoreAlt": "An empty bar with two sharps in the key signature, F♯ and C♯.",
     "options": [
      {
       "t": "G major",
       "why": "G major has only one sharp, and there are two here."
      },
      {
       "t": "D major",
       "ok": true,
       "why": "The last sharp is C♯, and a half step above it is D."
      },
      {
       "t": "A major",
       "why": "A major has three sharps, and there are only two here."
      },
      {
       "t": "B♭ major",
       "why": "B♭ major has two flats, and here you see two sharps."
      }
     ]
    },
    {
     "id": "m1u4-l4-x3",
     "after": 4,
     "type": "mcq",
     "q": "And which **major** key has this one?",
     "score": "M:4/4\nL:1/4\nK:Eb\nz4|]",
     "scoreAlt": "An empty bar with three flats in the key signature: B♭, E♭ and A♭.",
     "options": [
      {
       "t": "F major",
       "why": "F major has only one flat, and there are three here."
      },
      {
       "t": "B♭ major",
       "why": "B♭ major has two flats, and there are three here."
      },
      {
       "t": "E♭ major",
       "ok": true,
       "why": "The second-to-last flat is E♭, and that’s the name of the key."
      },
      {
       "t": "A major",
       "why": "A major has three sharps, and here you see three flats."
      }
     ]
    },
    {
     "id": "m1u4-l4-x4",
     "after": 4,
     "type": "match",
     "q": "Match each major key with its signature.",
     "pairs": [
      [
       "C major",
       "No sharps or flats",
       "If you start on C, the white keys fit the major pattern without any changes."
      ],
      [
       "G major",
       "F♯",
       "The step from E has to be a whole step, so it goes to F♯."
      ],
      [
       "F major",
       "B♭",
       "Note 4 has to be a half step above A, so it’s B♭."
      ],
      [
       "A major",
       "F♯, C♯, G♯",
       "The last sharp is G♯, and a half step above it is A."
      ],
      [
       "B♭ major",
       "B♭, E♭",
       "The second-to-last flat is B♭, and that’s the name of the key."
      ]
     ]
    },
    {
     "id": "m1u4-l4-x5",
     "after": 5,
     "type": "mcq",
     "q": "A tune has **one flat** in the signature, and it ends and rests on **D**. Which key is the best guess?",
     "options": [
      {
       "t": "F major",
       "why": "F major does have one flat, but then the tune would probably come to rest on F."
      },
      {
       "t": "D minor",
       "ok": true,
       "why": "D is three half steps below F, so D minor has the same signature as F major."
      },
      {
       "t": "D major",
       "why": "D major has two sharps, not one flat."
      },
      {
       "t": "B♭ major",
       "why": "B♭ major has two flats, and this tune has only one."
      }
     ]
    },
    {
     "id": "m1u4-l4-x6",
     "after": 5,
     "type": "number",
     "q": "A line has the signature of A major. The notes are **A, B, C, D, E, F, G, A**, with no other signs. How many of these eight notes do you play as **sharps**?",
     "answer": 3,
     "tol": 0,
     "unit": "notes",
     "why": "A major has F♯, C♯ and G♯. Each of these letters comes once in the line, so you play three sharps.",
     "wrongs": [
      {
       "v": 0,
       "why": "There are no signs beside the notes, but you still have to follow the key signature."
      },
      {
       "v": 2,
       "why": "With two sharps, you’d be in D major. A major also has G♯."
      },
      {
       "v": 8,
       "why": "Only F, C and G become sharps. You play A, B, D and E as they are."
      }
     ],
     "hint2": "Work it out from A with the pattern: whole, whole, half, whole, whole, whole, half."
    },
    {
     "id": "m1u4-l4-x7",
     "after": 6,
     "type": "order",
     "q": "You open a new piece. Put these in a sensible order before you play.",
     "items": [
      {
       "t": "Look at the key signature",
       "why": "The key signature tells you which notes change."
      },
      {
       "t": "Work out the major key and its relative minor",
       "why": "Each signature fits two keys, one major and one minor."
      },
      {
       "t": "Look at the last note to choose between them",
       "why": "Tunes often end on the home note, so the last note helps you to choose."
      },
      {
       "t": "Touch the black keys that you’ll need, then start",
       "why": "If you’ve touched the black keys first, your fingers will know where to go."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Read some real signatures.",
    "tasks": [
     {
      "t": "Signature hunt",
      "how": [
       "Find two or three pieces of sheet music: a songbook, a hymn book, a school book, or a free online library such as Mutopia or IMSLP.",
       "For each, count the sharps or flats at the start.",
       "Use the shortcut to find the major key, then check the last note."
      ],
      "write": "Piece 1: … sharps/flats, so … major or … minor. Its last note is…"
     },
     {
      "t": "Promise practice",
      "how": [
       "Play G major on the on-screen piano, up and then down.",
       "Then play the notes in any order you like, but always F♯ and never F.",
       "Did your finger go to F? Smile, and go on."
      ],
      "write": "My finger forgot the F♯ … times."
     }
    ],
    "proof": "One piece, its signature and your best guess at its key."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Major Scales, Scale Degrees, and Key Signatures” (the part on key signatures)",
     "note": "It shows all the signatures, up to seven sharps and seven flats."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Fundamentals (contents)",
     "url": "https://viva.pressbooks.pub/openmusictheory/part/fundamentals/"
    },
    {
     "t": "Open Music Theory, version 2: Minor Scales, Scale Degrees, and Key Signatures",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/minor-scales/"
    },
    {
     "t": "University of Edinburgh: Fundamentals of Music Theory (open textbook)",
     "url": "https://open.ed.ac.uk/fundamentals-of-music-theory-open-textbook/"
    },
    {
     "t": "The Open University, OpenLearn: Introduction to music theory 2, Pitch and notation",
     "url": "https://www.open.edu/openlearn/history-the-arts/introduction-music-theory-2-pitch-and-notation/content-section-5"
    }
   ]
  },
  {
   "id": "m1u4-l5",
   "title": "Intervals",
   "minutes": 50,
   "goals": [
    "Name the distance between two notes by counting letters",
    "Tell a major third from a minor third",
    "Recognize a few intervals by their sound and by their look on the staff"
   ],
   "hook": {
    "q": "From C up to G, you press C, D, E, F and G. What do musicians call the distance from C to G?",
    "options": [
     "A fourth, because you move four times",
     "A fifth, because you count five letters",
     "A seventh, because it’s seven half steps"
    ],
    "answer": 1,
    "reveal": "**A fifth.** All three answers count something real! But musicians count the letter names, and they include both ends: C, D, E, F, G. That’s five. You’ve used this way of counting before: from C to C is eight, an octave."
   },
   "learn": [
    {
     "h": "Count the letters",
     "body": [
      {
       "lead": "Put a finger on C and call it “one”. Then count white keys on your way up."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "names": true,
        "steps": [
         {
          "ask": "Press **C**. That’s number 1.",
          "ok": [
           "C4"
          ],
          "hint": "It’s the first key on the left.",
          "yes": "One."
         },
         {
          "ask": "Press the note that’s a **third** above C.",
          "ok": [
           "E4"
          ],
          "hint": "Count the letters, with both ends: C is 1. D is 2, and the next one is 3.",
          "yes": "C, D, **E**: a third."
         },
         {
          "ask": "Now a **fifth** above C.",
          "ok": [
           "G4"
          ],
          "hint": "Count the letters, with both ends: C is 1. Go on to 5.",
          "yes": "C, D, E, F, **G**: a fifth."
         },
         {
          "ask": "And an **octave** above C.",
          "ok": [
           "C5"
          ],
          "hint": "Count the letters, with both ends: C is 1. Go on to 8.",
          "yes": "Eight letters: an octave."
         }
        ],
        "done": "You’ve just named three intervals."
       }
      },
      "The distance between two notes is called an **[[music-interval|interval]]**. Its number is the count of letters, with both ends.",
      {
       "key": "**Interval number:** count the letters from the lower note to the upper one, and include both."
      },
      "The names are second, third, fourth, fifth, sixth, seventh and octave."
     ]
    },
    {
     "h": "See it on the staff",
     "body": [
      "On the staff, you can often see an interval without naming the notes. Count lines and spaces, again with both ends.",
      {
       "score": "M:4/4\nL:1/2\nK:C\n[CD] [CE]|[CF] [CG]|[CA] [CB]|[Cc]2|]",
       "alt": "Seven pairs of notes on the treble staff. The lower note is always C. The upper notes are D, E, F, G, A, B and the higher C.",
       "cap": "From left to right: a second, third, fourth, fifth, sixth, seventh and octave.",
       "bpm": 70
      },
      {
       "list": [
        "A **second** goes from a line to the very next space, or from a space to the next line.",
        "A **third** goes from a line to the next line, or from a space to the next space.",
        "A **fifth** also goes from line to line or from space to space, but it jumps over one."
       ]
      },
      "Odd numbers (3, 5, 7) are on two lines or on two spaces. Even numbers (2, 4, 6, 8) are on one line and one space."
     ]
    },
    {
     "h": "Hear their colors",
     "body": [
      "Each interval has its own sound. Listen to one after another, first as two notes, and then together.",
      {
       "hear": [
        {
         "t": "Second",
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
           [
            "C4",
            "D4"
           ],
           2
          ]
         ],
         "bpm": 70,
         "say": "Notes: C, D, and then both together. The two notes are close, and together they rub."
        },
        {
         "t": "Third",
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
           [
            "C4",
            "E4"
           ],
           2
          ]
         ],
         "bpm": 70,
         "say": "Notes: C, E, and then both together. Two notes that blend softly."
        },
        {
         "t": "Fifth",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           [
            "C4",
            "G4"
           ],
           2
          ]
         ],
         "bpm": 70,
         "say": "Notes: C, G, and then both together. Wide and open."
        },
        {
         "t": "Octave",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "C5",
           1
          ],
          [
           [
            "C4",
            "C5"
           ],
           2
          ]
         ],
         "bpm": 70,
         "say": "Notes: C, C, and then both together. So alike that they almost become one."
        }
       ]
      },
      "The words under each button are only suggestions. Yours may be better. Some people think of colors, textures or places. Whatever helps you to know the sound again is right."
     ]
    },
    {
     "h": "Thirds come in two sizes",
     "body": [
      "Here’s something curious. C to E is a third, and D to F is a third. But count the half steps: from C to E there are **4**, and from D to F only **3**. The narrow place E–F makes the difference.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "Press **C**.",
          "ok": [
           "C4"
          ],
          "hint": "It’s the first key on the left.",
          "yes": "C."
         },
         {
          "ask": "Go up **4 half steps**: a major third.",
          "ok": [
           "E4"
          ],
          "hint": "Count each move, black keys too: C♯, D, D♯, and one more.",
          "yes": "C to **E**: a **major third**."
         },
         {
          "ask": "Press **C** again.",
          "ok": [
           "C4"
          ],
          "hint": "It’s the first key on the left.",
          "yes": "C."
         },
         {
          "ask": "Go up **3 half steps**: a minor third.",
          "ok": [
           "D#4"
          ],
          "hint": "Count each move, black keys too: C♯, D, and one more.",
          "yes": "C to **E♭**: a **minor third**."
         }
        ],
        "done": "One key smaller, and a different color."
       }
      },
      {
       "hear": [
        {
         "t": "Major third",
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
           [
            "C4",
            "E4"
           ],
           2
          ]
         ],
         "bpm": 70,
         "say": "Notes: C, E, and then both together. 4 half steps."
        },
        {
         "t": "Minor third",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "Eb4",
           1
          ],
          [
           [
            "C4",
            "Eb4"
           ],
           2
          ]
         ],
         "bpm": 70,
         "say": "Notes: C, E♭, and then both together. 3 half steps."
        }
       ]
      },
      "So an interval’s full name has two parts: a **number** (third) and a **size** (major or minor). Major means the larger one, and minor means the smaller one. You know this pair already: the third note is what you heard change between C major and C minor."
     ]
    },
    {
     "h": "The whole family",
     "body": [
      "Seconds, thirds, sixths and sevenths come in major and minor. Fourths, fifths and octaves have one usual size, which is called **perfect**. That’s an old name. It isn’t a grade.",
      {
       "table": [
        [
         "Interval",
         "Half steps",
         "From C"
        ],
        [
         "minor 2nd",
         "1",
         "D♭"
        ],
        [
         "major 2nd",
         "2",
         "D"
        ],
        [
         "minor 3rd",
         "3",
         "E♭"
        ],
        [
         "major 3rd",
         "4",
         "E"
        ],
        [
         "perfect 4th",
         "5",
         "F"
        ],
        [
         "perfect 5th",
         "7",
         "G"
        ],
        [
         "minor 6th",
         "8",
         "A♭"
        ],
        [
         "major 6th",
         "9",
         "A"
        ],
        [
         "minor 7th",
         "10",
         "B♭"
        ],
        [
         "major 7th",
         "11",
         "B"
        ],
        [
         "perfect octave",
         "12",
         "C"
        ]
       ]
      },
      "Is there anything between the fourth and the fifth? Yes: 6 half steps, such as from F up to B. It has its own names and a very tense sound to many ears. For now, just know that it’s there.",
      {
       "tip": "You don’t need to learn this table by heart. Use it like a map. Seconds, thirds and fifths are the ones that you’ll meet most in this course."
      }
     ]
    },
    {
     "h": "Your turn: name it in two moves",
     "body": [
      "First count the letters. Then count the half steps, and look in the table. Try these: **E up to G · G up to D · F up to A**.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "names": true,
        "say": "Press the pairs here, and count."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "**E to G:** 3 letters, 3 half steps. A minor third.",
        "**G to D:** 5 letters, 7 half steps. A perfect fifth.",
        "**F to A:** 3 letters, 4 half steps. A major third."
       ]
      },
      "If your number was one too small, you probably left out the first note. It’s the most common slip, even for people who’ve played for years."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Intervals are the building blocks of tunes and of chords. Singers use them to find the next note. Guitar players see them as shapes on the neck.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Counting the moves: C to E = “2”",
         "Count letters with both ends: C, D, E = 3"
        ],
        [
         "Thinking that “major” means happy or important",
         "Here it only means the larger of two sizes"
        ],
        [
         "C to E♭ = C to D♯?",
         "Same keys, same sound. But C to E♭ is written as a third, and C to D♯ as a kind of second. Trust the letters"
        ],
        [
         "“Perfect” = the best one",
         "It’s only a name for fourths, fifths and octaves of the usual size"
        ]
       ]
      },
      {
       "terms": [
        "music-interval"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u4-l5-x1",
     "after": 0,
     "type": "keys",
     "q": "Find these intervals above **D**. Use white keys only.",
     "piano": {
      "from": "C4",
      "to": "D5",
      "steps": [
       {
        "ask": "Press the lower **D**.",
        "ok": [
         "D4"
        ],
        "hint": "It’s between the first two black keys.",
        "yes": "D is number 1."
       },
       {
        "ask": "A **third** above D.",
        "ok": [
         "F4"
        ],
        "hint": "Count letters with both ends: D, E, …",
        "yes": "D, E, **F**."
       },
       {
        "ask": "A **fifth** above D.",
        "ok": [
         "A4"
        ],
        "hint": "Count letters with both ends: D, E, F, G, …",
        "yes": "D, E, F, G, **A**."
       },
       {
        "ask": "An **octave** above D.",
        "ok": [
         "D5"
        ],
        "hint": "It’s the next D up.",
        "yes": "**D** again."
       }
      ],
      "done": "All three."
     },
     "why": "Count the letters, including the first one. From D, F is number 3, A is number 5 and the next D is number 8."
    },
    {
     "id": "m1u4-l5-x2",
     "after": 1,
     "type": "mcq",
     "q": "Which interval is this?",
     "score": "M:4/4\nL:1/2\nK:C\nF c|]",
     "scoreAlt": "Two half notes on the treble staff. The first is in the lowest space, F. The second is in the third space, C.",
     "options": [
      {
       "t": "A third",
       "why": "The first note is in the first space. A third would only reach the second space."
      },
      {
       "t": "A fourth",
       "why": "Count the notes at both ends too: F, G, A, B, C."
      },
      {
       "t": "A fifth",
       "ok": true,
       "why": "From F to C, you count five letters: F, G, A, B, C."
      },
      {
       "t": "A sixth",
       "why": "A sixth would go from F to D, one place higher."
      }
     ]
    },
    {
     "id": "m1u4-l5-x3",
     "after": 2,
     "type": "mcq",
     "q": "You’ll hear a **second** and a **fifth**. Which one is the fifth?",
     "hear": [
      {
       "t": "Sound A",
       "seq": [
        [
         "F4",
         1
        ],
        [
         "C5",
         1
        ],
        [
         [
          "F4",
          "C5"
         ],
         2
        ]
       ],
       "bpm": 70
      },
      {
       "t": "Sound B",
       "seq": [
        [
         "F4",
         1
        ],
        [
         "G4",
         1
        ],
        [
         [
          "F4",
          "G4"
         ],
         2
        ]
       ],
       "bpm": 70
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "ok": true,
       "why": "Sound A goes from F up to C, so its notes are further apart."
      },
      {
       "t": "Sound B",
       "why": "F and G are neighbors, and they rub when they sound together."
      },
      {
       "t": "They’re the same size",
       "why": "Listen to how far the second note jumps. In one sound, it jumps much further."
      }
     ]
    },
    {
     "id": "m1u4-l5-x4",
     "after": 3,
     "type": "sort",
     "q": "Major third (4 half steps) or minor third (3 half steps)? Use a piano if you like.",
     "buckets": [
      "Major third",
      "Minor third"
     ],
     "items": [
      {
       "t": "C to E",
       "b": 0,
       "why": "From C to E, you go up 4 half steps, or two whole steps."
      },
      {
       "t": "D to F",
       "b": 1,
       "why": "From D to F, there are only 3 half steps, because E to F is just a half step."
      },
      {
       "t": "F to A",
       "b": 0,
       "why": "From F to A, you go up 4 half steps, or two whole steps."
      },
      {
       "t": "A to C",
       "b": 1,
       "why": "From A to C, there are only 3 half steps, because B to C is just a half step."
      },
      {
       "t": "G to B",
       "b": 0,
       "why": "From G to B, you go up 4 half steps, or two whole steps."
      },
      {
       "t": "E to G",
       "b": 1,
       "why": "From E to G, there are only 3 half steps, because E to F is just a half step."
      }
     ]
    },
    {
     "id": "m1u4-l5-x5",
     "after": 4,
     "type": "number",
     "q": "How many **half steps** are in a perfect fifth, for example from C to G?",
     "answer": 7,
     "tol": 0,
     "unit": "half steps",
     "why": "Start on C and count the moves to C♯, D, D♯, E, F, F♯ and G. There are seven.",
     "wrongs": [
      {
       "v": 5,
       "why": "A fifth has 5 letters, but you need to count the half steps. A perfect fourth has 5 half steps."
      },
      {
       "v": 4,
       "why": "You counted 4 moves on the white keys. Count the black keys as well."
      },
      {
       "v": 8,
       "why": "You may have counted C itself. Count only the moves."
      }
     ],
     "hint2": "Walk up from C on the piano, one key at a time, and count each move."
    },
    {
     "id": "m1u4-l5-x6",
     "after": 4,
     "type": "match",
     "q": "Match each pair of notes with its interval.",
     "pairs": [
      [
       "C to D",
       "Major second",
       "You count 2 letters, C and D, and the notes are 2 half steps apart."
      ],
      [
       "B to C",
       "Minor second",
       "You count 2 letters, B and C, and the notes are only 1 half step apart."
      ],
      [
       "C to F",
       "Perfect fourth",
       "You count 4 letters, from C to F, and the notes are 5 half steps apart."
      ],
      [
       "C to A",
       "Major sixth",
       "You count 6 letters, from C to A, and the notes are 9 half steps apart."
      ],
      [
       "A to the next A",
       "Perfect octave",
       "You count 8 letters, from A to the next A, and the notes are 12 half steps apart."
      ]
     ]
    },
    {
     "id": "m1u4-l5-x7",
     "after": 5,
     "type": "spot",
     "q": "Look at these sentences about intervals. Tap the ones that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "From G to B is a third.",
       "flag": false,
       "why": "You count three letters from G to B: G, A, B."
      },
      " ",
      {
       "t": "From E to F is a first, because you move once.",
       "flag": true,
       "why": "You have to count the notes at both ends, E and F, so it’s a second."
      },
      " ",
      {
       "t": "A minor third is smaller than a major third.",
       "flag": false,
       "why": "A minor third has 3 half steps, and a major third has 4."
      },
      " ",
      {
       "t": "A perfect fifth is a fifth without any mistakes.",
       "flag": true,
       "why": "“Perfect” is only a name for the usual size of a fifth. It has nothing to do with mistakes."
      },
      " ",
      {
       "t": "Every third on the white keys has the same size.",
       "flag": true,
       "why": "C–E has 4 half steps, but D–F has only 3."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Measure some music.",
    "tasks": [
     {
      "t": "Measure a tune",
      "how": [
       "Take the first four or five notes of a tune that you can play.",
       "Write the letters, and the interval number between each pair: 2, 3, 4…",
       "Write 1 (or “same”) for a repeated note. Which number comes up most?"
      ],
      "write": "My tune: … Its intervals: … The most common one is…"
     },
     {
      "t": "Give three intervals a nickname",
      "how": [
       "Listen to the second, the third and the fifth in “Hear their colors”.",
       "Give each a nickname that you’ll remember.",
       "Working without sound? Give a nickname to how each one looks on the staff."
      ],
      "write": "Second = … Third = … Fifth = …"
     }
    ],
    "proof": "The intervals of one short tune, or your three nicknames."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Intervals” (number and quality)",
     "note": "It also covers rarer sizes, such as augmented and diminished."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Intervals",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/intervals/"
    },
    {
     "t": "Music Theory for the 21st-Century Classroom: Introduction to Intervals",
     "url": "https://musictheory.pugetsound.edu/mt21c/IntervalsIntroduction.html"
    },
    {
     "t": "University of Edinburgh: Fundamentals of Music Theory (open textbook)",
     "url": "https://open.ed.ac.uk/fundamentals-of-music-theory-open-textbook/"
    },
    {
     "t": "The Open University, OpenLearn: An introduction to music theory",
     "url": "https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory"
    }
   ]
  },
  {
   "id": "m1u4-l6",
   "title": "Hearing a distance and singing it back",
   "minutes": 45,
   "goals": [
    "Tell if a tune goes up, goes down or stays",
    "Hear the difference between a step and a jump",
    "Copy a short pattern with your voice, on the keys or with your hands"
   ],
   "hook": {
    "q": "You hear two notes, one after the other, and you want to copy them. Which question helps you **first**?",
    "options": [
     "Did it go up, go down or stay?",
     "What are the two letter names?",
     "Is it a major or a minor interval?"
    ],
    "answer": 0,
    "reveal": "**Up, down or the same.** It sounds like a small question, but it’s where people who copy music by ear begin. Then comes the next one: a small move or a big one? Names can wait."
   },
   "learn": [
    {
     "h": "Up, down or the same",
     "body": [
      {
       "lead": "Listen, and draw the direction in the air with your hand."
      },
      {
       "hear": [
        {
         "t": "One",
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
         "say": "Up. Notes: C, G."
        },
        {
         "t": "Two",
         "seq": [
          [
           "G4",
           1
          ],
          [
           "G4",
           2
          ]
         ],
         "bpm": 80,
         "say": "The same note twice. Notes: G, G."
        },
        {
         "t": "Three",
         "seq": [
          [
           "A4",
           1
          ],
          [
           "D4",
           2
          ]
         ],
         "bpm": 80,
         "say": "Down. Notes: A, D."
        },
        {
         "t": "Four",
         "seq": [
          [
           "E4",
           1
          ],
          [
           "F4",
           2
          ]
         ],
         "bpm": 80,
         "say": "Up, by a very small distance. Notes: E, F."
        }
       ],
       "cap": "**In words** gives the answers."
      },
      "Was number four the hardest? That makes sense. A half step is the smallest move on the piano. If you’re not sure, hum both notes slowly, or play the button again. Musicians listen many times, too.",
      {
       "tip": "If hearing is hard for you, use the keys. Watch which way the lights move in the pianos of this lesson: right is up, and left is down. All the ideas here work by eye."
      }
     ]
    },
    {
     "h": "Step or jump?",
     "body": [
      "Now the size. A **step** goes to the next note of the scale: a second. A **jump** leaves notes out. Musicians often call a third a **skip**, and anything larger a **leap**.",
      {
       "hear": [
        {
         "t": "Steps",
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
         "say": "Notes: C, D, E, F, E, D, C. Only steps."
        },
        {
         "t": "Skips",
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
           "G4",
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
         "bpm": 100,
         "say": "Notes: C, E, G, E, C. Only thirds."
        },
        {
         "t": "Leaps",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "G4",
           1
          ],
          [
           "C4",
           1
          ],
          [
           "A4",
           1
          ],
          [
           "C4",
           2
          ]
         ],
         "bpm": 100,
         "say": "Notes: C, G, C, A, C. Fifths and sixths."
        }
       ]
      },
      "Many tunes that are made for singing use a lot of steps and a few jumps. Steps are gentle on the voice, and a jump gets our attention."
     ]
    },
    {
     "h": "Copy it: the echo game",
     "body": [
      "Listen to the pattern. Then play it back. You get the first note for free.",
      {
       "hear": [
        {
         "t": "Echo 1",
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
           2
          ]
         ],
         "bpm": 80,
         "say": "It goes up by two steps. Notes: C, D, E."
        }
       ]
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "First note: **C**.",
          "ok": [
           "C4"
          ],
          "name": true,
          "hint": "The first key on the left.",
          "yes": "C."
         },
         {
          "ask": "The second note.",
          "ok": [
           "D4"
          ],
          "name": true,
          "hint": "It went up by one step.",
          "yes": "D."
         },
         {
          "ask": "The third note.",
          "ok": [
           "E4"
          ],
          "name": true,
          "hint": "Up by one more step.",
          "yes": "E."
         }
        ],
        "done": "Up, up, by step."
       }
      },
      {
       "hear": [
        {
         "t": "Echo 2",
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
           "C4",
           2
          ]
         ],
         "bpm": 80,
         "say": "A skip up, and then two steps down. Notes: C, E, D, C."
        }
       ]
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "steps": [
         {
          "ask": "First note: **C**.",
          "ok": [
           "C4"
          ],
          "name": true,
          "hint": "The first key on the left.",
          "yes": "C."
         },
         {
          "ask": "The second note.",
          "ok": [
           "E4"
          ],
          "name": true,
          "hint": "It went up by a skip: a third.",
          "yes": "E."
         },
         {
          "ask": "The third note.",
          "ok": [
           "D4"
          ],
          "name": true,
          "hint": "It came down by one step.",
          "yes": "D."
         },
         {
          "ask": "The fourth note.",
          "ok": [
           "C4"
          ],
          "name": true,
          "hint": "Down by one more step.",
          "yes": "C."
         }
        ],
        "done": "A skip up, and two steps back home."
       }
      },
      "Did you need three tries? That’s practice at work. Each try tells your ear something: “no, higher than that”."
     ]
    },
    {
     "h": "Use your voice, if you like",
     "body": [
      "Your voice is an instrument that you always have with you. Nobody is listening, and it doesn’t have to be beautiful. Try it in this order:",
      {
       "ol": [
        "Play one note in the middle of your range, for example C, and let it ring.",
        "Hum along. Slide up and down a little until your hum and the piano melt together.",
        "Play C and E. Hum both.",
        "Play only C. Hum C, then **imagine** E, and then hum it.",
        "Now press E, and check."
       ]
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "G3",
        "marks": [
         "C3",
         "C4",
         "C5"
        ],
        "say": "Every C is marked. Choose the one that’s comfortable for your voice."
       }
      },
      "If the pattern is too high or too low, sing it an octave lower or higher. The distances stay the same.",
      {
       "tip": "**No singing today?** Whistle, imagine the notes silently, move your hand up and down like stairs, or play them on the keys. Imagining a note before you press it trains the same skill: you expect a sound, and then you check it."
      }
     ]
    },
    {
     "h": "Tunes that hold an interval for you",
     "body": [
      "If you know one of these tunes, you already carry its interval with you. Listen to each start.",
      {
       "hear": [
        {
         "t": "A step up",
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
           "C4",
           1
          ]
         ],
         "bpm": 100,
         "say": "“Frère Jacques” (“Are You Sleeping?”) begins with a major second. Notes: C, D, E, C."
        },
        {
         "t": "A minor third up",
         "seq": [
          [
           "E4",
           0.5
          ],
          [
           "E4",
           0.5
          ],
          [
           "G4",
           2
          ]
         ],
         "bpm": 80,
         "say": "Brahms’s lullaby begins with a minor third. Notes: E, E, G."
        },
        {
         "t": "A major third down",
         "seq": [
          [
           "G4",
           0.5
          ],
          [
           "G4",
           0.5
          ],
          [
           "G4",
           0.5
          ],
          [
           "Eb4",
           2
          ]
         ],
         "bpm": 120,
         "say": "Beethoven’s Fifth Symphony begins with a major third down. Notes: G, G, G, E♭."
        },
        {
         "t": "A perfect fourth up",
         "seq": [
          [
           "D4",
           1
          ],
          [
           "G4",
           2
          ]
         ],
         "bpm": 80,
         "say": "“Amazing Grace” begins with a perfect fourth. Notes: D, G."
        },
        {
         "t": "A perfect fifth up",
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
          ]
         ],
         "bpm": 100,
         "say": "“Twinkle, Twinkle, Little Star” begins with a repeated note, and then a perfect fifth. Notes: C, C, G, G."
        }
       ]
      },
      "Don’t know them? No problem. The best list is your own. A tune from your childhood works better than any famous one, because you’ll never forget it."
     ]
    },
    {
     "h": "Fourth or fifth? Walk there",
     "body": [
      "When a jump is hard to name, fill it in. Go up the scale from the first note until you reach the second, and count on your fingers.",
      {
       "hear": [
        {
         "t": "The jump",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "F4",
           2
          ]
         ],
         "bpm": 80,
         "say": "Notes: C, F."
        },
        {
         "t": "The walk",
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
           2
          ]
         ],
         "bpm": 100,
         "say": "Notes: C, D, E, F. Four notes, so it’s a fourth."
        }
       ]
      },
      {
       "h": "Your turn"
      },
      {
       "hear": [
        {
         "t": "What’s this jump?",
         "seq": [
          [
           "C4",
           1
          ],
          [
           "A4",
           2
          ]
         ],
         "bpm": 80
        }
       ],
       "cap": "Hum the scale up from the first note, or walk up on the piano: C, D, E…"
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "say": "Start on C, and walk up until you meet the second note."
       }
      },
      {
       "h": "Check your turn"
      },
      "C, D, E, F, G, **A**: six notes, so it’s a **sixth**. If you got five or seven, you were very close."
     ]
    },
    {
     "h": "Five minutes a day, and common mix-ups",
     "body": [
      "A little every day works better than an hour on Sunday. Here’s a plan for one week:",
      {
       "list": [
        "**One minute:** hum or imagine one note, then check it.",
        "**Two minutes:** play two notes with your eyes closed. Up or down? Step or jump?",
        "**Two minutes:** play the start of a tune that you know, by ear."
       ]
      },
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Hearing a louder note as a higher one",
         "Ask only about pitch. Play both notes equally softly"
        ],
        [
         "Naming the interval before you know the direction",
         "Direction first, then size, then the name"
        ],
        [
         "“I can’t copy it, so I have no ear for music”",
         "Make the pattern shorter. Two notes are enough for today"
        ]
       ]
      },
      "Learning by ear isn’t a lesser way than reading. Many musical traditions around the world pass on their whole repertoire like this, from one person to another.",
      {
       "terms": [
        "music-interval"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u4-l6-x1",
     "after": 0,
     "type": "mcq",
     "q": "What does the second note do?",
     "hear": [
      {
       "t": "Play the two notes",
       "seq": [
        [
         "B4",
         1
        ],
        [
         "G4",
         2
        ]
       ],
       "bpm": 80
      }
     ],
     "options": [
      {
       "t": "It goes up",
       "why": "Hum both notes. Your voice has to move in the other direction."
      },
      {
       "t": "It goes down",
       "ok": true,
       "why": "The first note was B, and the second was G, which is lower."
      },
      {
       "t": "It stays the same",
       "why": "The two notes are different. Listen once more."
      }
     ]
    },
    {
     "id": "m1u4-l6-x2",
     "after": 1,
     "type": "mcq",
     "q": "One of these goes up only by **steps**. Which one?",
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
         "G4",
         1
        ],
        [
         "C5",
         2
        ]
       ],
       "bpm": 100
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
         "B4",
         1
        ],
        [
         "C5",
         2
        ]
       ],
       "bpm": 100
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "Sound A leaves some notes out. It goes C, E, G, C."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "Sound B goes G, A, B, C, and each note is the next one in the scale."
      },
      {
       "t": "Both",
       "why": "In one of the sounds, the four notes cover a much larger distance."
      }
     ]
    },
    {
     "id": "m1u4-l6-x3",
     "after": 2,
     "type": "keys",
     "q": "Listen, and play it back. It starts on **G**.",
     "hear": [
      {
       "t": "Play the pattern",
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
         "E4",
         1
        ],
        [
         "C4",
         2
        ]
       ],
       "bpm": 80
      }
     ],
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "First note: **G**.",
        "ok": [
         "G4"
        ],
        "name": true,
        "hint": "It’s between the first and second of three black keys.",
        "yes": "G."
       },
       {
        "ask": "The second note.",
        "ok": [
         "F4"
        ],
        "name": true,
        "hint": "It went down by a step.",
        "yes": "F."
       },
       {
        "ask": "The third note.",
        "ok": [
         "E4"
        ],
        "name": true,
        "hint": "Down by one more step.",
        "yes": "E."
       },
       {
        "ask": "The fourth note.",
        "ok": [
         "C4"
        ],
        "name": true,
        "hint": "It jumped down: a third.",
        "yes": "C."
       }
      ],
      "done": "G, F, E, C."
     },
     "why": "The tune goes down two steps and then skips down to C. The shape matters more than the names of the notes."
    },
    {
     "id": "m1u4-l6-x4",
     "after": 2,
     "type": "keys",
     "q": "One more echo. It starts on **C** and has a bigger jump.",
     "hear": [
      {
       "t": "Play the pattern",
       "seq": [
        [
         "C4",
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
         2
        ]
       ],
       "bpm": 80
      }
     ],
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "First note: **C**.",
        "ok": [
         "C4"
        ],
        "name": true,
        "hint": "The first key on the left.",
        "yes": "C."
       },
       {
        "ask": "The second note.",
        "ok": [
         "G4"
        ],
        "name": true,
        "hint": "A wide jump up: a fifth.",
        "yes": "G."
       },
       {
        "ask": "The third note.",
        "ok": [
         "A4"
        ],
        "name": true,
        "hint": "Up by one step.",
        "yes": "A."
       },
       {
        "ask": "The fourth note.",
        "ok": [
         "G4"
        ],
        "name": true,
        "hint": "Back down by one step.",
        "yes": "G."
       }
      ],
      "done": "C, G, A, G."
     },
     "why": "The tune jumps up a fifth, goes up a step and comes back down a step. “Twinkle, Twinkle, Little Star” has this shape, for example."
    },
    {
     "id": "m1u4-l6-x5",
     "after": 3,
     "type": "order",
     "q": "You want to sing back a note that you hear. Put the steps in order.",
     "items": [
      {
       "t": "Listen to the note without singing",
       "why": "Listen first, so that you know which note to look for with your voice."
      },
      {
       "t": "Hum softly while it still sounds",
       "why": "While you hum, you can compare your note with the one that you hear."
      },
      {
       "t": "Slide up or down until the two sounds melt together",
       "why": "Small slides help you to find the place."
      },
      {
       "t": "Stop, play the note again and check",
       "why": "You train your ear when you check whether you were right."
      }
     ]
    },
    {
     "id": "m1u4-l6-x6",
     "after": 5,
     "type": "mcq",
     "q": "You hear a jump, and you walk up the scale from the first note to the second: **D, E, F, G**. Which interval is the jump?",
     "options": [
      {
       "t": "A third",
       "why": "You counted the moves. Count the notes, including both ends."
      },
      {
       "t": "A fourth",
       "ok": true,
       "why": "You walked through four notes: D, E, F, G."
      },
      {
       "t": "A fifth",
       "why": "A fifth from D would go on to A."
      },
      {
       "t": "An octave",
       "why": "An octave from D would end on the next D."
      }
     ]
    },
    {
     "id": "m1u4-l6-x7",
     "after": 4,
     "type": "match",
     "q": "Match each start of a tune with the distance that you’d hear.",
     "pairs": [
      [
       "C to D, like “Frère Jacques”",
       "A step (a second)",
       "C and D are neighbors in the scale."
      ],
      [
       "E to G, like Brahms’s lullaby",
       "A skip (a third)",
       "From E to G, you count three letters: E, F, G."
      ],
      [
       "D to G, like “Amazing Grace”",
       "A fourth",
       "From D to G, you count four letters: D, E, F, G."
      ],
      [
       "C to G, like “Twinkle, Twinkle, Little Star”",
       "A fifth",
       "From C to G, you count five letters: C, D, E, F, G."
      ]
     ]
    }
   ],
   "apply": {
    "intro": "Your ears are open all day anyway.",
    "tasks": [
     {
      "t": "Copy one sound from daily life",
      "how": [
       "Choose a sound with two or three notes: a doorbell, a train signal, a bird or a phone.",
       "Draw its shape first: up, down, small, large.",
       "Find it on the on-screen piano, by trying."
      ],
      "write": "The sound: … Its shape: … The keys that I found: …"
     },
     {
      "t": "Start your own interval list",
      "how": [
       "Think of a tune that you’ve known since childhood, in any language.",
       "Find its first two different notes on the piano.",
       "Count the letters and name the interval."
      ],
      "write": "My tune: … It starts with a…"
     }
    ],
    "proof": "One sound or one tune, and the interval that you found."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Intervals”",
     "note": "Read it as background. The practice in this lesson is by ear."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Intervals",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/intervals/"
    },
    {
     "t": "Library of Congress: Amazing Grace (history of the hymn and its tune)",
     "url": "https://www.loc.gov/item/prn-07-097/history-of-amazing-grace-now-online/2007-05-02/"
    },
    {
     "t": "Sierra College, Equipping the Musical Ear: Song Cues (tunes for each interval)",
     "url": "https://human.libretexts.org/Courses/Sierra_College/Equipping_the_Musical_Ear/06%3A_Intervals/6.05%3A_Song_Cues"
    },
    {
     "t": "IMSLP: Brahms, 5 Lieder, Op. 49 (No. 4 is the lullaby)",
     "url": "https://imslp.org/wiki/5_Lieder%2C_Op.49_(Brahms%2C_Johannes)"
    },
    {
     "t": "University of Edinburgh: Fundamentals of Music Theory (open textbook)",
     "url": "https://open.ed.ac.uk/fundamentals-of-music-theory-open-textbook/"
    }
   ]
  },
  {
   "id": "m1u4-l7",
   "title": "Hands-on: one melody in a new key",
   "minutes": 50,
   "goals": [
    "Write a short melody as scale numbers",
    "Move a melody to a new key, and keep its sound",
    "Use a key signature to write the new version"
   ],
   "hook": {
    "q": "You love a song, but it’s too high for your voice. What can you do and still keep the **same tune**?",
    "options": [
     "Lower only the highest notes",
     "Start lower, and keep every distance the same",
     "Sing it more slowly"
    ],
    "answer": 1,
    "reveal": "**Start lower, and keep every distance.** A melody is made of distances. If they all stay the same, the tune stays the same, wherever it begins. That’s why a family can sing one birthday song on a different starting note every year, and nobody minds."
   },
   "learn": [
    {
     "h": "A famous tune in C",
     "body": [
      {
       "lead": "Today you’ll take a whole melody and move it to another place on the piano."
      },
      "This one is by Ludwig van Beethoven. It’s from the last part of his Ninth Symphony, first played in Vienna in 1824. Many people know it as “Ode to Joy”.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "names": true,
        "say": "Tap **Hear it** first. Then follow the lights.",
        "tune": [
         [
          "E4",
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
          "E4",
          1.5
         ],
         [
          "D4",
          0.5
         ],
         [
          "D4",
          2
         ]
        ],
        "bpm": 108,
        "tuneDone": "**You played the first line.** Look at your hand: it needed only five keys."
       }
      },
      "Did you notice the shape? It moves almost only by step, or it repeats a note. That’s part of what makes it so singable."
     ]
    },
    {
     "h": "Turn the notes into numbers",
     "body": [
      "Give each note its number in the scale. In C major, C is 1, D is 2, E is 3, F is 4 and G is 5.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nE E F G|G F E D|C C D E|E3/2 D/ D2|]",
       "alt": "The first line of Ode to Joy in C major, four bars on the treble staff. Notes: E, E, F, G, G, F, E, D, C, C, D, E, E, D, D.",
       "cap": "In numbers: **3 3 4 5 · 5 4 3 2 · 1 1 2 3 · 3 2 2**.",
       "bpm": 108
      },
      "The numbers don’t say “E”. They say “the third note of the scale”. And every major scale has a third note. So the numbers work in **any** major key.",
      {
       "tip": "Many people around the world read tunes from numbers like these every day. You may know this way of writing already."
      }
     ]
    },
    {
     "h": "Move it to D: the first try",
     "body": [
      "Let’s start the scale on D. A quick idea: move every finger one white key to the right. E becomes F, F becomes G, and so on. Listen to what happens.",
      {
       "hear": [
        {
         "t": "The original, in C",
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
           "F4",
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
           "E4",
           1.5
          ],
          [
           "D4",
           0.5
          ],
          [
           "D4",
           2
          ]
         ],
         "bpm": 108,
         "say": "Notes: E, E, F, G, G, F, E, D, C, C, D, E, E, D, D."
        },
        {
         "t": "One white key to the right",
         "seq": [
          [
           "F4",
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
           "F4",
           1.5
          ],
          [
           "E4",
           0.5
          ],
          [
           "E4",
           2
          ]
         ],
         "bpm": 108,
         "say": "Notes: F, F, G, A, A, G, F, E, D, D, E, F, F, E, E. Many people hear it as darker than the original."
        }
       ]
      },
      "The tune is still there, but its color has changed. Can you find out why? In C, the distance from note 1 to note 3 is four half steps. From D to a plain F, it’s only three. By accident, we’re in **D minor**."
     ]
    },
    {
     "h": "Move it to D: the right way",
     "body": [
      "D major has F♯ and C♯. This tune uses only notes 1 to 5, so we need just one of them.",
      {
       "table": [
        [
         "Number",
         "In C major",
         "In D major"
        ],
        [
         "1",
         "C",
         "D"
        ],
        [
         "2",
         "D",
         "E"
        ],
        [
         "3",
         "E",
         "**F♯**"
        ],
        [
         "4",
         "F",
         "G"
        ],
        [
         "5",
         "G",
         "A"
        ]
       ]
      },
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "say": "Watch the black key: the tune begins on it.",
        "tune": [
         [
          "F#4",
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
          "E4",
          1
         ],
         [
          "F#4",
          1
         ],
         [
          "F#4",
          1.5
         ],
         [
          "E4",
          0.5
         ],
         [
          "E4",
          2
         ]
        ],
        "bpm": 108,
        "tuneDone": "**The same tune, in a new key.** You’ve just transposed a melody."
       }
      },
      {
       "score": "M:4/4\nL:1/4\nK:D\nF F G A|A G F E|D D E F|F3/2 E/ E2|]",
       "alt": "The first line of Ode to Joy in D major, with two sharps in the key signature. Notes: F♯, F♯, G, A, A, G, F♯, E, D, D, E, F♯, F♯, E, E.",
       "cap": "The same tune in D major. The key signature takes care of the sharp.",
       "bpm": 108
      },
      "Moving music to another key, with all its distances the same, is called **[[music-transpose|transposing]]**. And here’s a nice surprise: D major is the key that **Beethoven** chose for this tune. So you’re playing it in his key."
     ]
    },
    {
     "h": "A second way to check",
     "body": [
      "You can also count half steps. From C to D is a whole step, so **every** note has to go up by two half steps.",
      {
       "list": [
        "C goes up two half steps to D.",
        "D goes up two half steps to E.",
        "E goes up two half steps to **F♯**.",
        "F goes up two half steps to G.",
        "G goes up two half steps to A."
       ]
      },
      "If one note moved by a different amount, you’d hear it. Your ear is the final judge, and the numbers help you to find the slip.",
      "Which way is better? Scale numbers are quicker when you know the scale, and they show you what each note does in the tune. Counting half steps is slower, but it works even when you don’t know the key at all. Many people think in numbers and use half steps to check one doubtful note."
     ]
    },
    {
     "h": "Your turn: move “Twinkle” to F",
     "body": [
      "You met this old tune in Unit 3 under its French name, “Ah ! vous dirai-je, maman”. It was already popular in the 18th century. In English it’s “Twinkle, Twinkle, Little Star”. Here’s its first part in C:",
      {
       "score": "M:4/4\nL:1/4\nK:C\nC C G G|A A G2|F F E E|D D C2|]",
       "alt": "The first part of the tune in C major, four bars. Notes: C, C, G, G, A, A, G, F, F, E, E, D, D, C.",
       "cap": "In numbers: **1 1 5 5 · 6 6 5 · 4 4 3 3 · 2 2 1**.",
       "bpm": 104
      },
      "Move it to **F major**, in three small stages:",
      {
       "ol": [
        "Say the scale of F major. Which note is flat?",
        "Write the new letter for each number: 1 is F, 2 is G, and so on.",
        "Play the letters slowly, one bar at a time. If a note sounds odd, count its half steps from the note before it."
       ]
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "say": "Start on the lower F. Take your time."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "score": "M:4/4\nL:1/4\nK:F\nF F c c|d d c2|B B A A|G G F2|]",
       "alt": "The first part of the tune in F major, with one flat in the key signature. Notes: F, F, C, C, D, D, C, B♭, B♭, A, A, G, G, F.",
       "cap": "Note 4 of F major is **B♭**. If you played a plain B, bar 3 sounded odd.",
       "bpm": 104
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "start": "C4",
        "say": "Now play it with the lights.",
        "tune": [
         [
          "F4",
          1
         ],
         [
          "F4",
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
          "D5",
          1
         ],
         [
          "D5",
          1
         ],
         [
          "C5",
          2
         ],
         [
          "Bb4",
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
          "A4",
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
          "F4",
          2
         ]
        ],
        "bpm": 104,
        "tuneDone": "**Two tunes, two new keys.** That’s real musician’s work."
       }
      }
     ]
    },
    {
     "h": "Why people do this, and common mix-ups",
     "body": [
      "Singers transpose so that a song fits their voice. Guitar players clip a small bar, a capo, across the strings to do it in a second. And some instruments, such as the B♭ clarinet, are written in a different key from the one that sounds, so orchestras transpose all the time.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Moving every finger along the white keys",
         "Use the new scale. Check notes 3, 4 and 7 first"
        ],
        [
         "Changing only the first note",
         "All notes move by the same distance"
        ],
        [
         "Forgetting the new key signature",
         "Write it first, and then the notes"
        ],
        [
         "“The new version is wrong, because it sounds higher”",
         "Higher is fine. The distances have to match, not the height"
        ]
       ]
      },
      "Look at what you can do now. You can build a scale, read its signature, name a distance, and carry a tune from one place to another. In the next unit, notes start to sound together.",
      {
       "terms": [
        "music-transpose"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u4-l7-x1",
     "after": 1,
     "type": "mcq",
     "q": "A tune goes **1, 3, 5, 3, 1**. Which notes are these in **G major**?",
     "options": [
      {
       "t": "G, B, D, B, G",
       "ok": true,
       "why": "In G major, 1 is G, 3 is B and 5 is D."
      },
      {
       "t": "G, A, B, A, G",
       "why": "These are the numbers 1, 2, 3, 2, 1 in G major."
      },
      {
       "t": "C, E, G, E, C",
       "why": "This is the same tune, but in C major."
      },
      {
       "t": "G, C, E, C, G",
       "why": "You have 1, 4, 6, 4, 1 here. Count from G: A is 2, and B is 3."
      }
     ]
    },
    {
     "id": "m1u4-l7-x2",
     "after": 3,
     "type": "keys",
     "q": "Play the **second bar** of “Ode to Joy” in **D major**: numbers 5, 4, 3, 2.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "**5**. In D major, that’s A.",
        "ok": [
         "A4"
        ],
        "hint": "A is between the second and third of three black keys.",
        "yes": "A."
       },
       {
        "ask": "**4**",
        "ok": [
         "G4"
        ],
        "hint": "One step down from A.",
        "yes": "G."
       },
       {
        "ask": "**3**. Careful!",
        "ok": [
         "F#4"
        ],
        "hint": "F is too low. Note 3 of D major is two whole steps above D.",
        "yes": "**F♯**."
       },
       {
        "ask": "**2**",
        "ok": [
         "E4"
        ],
        "hint": "One step down from F♯: the white key just right of two black keys.",
        "yes": "E."
       }
      ],
      "done": "A, G, F♯, E."
     },
     "why": "The D major scale is D, E, F♯, G, A, B, C♯, D. So the numbers 5, 4, 3, 2 are A, G, F♯, E."
    },
    {
     "id": "m1u4-l7-x3",
     "after": 2,
     "type": "mcq",
     "q": "You’ll hear the start of a tune, and then two other versions. Which version is a correct **transposition**?",
     "hear": [
      {
       "t": "The tune",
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
         "F4",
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
        ]
       ],
       "bpm": 112
      },
      {
       "t": "Version A",
       "seq": [
        [
         "B4",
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
         1
        ],
        [
         "D5",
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
        ]
       ],
       "bpm": 112
      },
      {
       "t": "Version B",
       "seq": [
        [
         "F4",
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
       "bpm": 112
      }
     ],
     "options": [
      {
       "t": "Version A",
       "ok": true,
       "why": "Version A starts higher, on B, but every distance is the same as in the tune. It’s in G major."
      },
      {
       "t": "Version B",
       "why": "The tune starts with a half step up, but Version B has a whole step there. It’s in D minor."
      },
      {
       "t": "Neither of them",
       "why": "One version keeps every distance. Listen to the step up from the second note to the third."
      }
     ]
    },
    {
     "id": "m1u4-l7-x4",
     "after": 4,
     "type": "number",
     "q": "You move a tune from **C major** up to **F major**. By how many **half steps** does every note go up?",
     "answer": 5,
     "tol": 0,
     "unit": "half steps",
     "why": "From C up to F is a perfect fourth, and that’s 5 half steps.",
     "wrongs": [
      {
       "v": 4,
       "why": "You counted the 4 letters from C to F. Count the moves in half steps."
      },
      {
       "v": 3,
       "why": "You counted 3 moves on the white keys. Count the black keys, too."
      },
      {
       "v": 7,
       "why": "Seven half steps up from C would take you to G."
      }
     ],
     "hint2": "Walk from C to F, one key at a time."
    },
    {
     "id": "m1u4-l7-x5",
     "after": 5,
     "type": "keys",
     "q": "Play the third bar of “Twinkle” in **F major**: numbers 4, 4, 3, 3. (Press each note twice.)",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "**4**. Remember the signature of F major.",
        "ok": [
         "A#4"
        ],
        "hint": "A plain B is too high. Note 4 is a half step above A.",
        "yes": "**B♭**."
       },
       {
        "ask": "**4** again",
        "ok": [
         "A#4"
        ],
        "hint": "The same black key once more.",
        "yes": "B♭."
       },
       {
        "ask": "**3**",
        "ok": [
         "A4"
        ],
        "hint": "A half step down.",
        "yes": "A."
       },
       {
        "ask": "**3** again",
        "ok": [
         "A4"
        ],
        "hint": "The same key once more.",
        "yes": "A."
       }
      ],
      "done": "B♭, B♭, A, A."
     },
     "why": "F major has one flat, B♭. You need it here, because it’s note 4 of the scale."
    },
    {
     "id": "m1u4-l7-x6",
     "after": 5,
     "type": "spot",
     "q": "Someone moved a tune from C major to **G major**. The original is **E, F, G, C**. Tap the notes in the new version that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "B",
       "flag": false,
       "why": "E is note 3 in C major, and B is note 3 in G major, so this one is right."
      },
      " · ",
      {
       "t": "C♯",
       "flag": true,
       "why": "F is note 4 in C major, and note 4 in G major is a plain C."
      },
      " · ",
      {
       "t": "D",
       "flag": false,
       "why": "G is note 5 in C major, and D is note 5 in G major, so this one is right."
      },
      " · ",
      {
       "t": "F♯",
       "flag": true,
       "why": "C is note 1 in C major, so the new note should be G. F♯ is note 7 in G major."
      }
     ]
    },
    {
     "id": "m1u4-l7-x7",
     "after": 6,
     "type": "order",
     "q": "Put the steps for transposing a melody in order.",
     "items": [
      {
       "t": "Find the home note and the scale of the original",
       "why": "You need the home note and the scale to give each note a number."
      },
      {
       "t": "Write the number under each note",
       "why": "The numbers stay the same when you move the tune to another major key."
      },
      {
       "t": "Write the new scale and its key signature",
       "why": "The new scale shows you which notes are sharp or flat."
      },
      {
       "t": "Turn the numbers into the new notes",
       "why": "In the new scale, each number stands for a new letter."
      },
      {
       "t": "Play both versions and compare",
       "why": "If one distance is wrong, you’ll hear it when you compare the two versions."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Make a tune fit you.",
    "tasks": [
     {
      "t": "Find your own key",
      "how": [
       "Play or hum “Ode to Joy” in C, then in D, G and F.",
       "Which one is the most comfortable for your voice or for your fingers?",
       "Write the starting note of that version. (It’s always number 3.)"
      ],
      "write": "My best key is … It starts on…"
     },
     {
      "t": "Move the second line",
      "how": [
       "The second line in numbers: 3 3 4 5 · 5 4 3 2 · 1 1 2 3 · 2 1 1.",
       "Write it in D major or in G major, on paper or on your phone.",
       "Play it. If you like, make a voice memo of both versions for yourself."
      ],
      "write": "In … major, my notes are…"
     }
    ],
    "proof": "Your notes for the second line in a new key. In D major: F♯, F♯, G, A, A, G, F♯, E, D, D, E, F♯, E, D, D. In G major: B, B, C, D, D, C, B, A, G, G, A, B, A, G, G."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Major Scales, Scale Degrees, and Key Signatures” (scale degrees)",
     "note": "“Scale degrees” is the textbook name for the numbers in this lesson."
    }
   ],
   "sources": [
    {
     "t": "Eastman School of Music: Beethoven, Symphony No. 9",
     "url": "https://www.esm.rochester.edu/beethoven/symphony-no-9/"
    },
    {
     "t": "G. Henle Verlag: Mozart, Variations on “Ah vous dirai-je, Maman” K. 265 (preface, about the melody)",
     "url": "https://henle.de/media/4c/7b/a4/1690886062/0165-1690886062-sync.pdf"
    },
    {
     "t": "Texas A&M University, Steps to Music Theory: Transposing Instruments",
     "url": "https://odp.library.tamu.edu/stepstomusictheory/chapter/transposing-instruments/"
    },
    {
     "t": "Open Music Theory, version 2: Fundamentals (contents)",
     "url": "https://viva.pressbooks.pub/openmusictheory/part/fundamentals/"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "m1u4-q01",
   "lesson": "m1u4-l1",
   "level": 1,
   "q": "What is a **half step** on the piano?",
   "options": [
    {
     "t": "The move from one white key to the next white key, always",
     "why": "Most white keys that are neighbors are a whole step apart."
    },
    {
     "t": "Pressing a key only halfway down",
     "why": "If you press a key only halfway, it may sound softer, but the distance doesn’t change."
    },
    {
     "t": "The move from one key to the very next key",
     "ok": true,
     "why": "It doesn’t matter if the next key is black or white. It’s always a half step away."
    },
    {
     "t": "The move from any black key to the next black key",
     "why": "Two black keys are always at least a whole step apart."
    }
   ]
  },
  {
   "id": "m1u4-q02",
   "lesson": "m1u4-l1",
   "level": 1,
   "q": "Which two white keys have **no** black key between them?",
   "options": [
    {
     "t": "B and C",
     "ok": true,
     "why": "B and C are next to each other and only a half step apart. E and F are, too."
    },
    {
     "t": "C and D",
     "why": "C♯ is the black key between C and D."
    },
    {
     "t": "F and G",
     "why": "F♯ is the black key between F and G."
    },
    {
     "t": "A and B",
     "why": "B♭ is the black key between A and B."
    }
   ]
  },
  {
   "id": "m1u4-q03",
   "lesson": "m1u4-l1",
   "level": 2,
   "q": "You start on **E** and go up a **whole step**. Where do you arrive?",
   "options": [
    {
     "t": "F",
     "why": "F is only a half step above E."
    },
    {
     "t": "G",
     "why": "G is three half steps above E."
    },
    {
     "t": "D",
     "why": "D is a whole step below E, not above it."
    },
    {
     "t": "F♯",
     "ok": true,
     "why": "F is only a half step away, so you leave it out and go on to F♯."
    }
   ]
  },
  {
   "id": "m1u4-q04",
   "lesson": "m1u4-l1",
   "level": 2,
   "q": "Two notes are played, again and again. How far apart are they?",
   "hear": [
    {
     "t": "Play the notes",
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
       "E4",
       1
      ],
      [
       "F4",
       2
      ]
     ],
     "bpm": 80
    }
   ],
   "options": [
    {
     "t": "An octave",
     "why": "An octave is a wide jump between two notes with the same name."
    },
    {
     "t": "A half step",
     "ok": true,
     "why": "You heard E and F, two neighbors with no key between them."
    },
    {
     "t": "A fifth",
     "why": "A fifth is a wide, open jump, and these notes are close together."
    },
    {
     "t": "No distance: it’s one note",
     "why": "There are two notes. Listen for the small change between them."
    }
   ]
  },
  {
   "id": "m1u4-q05",
   "lesson": "m1u4-l1",
   "level": 3,
   "q": "From which of these keys does a **whole step up** end on a **black** key?",
   "options": [
    {
     "t": "D",
     "why": "A whole step up from D is E, a white key."
    },
    {
     "t": "B",
     "ok": true,
     "why": "B to C is only a half step, so a whole step takes you to C♯."
    },
    {
     "t": "G",
     "why": "A whole step up from G is A, a white key."
    },
    {
     "t": "A",
     "why": "A whole step up from A is B, a white key."
    }
   ]
  },
  {
   "id": "m1u4-q06",
   "lesson": "m1u4-l1",
   "level": 3,
   "q": "On a guitar, each fret is a half step. You play a note, and then move up **four** frets. How far did you go?",
   "options": [
    {
     "t": "Four whole steps",
     "why": "For four whole steps, you’d have to move up eight frets."
    },
    {
     "t": "One whole step",
     "why": "For one whole step, you’d move up only two frets."
    },
    {
     "t": "One octave",
     "why": "For an octave, you’d have to move up twelve frets."
    },
    {
     "t": "Two whole steps",
     "ok": true,
     "why": "Two half steps make a whole step, so four half steps make two whole steps."
    }
   ]
  },
  {
   "id": "m1u4-q07",
   "lesson": "m1u4-l2",
   "level": 1,
   "q": "What makes a scale a **major** scale?",
   "options": [
    {
     "t": "Its order of whole and half steps",
     "ok": true,
     "why": "The order is whole, whole, half, whole, whole, whole, half. You can start it from any key."
    },
    {
     "t": "It uses only the white keys of the piano",
     "why": "The major scale uses only white keys when it starts on C, but it can start on other notes."
    },
    {
     "t": "It has to be loud and fast",
     "why": "You can play any scale loudly or softly, fast or slowly."
    },
    {
     "t": "It always starts on the note C",
     "why": "A major scale can start on any note."
    }
   ]
  },
  {
   "id": "m1u4-q08",
   "lesson": "m1u4-l2",
   "level": 1,
   "q": "In a major scale, where are the two half steps?",
   "options": [
    {
     "t": "Between 1 and 2, and 4 and 5",
     "why": "In a major scale, 1 to 2 and 4 to 5 are whole steps."
    },
    {
     "t": "Between 2 and 3, and 5 and 6",
     "why": "The natural minor scale has its half steps in these places."
    },
    {
     "t": "Between 3 and 4, and 7 and 8",
     "ok": true,
     "why": "In C major, those are E–F and B–C."
    },
    {
     "t": "Between 5 and 6, and 6 and 7",
     "why": "In a major scale, 5 to 6 and 6 to 7 are whole steps."
    }
   ]
  },
  {
   "id": "m1u4-q09",
   "lesson": "m1u4-l2",
   "level": 2,
   "q": "Which black key does the **G major** scale need?",
   "options": [
    {
     "t": "C♯",
     "why": "C is note 4 of G major, and it stays a plain C."
    },
    {
     "t": "B♭",
     "why": "B♭ is the flat that F major needs."
    },
    {
     "t": "F♯",
     "ok": true,
     "why": "The step up from E has to be a whole step, so it goes to F♯."
    },
    {
     "t": "G♯",
     "why": "G is the home note here, so it stays a plain G."
    }
   ]
  },
  {
   "id": "m1u4-q10",
   "lesson": "m1u4-l2",
   "level": 2,
   "q": "Why is note 4 of F major called **B♭**, and not A♯?",
   "options": [
    {
     "t": "A major scale uses each letter once",
     "ok": true,
     "why": "Note 3 is already called A, so note 4 needs the next letter, B."
    },
    {
     "t": "B♭ is a lower sound than A♯ on the piano",
     "why": "B♭ and A♯ are the same key on the piano, so they sound the same."
    },
    {
     "t": "Sharps are allowed only in minor scales",
     "why": "G major has a sharp, so sharps aren’t only for minor scales."
    },
    {
     "t": "Black keys to the left are always flats",
     "why": "The same black key can have a sharp name or a flat name."
    }
   ]
  },
  {
   "id": "m1u4-q11",
   "lesson": "m1u4-l2",
   "level": 3,
   "q": "Someone builds D major and plays **D, E, F, G, A, B, C, D**. What went wrong?",
   "options": [
    {
     "t": "The scale should start on C",
     "why": "D major has to start on D, so that part is right."
    },
    {
     "t": "B needs a flat",
     "why": "B is a whole step above A, and the pattern needs a whole step there."
    },
    {
     "t": "There are too many notes",
     "why": "There are eight notes from D to the next D, and that’s the right number."
    },
    {
     "t": "F and C need sharps",
     "ok": true,
     "why": "The pattern needs F♯ at note 3 and C♯ at note 7."
    }
   ]
  },
  {
   "id": "m1u4-q12",
   "lesson": "m1u4-l2",
   "level": 3,
   "q": "Which list is a **major** scale?",
   "options": [
    {
     "t": "A, B, C, D, E, F, G, A",
     "why": "These are the notes of A natural minor."
    },
    {
     "t": "A, B, C♯, D, E, F♯, G♯, A",
     "ok": true,
     "why": "From A, the steps are whole, whole, half, whole, whole, whole, half."
    },
    {
     "t": "A, B, C♯, D, E, F, G, A",
     "why": "F and G are too low here. A major needs F♯ and G♯."
    },
    {
     "t": "A, B, C♯, D♯, E, F♯, G♯, A",
     "why": "D♯ is too high. There should be only a half step from note 3 to note 4."
    }
   ]
  },
  {
   "id": "m1u4-q13",
   "lesson": "m1u4-l3",
   "level": 1,
   "q": "On which note can you start a natural **minor** scale and use only white keys?",
   "options": [
    {
     "t": "C",
     "why": "If you start on C and use only white keys, you get a major scale."
    },
    {
     "t": "A",
     "ok": true,
     "why": "The notes A, B, C, D, E, F, G, A fit the minor pattern."
    },
    {
     "t": "E",
     "why": "E minor needs F♯, and that’s a black key."
    },
    {
     "t": "G",
     "why": "G minor needs B♭ and E♭, and both are black keys."
    }
   ]
  },
  {
   "id": "m1u4-q14",
   "lesson": "m1u4-l3",
   "level": 1,
   "q": "Which sentence about minor is the most accurate?",
   "options": [
    {
     "t": "It sounds sad to every human being on Earth",
     "why": "Studies outside Western musical culture don’t support this claim."
    },
    {
     "t": "It’s used only for slow songs and for funerals",
     "why": "Many fast dances are in minor, too."
    },
    {
     "t": "It’s a mistake in the major scale that people got used to",
     "why": "Minor isn’t a mistake. It has its own order of whole and half steps."
    },
    {
     "t": "Many people link it with sadness, but not everyone does",
     "ok": true,
     "why": "In some musical cultures, people have the habit of linking minor with sadness."
    }
   ]
  },
  {
   "id": "m1u4-q15",
   "lesson": "m1u4-l3",
   "level": 2,
   "q": "You change C major into C natural minor. Which notes change?",
   "options": [
    {
     "t": "E, A and B become flat",
     "ok": true,
     "why": "Notes 3, 6 and 7 go down a half step, and in C those are E, A and B."
    },
    {
     "t": "C, F and G become sharp",
     "why": "C, F and G stay the same in both scales."
    },
    {
     "t": "Only E becomes flat",
     "why": "E does become flat, but A and B do, too."
    },
    {
     "t": "All seven notes become flat",
     "why": "Four of the seven notes stay the same."
    }
   ]
  },
  {
   "id": "m1u4-q16",
   "lesson": "m1u4-l3",
   "level": 2,
   "q": "Two tunes use only the white keys. One rests on **C**, and the other on **A**. What’s the difference?",
   "options": [
    {
     "t": "One of them must be faster",
     "why": "The speed of a tune has nothing to do with its key."
    },
    {
     "t": "Nothing: they’re in the same key",
     "why": "They use the same keys on the piano, but the note where a tune rests is a big part of its key."
    },
    {
     "t": "Their home note, so their key",
     "ok": true,
     "why": "C major and A minor have the same notes, but a different home note."
    },
    {
     "t": "One uses more black keys",
     "why": "Both tunes use only white keys."
    }
   ]
  },
  {
   "id": "m1u4-q17",
   "lesson": "m1u4-l3",
   "level": 3,
   "q": "Listen to the scale. What kind is it?",
   "hear": [
    {
     "t": "Play the scale",
     "seq": [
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
       "Bb4",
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
     "bpm": 120
    }
   ],
   "options": [
    {
     "t": "Major",
     "why": "In a major scale, the third note would be a half step higher."
    },
    {
     "t": "Only half steps, one key at a time",
     "why": "A scale of only half steps would have more notes, and they’d all be very close together."
    },
    {
     "t": "Natural minor",
     "ok": true,
     "why": "The third, sixth and seventh notes are lower than in a major scale."
    },
    {
     "t": "It isn’t a scale",
     "why": "The notes go up in order, from home to home, so it is a scale."
    }
   ]
  },
  {
   "id": "m1u4-q18",
   "lesson": "m1u4-l3",
   "level": 3,
   "q": "A friend plays a tune slowly and softly, and then fast and loudly. The notes are the same, but the mood changes. What does this show?",
   "options": [
    {
     "t": "Mood depends on more than the scale",
     "ok": true,
     "why": "Your friend changed the speed and the loudness, but not the notes."
    },
    {
     "t": "The tune changed from minor to major",
     "why": "The notes are the same, so the scale is the same, too."
    },
    {
     "t": "Fast music can’t be in a minor key",
     "why": "“Korobeiniki” is in minor, and people dance to it at full speed."
    },
    {
     "t": "Soft notes are lower than loud ones",
     "why": "How loud a note is and how high it is are two different things."
    }
   ]
  },
  {
   "id": "m1u4-q19",
   "lesson": "m1u4-l4",
   "level": 1,
   "q": "Where do you find the **key signature**?",
   "options": [
    {
     "t": "At the very end of the last line of the piece",
     "why": "You need the key signature before you start to play."
    },
    {
     "t": "Under every note that has to change",
     "why": "The key signature is there so that nobody has to write a sign beside every note."
    },
    {
     "t": "Above the title, in large letters",
     "why": "A title may name the key, but the key signature is on the staff."
    },
    {
     "t": "After the clef, at the start of each line",
     "ok": true,
     "why": "On the first line, the time signature comes right after it."
    }
   ]
  },
  {
   "id": "m1u4-q20",
   "lesson": "m1u4-l4",
   "level": 1,
   "q": "The signature has one sharp, on the F line. Which notes does it change?",
   "options": [
    {
     "t": "Only the F on that line",
     "why": "The sharp is written on one line, but it changes the Fs in every octave."
    },
    {
     "t": "Every F, high or low",
     "ok": true,
     "why": "The sharp counts for every F, in all octaves."
    },
    {
     "t": "Only the first F of the piece",
     "why": "The sharp counts until the end of the piece, or until the signature changes."
    },
    {
     "t": "All the notes",
     "why": "The sharp is on the F line, so it changes only the notes called F."
    }
   ]
  },
  {
   "id": "m1u4-q21",
   "lesson": "m1u4-l4",
   "level": 2,
   "q": "Which **major** key has this signature?",
   "score": "M:4/4\nL:1/4\nK:A\nz4|]",
   "scoreAlt": "An empty bar with three sharps in the key signature: F♯, C♯ and G♯.",
   "options": [
    {
     "t": "D major",
     "why": "D major has two sharps, and there are three here."
    },
    {
     "t": "A major",
     "ok": true,
     "why": "The last sharp is G♯, and a half step above it is A."
    },
    {
     "t": "G major",
     "why": "G major has only one sharp, and there are three here."
    },
    {
     "t": "E♭ major",
     "why": "E♭ major has three flats, and here you see three sharps."
    }
   ]
  },
  {
   "id": "m1u4-q22",
   "lesson": "m1u4-l4",
   "level": 2,
   "q": "Which **major** key has two flats, B♭ and E♭?",
   "options": [
    {
     "t": "E♭ major",
     "why": "E♭ major has three flats."
    },
    {
     "t": "F major",
     "why": "F major has only one flat."
    },
    {
     "t": "D major",
     "why": "D major does have two signs, but they’re sharps, not flats."
    },
    {
     "t": "B♭ major",
     "ok": true,
     "why": "The second-to-last flat is B♭, and that’s the name of the key."
    }
   ]
  },
  {
   "id": "m1u4-q23",
   "lesson": "m1u4-l4",
   "level": 3,
   "q": "A tune has one sharp in the signature. It ends on **E**, and E feels like home. Which key is it in?",
   "options": [
    {
     "t": "E minor",
     "ok": true,
     "why": "E is three half steps below G, so E minor has the same signature as G major."
    },
    {
     "t": "G major",
     "why": "G major does have one sharp, but then the tune would feel at home on G."
    },
    {
     "t": "E major",
     "why": "E major has more than one sharp."
    },
    {
     "t": "A minor",
     "why": "A minor has no sharps in its signature, and this tune has one."
    }
   ]
  },
  {
   "id": "m1u4-q24",
   "lesson": "m1u4-l4",
   "level": 3,
   "q": "In G major, a natural sign (♮) stands beside an F in bar 2. There’s another F in bar 3, with no sign. What do you play in bar 3?",
   "options": [
    {
     "t": "A plain F, because the sign still works",
     "why": "The natural sign stopped working at the bar line."
    },
    {
     "t": "F♭, one step lower again",
     "why": "There’s no flat sign here, so you don’t play F♭."
    },
    {
     "t": "F♯, because the signature is back",
     "ok": true,
     "why": "A natural sign works only until the end of its bar, so F is sharp again."
    },
    {
     "t": "Nothing: the note is canceled",
     "why": "A natural sign changes the pitch of a note. It doesn’t remove the note."
    }
   ]
  },
  {
   "id": "m1u4-q25",
   "lesson": "m1u4-l5",
   "level": 1,
   "q": "How do you find the **number** of an interval?",
   "options": [
    {
     "t": "Count only the black keys between the notes",
     "why": "The black keys help you to find the size of an interval, not its number."
    },
    {
     "t": "Count how many times you hear the note",
     "why": "If you count this, you learn how often a note repeats, not how far apart two notes are."
    },
    {
     "t": "Count the letters, with both ends",
     "ok": true,
     "why": "From C to E, for example, you count C, D, E, so it’s a third."
    },
    {
     "t": "Count the half steps, and add one",
     "why": "The half steps tell you the size: major, minor or perfect."
    }
   ]
  },
  {
   "id": "m1u4-q26",
   "lesson": "m1u4-l5",
   "level": 1,
   "q": "Which interval is it from **C** up to the next **G**?",
   "options": [
    {
     "t": "A fifth",
     "ok": true,
     "why": "From C to G, you count five letters: C, D, E, F, G."
    },
    {
     "t": "A fourth",
     "why": "A fourth from C would go up to F."
    },
    {
     "t": "A third",
     "why": "A third from C would go up to E."
    },
    {
     "t": "An octave",
     "why": "An octave from C would go up to the next C."
    }
   ]
  },
  {
   "id": "m1u4-q27",
   "lesson": "m1u4-l5",
   "level": 2,
   "q": "What’s the difference between a **major** third and a **minor** third?",
   "options": [
    {
     "t": "The major third is always played louder",
     "why": "It doesn’t matter for an interval how loud the notes are."
    },
    {
     "t": "The minor third has only two letters",
     "why": "Both thirds cover three letters."
    },
    {
     "t": "The major third is only for happy songs",
     "why": "“Major” means “larger” here. It doesn’t describe a mood."
    },
    {
     "t": "The minor third is a half step smaller",
     "ok": true,
     "why": "A minor third has 3 half steps, and a major third has 4."
    }
   ]
  },
  {
   "id": "m1u4-q28",
   "lesson": "m1u4-l5",
   "level": 2,
   "q": "Look at the two notes. Which interval is it?",
   "score": "M:4/4\nL:1/2\nK:C\nE G|]",
   "scoreAlt": "Two half notes on the treble staff. The first is on the lowest line, and the second is on the next line up.",
   "options": [
    {
     "t": "A second",
     "why": "A second goes from a line to the space next to it."
    },
    {
     "t": "A third",
     "ok": true,
     "why": "The notes are on the first and second lines, E and G. You count three letters: E, F, G."
    },
    {
     "t": "A fourth",
     "why": "A fourth above E would be A, which is in a space."
    },
    {
     "t": "A fifth",
     "why": "A fifth above E would be B, which is on the middle line."
    }
   ]
  },
  {
   "id": "m1u4-q29",
   "lesson": "m1u4-l5",
   "level": 3,
   "q": "D to F is a third with 3 half steps. What’s its full name?",
   "options": [
    {
     "t": "A major third",
     "why": "A major third has 4 half steps."
    },
    {
     "t": "A minor third",
     "ok": true,
     "why": "It covers three letters, and 3 half steps is the smaller of the two sizes."
    },
    {
     "t": "A perfect third",
     "why": "Only fourths, fifths and octaves are called perfect, not thirds."
    },
    {
     "t": "A minor second",
     "why": "D to F covers three letters, not two."
    }
   ]
  },
  {
   "id": "m1u4-q30",
   "lesson": "m1u4-l5",
   "level": 3,
   "q": "Which of these is a **perfect fifth**?",
   "options": [
    {
     "t": "A up to D",
     "why": "A up to D has 4 letters and 5 half steps, so it’s a perfect fourth."
    },
    {
     "t": "A up to F",
     "why": "A up to F has 6 letters, so it’s a sixth."
    },
    {
     "t": "A up to C",
     "why": "A up to C has only 3 letters, so it’s a third."
    },
    {
     "t": "A up to E",
     "ok": true,
     "why": "A up to E has 5 letters and 7 half steps."
    }
   ]
  },
  {
   "id": "m1u4-q31",
   "lesson": "m1u4-l6",
   "level": 1,
   "q": "You want to copy a short tune by ear. What do you notice **first**?",
   "options": [
    {
     "t": "If it goes up, down or stays",
     "ok": true,
     "why": "First you hear the direction, and then the size of each move. The names of the notes can wait."
    },
    {
     "t": "Which letters the notes have",
     "why": "You can find the names later. Listen to the shape of the tune first."
    },
    {
     "t": "Who wrote it, and in which year",
     "why": "It’s interesting to know this, but it won’t help you to copy the tune."
    },
    {
     "t": "Which key signature it has",
     "why": "You can copy a tune without knowing its key."
    }
   ]
  },
  {
   "id": "m1u4-q32",
   "lesson": "m1u4-l6",
   "level": 1,
   "q": "Listen to the two notes. What does the second one do?",
   "hear": [
    {
     "t": "Play the two notes",
     "seq": [
      [
       "D4",
       1
      ],
      [
       "A4",
       2
      ]
     ],
     "bpm": 80
    }
   ],
   "options": [
    {
     "t": "It goes down",
     "why": "Hum both notes. Your voice has to climb."
    },
    {
     "t": "It stays the same",
     "why": "The two notes are clearly different."
    },
    {
     "t": "It goes up",
     "ok": true,
     "why": "The first note was D, and the second was A, which is higher."
    },
    {
     "t": "It gets louder, and the pitch stays",
     "why": "Both notes are equally loud, but the pitch changes."
    }
   ]
  },
  {
   "id": "m1u4-q33",
   "lesson": "m1u4-l6",
   "level": 2,
   "q": "A melody goes **C, D, E, D, C**. How does it move?",
   "options": [
    {
     "t": "Only by leaps",
     "why": "In a leap, you leave several notes out, and this melody doesn’t."
    },
    {
     "t": "Up all the way",
     "why": "The melody turns around at E and comes back down."
    },
    {
     "t": "Only by steps",
     "ok": true,
     "why": "Each note is next to the one before it in the scale."
    },
    {
     "t": "It repeats one note",
     "why": "The melody goes to a different note every time."
    }
   ]
  },
  {
   "id": "m1u4-q34",
   "lesson": "m1u4-l6",
   "level": 2,
   "q": "You’re practicing a short pattern of notes, and it’s too high for your voice. What can you do and still train your ear?",
   "options": [
    {
     "t": "Sing it an octave lower",
     "ok": true,
     "why": "If you sing everything an octave lower, the distances between the notes stay the same."
    },
    {
     "t": "Stop, because you have no ear for music",
     "why": "Some notes are too high for your voice, but that has nothing to do with your ear."
    },
    {
     "t": "Sing only the first note, and guess the others",
     "why": "You’re training your ear for the distances, and you’d lose those if you guessed."
    },
    {
     "t": "Turn the volume of the piano up",
     "why": "Louder notes aren’t lower or higher, so they’d still be too high for you."
    }
   ]
  },
  {
   "id": "m1u4-q35",
   "lesson": "m1u4-l6",
   "level": 3,
   "q": "You hear a jump. You walk up the scale from the first note to the second, and you count **six** notes, with both ends. What’s the interval?",
   "options": [
    {
     "t": "A fifth",
     "why": "For a fifth, you’d count five notes."
    },
    {
     "t": "A seventh",
     "why": "For a seventh, you’d count seven notes."
    },
    {
     "t": "An octave",
     "why": "For an octave, you’d count eight notes."
    },
    {
     "t": "A sixth",
     "ok": true,
     "why": "If you count the notes at both ends, you get the number of the interval."
    }
   ]
  },
  {
   "id": "m1u4-q36",
   "lesson": "m1u4-l6",
   "level": 3,
   "q": "“Twinkle, Twinkle, Little Star” starts on a note, repeats it, and then jumps up. In C, it’s **C, C, G, G**. Which interval is the jump?",
   "options": [
    {
     "t": "A major third",
     "why": "A major third from C would go up to E."
    },
    {
     "t": "A perfect fifth",
     "ok": true,
     "why": "From C to G, you count five letters and seven half steps."
    },
    {
     "t": "A perfect fourth",
     "why": "A perfect fourth from C would go up to F."
    },
    {
     "t": "An octave",
     "why": "An octave from C would go up to the next C."
    }
   ]
  },
  {
   "id": "m1u4-q37",
   "lesson": "m1u4-l7",
   "level": 1,
   "q": "What does it mean to **transpose** a melody?",
   "options": [
    {
     "t": "To play it backward, from the last note to the first",
     "why": "If you play it backward, you get a different tune."
    },
    {
     "t": "To move it to another key, with the same distances",
     "ok": true,
     "why": "The melody starts on another note, but it still sounds like the same tune."
    },
    {
     "t": "To play it faster, but in the same place on the piano",
     "why": "If you play faster, you change the tempo, not the key."
    },
    {
     "t": "To write new words for a melody that already exists",
     "why": "New words change the text, but not the notes."
    }
   ]
  },
  {
   "id": "m1u4-q38",
   "lesson": "m1u4-l7",
   "level": 1,
   "q": "Which number does **E** have in the **C major** scale?",
   "options": [
    {
     "t": "1",
     "why": "Number 1 is C, the home note."
    },
    {
     "t": "4",
     "why": "Number 4 in C major is F."
    },
    {
     "t": "5",
     "why": "Number 5 in C major is G."
    },
    {
     "t": "3",
     "ok": true,
     "why": "Count from the home note: C is 1, D is 2 and E is 3."
    }
   ]
  },
  {
   "id": "m1u4-q39",
   "lesson": "m1u4-l7",
   "level": 2,
   "q": "A tune starts with the numbers **3, 4, 5**. What are these notes in **D major**?",
   "options": [
    {
     "t": "F♯, G, A",
     "ok": true,
     "why": "D is 1, E is 2, F♯ is 3, G is 4 and A is 5."
    },
    {
     "t": "F, G, A",
     "why": "D major has an F♯. With a plain F, you’d be in D minor."
    },
    {
     "t": "E, F, G",
     "why": "These are the notes 3, 4, 5 in C major."
    },
    {
     "t": "D, E, F♯",
     "why": "These are the notes 1, 2, 3 in D major."
    }
   ]
  },
  {
   "id": "m1u4-q40",
   "lesson": "m1u4-l7",
   "level": 2,
   "q": "You move a tune from C major to D major. How far does **every** note go up?",
   "options": [
    {
     "t": "One half step",
     "why": "One half step up from C is only C♯."
    },
    {
     "t": "It’s different for each note",
     "why": "If each note moved by a different distance, the tune itself would change."
    },
    {
     "t": "Two half steps",
     "ok": true,
     "why": "C to D is a whole step, and every note moves by the same distance."
    },
    {
     "t": "Four half steps",
     "why": "Four half steps up from C is E."
    }
   ]
  },
  {
   "id": "m1u4-q41",
   "lesson": "m1u4-l7",
   "level": 3,
   "q": "You move a tune from C major by pressing the next **white** key for every note. Now it sounds different, not only higher. Why?",
   "options": [
    {
     "t": "The piano is out of tune",
     "why": "The piano is fine. The steps between the notes are different now."
    },
    {
     "t": "A tune always changes its color when it moves up",
     "why": "A correct version in D major is higher too, but it still sounds like the same tune."
    },
    {
     "t": "Some distances have changed",
     "ok": true,
     "why": "The white keys from D don’t have the same order of steps as the white keys from C."
    },
    {
     "t": "You played it more slowly than before",
     "why": "The speed isn’t the reason. The notes themselves changed."
    }
   ]
  },
  {
   "id": "m1u4-q42",
   "lesson": "m1u4-l7",
   "level": 3,
   "q": "The tune **G, C, D** is in C major: numbers 5, 1, 2. What is it in **F major**, with the same numbers?",
   "options": [
    {
     "t": "C, F, G",
     "ok": true,
     "why": "In F major, 5 is C, 1 is F and 2 is G."
    },
    {
     "t": "B♭, F, G",
     "why": "B♭ is number 4 in F major."
    },
    {
     "t": "G, F, C",
     "why": "These are the numbers 2, 1 and 5, so the order is different."
    },
    {
     "t": "D, G, A",
     "why": "These are the notes 5, 1, 2 in G major."
    }
   ]
  }
 ],
 "checkpoint": [
  "m1u4-q01",
  "m1u4-q05",
  "m1u4-q08",
  "m1u4-q11",
  "m1u4-q15",
  "m1u4-q17",
  "m1u4-q21",
  "m1u4-q23",
  "m1u4-q27",
  "m1u4-q30",
  "m1u4-q35",
  "m1u4-q39"
 ],
 "cpBank": [
  {
   "id": "m1u4-cp01",
   "lesson": "m1u4-l1",
   "level": 1,
   "q": "How many **half steps** are in one **whole step**?",
   "options": [
    {
     "t": "One",
     "why": "With one half step, you only get to the very next key."
    },
    {
     "t": "Two",
     "ok": true,
     "why": "In a whole step, you leave out one key between the two notes."
    },
    {
     "t": "Three",
     "why": "Three half steps make a minor third."
    },
    {
     "t": "Eight",
     "why": "Eight is the number of letters in an octave."
    }
   ]
  },
  {
   "id": "m1u4-cp02",
   "lesson": "m1u4-l1",
   "level": 2,
   "q": "What’s a **whole step down** from **C**?",
   "options": [
    {
     "t": "B",
     "why": "B is only a half step below C."
    },
    {
     "t": "B♭",
     "ok": true,
     "why": "B is only a half step below C, so you leave it out."
    },
    {
     "t": "A",
     "why": "A is three half steps below C."
    },
    {
     "t": "D",
     "why": "D is a whole step above C, not below it."
    }
   ]
  },
  {
   "id": "m1u4-cp03",
   "lesson": "m1u4-l2",
   "level": 1,
   "q": "Which order of steps gives a **major** scale? (W = whole, H = half)",
   "options": [
    {
     "t": "W H W W H W W",
     "why": "This is the pattern of a natural minor scale."
    },
    {
     "t": "H W W H W W W",
     "why": "This pattern starts with a half step, but a major scale starts with two whole steps."
    },
    {
     "t": "W W W H W W H",
     "why": "The first half step comes one note too late here."
    },
    {
     "t": "W W H W W W H",
     "ok": true,
     "why": "The half steps come after notes 3 and 7."
    }
   ]
  },
  {
   "id": "m1u4-cp04",
   "lesson": "m1u4-l2",
   "level": 2,
   "q": "Which note is missing? **F major: F, G, A, …, C, D, E, F**",
   "options": [
    {
     "t": "B♭",
     "ok": true,
     "why": "B♭ is a half step above A, and no other note in this scale uses the letter B."
    },
    {
     "t": "B",
     "why": "A to B is a whole step, but the pattern asks for a half step."
    },
    {
     "t": "A♯",
     "why": "A♯ is the right key on the piano, but this scale already has a note called A."
    },
    {
     "t": "G♯",
     "why": "G♯ is below A, and the scale is going up."
    }
   ]
  },
  {
   "id": "m1u4-cp05",
   "lesson": "m1u4-l3",
   "level": 2,
   "q": "In a **natural minor** scale, how does the third note compare with the major scale from the same home note?",
   "options": [
    {
     "t": "It’s a half step higher",
     "why": "The third note moves in the other direction."
    },
    {
     "t": "It’s the same note",
     "why": "Notes 1, 2, 4 and 5 are the same in both scales, but the third isn’t."
    },
    {
     "t": "It’s a half step lower",
     "ok": true,
     "why": "Many people notice this change first."
    },
    {
     "t": "It’s an octave lower",
     "why": "The change is much smaller than an octave."
    }
   ]
  },
  {
   "id": "m1u4-cp06",
   "lesson": "m1u4-l3",
   "level": 3,
   "q": "A website says: “Science has shown that all humans hear minor as sad.” What’s the best answer?",
   "options": [
    {
     "t": "It’s true, because sad songs are never written in major",
     "why": "Handel wrote the “Dead March” for funerals, and it’s in major."
    },
    {
     "t": "It’s true for the piano, but not for any other instrument",
     "why": "A minor scale is the same on every instrument."
    },
    {
     "t": "Studies in different places disagree with “all”",
     "ok": true,
     "why": "In Papua New Guinea, people with little contact with Western-style music showed no strong link between minor and sadness."
    },
    {
     "t": "It’s wrong, because nobody connects minor with sadness",
     "why": "Many people do connect the two, especially where Western music is common."
    }
   ]
  },
  {
   "id": "m1u4-cp07",
   "lesson": "m1u4-l4",
   "level": 2,
   "q": "Look at the signature. Which **major** key does it belong to?",
   "score": "M:4/4\nL:1/4\nK:F\nz4|]",
   "scoreAlt": "An empty bar with one flat in the key signature, on the B line.",
   "options": [
    {
     "t": "F major",
     "ok": true,
     "why": "There’s one flat, B♭, and that’s the signature of F major."
    },
    {
     "t": "G major",
     "why": "G major has one sharp, not one flat."
    },
    {
     "t": "B♭ major",
     "why": "B♭ major has two flats, and there’s only one here."
    },
    {
     "t": "C major",
     "why": "C major has no sharps or flats."
    }
   ]
  },
  {
   "id": "m1u4-cp08",
   "lesson": "m1u4-l4",
   "level": 3,
   "q": "Two sharps in the signature, and the tune rests on **B**. Which key is it?",
   "options": [
    {
     "t": "D major",
     "why": "D major does have two sharps, but then the tune would rest on D."
    },
    {
     "t": "B major",
     "why": "B major has more than two sharps."
    },
    {
     "t": "G major",
     "why": "G major has one sharp."
    },
    {
     "t": "B minor",
     "ok": true,
     "why": "B is three half steps below D, so B minor has the same two sharps as D major."
    }
   ]
  },
  {
   "id": "m1u4-cp09",
   "lesson": "m1u4-l5",
   "level": 1,
   "q": "From **E** up to **A**: which interval is it?",
   "options": [
    {
     "t": "A third",
     "why": "A third from E would go up to G."
    },
    {
     "t": "A fourth",
     "ok": true,
     "why": "From E to A, you count four letters: E, F, G, A."
    },
    {
     "t": "A fifth",
     "why": "A fifth from E would go up to B."
    },
    {
     "t": "A second",
     "why": "A second from E would go up to F."
    }
   ]
  },
  {
   "id": "m1u4-cp10",
   "lesson": "m1u4-l5",
   "level": 3,
   "q": "**B up to D** and **C up to E** are both thirds. Are they the same size?",
   "options": [
    {
     "t": "No: C–E is smaller",
     "why": "C–E has 4 half steps, which is one more than B–D."
    },
    {
     "t": "No: B–D is smaller",
     "ok": true,
     "why": "B–D has 3 half steps, and C–E has 4."
    },
    {
     "t": "Yes: both have 3 half steps",
     "why": "B–D has 3 half steps, but C–E has 4."
    },
    {
     "t": "Yes: all thirds are equal",
     "why": "There are two sizes of thirds, major and minor."
    }
   ]
  },
  {
   "id": "m1u4-cp11",
   "lesson": "m1u4-l6",
   "level": 2,
   "q": "Listen. How does this pattern move?",
   "hear": [
    {
     "t": "Play the pattern",
     "seq": [
      [
       "C4",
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
       2
      ]
     ],
     "bpm": 90
    }
   ],
   "options": [
    {
     "t": "Steps up, then a jump down",
     "why": "The pattern goes the other way around. Listen to the first move again."
    },
    {
     "t": "Only steps",
     "why": "The first move is wide, so it isn’t a step."
    },
    {
     "t": "Only jumps",
     "why": "The last moves are small, so they aren’t jumps."
    },
    {
     "t": "A jump up, then steps down",
     "ok": true,
     "why": "The pattern jumps from C up to G and then steps down to F and E."
    }
   ]
  },
  {
   "id": "m1u4-cp12",
   "lesson": "m1u4-l7",
   "level": 2,
   "q": "“Ode to Joy” begins with the numbers **3 3 4 5**. What are the notes in **G major**?",
   "options": [
    {
     "t": "B, B, C, D",
     "ok": true,
     "why": "G is 1, A is 2, B is 3, C is 4 and D is 5."
    },
    {
     "t": "E, E, F, G",
     "why": "These are the notes for C major."
    },
    {
     "t": "A, A, B, C",
     "why": "In G major, these notes would be 2 2 3 4."
    },
    {
     "t": "B, B, C♯, D",
     "why": "Note 4 of G major is a plain C, not C♯."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "music-scales-steps",
   "title": "Scales: steps, major and natural minor",
   "aka": [
    "half step",
    "whole step",
    "semitone",
    "tone",
    "major scale",
    "minor scale",
    "do re mi"
   ],
   "tags": [
    "music",
    "scales"
   ],
   "checked": "2026-12-23",
   "summary": "How half and whole steps build a major or a natural minor scale from any note.",
   "related": ["music-key-signatures","music-intervals","music-keyboard-map","music-scale-systems"],
   "levels": {
    "starter": [
     "A **half step** goes to the very next key on the piano. A **whole step** is two half steps.",
     {
      "key": "**Major:** whole, whole, half, whole, whole, whole, half."
     },
     "Start on any key, follow the pattern, and you have that major scale."
    ],
    "builder": [
     {
      "key": "**Natural minor:** whole, half, whole, whole, half, whole, whole."
     },
     {
      "fig": "<svg viewBox=\"0 0 340 108\"><rect class=\"kw\" x=\"2.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"44.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"86.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"128.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"170.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"212.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"254.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"296.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kb\" x=\"28.0\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"77.6\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"152.8\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"199.8\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"246.9\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><text class=\"kt\" x=\"23.0\" y=\"95\" text-anchor=\"middle\">C</text><text class=\"kt\" x=\"65.0\" y=\"95\" text-anchor=\"middle\">D</text><text class=\"kt\" x=\"107.0\" y=\"95\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"149.0\" y=\"95\" text-anchor=\"middle\">F</text><text class=\"kt\" x=\"191.0\" y=\"95\" text-anchor=\"middle\">G</text><text class=\"kt\" x=\"233.0\" y=\"95\" text-anchor=\"middle\">A</text><text class=\"kt\" x=\"275.0\" y=\"95\" text-anchor=\"middle\">B</text><text class=\"kt\" x=\"317.0\" y=\"95\" text-anchor=\"middle\">C</text></svg>",
      "alt": "Piano keys from C to the next C, with the names of the white keys: C, D, E, F, G, A, B, C.",
      "cap": "There’s no black key between E and F, or between B and C."
     },
     "From C, the white keys give C major. From A, they give A natural minor.",
     "Compared with major, natural minor has a lower third, sixth and seventh note.",
     "Use each letter once: F major has B♭, not A♯."
    ],
    "pro": [
     "**Other minors:** pieces in minor often raise the seventh note (harmonic minor), or the sixth and the seventh on the way up (melodic minor).",
     "**Relative keys** share their notes, such as C major and A minor. **Parallel keys** share their home note, such as C major and C minor.",
     "**Mood:** the link between minor and sadness is strong in Western listening habits. Studies in Papua New Guinea and Pakistan suggest that it depends a lot on the music that people know.",
     "Major and minor are two families among many. Other traditions use five-note scales, or steps that aren’t on a piano."
    ]
   }
  },
  {
   "id": "music-key-signatures",
   "title": "Key signatures up to three sharps or flats",
   "aka": [
    "key signature",
    "sharps and flats at the start",
    "circle of fifths",
    "relative minor"
   ],
   "tags": [
    "music",
    "reading"
   ],
   "checked": "2026-12-23",
   "summary": "What the sharps or flats at the start of a line mean, and how to find the key.",
   "related": ["music-scales-steps","music-sharps-flats"],
   "levels": {
    "starter": [
     "Sharps or flats at the start of a line work for **every** note with that letter, high or low.",
     "One sharp is always F♯. One flat is always B♭."
    ],
    "builder": [
     {
      "key": "**Sharps:** a half step above the last sharp is the major home note. **Flats:** the second-to-last flat is the major home note."
     },
     {
      "table": [
       [
        "Key",
        "Notes",
        "Signature"
       ],
       [
        "C major",
        "C, D, E, F, G, A, B",
        "none"
       ],
       [
        "G major",
        "G, A, B, C, D, E, F♯",
        "F♯"
       ],
       [
        "D major",
        "D, E, F♯, G, A, B, C♯",
        "F♯, C♯"
       ],
       [
        "A major",
        "A, B, C♯, D, E, F♯, G♯",
        "F♯, C♯, G♯"
       ],
       [
        "F major",
        "F, G, A, B♭, C, D, E",
        "B♭"
       ],
       [
        "B♭ major",
        "B♭, C, D, E♭, F, G, A",
        "B♭, E♭"
       ],
       [
        "E♭ major",
        "E♭, F, G, A♭, B♭, C, D",
        "B♭, E♭, A♭"
       ]
      ]
     },
     "One flat has no second-to-last flat: it’s F major.",
     "The relative minor is three half steps below the major home: G major and E minor, for example."
    ],
    "pro": [
     "**Order of sharps:** F, C, G, D, A, E, B. **Order of flats:** the same letters backward: B, E, A, D, G, C, F.",
     "Each new sharp key starts a perfect fifth higher than the last one: C, G, D, A. Each new flat key starts a perfect fifth lower: C, F, B♭, E♭. Drawn as a ring, this is called the circle of fifths.",
     "A sign beside a note (♯, ♭ or ♮) works until the end of its bar. Then the signature is back."
    ]
   }
  },
  {
   "id": "music-intervals",
   "title": "Intervals: naming the distance between two notes",
   "aka": [
    "third",
    "fifth",
    "octave",
    "perfect fifth",
    "major third",
    "minor third"
   ],
   "tags": [
    "music",
    "ear training"
   ],
   "checked": "2026-12-23",
   "summary": "Count letters for the number, and half steps for the size.",
   "related": ["music-scales-steps","music-chord-basics"],
   "levels": {
    "starter": [
     "An **interval** is the distance between two notes. Count the letters, with both ends: C to G is C, D, E, F, G, so it’s a fifth.",
     "Next-door notes are a second. An octave is eight letters."
    ],
    "builder": [
     {
      "table": [
       [
        "Interval",
        "Half steps"
       ],
       [
        "minor 2nd",
        "1"
       ],
       [
        "major 2nd",
        "2"
       ],
       [
        "minor 3rd",
        "3"
       ],
       [
        "major 3rd",
        "4"
       ],
       [
        "perfect 4th",
        "5"
       ],
       [
        "perfect 5th",
        "7"
       ],
       [
        "minor 6th",
        "8"
       ],
       [
        "major 6th",
        "9"
       ],
       [
        "minor 7th",
        "10"
       ],
       [
        "major 7th",
        "11"
       ],
       [
        "perfect octave",
        "12"
       ]
      ]
     },
     "**Major** is the larger size, and **minor** is a half step smaller. Fourths, fifths and octaves are called **perfect**.",
     "**By eye:** odd numbers go from line to line or from space to space. Even numbers go from a line to a space, or from a space to a line."
    ],
    "pro": [
     "**Six half steps** can be an augmented fourth (F–B) or a diminished fifth (B–F). It’s also called the tritone.",
     "**Turn an interval upside down,** and the two numbers add up to 9: a third (C–E) becomes a sixth (E–C). Major becomes minor, minor becomes major, and perfect stays perfect.",
     "Notes can sound alike and have different names: C–E♭ is a minor third, and C–D♯ is an augmented second."
    ]
   }
  }
 ],
 "terms": [
  {
   "id": "music-half-step",
   "term": "Half step",
   "def": "The distance from one piano key to the very next key, black or white. In British English: semitone.",
   "codex": "music-scales-steps"
  },
  {
   "id": "music-whole-step",
   "term": "Whole step",
   "def": "Two half steps: there’s one key between the two notes. In British English: tone.",
   "codex": "music-scales-steps"
  },
  {
   "id": "music-scale",
   "term": "Scale",
   "def": "A set of notes in order of pitch, from which a tune can choose its notes.",
   "codex": "music-scales-steps"
  },
  {
   "id": "music-major-scale",
   "term": "Major scale",
   "def": "A scale with the steps whole, whole, half, whole, whole, whole, half.",
   "codex": "music-scales-steps"
  },
  {
   "id": "music-minor-scale",
   "term": "Minor scale",
   "def": "A scale with a lower third note than major. The natural minor steps are whole, half, whole, whole, half, whole, whole.",
   "codex": "music-scales-steps"
  },
  {
   "id": "music-key",
   "term": "Key (of a piece)",
   "def": "The home note and the scale that a piece is built around, such as G major. (A key is also a thing you press on a piano.)",
   "codex": "music-key-signatures"
  },
  {
   "id": "music-key-signature",
   "term": "Key signature",
   "def": "The sharps or flats at the start of each line of music. They work for every note with those letters.",
   "codex": "music-key-signatures"
  },
  {
   "id": "music-interval",
   "term": "Interval",
   "def": "The distance between two notes. Its number is the count of letters, with both ends.",
   "codex": "music-intervals"
  },
  {
   "id": "music-transpose",
   "term": "Transpose",
   "def": "To move music to another key and keep all its distances the same.",
   "codex": "music-key-signatures"
  }
 ]
});
