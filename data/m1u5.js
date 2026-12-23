/* Music Foundations, Unit 5. Made by dev/music-track/build_m1u5.js */
ICA.addUnit({
 "id": "m1u5",
 "track": "m1",
 "n": 5,
 "title": "Chords and How Songs Are Built",
 "icon": "🎹",
 "blurb": "Put three notes together, find the chords that belong to a key, read a chord chart, and hear how songs are put together. Then give an old tune new chords.",
 "goals": [
  "Build major and minor chords on the piano, and hear the difference",
  "Use I, IV, V and vi in C, G and F major",
  "Read a chord chart with repeats",
  "Hear the plan of a song or a piece",
  "Choose your own chords for a melody"
 ],
 "lessons": [
  {
   "id": "m1u5-l1",
   "title": "Three notes together",
   "minutes": 45,
   "goals": [
    "Build a three-note chord on the piano",
    "Hear the difference between a major and a minor chord",
    "Turn one into the other by moving a single key",
    "Read a simple chord on the staff"
   ],
   "hook": {
    "q": "Three keys sound together: C, E and G. You’d like to change the mood of that sound. How many of the three keys do you have to move?",
    "options": [
     "Just one, by the smallest possible step",
     "Two of them",
     "All three"
    ],
    "answer": 0,
    "reveal": "**Just one, and it only moves to the key right next to it.** The middle note goes from E to E♭, and a major chord becomes a minor chord. In a minute you’ll do it yourself."
   },
   "learn": [
    {
     "h": "Hear them stack up",
     "body": [
      {
       "lead": "Listen first. The notes are the same three both times."
      },
      {
       "hear": [
        {
         "t": "One by one",
         "bpm": 90,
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
           2
          ]
         ],
         "say": "C, then E, then G."
        },
        {
         "t": "All together",
         "bpm": 90,
         "seq": [
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           4
          ]
         ],
         "say": "C, E and G at the same moment."
        }
       ]
      },
      "One by one, they make a little [[music-melody|melody]]. Together, they melt into one fuller sound: that’s [[music-harmony|harmony]]. Notes that sound together like this make a **[[music-chord|chord]]**. Most of the songs that you know are a melody with chords underneath."
     ]
    },
    {
     "h": "Build your first chord",
     "body": [
      "Your hand does this: **press one, skip one, press one, skip one, press one.** Only the white keys count for now.",
      {
       "fig": "<svg viewBox=\"0 0 340 118\"><rect class=\"kw on\" x=\"2.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"98.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"146.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw on\" x=\"194.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"4\" width=\"48.0\" height=\"110\" rx=\"3\"/><rect class=\"kb\" x=\"31.8\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"88.4\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"174.3\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"228.1\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><rect class=\"kb\" x=\"281.8\" y=\"4\" width=\"27.8\" height=\"66.0\" rx=\"2\"/><text class=\"kt\" x=\"26.0\" y=\"105\" text-anchor=\"middle\">C</text><text class=\"kt\" x=\"122.0\" y=\"105\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"218.0\" y=\"105\" text-anchor=\"middle\">G</text></svg>",
       "alt": "Seven white keys from C to B. The first, third and fifth are marked C, E and G. D and F, between them, are skipped.",
       "cap": "C, skip D, E, skip F, G."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Start on **C**.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "C."
         },
         {
          "ask": "Skip along to **E**.",
          "ok": [
           "E"
          ],
          "hint": "E is just right of the two black keys.",
          "yes": "E.",
          "keep": true
         },
         {
          "ask": "And **G**.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G.",
          "keep": true
         }
        ],
        "done": "Now press all three together. That’s a **C chord**!"
       },
       "cap": "On a phone, use three fingers, and try **Big piano** if the keys feel narrow. With a mouse, play them quickly one after another."
      },
      "A chord of three notes stacked this way is a **[[music-triad|triad]]**. The note you started from is its **[[music-root|root]]**, and it gives the chord its name.",
      "The shape stays the same when you slide it along. Try it from F, then from G.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Start on **F**.",
          "ok": [
           "F"
          ],
          "hint": "F is just left of three black keys.",
          "yes": "F."
         },
         {
          "ask": "Skip along to **A**.",
          "ok": [
           "A"
          ],
          "hint": "A is between the second and third of the three black keys.",
          "yes": "A.",
          "keep": true
         },
         {
          "ask": "And **C**.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "C.",
          "keep": true
         },
         {
          "ask": "Press them together. Then start on **G**.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G."
         },
         {
          "ask": "Skip along to **B**.",
          "ok": [
           "B"
          ],
          "hint": "B is just right of three black keys.",
          "yes": "B.",
          "keep": true
         },
         {
          "ask": "And **D**.",
          "ok": [
           "D"
          ],
          "hint": "D is between the two black keys.",
          "yes": "D.",
          "keep": true
         }
        ],
        "done": "C, F and G: three chords, one hand shape."
       }
      }
     ]
    },
    {
     "h": "Move one key, change the mood",
     "body": [
      "Same root, two chords. Listen to each one a few times.",
      {
       "hear": [
        {
         "t": "Sound A",
         "bpm": 70,
         "seq": [
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           4
          ]
         ],
         "say": "C, E and G."
        },
        {
         "t": "Sound B",
         "bpm": 70,
         "seq": [
          [
           [
            "C4",
            "D#4",
            "G4"
           ],
           4
          ]
         ],
         "say": "C, E♭ and G. Only the middle note is lower."
        }
       ]
      },
      "Sound A is a **[[music-major-chord|major chord]]**. Sound B is a **[[music-minor-chord|minor chord]]**. Now feel how close they are.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Build the C chord again: press **C**.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "C."
         },
         {
          "ask": "Skip along to **E**.",
          "ok": [
           "E"
          ],
          "hint": "E is just right of the two black keys.",
          "yes": "E.",
          "keep": true
         },
         {
          "ask": "And **G**.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G.",
          "keep": true
         },
         {
          "ask": "Press them together. Now start once more on **C**.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "C."
         },
         {
          "ask": "This time, press the **black key just left of E**. It’s E♭.",
          "ok": [
           "D#"
          ],
          "hint": "E♭ is the right one of the two black keys.",
          "yes": "E♭. That’s the one that changed.",
          "keep": true
         },
         {
          "ask": "And **G**, the same as before.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G.",
          "keep": true
         }
        ],
        "done": "Together: **C minor**. Go back and forth between E and E♭ until your ear knows both."
       }
      },
      "Many people who grew up with Western music hear major as bright and minor as darker or softer. That’s an offer, not a rule. A fast minor dance can be great fun, and a slow major song can break your heart."
     ]
    },
    {
     "h": "Why the middle note matters",
     "body": [
      "Count the **[[music-half-step|half steps]]**, the moves from one key to the very next one, black or white.",
      {
       "table": [
        [
         "Chord",
         "Root to middle",
         "Middle to top",
         "Root to top"
        ],
        [
         "Major",
         "4 half steps",
         "3 half steps",
         "7"
        ],
        [
         "Minor",
         "3 half steps",
         "4 half steps",
         "7"
        ]
       ]
      },
      "The outer two notes stay where they are. The middle one leans up or down, and your ear notices at once.",
      {
       "h": "Your turn"
      },
      "Start on D and use only white keys: D, F, A. Count the half steps from D to F. Is this chord major or minor?",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "marks": [
         "D4",
         "F4",
         "A4"
        ],
        "say": "D, F and A are marked. Play them, and count from D to F."
       }
      },
      {
       "h": "Check your turn"
      },
      "D to D♯, to E, to F: **three** half steps. So it’s **minor**, D minor. For D major you’d need F♯ in the middle: D–F♯–A."
     ]
    },
    {
     "h": "White keys only: six chords for free",
     "body": [
      "Put the skip-one shape on each white key and you get chords without a single black key. Some are major and some are minor. The keys decide, not you.",
      {
       "table": [
        [
         "Start on",
         "Notes",
         "Chord",
         "Written"
        ],
        [
         "C",
         "C–E–G",
         "C major",
         "C"
        ],
        [
         "D",
         "D–F–A",
         "D minor",
         "Dm"
        ],
        [
         "E",
         "E–G–B",
         "E minor",
         "Em"
        ],
        [
         "F",
         "F–A–C",
         "F major",
         "F"
        ],
        [
         "G",
         "G–B–D",
         "G major",
         "G"
        ],
        [
         "A",
         "A–C–E",
         "A minor",
         "Am"
        ]
       ]
      },
      "A capital letter alone means major. A small **m** means minor. So **Am** is A minor, and **A** is A major.",
      {
       "tip": "What about B? With white keys only, B–D–F is neither major nor minor. It sounds tense and unfinished, and songs use it less. We’ll leave it in peace today."
      }
     ]
    },
    {
     "h": "How a chord looks on paper",
     "body": [
      "Notes that share one stem, or stand exactly above each other, are played together. Tap each stack to hear it.",
      {
       "score": "M:4/4\nL:1/1\nK:C\n[CEG] | [DFA] | [FAc] | [GBd] |]",
       "alt": "Four stacks of three notes on the treble staff: C major, D minor, F major and G major. Each looks like a small snowman.",
       "cap": "C, Dm, F, G. Each one looks like a small snowman.",
       "bpm": 100
      },
      "That’s the skip-one shape again. If the root is on a line, all three notes are on lines. If it’s in a space, all three are in spaces."
     ]
    },
    {
     "h": "Same three notes, new order",
     "body": [
      {
       "hear": [
        {
         "t": "C at the bottom",
         "bpm": 80,
         "seq": [
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           3
          ]
         ],
         "say": "C, E, G from low to high."
        },
        {
         "t": "E at the bottom",
         "bpm": 80,
         "seq": [
          [
           [
            "E4",
            "G4",
            "C5"
           ],
           3
          ]
         ],
         "say": "E, G and a higher C."
        },
        {
         "t": "G at the bottom",
         "bpm": 80,
         "seq": [
          [
           [
            "G4",
            "C5",
            "E5"
           ],
           3
          ]
         ],
         "say": "G, then a higher C and E."
        }
       ]
      },
      "All three are still a C chord. The **set of notes** gives the name, not the order. The lowest note only changes the color a little, and it often saves your hand a long jump.",
      {
       "h": "Where you’ll see this, and common mix-ups"
      },
      "Chords are under your fingers on a piano, a guitar, a ukulele and an accordion. A choir makes them too, one voice for each note.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Pressing three keys right next to each other",
         "Skip a white key each time"
        ],
        [
         "Reading “Am” as “A major”",
         "Small m means minor. Major is the letter alone"
        ],
        [
         "Thinking minor always means sad",
         "Listen to the speed, the rhythm and the words as well"
        ]
       ]
      },
      {
       "terms": [
        "music-chord",
        "music-triad",
        "music-root",
        "music-major-chord",
        "music-minor-chord"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u5-l1-x1",
     "after": 1,
     "type": "keys",
     "q": "Build an **F major** chord from its root, with only white keys.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press the **root**.",
        "ok": [
         "F"
        ],
        "hint": "F is just left of three black keys.",
        "yes": "F."
       },
       {
        "ask": "Now the **middle** note.",
        "ok": [
         "A"
        ],
        "hint": "A is between the second and third of the three black keys.",
        "yes": "A.",
        "keep": true
       },
       {
        "ask": "And the **top** note.",
        "ok": [
         "C"
        ],
        "hint": "C is just left of two black keys.",
        "yes": "C.",
        "keep": true
       }
      ],
      "done": "Press all three together."
     },
     "why": "F major is F–A–C. Each time, you skip one white key: G, then B."
    },
    {
     "id": "m1u5-l1-x2",
     "after": 2,
     "type": "mcq",
     "q": "Listen to the two chords. Which one is **minor**?",
     "hear": [
      {
       "t": "Sound A",
       "bpm": 70,
       "seq": [
        [
         [
          "G4",
          "B4",
          "D5"
         ],
         4
        ]
       ]
      },
      {
       "t": "Sound B",
       "bpm": 70,
       "seq": [
        [
         [
          "G4",
          "A#4",
          "D5"
         ],
         4
        ]
       ]
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "This one is G major. Play it next to the other, and listen for the middle note: here it’s higher."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "This is G minor, G–B♭–D. Its middle note is one half step lower than in G major."
      },
      {
       "t": "Both of them",
       "why": "They aren’t the same. The bottom and top notes match, but the middle note moves."
      }
     ]
    },
    {
     "id": "m1u5-l1-x3",
     "after": 3,
     "type": "number",
     "q": "How many **half steps** are there from the root of a **minor** chord up to its middle note?",
     "answer": 3,
     "tol": 0,
     "unit": "half steps",
     "why": "C to C♯, to D, to E♭: three. A major chord has four.",
     "wrongs": [
      {
       "v": 4,
       "why": "Four is for a major chord. Minor is one smaller."
      },
      {
       "v": 7,
       "why": "Seven is the distance from the root to the top note."
      },
      {
       "v": 2,
       "why": "Two half steps make one whole step, such as C to D. That’s too close."
      }
     ],
     "hint2": "Start on C and count each move to the next key, black keys too, until you reach E♭."
    },
    {
     "id": "m1u5-l1-x4",
     "after": 3,
     "type": "keys",
     "q": "Here’s a small change. Build **D minor**, then **D major**.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "D minor: press **D**.",
        "ok": [
         "D"
        ],
        "hint": "D is between the two black keys.",
        "yes": "D."
       },
       {
        "ask": "Skip along to **F**.",
        "ok": [
         "F"
        ],
        "hint": "F is just left of three black keys.",
        "yes": "F.",
        "keep": true
       },
       {
        "ask": "And **A**.",
        "ok": [
         "A"
        ],
        "hint": "A is between the second and third of the three black keys.",
        "yes": "A.",
        "keep": true
       },
       {
        "ask": "Now D major: **D** again.",
        "ok": [
         "D"
        ],
        "hint": "D is between the two black keys.",
        "yes": "D."
       },
       {
        "ask": "Which key goes in the **middle** this time? It’s one half step higher than F.",
        "ok": [
         "F#"
        ],
        "hint": "F♯ is the first of the three black keys, just right of F.",
        "yes": "F♯. That’s the change.",
        "keep": true
       },
       {
        "ask": "And **A**.",
        "ok": [
         "A"
        ],
        "hint": "A is between the second and third of the three black keys.",
        "yes": "A.",
        "keep": true
       }
      ],
      "done": "One key moved, and the chord changed its mood."
     },
     "why": "D minor is D–F–A. D major is D–F♯–A. Only the middle note is different."
    },
    {
     "id": "m1u5-l1-x5",
     "after": 4,
     "type": "sort",
     "q": "Major or minor? Count from the first note to the second: four half steps, or three.",
     "buckets": [
      "Major",
      "Minor"
     ],
     "items": [
      {
       "t": "F–A–C",
       "b": 0,
       "why": "F to A is 4 half steps, so this is F major."
      },
      {
       "t": "A–C–E",
       "b": 1,
       "why": "A to C is 3 half steps, so this is A minor."
      },
      {
       "t": "G–B–D",
       "b": 0,
       "why": "G to B is 4 half steps, so this is G major."
      },
      {
       "t": "E–G–B",
       "b": 1,
       "why": "E to G is 3 half steps, so this is E minor."
      },
      {
       "t": "D–F–A",
       "b": 1,
       "why": "D to F is 3 half steps, so this is D minor."
      },
      {
       "t": "C–E–G",
       "b": 0,
       "why": "C to E is 4 half steps, so this is C major."
      }
     ]
    },
    {
     "id": "m1u5-l1-x6",
     "after": 5,
     "type": "mcq",
     "q": "Read the three notes from the bottom up. Which chord is this?",
     "score": "M:4/4\nL:1/1\nK:C\n[EGB] |]",
     "scoreAlt": "Three notes stacked on the treble staff, on the first, second and third lines from the bottom.",
     "options": [
      {
       "t": "E minor",
       "ok": true,
       "why": "The lines from the bottom are E, G and B. E to G is three half steps, so it’s minor."
      },
      {
       "t": "G major",
       "why": "G major is G–B–D. It shares G and B, but this stack starts on E and has no D."
      },
      {
       "t": "C major",
       "why": "C major is C–E–G. This stack has a B at the top, and no C."
      },
      {
       "t": "E major",
       "why": "E major is E–G♯–B. It would need a sharp sign in front of the G."
      }
     ]
    },
    {
     "id": "m1u5-l1-x7",
     "after": 6,
     "type": "spot",
     "q": "Imagine a friend’s notes after a first piano lesson. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "A triad has three notes.",
       "flag": false,
       "why": "Yes. “Tri” means three, as in triangle."
      },
      " ",
      {
       "t": "Dm means D major.",
       "flag": true,
       "why": "The small m means minor."
      },
      " ",
      {
       "t": "The root gives the chord its name.",
       "flag": false,
       "why": "A chord built up from F is an F chord."
      },
      " ",
      {
       "t": "If I play E–G–C, it’s no longer a C chord.",
       "flag": true,
       "why": "The set of notes is the same, so it’s still C."
      },
      " ",
      {
       "t": "From major to minor, the middle note goes down a half step.",
       "flag": false,
       "why": "E to E♭ in a C chord, for example."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Chords are everywhere. Go and catch two.",
    "tasks": [
     {
      "t": "Major or minor in the wild",
      "how": [
       "Put on a song that you like, or remember one.",
       "Listen for the first chord under the voice.",
       "Does it feel closer to the C major or the C minor sound on the piano above? A guess is fine."
      ],
      "write": "The song starts with a sound that feels… to me, because…"
     },
     {
      "t": "One-key mood change",
      "how": [
       "On the piano in this lesson, play C–E–G slowly eight times, one note after another.",
       "Then do the same with E♭ in place of E.",
       "No sound today? Watch the keys, and tap the shape on a table with your thumb, middle finger and little finger."
      ],
      "write": "The place where I noticed the change was…"
     }
    ],
    "proof": "The name of the song, or one sentence about what changed for you."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Triads”",
     "note": "It goes further than this lesson. The first part, on major and minor, is enough for now."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Triads",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/triads/"
    },
    {
     "t": "OpenLearn, An introduction to music theory: Harmony, the triad",
     "url": "https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-7"
    },
    {
     "t": "Columbia University: Hearing Major and Minor",
     "url": "https://www.columbia.edu/itc/music/training/test/lesson3/lesson3.html"
    },
    {
     "t": "University of Edinburgh: Fundamentals of Music Theory (open textbook)",
     "url": "https://open.umn.edu/opentextbooks/textbooks/fundamentals-of-music-theory"
    }
   ]
  },
  {
   "id": "m1u5-l2",
   "title": "Chords in a key, and coming home",
   "minutes": 45,
   "goals": [
    "Hear when a line of chords has come home, and when it hasn’t",
    "Find the four most useful chords in C, G and F major",
    "Use the numbers I, IV, V and vi",
    "Say what the chord V does to your ear"
   ],
   "hook": {
    "q": "Think of “Twinkle, Twinkle, Little Star”. What’s the smallest number of different chords from this lesson that can go with the whole tune?",
    "options": [
     "3",
     "7",
     "12"
    ],
    "answer": 0,
    "reveal": "**Three.** Every note of the tune belongs to one of three chords. The same three can carry a huge number of folk songs, hymns, blues and dance tunes. Today you meet them, and a fourth friend."
   },
   "learn": [
    {
     "h": "Wait, is that the end?",
     "body": [
      {
       "lead": "Listen to both. Which one feels finished?"
      },
      {
       "hear": [
        {
         "t": "Sound A",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, F, C, G, 2 beats each."
        },
        {
         "t": "Sound B",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, F, G, C, 2 beats each."
        }
       ]
      },
      "Many people hear Sound A stop in the doorway, with one foot in the air. Sound B walks in and sits down. The chord at the end of B is the same one it started with: C.",
      "In this kind of music, one chord feels like **home**. It’s the chord built on the first note of the [[music-key|key]], and it’s called the **[[music-tonic|tonic]]**."
     ]
    },
    {
     "h": "Three chords from one scale",
     "body": [
      "Take the C major [[music-scale|scale]] and number its notes. Then build a chord on notes 1, 4 and 5, using only notes of the scale.",
      {
       "fig": "<svg viewBox=\"0 0 340 108\"><rect class=\"kw on\" x=\"2.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"44.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"86.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"128.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"170.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"212.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"254.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"296.0\" y=\"4\" width=\"42.0\" height=\"100\" rx=\"3\"/><rect class=\"kb\" x=\"28.0\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"77.6\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"152.8\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"199.8\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"246.9\" y=\"4\" width=\"24.4\" height=\"60.0\" rx=\"2\"/><text class=\"kt\" x=\"23.0\" y=\"95\" text-anchor=\"middle\">1</text><text class=\"kt\" x=\"65.0\" y=\"95\" text-anchor=\"middle\">2</text><text class=\"kt\" x=\"107.0\" y=\"95\" text-anchor=\"middle\">3</text><text class=\"kt\" x=\"149.0\" y=\"95\" text-anchor=\"middle\">4</text><text class=\"kt\" x=\"191.0\" y=\"95\" text-anchor=\"middle\">5</text><text class=\"kt\" x=\"233.0\" y=\"95\" text-anchor=\"middle\">6</text><text class=\"kt\" x=\"275.0\" y=\"95\" text-anchor=\"middle\">7</text><text class=\"kt\" x=\"317.0\" y=\"95\" text-anchor=\"middle\">1</text></svg>",
       "alt": "The white keys from C to the next C, numbered 1 to 7, and then 1 again.",
       "cap": "C is 1, F is 4, G is 5."
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Chord on note 1: press **C**.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "C."
         },
         {
          "ask": "Skip along to **E**.",
          "ok": [
           "E"
          ],
          "hint": "E is just right of the two black keys.",
          "yes": "E.",
          "keep": true
         },
         {
          "ask": "And **G**.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G.",
          "keep": true
         },
         {
          "ask": "Chord on note 4: press **F**.",
          "ok": [
           "F"
          ],
          "hint": "F is just left of three black keys.",
          "yes": "F."
         },
         {
          "ask": "Skip along to **A**.",
          "ok": [
           "A"
          ],
          "hint": "A is between the second and third of the three black keys.",
          "yes": "A.",
          "keep": true
         },
         {
          "ask": "And **C**.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "C.",
          "keep": true
         },
         {
          "ask": "Chord on note 5: press **G**.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G."
         },
         {
          "ask": "Skip along to **B**.",
          "ok": [
           "B"
          ],
          "hint": "B is just right of three black keys.",
          "yes": "B.",
          "keep": true
         },
         {
          "ask": "And **D**.",
          "ok": [
           "D"
          ],
          "hint": "D is between the two black keys.",
          "yes": "D.",
          "keep": true
         }
        ],
        "done": "Press each set together, in this order: C, F, G, and C again. You’re home."
       }
      },
      "Musicians write these numbers in Roman numerals: **I** (one), **IV** (four) and **V** (five). In a major key, all three chords are major."
     ]
    },
    {
     "h": "The chord that wants to go home",
     "body": [
      "Play this one, and stop in the middle on purpose.",
      {
       "hear": [
        {
         "t": "V… and stop",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "G2",
             4,
             0.8
            ]
           ]
          }
         ],
         "say": "Only the chord G."
        },
        {
         "t": "V, then I",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "G2",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ]
           ]
          }
         ],
         "say": "The chord G, then the chord C."
        }
       ]
      },
      "V is called the **[[music-dominant|dominant]]**. After a few chords in C major, it seems to lean forward. One reason: it contains B, and B is only a half step below C. That note is so close to home that you can almost hear the key in the lock.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Build V: press **G**.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G."
         },
         {
          "ask": "Then **B**.",
          "ok": [
           "B"
          ],
          "hint": "B is just right of three black keys.",
          "yes": "B.",
          "keep": true
         },
         {
          "ask": "Then **D**.",
          "ok": [
           "D"
          ],
          "hint": "D is between the two black keys.",
          "yes": "D.",
          "keep": true
         },
         {
          "ask": "Now press only **B**, and wait a moment.",
          "ok": [
           "B"
          ],
          "hint": "B is just right of three black keys.",
          "yes": "Do you hear it leaning?"
         },
         {
          "ask": "Let it go home: press **C**, just to its right.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "Home."
         }
        ],
        "done": "That tiny step is a big part of the pull from V to I."
       }
      },
      "IV is different. It takes you away from home, but gently, like a walk around the block.",
      {
       "tip": "This pull is a habit of the ear, learned from lots of music that uses it. Many musical traditions don’t work with chords at all, and make you feel “home” in other ways."
      }
     ]
    },
    {
     "h": "A softer friend: vi",
     "body": [
      "Now a surprise. Listen to the last chord.",
      {
       "hear": [
        {
         "t": "Home",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, F, G, C, 2 beats each."
        },
        {
         "t": "Almost home",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, F, G, Am, 2 beats each."
        }
       ]
      },
      "In the second one, the last chord is A minor, built on note 6. We write it **vi**, in small letters, because it’s minor. It shares two notes with C: C–E–G and A–C–E both have C and E. So your ear gets something like home, with the furniture moved."
     ]
    },
    {
     "h": "The same four in other keys",
     "body": [
      "Why use numbers? Because a singer may say, “That’s too high for me.” The key changes, but the numbers don’t.",
      {
       "table": [
        [
         "Number",
         "In C major",
         "In G major",
         "In F major"
        ],
        [
         "I",
         "C",
         "G",
         "F"
        ],
        [
         "IV",
         "F",
         "C",
         "B♭"
        ],
        [
         "V",
         "G",
         "D",
         "C"
        ],
        [
         "vi",
         "Am",
         "Em",
         "Dm"
        ]
       ]
      },
      {
       "hear": [
        {
         "t": "In C",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, F, G, C, 2 beats each."
        },
        {
         "t": "In G",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "D4",
              "F#4",
              "A4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "D3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords G, C, D, G, 2 beats each."
        },
        {
         "t": "In F",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "A#3",
              "D4",
              "F4"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "F2",
             2,
             0.8
            ],
            [
             "A#2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords F, B♭, C, F, 2 beats each."
        }
       ]
      },
      "Three times the same little journey, from three different front doors.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "F major has one flat, B♭. So chord IV in F starts on a black key. Press **B♭**.",
          "ok": [
           "A#"
          ],
          "hint": "B♭ is the last of the three black keys, just left of B.",
          "yes": "B♭."
         },
         {
          "ask": "Skip along to **D**.",
          "ok": [
           "D"
          ],
          "hint": "D is between the two black keys.",
          "yes": "D.",
          "keep": true
         },
         {
          "ask": "And **F**.",
          "ok": [
           "F"
          ],
          "hint": "F is just left of three black keys.",
          "yes": "F.",
          "keep": true
         }
        ],
        "done": "That’s IV in F major: B♭–D–F."
       }
      }
     ]
    },
    {
     "h": "Work it out yourself",
     "body": [
      {
       "ol": [
        "Write the seven notes of the key, with its sharps or flats.",
        "Count up to note 1, 4, 5 or 6.",
        "From there: take one, skip one, take one, skip one, take one. After note 7, go back to 1."
       ]
      },
      {
       "h": "Your turn"
      },
      "The key of G major has one sharp: G, A, B, C, D, E, F♯. Write down the notes of I, IV, V and vi.",
      {
       "h": "Check your turn"
      },
      {
       "table": [
        [
         "Number",
         "Chord",
         "Notes"
        ],
        [
         "I",
         "G",
         "G–B–D"
        ],
        [
         "IV",
         "C",
         "C–E–G"
        ],
        [
         "V",
         "D",
         "D–F♯–A"
        ],
        [
         "vi",
         "Em",
         "E–G–B"
        ]
       ]
      },
      "Did you forget the F♯ in V? That one slips away quickly. Say the key’s sharps or flats out loud before you build."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Numbers turn up in music classes, in songbooks and in band talk: “It’s just one, four, five in G.”",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Counting from the wrong note",
         "Note 1 is the note that names the key"
        ],
        [
         "Writing vi as VI",
         "In this course, small letters show a minor chord"
        ],
        [
         "Thinking I is always C",
         "I is C only in the key of C. In G major, I is G"
        ],
        [
         "Ending on V by accident",
         "Good for a cliffhanger. Go to I if you want to land"
        ]
       ]
      },
      {
       "terms": [
        "music-tonic",
        "music-dominant",
        "music-roman-numerals"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u5-l2-x1",
     "after": 1,
     "type": "mcq",
     "q": "Both lines start with the same chord. Which one **ends** on that chord, at home?",
     "hear": [
      {
       "t": "Sound A",
       "bpm": 100,
       "tracks": [
        {
         "seq": [
          [
           [
            "F4",
            "A4",
            "C5"
           ],
           2,
           0.7
          ],
          [
           [
            "A#3",
            "D4",
            "F4"
           ],
           2,
           0.7
          ],
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           2,
           0.7
          ],
          [
           [
            "F4",
            "A4",
            "C5"
           ],
           2,
           0.7
          ]
         ]
        },
        {
         "seq": [
          [
           "F2",
           2,
           0.8
          ],
          [
           "A#2",
           2,
           0.8
          ],
          [
           "C3",
           2,
           0.8
          ],
          [
           "F2",
           2,
           0.8
          ]
         ]
        }
       ]
      },
      {
       "t": "Sound B",
       "bpm": 100,
       "tracks": [
        {
         "seq": [
          [
           [
            "F4",
            "A4",
            "C5"
           ],
           2,
           0.7
          ],
          [
           [
            "A#3",
            "D4",
            "F4"
           ],
           2,
           0.7
          ],
          [
           [
            "F4",
            "A4",
            "C5"
           ],
           2,
           0.7
          ],
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           2,
           0.7
          ]
         ]
        },
        {
         "seq": [
          [
           "F2",
           2,
           0.8
          ],
          [
           "A#2",
           2,
           0.8
          ],
          [
           "F2",
           2,
           0.8
          ],
          [
           "C3",
           2,
           0.8
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "ok": true,
       "why": "It goes F, B♭, C, F. The last chord is the first one again."
      },
      {
       "t": "Sound B",
       "why": "It goes F, B♭, F, C. It stops on V, away from home."
      },
      {
       "t": "Both",
       "why": "Only one of them does. Listen to the first and last chords of each."
      },
      {
       "t": "Neither",
       "why": "One of them does come home. Listen to the first and last chords of each."
      }
     ]
    },
    {
     "id": "m1u5-l2-x2",
     "after": 2,
     "type": "keys",
     "q": "You’re in **G major**, which has one sharp: F♯. Build chord **V**.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press the root of V. Count up five notes from G: G, A, B, C…",
        "ok": [
         "D"
        ],
        "hint": "G is 1, A is 2, B is 3, C is 4. The next one is D.",
        "yes": "D."
       },
       {
        "ask": "Now the middle note.",
        "ok": [
         "F#"
        ],
        "hint": "Skip E. The F in this key is a sharp: F♯ is the first of the three black keys, just right of F.",
        "yes": "F♯.",
        "keep": true
       },
       {
        "ask": "And the top note.",
        "ok": [
         "A"
        ],
        "hint": "Skip G. A is between the second and third of the three black keys.",
        "yes": "A.",
        "keep": true
       }
      ],
      "done": "Press them together, then play G–B–D to come home."
     },
     "why": "V in G major is D major: D–F♯–A. The F is sharp because G major has an F♯."
    },
    {
     "id": "m1u5-l2-x3",
     "after": 4,
     "type": "match",
     "q": "You’re in **F major**. Match each number with its chord.",
     "pairs": [
      [
       "I",
       "F (F–A–C)",
       "Note 1 of F major is F."
      ],
      [
       "IV",
       "B♭ (B♭–D–F)",
       "Note 4 of F major is B♭."
      ],
      [
       "V",
       "C (C–E–G)",
       "Note 5 of F major is C."
      ],
      [
       "vi",
       "Dm (D–F–A)",
       "Note 6 of F major is D."
      ]
     ]
    },
    {
     "id": "m1u5-l2-x4",
     "after": 1,
     "type": "sort",
     "q": "The key of C major uses only white keys. Which chords can you build **without leaving the key**?",
     "buckets": [
      "In C major",
      "Not in C major"
     ],
     "items": [
      {
       "t": "F (F–A–C)",
       "b": 0,
       "why": "All three notes are white keys."
      },
      {
       "t": "D (D–F♯–A)",
       "b": 1,
       "why": "F♯ isn’t in the C major scale."
      },
      {
       "t": "Am (A–C–E)",
       "b": 0,
       "why": "All three notes are white keys."
      },
      {
       "t": "B♭ (B♭–D–F)",
       "b": 1,
       "why": "B♭ isn’t in the C major scale."
      },
      {
       "t": "G (G–B–D)",
       "b": 0,
       "why": "All three notes are white keys."
      },
      {
       "t": "E (E–G♯–B)",
       "b": 1,
       "why": "G♯ isn’t in the C major scale."
      }
     ]
    },
    {
     "id": "m1u5-l2-x5",
     "after": 3,
     "type": "number",
     "q": "How many notes do the chords **C** and **Am** share?",
     "answer": 2,
     "tol": 0,
     "unit": "notes",
     "why": "C–E–G and A–C–E: both have C and E.",
     "wrongs": [
      {
       "v": 1,
       "why": "There’s one more. Write the notes of both chords next to each other."
      },
      {
       "v": 3,
       "why": "Then they’d be the same chord. C has a G, and Am has an A."
      },
      {
       "v": 0,
       "why": "They do share some. C is C–E–G, and Am is A–C–E."
      }
     ],
     "hint2": "Write C–E–G and A–C–E, and circle the letters that are in both."
    },
    {
     "id": "m1u5-l2-x6",
     "after": 5,
     "type": "order",
     "q": "Put the steps in order: how do you find chord **V** in a new major key?",
     "items": [
      {
       "t": "Write the seven notes of the key",
       "why": "You need the scale before you can count along it."
      },
      {
       "t": "Count up to note 5",
       "why": "That’s the root of V."
      },
      {
       "t": "From that note, take every second note until you have three",
       "why": "Take one, skip one: the triad shape."
      },
      {
       "t": "Play the three notes together and listen",
       "why": "Your ear is the last check."
      }
     ]
    },
    {
     "id": "m1u5-l2-x7",
     "after": 2,
     "type": "mcq",
     "q": "Which note in the chord **G–B–D** is a half step away from C, the home note?",
     "options": [
      {
       "t": "B",
       "ok": true,
       "why": "B and C are neighbors, with no key between them."
      },
      {
       "t": "G",
       "why": "G is five half steps below the next C."
      },
      {
       "t": "D",
       "why": "D is a whole step above C. There’s a black key between them."
      },
      {
       "t": "None of these three",
       "why": "One of them touches C on the keyboard. Look for two white keys with no black key between them."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Train your “are we home?” ear. It takes one song.",
    "tasks": [
     {
      "t": "The last chord",
      "how": [
       "Listen to the end of any song, or hum one that you know well.",
       "Does it land at home, or does it stop in the doorway? Some songs fade out and never tell you.",
       "Hum the note that feels like home, if you like, and find it on the piano."
      ],
      "write": "The song was… The ending felt…"
     },
     {
      "t": "Front doors",
      "how": [
       "Write I, IV, V and vi for D major. It has two sharps: F♯ and C♯.",
       "Check yourself: I is D, IV is G, V is A and vi is Bm."
      ],
      "write": "I = … IV = … V = … vi = …"
     }
    ],
    "proof": "Your four chords in D major, or one sentence about an ending."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Roman Numerals”",
     "note": "The first part, on numbers and on major and minor, is enough for now. Seventh chords can wait."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Roman Numerals",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/roman-numerals/"
    },
    {
     "t": "Open Music Theory, version 2: Introduction to Harmony, Cadences, and Phrase Endings",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/intro-to-harmony/"
    },
    {
     "t": "Open Music Theory, version 2: Triads",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/triads/"
    },
    {
     "t": "University of Edinburgh: Fundamentals of Music Theory (open textbook)",
     "url": "https://open.umn.edu/opentextbooks/textbooks/fundamentals-of-music-theory"
    }
   ]
  },
  {
   "id": "m1u5-l3",
   "title": "Common chord patterns",
   "minutes": 45,
   "goals": [
    "Recognize a few chord patterns that many songs share",
    "Play a broken-chord accompaniment",
    "Move from chord to chord with as little motion as possible",
    "Make a four-chord loop of your own"
   ],
   "hook": {
    "q": "Two songs use the same four chords in the same order. Who owns that chord pattern?",
    "options": [
     "Whoever recorded it first",
     "The bigger hit",
     "Nobody"
    ],
    "answer": 2,
    "reveal": "**Nobody.** Common chord patterns are shared tools, like a sonnet’s fourteen lines or a basic bread dough. In 2024, a US appeals court looked at one common chord pattern, together with the rhythm of its changes. It agreed that the two weren’t original enough for copyright to protect. A song’s own melody and words are another matter: those can be protected."
   },
   "learn": [
    {
     "h": "Go around with me",
     "body": [
      {
       "lead": "Each of these goes around twice. Tap your foot, and wait for the moment when it starts again."
      },
      {
       "hear": [
        {
         "t": "Pattern 1",
         "bpm": 104,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, F, G, C, C, F, G, C, 2 beats each."
        },
        {
         "t": "Pattern 2",
         "bpm": 104,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, Am, F, G, C, Am, F, G, 2 beats each."
        },
        {
         "t": "Pattern 3",
         "bpm": 104,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, G, Am, F, C, G, Am, F, 2 beats each."
        }
       ]
      },
      "You’ve probably met relatives of all three. A row of chords with a direction is a **[[music-chord-progression|chord progression]]**. People also say “the changes”, or just “the chords”.",
      "All three are built from the same few ingredients: home, a step away, and a lean back toward home. Patterns 2 and 3 also pass through the one minor chord, Am. Play them again and see if you can catch it going by."
     ]
    },
    {
     "h": "Pattern 1: out and back",
     "body": [
      "**I – IV – V – I.** Start at home, take a walk, lean toward the door, come home. It’s in folk songs, hymns, marches and dance music in many countries.",
      "Now play it. You don’t need three fingers at once: break each chord into single notes, low, middle, high, middle.",
      {
       "piano": {
        "from": "C4",
        "to": "D5",
        "names": true,
        "say": "Tap **Hear it**, then **Follow the lights**.",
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
          "A4",
          1
         ],
         [
          "C5",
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
          "B4",
          1
         ],
         [
          "D5",
          1
         ],
         [
          "B4",
          1
         ],
         [
          "C4",
          4
         ]
        ],
        "bpm": 104,
        "tuneDone": "**You just played an accompaniment.** Hum anything you like on top."
       },
       "cap": "C, F, G and home to C. Four notes for each chord."
      },
      "Notes of a chord played one after another make a **broken chord**. Guitarists, harpists and pianists use it all the time. It’s kind to beginners as well: you only need one finger at a time, and there’s no hurry between two notes."
     ]
    },
    {
     "h": "The rhythm is yours",
     "body": [
      "The pattern tells you *which* chords. It doesn’t tell you *how* to play them. The same C, F, G, C can rock a baby to sleep or fill a dance floor. Tap this rhythm: it’s one way to strum.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB2 B B | B2 B B | B2 B B | B4 |]",
       "alt": "Four bars of four beats on one line. The first three bars have a half note and two quarter notes. The last bar has a whole note.",
       "cap": "Long, short, short. One bar for each chord: C, F, G, C.",
       "bpm": 88
      },
      {
       "hear": [
        {
         "t": "With the chords",
         "bpm": 104,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.9
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.6
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.6
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.9
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             1,
             0.6
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             1,
             0.6
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.9
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             1,
             0.6
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             1,
             0.6
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.9
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             4,
             0.8
            ],
            [
             "F2",
             4,
             0.8
            ],
            [
             "G2",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, F and G, each played long, short, short. Then one long C."
        }
       ]
      }
     ]
    },
    {
     "h": "Pattern 2: one finger moves",
     "body": [
      "**I – vi – IV – V.** In C, that’s C, Am, F, G. Musicians often call it the *doo-wop* pattern, after the American singing groups of the 1950s and early 1960s. Many of their slow songs use it.",
      "Look how little has to change from one chord to the next:",
      {
       "table": [
        [
         "From → to",
         "Stays",
         "Moves"
        ],
        [
         "C → Am",
         "C and E",
         "G goes up to A"
        ],
        [
         "Am → F",
         "A and C",
         "E goes up to F"
        ],
        [
         "F → G",
         "nothing",
         "all three notes"
        ]
       ]
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Press **C**.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "C."
         },
         {
          "ask": "Skip along to **E**.",
          "ok": [
           "E"
          ],
          "hint": "E is just right of the two black keys.",
          "yes": "E.",
          "keep": true
         },
         {
          "ask": "And **G**.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G.",
          "keep": true
         },
         {
          "ask": "Keep C and E. Move G **one white key up**.",
          "ok": [
           "A"
          ],
          "hint": "The white key just right of G. A is between the second and third of the three black keys.",
          "yes": "A. Now you have A minor: C, E and A."
         },
         {
          "ask": "Keep C and A. Move E **one white key up**.",
          "ok": [
           "F"
          ],
          "hint": "The white key just right of E. F is just left of three black keys.",
          "yes": "F. Now it’s F major: C, F and A."
         }
        ],
        "done": "Two chord changes, two small moves. Try them with all three notes held down."
       }
      },
      "The notes are in a new order, but they’re the same chords. This is how pianists change chords without jumping around."
     ]
    },
    {
     "h": "Pattern 3: the same circle, another door",
     "body": [
      "**I – V – vi – IV** goes around like a wheel. You can step on anywhere.",
      {
       "hear": [
        {
         "t": "Start on I",
         "bpm": 104,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords C, G, Am, F, C, G, Am, F, C, 2 beats each."
        },
        {
         "t": "Start on vi",
         "bpm": 104,
         "tracks": [
          {
           "seq": [
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords Am, F, C, G, Am, F, C, G, Am, 2 beats each."
        }
       ]
      },
      "The four chords come in the same circle, but it begins somewhere else. Many people say the first one feels sunnier and the second more restless. What do you hear?"
     ]
    },
    {
     "h": "Take a pattern to a new key",
     "body": [
      "Because you know the numbers, you can play any pattern in any key you’ve met.",
      {
       "table": [
        [
         "Pattern",
         "In C",
         "In G",
         "In F"
        ],
        [
         "I – IV – V – I",
         "C F G C",
         "G C D G",
         "F B♭ C F"
        ],
        [
         "I – vi – IV – V",
         "C Am F G",
         "G Em C D",
         "F Dm B♭ C"
        ],
        [
         "I – V – vi – IV",
         "C G Am F",
         "G D Em C",
         "F C Dm B♭"
        ]
       ]
      },
      {
       "h": "Your turn"
      },
      "Make a loop. Pick four chords from C, F, G and Am. You may use one twice. Write them in a row, and play them on the piano, broken or together.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "names": true,
        "say": "C is C–E–G. F is F–A–C. G is G–B–D. Am is A–C–E."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Does it start or end at home? Both are common. Neither is a law.",
        "Is there a G just before C? Listen for that pull.",
        "Does the last chord lead back to the first when you repeat it?"
       ]
      },
      {
       "hear": [
        {
         "t": "One loop",
         "bpm": 104,
         "tracks": [
          {
           "seq": [
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords Am, F, G, C, Am, F, G, C, 2 beats each."
        },
        {
         "t": "Another",
         "bpm": 104,
         "tracks": [
          {
           "seq": [
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.7
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.7
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.7
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             2,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "F2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "A2",
             2,
             0.8
            ]
           ]
          }
         ],
         "say": "The chords F, C, G, Am, F, C, G, Am, 2 beats each."
        }
       ],
       "cap": "Two loops made with the same rule. Yours can be completely different."
      }
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Once you know a few patterns, new songs get quicker to learn. You don’t remember four chords any more. You remember one shape.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "“Same chords, so it’s the same song”",
         "Melody, rhythm, words and sound make the song"
        ],
        [
         "Mixing up IV and vi",
         "IV is four, V is five, vi is six. A small number before V means one less"
        ],
        [
         "Playing the loop faster and faster",
         "Tap your foot, and keep the changes on the beat"
        ]
       ]
      },
      {
       "terms": [
        "music-chord-progression",
        "music-broken-chord"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u5-l3-x1",
     "after": 1,
     "type": "mcq",
     "q": "Four chords, played twice. Three are major and one is minor. **Which one is minor?**",
     "hear": [
      {
       "t": "Hear the four chords",
       "bpm": 88,
       "tracks": [
        {
         "seq": [
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           2,
           0.7
          ],
          [
           [
            "F4",
            "A4",
            "C5"
           ],
           2,
           0.7
          ],
          [
           [
            "A4",
            "C5",
            "E5"
           ],
           2,
           0.7
          ],
          [
           [
            "G4",
            "B4",
            "D5"
           ],
           2,
           0.7
          ],
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           2,
           0.7
          ],
          [
           [
            "F4",
            "A4",
            "C5"
           ],
           2,
           0.7
          ],
          [
           [
            "A4",
            "C5",
            "E5"
           ],
           2,
           0.7
          ],
          [
           [
            "G4",
            "B4",
            "D5"
           ],
           2,
           0.7
          ]
         ]
        },
        {
         "seq": [
          [
           "C3",
           2,
           0.8
          ],
          [
           "F2",
           2,
           0.8
          ],
          [
           "A2",
           2,
           0.8
          ],
          [
           "G2",
           2,
           0.8
          ],
          [
           "C3",
           2,
           0.8
          ],
          [
           "F2",
           2,
           0.8
          ],
          [
           "A2",
           2,
           0.8
          ],
          [
           "G2",
           2,
           0.8
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "The first",
       "why": "That’s C major, home."
      },
      {
       "t": "The second",
       "why": "That’s F major."
      },
      {
       "t": "The third",
       "ok": true,
       "why": "It’s A minor. The line is C, F, Am, G."
      },
      {
       "t": "The fourth",
       "why": "That’s G major. The minor one is just before it."
      }
     ]
    },
    {
     "id": "m1u5-l3-x2",
     "after": 2,
     "type": "tap",
     "q": "Tap this strumming rhythm. The chords change at the start of each bar.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B2 | B B B2 | B B B B | B4 |]",
     "scoreAlt": "Four bars of four beats on one line. The first two bars: two quarter notes and a half note. The third bar: four quarter notes. The last bar: one whole note.",
     "bpm": 84,
     "why": "Short, short, long. Then four even ones, and one long note to land on. A clear, steady rhythm makes three plain chords sound like music."
    },
    {
     "id": "m1u5-l3-x3",
     "after": 3,
     "type": "keys",
     "q": "Go from **G major** to **E minor** by moving one finger.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Build G: press **G**.",
        "ok": [
         "G"
        ],
        "hint": "G is between the first and second of the three black keys.",
        "yes": "G."
       },
       {
        "ask": "Skip along to **B**.",
        "ok": [
         "B"
        ],
        "hint": "B is just right of three black keys.",
        "yes": "B.",
        "keep": true
       },
       {
        "ask": "And **D**.",
        "ok": [
         "D"
        ],
        "hint": "D is between the two black keys.",
        "yes": "D.",
        "keep": true
       },
       {
        "ask": "E minor is E–G–B. Keep G and B. Where does **D** go?",
        "ok": [
         "E"
        ],
        "hint": "One white key up from D. E is just right of the two black keys.",
        "yes": "E. Now it’s E minor."
       }
      ],
      "done": "In G major, that’s I going to vi."
     },
     "why": "G–B–D and E–G–B share G and B. Only one note moves, from D to E."
    },
    {
     "id": "m1u5-l3-x4",
     "after": 5,
     "type": "match",
     "q": "Match each pattern with its chords in **G major**.",
     "pairs": [
      [
       "I – IV – V – I",
       "G – C – D – G",
       "In G: I is G, IV is C, V is D."
      ],
      [
       "I – vi – IV – V",
       "G – Em – C – D",
       "In G: I is G, vi is Em, IV is C, V is D."
      ],
      [
       "I – V – vi – IV",
       "G – D – Em – C",
       "In G: I is G, V is D, vi is Em, IV is C."
      ],
      [
       "vi – IV – I – V",
       "Em – C – G – D",
       "In G: vi is Em, IV is C, I is G, V is D."
      ]
     ]
    },
    {
     "id": "m1u5-l3-x5",
     "after": 4,
     "type": "order",
     "q": "The wheel goes C, G, Am, F, and around again. Start on **Am**, and put one full turn in order.",
     "items": [
      {
       "t": "Am",
       "why": "You step on here."
      },
      {
       "t": "F",
       "why": "F comes after Am in the wheel."
      },
      {
       "t": "C",
       "why": "After F, the wheel starts again with C."
      },
      {
       "t": "G",
       "why": "G comes after C. Then you’re back at Am."
      }
     ]
    },
    {
     "id": "m1u5-l3-x6",
     "after": 5,
     "type": "mcq",
     "q": "A singer asks for **I – V – vi – IV** in **F major**. What do you play?",
     "options": [
      {
       "t": "F – C – Dm – B♭",
       "ok": true,
       "why": "F is 1, C is 5, D is 6 (minor) and B♭ is 4."
      },
      {
       "t": "F – B♭ – Dm – C",
       "why": "That’s I – IV – vi – V. The second and last chords have changed places."
      },
      {
       "t": "C – G – Am – F",
       "why": "That’s the right pattern, but in C major."
      },
      {
       "t": "F – C – D – B♭",
       "why": "Close. But vi is minor: Dm, with F and not F♯."
      }
     ]
    },
    {
     "id": "m1u5-l3-x7",
     "after": 2,
     "type": "number",
     "q": "Four chords, two bars of 4/4 for each chord. How many beats does **one round** take?",
     "answer": 32,
     "tol": 0,
     "unit": "beats",
     "why": "2 bars × 4 beats = 8 beats for each chord. 4 chords × 8 = 32.",
     "wrongs": [
      {
       "v": 16,
       "why": "That would be one bar for each chord. Here each one gets two."
      },
      {
       "v": 8,
       "why": "That’s only the first chord. There are four."
      }
     ],
     "hint2": "First count the beats for one chord, then multiply by four."
    }
   ],
   "apply": {
    "intro": "Your loop deserves to be heard, even if only by you.",
    "tasks": [
     {
      "t": "Keep your loop going",
      "how": [
       "Write your four chords on paper, with one bar for each.",
       "Play or tap them four times without stopping. Slow is fine.",
       "If you like, record it with your phone’s voice memo app, and hum on top."
      ],
      "write": "My loop is… I chose it because…"
     },
     {
      "t": "Pattern spotting",
      "how": [
       "Pick one song that you know well.",
       "Count how many beats go by before the chord changes. Then count how many chords come before it starts again.",
       "You don’t need their names."
      ],
      "write": "The chord changes every … beats, and the pattern starts again after … chords."
     }
    ],
    "proof": "Your four chords, or your two numbers."
   },
   "read": [
    {
     "book": "omt",
     "where": "Popular Music, “Four-Chord Schemas”",
     "note": "It names real songs for each pattern, so you can listen."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Four-Chord Schemas",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/4-chord-schemas/"
    },
    {
     "t": "Open Music Theory, version 2: Introduction to Harmonic Schemas in Pop Music",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/intro-to-pop-schemas/"
    },
    {
     "t": "Stanford Copyright and Fair Use Center: Structured Asset Sales v. Sheeran (US appeals court, November 1, 2024)",
     "url": "https://fairuse.stanford.edu/case/structured-asset-sales-llc-v-sheeran/"
    }
   ]
  },
  {
   "id": "m1u5-l4",
   "title": "Reading a chord chart",
   "minutes": 40,
   "goals": [
    "Follow a chord chart bar by bar while the music plays",
    "Read slashes, repeat signs and “same again” signs",
    "Read chord names such as G7 and C/E",
    "Understand a small guitar chord picture"
   ],
   "hook": {
    "q": "A chord chart can hold a whole song on one page. What does it usually leave out?",
    "options": [
     "The names of the chords",
     "How long each chord lasts",
     "Exactly which notes each player should press"
    ],
    "answer": 2,
    "reveal": "**The exact notes.** A chart says “C, for four beats”. Whether you play it low or high, broken or together, is up to you. That’s why ten people can read the same page and make ten different sounds that fit together."
   },
   "learn": [
    {
     "h": "Follow with your finger",
     "body": [
      {
       "lead": "Press play, and move your finger along the chart. The clicks are the beats."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 52\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M55.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"30\" text-anchor=\"middle\">Am</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M301.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/></svg>",
       "alt": "Four bars in a row. Bar 1: C and three slashes. Bar 2: Am and three slashes. Bar 3: F and three slashes. Bar 4: G and three slashes.",
       "cap": "Four bars, four beats in each."
      },
      {
       "hear": [
        {
         "t": "Play the chart",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             4,
             0.75
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             4,
             0.75
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.75
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             4,
             0.8
            ],
            [
             "A2",
             4,
             0.8
            ],
            [
             "F2",
             4,
             0.8
            ],
            [
             "G2",
             4,
             0.8
            ]
           ]
          },
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ]
           ]
          }
         ],
         "say": "C for four beats, A minor for four, F for four, G for four."
        }
       ]
      },
      "Did you arrive at each new name together with the sound? Then you’ve just read a **[[music-chord-chart|chord chart]]**. The straight lines are the [[music-bar|bar]] lines that you know. A chord name lasts until the next name.",
      {
       "tip": "If you get lost, count out loud: **one**, two, three, four. A little louder on “one”. Each “one” is the start of a new box. When your voice and the high click fall together, you’re back on the road."
      }
     ]
    },
    {
     "h": "Slashes are beats",
     "body": [
      "Each slash means “one more beat of the same”. The chord name counts as a beat, too. So **C / / /** is four beats of C, and **C / F /** is two beats of C and two of F.",
      {
       "fig": "<svg viewBox=\"0 0 340 52\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 31l7 -13\"/><text class=\"d-inkf\" x=\"58.6\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><text class=\"d-inkf\" x=\"222.6\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 31l7 -13\"/><text class=\"d-inkf\" x=\"304.6\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/></svg>",
       "alt": "Four bars. Bar 1: C, slash, F, slash. Bar 2: G and three slashes. Bar 3: C, slash, F, slash. Bar 4: G, slash, C, slash.",
       "cap": "Some bars have two chords."
      },
      {
       "hear": [
        {
         "t": "Play the chart",
         "bpm": 100,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.75
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.75
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.75
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             2,
             0.75
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             2,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             2,
             0.75
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             4,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ],
            [
             "F2",
             2,
             0.8
            ],
            [
             "G2",
             2,
             0.8
            ],
            [
             "C3",
             2,
             0.8
            ]
           ]
          },
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ]
           ]
          }
         ],
         "say": "C two beats, F two beats, G four beats. Then C two, F two, G two, C two."
        }
       ]
      },
      "Clap once on every name, and stay quiet on the slashes. Ready? That’s the rhythm of the chord changes.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB2 B2 | B4 | B2 B2 | B2 B2 |]",
       "alt": "Four bars on one line. Bar 1: two half notes. Bar 2: one whole note. Bars 3 and 4: two half notes each.",
       "cap": "One tap for each chord name in the chart.",
       "bpm": 88
      }
     ]
    },
    {
     "h": "Signs that save paper",
     "body": [
      "Musicians hate turning pages, so there are signs for “again”.",
      {
       "fig": "<svg viewBox=\"0 0 340 52\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"30.0\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M43.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M59.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M75.0 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><path class=\"d-ink\" stroke-width=\"4\" d=\"M8 8v34\"/><path class=\"d-ink\" stroke-width=\"1.2\" d=\"M13 8v34\"/><circle class=\"d-inkf\" cx=\"18\" cy=\"20\" r=\"2.2\"/><circle class=\"d-inkf\" cx=\"18\" cy=\"30\" r=\"2.2\"/><path class=\"d-ink\" stroke-width=\"3\" d=\"M121 34l16 -18\"/><circle class=\"d-inkf\" cx=\"122\" cy=\"20\" r=\"2.6\"/><circle class=\"d-inkf\" cx=\"136\" cy=\"30\" r=\"2.6\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"266.0\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M277.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M291.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M305.0 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/><path class=\"d-ink\" stroke-width=\"4\" d=\"M332 8v34\"/><path class=\"d-ink\" stroke-width=\"1.2\" d=\"M327 8v34\"/><circle class=\"d-inkf\" cx=\"322\" cy=\"20\" r=\"2.2\"/><circle class=\"d-inkf\" cx=\"322\" cy=\"30\" r=\"2.2\"/></svg>",
       "alt": "Four bars with a repeat sign at each end: a thick line, a thin line and two dots. Bar 1 is C. Bar 2 has a slanted line with a dot on each side. Bar 3 is F. Bar 4 is G.",
       "cap": "Two dots at each end, and a “same again” sign in bar 2."
      },
      {
       "list": [
        "**Two dots next to a double line:** play everything between the dotted lines twice.",
        "**A slanted line with two dots:** play the bar before once more."
       ]
      },
      "So this chart has four bars on paper, but eight bars of music: C, C, F, G, and again C, C, F, G.",
      {
       "hear": [
        {
         "t": "Play it",
         "bpm": 132,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             4,
             0.75
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             4,
             0.75
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.75
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ],
            [
             "F2",
             4,
             0.8
            ],
            [
             "G2",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ],
            [
             "F2",
             4,
             0.8
            ],
            [
             "G2",
             4,
             0.8
            ]
           ]
          },
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ]
           ]
          }
         ],
         "say": "C, C, F, G, one bar each, played twice."
        }
       ]
      }
     ]
    },
    {
     "h": "Letters with something extra",
     "body": [
      "Hear the difference one added note can make.",
      {
       "hear": [
        {
         "t": "G",
         "bpm": 80,
         "seq": [
          [
           [
            "G3",
            "B3",
            "D4"
           ],
           3
          ],
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           3
          ]
         ],
         "say": "G, B and D. Then the chord C."
        },
        {
         "t": "G7",
         "bpm": 80,
         "seq": [
          [
           [
            "G3",
            "B3",
            "D4",
            "F4"
           ],
           3
          ],
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           3
          ]
         ],
         "say": "G, B, D and F. Then the chord C."
        }
       ]
      },
      "**G7** is G with an F on top. It leans toward C even more. You don’t have to know every symbol to play from a chart. If you see something new, start with the capital letter and the small m, and play that triad. It usually fits well enough until you’ve looked up the rest.",
      {
       "table": [
        [
         "You see",
         "You play"
        ],
        [
         "C",
         "C major: C–E–G"
        ],
        [
         "Am, also A– or Amin",
         "A minor: A–C–E"
        ],
        [
         "G7",
         "G major plus F: G–B–D–F"
        ],
        [
         "C/E",
         "A C chord with E as the lowest note. Say “C over E”"
        ],
        [
         "N.C.",
         "No chord: the chords rest"
        ]
       ]
      },
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Build **G7**: press **G**.",
          "ok": [
           "G"
          ],
          "hint": "G is between the first and second of the three black keys.",
          "yes": "G."
         },
         {
          "ask": "**B**.",
          "ok": [
           "B"
          ],
          "hint": "B is just right of three black keys.",
          "yes": "B.",
          "keep": true
         },
         {
          "ask": "**D**.",
          "ok": [
           "D"
          ],
          "hint": "D is between the two black keys.",
          "yes": "D.",
          "keep": true
         },
         {
          "ask": "And the extra note, **F**.",
          "ok": [
           "F"
          ],
          "hint": "F is just left of three black keys.",
          "yes": "F. That’s the 7.",
          "keep": true
         }
        ],
        "done": "Four notes. Many players use two hands, and nobody minds."
       }
      },
      {
       "tip": "Careful: the slash in C/E is part of a chord name. A slash alone in a bar is a beat."
      }
     ]
    },
    {
     "h": "The little guitar pictures",
     "body": [
      "You don’t need a guitar for this. But you’ll meet these pictures in many songbooks and on many song websites, and they’re quick to read. The picture stands above the chord name. It’s the neck of a guitar, standing up in front of you.",
      {
       "fig": "<svg viewBox=\"0 0 340 146\"><text class=\"d-inkf\" x=\"86\" y=\"14\" text-anchor=\"middle\">Em</text><path class=\"d-ink\" stroke-width=\"4\" d=\"M36 38h100\"/><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M36 38v100\"/><text class=\"d-inkf\" x=\"36\" y=\"32\" text-anchor=\"middle\">○</text><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M56 38v100\"/><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M76 38v100\"/><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M96 38v100\"/><text class=\"d-inkf\" x=\"96\" y=\"32\" text-anchor=\"middle\">○</text><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M116 38v100\"/><text class=\"d-inkf\" x=\"116\" y=\"32\" text-anchor=\"middle\">○</text><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M136 38v100\"/><text class=\"d-inkf\" x=\"136\" y=\"32\" text-anchor=\"middle\">○</text><path class=\"d-soft\" stroke-width=\"1.3\" d=\"M36 63h100\"/><path class=\"d-soft\" stroke-width=\"1.3\" d=\"M36 88h100\"/><path class=\"d-soft\" stroke-width=\"1.3\" d=\"M36 113h100\"/><path class=\"d-soft\" stroke-width=\"1.3\" d=\"M36 138h100\"/><circle class=\"d-rosef\" cx=\"56\" cy=\"75.5\" r=\"7.5\"/><circle class=\"d-rosef\" cx=\"76\" cy=\"75.5\" r=\"7.5\"/><text class=\"d-inkf\" x=\"254\" y=\"14\" text-anchor=\"middle\">C</text><path class=\"d-ink\" stroke-width=\"4\" d=\"M204 38h100\"/><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M204 38v100\"/><text class=\"d-inkf\" x=\"204\" y=\"32\" text-anchor=\"middle\">×</text><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M224 38v100\"/><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M244 38v100\"/><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M264 38v100\"/><text class=\"d-inkf\" x=\"264\" y=\"32\" text-anchor=\"middle\">○</text><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M284 38v100\"/><path class=\"d-ink\" stroke-width=\"1.3\" d=\"M304 38v100\"/><text class=\"d-inkf\" x=\"304\" y=\"32\" text-anchor=\"middle\">○</text><path class=\"d-soft\" stroke-width=\"1.3\" d=\"M204 63h100\"/><path class=\"d-soft\" stroke-width=\"1.3\" d=\"M204 88h100\"/><path class=\"d-soft\" stroke-width=\"1.3\" d=\"M204 113h100\"/><path class=\"d-soft\" stroke-width=\"1.3\" d=\"M204 138h100\"/><circle class=\"d-rosef\" cx=\"224\" cy=\"100.5\" r=\"7.5\"/><circle class=\"d-rosef\" cx=\"244\" cy=\"75.5\" r=\"7.5\"/><circle class=\"d-rosef\" cx=\"284\" cy=\"50.5\" r=\"7.5\"/></svg>",
       "alt": "Two guitar chord pictures, each with six vertical strings and four frets. E minor: from the left, string 1 open, dots on strings 2 and 3 at the second fret, and three open strings. C major: from the left, a cross on string 1, a dot at the third fret on string 2, a dot at the second fret on string 3, string 4 open, a dot at the first fret on string 5, string 6 open.",
       "cap": "E minor and C major, for a guitar in standard tuning."
      },
      {
       "hear": [
        {
         "t": "E minor on a guitar",
         "bpm": 240,
         "voice": "pluck",
         "tracks": [
          {
           "voice": "pluck",
           "seq": [
            [
             "E2",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             0.35
            ],
            [
             "B2",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             0.7
            ],
            [
             "E3",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             1.0499999999999998
            ],
            [
             "G3",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             1.4
            ],
            [
             "B3",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             1.75
            ],
            [
             "E4",
             4
            ]
           ]
          }
         ],
         "say": "From the lowest string: E, B, E, G, B, E."
        },
        {
         "t": "C major on a guitar",
         "bpm": 240,
         "voice": "pluck",
         "tracks": [
          {
           "voice": "pluck",
           "seq": [
            [
             "C3",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             0.35
            ],
            [
             "E3",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             0.7
            ],
            [
             "G3",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             1.0499999999999998
            ],
            [
             "C4",
             4
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             1.4
            ],
            [
             "E4",
             4
            ]
           ]
          }
         ],
         "say": "From the lowest string: C, E, G, C, E."
        }
       ]
      },
      {
       "list": [
        "**The six lines down** are the strings. The thickest, lowest one is on the left.",
        "**The lines across** are the frets, the metal strips on the neck.",
        "**A dot** shows where a finger presses.",
        "**○** means: play this string open, with no finger. **×** means: don’t play it."
       ]
      },
      "Now look at the notes: the C picture has only Cs, Es and Gs in it. It’s your triad, spread over five strings.",
      {
       "tip": "A ukulele picture works the same way, with four strings. Left-handed players often use flipped pictures."
      }
     ]
    },
    {
     "h": "Read a whole page",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 104\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"30.0\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M43.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M59.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M75.0 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><path class=\"d-ink\" stroke-width=\"4\" d=\"M8 8v34\"/><path class=\"d-ink\" stroke-width=\"1.2\" d=\"M13 8v34\"/><circle class=\"d-inkf\" cx=\"18\" cy=\"20\" r=\"2.2\"/><circle class=\"d-inkf\" cx=\"18\" cy=\"30\" r=\"2.2\"/><text class=\"d-inkf\" x=\"104.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"266.0\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M277.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M291.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M305.0 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/><path class=\"d-ink\" stroke-width=\"4\" d=\"M332 8v34\"/><path class=\"d-ink\" stroke-width=\"1.2\" d=\"M327 8v34\"/><circle class=\"d-inkf\" cx=\"322\" cy=\"20\" r=\"2.2\"/><circle class=\"d-inkf\" cx=\"322\" cy=\"30\" r=\"2.2\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 60v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"82\" text-anchor=\"middle\">Am</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M55.6 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 83l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 60v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"82\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 83l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 60v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"82\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 83l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 60v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"82\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M301.6 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 83l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 60v34\"/></svg>",
       "alt": "Two rows of four bars. Row 1, with repeat signs at both ends: C, F, C, G. Row 2: Am, F, G, C. Every bar has a chord name and three slashes.",
       "cap": "A small chart written for this lesson."
      },
      {
       "h": "Your turn"
      },
      {
       "ol": [
        "How many bars are on the page? How many will you hear?",
        "Where does the music go after the first G?",
        "Play it, and follow with your finger."
       ]
      },
      {
       "hear": [
        {
         "t": "Play the page",
         "bpm": 138,
         "tracks": [
          {
           "seq": [
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             4,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             4,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.75
            ],
            [
             [
              "A4",
              "C5",
              "E5"
             ],
             4,
             0.75
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             4,
             0.75
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             4,
             0.75
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             4,
             0.75
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             4,
             0.8
            ],
            [
             "F2",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ],
            [
             "G2",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ],
            [
             "F2",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ],
            [
             "G2",
             4,
             0.8
            ],
            [
             "A2",
             4,
             0.8
            ],
            [
             "F2",
             4,
             0.8
            ],
            [
             "G2",
             4,
             0.8
            ],
            [
             "C3",
             4,
             0.8
            ]
           ]
          },
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "high",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ],
            [
             "low",
             1,
             0.5
            ]
           ]
          }
         ],
         "say": "C, F, C, G, twice. Then Am, F, G, C."
        }
       ]
      },
      {
       "h": "Check your turn"
      },
      "Eight bars on the page, twelve in your ears. After the first G, you go back to the first C. The second time, you go on to Am. If you got lost, listen for the G: it’s the signpost before each new start."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Bands, places of worship, jam sessions and song websites all use charts like this. If the melody is printed too, on a staff with the chord names above it, musicians call the page a **lead sheet**. In the studios of Nashville, in the US, players often write numbers in place of letters: 1, 4, 5. You already know why.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Changing chord on every slash",
         "A slash means stay. Change only at a new name"
        ],
        [
         "Playing the repeat once",
         "Look for the dots, and go around twice"
        ],
        [
         "Hearing “G7” as seven notes",
         "It’s four notes. The 7 names the added note"
        ],
        [
         "Waiting for the chart to show the tune",
         "It doesn’t. Someone sings it, or you hum it"
        ]
       ]
      },
      {
       "terms": [
        "music-chord-chart",
        "music-repeat-sign",
        "music-seventh-chord"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u5-l4-x1",
     "after": 1,
     "type": "number",
     "q": "How many beats of **C** are in this chart?",
     "fig": "<svg viewBox=\"0 0 340 52\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 31l7 -13\"/><text class=\"d-inkf\" x=\"58.6\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 31l7 -13\"/><text class=\"d-inkf\" x=\"304.6\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/></svg>",
     "alt": "Four bars. Bar 1: C, slash, F, slash. Bar 2: G and three slashes. Bar 3: C and three slashes. Bar 4: F, slash, G, slash.",
     "answer": 6,
     "tol": 0,
     "unit": "beats",
     "why": "Two beats in bar 1, and four beats in bar 3.",
     "wrongs": [
      {
       "v": 2,
       "why": "That’s how many times you see the name, or only the first bar. Count its slashes, too."
      },
      {
       "v": 4,
       "why": "You found four slashes, or only bar 3. The two names are beats as well."
      },
      {
       "v": 8,
       "why": "In bar 1, C has only half of the bar. Then F takes over."
      }
     ],
     "hint2": "A chord lasts from its name until the next name. Count the name and its slashes."
    },
    {
     "id": "m1u5-l4-x2",
     "after": 2,
     "type": "mcq",
     "q": "In which order do you play this chart?",
     "fig": "<svg viewBox=\"0 0 340 52\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"30.0\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M43.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M59.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M75.0 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><path class=\"d-ink\" stroke-width=\"4\" d=\"M8 8v34\"/><path class=\"d-ink\" stroke-width=\"1.2\" d=\"M13 8v34\"/><circle class=\"d-inkf\" cx=\"18\" cy=\"20\" r=\"2.2\"/><circle class=\"d-inkf\" cx=\"18\" cy=\"30\" r=\"2.2\"/><text class=\"d-inkf\" x=\"102.0\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M113.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M127.0 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M141.0 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><path class=\"d-ink\" stroke-width=\"4\" d=\"M168 8v34\"/><path class=\"d-ink\" stroke-width=\"1.2\" d=\"M163 8v34\"/><circle class=\"d-inkf\" cx=\"158\" cy=\"20\" r=\"2.2\"/><circle class=\"d-inkf\" cx=\"158\" cy=\"30\" r=\"2.2\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M301.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/></svg>",
     "alt": "Four bars. The first two, F and C, have repeat signs at both ends. Then come G and C.",
     "options": [
      {
       "t": "F, C, F, C, G, C",
       "ok": true,
       "why": "The dots are around the first two bars, so you play those twice and then go on."
      },
      {
       "t": "F, C, G, C",
       "why": "That’s the page as it looks. The dots tell you to play two bars again."
      },
      {
       "t": "F, C, G, C, F, C, G, C",
       "why": "That would need the second set of dots at the very end."
      },
      {
       "t": "F, F, C, C, G, C",
       "why": "The repeat takes the two bars as a group: F, C, then F, C."
      }
     ]
    },
    {
     "id": "m1u5-l4-x3",
     "after": 3,
     "type": "match",
     "q": "Match each symbol with what you play.",
     "pairs": [
      [
       "Em",
       "E minor: E–G–B",
       "Small m, minor."
      ],
      [
       "C/G",
       "A C chord with G as the lowest note",
       "The letter after the slash is the lowest note."
      ],
      [
       "C7",
       "A C chord with one more note on top",
       "That note is B♭."
      ],
      [
       "N.C.",
       "No chord at all",
       "The melody or the drums go on alone."
      ]
     ]
    },
    {
     "id": "m1u5-l4-x4",
     "after": 1,
     "type": "mcq",
     "q": "Listen, and count the clicks. How often does the chord change?",
     "hear": [
      {
       "t": "Hear it",
       "bpm": 92,
       "tracks": [
        {
         "seq": [
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           2,
           0.75
          ],
          [
           [
            "G4",
            "B4",
            "D5"
           ],
           2,
           0.75
          ],
          [
           [
            "A4",
            "C5",
            "E5"
           ],
           2,
           0.75
          ],
          [
           [
            "F4",
            "A4",
            "C5"
           ],
           2,
           0.75
          ],
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           2,
           0.75
          ],
          [
           [
            "G4",
            "B4",
            "D5"
           ],
           2,
           0.75
          ],
          [
           [
            "F4",
            "A4",
            "C5"
           ],
           2,
           0.75
          ],
          [
           [
            "C4",
            "E4",
            "G4"
           ],
           2,
           0.75
          ]
         ]
        },
        {
         "seq": [
          [
           "C3",
           2,
           0.8
          ],
          [
           "G2",
           2,
           0.8
          ],
          [
           "A2",
           2,
           0.8
          ],
          [
           "F2",
           2,
           0.8
          ],
          [
           "C3",
           2,
           0.8
          ],
          [
           "G2",
           2,
           0.8
          ],
          [
           "F2",
           2,
           0.8
          ],
          [
           "C3",
           2,
           0.8
          ]
         ]
        },
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "high",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "high",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "high",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ],
          [
           "low",
           1,
           0.5
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "Every two beats",
       "ok": true,
       "why": "In a chart: C / G / | Am / F / | C / G / | F / C /."
      },
      {
       "t": "Every beat",
       "why": "That would be a new chord on every click. Here, each one stays for a second click."
      },
      {
       "t": "Every four beats",
       "why": "Four clicks would be a whole bar. Here there are two chords in each bar."
      },
      {
       "t": "Every three beats",
       "why": "Count again from a high click: one, two, change."
      }
     ]
    },
    {
     "id": "m1u5-l4-x5",
     "after": 3,
     "type": "keys",
     "q": "The chart says **C/E**. Play it from the lowest note up.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Which note goes at the **bottom**?",
        "ok": [
         "E4"
        ],
        "hint": "The letter after the slash. Take the lowest E here: just right of the two black keys.",
        "yes": "E."
       },
       {
        "ask": "Next, the **G** just above it.",
        "ok": [
         "G4"
        ],
        "hint": "G is between the first and second of the three black keys.",
        "yes": "G.",
        "keep": true
       },
       {
        "ask": "And the **C** above that.",
        "ok": [
         "C5"
        ],
        "hint": "It has to be higher than the E, so take the C in the middle of this piano.",
        "yes": "C.",
        "keep": true
       }
      ],
      "done": "C over E: the same chord, with a new floor."
     },
     "why": "C/E has the notes C, E and G, with E as the lowest. It helps a bass line to walk step by step."
    },
    {
     "id": "m1u5-l4-x6",
     "after": 4,
     "type": "spot",
     "q": "Imagine that someone explains guitar pictures to you. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "The six lines down are the strings.",
       "flag": false,
       "why": "Yes, from the lowest on the left to the highest on the right."
      },
      " ",
      {
       "t": "A cross means: press here very hard.",
       "flag": true,
       "why": "A cross means: don’t play this string."
      },
      " ",
      {
       "t": "A dot shows where a finger goes.",
       "flag": false,
       "why": "The dot is between two frets, where you press."
      },
      " ",
      {
       "t": "A small circle means an open string.",
       "flag": false,
       "why": "You play it without a finger on it."
      },
      " ",
      {
       "t": "One chord can only be played in one place on the neck.",
       "flag": true,
       "why": "The same three notes appear in many places, so most chords have several shapes."
      }
     ]
    },
    {
     "id": "m1u5-l4-x7",
     "after": 5,
     "type": "order",
     "q": "You get a new chart, two minutes before you play. Put a good routine in order.",
     "items": [
      {
       "t": "Read the whole page once, without playing, and find the repeats",
       "why": "First you need to know the way."
      },
      {
       "t": "Find the chords you don’t know, and work out their notes",
       "why": "Now you know which chords there are, you can prepare the hard ones."
      },
      {
       "t": "Play it slowly, one strum or chord a bar",
       "why": "With the way and the notes clear, your hands can join in."
      },
      {
       "t": "Bring it up to speed, with a real strumming rhythm",
       "why": "Speed and rhythm come last, when nothing is a surprise."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Charts are for using. Read one, and write one.",
    "tasks": [
     {
      "t": "Write a chart",
      "how": [
       "Take your loop from the last lesson, or C, Am, F, G.",
       "Draw four boxes in a row. Write one chord name in each, and add slashes for the other beats.",
       "Put repeat dots at both ends. Now follow it with a finger while you count to four, four times, twice."
      ],
      "write": "| … | … | … | … |"
     },
     {
      "t": "Find a real one",
      "how": [
       "Look in a songbook, a hymn book or a free songbook at your library.",
       "Find one thing you can read now, and one you can’t yet."
      ],
      "write": "I can read… I don’t know yet what … means."
     }
    ],
    "proof": "Your four bars, or the symbol you’re curious about."
   },
   "read": [
    {
     "book": "omt",
     "where": "Jazz, “Chord Symbols”",
     "note": "A full list of symbols, many more than you need today."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Chord Symbols",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/chord-symbols/"
    },
    {
     "t": "Berklee: Why Lead Sheets?",
     "url": "https://www.berklee.edu/news/why-lead-sheets"
    },
    {
     "t": "Berklee Online: Reading guitar music through notation, tab and chord diagrams",
     "url": "https://online.berklee.edu/takenote/guitar-notation-basics/"
    },
    {
     "t": "Fender: How to Read a Chord Chart",
     "url": "https://www.fender.com/articles/chords/how-to-read-a-chord-chart"
    },
    {
     "t": "No Depression: How Nashville Created the Universal Language of Country Music",
     "url": "https://nodepression.org/50-states-of-folk-how-nashville-created-the-universal-language-of-country-music/"
    }
   ]
  },
  {
   "id": "m1u5-l5",
   "title": "Verse, chorus, bridge and other forms",
   "minutes": 55,
   "goals": [
    "Hear when a part comes back, and when it’s new",
    "Tell a verse, a chorus and a bridge apart",
    "Follow a 12-bar blues",
    "Name three more ways to build a piece"
   ],
   "hook": {
    "q": "One pattern, just twelve bars long, runs through a great deal of jazz, early rock and roll and pop. Where does it come from?",
    "options": [
     "European opera houses",
     "African American communities in the southern United States",
     "Hollywood film studios"
    ],
    "answer": 1,
    "reveal": "**From African American communities in the southern US.** The blues took shape there around the end of the 1800s, in the hard years after slavery. The twelve-bar pattern is one of its best-known forms. You’ll follow it in a few minutes."
   },
   "learn": [
    {
     "h": "Same, or new?",
     "body": [
      {
       "lead": "Two short parts from the same old French song, “Au clair de la lune”. Listen to each one."
      },
      {
       "hear": [
        {
         "t": "Part A",
         "bpm": 112,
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
           "A4",
           1
          ],
          [
           "B4",
           2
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
           "B4",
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
           4
          ]
         ],
         "say": "A calm tune that goes up a little and comes back to G."
        },
        {
         "t": "Part B",
         "bpm": 112,
         "seq": [
          [
           "A4",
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
           "A4",
           1
          ],
          [
           "E4",
           2
          ],
          [
           "E4",
           2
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
           4
          ]
         ],
         "say": "It starts higher, on A, then goes down as far as D."
        }
       ]
      },
      "Now the whole song. For each part, say to yourself: “same” or “new”.",
      {
       "hear": [
        {
         "t": "The whole song",
         "bpm": 138,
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
           "A4",
           1
          ],
          [
           "B4",
           2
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
           "B4",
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
           4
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
          ],
          [
           "A4",
           1
          ],
          [
           "B4",
           2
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
           "B4",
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
           4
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
           "A4",
           1
          ],
          [
           "A4",
           1
          ],
          [
           "E4",
           2
          ],
          [
           "E4",
           2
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
           4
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
          ],
          [
           "A4",
           1
          ],
          [
           "B4",
           2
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
           "B4",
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
           4
          ]
         ],
         "say": "Part A, part A again, part B, and part A once more."
        }
       ]
      },
      "A, A, B, A. That’s a **[[music-form|form]]**: the plan of what comes back and what’s new. Musicians give a letter to each part, and the same letter means “that one again”.",
      "A voice singing a line of this song in 1860 is one of the oldest recordings of a human voice that we can still recognize. It was made as a drawing of the sound, on paper. Only in 2008 could people play it back."
     ]
    },
    {
     "h": "Verse, chorus, bridge",
     "body": [
      "Here are three parts of a small song written for this lesson.",
      {
       "hear": [
        {
         "t": "Verse",
         "bpm": 116,
         "tracks": [
          {
           "seq": [
            [
             "E4",
             1,
             0.8
            ],
            [
             "E4",
             1,
             0.8
            ],
            [
             "G4",
             1,
             0.8
            ],
            [
             "E4",
             1,
             0.8
            ],
            [
             "C4",
             1,
             0.8
            ],
            [
             "D4",
             1,
             0.8
            ],
            [
             "E4",
             2,
             0.8
            ],
            [
             "F4",
             1,
             0.8
            ],
            [
             "F4",
             1,
             0.8
            ],
            [
             "A4",
             1,
             0.8
            ],
            [
             "F4",
             1,
             0.8
            ],
            [
             "D4",
             1,
             0.8
            ],
            [
             "E4",
             1,
             0.8
            ],
            [
             "D4",
             2,
             0.8
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             4,
             0.45
            ],
            [
             [
              "A2",
              "C3",
              "E3"
             ],
             4,
             0.45
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             4,
             0.45
            ],
            [
             [
              "G2",
              "D3",
              "B3"
             ],
             4,
             0.45
            ]
           ]
          }
         ],
         "say": "Quiet, in the middle of the keyboard."
        },
        {
         "t": "Chorus",
         "bpm": 116,
         "tracks": [
          {
           "seq": [
            [
             "A4",
             1,
             1.3
            ],
            [
             "C5",
             1,
             1.3
            ],
            [
             "C5",
             2,
             1.3
            ],
            [
             "G4",
             1,
             1.3
            ],
            [
             "C5",
             1,
             1.3
            ],
            [
             "C5",
             2,
             1.3
            ],
            [
             "B4",
             1,
             1.3
            ],
            [
             "D5",
             1,
             1.3
            ],
            [
             "D5",
             1,
             1.3
            ],
            [
             "B4",
             1,
             1.3
            ],
            [
             "C5",
             4,
             1.3
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             4,
             0.75
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             4,
             0.75
            ],
            [
             [
              "G2",
              "D3",
              "B3"
             ],
             4,
             0.75
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             4,
             0.75
            ]
           ]
          }
         ],
         "say": "Higher and louder."
        },
        {
         "t": "Bridge",
         "bpm": 116,
         "tracks": [
          {
           "seq": [
            [
             "A4",
             2,
             0.95
            ],
            [
             "C5",
             2,
             0.95
            ],
            [
             "A4",
             3,
             0.95
            ],
            [
             "F4",
             1,
             0.95
            ],
            [
             "E4",
             2,
             0.95
            ],
            [
             "A4",
             2,
             0.95
            ],
            [
             "B4",
             2,
             0.95
            ],
            [
             "D5",
             2,
             0.95
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "A2",
              "C3",
              "E3"
             ],
             4,
             0.5
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             4,
             0.5
            ],
            [
             [
              "A2",
              "C3",
              "E3"
             ],
             4,
             0.5
            ],
            [
             [
              "G2",
              "D3",
              "B3"
             ],
             4,
             0.5
            ]
           ]
          }
         ],
         "say": "New chords, starting on A minor, and longer notes."
        }
       ]
      },
      {
       "table": [
        [
         "Part",
         "What comes back",
         "Its job"
        ],
        [
         "**[[music-verse|Verse]]**",
         "Same tune, new words each time",
         "Tells the story"
        ],
        [
         "**[[music-chorus|Chorus]]**",
         "Same tune, same words",
         "Says the main thing. The part everybody sings"
        ],
        [
         "**[[music-bridge|Bridge]]**",
         "Usually comes only once",
         "Something different, so the last chorus feels fresh"
        ]
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 52\"><rect class=\"d-sage\" x=\"4.0\" y=\"6\" width=\"51.3\" height=\"40\" rx=\"7\"/><text class=\"d-inkf\" x=\"29.7\" y=\"31\" text-anchor=\"middle\">V</text><rect class=\"d-rose\" x=\"59.3\" y=\"6\" width=\"51.3\" height=\"40\" rx=\"7\"/><text class=\"d-inkf\" x=\"85.0\" y=\"31\" text-anchor=\"middle\">C</text><rect class=\"d-sage\" x=\"114.7\" y=\"6\" width=\"51.3\" height=\"40\" rx=\"7\"/><text class=\"d-inkf\" x=\"140.3\" y=\"31\" text-anchor=\"middle\">V</text><rect class=\"d-rose\" x=\"170.0\" y=\"6\" width=\"51.3\" height=\"40\" rx=\"7\"/><text class=\"d-inkf\" x=\"195.7\" y=\"31\" text-anchor=\"middle\">C</text><rect class=\"d-lup\" x=\"225.3\" y=\"6\" width=\"51.3\" height=\"40\" rx=\"7\"/><text class=\"d-inkf\" x=\"251.0\" y=\"31\" text-anchor=\"middle\">B</text><rect class=\"d-rose\" x=\"280.7\" y=\"6\" width=\"51.3\" height=\"40\" rx=\"7\"/><text class=\"d-inkf\" x=\"306.3\" y=\"31\" text-anchor=\"middle\">C</text></svg>",
       "alt": "Six blocks in a row: V, C, V, C, B, C.",
       "cap": "A common plan: verse, chorus, verse, chorus, bridge, chorus."
      },
      "It’s a habit, not a law. Some songs have no bridge. Some start with the chorus. Many of the world’s songs have only verses, one tune with new words again and again.",
      "Listen once more to the chords in the three parts. The verse starts at home, on C. The chorus starts on F. The bridge starts on Am. A new first chord is one of the quickest ways to say, “Now we’re somewhere else.”"
     ]
    },
    {
     "h": "The 12-bar blues",
     "body": [
      "Follow with your finger, one row at a time.",
      {
       "fig": "<svg viewBox=\"0 0 340 156\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M55.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M301.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 60v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"82\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M55.6 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 83l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 60v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"82\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 83l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 60v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"82\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 83l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 60v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"82\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M301.6 83l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 83l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 60v34\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 112v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"134\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 135l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M55.6 135l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 135l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 112v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"134\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 135l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 135l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 135l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 112v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"134\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 135l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M219.6 135l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 135l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 112v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"134\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 135l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M301.6 135l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 135l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 112v34\"/></svg>",
       "alt": "Three rows of four bars. Row 1: C, C, C, C. Row 2: F, F, C, C. Row 3: G, F, C, C.",
       "cap": "A basic 12-bar blues in C: only I, IV and V."
      },
      {
       "hear": [
        {
         "t": "Play the 12 bars",
         "bpm": 144,
         "tracks": [
          {
           "seq": [
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "G4",
              "B4",
              "D5"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "F4",
              "A4",
              "C5"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             null,
             1
            ],
            [
             [
              "C4",
              "E4",
              "G4"
             ],
             1,
             0.7
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "G3",
             1,
             0.9
            ],
            [
             "A3",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "G3",
             1,
             0.9
            ],
            [
             "A3",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "G3",
             1,
             0.9
            ],
            [
             "A3",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "G3",
             1,
             0.9
            ],
            [
             "A3",
             1,
             0.9
            ],
            [
             "F2",
             1,
             0.9
            ],
            [
             "A2",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "D3",
             1,
             0.9
            ],
            [
             "F2",
             1,
             0.9
            ],
            [
             "A2",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "D3",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "G3",
             1,
             0.9
            ],
            [
             "A3",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "G3",
             1,
             0.9
            ],
            [
             "A3",
             1,
             0.9
            ],
            [
             "G2",
             1,
             0.9
            ],
            [
             "B2",
             1,
             0.9
            ],
            [
             "D3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "F2",
             1,
             0.9
            ],
            [
             "A2",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "D3",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "G3",
             1,
             0.9
            ],
            [
             "A3",
             1,
             0.9
            ],
            [
             "C3",
             1,
             0.9
            ],
            [
             "E3",
             1,
             0.9
            ],
            [
             "G3",
             1,
             0.9
            ],
            [
             "A3",
             1,
             0.9
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ],
            [
             "low",
             1,
             0.6
            ],
            [
             "shaker",
             1
            ]
           ]
          }
         ],
         "say": "Four bars of C, two of F, two of C, one of G, one of F, two of C."
        }
       ]
      },
      "The blues grew among African Americans in the southern US, out of work songs, field calls and spirituals. Many blues songs share a plan for the words: sing a line, sing it again, then answer it. That’s one row for each line.",
      "Players change this basic pattern in many ways. They use seventh chords, and singers and guitarists bend notes to places between the piano keys.",
      {
       "piano": {
        "from": "C4",
        "to": "C6",
        "steps": [
         {
          "ask": "Row 1 starts on I. Press its root.",
          "ok": [
           "C"
          ],
          "hint": "I in C major is C. C is just left of two black keys.",
          "yes": "C."
         },
         {
          "ask": "Row 2 starts on IV. Press its root.",
          "ok": [
           "F"
          ],
          "hint": "Look at the chart: row 2 starts with F. F is just left of three black keys.",
          "yes": "F."
         },
         {
          "ask": "Row 3 starts on V. Press its root.",
          "ok": [
           "G"
          ],
          "hint": "Look at the chart: row 3 starts with G. G is between the first and second of the three black keys.",
          "yes": "G."
         }
        ],
        "done": "C, F, G: three signposts, and you won’t get lost. Press them while the blues plays."
       }
      },
      {
       "tip": "That was a big one. You can stop here for today if you like. The other three plans will still be there tomorrow."
      }
     ]
    },
    {
     "h": "Keep coming back: the rondo",
     "body": [
      {
       "hear": [
        {
         "t": "A tiny rondo",
         "bpm": 126,
         "seq": [
          [
           "C5",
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
           "E4",
           1
          ],
          [
           "E4",
           1
          ],
          [
           "F4",
           2
          ],
          [
           "C5",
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
           "D5",
           0.5
          ],
          [
           "D5",
           0.5
          ],
          [
           "B4",
           1
          ],
          [
           "G4",
           2
          ],
          [
           "C5",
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
          ]
         ],
         "say": "Part A, something new, part A, something else, part A."
        }
       ]
      },
      "A, B, A, C, A. The main part keeps coming home, and each time there’s a new adventure between. This plan is a **rondo**. Beethoven’s “Für Elise” (1810) works this way. Its famous opening comes back again and again, and that may be one reason why so many people remember it.",
      "Can you feel why it works? By the third time, part A is an old friend. The new parts are only exciting because you trust that it will be back."
     ]
    },
    {
     "h": "One tune, many coats: variations",
     "body": [
      {
       "hear": [
        {
         "t": "Theme",
         "bpm": 112,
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
          ]
         ],
         "say": "The first line of “Twinkle, Twinkle, Little Star”."
        },
        {
         "t": "Variation 1",
         "bpm": 112,
         "seq": [
          [
           "C4",
           0.5
          ],
          [
           "E4",
           0.5
          ],
          [
           "C4",
           0.5
          ],
          [
           "E4",
           0.5
          ],
          [
           "G4",
           0.5
          ],
          [
           "E4",
           0.5
          ],
          [
           "G4",
           0.5
          ],
          [
           "E4",
           0.5
          ],
          [
           "A4",
           0.5
          ],
          [
           "C5",
           0.5
          ],
          [
           "A4",
           0.5
          ],
          [
           "F4",
           0.5
          ],
          [
           "G4",
           2
          ]
         ],
         "say": "The same tune with quick notes in between."
        },
        {
         "t": "Variation 2",
         "bpm": 132,
         "seq": [
          [
           "C4",
           2
          ],
          [
           "C4",
           1
          ],
          [
           "G4",
           2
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
           "A4",
           1
          ],
          [
           "G4",
           3
          ]
         ],
         "say": "The same notes, long and short, in groups of three beats."
        }
       ]
      },
      "In a **theme and variations**, the tune stays recognizable while its rhythm, notes or mood change. Mozart wrote twelve variations on this very tune, an old French one, long before many of us sang it as “Twinkle”."
     ]
    },
    {
     "h": "Call and response",
     "body": [
      "One voice calls. The others answer. This time, you’re the others.",
      {
       "hear": [
        {
         "t": "Call, then a space for you",
         "bpm": 92,
         "voice": "flute",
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
           2
          ],
          [
           null,
           4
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
           null,
           4
          ]
         ],
         "say": "A short call, four empty beats, a second call, four empty beats."
        },
        {
         "t": "With the answer",
         "bpm": 92,
         "tracks": [
          {
           "voice": "flute",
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
             2
            ],
            [
             null,
             4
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
             null,
             4
            ]
           ]
          },
          {
           "seq": [
            [
             null,
             4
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
             null,
             4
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
           ]
          }
         ],
         "say": "After each call, the piano answers E, D, C."
        }
       ]
      },
      {
       "piano": {
        "from": "C4",
        "to": "G4",
        "steps": [
         {
          "ask": "Learn the answer: press **E**.",
          "ok": [
           "E"
          ],
          "hint": "E is just right of the two black keys.",
          "yes": "E."
         },
         {
          "ask": "Then **D**.",
          "ok": [
           "D"
          ],
          "hint": "D is between the two black keys.",
          "yes": "D."
         },
         {
          "ask": "Then **C**, a bit longer.",
          "ok": [
           "C"
          ],
          "hint": "C is just left of two black keys.",
          "yes": "C."
         }
        ],
        "done": "Now start the first sound again, and answer in the empty beats. Clapping works, too."
       }
      },
      "You’ll hear this in the singing of many peoples in West and Central Africa. Enslaved Africans kept it alive in the Americas, and it runs through spirituals, work songs, gospel and blues. In a lot of Cuban music, a lead singer trades lines with a chorus. Sailors on the big sailing ships used it, too: one of them sang a line, and everyone hauling the rope came in with the chorus.",
      {
       "h": "Your turn"
      },
      "Pick a song that you know by heart. Write a letter or a name for each part, in order.",
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Did you use the same letter each time a part came back?",
        "Is there a part that comes only once? That may be a bridge.",
        "Not sure where a part ends? Listen for a breath, a drum fill, or the chords coming home."
       ]
      }
     ]
    },
    {
     "h": "Common mix-ups",
     "body": [
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Calling the chorus a verse",
         "Do the words stay the same? Then it’s probably the chorus"
        ],
        [
         "Hearing “12-bar” as 12 beats",
         "12 bars of four beats are 48 beats"
        ],
        [
         "Thinking every blues has 12 bars",
         "Many do. There are also 8-bar and 16-bar blues, and freer ones"
        ],
        [
         "Forcing a piece into one form",
         "Some music never repeats, or changes little by little. Describe what you hear"
        ]
       ]
      },
      {
       "terms": [
        "music-form",
        "music-verse",
        "music-chorus",
        "music-bridge",
        "music-twelve-bar-blues",
        "music-call-and-response"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u5-l5-x1",
     "after": 0,
     "type": "mcq",
     "q": "You’ll hear four short parts. Which plan fits?",
     "hear": [
      {
       "t": "Hear the four parts",
       "bpm": 104,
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
         "E4",
         2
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
         2
        ],
        [
         "A4",
         1
        ],
        [
         "F4",
         1
        ],
        [
         "D4",
         2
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
         2
        ]
       ]
      }
     ],
     "options": [
      {
       "t": "A A B A",
       "ok": true,
       "why": "The first two are the same, the third is new, and then the first one comes back."
      },
      {
       "t": "A B A B",
       "why": "Then the second part would already be new. Here it’s the same as the first."
      },
      {
       "t": "A A B B",
       "why": "It starts like this, but the last part is the first one again."
      },
      {
       "t": "A B A A",
       "why": "The new part comes third here, not second."
      }
     ]
    },
    {
     "id": "m1u5-l5-x2",
     "after": 1,
     "type": "mcq",
     "q": "A part of a song appears only once, after the second chorus. It has other chords and a new tune. What would most musicians call it?",
     "options": [
      {
       "t": "A bridge",
       "ok": true,
       "why": "It connects two choruses, and gives your ear a change."
      },
      {
       "t": "A verse",
       "why": "A verse comes back with new words. This part comes once."
      },
      {
       "t": "A chorus",
       "why": "The chorus is the part that keeps coming back."
      },
      {
       "t": "A call",
       "why": "A call is a short line that someone answers at once."
      }
     ]
    },
    {
     "id": "m1u5-l5-x3",
     "after": 2,
     "type": "order",
     "q": "Put the three rows of the basic 12-bar blues in C in order.",
     "items": [
      {
       "t": "C – C – C – C",
       "why": "Four bars at home."
      },
      {
       "t": "F – F – C – C",
       "why": "Out to IV for two bars, and back."
      },
      {
       "t": "G – F – C – C",
       "why": "V, then IV, then home."
      }
     ]
    },
    {
     "id": "m1u5-l5-x4",
     "after": 2,
     "type": "number",
     "q": "In that basic 12-bar blues, how many of the 12 bars are on chord **I**?",
     "answer": 8,
     "tol": 0,
     "unit": "bars",
     "why": "Four in the first row, two in the second and two in the third. The other four are IV (three bars) and V (one bar).",
     "wrongs": [
      {
       "v": 4,
       "why": "That’s only the first row. Rows 2 and 3 both end at home."
      },
      {
       "v": 12,
       "why": "Then the chord would never change. Look at the start of rows 2 and 3."
      },
      {
       "v": 6,
       "why": "You’re missing the end of one row. Rows 2 and 3 both end with two bars of C."
      }
     ],
     "hint2": "Go through the chart row by row, and count the Cs."
    },
    {
     "id": "m1u5-l5-x5",
     "after": 5,
     "type": "match",
     "q": "Match each form with what happens.",
     "pairs": [
      [
       "AABA",
       "One part twice, a new one, then the first again",
       "“Au clair de la lune” does this."
      ],
      [
       "Rondo",
       "The main part comes back after each new part",
       "A B A C A, for example."
      ],
      [
       "Theme and variations",
       "One tune comes again and again, a little changed",
       "Mozart did it twelve times with one old tune."
      ],
      [
       "Call and response",
       "One voice sings, and others answer",
       "The answer often comes right away."
      ]
     ]
    },
    {
     "id": "m1u5-l5-x6",
     "after": 5,
     "type": "keys",
     "q": "Somebody calls: G, G, A. Play the answer **E, D, C**, then make it end higher with **G**.",
     "piano": {
      "from": "C4",
      "to": "G4",
      "steps": [
       {
        "ask": "Answer: **E**.",
        "ok": [
         "E"
        ],
        "hint": "E is just right of the two black keys.",
        "yes": "E."
       },
       {
        "ask": "**D**.",
        "ok": [
         "D"
        ],
        "hint": "D is between the two black keys.",
        "yes": "D."
       },
       {
        "ask": "**C**. That’s the answer.",
        "ok": [
         "C"
        ],
        "hint": "C is just left of two black keys.",
        "yes": "C."
       },
       {
        "ask": "Once more: **E**.",
        "ok": [
         "E"
        ],
        "hint": "E is just right of the two black keys.",
        "yes": "E."
       },
       {
        "ask": "**D**…",
        "ok": [
         "D"
        ],
        "hint": "D is between the two black keys.",
        "yes": "D."
       },
       {
        "ask": "…and up to **G** this time.",
        "ok": [
         "G"
        ],
        "hint": "G is between the first and second of the three black keys.",
        "yes": "G. It feels more like a question."
       }
      ],
      "done": "Two answers to one call. In many traditions, the answer changes with the moment."
     },
     "why": "E, D, C goes home. E, D, G stays open, and invites the next call."
    },
    {
     "id": "m1u5-l5-x7",
     "after": 1,
     "type": "sort",
     "q": "In a typical verse–chorus song, does it describe the **verse** or the **chorus**?",
     "buckets": [
      "Verse",
      "Chorus"
     ],
     "items": [
      {
       "t": "New words each time",
       "b": 0,
       "why": "The tune stays, and the story moves on."
      },
      {
       "t": "Often has the title of the song in it",
       "b": 1,
       "why": "The main message, and often the title, is in the chorus."
      },
      {
       "t": "The same words each time",
       "b": 1,
       "why": "That’s why you can sing along after two rounds."
      },
      {
       "t": "Tells you who, where and what happened",
       "b": 0,
       "why": "The details of the story are usually in the verses."
      },
      {
       "t": "Often the fullest, loudest part",
       "b": 1,
       "why": "Many songs save their biggest sound for the chorus."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Listen like a builder: where are the walls, and where are the doors?",
    "tasks": [
     {
      "t": "Draw the map of a song",
      "how": [
       "Pick a song that’s three or four minutes long.",
       "Each time something changes, write down the time and a letter or name.",
       "Look at your list. What comes back? What comes only once?"
      ],
      "write": "0:00 intro · 0:15 verse · …"
     },
     {
      "t": "Walk the blues",
      "how": [
       "Play the 12 bars in this lesson.",
       "Walk around the room, or tap on a table, one step for each beat. Turn around at the start of each row.",
       "After two rounds, try it without looking at the chart."
      ],
      "write": "I got lost at bar… The clue that helped me was…"
     }
    ],
    "proof": "Your song map, or the bar where you got lost."
   },
   "read": [
    {
     "book": "omt",
     "where": "Popular Music, “AABA Form and Strophic Form” and “Verse-Chorus Form”",
     "note": "Two short chapters with many songs to listen to."
    }
   ],
   "sources": [
    {
     "t": "Carnegie Hall, Timeline of African American Music: Rural/Folk Blues",
     "url": "https://timeline.carnegiehall.org/genres/rural-folk-blues"
    },
    {
     "t": "Carnegie Hall, Timeline of African American Music: African Origins and Adaptations",
     "url": "https://timeline.carnegiehall.org/stories/african-origins-and-adaptations-in-african-american-music"
    },
    {
     "t": "Royal Museums Greenwich: A history of sea shanties",
     "url": "https://www.rmg.co.uk/stories/maritime-history/sea-shanty-facts-history-meaning"
    },
    {
     "t": "Open Music Theory, version 2: Verse-Chorus Form",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/verse-chorus-form/"
    },
    {
     "t": "Hoffman Academy: All About Für Elise",
     "url": "https://www.hoffmanacademy.com/blog/all-about-fur-elise"
    },
    {
     "t": "Library of Congress: Phonautograms, about 1853–61 (“Au clair de la lune”)",
     "url": "https://blogs.loc.gov/now-see-hear/2021/08/from-the-recording-registry-phonautograms-c-1853-61/"
    }
   ]
  },
  {
   "id": "m1u5-l6",
   "title": "Hands-on: chords for a melody",
   "minutes": 50,
   "goals": [
    "Find which chords fit a melody note",
    "Give an old tune two different sets of chords",
    "Decide by ear which one you like",
    "Play the chords in three ways"
   ],
   "hook": {
    "q": "“Twinkle, Twinkle, Little Star” starts on the note C. You have four chords: C, F, G and Am. How many of them contain a C?",
    "options": [
     "One",
     "Two",
     "Three"
    ],
    "answer": 2,
    "reveal": "**Three: C, F and Am.** So even the very first note has three good answers. Choosing between them is what this lesson is about. You can’t fail at it: you can only find out what you like."
   },
   "learn": [
    {
     "h": "Play the tune",
     "body": [
      {
       "lead": "You may remember this one from your first real melody, in Unit 3: the old tune “Ah ! vous dirai-je, maman”. We’ll use its first line."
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
        "bpm": 96,
        "tuneDone": "That’s our tune. Now it needs some company."
       }
      },
      {
       "score": "M:4/4\nL:1/4\nK:C\nC C G G | A A G2 | F F E E | D D C2 |]",
       "alt": "Four bars in C major, 4/4 time. Bar 1: C, C, G, G. Bar 2: A, A, and a long G. Bar 3: F, F, E, E. Bar 4: D, D, and a long C.",
       "cap": "Four bars. In each bar, the note changes halfway, so there’s room for two chords.",
       "bpm": 96
      }
     ]
    },
    {
     "h": "One rule to start with",
     "body": [
      {
       "key": "Look at the melody note. Pick a chord that has this note **in it**."
      },
      "Hear why. Under the long G, first a chord with a G in it, then one without.",
      {
       "hear": [
        {
         "t": "G over a C chord",
         "bpm": 80,
         "tracks": [
          {
           "seq": [
            [
             "G4",
             4,
             1.2
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             4,
             0.6
            ]
           ]
          }
         ],
         "say": "The melody note melts into the chord."
        },
        {
         "t": "G over an F chord",
         "bpm": 80,
         "tracks": [
          {
           "seq": [
            [
             "G4",
             4,
             1.2
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             4,
             0.6
            ]
           ]
          }
         ],
         "say": "The melody note rubs against the F and the A of the chord."
        }
       ]
      },
      "The second one isn’t forbidden. It has a bit of grit, and composers use that. But for a first try, chords that hold the note feel safer.",
      "This is the whole menu for our four chords:",
      {
       "table": [
        [
         "Melody note",
         "Chords that contain it"
        ],
        [
         "C",
         "C, F, Am"
        ],
        [
         "D",
         "G"
        ],
        [
         "E",
         "C, Am"
        ],
        [
         "F",
         "F"
        ],
        [
         "G",
         "C, G"
        ],
        [
         "A",
         "F, Am"
        ],
        [
         "B",
         "G"
        ]
       ]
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
          "ask": "Bar 4 starts on the note D. Only one of our chords has a D. Press its **root**.",
          "ok": [
           "G"
          ],
          "hint": "Look at the menu: D has only G. G is between the first and second of the three black keys.",
          "yes": "G."
         },
         {
          "ask": "Build the rest: **B**.",
          "ok": [
           "B"
          ],
          "hint": "B is just right of three black keys.",
          "yes": "B.",
          "keep": true
         },
         {
          "ask": "And **D**, our melody note.",
          "ok": [
           "D"
          ],
          "hint": "D is between the two black keys.",
          "yes": "D. There it is, on top of the chord.",
          "keep": true
         }
        ],
        "done": "Press all three. The melody note was inside the chord all along."
       }
      }
     ]
    },
    {
     "h": "Version 1: straight home",
     "body": [
      "Start with C, end with C, and choose C whenever it fits.",
      {
       "fig": "<svg viewBox=\"0 0 340 52\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M55.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 31l7 -13\"/><text class=\"d-inkf\" x=\"140.6\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><text class=\"d-inkf\" x=\"222.6\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 31l7 -13\"/><text class=\"d-inkf\" x=\"304.6\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/></svg>",
       "alt": "Four bars. Bar 1: C for four beats. Bar 2: F, then C. Bar 3: F, then C. Bar 4: G, then C.",
       "cap": "Only I, IV and V."
      },
      {
       "hear": [
        {
         "t": "Hear version 1",
         "bpm": 96,
         "tracks": [
          {
           "seq": [
            [
             "C4",
             1,
             1.1
            ],
            [
             "C4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "G4",
             2,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "C4",
             2,
             1.1
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             4,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "G2",
              "D3",
              "B3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ]
           ]
          }
         ],
         "say": "The tune with C for four beats, then F, C, F, C, G, C for two beats each."
        }
       ]
      },
      "Clear and friendly, with a firm landing: G to C is V to I. A children’s songbook might well use these chords, and there’s nothing childish about it. When people need to sing together, chords like these hold everybody up.",
      "Listen a second time, and follow only the low notes. They have a little tune of their own."
     ]
    },
    {
     "h": "Version 2: a cloud goes by",
     "body": [
      "Same tune, not one note changed. But C and E also belong to **A minor**. So let’s use it in two places.",
      {
       "fig": "<svg viewBox=\"0 0 340 52\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"30\" text-anchor=\"middle\">Am</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 31l7 -13\"/><text class=\"d-inkf\" x=\"58.6\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 31l7 -13\"/><text class=\"d-inkf\" x=\"140.6\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><text class=\"d-inkf\" x=\"222.6\" y=\"30\" text-anchor=\"middle\">Am</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 31l7 -13\"/><text class=\"d-inkf\" x=\"304.6\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/></svg>",
       "alt": "Four bars. Bar 1: Am, then C. Bar 2: F, then C. Bar 3: F, then Am. Bar 4: G, then C.",
       "cap": "I, IV, V and vi."
      },
      {
       "hear": [
        {
         "t": "Hear version 2",
         "bpm": 96,
         "tracks": [
          {
           "seq": [
            [
             "C4",
             1,
             1.1
            ],
            [
             "C4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "G4",
             2,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "C4",
             2,
             1.1
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "A2",
              "C3",
              "E3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "A2",
              "C3",
              "E3"
             ],
             2,
             0.6
            ],
            [
             [
              "G2",
              "D3",
              "B3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ]
           ]
          }
         ],
         "say": "The tune with Am, C, F, C, F, Am, G, C, two beats each."
        },
        {
         "t": "Version 1 again",
         "bpm": 96,
         "tracks": [
          {
           "seq": [
            [
             "C4",
             1,
             1.1
            ],
            [
             "C4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "G4",
             2,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "C4",
             2,
             1.1
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             4,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "G2",
              "D3",
              "B3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ]
           ]
          }
         ],
         "say": "The first version, to compare."
        }
       ]
      },
      "In bar 3, the melody has two Es. The first version puts C under them, and this one puts Am. The melody hasn’t moved, but the light in the room has.",
      "Both are right. Many people find the second one more thoughtful. Which one would you sing to a child at bedtime? Which one belongs in a film where somebody looks out of a train window?"
     ]
    },
    {
     "h": "Now write your own",
     "body": [
      {
       "h": "Your turn"
      },
      "Here are the eight places. For each one, pick a chord from its list. Write them down. Two of the places have only one chord on the menu, so they’re already done for you: the F in bar 3 and the D in bar 4.",
      {
       "table": [
        [
         "Bar",
         "First half",
         "Second half"
        ],
        [
         "1",
         "C: C, F, Am",
         "G: C, G"
        ],
        [
         "2",
         "A: F, Am",
         "G: C, G"
        ],
        [
         "3",
         "F: F",
         "E: C, Am"
        ],
        [
         "4",
         "D: G",
         "C: C, F, Am"
        ]
       ]
      },
      "Then play the roots of your chords along with the tune, or the whole chords if your hand is ready. Start the tune below, and join in.",
      {
       "hear": [
        {
         "t": "Only the tune, slowly",
         "bpm": 66,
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
          ]
         ],
         "say": "The melody alone, for you to play along with."
        }
       ]
      },
      {
       "piano": {
        "from": "C3",
        "to": "C5",
        "start": "C3",
        "names": true,
        "say": "Play your chords here, in the lower half."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Is each melody note in its chord? Use the menu to check.",
        "How does the end feel? With C you’re home. With Am or F, the story goes on.",
        "Is there one place that you’d play again just because you like it? Keep that one."
       ]
      },
      {
       "hear": [
        {
         "t": "One more idea: a surprise at the end",
         "bpm": 96,
         "tracks": [
          {
           "seq": [
            [
             "C4",
             1,
             1.1
            ],
            [
             "C4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "G4",
             2,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "C4",
             2,
             1.1
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             4,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "G2",
              "D3",
              "B3"
             ],
             2,
             0.6
            ],
            [
             [
              "A2",
              "C3",
              "E3"
             ],
             2,
             0.6
            ]
           ]
          }
         ],
         "say": "Like version 1, but the last chord is A minor in place of C."
        }
       ]
      }
     ]
    },
    {
     "h": "Three ways to play them",
     "body": [
      "The same chords (version 1) in three coats:",
      {
       "hear": [
        {
         "t": "Only the roots",
         "bpm": 96,
         "tracks": [
          {
           "seq": [
            [
             "C4",
             1,
             1.1
            ],
            [
             "C4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "G4",
             2,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "C4",
             2,
             1.1
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             4,
             0.9
            ],
            [
             "F2",
             2,
             0.9
            ],
            [
             "C3",
             2,
             0.9
            ],
            [
             "F2",
             2,
             0.9
            ],
            [
             "C3",
             2,
             0.9
            ],
            [
             "G2",
             2,
             0.9
            ],
            [
             "C3",
             2,
             0.9
            ]
           ]
          }
         ],
         "say": "One low note for each chord."
        },
        {
         "t": "Whole chords",
         "bpm": 96,
         "tracks": [
          {
           "seq": [
            [
             "C4",
             1,
             1.1
            ],
            [
             "C4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "G4",
             2,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "C4",
             2,
             1.1
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             4,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "F2",
              "C3",
              "A3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ],
            [
             [
              "G2",
              "D3",
              "B3"
             ],
             2,
             0.6
            ],
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             2,
             0.6
            ]
           ]
          }
         ],
         "say": "All the notes of each chord together."
        },
        {
         "t": "Broken chords",
         "bpm": 96,
         "tracks": [
          {
           "seq": [
            [
             "C4",
             1,
             1.1
            ],
            [
             "C4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "G4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "A4",
             1,
             1.1
            ],
            [
             "G4",
             2,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "F4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "C4",
             2,
             1.1
            ]
           ]
          },
          {
           "seq": [
            [
             "C3",
             0.5,
             0.8
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "G3",
             0.5,
             0.6
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "C3",
             0.5,
             0.8
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "G3",
             0.5,
             0.6
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "F2",
             0.5,
             0.8
            ],
            [
             "C3",
             0.5,
             0.6
            ],
            [
             "A3",
             0.5,
             0.6
            ],
            [
             "C3",
             0.5,
             0.6
            ],
            [
             "C3",
             0.5,
             0.8
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "G3",
             0.5,
             0.6
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "F2",
             0.5,
             0.8
            ],
            [
             "C3",
             0.5,
             0.6
            ],
            [
             "A3",
             0.5,
             0.6
            ],
            [
             "C3",
             0.5,
             0.6
            ],
            [
             "C3",
             0.5,
             0.8
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "G3",
             0.5,
             0.6
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "G2",
             0.5,
             0.8
            ],
            [
             "D3",
             0.5,
             0.6
            ],
            [
             "B3",
             0.5,
             0.6
            ],
            [
             "D3",
             0.5,
             0.6
            ],
            [
             "C3",
             0.5,
             0.8
            ],
            [
             "E3",
             0.5,
             0.6
            ],
            [
             "G3",
             0.5,
             0.6
            ],
            [
             "E3",
             0.5,
             0.6
            ]
           ]
          }
         ],
         "say": "The notes of each chord one after another, in quick notes."
        }
       ]
      },
      "Roots alone already sound like music, and one finger can play them. That’s a fine place to start. Whole chords sound fuller and need a steadier hand. Broken chords keep the music moving when the melody holds a long note.",
      "You can mix them, too: roots the first time, broken chords the second. A small change like that makes the same line feel new."
     ]
    },
    {
     "h": "When the melody moves fast",
     "body": [
      "Not every little note needs its own chord. Here, C, D, E, C goes by over one C chord. The D isn’t in the chord. It’s only passing between two notes that are.",
      {
       "hear": [
        {
         "t": "Over one chord",
         "bpm": 112,
         "tracks": [
          {
           "seq": [
            [
             "C4",
             1,
             1.1
            ],
            [
             "D4",
             1,
             1.1
            ],
            [
             "E4",
             1,
             1.1
            ],
            [
             "C4",
             1,
             1.1
            ],
            [
             "C4",
             4,
             1.1
            ]
           ]
          },
          {
           "seq": [
            [
             [
              "C3",
              "E3",
              "G3"
             ],
             8,
             0.6
            ]
           ]
          }
         ],
         "say": "C, D, E, C and a long C over a C chord."
        }
       ]
      },
      "So look first at the notes **on the strong beats** and at the **long notes**. Match those, and let the quick ones run past.",
      "You’ll use this whenever someone starts to sing and you’d like to join in, and again when you write a tune of your own.",
      {
       "table": [
        [
         "Mix-up",
         "What to do"
        ],
        [
         "Changing the chord for every note",
         "One or two chords a bar are plenty for a slow tune"
        ],
        [
         "Looking for *the* right answer",
         "There are usually several. Your ear chooses"
        ],
        [
         "A clash that you don’t like",
         "Check the note at that spot, and pick from the menu again"
        ],
        [
         "Losing the beat while you change chords",
         "Play only the roots until your feet know the way"
        ]
       ]
      },
      {
       "terms": [
        "music-harmonize",
        "music-tonic",
        "music-chord-progression"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u5-l6-x1",
     "after": 1,
     "type": "number",
     "q": "From the four chords C, F, G and Am, how many contain the note **G**?",
     "answer": 2,
     "tol": 0,
     "unit": "chords",
     "why": "C (C–E–G) and G (G–B–D).",
     "wrongs": [
      {
       "v": 1,
       "why": "The G chord has it, of course. But look at the top of the C chord, too."
      },
      {
       "v": 3,
       "why": "F is F–A–C, and Am is A–C–E. Neither has a G."
      }
     ],
     "hint2": "Write out all four chords and circle each G."
    },
    {
     "id": "m1u5-l6-x2",
     "after": 1,
     "type": "sort",
     "q": "The band is playing an **F chord**. Which melody notes are **in** the chord?",
     "buckets": [
      "In the F chord",
      "Not in the F chord"
     ],
     "items": [
      {
       "t": "A",
       "b": 0,
       "why": "F major is F–A–C. A is one of the three."
      },
      {
       "t": "G",
       "b": 1,
       "why": "F major is F–A–C. G can pass by quickly, but it isn’t part of the chord."
      },
      {
       "t": "C",
       "b": 0,
       "why": "F major is F–A–C. C is one of the three."
      },
      {
       "t": "E",
       "b": 1,
       "why": "F major is F–A–C. E can pass by quickly, but it isn’t part of the chord."
      },
      {
       "t": "F",
       "b": 0,
       "why": "F major is F–A–C. F is one of the three."
      },
      {
       "t": "B",
       "b": 1,
       "why": "F major is F–A–C. B can pass by quickly, but it isn’t part of the chord."
      }
     ]
    },
    {
     "id": "m1u5-l6-x3",
     "after": 3,
     "type": "mcq",
     "q": "The same two bars, with two endings. Which one **comes home** to the chord C?",
     "hear": [
      {
       "t": "Sound A",
       "bpm": 88,
       "tracks": [
        {
         "seq": [
          [
           "F4",
           1,
           1.1
          ],
          [
           "F4",
           1,
           1.1
          ],
          [
           "E4",
           1,
           1.1
          ],
          [
           "E4",
           1,
           1.1
          ],
          [
           "D4",
           1,
           1.1
          ],
          [
           "D4",
           1,
           1.1
          ],
          [
           "C4",
           2,
           1.1
          ]
         ]
        },
        {
         "seq": [
          [
           [
            "F2",
            "C3",
            "A3"
           ],
           2,
           0.6
          ],
          [
           [
            "C3",
            "E3",
            "G3"
           ],
           2,
           0.6
          ],
          [
           [
            "G2",
            "D3",
            "B3"
           ],
           2,
           0.6
          ],
          [
           [
            "A2",
            "C3",
            "E3"
           ],
           2,
           0.6
          ]
         ]
        }
       ]
      },
      {
       "t": "Sound B",
       "bpm": 88,
       "tracks": [
        {
         "seq": [
          [
           "F4",
           1,
           1.1
          ],
          [
           "F4",
           1,
           1.1
          ],
          [
           "E4",
           1,
           1.1
          ],
          [
           "E4",
           1,
           1.1
          ],
          [
           "D4",
           1,
           1.1
          ],
          [
           "D4",
           1,
           1.1
          ],
          [
           "C4",
           2,
           1.1
          ]
         ]
        },
        {
         "seq": [
          [
           [
            "F2",
            "C3",
            "A3"
           ],
           2,
           0.6
          ],
          [
           [
            "C3",
            "E3",
            "G3"
           ],
           2,
           0.6
          ],
          [
           [
            "G2",
            "D3",
            "B3"
           ],
           2,
           0.6
          ],
          [
           [
            "C3",
            "E3",
            "G3"
           ],
           2,
           0.6
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "Sound A",
       "why": "The melody ends on C, but the chord under it is A minor. It leaves the door open."
      },
      {
       "t": "Sound B",
       "ok": true,
       "why": "G goes to C: V to I, the firmest landing."
      },
      {
       "t": "Both",
       "why": "The melody is the same in both, but the last chord isn’t. Listen to the low notes."
      }
     ]
    },
    {
     "id": "m1u5-l6-x4",
     "after": 4,
     "type": "mcq",
     "q": "A tune in **F major** has the bar **A A G G**. Which two chords both fit, one for each half?",
     "options": [
      {
       "t": "F, then C",
       "ok": true,
       "why": "F has an A (F–A–C), and C has a G (C–E–G)."
      },
      {
       "t": "C, then F",
       "why": "C has no A, and F has no G. The two are the wrong way around."
      },
      {
       "t": "B♭, then C",
       "why": "C fits the G. But B♭ is B♭–D–F, with no A."
      },
      {
       "t": "Dm, then B♭",
       "why": "Dm fits the A (D–F–A). But B♭ is B♭–D–F, with no G."
      }
     ]
    },
    {
     "id": "m1u5-l6-x5",
     "after": 2,
     "type": "keys",
     "q": "The melody note is **E**. You’ve used the C chord a lot, and you’d like the other one that fits. Build it.",
     "piano": {
      "from": "C4",
      "to": "C6",
      "steps": [
       {
        "ask": "Press its **root**.",
        "ok": [
         "A"
        ],
        "hint": "C and Am both contain an E. A is between the second and third of the three black keys.",
        "yes": "A."
       },
       {
        "ask": "The **middle** note.",
        "ok": [
         "C"
        ],
        "hint": "C is just left of two black keys.",
        "yes": "C.",
        "keep": true
       },
       {
        "ask": "The **top** note.",
        "ok": [
         "E"
        ],
        "hint": "E is just right of the two black keys.",
        "yes": "E, the melody note.",
        "keep": true
       }
      ],
      "done": "A minor. Now press all three."
     },
     "why": "Am is A–C–E. Like C, it contains an E."
    },
    {
     "id": "m1u5-l6-x6",
     "after": 6,
     "type": "order",
     "q": "You have a new, slow tune in C major. Put a good way of working in order.",
     "items": [
      {
       "t": "Play or hum the tune until you know it",
       "why": "The melody leads. Know it first."
      },
      {
       "t": "Mark the long notes and the notes on strong beats",
       "why": "These are the ones that need a match."
      },
      {
       "t": "For each marked note, list the chords that contain it",
       "why": "Now you can see your choices."
      },
      {
       "t": "Pick one from each list, play it through, and change what you don’t like",
       "why": "The ear has the last word."
      }
     ]
    },
    {
     "id": "m1u5-l6-x7",
     "after": 4,
     "type": "explain",
     "q": "Write down your own eight chords for the tune, or use version 2. Then explain **two** of your choices in a few words.",
     "model": "My chords: C, C, F, C, F, Am, G, C. In bar 3, I used Am under the E because E is in A minor (A–C–E), and I liked the shadow before the end. I finished with G, then C, because V to I sounds finished to me.",
     "points": [
      "It names eight chords, two for each bar.",
      "It says which melody note a chord contains.",
      "It gives a reason from listening, such as “it sounds finished” or “I liked the surprise”."
     ]
    }
   ],
   "apply": {
    "intro": "You’ve got a tune, and it’s dressed. Now let it out.",
    "tasks": [
     {
      "t": "Your version, start to finish",
      "how": [
       "Take your eight chords and write them as a chart, with four bars.",
       "Play the tune and the roots with two hands, or play the chords while you hum. Someone else can take the other part, too.",
       "Slow it down until you don’t have to stop."
      ],
      "write": "| … / … / | … / … / | … / … / | … / … /| I like the place where…"
     },
     {
      "t": "Ask another pair of ears",
      "how": [
       "Play version 1 and version 2 to somebody, or listen to both once more tomorrow.",
       "Which one do they prefer, and why? Don’t say which one is yours."
      ],
      "write": "They chose… because…"
     }
    ],
    "proof": "Your eight chords, or what the other person said."
   },
   "read": [
    {
     "book": "omt",
     "where": "Diatonic Harmony, Tonicization, and Modulation in Western Classical Music, “Introduction to Harmony, Cadences, and Phrase Endings”",
     "note": "For later, when you want to know more about endings."
    }
   ],
   "sources": [
    {
     "t": "Iowa State University, Comprehensive Musicianship: Introduction to Harmonizing a Melody",
     "url": "https://iastate.pressbooks.pub/comprehensivemusicianship/chapter/11-1-introduction-to-harmonizing-a-melody-tutorial/"
    },
    {
     "t": "Open Music Theory, version 2: Introduction to Harmony, Cadences, and Phrase Endings",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/intro-to-harmony/"
    },
    {
     "t": "IMSLP: Mozart, 12 Variations on “Ah, vous dirai-je maman”, K. 265 (free sheet music)",
     "url": "https://imslp.org/wiki/Variations_on_%27Ah,_vous_dirai-je_maman%27_K.265_(Mozart,_Wolfgang_Amadeus)"
    },
    {
     "t": "Open Music Theory, version 2: Triads",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/triads/"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "m1u5-q01",
   "lesson": "m1u5-l1",
   "level": 1,
   "q": "What’s a triad?",
   "options": [
    {
     "t": "A chord with three notes",
     "ok": true,
     "why": "“Tri” means three. The notes are stacked with one scale note skipped each time."
    },
    {
     "t": "A song with three verses",
     "why": "A triad is a kind of chord, not a kind of song."
    },
    {
     "t": "Three beats in one bar",
     "why": "That’s about rhythm, such as 3/4 time."
    },
    {
     "t": "Any three black keys in a group",
     "why": "A group of black keys is a map, not a chord with this name."
    }
   ]
  },
  {
   "id": "m1u5-q02",
   "lesson": "m1u5-l1",
   "level": 1,
   "q": "What does the small **m** in **Am** tell you?",
   "options": [
    {
     "t": "The chord is major",
     "why": "Major chords are written with the letter alone."
    },
    {
     "t": "The chord is quiet and slow",
     "why": "Chord names say nothing about loudness or speed."
    },
    {
     "t": "The melody starts on A",
     "why": "Chord names tell you the chord, not the tune."
    },
    {
     "t": "The chord is minor",
     "ok": true,
     "why": "Am is A minor. A alone would be A major."
    }
   ]
  },
  {
   "id": "m1u5-q03",
   "lesson": "m1u5-l1",
   "level": 2,
   "q": "You play C–E–G. Which **one** change makes it a minor chord?",
   "options": [
    {
     "t": "G goes up to G♯",
     "why": "C–E–G♯ is neither major nor minor."
    },
    {
     "t": "E goes up to F",
     "why": "C–F–G has neither E nor E♭ in the middle, so it’s neither major nor minor."
    },
    {
     "t": "E goes down to E♭",
     "ok": true,
     "why": "The middle note moves a half step down: C–E♭–G is C minor."
    },
    {
     "t": "G goes down to F♯",
     "why": "C–E–F♯ isn’t a major or a minor chord."
    }
   ]
  },
  {
   "id": "m1u5-q04",
   "lesson": "m1u5-l1",
   "level": 2,
   "q": "Two chords. Is the second one the same as the first, or has it become minor?",
   "hear": [
    {
     "t": "Hear the two chords",
     "bpm": 80,
     "seq": [
      [
       [
        "F4",
        "A4",
        "C5"
       ],
       3
      ],
      [
       [
        "F4",
        "G#4",
        "C5"
       ],
       3
      ]
     ]
    }
   ],
   "options": [
    {
     "t": "It’s exactly the same",
     "why": "One note changed. Listen to the middle of the sound."
    },
    {
     "t": "It has become minor",
     "ok": true,
     "why": "The middle note is a half step lower the second time."
    },
    {
     "t": "It’s the same chord, only louder",
     "why": "The loudness is the same. One note is different."
    },
    {
     "t": "It’s still major, on another root",
     "why": "The lowest note is the same both times."
    }
   ]
  },
  {
   "id": "m1u5-q05",
   "lesson": "m1u5-l1",
   "level": 3,
   "q": "Which chord has the notes **D, F♯ and A**?",
   "options": [
    {
     "t": "D major",
     "ok": true,
     "why": "D to F♯ is four half steps, so it’s major."
    },
    {
     "t": "D minor",
     "why": "D minor is D–F–A, without a sharp."
    },
    {
     "t": "F♯ minor",
     "why": "F♯ minor is F♯–A–C♯. It has no D."
    },
    {
     "t": "A major",
     "why": "A major is A–C♯–E. It has no D."
    }
   ]
  },
  {
   "id": "m1u5-q06",
   "lesson": "m1u5-l1",
   "level": 3,
   "q": "A pianist plays G at the bottom, then C, then E at the top. Which chord is it?",
   "options": [
    {
     "t": "G major",
     "why": "G major needs B and D: G–B–D."
    },
    {
     "t": "E minor",
     "why": "E minor needs a B: E–G–B."
    },
    {
     "t": "It isn’t a chord",
     "why": "It is one. The lowest note doesn’t have to be the root."
    },
    {
     "t": "C major",
     "ok": true,
     "why": "C, E and G make a C chord in any order."
    }
   ]
  },
  {
   "id": "m1u5-q07",
   "lesson": "m1u5-l2",
   "level": 1,
   "q": "In a major key, which chord usually feels like **home**?",
   "options": [
    {
     "t": "V, the chord on note 5",
     "why": "V leans toward home, but it isn’t home itself."
    },
    {
     "t": "The chord with the most notes",
     "why": "The number of notes doesn’t make a home."
    },
    {
     "t": "I, the chord on note 1",
     "ok": true,
     "why": "It’s called the tonic."
    },
    {
     "t": "vi, the chord on note 6",
     "why": "It shares two notes with I, so it’s close, but not quite home."
    }
   ]
  },
  {
   "id": "m1u5-q08",
   "lesson": "m1u5-l2",
   "level": 1,
   "q": "Why do musicians write chords as numbers such as I, IV and V?",
   "options": [
    {
     "t": "They show how loudly to play each chord",
     "why": "Loudness has its own signs, such as *p* and *f*."
    },
    {
     "t": "The numbers stay the same in every major key",
     "ok": true,
     "why": "So a pattern can move to a new key at once."
    },
    {
     "t": "They count the beats that each chord lasts",
     "why": "Slashes and bar lines do that."
    },
    {
     "t": "They tell you which finger to use",
     "why": "Finger numbers are ordinary digits, 1 to 5."
    }
   ]
  },
  {
   "id": "m1u5-q09",
   "lesson": "m1u5-l2",
   "level": 2,
   "q": "What’s chord **V** in **C major**?",
   "options": [
    {
     "t": "G",
     "ok": true,
     "why": "C, D, E, F, G: note 5 is G."
    },
    {
     "t": "F",
     "why": "F is note 4, so it’s chord IV."
    },
    {
     "t": "A minor",
     "why": "A is note 6, so it’s chord vi."
    },
    {
     "t": "E minor",
     "why": "E is note 3."
    }
   ]
  },
  {
   "id": "m1u5-q10",
   "lesson": "m1u5-l2",
   "level": 2,
   "q": "What’s chord **IV** in **G major**?",
   "options": [
    {
     "t": "D",
     "why": "D is note 5, so it’s chord V."
    },
    {
     "t": "F",
     "why": "F isn’t in G major at all. The key has F♯."
    },
    {
     "t": "E minor",
     "why": "E is note 6, so it’s chord vi."
    },
    {
     "t": "C",
     "ok": true,
     "why": "G, A, B, C: note 4 is C."
    }
   ]
  },
  {
   "id": "m1u5-q11",
   "lesson": "m1u5-l2",
   "level": 3,
   "q": "Chord V in C major has a note that’s only a half step below C. Which one?",
   "options": [
    {
     "t": "G",
     "why": "G is the root of the chord, five half steps below C."
    },
    {
     "t": "D",
     "why": "D is in the chord, but it’s a whole step above C."
    },
    {
     "t": "B",
     "ok": true,
     "why": "B and C have no key between them, and that closeness makes a pull."
    },
    {
     "t": "F♯",
     "why": "F♯ isn’t in this chord, and it’s far from C."
    }
   ]
  },
  {
   "id": "m1u5-q12",
   "lesson": "m1u5-l2",
   "level": 3,
   "q": "Which list shows **I, IV, V, vi** in **F major**?",
   "options": [
    {
     "t": "F, B, C, Dm",
     "why": "F major has a B♭, so chord IV is built on B♭."
    },
    {
     "t": "F, B♭, C, Dm",
     "ok": true,
     "why": "Notes 1, 4, 5 and 6 of F major are F, B♭, C and D."
    },
    {
     "t": "F, B♭, C, D",
     "why": "Close, but the chord on note 6 is minor: D–F–A."
    },
    {
     "t": "F, C, B♭, Dm",
     "why": "The chords are right, but the order is I, V, IV, vi."
    }
   ]
  },
  {
   "id": "m1u5-q13",
   "lesson": "m1u5-l3",
   "level": 1,
   "q": "What’s a **chord progression**?",
   "options": [
    {
     "t": "A row of chords, one after another",
     "ok": true,
     "why": "The order gives a sense of direction."
    },
    {
     "t": "One chord played louder and louder",
     "why": "Getting louder is about dynamics."
    },
    {
     "t": "A chord with more than three notes",
     "why": "That can be a seventh chord, for example."
    },
    {
     "t": "The words of a song’s chorus",
     "why": "Those are lyrics."
    }
   ]
  },
  {
   "id": "m1u5-q14",
   "lesson": "m1u5-l3",
   "level": 1,
   "q": "What’s a **broken chord**?",
   "options": [
    {
     "t": "One of its notes is wrong",
     "why": "Nothing is wrong. “Broken” only means spread out in time."
    },
    {
     "t": "It’s missing its root",
     "why": "All the notes are there, just not at the same moment."
    },
    {
     "t": "It’s played on an instrument that needs repair",
     "why": "Luckily not. It’s a normal way to play."
    },
    {
     "t": "Its notes are played one after another",
     "ok": true,
     "why": "For example C, E, G, E in place of all three at once."
    }
   ]
  },
  {
   "id": "m1u5-q15",
   "lesson": "m1u5-l3",
   "level": 2,
   "q": "Which chords make **I – vi – IV – V** in **C major**?",
   "options": [
    {
     "t": "C – F – G – Am",
     "why": "That’s I – IV – V – vi."
    },
    {
     "t": "C – G – Am – F",
     "why": "That’s I – V – vi – IV."
    },
    {
     "t": "C – Am – F – G",
     "ok": true,
     "why": "Notes 1, 6, 4 and 5: C, A, F and G. The one on A is minor."
    },
    {
     "t": "C – Am – G – F",
     "why": "That’s I – vi – V – IV. The last two are swapped."
    }
   ]
  },
  {
   "id": "m1u5-q16",
   "lesson": "m1u5-l3",
   "level": 2,
   "q": "You go from **C–E–G** to **A minor** with as little motion as possible. What moves?",
   "options": [
    {
     "t": "Only E moves, up to F",
     "why": "Then you’d have C–F–G, which isn’t A minor."
    },
    {
     "t": "Only G moves, up to A",
     "ok": true,
     "why": "C and E are in both chords."
    },
    {
     "t": "All three notes move",
     "why": "They could, but two of them can stay where they are."
    },
    {
     "t": "Only C moves, down to B",
     "why": "Then you’d have B–E–G, which is E minor."
    }
   ]
  },
  {
   "id": "m1u5-q17",
   "lesson": "m1u5-l3",
   "level": 3,
   "q": "Two songs have the same four chords in the same order. What does that tell you?",
   "options": [
    {
     "t": "They share a pattern, and may sound very different",
     "ok": true,
     "why": "Melody, words, rhythm and sound make the song."
    },
    {
     "t": "One of them must be a copy of the other",
     "why": "Common patterns are shared by many songs and owned by nobody."
    },
    {
     "t": "They’re in the same style and at the same speed",
     "why": "A pattern can be a slow ballad or a fast dance."
    },
    {
     "t": "They have the same melody",
     "why": "Many melodies fit over the same chords."
    }
   ]
  },
  {
   "id": "m1u5-q18",
   "lesson": "m1u5-l3",
   "level": 3,
   "q": "A band plays **G – D – Em – C** in G major. The singer needs it in **C major**. What do they play now?",
   "options": [
    {
     "t": "C – F – Am – G",
     "why": "That’s I – IV – vi – V. Two chords have swapped places."
    },
    {
     "t": "C – G – Em – F",
     "why": "The third chord should be vi, which is Am in C major."
    },
    {
     "t": "F – C – Dm – B♭",
     "why": "That’s the right pattern, but in F major."
    },
    {
     "t": "C – G – Am – F",
     "ok": true,
     "why": "G – D – Em – C is I – V – vi – IV. In C, that’s C – G – Am – F."
    }
   ]
  },
  {
   "id": "m1u5-q19",
   "lesson": "m1u5-l4",
   "level": 1,
   "q": "In a chord chart, what does a slash alone (/) mean?",
   "options": [
    {
     "t": "Stop playing for one beat",
     "why": "A rest or “N.C.” would tell you that."
    },
    {
     "t": "Change to the next chord",
     "why": "You change only when you see a new chord name."
    },
    {
     "t": "One more beat of the same chord",
     "ok": true,
     "why": "C / / / is four beats of C."
    },
    {
     "t": "Play the chord twice as fast",
     "why": "Slashes show beats, not speed."
    }
   ]
  },
  {
   "id": "m1u5-q20",
   "lesson": "m1u5-l4",
   "level": 1,
   "q": "In a guitar chord picture, what does **×** above a string mean?",
   "options": [
    {
     "t": "Press this string hard",
     "why": "A dot on the string shows where to press."
    },
    {
     "t": "Don’t play this string",
     "ok": true,
     "why": "A small circle would mean: play it open."
    },
    {
     "t": "Play this string twice",
     "why": "There’s no sign for that in these pictures."
    },
    {
     "t": "Tune this string again",
     "why": "The pictures don’t deal with tuning."
    }
   ]
  },
  {
   "id": "m1u5-q21",
   "lesson": "m1u5-l4",
   "level": 2,
   "q": "A bar says **C / F /**. How long does each chord last?",
   "options": [
    {
     "t": "Two beats each",
     "ok": true,
     "why": "The name is one beat, and its slash is another."
    },
    {
     "t": "One beat each",
     "why": "You’d have two beats left over. The slashes count, too."
    },
    {
     "t": "Four beats each",
     "why": "Then you’d need two bars: C / / / and F / / /."
    },
    {
     "t": "Three beats of C, one of F",
     "why": "That would be written C / / F."
    }
   ]
  },
  {
   "id": "m1u5-q22",
   "lesson": "m1u5-l4",
   "level": 2,
   "q": "How do you play **C/E**?",
   "options": [
    {
     "t": "First C, then an E chord",
     "why": "Two chords in a row would each have their own beats."
    },
    {
     "t": "C or E, as you like",
     "why": "It isn’t a choice. It’s one exact chord."
    },
    {
     "t": "C major and E major together",
     "why": "Only one chord is meant. E is just its lowest note."
    },
    {
     "t": "A C chord with E as its lowest note",
     "ok": true,
     "why": "The letter after the slash is the lowest note."
    }
   ]
  },
  {
   "id": "m1u5-q23",
   "lesson": "m1u5-l4",
   "level": 3,
   "q": "A chart has 8 bars. Repeat signs stand around **bars 1 to 4**. How many bars do you hear?",
   "options": [
    {
     "t": "8",
     "why": "That’s the number on paper. The repeat adds four more."
    },
    {
     "t": "16",
     "why": "That would mean repeating the whole chart."
    },
    {
     "t": "12",
     "ok": true,
     "why": "Bars 1–4 twice make 8, and then bars 5–8 add 4."
    },
    {
     "t": "10",
     "why": "The repeat covers four bars, not two."
    }
   ]
  },
  {
   "id": "m1u5-q24",
   "lesson": "m1u5-l4",
   "level": 3,
   "q": "Which notes are in **G7**?",
   "options": [
    {
     "t": "G, B and D",
     "why": "That’s plain G. The 7 adds one more note."
    },
    {
     "t": "G, B, D and F",
     "ok": true,
     "why": "A G chord with F added on top."
    },
    {
     "t": "G, B, D and F♯",
     "why": "That chord exists, but it has another name. Plain “7” uses F here."
    },
    {
     "t": "Seven notes, from G up to F",
     "why": "The 7 names the added note. It isn’t the number of notes."
    }
   ]
  },
  {
   "id": "m1u5-q25",
   "lesson": "m1u5-l5",
   "level": 1,
   "q": "Which part of a song usually comes back with the **same words**?",
   "options": [
    {
     "t": "The chorus",
     "ok": true,
     "why": "Same tune, same words: the part that everybody sings."
    },
    {
     "t": "The verse",
     "why": "The verse has the same tune, but usually new words."
    },
    {
     "t": "The bridge",
     "why": "The bridge usually comes only once."
    },
    {
     "t": "The introduction",
     "why": "It’s often played once, and often without words."
    }
   ]
  },
  {
   "id": "m1u5-q26",
   "lesson": "m1u5-l5",
   "level": 1,
   "q": "Where did the blues take shape?",
   "options": [
    {
     "t": "In the concert halls and royal courts of Europe",
     "why": "Blues musicians used some European instruments and chords, but the blues didn’t start there."
    },
    {
     "t": "In film studios in Hollywood in the 1950s",
     "why": "By then, the blues was already many decades old."
    },
    {
     "t": "In schools for classical music in the northern US",
     "why": "It grew outside such schools, from work songs, field calls and spirituals."
    },
    {
     "t": "In African American communities in the southern US",
     "ok": true,
     "why": "It grew there around the end of the 1800s."
    }
   ]
  },
  {
   "id": "m1u5-q27",
   "lesson": "m1u5-l5",
   "level": 2,
   "q": "Four parts, one after another. Which plan do you hear?",
   "hear": [
    {
     "t": "Hear the four parts",
     "bpm": 104,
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
       "E4",
       2
      ],
      [
       "A4",
       1
      ],
      [
       "F4",
       1
      ],
      [
       "D4",
       2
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
       2
      ],
      [
       "A4",
       1
      ],
      [
       "F4",
       1
      ],
      [
       "D4",
       2
      ]
     ]
    }
   ],
   "options": [
    {
     "t": "A A B A",
     "why": "Then the second part would be the same as the first."
    },
    {
     "t": "A B B A",
     "why": "Then the second and third parts would be the same."
    },
    {
     "t": "A B A B",
     "ok": true,
     "why": "New, then the first again, then the second again."
    },
    {
     "t": "A A B B",
     "why": "Then the first two parts would be the same."
    }
   ]
  },
  {
   "id": "m1u5-q28",
   "lesson": "m1u5-l5",
   "level": 2,
   "q": "How long is a 12-bar blues in 4/4 time?",
   "options": [
    {
     "t": "12 beats",
     "why": "Twelve is the number of bars. Each has four beats."
    },
    {
     "t": "48 beats",
     "ok": true,
     "why": "12 bars × 4 beats."
    },
    {
     "t": "16 beats",
     "why": "That’s only four bars, the first row."
    },
    {
     "t": "3 beats",
     "why": "There are three rows of four bars, not three beats."
    }
   ]
  },
  {
   "id": "m1u5-q29",
   "lesson": "m1u5-l5",
   "level": 3,
   "q": "A piece goes **A B A C A**. Which name fits?",
   "options": [
    {
     "t": "Rondo",
     "ok": true,
     "why": "The main part keeps coming back between new ones."
    },
    {
     "t": "Theme and variations",
     "why": "There, one tune keeps changing. Here, part A returns between new parts."
    },
    {
     "t": "12-bar blues",
     "why": "That’s a pattern of bars and chords, not a plan with five parts."
    },
    {
     "t": "Call and response",
     "why": "That’s about two sides answering each other, often within seconds."
    }
   ]
  },
  {
   "id": "m1u5-q30",
   "lesson": "m1u5-l5",
   "level": 3,
   "q": "A leader sings a line. The group answers, and the leader sings a new line over the end of the answer. What’s this way of singing called?",
   "options": [
    {
     "t": "Theme and variations",
     "why": "That’s one tune in many versions."
    },
    {
     "t": "A bridge",
     "why": "A bridge is one part of a song, and usually comes once."
    },
    {
     "t": "Verse and chorus",
     "why": "Those are longer parts. Here, single lines answer each other."
    },
    {
     "t": "Call and response",
     "ok": true,
     "why": "The two sides may overlap. It’s still a call and its answer."
    }
   ]
  },
  {
   "id": "m1u5-q31",
   "lesson": "m1u5-l6",
   "level": 1,
   "q": "You want a chord for a long melody note. What’s a good first step?",
   "options": [
    {
     "t": "Always use the chord with the same name",
     "why": "It often works, but other chords contain the note, too."
    },
    {
     "t": "Use the first chord of the song again",
     "why": "It may not contain the note at all."
    },
    {
     "t": "Look for chords that contain this note",
     "ok": true,
     "why": "They blend with the melody. After that, your ear decides."
    },
    {
     "t": "Pick the chord with the most notes",
     "why": "The number of notes doesn’t tell you if it fits."
    }
   ]
  },
  {
   "id": "m1u5-q32",
   "lesson": "m1u5-l6",
   "level": 1,
   "q": "How many right ways are there to put chords to an old folk tune?",
   "options": [
    {
     "t": "Exactly one",
     "why": "A songbook prints one version, but others can fit as well."
    },
    {
     "t": "Usually several",
     "ok": true,
     "why": "Most notes belong to more than one chord."
    },
    {
     "t": "Two: one major, one minor",
     "why": "Many mixtures are possible."
    },
    {
     "t": "None, unless the composer allows it",
     "why": "Old folk tunes are free for everyone to use."
    }
   ]
  },
  {
   "id": "m1u5-q33",
   "lesson": "m1u5-l6",
   "level": 2,
   "q": "Your chords are C, F, G and Am. Which **one** of them contains the note **D**?",
   "options": [
    {
     "t": "G",
     "ok": true,
     "why": "G major is G–B–D."
    },
    {
     "t": "F",
     "why": "F major is F–A–C."
    },
    {
     "t": "C",
     "why": "C major is C–E–G."
    },
    {
     "t": "Am",
     "why": "A minor is A–C–E."
    }
   ]
  },
  {
   "id": "m1u5-q34",
   "lesson": "m1u5-l6",
   "level": 2,
   "q": "The melody note is **A**, and you’re in C major. Which pair of chords both contain it?",
   "options": [
    {
     "t": "C and G",
     "why": "C is C–E–G, and G is G–B–D. No A in either."
    },
    {
     "t": "F and G",
     "why": "F has an A, but G is G–B–D."
    },
    {
     "t": "C and Am",
     "why": "Am has an A, but C is C–E–G."
    },
    {
     "t": "F and Am",
     "ok": true,
     "why": "F is F–A–C, and Am is A–C–E."
    }
   ]
  },
  {
   "id": "m1u5-q35",
   "lesson": "m1u5-l6",
   "level": 3,
   "q": "A melody goes C, D, E, C in quick notes over one C chord. The D isn’t in the chord. Is that a problem?",
   "options": [
    {
     "t": "Yes, every note needs its own chord",
     "why": "That would mean a new chord on every short note. It’s rarely done."
    },
    {
     "t": "Yes, you should leave out the D",
     "why": "Then you’d change the melody. The D is fine there."
    },
    {
     "t": "No, it only passes by between two chord notes",
     "ok": true,
     "why": "Quick notes off the strong beats rarely need their own chord."
    },
    {
     "t": "No, because D is in the C chord",
     "why": "C major is C–E–G. The D is a visitor."
    }
   ]
  },
  {
   "id": "m1u5-q36",
   "lesson": "m1u5-l6",
   "level": 3,
   "q": "The last melody note is **C**. You want an ending that feels **open**, as if the story goes on. Which of these fits the note?",
   "options": [
    {
     "t": "C",
     "why": "It contains the note, but it’s home, so the story feels finished."
    },
    {
     "t": "Am",
     "ok": true,
     "why": "A–C–E contains the C, but it isn’t home."
    },
    {
     "t": "G",
     "why": "G–B–D doesn’t contain a C."
    },
    {
     "t": "Em",
     "why": "E–G–B doesn’t contain a C."
    }
   ]
  }
 ],
 "checkpoint": [
  "m1u5-q02",
  "m1u5-q03",
  "m1u5-q07",
  "m1u5-q10",
  "m1u5-q13",
  "m1u5-q16",
  "m1u5-q19",
  "m1u5-q23",
  "m1u5-q25",
  "m1u5-q29",
  "m1u5-q33",
  "m1u5-q34"
 ],
 "cpBank": [
  {
   "id": "m1u5-cp01",
   "lesson": "m1u5-l1",
   "level": 1,
   "q": "What’s the **root** of a chord?",
   "options": [
    {
     "t": "The note it’s built on and named after",
     "ok": true,
     "why": "The root of an F chord is F."
    },
    {
     "t": "The highest note, always",
     "why": "The top note of a plain F chord is C."
    },
    {
     "t": "The longest note in the melody",
     "why": "The root belongs to the chord, not to the tune."
    },
    {
     "t": "The first note of the song",
     "why": "A song can start on any note."
    }
   ]
  },
  {
   "id": "m1u5-cp02",
   "lesson": "m1u5-l1",
   "level": 2,
   "q": "From the root to the middle note, a chord has **four** half steps. From the middle to the top, it has three. What kind of chord is it?",
   "options": [
    {
     "t": "Minor",
     "why": "Minor is the other way around: three, then four."
    },
    {
     "t": "Neither major nor minor",
     "why": "This is exactly the major pattern."
    },
    {
     "t": "A seventh chord",
     "why": "That has a fourth note."
    },
    {
     "t": "Major",
     "ok": true,
     "why": "Four, then three: major."
    }
   ]
  },
  {
   "id": "m1u5-cp03",
   "lesson": "m1u5-l2",
   "level": 1,
   "q": "What do many listeners feel when music stops on chord **V**?",
   "options": [
    {
     "t": "It has come home",
     "why": "That’s the feeling of I, the tonic."
    },
    {
     "t": "It has changed its speed",
     "why": "Chords don’t set the speed."
    },
    {
     "t": "It isn’t finished yet",
     "ok": true,
     "why": "V leans toward I, and leaves you waiting."
    },
    {
     "t": "It has become a new song",
     "why": "One chord can’t tell you that."
    }
   ]
  },
  {
   "id": "m1u5-cp04",
   "lesson": "m1u5-l2",
   "level": 2,
   "q": "Which chord is **vi** in **G major**?",
   "options": [
    {
     "t": "Am",
     "why": "That’s vi in C major."
    },
    {
     "t": "Em",
     "ok": true,
     "why": "G, A, B, C, D, E: note 6 is E, and its chord is minor."
    },
    {
     "t": "D",
     "why": "That’s V in G major."
    },
    {
     "t": "E",
     "why": "The root is right, but E major needs a G♯, which isn’t in the key."
    }
   ]
  },
  {
   "id": "m1u5-cp05",
   "lesson": "m1u5-l3",
   "level": 2,
   "q": "What’s **I – IV – V – I** in **F major**?",
   "options": [
    {
     "t": "F – B♭ – C – F",
     "ok": true,
     "why": "Notes 1, 4 and 5 of F major are F, B♭ and C."
    },
    {
     "t": "F – C – B♭ – F",
     "why": "That’s I – V – IV – I."
    },
    {
     "t": "F – B♭ – Dm – F",
     "why": "The third chord should be V, which is C."
    },
    {
     "t": "C – F – G – C",
     "why": "That’s the pattern in C major."
    }
   ]
  },
  {
   "id": "m1u5-cp06",
   "lesson": "m1u5-l3",
   "level": 3,
   "q": "The wheel C – G – Am – F goes around. A song starts it on **F**. What are its first four chords?",
   "options": [
    {
     "t": "F – Am – G – C",
     "why": "That goes around backward."
    },
    {
     "t": "F – G – Am – C",
     "why": "G doesn’t come after F in this wheel. C does."
    },
    {
     "t": "F – C – Am – G",
     "why": "After C comes G, and then Am."
    },
    {
     "t": "F – C – G – Am",
     "ok": true,
     "why": "After F, the wheel starts again: C, G, Am."
    }
   ]
  },
  {
   "id": "m1u5-cp07",
   "lesson": "m1u5-l4",
   "level": 1,
   "q": "A chart shows a slanted line with one dot on each side, alone in a bar. What do you do?",
   "options": [
    {
     "t": "Stop until the next bar",
     "why": "“N.C.” or a rest would tell you to stop."
    },
    {
     "t": "Go back to the very beginning",
     "why": "Repeat signs with two dots at a double line do that."
    },
    {
     "t": "Play the bar before once more",
     "ok": true,
     "why": "It means “same again”."
    },
    {
     "t": "Play the next bar twice",
     "why": "The sign looks back, not forward."
    }
   ]
  },
  {
   "id": "m1u5-cp08",
   "lesson": "m1u5-l4",
   "level": 3,
   "q": "How do you play **||: Am | F :|| G | C ||**?",
   "options": [
    {
     "t": "Am, F, G, C, Am, F, G, C",
     "why": "The dots are only around the first two bars."
    },
    {
     "t": "Am, F, Am, F, G, C",
     "ok": true,
     "why": "The two bars between the dots are played twice, as a group."
    },
    {
     "t": "Am, Am, F, F, G, C",
     "why": "You repeat the group, not each single bar."
    },
    {
     "t": "Am, F, G, C",
     "why": "That leaves out the repeat."
    }
   ]
  },
  {
   "id": "m1u5-cp09",
   "lesson": "m1u5-l5",
   "level": 1,
   "q": "What’s the usual job of a **bridge**?",
   "options": [
    {
     "t": "To bring a change before a part you know returns",
     "ok": true,
     "why": "New chords or a new tune make the return feel fresh."
    },
    {
     "t": "To say the main message every time",
     "why": "That’s the chorus."
    },
    {
     "t": "To tell the next part of the story with the same tune as before",
     "why": "That’s a verse."
    },
    {
     "t": "To count the band in before the first note",
     "why": "That’s a count-in."
    }
   ]
  },
  {
   "id": "m1u5-cp10",
   "lesson": "m1u5-l5",
   "level": 2,
   "q": "In a basic 12-bar blues in C, which chord starts **bar 5**, the beginning of the second row?",
   "options": [
    {
     "t": "C",
     "why": "C fills the first row, and comes back in bar 7."
    },
    {
     "t": "G",
     "why": "G starts the third row, in bar 9."
    },
    {
     "t": "Am",
     "why": "The basic pattern uses only I, IV and V."
    },
    {
     "t": "F",
     "ok": true,
     "why": "Row 2 is F, F, C, C."
    }
   ]
  },
  {
   "id": "m1u5-cp11",
   "lesson": "m1u5-l6",
   "level": 2,
   "q": "The melody has a long **E**. Which of these chords does **not** contain it?",
   "options": [
    {
     "t": "C",
     "why": "C major is C–E–G. It has an E."
    },
    {
     "t": "Am",
     "why": "A minor is A–C–E. It has an E."
    },
    {
     "t": "F",
     "ok": true,
     "why": "F major is F–A–C."
    },
    {
     "t": "Em",
     "why": "E minor is E–G–B. It has an E."
    }
   ]
  },
  {
   "id": "m1u5-cp12",
   "lesson": "m1u5-l6",
   "level": 3,
   "q": "You swap a C chord for **Am** under the melody note C, and it still fits. Why?",
   "options": [
    {
     "t": "Any chord fits any note if you play softly",
     "why": "Playing softly hides a clash, but it doesn’t change the notes."
    },
    {
     "t": "Both chords contain the note C",
     "ok": true,
     "why": "C is C–E–G, and Am is A–C–E."
    },
    {
     "t": "Am and C are two names for one chord",
     "why": "They share two notes, but the third is different."
    },
    {
     "t": "Minor chords fit under every melody note",
     "why": "Am doesn’t contain a D, for example."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "music-chord-basics", "related": ["music-intervals","music-building-blocks","music-chords-in-keys"],
   "title": "Chords: three notes together",
   "aka": [
    "triad",
    "major chord",
    "minor chord",
    "Am",
    "root"
   ],
   "tags": [
    "music",
    "piano",
    "chords"
   ],
   "checked": "2026-12-23",
   "summary": "How to build a major or minor chord on any key, and how to read its name.",
   "levels": {
    "starter": [
     "Press one white key, skip one, press one, skip one, press one. You have a chord.",
     {
      "fig": "<svg viewBox=\"0 0 340 108\"><rect class=\"kw on\" x=\"2.0\" y=\"4\" width=\"48.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"50.0\" y=\"4\" width=\"48.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"98.0\" y=\"4\" width=\"48.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"146.0\" y=\"4\" width=\"48.0\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"194.0\" y=\"4\" width=\"48.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"242.0\" y=\"4\" width=\"48.0\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"290.0\" y=\"4\" width=\"48.0\" height=\"100\" rx=\"3\"/><rect class=\"kb\" x=\"31.8\" y=\"4\" width=\"27.8\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"88.4\" y=\"4\" width=\"27.8\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"174.3\" y=\"4\" width=\"27.8\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"228.1\" y=\"4\" width=\"27.8\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"281.8\" y=\"4\" width=\"27.8\" height=\"60.0\" rx=\"2\"/><text class=\"kt\" x=\"26.0\" y=\"95\" text-anchor=\"middle\">C</text><text class=\"kt\" x=\"122.0\" y=\"95\" text-anchor=\"middle\">E</text><text class=\"kt\" x=\"218.0\" y=\"95\" text-anchor=\"middle\">G</text></svg>",
      "alt": "Seven white keys. C, E and G are marked.",
      "cap": "C major: C–E–G."
     },
     "A letter alone means major. A small **m** means minor: **C**, **Cm**."
    ],
    "builder": [
     "The notes of a **[[music-triad|triad]]** are the root, the middle note and the top note.",
     {
      "table": [
       [
        "Kind",
        "Root to middle",
        "Middle to top"
       ],
       [
        "Major",
        "4 half steps",
        "3 half steps"
       ],
       [
        "Minor",
        "3 half steps",
        "4 half steps"
       ]
      ]
     },
     "From major to minor: lower the middle note by a half step."
    ],
    "pro": [
     "The middle note is called the **third**, and the top note the **fifth**. When another note than the root is lowest, the chord is **inverted**. It keeps its name: E–G–C is still C, written C/E.",
     "Two more triads exist. **Diminished:** 3 + 3 half steps, such as B–D–F. **Augmented:** 4 + 4, such as C–E–G♯."
    ]
   }
  },
  {
   "id": "music-chords-in-keys", "related": ["music-scales-steps","music-chord-basics"],
   "title": "I, IV, V and vi: chords in a key",
   "aka": [
    "roman numerals",
    "tonic",
    "dominant",
    "chord numbers",
    "chord progression"
   ],
   "tags": [
    "music",
    "chords",
    "keys"
   ],
   "checked": "2026-12-23",
   "summary": "The four most used chords of a major key, by number and by name.",
   "levels": {
    "starter": [
     "Number the notes of the key. Build chords on 1, 4, 5 and 6.",
     {
      "key": "**I** is home. **V** wants to go home. **IV** goes for a walk. **vi** is the softer, minor neighbor."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "Key",
        "I · IV · V",
        "vi"
       ],
       [
        "C major",
        "C · F · G",
        "Am"
       ],
       [
        "G major",
        "G · C · D",
        "Em"
       ],
       [
        "D major",
        "D · G · A",
        "Bm"
       ],
       [
        "A major",
        "A · D · E",
        "F♯m"
       ],
       [
        "F major",
        "F · B♭ · C",
        "Dm"
       ],
       [
        "B♭ major",
        "B♭ · E♭ · F",
        "Gm"
       ],
       [
        "E♭ major",
        "E♭ · A♭ · B♭",
        "Cm"
       ]
      ]
     },
     "Common patterns: I – IV – V – I · I – vi – IV – V · I – V – vi – IV."
    ],
    "pro": [
     "The chords on notes 2 and 3 (**ii** and **iii**) are minor, too. The one on note 7 is diminished.",
     "V pulls toward I partly because it contains note 7 of the scale, a half step below home. Adding a seventh (V7) makes the pull stronger.",
     "These numbers describe music that is built on chords and keys. Many traditions organize music in other ways."
    ]
   }
  },
  {
   "id": "music-reading-charts", "related": ["music-chord-basics","music-song-forms"],
   "title": "Chord charts and chord symbols",
   "aka": [
    "chord chart",
    "lead sheet",
    "slash chord",
    "repeat sign",
    "guitar chord diagram",
    "G7"
   ],
   "tags": [
    "music",
    "chords",
    "guitar"
   ],
   "checked": "2026-12-23",
   "summary": "What the letters, slashes, dots and small guitar pictures mean.",
   "levels": {
    "starter": [
     {
      "fig": "<svg viewBox=\"0 0 340 52\"><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M6 8v34\"/><text class=\"d-inkf\" x=\"22.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M37.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M55.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M73.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M88 8v34\"/><text class=\"d-inkf\" x=\"104.1\" y=\"30\" text-anchor=\"middle\">Am</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M119.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M137.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M155.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M170 8v34\"/><text class=\"d-inkf\" x=\"186.1\" y=\"30\" text-anchor=\"middle\">F</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M201.4 31l7 -13\"/><text class=\"d-inkf\" x=\"222.6\" y=\"30\" text-anchor=\"middle\">G</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M237.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M252 8v34\"/><text class=\"d-inkf\" x=\"268.1\" y=\"30\" text-anchor=\"middle\">C</text><path class=\"d-soft\" stroke-width=\"2\" d=\"M283.4 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M301.6 31l7 -13\"/><path class=\"d-soft\" stroke-width=\"2\" d=\"M319.9 31l7 -13\"/><path class=\"d-ink\" stroke-width=\"1.5\" d=\"M334 8v34\"/></svg>",
      "alt": "Four bars. C and three slashes. Am and three slashes. F, slash, G, slash. C and three slashes.",
      "cap": "Each name and each slash is one beat."
     },
     "Play a chord until you see the next name."
    ],
    "builder": [
     {
      "table": [
       [
        "Sign",
        "Meaning"
       ],
       [
        "Am",
        "A minor"
       ],
       [
        "G7",
        "G major plus one more note, F"
       ],
       [
        "C/E",
        "C chord, E is the lowest note"
       ],
       [
        "N.C.",
        "No chord"
       ],
       [
        "Two dots at a double line",
        "Play the part between the dots twice"
       ],
       [
        "Slanted line with two dots",
        "Same bar again"
       ]
      ]
     }
    ],
    "pro": [
     "A **lead sheet** has the melody on a staff with chord names above it. A **chord chart** has only the chords and the bars.",
     "A plain **7** adds the note ten half steps above the root: C7 is C–E–G–B♭. **maj7** adds the note eleven half steps above: Cmaj7 is C–E–G–B.",
     "In guitar pictures, dots are fingers, a circle is an open string, and a cross is a string that you don’t play."
    ]
   }
  },
  {
   "id": "music-song-forms", "related": ["music-phrases-motifs","music-chords-in-keys"],
   "title": "Forms: how songs and pieces are built",
   "aka": [
    "verse",
    "chorus",
    "bridge",
    "AABA",
    "rondo",
    "12-bar blues",
    "call and response"
   ],
   "tags": [
    "music",
    "form"
   ],
   "checked": "2026-12-23",
   "summary": "Common plans for a song or a piece, and how to hear them.",
   "levels": {
    "starter": [
     "Listen for what comes back. Give each part a letter. Same letter means: that one again.",
     "**Verse:** same tune, new words. **Chorus:** same tune, same words. **Bridge:** new, and usually once."
    ],
    "builder": [
     {
      "table": [
       [
        "Form",
        "Plan"
       ],
       [
        "Verse–chorus",
        "V C V C B C, and many others"
       ],
       [
        "AABA",
        "A part twice, a new one, the first again"
       ],
       [
        "12-bar blues",
        "I I I I · IV IV I I · V IV I I"
       ],
       [
        "Rondo",
        "A B A C A"
       ],
       [
        "Theme and variations",
        "One tune, changed each time"
       ],
       [
        "Call and response",
        "A line, and its answer"
       ]
      ]
     }
    ],
    "pro": [
     "A song that has only verses is called **strophic**. Many hymns and ballads work this way.",
     "Forms can nest: a blues can also be call and response, with a guitar answering each sung line.",
     "The 12-bar blues comes from African American musicians in the southern US. Its chords are often played as seventh chords, and the last bar often goes to V to lead back to the top."
    ]
   }
  }
 ],
 "terms": [
  {
   "id": "music-chord",
   "term": "Chord",
   "def": "Several notes, usually three or more, that sound together.",
   "codex": "music-chord-basics"
  },
  {
   "id": "music-triad",
   "term": "Triad",
   "def": "A chord of three notes, stacked so that you skip one note of the scale each time, such as C–E–G.",
   "codex": "music-chord-basics"
  },
  {
   "id": "music-root",
   "term": "Root",
   "def": "The note that a chord is built on. It gives the chord its name.",
   "codex": "music-chord-basics"
  },
  {
   "id": "music-major-chord",
   "term": "Major chord",
   "def": "A three-note chord with four half steps from the root to the middle note, such as C–E–G.",
   "codex": "music-chord-basics"
  },
  {
   "id": "music-minor-chord",
   "term": "Minor chord",
   "def": "A three-note chord with three half steps from the root to the middle note, such as C–E♭–G.",
   "codex": "music-chord-basics"
  },
  {
   "id": "music-tonic",
   "term": "Tonic",
   "def": "The home note or home chord of a key. In numbers, the chord is I.",
   "codex": "music-chords-in-keys"
  },
  {
   "id": "music-dominant",
   "term": "Dominant",
   "def": "The chord on the fifth note of a key, written V. It often leads back home to I.",
   "codex": "music-chords-in-keys"
  },
  {
   "id": "music-roman-numerals",
   "term": "Roman numerals (for chords)",
   "def": "Numbers such as I, IV, V and vi that show which note of the key a chord is built on. Small letters mean minor.",
   "codex": "music-chords-in-keys"
  },
  {
   "id": "music-chord-progression",
   "term": "Chord progression",
   "def": "A row of chords, one after another, such as C – F – G – C.",
   "codex": "music-chords-in-keys"
  },
  {
   "id": "music-broken-chord",
   "term": "Broken chord",
   "def": "A chord whose notes are played one after another.",
   "codex": "music-chord-basics"
  },
  {
   "id": "music-chord-chart",
   "term": "Chord chart",
   "def": "A page that shows the chords of a song, bar by bar, without the melody.",
   "codex": "music-reading-charts"
  },
  {
   "id": "music-repeat-sign",
   "term": "Repeat sign",
   "def": "A double line with two dots. It tells you to play a part again.",
   "codex": "music-reading-charts"
  },
  {
   "id": "music-seventh-chord",
   "term": "Seventh chord",
   "def": "A triad with a fourth note on top, such as G7: G–B–D–F.",
   "codex": "music-reading-charts"
  },
  {
   "id": "music-form",
   "term": "Form",
   "def": "The plan of a piece of music: which parts come back, and which are new.",
   "codex": "music-song-forms"
  },
  {
   "id": "music-verse",
   "term": "Verse",
   "def": "A part of a song that comes back with the same tune and, usually, new words.",
   "codex": "music-song-forms"
  },
  {
   "id": "music-chorus",
   "term": "Chorus",
   "def": "A part of a song that comes back with the same tune and the same words.",
   "codex": "music-song-forms"
  },
  {
   "id": "music-bridge",
   "term": "Bridge",
   "def": "A different part of a song that usually comes once, before a part you know returns.",
   "codex": "music-song-forms"
  },
  {
   "id": "music-twelve-bar-blues",
   "term": "12-bar blues",
   "def": "A twelve-bar chord pattern from African American blues, in its basic form built on I, IV and V.",
   "codex": "music-song-forms"
  },
  {
   "id": "music-call-and-response",
   "term": "Call and response",
   "def": "A way of making music where one voice or group calls, and another answers.",
   "codex": "music-song-forms"
  },
  {
   "id": "music-harmonize",
   "term": "Harmonize",
   "def": "To add chords, or other notes, to a melody.",
   "codex": "music-chords-in-keys"
  }
 ]
});
