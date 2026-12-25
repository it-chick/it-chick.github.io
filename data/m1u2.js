/* Music Foundations, Unit 2. Made by dev/music-track/build_m1u2.js: change that, not this file. */
ICA.addUnit({
 "id": "m1u2",
 "track": "m1",
 "n": 2,
 "title": "Reading Rhythm",
 "icon": "🥁",
 "blurb": "Learn the signs for long, short and silent, count them aloud, and tap a full rhythm from the page.",
 "goals": [
  "Recognize the most common notes and rests, and say how long each one lasts",
  "Count and tap rhythms in 2/4, 3/4 and 4/4",
  "Read an eight-bar rhythm from start to finish"
 ],
 "lessons": [
  {
   "id": "m1u2-l1",
   "title": "Steady beat and tempo",
   "minutes": 35,
   "goals": [
    "Tell a steady beat from an uneven one",
    "Tap along with a beat, and keep it going in silence",
    "Explain what a tempo such as 90 beats per minute means",
    "Read a few common tempo words"
   ],
   "hook": {
    "q": "A drummer plays at 60 beats per minute, and then at 120. What happens to each beat?",
    "options": [
     "It gets louder",
     "It gets half as long",
     "It gets twice as long"
    ],
    "answer": 1,
    "reveal": "**It gets half as long.** At 60 beats per minute, each beat lasts one second. At 120, twice as many beats have to fit into the same minute, so each one lasts only half a second. A bigger number means shorter beats and faster music."
   },
   "learn": [
    {
     "h": "Which one could you walk to?",
     "body": [
      {
       "lead": "Here are two drums. Play both, and imagine walking along. One of them would make you trip."
      },
      {
       "hear": [
        {
         "t": "Drum A",
         "voice": "drum",
         "bpm": 96,
         "seq": [
          [
           "low",
           1
          ],
          [
           "low",
           1
          ],
          [
           "low",
           1
          ],
          [
           "low",
           1
          ],
          [
           "low",
           1
          ],
          [
           "low",
           1
          ],
          [
           "low",
           1
          ],
          [
           "low",
           1
          ]
         ],
         "say": "Eight low drum sounds. The time between them is always the same."
        },
        {
         "t": "Drum B",
         "voice": "drum",
         "bpm": 96,
         "seq": [
          [
           "low",
           1
          ],
          [
           "low",
           0.6
          ],
          [
           "low",
           1.4
          ],
          [
           "low",
           1
          ],
          [
           "low",
           0.7
          ],
          [
           "low",
           1.3
          ],
          [
           "low",
           0.8
          ],
          [
           "low",
           1.2
          ]
         ],
         "say": "Eight low drum sounds. The gaps keep changing: long, short, very long, and so on."
        }
       ]
      },
      "You can walk to Drum A because it’s **steady**: the time from one sound to the next never changes. In Drum B, it changes all the time, so your foot can’t guess where to go.",
      "That steady pulse is the **beat**. You’ve felt it already, in your hands and feet. In this unit you’ll learn to read what happens on top of it.",
      {
       "tip": "Quiet place, or no sound? In every tapping box, small lights show the beat, and every listening button has a description “In words”."
      }
     ]
    },
    {
     "h": "Tap a steady beat",
     "body": [
      "Your turn. Press **Start**. You’ll hear four clicks to count you in: 1, 2, 3, 4. Then tap the big button once for each click.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B|B B B B|]",
       "alt": "Eight identical marks in two groups of four. Each mark is one tap.",
       "bpm": 80,
       "cap": "Each mark is one beat. The upright lines only keep them in groups of four. You’ll learn the name of these marks in the next lesson."
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "**“A little early” again and again?** Many people rush at first. Wait for the click, and let your hand fall onto it.",
        "**“A little late”?** Don’t wait until you hear the click. Expect it, as you expect the next step on a staircase.",
        "**Lost?** Tap your foot first, for a few seconds. Then let your hand join it."
       ]
      },
      "You can also tap on the table, or just count along with the lights. Nothing in this unit needs a perfect score."
     ]
    },
    {
     "h": "Same tune, different speed",
     "body": [
      "Here’s a small tune written for this lesson. Listen to it twice.",
      {
       "hear": [
        {
         "t": "First time",
         "bpm": 60,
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
           "F4",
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
         "say": "Seven notes on the piano, played slowly."
        },
        {
         "t": "Second time",
         "bpm": 132,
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
           "F4",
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
         "say": "The same seven notes in the same order, more than twice as fast."
        }
       ]
      },
      "The notes are the same, and so is their order. Only the speed of the beat has changed. That speed is called the **[[music-tempo|tempo]]**. It’s an Italian word that means “time”.",
      {
       "key": "The **beat** is the steady pulse. The **tempo** is how fast that pulse goes."
      },
      "Which one did you like better? Many people hear the slow one as calm and the quick one as playful. You may hear something else, and that’s fine."
     ]
    },
    {
     "h": "Tempo has a number",
     "body": [
      "Musicians measure tempo in **beats per minute**, or **bpm**. It works like a pulse at the doctor’s: count the beats in one minute.",
      {
       "hear": [
        {
         "t": "60 bpm",
         "voice": "click",
         "bpm": 60,
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ]
         ],
         "say": "Eight clicks, one each second."
        },
        {
         "t": "90 bpm",
         "voice": "click",
         "bpm": 90,
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ]
         ],
         "say": "Eight clicks, three in every two seconds."
        },
        {
         "t": "120 bpm",
         "voice": "click",
         "bpm": 120,
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ]
         ],
         "say": "Eight clicks, two each second."
        }
       ]
      },
      {
       "table": [
        [
         "Tempo",
         "One beat lasts",
         "Something to compare it with"
        ],
        [
         "60 bpm",
         "1 second",
         "The seconds on a clock"
        ],
        [
         "90 bpm",
         "About 0.67 seconds",
         "Between the other two"
        ],
        [
         "120 bpm",
         "0.5 seconds",
         "Two taps every second"
        ]
       ]
      },
      "To find the length of a beat, divide 60 seconds by the tempo. For 120 bpm, that’s 60 ÷ 120 = 0.5.",
      "You don’t need to do this while you play. A **metronome** does it for you: it’s a device or an app that clicks at the tempo you choose. In printed music you may see a little note and a number, such as **♩ = 80**. That means 80 beats per minute."
     ]
    },
    {
     "h": "Keep it when the click goes away",
     "body": [
      "Now a game that many musicians use to practice. You’ll hear four clicks, then **silence** for four beats, then four clicks again. Keep counting in the silence. Can you meet the first click when it comes back?",
      {
       "hear": [
        {
         "t": "The silent game",
         "voice": "click",
         "bpm": 80,
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           null,
           4
          ],
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           null,
           4
          ],
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ]
         ],
         "say": "Four clicks, four silent beats, four clicks, four silent beats, four clicks."
        }
       ],
       "cap": "Tap the table quietly through the whole thing. Did your tap and the click arrive together?"
      },
      "Were you too early? That’s common: silence often feels longer than it is, so people hurry through it. Try saying the numbers aloud: “1, 2, 3, 4”.",
      "This is one of the most useful skills in music. The click only helps you to build a beat of your own. Come back to this game now and then, on a train or in a waiting room. It needs no instrument, and nobody will notice."
     ]
    },
    {
     "h": "Tempo in words",
     "body": [
      "You may not want to think in numbers. Musicians didn’t either, for a very long time.",
      "Long before apps, composers wrote a word at the top of the page. In Western classical music, many of these words are Italian, and you’ll still see them today.",
      {
       "table": [
        [
         "Word",
         "Roughly",
         "Say it like"
        ],
        [
         "Largo",
         "Very slow and broad",
         "LAR-go"
        ],
        [
         "Adagio",
         "Slow",
         "a-DAH-jo"
        ],
        [
         "Andante",
         "At a walking pace",
         "an-DAN-tay"
        ],
        [
         "Allegro",
         "Fast and lively",
         "a-LEG-ro"
        ],
        [
         "Presto",
         "Very fast",
         "PRESS-to"
        ]
       ]
      },
      "No word has one exact number. Two books can give two different ranges, and two musicians can play the same Allegro at two different speeds. The word tells you the kind of movement, and you choose the number.",
      {
       "h": "Your turn"
      },
      {
       "hear": [
        {
         "t": "Mystery clicks",
         "voice": "click",
         "bpm": 176,
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ]
         ],
         "say": "Sixteen very quick clicks, almost three each second."
        }
       ],
       "cap": "Which word from the table would you write above this?"
      },
      {
       "h": "Check your turn"
      },
      "These clicks go at 176 bpm. **Presto** fits well. If you said Allegro, you’re close, because the two words are neighbors."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Tempo is everywhere once you listen for it. Dance teachers count it, and running apps match songs to steps. First-aid courses use it too: they teach people to press on an adult’s chest 100 to 120 times a minute, and often suggest a familiar song with that tempo.",
      {
       "table": [
        [
         "Mix-up",
         "What to remember"
        ],
        [
         "Thinking that faster means louder",
         "Speed and loudness are separate. Quick music can whisper"
        ],
        [
         "Thinking that a bigger number means a longer beat",
         "More beats in a minute means that each one is shorter"
        ],
        [
         "Speeding up in the parts you know well",
         "Very common. Count aloud, or use a metronome"
        ],
        [
         "Starting at full speed",
         "Choose a tempo where you make no mistakes. Then go up a little at a time"
        ]
       ]
      },
      {
       "terms": [
        "music-tempo"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u2-l1-x1",
     "after": 0,
     "type": "mcq",
     "q": "Three drums. Which one has a **steady** beat?",
     "hear": [
      {
       "t": "Sound A",
       "voice": "drum",
       "bpm": 96,
       "seq": [
        [
         "low",
         1.3
        ],
        [
         "low",
         1.2
        ],
        [
         "low",
         1.1
        ],
        [
         "low",
         1
        ],
        [
         "low",
         0.9
        ],
        [
         "low",
         0.8
        ],
        [
         "low",
         0.7
        ],
        [
         "low",
         0.6
        ]
       ]
      },
      {
       "t": "Sound B",
       "voice": "drum",
       "bpm": 96,
       "seq": [
        [
         "low",
         1
        ],
        [
         "low",
         0.6
        ],
        [
         "low",
         1.4
        ],
        [
         "low",
         1
        ],
        [
         "low",
         0.7
        ],
        [
         "low",
         1.3
        ],
        [
         "low",
         0.8
        ],
        [
         "low",
         1.2
        ]
       ]
      },
      {
       "t": "Sound C",
       "voice": "drum",
       "bpm": 96,
       "seq": [
        [
         "low",
         1
        ],
        [
         "low",
         1
        ],
        [
         "low",
         1
        ],
        [
         "low",
         1
        ],
        [
         "low",
         1
        ],
        [
         "low",
         1
        ],
        [
         "low",
         1
        ],
        [
         "low",
         1
        ]
       ]
      }
     ],
     "fixed": true,
     "options": [
      {
       "t": "Sound A",
       "why": "The gaps between the sounds get shorter and shorter, so this drum speeds up."
      },
      {
       "t": "Sound B",
       "why": "The gaps change all the time here. Some are long, and some are short."
      },
      {
       "t": "Sound C",
       "ok": true,
       "why": "You wait the same time between all the sounds, and that makes the beat steady."
      }
     ]
    },
    {
     "id": "m1u2-l1-x2",
     "after": 1,
     "type": "tap",
     "q": "Tap four groups of four steady beats. Listen to the clicks, and stay with them.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B|B B B B|B B B B|B B B B|]",
     "scoreAlt": "Sixteen identical marks in four groups of four. Each one is one tap.",
     "bpm": 72,
     "why": "You tapped sixteen even beats at 72 beats per minute. Every rhythm needs a steady beat like this one."
    },
    {
     "id": "m1u2-l1-x3",
     "after": 2,
     "type": "mcq",
     "q": "Play both. What changed from the first to the second?",
     "hear": [
      {
       "t": "First",
       "bpm": 120,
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
         "F4",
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
      },
      {
       "t": "Second",
       "bpm": 66,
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
         "F4",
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
     "options": [
      {
       "t": "The tempo: the second one is slower",
       "ok": true,
       "why": "The notes and their order are the same, but the second time the beat is slower."
      },
      {
       "t": "The notes: the second one has other notes",
       "why": "Hum along with both. The tune goes up and down in the same way, so the notes haven’t changed."
      },
      {
       "t": "The number of notes: the second one has fewer",
       "why": "If you count the notes, you’ll find seven both times."
      }
     ]
    },
    {
     "id": "m1u2-l1-x4",
     "after": 3,
     "type": "number",
     "q": "A song has a tempo of **120 bpm**. How many beats do you hear in **10 seconds**?",
     "answer": 20,
     "tol": 0,
     "unit": "beats",
     "why": "120 beats in 60 seconds is 2 beats each second. In 10 seconds, you hear 2 × 10 = 20.",
     "wrongs": [
      {
       "v": 120,
       "why": "You’d hear 120 beats in a whole minute. Ten seconds is only a part of it."
      },
      {
       "v": 12,
       "why": "You divided by 10, but 10 seconds is one sixth of a minute. Divide by 6."
      },
      {
       "v": 5,
       "why": "At 120 bpm, you hear two beats every second, so there must be more than 10 in ten seconds."
      }
     ],
     "hint2": "How many beats are there in one second?"
    },
    {
     "id": "m1u2-l1-x5",
     "after": 5,
     "type": "order",
     "q": "Put these tempo words in order, from the **slowest** to the **fastest**.",
     "items": [
      {
       "t": "Largo",
       "why": "Largo means very slow and broad."
      },
      {
       "t": "Andante",
       "why": "Andante is about as fast as you walk."
      },
      {
       "t": "Allegro",
       "why": "Allegro is fast and lively."
      },
      {
       "t": "Presto",
       "why": "Presto is very fast."
      }
     ]
    },
    {
     "id": "m1u2-l1-x6",
     "after": 6,
     "type": "spot",
     "q": "Imagine that a friend writes these notes about tempo. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "Tempo is the speed of the beat.",
       "flag": false,
       "why": "The word “tempo” does mean the speed of the beat, so this part is fine."
      },
      " ",
      {
       "t": "At 60 bpm, each beat lasts one second.",
       "flag": false,
       "why": "60 seconds divided by 60 beats is 1 second for each beat."
      },
      " ",
      {
       "t": "A faster tempo makes the music louder.",
       "flag": true,
       "why": "A fast piece can be soft, and a slow one can be loud. Tempo is only about the speed."
      },
      " ",
      {
       "t": "At 100 bpm, each beat is longer than at 50 bpm.",
       "flag": true,
       "why": "At 100 bpm, each beat is shorter, because twice as many beats have to fit into a minute."
      },
      " ",
      {
       "t": "“Allegro” doesn’t have one exact number.",
       "flag": false,
       "why": "“Allegro” describes a kind of movement, and the musicians choose the speed."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Your own day is full of tempos. Find two of them.",
    "tasks": [
     {
      "t": "Find your walking tempo",
      "how": [
       "Walk at your normal speed for 30 seconds, and count your steps. If you don’t walk, choose something else that repeats, such as stirring a pot or rocking in a chair.",
       "Multiply by 2. That’s your number of beats per minute.",
       "If you like, set a free metronome app to that number, and move with it."
      ],
      "write": "I counted … in 30 seconds, so my tempo is … bpm. It feels…"
     },
     {
      "t": "Find the beat of a song you love",
      "how": [
       "Play a song, and tap along until your hand feels sure.",
       "Count your taps for 15 seconds, and multiply by 4.",
       "Choose the tempo word that fits best."
      ],
      "write": "The song is…, and its tempo is about … bpm. I’d call it…"
     }
    ],
    "proof": "One tempo in bpm, and how you found it."
   },
   "sources": [
    {
     "t": "Lumen Learning, Music Appreciation: Tempo Markings and Changes",
     "url": "https://courses.lumenlearning.com/suny-musicappreciationtheory/chapter/tempo-markings-and-changes/"
    },
    {
     "t": "Understanding Basic Music Theory: Tempo",
     "url": "https://human.libretexts.org/Bookshelves/Music/Music_Theory/Understanding_Basic_Music_Theory_(Schmidt-Jones)/02%3A_Notation_-_Time/2.08%3A_Tempo"
    },
    {
     "t": "Science Museum Group Collection: Metronome",
     "url": "https://collection.sciencemuseumgroup.org.uk/objects/co114787/metronome"
    },
    {
     "t": "American Heart Association: Hands-Only CPR fact sheet (100 to 120 a minute)",
     "url": "https://cpr.heart.org/-/media/CPR-Files/Courses-and-Kits/Hands-Only-CPR/HandsOnly-CPR-Fact--ucm_493890.pdf?sc_lang=en"
    }
   ]
  },
  {
   "id": "m1u2-l2",
   "title": "Whole, half and quarter notes",
   "minutes": 45,
   "goals": [
    "Hear the difference between long and short notes on a steady beat",
    "Recognize whole, half and quarter notes by their shape",
    "Say how many beats each one lasts",
    "Tap a short rhythm from the page"
   ],
   "hook": {
    "q": "British musicians call a half note a **minim**, from a Latin word for “smallest”. But it’s one of the longer notes today! What happened?",
    "options": [
     "It was a joke",
     "It was once the shortest note in use",
     "It takes the least ink to draw"
    ],
    "answer": 1,
    "reveal": "**It was once the shortest note in use.** In the Middle Ages, for a time, no written note was quicker than a minim. Later, musicians wanted quicker and quicker notes, and added new shapes below it. The old name stayed."
   },
   "learn": [
    {
     "h": "Long and short on the same beat",
     "body": [
      {
       "lead": "Listen to three sounds. The clicks never change. How many clicks does each note last?"
      },
      {
       "hear": [
        {
         "t": "Sound 1",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
            ],
            [
             "G4",
             4
            ]
           ]
          }
         ],
         "say": "Four clicks to count in. Then one long note that lasts for four clicks."
        },
        {
         "t": "Sound 2",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
            ],
            [
             "G4",
             2
            ],
            [
             "G4",
             2
            ]
           ]
          }
         ],
         "say": "Four clicks to count in. Then two notes. Each lasts for two clicks."
        },
        {
         "t": "Sound 3",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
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
             "G4",
             1
            ]
           ]
          }
         ],
         "say": "Four clicks to count in. Then four notes, one for each click."
        }
       ],
       "cap": "Each button starts with four clicks to count you in."
      },
      "One note for four clicks. Two notes for two clicks each. Four notes, one on every click. All three fill the same time, but they cut it into different pieces, like a cake.",
      "A pattern of long and short sounds is called a **rhythm**. Written music shows it with the **shape** of each note."
     ]
    },
    {
     "h": "The quarter note: one beat",
     "body": [
      "You’ve already read this one. It’s the mark that you tapped in the last lesson: a filled oval with a line, called a **stem**.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B|]",
       "alt": "Four filled ovals, each with a stem: four quarter notes.",
       "play": false
      },
      "It’s a **[[music-quarter-note|quarter note]]**. In this lesson, it lasts **one beat**. The two thick lines at the front only say “this is rhythm, not a tune”. The two numbers after them have their own lesson later in this unit. For now they mean: four beats, then an upright line.",
      "Every note has a **notehead**, the oval part. Where the notehead is on a staff tells you the pitch, and you’ll meet that in the next unit. Here there’s only one line, so you can give all your attention to time.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B|]",
       "alt": "Four quarter notes.",
       "bpm": 76,
       "cap": "Four quarter notes: 1, 2, 3, 4. Say the numbers as you tap."
      }
     ]
    },
    {
     "h": "The half note: two beats",
     "body": [
      "Now take away the ink from the middle. A hollow oval with a stem is a **[[music-half-note|half note]]**. It lasts **two beats**: you start it on one beat, and hold it through the next. The long line of the music runs right through the hollow part. That’s normal, so look for the white around it.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B2 \"_3\"B2|\"_1\"B \"_2\"B \"_3\"B2|]",
       "alt": "Bar 1: two half notes. Bar 2: two quarter notes, a half note. The number under each note is the beat where it starts.",
       "bpm": 84,
       "cap": "The numbers show the beat where each note starts. In the first bar you start on 1 and 3."
      },
      "Did you press **Hear it**? For this one-line music, the site **claps**, and a clap is over at once. It can’t hold a note. So listen for the *space* until the next clap: a half note has a longer space after it.",
      {
       "hear": [
        {
         "t": "With claps",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             2
            ]
           ]
          }
         ],
         "say": "Claps on beats 1, 2 and 3. After the third clap, nothing new comes on beat 4."
        },
        {
         "t": "With a held sound",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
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
             2
            ]
           ]
          }
         ],
         "say": "Notes on beats 1, 2 and 3. The third note goes on through beat 4."
        }
       ],
       "cap": "The same rhythm twice: quarter, quarter, half."
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB2 B2|B B B2|]",
       "alt": "Bar 1: two half notes. Bar 2: two quarter notes, a half note.",
       "bpm": 76,
       "cap": "Tap once at the start of each note. Keep counting “2” and “4” while you wait."
      }
     ]
    },
    {
     "h": "The whole note: four beats",
     "body": [
      "Take away the stem as well. A hollow oval on its own is a **[[music-whole-note|whole note]]**. It lasts **four beats**.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B4|\"_1\"B \"_2\"B \"_3\"B \"_4\"B|]",
       "alt": "Bar 1: a whole note. Bar 2: four quarter notes. The number under each note is the beat where it starts.",
       "bpm": 92,
       "cap": "One tap on beat 1. Then count 2, 3, 4 in your head."
      },
      "Here’s the same thing as a picture of time. Each column is one beat, and each block is one note.",
      {
       "fig": "<svg viewBox=\"0 0 340 184\"><text class=\"d-inkf\" x=\"12.0\" y=\"15\">1</text><text class=\"d-inkf\" x=\"94.0\" y=\"15\">2</text><text class=\"d-inkf\" x=\"176.0\" y=\"15\">3</text><text class=\"d-inkf\" x=\"258.0\" y=\"15\">4</text><path class=\"d-soft\" d=\"M6.0 5V54\"/><path class=\"d-soft\" d=\"M88.0 5V54\"/><path class=\"d-soft\" d=\"M170.0 5V54\"/><path class=\"d-soft\" d=\"M252.0 5V54\"/><path class=\"d-soft\" d=\"M334.0 5V54\"/><rect class=\"d-rose\" x=\"9.0\" y=\"24\" width=\"322.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"170.0\" y=\"42\" text-anchor=\"middle\">4</text><text class=\"d-inkf\" x=\"12.0\" y=\"77\">1</text><text class=\"d-inkf\" x=\"94.0\" y=\"77\">2</text><text class=\"d-inkf\" x=\"176.0\" y=\"77\">3</text><text class=\"d-inkf\" x=\"258.0\" y=\"77\">4</text><path class=\"d-soft\" d=\"M6.0 67V116\"/><path class=\"d-soft\" d=\"M88.0 67V116\"/><path class=\"d-soft\" d=\"M170.0 67V116\"/><path class=\"d-soft\" d=\"M252.0 67V116\"/><path class=\"d-soft\" d=\"M334.0 67V116\"/><rect class=\"d-rose\" x=\"9.0\" y=\"86\" width=\"158.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"88.0\" y=\"104\" text-anchor=\"middle\">2</text><rect class=\"d-rose\" x=\"173.0\" y=\"86\" width=\"158.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"252.0\" y=\"104\" text-anchor=\"middle\">2</text><text class=\"d-inkf\" x=\"12.0\" y=\"139\">1</text><text class=\"d-inkf\" x=\"94.0\" y=\"139\">2</text><text class=\"d-inkf\" x=\"176.0\" y=\"139\">3</text><text class=\"d-inkf\" x=\"258.0\" y=\"139\">4</text><path class=\"d-soft\" d=\"M6.0 129V178\"/><path class=\"d-soft\" d=\"M88.0 129V178\"/><path class=\"d-soft\" d=\"M170.0 129V178\"/><path class=\"d-soft\" d=\"M252.0 129V178\"/><path class=\"d-soft\" d=\"M334.0 129V178\"/><rect class=\"d-rose\" x=\"9.0\" y=\"148\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"47.0\" y=\"166\" text-anchor=\"middle\">1</text><rect class=\"d-rose\" x=\"91.0\" y=\"148\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"129.0\" y=\"166\" text-anchor=\"middle\">1</text><rect class=\"d-rose\" x=\"173.0\" y=\"148\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"211.0\" y=\"166\" text-anchor=\"middle\">1</text><rect class=\"d-rose\" x=\"255.0\" y=\"148\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"293.0\" y=\"166\" text-anchor=\"middle\">1</text></svg>",
       "alt": "Three rows, each four beats wide. Top row: one block that fills all four beats. Middle row: two blocks of two beats. Bottom row: four blocks of one beat.",
       "cap": "Whole note, half notes, quarter notes. Every row has the same length."
      }
     ]
    },
    {
     "h": "A family of halves",
     "body": [
      "The names tell you the sizes. A half note is half of a whole note. A quarter note is a quarter of it.",
      {
       "table": [
        [
         "Note",
         "What it looks like",
         "Beats here",
         "British name"
        ],
        [
         "Whole note",
         "Hollow, no stem",
         "4",
         "Semibreve"
        ],
        [
         "Half note",
         "Hollow, with a stem",
         "2",
         "Minim"
        ],
        [
         "Quarter note",
         "Filled, with a stem",
         "1",
         "Crotchet"
        ]
       ]
      },
      {
       "key": "The more ink, the shorter the note. Hollow is long, filled is short, and a bare hollow oval is the longest of the three."
      },
      "Two things don’t matter. A stem can point **up or down**: it’s the same note. And a wide space on the page doesn’t make a note longer. Trust the shape, not the space.",
      "A quarter note isn’t always one beat. It’s the most common choice, and we’ll use it in every lesson of this unit. In some music, another note gets the beat, but the family stays the same: a half note always lasts as long as two quarter notes."
     ]
    },
    {
     "h": "Read a line, one bar at a time",
     "body": [
      "Now a line of four groups. The space between two upright lines is a **bar**. Before you tap, touch each note and say how long it is.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B \"_3\"B2|\"_1\"B2 \"_3\"B \"_4\"B|\"_1\"B \"_2\"B \"_3\"B \"_4\"B|\"_1\"B4|]",
       "alt": "Bar 1: two quarter notes, a half note. Bar 2: a half note, two quarter notes. Bar 3: four quarter notes. Bar 4: a whole note. The number under each note is the beat where it starts.",
       "bpm": 80,
       "cap": "Tap a note to hear it. Then press **Hear it**, and follow the light."
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B2|B2 B B|B B B B|B4|]",
       "alt": "Bar 1: two quarter notes, a half note. Bar 2: a half note, two quarter notes. Bar 3: four quarter notes. Bar 4: a whole note.",
       "bpm": 72
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Bar 1: short, short, **long**. Start on 1, 2 and 3.",
        "Bar 2: **long**, short, short. Start on 1, 3 and 4.",
        "Bar 3: four short notes, one on each beat.",
        "Bar 4: one tap, then wait for four beats."
       ]
      },
      "If bar 2 was the hard one, you’re not the only one. After a long note, many people come in too soon. Say “1, 2” before you move on."
     ]
    },
    {
     "h": "Hear it, then find it",
     "body": [
      "Reading goes in two directions: from the page to the sound, and from the sound to the page. Try the second one. Look at three bars first, and imagine each of them.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B2 B2|\"^Bar 2\"B B B2|\"^Bar 3\"B2 B B|]",
       "alt": "Bar 1: two half notes. Bar 2: two quarter notes, a half note. Bar 3: a half note, two quarter notes.",
       "play": false
      },
      {
       "h": "Your turn"
      },
      {
       "hear": [
        {
         "t": "Mystery bar",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             2
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "Four clicks to count in. Then claps on beats 1, 3 and 4."
        }
       ],
       "cap": "Four clicks to count in, and then one bar. Which one is it?"
      },
      {
       "h": "Check your turn"
      },
      "It’s **Bar 3**. The first clap has a space after it, and then two claps follow closely: long, short, short. Bar 2 has the same notes in another order, so its space comes at the end.",
      "If you weren’t sure, tap along with the mystery bar, and ask one question: “On which beats does my hand move?” The answer, 1, 3 and 4, leads you to the right bar."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "These three shapes are in children’s songbooks, choir sheets, film scores and drum parts. Learn them once, and you can read a part of almost any page written in this system.",
      {
       "table": [
        [
         "Mix-up",
         "What to remember"
        ],
        [
         "Tapping twice on a half note",
         "One note, one tap. Then wait"
        ],
        [
         "Mixing up half and whole notes",
         "Look for a stem. No stem means the whole note"
        ],
        [
         "Thinking that a whole note is louder",
         "The shape shows length, not loudness"
        ],
        [
         "Stopping the count in a long note",
         "Keep counting. The beat never stops"
        ]
       ]
      },
      {
       "terms": [
        "music-quarter-note",
        "music-half-note",
        "music-whole-note"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u2-l2-x1",
     "after": 3,
     "type": "match",
     "q": "Match each description with its note.",
     "pairs": [
      [
       "A hollow oval without a stem",
       "Whole note",
       "A whole note lasts four beats here, so it’s the longest of the three."
      ],
      [
       "A hollow oval with a stem",
       "Half note",
       "A half note lasts two beats here."
      ],
      [
       "A filled oval with a stem",
       "Quarter note",
       "A quarter note lasts one beat here."
      ]
     ]
    },
    {
     "id": "m1u2-l2-x2",
     "after": 3,
     "type": "number",
     "q": "How many beats do these notes last **in all**?",
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB2 B B|B4|]",
     "scoreAlt": "A hollow oval with a stem, two filled ovals with stems, an upright line, and a hollow oval without a stem.",
     "answer": 8,
     "tol": 0,
     "unit": "beats",
     "why": "The first bar has 2 + 1 + 1 = 4 beats, and the second has 4 too. 4 + 4 = 8.",
     "wrongs": [
      {
       "v": 4,
       "why": "You counted only one of the two bars. Add both together."
      },
      {
       "v": 6,
       "why": "Look at the last note again. It has no stem, so it’s a whole note with 4 beats, not 2."
      }
     ],
     "hint2": "Say the beats of each note first. Then add them."
    },
    {
     "id": "m1u2-l2-x3",
     "after": 5,
     "type": "mcq",
     "q": "Listen. Which bar do you hear? You’ll get four clicks first.",
     "fixed": true,
     "hear": [
      {
       "t": "Listen",
       "bpm": 84,
       "tracks": [
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           null,
           4
          ],
          [
           "clap",
           2
          ],
          [
           "clap",
           1
          ],
          [
           "clap",
           1
          ]
         ]
        }
       ]
      }
     ],
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B B B B|\"^Bar 2\"B2 B B|\"^Bar 3\"B B B2|\"^Bar 4\"B2 B2|]",
     "scoreAlt": "Bar 1: four quarter notes. Bar 2: a half note, two quarter notes. Bar 3: two quarter notes, a half note. Bar 4: two half notes.",
     "options": [
      {
       "t": "Bar 1",
       "why": "Bar 1 has four even claps, but you hear a longer space at the start."
      },
      {
       "t": "Bar 2",
       "ok": true,
       "why": "You hear a clap, a wait and then two more claps, so the half note comes first."
      },
      {
       "t": "Bar 3",
       "why": "In Bar 3, the long note comes last, but you hear it at the start."
      },
      {
       "t": "Bar 4",
       "why": "Bar 4 has only two claps, but you hear three."
      }
     ]
    },
    {
     "id": "m1u2-l2-x4",
     "after": 5,
     "type": "tap",
     "q": "Tap this rhythm. Say the beats aloud or in your head.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B|B2 B2|B2 B B|B B B2|]",
     "scoreAlt": "Bar 1: four quarter notes. Bar 2: two half notes. Bar 3: a half note, two quarter notes. Bar 4: two quarter notes, a half note.",
     "bpm": 72,
     "why": "In bar 1 you tap on 1 2 3 4, in bar 2 on 1 and 3, in bar 3 on 1, 3 and 4, and in bar 4 on 1, 2 and 3."
    },
    {
     "id": "m1u2-l2-x5",
     "after": 4,
     "type": "mcq",
     "q": "Think of two quarter notes together. Which single note lasts as long as **two quarter notes**?",
     "options": [
      {
       "t": "A half note",
       "ok": true,
       "why": "Two quarter notes last 1 + 1 = 2 beats, and so does a half note."
      },
      {
       "t": "A whole note",
       "why": "A whole note is too long, because it lasts as long as four quarter notes."
      },
      {
       "t": "Another quarter note",
       "why": "One quarter note lasts only one beat, but you need two."
      }
     ]
    },
    {
     "id": "m1u2-l2-x6",
     "after": 5,
     "type": "mcq",
     "q": "Three of these bars are full: they have four beats. Which one is **too short**?",
     "fixed": true,
     "score": "M:none\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B B B2|\"^Bar 2\"B4|\"^Bar 3\"B2 B|\"^Bar 4\"B2 B2|]",
     "scoreAlt": "Bar 1: two quarter notes, a half note. Bar 2: a whole note. Bar 3: a half note, a quarter note. Bar 4: two half notes.",
     "options": [
      {
       "t": "Bar 1",
       "why": "Bar 1 has 1 + 1 + 2 = 4 beats, so it’s full."
      },
      {
       "t": "Bar 2",
       "why": "One whole note lasts 4 beats, so Bar 2 is full."
      },
      {
       "t": "Bar 3",
       "ok": true,
       "why": "Bar 3 has only 2 + 1 = 3 beats, so one beat is missing."
      },
      {
       "t": "Bar 4",
       "why": "Bar 4 has 2 + 2 = 4 beats, so it’s full."
      }
     ]
    },
    {
     "id": "m1u2-l2-x7",
     "after": 6,
     "type": "sort",
     "q": "Sort these by length. In this lesson, a quarter note is one beat.",
     "buckets": [
      "2 beats",
      "4 beats"
     ],
     "items": [
      {
       "t": "One half note",
       "b": 0,
       "why": "A half note lasts two beats."
      },
      {
       "t": "Two quarter notes",
       "b": 0,
       "why": "Each quarter note lasts one beat, and 1 + 1 = 2."
      },
      {
       "t": "One whole note",
       "b": 1,
       "why": "A whole note lasts four beats."
      },
      {
       "t": "Two half notes",
       "b": 1,
       "why": "Each half note lasts two beats, and 2 + 2 = 4."
      },
      {
       "t": "A half note and two quarter notes",
       "b": 1,
       "why": "The half note lasts 2 beats and the quarter notes last 1 each, so 2 + 1 + 1 = 4."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Two small ways to make these notes your own.",
    "tasks": [
     {
      "t": "Write your first bar",
      "how": [
       "Draw a line on paper. Write one bar of four beats with whole, half and quarter notes.",
       "Add up the beats. Do they make 4?",
       "Clap it, tap it or say it: one sound for each note."
      ],
      "write": "My bar has these notes: … They add up to … beats."
     },
     {
      "t": "Hear long and short in your home",
      "how": [
       "Listen for a minute: a kettle, a doorbell, a bird, footsteps.",
       "Which sounds are long, and which are short?",
       "Write one of them as a small pattern of long and short."
      ],
      "write": "I heard… The pattern was: long, short, …"
     }
    ],
    "proof": "One bar of four beats, in notes or in words."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Notating Rhythm”",
     "note": "It also shows how stems and noteheads are drawn."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Notating Rhythm",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/notating-rhythm/"
    },
    {
     "t": "Lumen Learning: Duration of Notes and Rests",
     "url": "https://courses.lumenlearning.com/suny-musicappreciationtheory/chapter/duration-of-notes-and-rests/"
    },
    {
     "t": "Online Etymology Dictionary: minim",
     "url": "https://www.etymonline.com/word/minim"
    },
    {
     "t": "New South Wales Department of Education: Simple note values",
     "url": "https://education.nsw.gov.au/teaching-and-learning/curriculum/creative-arts/creative-arts-curriculum-resources-k-12/7-10-curriculum-resources/concepts-of-music-duration-simple-note-values"
    }
   ]
  },
  {
   "id": "m1u2-l3",
   "title": "Rests",
   "minutes": 40,
   "goals": [
    "Hear a silence that has an exact length",
    "Recognize quarter, half and whole rests",
    "Keep counting through a rest",
    "Come in at the right moment after a silence"
   ],
   "hook": {
    "q": "In 1952, a pianist sat down in front of an audience to perform a new piece by John Cage. For 4 minutes and 33 seconds, how many notes did he play?",
    "options": [
     "None",
     "One very long note",
     "More than a thousand"
    ],
    "answer": 0,
    "reveal": "**None.** The piece is called 4′33″, after its length. At the first performance, in 1952, the audience heard whatever sounds were around them. Few pieces go that far, but in much of the music you know, silence has a job, too. And it can be written down."
   },
   "learn": [
    {
     "h": "Listen for the gap",
     "body": [
      {
       "lead": "Listen, and clap along if you like. Something happens on beat 4."
      },
      {
       "hear": [
        {
         "t": "Listen",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             null,
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             null,
             1
            ]
           ]
          }
         ],
         "say": "Four clicks to count in. Then clap on 1, 2 and 3, and nothing on 4. The same again."
        }
       ]
      },
      "1, 2, 3, *nothing*. 1, 2, 3, *nothing*. The silence is as much a part of the pattern as the claps. Take it away, and you’d have a different rhythm.",
      "A silence with a length is called a **[[music-rest|rest]]**. For each note, there’s a rest that lasts the same time."
     ]
    },
    {
     "h": "The quarter rest",
     "body": [
      "The sign for **one beat of silence** looks a little like a bird in flight, turned on its side. Or like a “3” that someone wrote in a hurry. It’s the **quarter rest**.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B \"_3\"B \"_4\"z|\"_1\"B \"_2\"B \"_3\"B \"_4\"z|]",
       "alt": "Bar 1: three quarter notes, a quarter rest. Bar 2: three quarter notes, a quarter rest. The numbers under them are 1, 2, 3, 4.",
       "bpm": 84,
       "cap": "The rest has a number, too. Beat 4 is still there, but nobody claps on it."
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B z|B z B z|]",
       "alt": "Bar 1: three quarter notes, a quarter rest. Bar 2: a quarter note, a quarter rest, a quarter note, a quarter rest.",
       "bpm": 76,
       "cap": "Bar 1: tap, tap, tap, rest. Bar 2: tap, rest, tap, rest."
      },
      "Here’s a surprise about the way we listen. In bar 2, you may feel two slow sounds, and hardly notice that there are rests at all. That’s the work of a rest: it gives the sound around it a shape.",
      {
       "tip": "Give your hand something to do in the silence. Many people open their hands, or whisper “rest” or “sh”. Then the beat doesn’t get lost."
      }
     ]
    },
    {
     "h": "Half and whole rests: two small hats",
     "body": [
      "These two are almost twins. Both are a small black block at the line. Look closely at where the block is.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB2 z2|z4|]",
       "alt": "Bar 1: a half note, a half rest. Bar 2: a whole rest. The half rest is a block on top of the line. The whole rest is a block that hangs under the line.",
       "bpm": 84,
       "cap": "First bar: a half note, and then a **half rest**, on top of the line. Second bar: a **whole rest**, hanging under the line."
      },
      {
       "table": [
        [
         "Rest",
         "How it looks",
         "Silence here",
         "British name"
        ],
        [
         "Quarter rest",
         "A tall, curly sign",
         "1 beat",
         "Crotchet rest"
        ],
        [
         "Half rest",
         "A block on top of the line",
         "2 beats",
         "Minim rest"
        ],
        [
         "Whole rest",
         "A block hanging under the line",
         "4 beats",
         "Semibreve rest"
        ]
       ]
      },
      {
       "key": "Think of a hat. The **half** rest is a hat **on** a table. The **whole** rest is so heavy that it falls through and **hangs below**."
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB2 z2|B B z2|]",
       "alt": "Bar 1: a half note, a half rest. Bar 2: two quarter notes, a half rest.",
       "bpm": 76,
       "cap": "Bar 1 has only one tap. Bar 2 has two. Keep counting to 4 each time."
      }
     ]
    },
    {
     "h": "A rest isn’t a break",
     "body": [
      "It’s tempting to relax in a rest. But the beat goes on, and you have to come back at the right moment. Musicians in an orchestra may count dozens of silent bars before one important note.",
      "So count **through** the rest. Here the numbers are under the music. Say all of them, but clap only on the notes.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"z \"_3\"z \"_4\"B|\"_1\"B \"_2\"B \"_3\"z \"_4\"B|]",
       "alt": "Bar 1: a quarter note, two quarter rests, a quarter note. Bar 2: two quarter notes, a quarter rest, a quarter note. Each beat has its number, 1 to 4, below it.",
       "bpm": 80,
       "cap": "Two quarter rests in a row are as long as one half rest."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 122\"><text class=\"d-inkf\" x=\"12.0\" y=\"15\">1</text><text class=\"d-inkf\" x=\"94.0\" y=\"15\">2</text><text class=\"d-inkf\" x=\"176.0\" y=\"15\">3</text><text class=\"d-inkf\" x=\"258.0\" y=\"15\">4</text><path class=\"d-soft\" d=\"M6.0 5V54\"/><path class=\"d-soft\" d=\"M88.0 5V54\"/><path class=\"d-soft\" d=\"M170.0 5V54\"/><path class=\"d-soft\" d=\"M252.0 5V54\"/><path class=\"d-soft\" d=\"M334.0 5V54\"/><rect class=\"d-rose\" x=\"9.0\" y=\"24\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"47.0\" y=\"42\" text-anchor=\"middle\">1</text><rect class=\"d-soft\" stroke-dasharray=\"4 4\" x=\"91.0\" y=\"24\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"129.0\" y=\"42\" text-anchor=\"middle\">rest</text><rect class=\"d-soft\" stroke-dasharray=\"4 4\" x=\"173.0\" y=\"24\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"211.0\" y=\"42\" text-anchor=\"middle\">rest</text><rect class=\"d-rose\" x=\"255.0\" y=\"24\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"293.0\" y=\"42\" text-anchor=\"middle\">1</text><text class=\"d-inkf\" x=\"12.0\" y=\"77\">1</text><text class=\"d-inkf\" x=\"94.0\" y=\"77\">2</text><text class=\"d-inkf\" x=\"176.0\" y=\"77\">3</text><text class=\"d-inkf\" x=\"258.0\" y=\"77\">4</text><path class=\"d-soft\" d=\"M6.0 67V116\"/><path class=\"d-soft\" d=\"M88.0 67V116\"/><path class=\"d-soft\" d=\"M170.0 67V116\"/><path class=\"d-soft\" d=\"M252.0 67V116\"/><path class=\"d-soft\" d=\"M334.0 67V116\"/><rect class=\"d-rose\" x=\"9.0\" y=\"86\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"47.0\" y=\"104\" text-anchor=\"middle\">1</text><rect class=\"d-rose\" x=\"91.0\" y=\"86\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"129.0\" y=\"104\" text-anchor=\"middle\">1</text><rect class=\"d-soft\" stroke-dasharray=\"4 4\" x=\"173.0\" y=\"86\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"211.0\" y=\"104\" text-anchor=\"middle\">rest</text><rect class=\"d-rose\" x=\"255.0\" y=\"86\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"293.0\" y=\"104\" text-anchor=\"middle\">1</text></svg>",
       "alt": "Two rows of four beats. Top row: a block on beat 1, dashed boxes on beats 2 and 3, a block on beat 4. Bottom row: blocks on beats 1 and 2, a dashed box on 3, a block on 4.",
       "cap": "The same two bars as a picture of time. The dashed boxes are silence."
      }
     ]
    },
    {
     "h": "Starting with silence",
     "body": [
      "A bar can also **begin** with a rest. Listen: the click is alone on beat 1, and the claps answer.",
      {
       "hear": [
        {
         "t": "Listen",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             null,
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             null,
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             2
            ]
           ]
          }
         ],
         "say": "Click on 1, claps on 2, 3 and 4. Then click on 1, claps on 2 and 3."
        }
       ]
      },
      "Many people come in too early here, because 1 feels like the place to start. A small trick: do something silent on beat 1. Breathe in, nod, or tap your foot.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nz B B B|z B B2|]",
       "alt": "Bar 1: a quarter rest, three quarter notes. Bar 2: a quarter rest, a quarter note, a half note.",
       "bpm": 72,
       "cap": "Foot on 1, hand on 2. If it goes wrong, listen once more and count aloud."
      }
     ]
    },
    {
     "h": "One rest, four places",
     "body": [
      "Three quarter notes and one quarter rest. That’s all you have, and yet you can make four different bars. The only question is where the silence goes.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"z B B B|\"^Bar 2\"B z B B|\"^Bar 3\"B B z B|\"^Bar 4\"B B B z|]",
       "alt": "Bar 1: a quarter rest, three quarter notes. Bar 2: a quarter note, a quarter rest, two quarter notes. Bar 3: two quarter notes, a quarter rest, a quarter note. Bar 4: three quarter notes, a quarter rest.",
       "bpm": 92,
       "cap": "The silence walks through the bars: beat 1, beat 2, beat 3, beat 4."
      },
      "Press **Hear it**, and listen to the whole line. Then listen to the ends and the beginnings of the bars. Between bars 3 and 4, for example, four claps come in a row, although no bar has four notes.",
      {
       "h": "Your turn"
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nz B B B|B z B B|B B z B|B B B z|]",
       "alt": "Bar 1: a quarter rest, three quarter notes. Bar 2: a quarter note, a quarter rest, two quarter notes. Bar 3: two quarter notes, a quarter rest, a quarter note. Bar 4: three quarter notes, a quarter rest.",
       "bpm": 72,
       "cap": "Say all the numbers aloud. In each bar, one of them has no tap."
      },
      {
       "h": "Check your turn"
      },
      "Did you get stuck after bar 1? Most people settle into a pattern, and then the pattern changes. Look one bar ahead: while your hand taps bar 1, let your eyes find the rest in bar 2."
     ]
    },
    {
     "h": "Long note, or short note and silence?",
     "body": [
      "Does it matter whether you write a half note, or a quarter note and a quarter rest? Listen with a sound that can hold.",
      {
       "hear": [
        {
         "t": "Half notes",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
            ],
            [
             "G4",
             2
            ],
            [
             "G4",
             2
            ]
           ]
          }
         ],
         "say": "Two notes. Each one goes on for two beats."
        },
        {
         "t": "Quarter notes and rests",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
            ],
            [
             "G4",
             1
            ],
            [
             null,
             1
            ],
            [
             "G4",
             1
            ],
            [
             null,
             1
            ]
           ]
          }
         ],
         "say": "Two short notes. Each lasts one beat, and then there’s one beat of silence."
        }
       ]
      },
      "Both start on beats 1 and 3. But in the first, the sound goes on. In the second, it stops, and there’s air between the notes.",
      "If you clap them, they sound **the same**, because a clap can’t last. On a flute, a violin or with your voice, you hear the difference at once. So a note tells you two things: when to start, and when to stop.",
      {
       "h": "Your turn"
      },
      {
       "hear": [
        {
         "t": "Which one is this?",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
            ],
            [
             "G4",
             1
            ],
            [
             null,
             1
            ],
            [
             "G4",
             2
            ]
           ]
          }
         ],
         "say": "A short note on 1, silence on 2, and a longer note from 3 to the end of 4."
        }
       ],
       "cap": "Two notes. Which one is short, with a rest after it?"
      },
      {
       "h": "Check your turn"
      },
      "The first one. It’s a quarter note, a quarter rest and a half note: 1 + 1 + 2 = 4 beats."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Look for rests in choir music, in drum parts and at the end of a line in a songbook. Rests give singers time to breathe. They let one instrument step back while another speaks. And a sudden silence can make a whole room hold its breath.",
      {
       "table": [
        [
         "Mix-up",
         "What to remember"
        ],
        [
         "Skipping the rest and playing on",
         "Give it its full time. Count it like a note"
        ],
        [
         "Mixing up the two blocks",
         "Half is on the line. Whole hangs below it"
        ],
        [
         "Thinking that a rest has no length",
         "Each rest lasts as long as the note with the same name"
        ],
        [
         "Coming in early after a silence",
         "Count every beat, aloud if you can"
        ]
       ]
      },
      {
       "terms": [
        "music-rest"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u2-l3-x1",
     "after": 2,
     "type": "match",
     "q": "Match each rest with its description.",
     "pairs": [
      [
       "Quarter rest",
       "A tall, curly sign: 1 beat",
       "You can recognize the quarter rest easily, because the other two are blocks."
      ],
      [
       "Half rest",
       "A block on top of the line: 2 beats",
       "The half rest sits on the line like a hat on a table."
      ],
      [
       "Whole rest",
       "A block hanging under the line: 4 beats",
       "You can imagine that the whole rest is so heavy that it hangs below the line."
      ]
     ]
    },
    {
     "id": "m1u2-l3-x2",
     "after": 2,
     "type": "number",
     "q": "How many beats of **silence** are there in this line?",
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB z B z|B2 z2|]",
     "scoreAlt": "Bar 1: a quarter note, a quarter rest, a quarter note, a quarter rest. Bar 2: a half note, a half rest.",
     "answer": 4,
     "tol": 0,
     "unit": "beats",
     "why": "The two quarter rests last 1 + 1 = 2 beats, and the half rest lasts 2 more. 2 + 2 = 4.",
     "wrongs": [
      {
       "v": 3,
       "why": "There are three rest signs, but the block on the line lasts two beats and not one."
      },
      {
       "v": 8,
       "why": "The whole line has 8 beats, but some of them are notes. Count only the rests."
      },
      {
       "v": 6,
       "why": "Look at the block again. It’s on top of the line and not under it, so it’s a half rest with 2 beats."
      }
     ],
     "hint2": "Find the rests first. Then add their beats."
    },
    {
     "id": "m1u2-l3-x3",
     "after": 4,
     "type": "mcq",
     "q": "Listen. Which bar do you hear? You’ll get four clicks first, and soft clicks go on under the claps.",
     "fixed": true,
     "hear": [
      {
       "t": "Listen",
       "bpm": 84,
       "tracks": [
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           null,
           4
          ],
          [
           "clap",
           1
          ],
          [
           "clap",
           1
          ],
          [
           null,
           1
          ],
          [
           "clap",
           1
          ]
         ]
        }
       ]
      }
     ],
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B B B z|\"^Bar 2\"z B B B|\"^Bar 3\"B B z B|\"^Bar 4\"B z z B|]",
     "scoreAlt": "Bar 1: three quarter notes, a quarter rest. Bar 2: a quarter rest, three quarter notes. Bar 3: two quarter notes, a quarter rest, a quarter note. Bar 4: a quarter note, two quarter rests, a quarter note.",
     "options": [
      {
       "t": "Bar 1",
       "why": "In Bar 1, beat 4 is silent, but you hear the silence sooner."
      },
      {
       "t": "Bar 2",
       "why": "In Bar 2, beat 1 is silent, but you hear a clap there."
      },
      {
       "t": "Bar 3",
       "ok": true,
       "why": "You hear two claps, a silence and one more clap, so the rest is on beat 3."
      },
      {
       "t": "Bar 4",
       "why": "Bar 4 has two claps, but you hear three."
      }
     ]
    },
    {
     "id": "m1u2-l3-x4",
     "after": 3,
     "type": "tap",
     "q": "Tap this rhythm, and count through every rest.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B z B|B z B z|B z z B|B2 z2|]",
     "scoreAlt": "Bar 1: two quarter notes, a quarter rest, a quarter note. Bar 2: a quarter note, a quarter rest, a quarter note, a quarter rest. Bar 3: a quarter note, two quarter rests, a quarter note. Bar 4: a half note, a half rest.",
     "bpm": 72,
     "why": "In bar 1 you tap on 1, 2 and 4, in bar 2 on 1 and 3, in bar 3 on 1 and 4, and in bar 4 only on 1."
    },
    {
     "id": "m1u2-l3-x5",
     "after": 5,
     "type": "mcq",
     "q": "A bar of four beats has a quarter note, a quarter rest and a quarter note. What could **complete** it?",
     "options": [
      {
       "t": "A quarter rest",
       "ok": true,
       "why": "The bar has 1 + 1 + 1 = 3 beats so far. With one more beat of silence, it has 4."
      },
      {
       "t": "A half rest",
       "why": "With a half rest, you’d have 3 + 2 = 5 beats, and that’s one too many."
      },
      {
       "t": "Nothing: rests aren’t counted",
       "why": "Rests do count. But even with the rest, this bar has only 3 beats."
      }
     ]
    },
    {
     "id": "m1u2-l3-x6",
     "after": 6,
     "type": "mcq",
     "q": "Listen to the held sound. Which description fits?",
     "hear": [
      {
       "t": "Listen",
       "bpm": 84,
       "tracks": [
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ]
         ]
        },
        {
         "voice": "flute",
         "seq": [
          [
           null,
           4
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
           null,
           1
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "A half note, a quarter note, a quarter rest",
       "ok": true,
       "why": "The first note is held for two beats, the second one is short, and beat 4 is silent."
      },
      {
       "t": "A quarter note, a quarter rest, a half note",
       "why": "A quarter note is short, but you hear the long note first."
      },
      {
       "t": "A whole note",
       "why": "A whole note would be one sound, but you hear two."
      }
     ]
    },
    {
     "id": "m1u2-l3-x7",
     "after": 7,
     "type": "spot",
     "q": "Suppose a friend explains rests to you. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "A rest is a silence with a length.",
       "flag": false,
       "why": "This part is fine, because each rest lasts a fixed number of beats."
      },
      " ",
      {
       "t": "You stop counting when a rest comes.",
       "flag": true,
       "why": "You have to keep counting during a rest, because the beat goes on."
      },
      " ",
      {
       "t": "A half rest is as long as two quarter rests.",
       "flag": false,
       "why": "A half rest lasts 2 beats and a quarter rest lasts 1, just like the notes."
      },
      " ",
      {
       "t": "The half rest hangs under the line.",
       "flag": true,
       "why": "The whole rest hangs under the line. The half rest is on top of it."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Silence is something you can practice anywhere.",
    "tasks": [
     {
      "t": "Find a silence in a song",
      "how": [
       "Play a song you like. Listen for a moment when everything, or one instrument, stops.",
       "Play that moment again. Count how many beats the silence lasts.",
       "What would change if someone filled it?"
      ],
      "write": "In the song…, at about … minutes, the silence lasts … beats. Without it…"
     },
     {
      "t": "Move one rest",
      "how": [
       "Write a bar with three quarter notes and one quarter rest.",
       "Clap it. Then move the rest to another beat, and clap it again.",
       "Try all four places. Which do you like best?"
      ],
      "write": "I like the rest best on beat …, because…"
     }
    ],
    "proof": "The length of one silence in beats, or your favorite place for a rest."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Notating Rhythm” (the part on rests)",
     "note": "The rests are shown on a staff with five lines there. Their shapes are the same."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Notating Rhythm",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/notating-rhythm/"
    },
    {
     "t": "Lumen Learning: Duration of Notes and Rests",
     "url": "https://courses.lumenlearning.com/suny-musicappreciationtheory/chapter/duration-of-notes-and-rests/"
    },
    {
     "t": "Museum of Modern Art: There Will Never Be Silence, Scoring John Cage’s 4′33″",
     "url": "https://www.moma.org/calendar/exhibitions/1386"
    }
   ]
  },
  {
   "id": "m1u2-l4",
   "title": "Eighth notes and counting aloud",
   "minutes": 45,
   "goals": [
    "Hear two even notes in one beat",
    "Count “1 and 2 and 3 and 4 and” with a rhythm",
    "Recognize eighth notes with flags, with beams, and the eighth rest",
    "Read and tap a rhythm that mixes walking and running notes"
   ],
   "hook": {
    "q": "You’re walking to a song. The beat stays exactly the same, but suddenly the music feels twice as fast. What may have happened?",
    "options": [
     "The tempo doubled",
     "Each beat was cut into two notes",
     "The music got louder"
    ],
    "answer": 1,
    "reveal": "**Each beat was cut into two notes.** Your feet can go on as before, while the notes above them start to run. Musicians use this all the time to add energy without touching the tempo."
   },
   "learn": [
    {
     "h": "Walking and running",
     "body": [
      {
       "lead": "The clicks are your feet. Listen to what the claps do above them."
      },
      {
       "hear": [
        {
         "t": "Walking",
         "bpm": 76,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "One clap on every click."
        },
        {
         "t": "Running",
         "bpm": 76,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ]
           ]
          }
         ],
         "say": "Two even claps for every click: one on the click, and one exactly halfway to the next."
        },
        {
         "t": "Both",
         "bpm": 76,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ]
           ]
          }
         ],
         "say": "Two single claps, then four quick ones. The same again."
        }
       ]
      },
      "In “Running”, two claps share each beat. The first comes with the click. The second comes exactly **halfway** to the next one.",
      "Each of these quick notes is an **[[music-eighth-note|eighth note]]**. It lasts half a beat here. Eight of them last as long as one whole note, and that’s where the name comes from. In British English it’s a **quaver**."
     ]
    },
    {
     "h": "“1 and 2 and”",
     "body": [
      "How can you place a note between two numbers? Put a word there: **and**. Say this in an even voice, like a clock:",
      {
       "key": "1 **and** 2 **and** 3 **and** 4 **and**"
      },
      "The numbers fall on the beats. Each “and” falls halfway between them. On paper, people often write **&** for “and”.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B/\"_&\"B/\"_2\"B/\"_&\"B/ \"_3\"B/\"_&\"B/\"_4\"B/\"_&\"B/|]",
       "alt": "Eight eighth notes. The counts under them are 1, and, 2, and, 3, and, 4, and.",
       "bpm": 66,
       "cap": "Press **Hear it**, and say the count with the claps."
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B|B/B/B/B/ B/B/B/B/|]",
       "alt": "Bar 1: four quarter notes. Bar 2: eight eighth notes.",
       "bpm": 63,
       "cap": "First bar: only the numbers. Second bar: the numbers and the “ands”."
      },
      "Some people like to feel the “and” as an upward movement. The foot goes down on the number, and comes up on the “and”. Watch your own foot for a moment: it has been counting eighth notes all along.",
      "Did your count speed up in the second bar? Try again with a foot tapping on the numbers. The foot stays slow, and only the hand gets busy."
     ]
    },
    {
     "h": "Flags and beams",
     "body": [
      "An eighth note looks like a quarter note with one extra stroke. Alone, it has a small **flag** on its stem. In a group, the flags join into a thick line called a **beam**.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B/ B/ B/B/ B|]",
       "alt": "A quarter note, two eighth notes with separate flags, two eighth notes joined by a beam, a quarter note.",
       "play": false,
       "cap": "Second and third notes: two eighths with **flags**. Fourth and fifth: two eighths with a **beam**. They sound the same."
      },
      "Why have both? Beams help your eye. Two notes under one beam say “we belong to the same beat”. You’ll often see four under one beam, too.",
      {
       "fig": "<svg viewBox=\"0 0 340 60\"><text class=\"d-inkf\" x=\"12.0\" y=\"15\">1</text><text class=\"d-inkf\" x=\"94.0\" y=\"15\">2</text><text class=\"d-inkf\" x=\"176.0\" y=\"15\">3</text><text class=\"d-inkf\" x=\"258.0\" y=\"15\">4</text><path class=\"d-soft\" d=\"M6.0 5V54\"/><path class=\"d-soft\" d=\"M88.0 5V54\"/><path class=\"d-soft\" d=\"M170.0 5V54\"/><path class=\"d-soft\" d=\"M252.0 5V54\"/><path class=\"d-soft\" d=\"M334.0 5V54\"/><rect class=\"d-rose\" x=\"9.0\" y=\"24\" width=\"35.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"26.5\" y=\"42\" text-anchor=\"middle\">½</text><rect class=\"d-rose\" x=\"50.0\" y=\"24\" width=\"35.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"67.5\" y=\"42\" text-anchor=\"middle\">½</text><rect class=\"d-rose\" x=\"91.0\" y=\"24\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"129.0\" y=\"42\" text-anchor=\"middle\">1</text><rect class=\"d-rose\" x=\"173.0\" y=\"24\" width=\"35.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"190.5\" y=\"42\" text-anchor=\"middle\">½</text><rect class=\"d-rose\" x=\"214.0\" y=\"24\" width=\"35.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"231.5\" y=\"42\" text-anchor=\"middle\">½</text><rect class=\"d-rose\" x=\"255.0\" y=\"24\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"293.0\" y=\"42\" text-anchor=\"middle\">1</text></svg>",
       "alt": "One row of four beats. Beat 1 has two blocks of half a beat. Beat 2 has one block of one beat. Beat 3 has two half-beat blocks. Beat 4 has one block.",
       "cap": "A bar with eighth notes on beats 1 and 3. Two halves fill one beat."
      },
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B/\"_&\"B/ \"_2\"B \"_3\"B/\"_&\"B/ \"_4\"B|]",
       "alt": "Two eighth notes, a quarter note, two eighth notes, a quarter note. The counts are 1, and, 2, 3, and, 4.",
       "bpm": 76,
       "cap": "The same bar in notes: “1 and 2, 3 and 4”."
      }
     ]
    },
    {
     "h": "Say it first, then tap it",
     "body": [
      "Here’s a habit that helps at every level: **speak the rhythm before you play it**. Your mouth is quicker than your hands, and it finds the problems first.",
      {
       "ol": [
        "Find the beats. Where are 1, 2, 3 and 4?",
        "Say the count in an even voice, with every number and only the “ands” that you need.",
        "Now tap while you speak.",
        "Then tap, and keep the count in your head."
       ]
      },
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B \"_3\"B/\"_&\"B/ \"_4\"B|\"_1\"B/\"_&\"B/ \"_2\"B/\"_&\"B/ \"_3\"B2|]",
       "alt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: four eighth notes, a half note. The counts are under the notes.",
       "bpm": 76
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B/B/ B|B/B/ B/B/ B2|]",
       "alt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: four eighth notes, a half note.",
       "bpm": 69,
       "cap": "“1, 2, 3 and 4. 1 and 2 and 3 (4).” Hold the last note through beat 4."
      },
      {
       "tip": "If you can’t speak or tap right now, move your finger along the notes while the site plays them. Try to be on the right note at the right time."
      }
     ]
    },
    {
     "h": "Hear it, then find it",
     "body": [
      "Look at these three bars. Each has the same notes: two quarter notes and four eighth notes. Only the order is different.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B/B/ B/B/ B B|\"^Bar 2\"B B/B/ B/B/ B|\"^Bar 3\"B/B/ B B/B/ B|]",
       "alt": "Bar 1: four eighth notes, two quarter notes. Bar 2: a quarter note, four eighth notes, a quarter note. Bar 3: two eighth notes, a quarter note, two eighth notes, a quarter note.",
       "play": false
      },
      {
       "h": "Your turn"
      },
      {
       "hear": [
        {
         "t": "Mystery bar",
         "bpm": 72,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "Four clicks to count in. Then one clap on 1, two quick claps on beat 2, two quick claps on beat 3, and one clap on 4."
        }
       ],
       "cap": "Four clicks to count in, and then one bar. Which one is it?"
      },
      {
       "h": "Check your turn"
      },
      "It’s **Bar 2**: “1, 2 and 3 and 4.” The walking notes are at the two ends, and the running notes are in the middle. Listen again, and watch for the moment when the claps start to run."
     ]
    },
    {
     "h": "Half a beat of silence",
     "body": [
      "The **eighth rest** is half a beat of silence. It looks like a small “7” with a dot at its top. Listen to the two places where it can go.",
      {
       "hear": [
        {
         "t": "Silence on the “and”",
         "bpm": 72,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "Four claps, one on each beat. The second one is short."
        },
        {
         "t": "Silence on the beat",
         "bpm": 72,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1
            ],
            [
             null,
             0.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "Clap on 1. On 2 there’s only the click, and the clap comes on “and”. Then claps on 3 and 4."
        }
       ]
      },
      "With claps, the first one sounds like four quarter notes, because a clap is always short. The second is the surprising one: the beat is silent, and the clap comes after it.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B/ \"_&\"z/ \"_3\"B \"_4\"B|\"_1\"B \"_2\"z/ \"_&\"B/ \"_3\"B \"_4\"B|]",
       "alt": "Bar 1: a quarter note, an eighth note, an eighth rest, two quarter notes. Bar 2: a quarter note, an eighth rest, an eighth note, two quarter notes. The counts are under the notes and rests.",
       "bpm": 72,
       "cap": "Bar 1: the rest is on “2 *and*”. Bar 2: the rest is on 2, and the note is on “and”."
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB z/ B/ B B|B B B B|]",
       "alt": "Bar 1: a quarter note, an eighth rest, an eighth note, two quarter notes. Bar 2: four quarter notes.",
       "bpm": 63,
       "cap": "Tap your foot on every number. In the silence on 2, the foot goes down, and the hand answers."
      }
     ]
    },
    {
     "h": "Other ways to count",
     "body": [
      "Counting in numbers is one way. In many schools, children say **“ta”** for a quarter note and **“ti-ti”** for two eighths. These syllables are linked with the Hungarian composer and teacher Zoltán Kodály, whose ideas about singing in schools spread to many countries.",
      "Other musicians use other syllables, and you can count in your own language. If your word for “three” is long, choose a shorter sound. What matters is that you say it evenly.",
      {
       "table": [
        [
         "The rhythm",
         "In numbers",
         "In syllables"
        ],
        [
         "Four quarter notes",
         "1, 2, 3, 4",
         "ta, ta, ta, ta"
        ],
        [
         "Two eighths, one quarter, twice",
         "1 and 2, 3 and 4",
         "ti-ti ta, ti-ti ta"
        ]
       ]
      },
      "Say the second line both ways. Which one feels better in your mouth? Use that one."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "You can now read four kinds of notes and four kinds of rests. That’s enough for a surprising number of real songs. Eighth notes are everywhere: in songs, in dances, and in the quick, light sound of a cymbal that runs through a lot of pop and rock.",
      {
       "table": [
        [
         "Mix-up",
         "What to remember"
        ],
        [
         "Playing the “and” too early",
         "It’s exactly in the middle. Say it as clearly as the number"
        ],
        [
         "Reading a beam as a new kind of note",
         "Flag or beam, it’s the same length"
        ],
        [
         "Thinking that eighth notes last eight beats",
         "It takes eight of them to fill a whole note. Each lasts half a beat here"
        ],
        [
         "Speeding up when the notes get quick",
         "The beat doesn’t change. Let your foot lead"
        ]
       ]
      },
      {
       "terms": [
        "music-eighth-note"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u2-l4-x1",
     "after": 2,
     "type": "number",
     "q": "How many **eighth notes** last as long as one **half note**?",
     "answer": 4,
     "tol": 0,
     "unit": "eighth notes",
     "why": "A half note is 2 beats, and each beat has room for two eighth notes, so 2 × 2 = 4.",
     "wrongs": [
      {
       "v": 2,
       "why": "Two eighth notes last only as long as one quarter note."
      },
      {
       "v": 8,
       "why": "Eight eighth notes last as long as a whole note, and that’s too long."
      },
      {
       "v": 1,
       "why": "One eighth note is only half a beat, but a half note is two beats."
      }
     ],
     "hint2": "First ask how many quarter notes fit into a half note."
    },
    {
     "id": "m1u2-l4-x2",
     "after": 2,
     "type": "mcq",
     "q": "Listen. Which bar do you hear? You’ll get four clicks first.",
     "fixed": true,
     "hear": [
      {
       "t": "Listen",
       "bpm": 76,
       "tracks": [
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           null,
           4
          ],
          [
           "clap",
           1
          ],
          [
           "clap",
           1
          ],
          [
           "clap",
           0.5
          ],
          [
           "clap",
           0.5
          ],
          [
           "clap",
           1
          ]
         ]
        }
       ]
      }
     ],
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B/B/ B B B|\"^Bar 2\"B B/B/ B/B/ B|\"^Bar 3\"B B B B|\"^Bar 4\"B B B/B/ B|]",
     "scoreAlt": "Bar 1: two eighth notes, three quarter notes. Bar 2: a quarter note, four eighth notes, a quarter note. Bar 3: four quarter notes. Bar 4: two quarter notes, two eighth notes, a quarter note.",
     "options": [
      {
       "t": "Bar 1",
       "why": "In Bar 1, the quick notes are on beat 1, but you hear them later."
      },
      {
       "t": "Bar 2",
       "why": "Bar 2 has quick notes on beats 2 and 3, but you hear only one quick pair."
      },
      {
       "t": "Bar 3",
       "why": "Bar 3 doesn’t have any quick notes, but you hear some."
      },
      {
       "t": "Bar 4",
       "ok": true,
       "why": "You hear two claps, then two quick ones and one more clap, so the eighth notes are on beat 3."
      }
     ]
    },
    {
     "id": "m1u2-l4-x3",
     "after": 3,
     "type": "mcq",
     "q": "How do you count this bar?",
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B/B/ B2|]",
     "scoreAlt": "A quarter note, two eighth notes, a half note.",
     "options": [
      {
       "t": "1, 2 and 3 (4)",
       "ok": true,
       "why": "The quarter note is on 1, the eighth notes are on “2 and”, and the half note lasts from 3 through 4."
      },
      {
       "t": "1 and 2, 3 (4)",
       "why": "If you count like this, the two eighth notes are on beat 1. But the first note here is a quarter note."
      },
      {
       "t": "1, 2, 3, 4",
       "why": "This count is for four equal notes, but here two notes share beat 2."
      },
      {
       "t": "1, 2 and 3 and (4)",
       "why": "There’s no note on “3 and”, because the last note is a half note."
      }
     ]
    },
    {
     "id": "m1u2-l4-x4",
     "after": 3,
     "type": "tap",
     "q": "Tap these four bars. Say the count first.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B/B/ B|B/B/ B/B/ B B|B2 B/B/ B|B/B/ B B2|]",
     "scoreAlt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: four eighth notes, two quarter notes. Bar 3: a half note, two eighth notes, a quarter note. Bar 4: two eighth notes, a quarter note, a half note.",
     "bpm": 69,
     "why": "The count is: 1, 2, 3 and 4. Then 1 and 2 and 3, 4. Then 1 (2) 3 and 4. Then 1 and 2, 3 (4)."
    },
    {
     "id": "m1u2-l4-x5",
     "after": 4,
     "type": "order",
     "q": "You have a new rhythm in front of you. Put these steps in a helpful order.",
     "items": [
      {
       "t": "Find where the beats 1, 2, 3 and 4 are",
       "why": "When you know where the beats are, you can find your way through the rhythm."
      },
      {
       "t": "Say the count slowly, without tapping",
       "why": "When you say the count slowly, you notice which places are hard."
      },
      {
       "t": "Tap while you say the count",
       "why": "You know the count now, so your hand can join in."
      },
      {
       "t": "Tap, and keep the count in your head",
       "why": "At the end, you stop speaking but still count in your head."
      }
     ]
    },
    {
     "id": "m1u2-l4-x6",
     "after": 4,
     "type": "mcq",
     "q": "One note is missing from the end of this bar of four beats: **quarter, eighth, eighth, quarter, …** Which one?",
     "options": [
      {
       "t": "A quarter note",
       "ok": true,
       "why": "The bar has 1 + ½ + ½ + 1 = 3 beats so far, so one beat is missing."
      },
      {
       "t": "An eighth note",
       "why": "With an eighth note you’d have 3½ beats, so the bar still wouldn’t be full."
      },
      {
       "t": "A half note",
       "why": "With a half note you’d have 5 beats, and that’s one too many."
      }
     ]
    },
    {
     "id": "m1u2-l4-x7",
     "after": 6,
     "type": "sort",
     "q": "Sort these by their length. A quarter note is one beat.",
     "buckets": [
      "Half a beat",
      "1 beat",
      "2 beats"
     ],
     "items": [
      {
       "t": "One eighth note",
       "b": 0,
       "why": "Two eighth notes share one beat, so one of them is half a beat."
      },
      {
       "t": "An eighth rest",
       "b": 0,
       "why": "An eighth rest lasts as long as an eighth note."
      },
      {
       "t": "Two eighth notes",
       "b": 1,
       "why": "Each eighth note is half a beat, and ½ + ½ = 1."
      },
      {
       "t": "An eighth note and an eighth rest",
       "b": 1,
       "why": "Rests count too, so this is ½ + ½ = 1 beat."
      },
      {
       "t": "Four eighth notes",
       "b": 2,
       "why": "Each eighth note is half a beat, and 4 × ½ = 2."
      },
      {
       "t": "A half note",
       "b": 2,
       "why": "A half note lasts two beats."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Your own words already have rhythm. Use them.",
    "tasks": [
     {
      "t": "Find words that fit",
      "how": [
       "Tap a slow beat. Say a word with one syllable on each beat, such as “tea”.",
       "Now find a word with two even syllables that fits into one beat, such as “coffee”.",
       "Mix them: “tea, tea, cof-fee, tea”. Use food words in any language you speak."
      ],
      "write": "My one-beat word is…, and my two-note word is… My line goes: …"
     },
     {
      "t": "Write it in notes",
      "how": [
       "Write your line with quarter notes and pairs of eighth notes.",
       "Check that each bar has 4 beats.",
       "Say the count: “1, 2, 3 and 4”."
      ],
      "write": "My line is counted: …"
     }
    ],
    "proof": "Your line of words, and its count."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Notating Rhythm”",
     "note": "Look for the part on flags and beams."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Notating Rhythm",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/notating-rhythm/"
    },
    {
     "t": "Sierra College, Equipping the Musical Ear: Counting Methods",
     "url": "https://human.libretexts.org/Courses/Sierra_College/Equipping_the_Musical_Ear/02:_Simple_Meters/2.07:_Counting_Methods"
    },
    {
     "t": "Do You Want to Major in Music?: Counting Systems",
     "url": "https://human.libretexts.org/Bookshelves/Music/Music_Education_and_Training/Do_You_Want_to_Major_in_Music_(Wilson_and_Royston)/05%3A_Aural_Skills/5.03%3A_Counting_Systems"
    }
   ]
  },
  {
   "id": "m1u2-l5",
   "title": "Bars and time signatures: 2, 3 and 4",
   "minutes": 50,
   "goals": [
    "Hear beats in groups of two, three and four",
    "Say what the two numbers of a time signature mean",
    "Check that a bar is full, and find the missing note",
    "Tap in 2/4, 3/4 and 4/4"
   ],
   "hook": {
    "q": "At the start of a piece you see a 3 above a 4. It looks like a fraction. What does it tell you?",
    "options": [
     "Play the piece three times, in four parts",
     "Play at three quarters of the normal speed",
     "Each bar has three beats, and a quarter note is one beat"
    ],
    "answer": 2,
    "reveal": "**Three beats in each bar, and a quarter note is one beat.** The top number says *how many*. The bottom number says *what kind of note*. It isn’t a fraction, and it says nothing about speed."
   },
   "learn": [
    {
     "h": "Beats like to stand in groups",
     "body": [
      {
       "lead": "Listen to each button, and move a little. When does the pattern start again?"
      },
      {
       "hear": [
        {
         "t": "Group A",
         "bpm": 100,
         "tracks": [
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ]
           ]
          }
         ],
         "say": "Low drum, shaker. Low drum, shaker. Groups of two."
        },
        {
         "t": "Group B",
         "bpm": 100,
         "tracks": [
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ]
           ]
          }
         ],
         "say": "Low drum, shaker, shaker. Groups of three."
        },
        {
         "t": "Group C",
         "bpm": 100,
         "tracks": [
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "low",
             1,
             1
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ],
            [
             "shaker",
             1,
             0.8
            ]
           ]
          }
         ],
         "say": "Low drum, shaker, shaker, shaker. Groups of four."
        }
       ]
      },
      "All three have twelve steady beats at the same tempo. But the low drum comes back at different moments, so you feel groups: **two**, **three** or **four**.",
      "In written music, one group is called a **[[music-bar|bar]]**. In American English it’s also a **measure**. The upright line between two bars is a **bar line**. The first beat of the bar often feels a little heavier than the others."
     ]
    },
    {
     "h": "The two numbers at the start",
     "body": [
      "You’ve seen two numbers at the start of every line in this unit. Together, they’re the **[[music-time-signature|time signature]]**.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B \"_3\"B \"_4\"B|\"_1\"B2 \"_3\"B2|]",
       "alt": "A 4 above a 4 at the start. Bar 1: four quarter notes. Bar 2: two half notes.",
       "bpm": 88,
       "cap": "**4 over 4**: four beats in each bar, and a quarter note is one beat. We write it as 4/4 and say “four four”."
      },
      {
       "table": [
        [
         "Number",
         "Question it answers",
         "Examples"
        ],
        [
         "Top",
         "How many beats are in a bar?",
         "2, 3 or 4 beats"
        ],
        [
         "Bottom",
         "Which note is one beat?",
         "4 = quarter note, 2 = half note, 8 = eighth note"
        ]
       ]
      },
      {
       "key": "**Top:** how many. **Bottom:** what kind."
      },
      "Why a 4 for a quarter note? Because four of them make a whole note. In this unit, the bottom number is always 4, and that’s the most common one."
     ]
    },
    {
     "h": "Two beats: made for two feet",
     "body": [
      "Left, right. Left, right. Most people walk in twos without thinking about it. Marches grew up with walking, and many of them have **two beats in a bar**: 2/4. Listen to one, with two notes in the bass, written for this lesson.",
      {
       "hear": [
        {
         "t": "A small march",
         "bpm": 108,
         "tracks": [
          {
           "voice": "piano",
           "seq": [
            [
             "C3",
             1
            ],
            [
             "G2",
             1
            ],
            [
             "C3",
             1
            ],
            [
             "G2",
             1
            ],
            [
             "C3",
             1
            ],
            [
             "G2",
             1
            ],
            [
             "C3",
             2
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             1
            ],
            [
             "high",
             1,
             0.6
            ],
            [
             "low",
             1
            ],
            [
             "high",
             1,
             0.6
            ],
            [
             "low",
             1
            ],
            [
             "high",
             1,
             0.6
            ],
            [
             "low",
             1
            ],
            [
             "high",
             1,
             0.6
            ]
           ]
          }
         ],
         "say": "Low notes on a steady beat: strong, light, strong, light, four times."
        }
       ]
      },
      {
       "score": "M:2/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B|\"_1\"B/\"_&\"B/ \"_2\"B|\"_1\"B \"_2\"B|\"_1\"B2|]",
       "alt": "A 2 above a 4 at the start. Bar 1: two quarter notes. Bar 2: two eighth notes, a quarter note. Bar 3: two quarter notes. Bar 4: a half note.",
       "bpm": 88,
       "cap": "2/4: count “1, 2 | 1 and 2 | 1, 2 | 1 (2)”. A half note fills the whole bar."
      },
      {
       "tap": "M:2/4\nL:1/4\nK:C clef=perc stafflines=1\nB B|B/B/ B|B B|B2|]",
       "alt": "Bar 1: two quarter notes. Bar 2: two eighth notes, a quarter note. Bar 3: two quarter notes. Bar 4: a half note.",
       "bpm": 76,
       "cap": "This time the count-in has only two clicks. Be ready!"
      }
     ]
    },
    {
     "h": "Three beats: the waltz",
     "body": [
      "Now add one beat, and the walk becomes a turn. Two feet can’t share three beats equally, so the heavy step changes from foot to foot. The best-known dance in three is the **waltz**. It grew out of the turning folk dances of Central Europe, and it was the great fashion of Vienna’s ballrooms in the 1800s.",
      "Often the bass plays alone on beat 1, and lighter chords answer on 2 and 3. English speakers imitate it with “**oom**-pah-pah”.",
      {
       "hear": [
        {
         "t": "A small waltz",
         "bpm": 126,
         "tracks": [
          {
           "voice": "piano",
           "seq": [
            [
             "C3",
             1
            ],
            [
             [
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             [
              "E4",
              "G4"
             ],
             1,
             0.7
            ],
            [
             "G2",
             1
            ],
            [
             [
              "F4",
              "B3"
             ],
             1,
             0.7
            ],
            [
             [
              "F4",
              "B3"
             ],
             1,
             0.7
            ],
            [
             "G2",
             1
            ],
            [
             [
              "F4",
              "B3"
             ],
             1,
             0.7
            ],
            [
             [
              "F4",
              "B3"
             ],
             1,
             0.7
            ],
            [
             "C3",
             1
            ],
            [
             [
              "E4",
              "G4"
             ],
             2,
             0.7
            ]
           ]
          }
         ],
         "say": "Four bars: a low note, then two light chords, three times. In the last bar, a low note and one long chord."
        }
       ],
       "cap": "Four bars, written for this lesson. Sway on every “oom”."
      },
      {
       "score": "M:3/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B \"_3\"B|\"_1\"B2 \"_3\"B|\"_1\"B \"_2\"B/\"_&\"B/ \"_3\"B|\"_1\"B3|]",
       "alt": "A 3 above a 4 at the start. Bar 1: three quarter notes. Bar 2: a half note, a quarter note. Bar 3: a quarter note, two eighth notes, a quarter note. Bar 4: a dotted half note.",
       "bpm": 96,
       "cap": "3/4: each bar adds up to three beats. The last note has a dot: it fills all three beats. More about it in the next lesson."
      },
      {
       "tap": "M:3/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B|B2 B|B B/B/ B|B3|]",
       "alt": "Bar 1: three quarter notes. Bar 2: a half note, a quarter note. Bar 3: a quarter note, two eighth notes, a quarter note. Bar 4: a dotted half note.",
       "bpm": 80,
       "cap": "Three clicks to count in. One tap for each note, and only one in the last bar."
      },
      "A waltz is one dance of many in three. You’ll find three beats in lullabies, hymns, folk songs and dances all over the world."
     ]
    },
    {
     "h": "Four beats, and the letter C",
     "body": [
      "4/4 is so widespread in pop, rock and much other music that it has a second name, **common time**. Sometimes you’ll see a large **C** in place of the numbers. It means the same as 4/4.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B/B/ B B|B2 B B|]",
       "alt": "Bar 1: a quarter note, two eighth notes, two quarter notes. Bar 2: a half note, two quarter notes.",
       "bpm": 76,
       "cap": "“1, 2 and 3, 4. 1 (2) 3, 4.”"
      },
      "Can you always hear the difference between 2/4 and 4/4? **No**, and trained musicians can’t always tell, either. Two bars of two and one bar of four can sound the same. The composer chooses what looks clearest. But three against two or four? Your feet can feel that."
     ]
    },
    {
     "h": "Same notes, new groups",
     "body": [
      "What does a time signature change, if the notes stay the same? Try it with twelve quarter notes. First in threes, then in fours.",
      {
       "hear": [
        {
         "t": "In threes",
         "bpm": 104,
         "tracks": [
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             1
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "low",
             1
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "low",
             1
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "low",
             1
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             "G4",
             1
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
             "C5",
             1
            ],
            [
             "G4",
             1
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
             "C5",
             1
            ],
            [
             "G4",
             1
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
             "C5",
             1
            ]
           ]
          }
         ],
         "say": "A plucked line goes back and forth between two notes. A low drum marks every third beat."
        },
        {
         "t": "In fours",
         "bpm": 104,
         "tracks": [
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             1
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "low",
             1
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "low",
             1
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ],
            [
             "shaker",
             1,
             0.7
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             "G4",
             1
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
             "C5",
             1
            ],
            [
             "G4",
             1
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
             "C5",
             1
            ],
            [
             "G4",
             1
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
             "C5",
             1
            ]
           ]
          }
         ],
         "say": "The same plucked line. The low drum marks every fourth beat."
        }
       ],
       "cap": "The plucked line is exactly the same in both."
      },
      "In threes, the low drum meets the lower note, then the higher one, then the lower one again. In fours, it always meets the lower note. The notes didn’t change, but their weight did, and with it the way you want to move."
     ]
    },
    {
     "h": "Is the bar full?",
     "body": [
      "Here’s a useful rule for reading: in each bar, the notes and rests **add up** to the top number. If your sum is wrong, you’ve misread something.",
      {
       "score": "M:none\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B2 B|\"^Bar 2\"B B/B/ B|\"^Bar 3\"B z B|\"^Bar 4\"B B|]",
       "alt": "Bar 1: a half note, a quarter note. Bar 2: a quarter note, two eighth notes, a quarter note. Bar 3: a quarter note, a quarter rest, a quarter note. Bar 4: two quarter notes.",
       "bpm": 88,
       "cap": "Imagine that all four bars should be in 3/4. One of them isn’t full."
      },
      {
       "h": "Your turn"
      },
      "Add up each bar. Which one is too short, and what’s missing?",
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Bar 1: 2 + 1 = 3. Full.",
        "Bar 2: 1 + ½ + ½ + 1 = 3. Full.",
        "Bar 3: 1 + 1 + 1 = 3. The rest counts, too.",
        "Bar 4: 1 + 1 = 2. **One beat is missing**: a quarter note or a quarter rest."
       ]
      },
      "There’s one exception. Some songs begin with a short first bar, because the tune starts just before beat 1. That’s called a **pickup**, and it’s not a mistake."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "Two, three and four are only the start. Many dances in Bulgaria, for example, mix short and long steps in bars of five, seven or more quick counts. And some music around the world isn’t counted in bars at all. This is one way to organize time, not the only one.",
      {
       "table": [
        [
         "Mix-up",
         "What to remember"
        ],
        [
         "Thinking that 3/4 is slower than 4/4",
         "The time signature gives no speed. That’s the tempo’s job"
        ],
        [
         "Reading the numbers as a fraction",
         "Top: how many beats. Bottom: which note is one beat"
        ],
        [
         "Counting only the notes, not the rests",
         "Both fill the bar"
        ],
        [
         "Stopping at each bar line",
         "It’s for the eye. The beat goes straight through"
        ]
       ]
      },
      {
       "terms": [
        "music-bar",
        "music-time-signature"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u2-l5-x1",
     "after": 0,
     "type": "mcq",
     "q": "Listen. How many beats are in each group?",
     "hear": [
      {
       "t": "Listen",
       "bpm": 100,
       "tracks": [
        {
         "voice": "drum",
         "seq": [
          [
           "low",
           1,
           1
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "low",
           1,
           1
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "low",
           1,
           1
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "low",
           1,
           1
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "low",
           1,
           1
          ],
          [
           "shaker",
           1,
           0.8
          ],
          [
           "shaker",
           1,
           0.8
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "2",
       "why": "Count from one low drum to the next: low, light, light. A group of two would have only one light beat."
      },
      {
       "t": "3",
       "ok": true,
       "why": "You hear low, light, light, and then the low drum comes back. That makes three beats."
      },
      {
       "t": "4",
       "why": "In a group of four, the low drum would come back one beat later."
      }
     ]
    },
    {
     "id": "m1u2-l5-x2",
     "after": 1,
     "type": "match",
     "q": "Match each time signature with what it tells you.",
     "pairs": [
      [
       "2/4",
       "Two quarter-note beats in a bar",
       "The top number is 2, so there are two beats. The 4 stands for quarter notes."
      ],
      [
       "3/4",
       "Three quarter-note beats in a bar",
       "The top number is 3, so there are three beats."
      ],
      [
       "4/4",
       "Four quarter-note beats in a bar",
       "The top number is 4, so there are four beats. This is also called common time."
      ],
      [
       "3/2",
       "Three half-note beats in a bar",
       "When there’s a 2 at the bottom, the beats are half notes."
      ]
     ]
    },
    {
     "id": "m1u2-l5-x3",
     "after": 6,
     "type": "mcq",
     "q": "These bars are in 3/4. Which note completes the second bar?",
     "score": "M:none\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B B B|\"^Bar 2\"B B/B/|]",
     "scoreAlt": "Bar 1: three quarter notes. Bar 2: a quarter note, two eighth notes.",
     "options": [
      {
       "t": "A quarter note",
       "ok": true,
       "why": "The second bar has 1 + ½ + ½ = 2 beats so far, so one beat is missing."
      },
      {
       "t": "A half note",
       "why": "With a half note, the bar would have 4 beats, but there’s only room for 3."
      },
      {
       "t": "An eighth note",
       "why": "With an eighth note, the bar would have 2½ beats, so half a beat would still be missing."
      }
     ]
    },
    {
     "id": "m1u2-l5-x4",
     "after": 3,
     "type": "tap",
     "q": "Tap this line in 3/4. You’ll get three clicks to count in.",
     "tap": "M:3/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B|B B2|B B/B/ B|B z z|]",
     "scoreAlt": "Bar 1: three quarter notes. Bar 2: a quarter note, a half note. Bar 3: a quarter note, two eighth notes, a quarter note. Bar 4: a quarter note, two quarter rests.",
     "bpm": 80,
     "why": "The count is: 1, 2, 3. Then 1, 2 (3). Then 1, 2 and 3. Then only 1."
    },
    {
     "id": "m1u2-l5-x5",
     "after": 6,
     "type": "number",
     "q": "A piece in **3/4** is **8 bars** long. How many beats is that?",
     "answer": 24,
     "tol": 0,
     "unit": "beats",
     "why": "There are 3 beats in each of the 8 bars, so 3 × 8 = 24.",
     "wrongs": [
      {
       "v": 32,
       "why": "You worked out 4 × 8. The top number says how many beats are in a bar, and it’s 3."
      },
      {
       "v": 11,
       "why": "You added 3 and 8, but you need to multiply. There are 3 beats in every one of the 8 bars."
      },
      {
       "v": 6,
       "why": "You took 3/4 of 8, but 3/4 isn’t a fraction here. It means that each bar has 3 beats."
      }
     ],
     "hint2": "How many beats are in one bar?"
    },
    {
     "id": "m1u2-l5-x6",
     "after": 6,
     "type": "mcq",
     "q": "A piece is in **4/4**. Which of these bars has **too many** beats?",
     "fixed": true,
     "score": "M:none\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B B B2|\"^Bar 2\"B2 B B2|\"^Bar 3\"B/B/ B B B|\"^Bar 4\"B z B2|]",
     "scoreAlt": "Bar 1: two quarter notes, a half note. Bar 2: a half note, a quarter note, a half note. Bar 3: two eighth notes, three quarter notes. Bar 4: a quarter note, a quarter rest, a half note.",
     "options": [
      {
       "t": "Bar 1",
       "why": "Bar 1 has 1 + 1 + 2 = 4 beats, so it’s full."
      },
      {
       "t": "Bar 2",
       "ok": true,
       "why": "Bar 2 has 2 + 1 + 2 = 5 beats, and that’s one too many."
      },
      {
       "t": "Bar 3",
       "why": "Bar 3 has ½ + ½ + 1 + 1 + 1 = 4 beats, so it’s full."
      },
      {
       "t": "Bar 4",
       "why": "Bar 4 has 1 + 1 + 2 = 4 beats. The rest counts too, so the bar is full."
      }
     ]
    },
    {
     "id": "m1u2-l5-x7",
     "after": 7,
     "type": "spot",
     "q": "Imagine that someone explains 3/4 like this. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "There are three beats in each bar.",
       "flag": false,
       "why": "The top number is 3, so there are three beats in each bar."
      },
      " ",
      {
       "t": "A quarter note is one beat.",
       "flag": false,
       "why": "The 4 at the bottom means that a quarter note is one beat."
      },
      " ",
      {
       "t": "You play at three quarters of the normal speed.",
       "flag": true,
       "why": "A time signature doesn’t tell you how fast to play."
      },
      " ",
      {
       "t": "Each bar must have exactly three notes.",
       "flag": true,
       "why": "There must be three beats, but not three notes. One note can fill the bar, and so can six eighths."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Twos, threes and fours are waiting in your own playlist.",
    "tasks": [
     {
      "t": "Two, three or four?",
      "how": [
       "Play three songs from different places or times.",
       "Tap the beat. Which beats feel heavier? Count from one heavy beat to the next.",
       "If you can’t decide between 2 and 4, write “2 or 4”. That’s a good answer."
      ],
      "write": "Song 1: … Song 2: … Song 3: …"
     },
     {
      "t": "One bar, three ways",
      "how": [
       "Write a bar in 3/4 with only quarter notes.",
       "Write another with a half note, and a third with eighth notes.",
       "Check that each adds up to 3. Then clap all three in a row."
      ],
      "write": "My three bars, counted: …"
     }
    ],
    "proof": "The beat group of one song, or three bars that each add up to 3."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Simple Meter and Time Signatures”",
     "note": "It uses the words “duple”, “triple” and “quadruple” for groups of two, three and four."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Simple Meter and Time Signatures",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/simple-meter-and-time-signatures/"
    },
    {
     "t": "NPR Music: A rhythm that has waltzed away with hearts",
     "url": "https://www.npr.org/sections/deceptivecadence/2014/06/18/322930952/a-rhythm-thats-waltzed-away-with-hearts"
    },
    {
     "t": "EBSCO Research Starters: Spread of the Waltz",
     "url": "https://www.ebsco.com/research-starters/history/spread-waltz/"
    },
    {
     "t": "Resonances: Engaging Music in Its Cultural Context, Music for Marching",
     "url": "https://human.libretexts.org/Bookshelves/Music/Ethnomusicology/Resonances_-_Engaging_Music_in_its_Cultural_Context_(Morgan-Ellis_Ed.)/05%3A_Functional_Music/5.12%3A_Music_for_Moving/5.12.02%3A_Music_for_Marching"
    },
    {
     "t": "Music Theory Online: Dobri Hristov on the meters of Bulgarian folk music, translated by Daniel Goldberg",
     "url": "https://mtosmt.org/issues/mto.24.30.4/mto.24.30.4.goldberg.php"
    }
   ]
  },
  {
   "id": "m1u2-l6",
   "title": "Dots, ties and notes off the beat",
   "minutes": 55,
   "goals": [
    "Explain what a dot does to a note",
    "Read a tie, also across a bar line",
    "Count the pattern “1, (2) and”",
    "Hear and tap notes that fall between the beats"
   ],
   "hook": {
    "q": "Around 1900, a new piano style swept through the United States: **ragtime**. Musicians could also “rag” a tune that people already knew. What did they do to it?",
    "options": [
     "They kept changing the tempo",
     "They moved many notes between the beats",
     "They played it on a piano that was out of tune"
    ],
    "answer": 1,
    "reveal": "**They moved many notes between the beats.** The left hand kept a steady pulse, and the right hand danced around it. African American musicians created the style, and Scott Joplin became its best-known composer. In this lesson you’ll read that kind of rhythm."
   },
   "learn": [
    {
     "h": "A note of three beats",
     "body": [
      {
       "lead": "Listen, and count the clicks. How long is the first note?"
      },
      {
       "hear": [
        {
         "t": "Listen",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
            ],
            [
             "G4",
             3
            ],
            [
             "G4",
             1
            ],
            [
             "G4",
             3
            ],
            [
             "G4",
             1
            ]
           ]
          }
         ],
         "say": "A note that lasts for three clicks, and then a note of one click. The same again."
        }
       ]
      },
      "Three beats. But a half note has 2, and a whole note has 4. What about 3? The answer is one tiny **dot** after the note.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B3 \"_4\"B|\"_1\"B3 \"_4\"B|]",
       "alt": "Bar 1: a dotted half note, a quarter note. Bar 2: a dotted half note, a quarter note.",
       "bpm": 88,
       "cap": "A **dotted half note** is 3 beats, and the quarter note is the fourth."
      },
      {
       "key": "A **dot** makes a note longer by **half of its own length**."
      },
      "Look for it to the right of the note, close to the head. It’s small, and it can hide in a crowded line. A half note is 2 beats, half of that is 1, and 2 + 1 = 3. This is a **[[music-dotted-note|dotted note]]**. Any note can have a dot, and rests can, too."
     ]
    },
    {
     "h": "One and a half beats",
     "body": [
      "Now put a dot on a quarter note. It has 1 beat, half of that is ½, so it lasts **1½ beats**. Its best friend is the eighth note, because 1½ + ½ = 2.",
      {
       "hear": [
        {
         "t": "Listen",
         "bpm": 72,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "Clap on 1. On 2 there’s only the click, and the clap comes on the “and” of 2. Then claps on 3 and 4. The same again."
        }
       ]
      },
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B3/ \"_&\"B/ \"_3\"B \"_4\"B|\"_1\"B3/ \"_&\"B/ \"_3\"B \"_4\"B|]",
       "alt": "Bar 1: a dotted quarter note, an eighth note, two quarter notes. Bar 2: a dotted quarter note, an eighth note, two quarter notes. The counts are 1, and, 3, 4.",
       "bpm": 72,
       "cap": "“1, (2) **and** 3, 4.” The first note goes on through beat 2."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 60\"><text class=\"d-inkf\" x=\"12.0\" y=\"15\">1</text><text class=\"d-inkf\" x=\"94.0\" y=\"15\">2</text><text class=\"d-inkf\" x=\"176.0\" y=\"15\">3</text><text class=\"d-inkf\" x=\"258.0\" y=\"15\">4</text><path class=\"d-soft\" d=\"M6.0 5V54\"/><path class=\"d-soft\" d=\"M88.0 5V54\"/><path class=\"d-soft\" d=\"M170.0 5V54\"/><path class=\"d-soft\" d=\"M252.0 5V54\"/><path class=\"d-soft\" d=\"M334.0 5V54\"/><rect class=\"d-rose\" x=\"9.0\" y=\"24\" width=\"117.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"67.5\" y=\"42\" text-anchor=\"middle\">1½</text><rect class=\"d-rose\" x=\"132.0\" y=\"24\" width=\"35.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"149.5\" y=\"42\" text-anchor=\"middle\">½</text><rect class=\"d-rose\" x=\"173.0\" y=\"24\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"211.0\" y=\"42\" text-anchor=\"middle\">1</text><rect class=\"d-rose\" x=\"255.0\" y=\"24\" width=\"76.0\" height=\"26\" rx=\"6\"/><text class=\"d-inkf\" x=\"293.0\" y=\"42\" text-anchor=\"middle\">1</text></svg>",
       "alt": "One row of four beats. The first block starts on beat 1 and ends in the middle of beat 2. A half-beat block fills the rest of beat 2. Beats 3 and 4 have one block each.",
       "cap": "The dotted note takes a bite out of beat 2, and the eighth note gets what’s left."
      },
      "Say “one, two, **and** three, four”, but whisper the “two”. Then tap.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B|B3/ B/ B B|]",
       "alt": "Bar 1: four quarter notes. Bar 2: a dotted quarter note, an eighth note, two quarter notes.",
       "bpm": 66,
       "cap": "Four plain beats first. In the second bar, nothing on 2: your foot takes that one."
      }
     ]
    },
    {
     "h": "A tie: two notes, one sound",
     "body": [
      "There’s a second way to make a note longer. A **[[music-tie|tie]]** is a small curve that joins two notes of the same pitch. You play the first one, and **hold it through** the second.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B2 \"_3\"B \"_4\"B-|\"_1\"B \"_2\"B \"_3\"B2|]",
       "alt": "Bar 1: a half note, a quarter note, a quarter note tied to the next note. Bar 2: two quarter notes, a half note.",
       "bpm": 80,
       "cap": "The curve goes over the bar line. Start the note on 4, and hold it through the next 1. The next new sound is on 2."
      },
      {
       "hear": [
        {
         "t": "With a held sound",
         "bpm": 80,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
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
             "G4",
             2
            ],
            [
             "G4",
             1
            ],
            [
             "G4",
             2
            ]
           ]
          }
         ],
         "say": "A two-beat note, a one-beat note, then a note that starts on 4 and lasts for two beats. Then one beat, and two beats."
        }
       ]
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB2 B B-|B B B2|]",
       "alt": "Bar 1: a half note, a quarter note, a quarter note tied to the next note. Bar 2: two quarter notes, a half note.",
       "bpm": 72,
       "cap": "Six notes on the page, but only **five** taps."
      },
      "Why not write a half note there? Because it doesn’t fit. Only one beat is left in the first bar, so the sound has to be split in two and joined again."
     ]
    },
    {
     "h": "Dot or tie?",
     "body": [
      "Within a bar, a dot and a tie can sound exactly the same. Compare these two.",
      {
       "hear": [
        {
         "t": "With a dot",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
            ],
            [
             "G4",
             3
            ],
            [
             "G4",
             1
            ]
           ]
          }
         ],
         "say": "Three beats, then one beat."
        },
        {
         "t": "With a tie",
         "bpm": 84,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "flute",
           "seq": [
            [
             null,
             4
            ],
            [
             "G4",
             3
            ],
            [
             "G4",
             1
            ]
           ]
          }
         ],
         "say": "The same: three beats, then one beat."
        }
       ]
      },
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB3 B|B2-B B|]",
       "alt": "Bar 1: a dotted half note, a quarter note. Bar 2: a half note tied to the next note, two quarter notes.",
       "bpm": 84,
       "cap": "Two ways to write 3 + 1. Tap the notes to compare."
      },
      {
       "table": [
        [
         "",
         "Dot",
         "Tie"
        ],
        [
         "What it does",
         "Adds half of the note’s length",
         "Adds the whole next note"
        ],
        [
         "Where it works",
         "Inside a bar",
         "Inside a bar, or across a bar line"
        ],
        [
         "How it looks",
         "A dot to the right of the note",
         "A curve from note to note"
        ]
       ]
      },
      {
       "tip": "You may also see a longer curve over notes of **different** pitches. That’s a **slur**. It means “play these smoothly”, and it doesn’t add any time."
      }
     ]
    },
    {
     "h": "Off the beat",
     "body": [
      "Tap your foot, and listen to these two. In which one do the claps agree with your foot?",
      {
       "hear": [
        {
         "t": "On the beat",
         "bpm": 76,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             2
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             2
            ]
           ]
          }
         ],
         "say": "Claps on 1, 2 and 3. The same again."
        },
        {
         "t": "Off the beat",
         "bpm": 76,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             2
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             0.5
            ],
            [
             "clap",
             2
            ]
           ]
          }
         ],
         "say": "Claps on 1, on the “and” of 1, on the “and” of 2, and on 3. The same again."
        }
       ]
      },
      "In the second one, some claps come **between** the clicks. Your ear expects a sound on 2, and gets it early or late. That small surprise is called **[[music-syncopation|syncopation]]**: weight where you don’t expect it.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B/ \"_&\"B \"_&\"B/ \"_3\"B2|]",
       "alt": "An eighth note, a quarter note, an eighth note, a half note. The counts are 1, and, and, 3.",
       "bpm": 72,
       "cap": "“1 **and** (2) **and** 3 (4).” The quarter note starts between two beats."
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB/B/ B/B/ B2|B/ B B/ B2|]",
       "alt": "Bar 1: four eighth notes, a half note. Bar 2: an eighth note, a quarter note, an eighth note, a half note.",
       "bpm": 63,
       "cap": "First every “and” with its number. Then the same, but leave out beat 2."
      },
      "Do you want to see where the quarter note in the middle comes from? Take the first bar that you tapped, “1 and 2 and”. Now join the first “and” to the 2 with a tie. Two eighth notes in one sound last one beat, so you can write them as one quarter note.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB/B/ B/B/ B2|B/B/- B/B/ B2|B/ B B/ B2|]",
       "alt": "Bar 1: four eighth notes, a half note. Bar 2: an eighth note, an eighth note tied to the next note, two eighth notes, a half note. Bar 3: an eighth note, a quarter note, an eighth note, a half note.",
       "bpm": 72,
       "cap": "Bar 1: all the notes. Bar 2: a tie takes away the 2. Bar 3: the same sound as bar 2, written with fewer notes."
      },
      "Keep your foot steady. The beat doesn’t move, and the notes play with it. Without a beat, there would be nothing to be “off”."
     ]
    },
    {
     "h": "A rhythm that has traveled",
     "body": [
      "Here’s one of the great off-beat patterns. In Cuba it’s called **tresillo** (tray-SEE-yo). It’s part of a great deal of music in the Caribbean and Latin America, and in early jazz from New Orleans. Its roots are usually traced to Africa.",
      {
       "hear": [
        {
         "t": "Listen",
         "bpm": 92,
         "tracks": [
          {
           "voice": "click",
           "seq": [
            [
             "high",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "low",
             1,
             1
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "high",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ],
            [
             "low",
             1,
             0.4
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             4
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             1
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             1.5
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "Long, long, short, four times. The claps come on 1, on the “and” of 2, and on 4."
        }
       ]
      },
      "It has only three sounds: **long, long, short**. Written down, it uses everything from today: a dot *and* a tie.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B3/ \"_&\"B/- \"_3\"B \"_4\"B|]",
       "alt": "A dotted quarter note, an eighth note tied to the next note, two quarter notes.",
       "bpm": 80,
       "cap": "Sounds on 1, on the “and” of 2, and on 4. They last 1½ + 1½ + 1 = 4 beats."
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB3/ B/- B B|B3/ B/- B B|]",
       "alt": "Bar 1: a dotted quarter note, an eighth note tied to the next note, two quarter notes. Bar 2: a dotted quarter note, an eighth note tied to the next note, two quarter notes.",
       "bpm": 72,
       "cap": "Three taps in each bar. If counting gets in your way, just say “long, long, short”."
      },
      "You may hear this pattern in the bass, in a drum, in handclaps or in the left hand of a piano. Most people who play it learned it by ear and by dancing, not from a page. The page is only one way to learn it."
     ]
    },
    {
     "h": "Where you’ll see this, and common mix-ups",
     "body": [
      "This was the longest lesson of the unit, so give it time, and come back to it on another day. Dots, ties and off-beat notes are what make written pop, jazz and dance music look hard. Often you’ve known the sound for years. Listen first, and the page starts to make sense.",
      {
       "table": [
        [
         "Mix-up",
         "What to remember"
        ],
        [
         "Thinking that a dot adds one beat",
         "It adds half of the note’s own length: 1 beat to a half note, ½ to a quarter note"
        ],
        [
         "Playing both notes of a tie",
         "Only the first. Hold through the second"
        ],
        [
         "Moving the beat with the off-beat notes",
         "Foot steady, hand free"
        ],
        [
         "Coming in on 2 after a dotted quarter note",
         "Wait for the “and”"
        ]
       ]
      },
      {
       "terms": [
        "music-dotted-note",
        "music-tie",
        "music-syncopation"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u2-l6-x1",
     "after": 1,
     "type": "number",
     "q": "A quarter note is one beat. How many beats does a **dotted half note** last?",
     "answer": 3,
     "tol": 0,
     "unit": "beats",
     "why": "A half note is 2 beats. The dot adds half of that, so 2 + 1 = 3.",
     "wrongs": [
      {
       "v": 2.5,
       "why": "You added half a beat. The dot adds half of the note’s length, and half of 2 is 1."
      },
      {
       "v": 2,
       "why": "Without the dot, a half note lasts 2 beats. The dot makes it longer."
      },
      {
       "v": 4,
       "why": "You doubled the note, but the dot only adds half of its length."
      }
     ],
     "hint2": "What’s half of a half note’s length?"
    },
    {
     "id": "m1u2-l6-x2",
     "after": 2,
     "type": "number",
     "q": "How many times do you **tap** in these two bars?",
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B2 B-|B B B2|]",
     "scoreAlt": "Bar 1: a quarter note, a half note, a quarter note tied to the next note. Bar 2: two quarter notes, a half note.",
     "answer": 5,
     "tol": 0,
     "unit": "taps",
     "why": "There are 6 notes, but two of them are joined by a tie, so you hear them as one sound: 6 − 1 = 5.",
     "wrongs": [
      {
       "v": 6,
       "why": "You counted the notes. The curve joins two of them into one sound."
      },
      {
       "v": 4,
       "why": "The tie joins only two notes. All the other notes get their own tap."
      }
     ],
     "hint2": "Find the curve. You don’t tap the note after it."
    },
    {
     "id": "m1u2-l6-x3",
     "after": 4,
     "type": "mcq",
     "q": "Listen. Which bar do you hear? You’ll get four clicks first.",
     "fixed": true,
     "hear": [
      {
       "t": "Listen",
       "bpm": 72,
       "tracks": [
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           null,
           4
          ],
          [
           "clap",
           1.5
          ],
          [
           "clap",
           0.5
          ],
          [
           "clap",
           1
          ],
          [
           "clap",
           1
          ]
         ]
        }
       ]
      }
     ],
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B3/ B/ B B|\"^Bar 2\"B B B B|\"^Bar 3\"B/ B B/ B2|\"^Bar 4\"B B B B/B/|]",
     "scoreAlt": "Bar 1: a dotted quarter note, an eighth note, two quarter notes. Bar 2: four quarter notes. Bar 3: an eighth note, a quarter note, an eighth note, a half note. Bar 4: three quarter notes, two eighth notes.",
     "options": [
      {
       "t": "Bar 1",
       "ok": true,
       "why": "You hear a clap, a wait and then a clap just after beat 2. That’s the dotted quarter note and the eighth note."
      },
      {
       "t": "Bar 2",
       "why": "In Bar 2, there’s a clap on every beat. Here you hear only a click on beat 2."
      },
      {
       "t": "Bar 3",
       "why": "Bar 3 has a clap just after beat 1, but you hear nothing between 1 and 2."
      },
      {
       "t": "Bar 4",
       "why": "In Bar 4, the clap between the beats comes near the end, after beat 4."
      }
     ]
    },
    {
     "id": "m1u2-l6-x4",
     "after": 3,
     "type": "mcq",
     "q": "A sound starts on **beat 4** and lasts for **two beats**. The music is in 4/4. How do you write it?",
     "options": [
      {
       "t": "Two quarter notes with a tie over the bar line",
       "ok": true,
       "why": "There’s only one beat left in the first bar, so the second beat belongs to the next bar."
      },
      {
       "t": "A half note on beat 4",
       "why": "A half note doesn’t fit there, because the bar would have 5 beats."
      },
      {
       "t": "A dotted quarter note on beat 4",
       "why": "A dotted quarter note lasts 1½ beats, so it’s too short for the sound and too long for the bar."
      }
     ]
    },
    {
     "id": "m1u2-l6-x5",
     "after": 4,
     "type": "tap",
     "q": "Tap this rhythm. Foot on the beat, hand on the notes.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B B|B3/ B/ B B|B3/ B/ B B|B3 B|]",
     "scoreAlt": "Bar 1: four quarter notes. Bar 2: a dotted quarter note, an eighth note, two quarter notes. Bar 3: a dotted quarter note, an eighth note, two quarter notes. Bar 4: a dotted half note, a quarter note.",
     "bpm": 66,
     "why": "After the four plain beats, you count “1, (2) and 3, 4” twice. In the last bar, you tap on 1 and 4."
    },
    {
     "id": "m1u2-l6-x6",
     "after": 3,
     "type": "sort",
     "q": "Do these last **2 beats** or **3 beats**? A quarter note is one beat.",
     "buckets": [
      "2 beats",
      "3 beats"
     ],
     "items": [
      {
       "t": "A dotted half note",
       "b": 1,
       "why": "The half note is 2 beats and the dot adds 1, so 2 + 1 = 3."
      },
      {
       "t": "A half note tied to a quarter note",
       "b": 1,
       "why": "The tie adds the two lengths together, so 2 + 1 = 3."
      },
      {
       "t": "A dotted quarter note and an eighth note",
       "b": 0,
       "why": "The dotted quarter note is 1½ beats and the eighth note is ½, so together they’re 2."
      },
      {
       "t": "Two quarter notes with a tie",
       "b": 0,
       "why": "The tie makes one long sound of 1 + 1 = 2 beats."
      },
      {
       "t": "Two dotted quarter notes",
       "b": 1,
       "why": "Each dotted quarter note is 1½ beats, and 1½ + 1½ = 3."
      }
     ]
    },
    {
     "id": "m1u2-l6-x7",
     "after": 5,
     "type": "mcq",
     "q": "Listen to both. Which one has a clap **between** two beats?",
     "hear": [
      {
       "t": "Sound A",
       "bpm": 76,
       "tracks": [
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           null,
           4
          ],
          [
           "clap",
           1
          ],
          [
           null,
           1
          ],
          [
           "clap",
           1
          ],
          [
           "clap",
           1
          ]
         ]
        }
       ]
      },
      {
       "t": "Sound B",
       "bpm": 76,
       "tracks": [
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           null,
           4
          ],
          [
           "clap",
           1
          ],
          [
           null,
           0.5
          ],
          [
           "clap",
           0.5
          ],
          [
           "clap",
           1
          ],
          [
           "clap",
           1
          ]
         ]
        }
       ]
      }
     ],
     "fixed": true,
     "options": [
      {
       "t": "Only Sound A",
       "why": "In Sound A, all the claps come together with a click."
      },
      {
       "t": "Only Sound B",
       "ok": true,
       "why": "In Sound B, the second clap comes after the click on 2, on the “and”."
      },
      {
       "t": "Both",
       "why": "Sound A has a silent beat, but no clap between two clicks."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Off-beat notes are all around you. Catch one.",
    "tasks": [
     {
      "t": "Tap on the beat, then between",
      "how": [
       "Play a song you like. Tap the beat with your foot for a minute.",
       "Keep the foot going. Now clap softly only on the “ands”.",
       "If it falls apart, go back to the foot alone, and start again."
      ],
      "write": "I could stay between the beats for about … It felt…"
     },
     {
      "t": "Long, long, short",
      "how": [
       "Say “long, long, short” in an even loop, and tap it on a table.",
       "Put on music from Cuba, Puerto Rico, Brazil or New Orleans, and listen for the pattern in the bass or the drums.",
       "No match? Then describe the off-beat rhythm that you do hear."
      ],
      "write": "I listened to… The pattern was in the…"
     }
    ],
    "proof": "One song with an off-beat rhythm, and where in the music you heard it."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Other Rhythmic Essentials”",
     "note": "It has a part on syncopation. Dots and ties are in “Notating Rhythm”."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Other Rhythmic Essentials",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/other-rhythmic-essentials/"
    },
    {
     "t": "Music Fundamentals: Dots, Ties, and Borrowed Divisions",
     "url": "https://human.libretexts.org/Bookshelves/Music/Music_Theory/Music_Fundamentals_(Ewell_and_Schmidt-Jones)/02%3A_Rhythm_and_Meter/2.03%3A_Dots_Ties_and_Borrowed_Divisions"
    },
    {
     "t": "Carnegie Hall, Timeline of African American Music: Ragtime",
     "url": "https://timeline.carnegiehall.org/genres/ragtime"
    },
    {
     "t": "Carnegie Hall, Timeline of African American Music: Caribbean and Latin connections in jazz",
     "url": "https://timeline.carnegiehall.org/stories/caribbean-and-latin-connections-in-jazz"
    },
    {
     "t": "Berklee PULSE: Congo Square and the Foundation of New Orleans Music",
     "url": "https://pulse.berklee.edu/content/study/electives/tmttr_NOLA_curriculum/unit_2/U2_Congo_Square_and_the_Foundation_of_New_Orleans_Music.pdf"
    }
   ]
  },
  {
   "id": "m1u2-l7",
   "title": "Hands-on: read and tap a full rhythm",
   "minutes": 50,
   "goals": [
    "Look over a new rhythm before you play it",
    "Learn a longer rhythm in small pieces",
    "Find your place again when you get lost",
    "Read and tap eight bars from start to finish"
   ],
   "hook": {
    "q": "You’re tapping a long rhythm with other people, and suddenly you’re lost. What’s the most useful thing to do?",
    "options": [
     "Stop, and start again from the beginning",
     "Keep the beat going, and come back in on the next “1”",
     "Tap faster until you catch up"
    ],
    "answer": 1,
    "reveal": "**Keep the beat, and come back in on the next “1”.** The music doesn’t wait, and nobody minds a missing bar. Musicians get lost, too. What they practice is getting back in, and you’ll practice it here."
   },
   "learn": [
    {
     "h": "The whole thing, just once",
     "body": [
      {
       "lead": "Here’s a rhythm of eight bars, written for this lesson. Don’t play yet. Just look, and then listen."
      },
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^1\"B B B/B/ B|\"^2\"B2 B z|\"^3\"B/B/ B B/B/ B|\"^4\"B3 z|\"^5\"B B B/B/ B|\"^6\"B2 B z|\"^7\"B3/ B/ B B|\"^8\"B B B2|]",
       "alt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a half note, a quarter note, a quarter rest. Bar 3: two eighth notes, a quarter note, two eighth notes, a quarter note. Bar 4: a dotted half note, a quarter rest. Bar 5: two quarter notes, two eighth notes, a quarter note. Bar 6: a half note, a quarter note, a quarter rest. Bar 7: a dotted quarter note, an eighth note, two quarter notes. Bar 8: two quarter notes, a half note.",
       "bpm": 84,
       "cap": "The small numbers count the bars. Follow the light with your eyes. Tap **Hear it** as often as you like."
      },
      "It has a shape, almost like a short poem. Two bars open it, and two bars answer. Then the opening comes back, and it ends in a new way. Listen a second time, and see if you can hear the moment when the beginning returns.",
      "Does it look like a lot? You already know every single sign in it: whole beats and half beats, dots and rests. There are no new symbols in this lesson at all."
     ]
    },
    {
     "h": "Be a detective first",
     "body": [
      "Good readers look before they play. It takes less than a minute, and it saves many mistakes. Ask four questions.",
      {
       "ol": [
        "**What’s the time signature?** Here it’s 4/4: count to four in each bar.",
        "**What repeats?** Compare bars 1 and 5, and then bars 2 and 6.",
        "**Where are the rests?** Find all three.",
        "**Which bar is the hardest?** That’s where you’ll start to practice."
       ]
      },
      {
       "h": "Your turn"
      },
      "Look at the music again, and answer the four questions before you read on.",
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Bars 5 and 6 are the same as bars 1 and 2. So you have only six different bars to learn, not eight.",
        "The rests are on beat 4 of bars 2, 4 and 6.",
        "For many people, the hardest is bar 7, with its dotted quarter note. Bar 3 is the busiest. If yours is another one, trust yourself."
       ]
      }
     ]
    },
    {
     "h": "Piece 1: bars 1 and 2",
     "body": [
      "Say it first: “1, 2, 3 **and** 4. 1 (2) 3, *rest*.”",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B \"_3\"B/\"_&\"B/ \"_4\"B|\"_1\"B2 \"_3\"B \"_4\"z|]",
       "alt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a half note, a quarter note, a quarter rest. The counts are under the notes and rests.",
       "bpm": 76
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B/B/ B|B2 B z|]",
       "alt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a half note, a quarter note, a quarter rest.",
       "bpm": 69,
       "cap": "Seven taps. When this works, you also know bars 5 and 6."
      },
      "Look at the end of bar 2. The half note is held through beat 2, and beat 4 is silent. So your hand has two quiet moments in this bar, for two different reasons.",
      "Was it right twice in a row? Then go on. If not, do it more slowly without the machine: tap on your knee, and count aloud."
     ]
    },
    {
     "h": "Piece 2: bars 3 and 4",
     "body": [
      "Bar 3 runs, and bar 4 stands still. “1 **and** 2, 3 **and** 4. 1 (2, 3), *rest*.”",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B/\"_&\"B/ \"_2\"B \"_3\"B/\"_&\"B/ \"_4\"B|\"_1\"B3 \"_4\"z|]",
       "alt": "Bar 1: two eighth notes, a quarter note, two eighth notes, a quarter note. Bar 2: a dotted half note, a quarter rest. The counts are under the notes and rests.",
       "bpm": 76
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB/B/ B B/B/ B|B3 z|]",
       "alt": "Bar 1: two eighth notes, a quarter note, two eighth notes, a quarter note. Bar 2: a dotted half note, a quarter rest.",
       "bpm": 69,
       "cap": "Six quick-footed taps, and then only one. Hold back in bar 4!"
      },
      "Now join the two pieces. The place where two pieces meet is often the weak spot, so practice the *seam*: bar 2 into bar 3.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^1\"B B B/B/ B|\"^2\"B2 B z|\"^3\"B/B/ B B/B/ B|\"^4\"B3 z|]",
       "alt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a half note, a quarter note, a quarter rest. Bar 3: two eighth notes, a quarter note, two eighth notes, a quarter note. Bar 4: a dotted half note, a quarter rest.",
       "bpm": 69,
       "cap": "Bars 1 to 4. That’s half of the whole rhythm."
      }
     ]
    },
    {
     "h": "Piece 3: the hard bar",
     "body": [
      "Bar 7 starts with a dotted quarter note. Beat 2 passes in silence, and the eighth note comes on the “and”: “1, (2) **and** 3, 4.” Bar 8 is easy: three taps, and hold.",
      {
       "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B3/ \"_&\"B/ \"_3\"B \"_4\"B|\"_1\"B \"_2\"B \"_3\"B2|]",
       "alt": "Bar 1: a dotted quarter note, an eighth note, two quarter notes. Bar 2: two quarter notes, a half note. The counts are under the notes.",
       "bpm": 72
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB3/ B/ B B|B B B2|]",
       "alt": "Bars 7 and 8 of the rhythm. Bar 1: a dotted quarter note, an eighth note, two quarter notes. Bar 2: two quarter notes, a half note.",
       "bpm": 63,
       "cap": "Slower than before, on purpose. Foot on 2, hand on “and”."
      },
      "Why start with the hard bar, and not wait until it comes? Because each run from the beginning gives you six bars that you already know, and only one that you don’t. Ten minutes later, you’ve practiced the wrong thing. Go straight to the place that needs practice.",
      {
       "tip": "Stuck? Make it smaller. Tap only beats 1 and 2 of bar 7, again and again: “1, (2) and. 1, (2) and.” Then add 3 and 4."
      }
     ]
    },
    {
     "h": "All eight bars",
     "body": [
      "Time to put it together. Before you press Start, choose your safety net: if you get lost, stop tapping, **keep counting**, and come back in on the next “1”.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^1\"B B B/B/ B|\"^2\"B2 B z|\"^3\"B/B/ B B/B/ B|\"^4\"B3 z|\"^5\"B B B/B/ B|\"^6\"B2 B z|\"^7\"B3/ B/ B B|\"^8\"B B B2|]",
       "alt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a half note, a quarter note, a quarter rest. Bar 3: two eighth notes, a quarter note, two eighth notes, a quarter note. Bar 4: a dotted half note, a quarter rest. Bar 5: two quarter notes, two eighth notes, a quarter note. Bar 6: a half note, a quarter note, a quarter rest. Bar 7: a dotted quarter note, an eighth note, two quarter notes. Bar 8: two quarter notes, a half note.",
       "bpm": 66,
       "cap": "32 beats, 28 taps. At this tempo, it takes about half a minute."
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "**You got to the end?** Then you’ve just read a full rhythm from a page.",
        "**The same note was wrong each time?** Good to know! Practice only that bar, three times, slowly.",
        "**It fell apart in the middle?** Do bars 1 to 4 again. Then add one bar at a time.",
        "**You can’t tap in time today?** Follow the light, and say the counts. That’s reading, too."
       ]
      },
      "Notice one more thing. While you tap bar 4, nothing happens for a long time: one sound, held for three beats, and a rest. That’s a good moment to look ahead at bar 5, and to breathe. Readers of music look a little ahead of their hands, as drivers look down the road and not at the hood of the car.",
      "When 66 feels safe, try it a little faster.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^1\"B B B/B/ B|\"^2\"B2 B z|\"^3\"B/B/ B B/B/ B|\"^4\"B3 z|\"^5\"B B B/B/ B|\"^6\"B2 B z|\"^7\"B3/ B/ B B|\"^8\"B B B2|]",
       "alt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a half note, a quarter note, a quarter rest. Bar 3: two eighth notes, a quarter note, two eighth notes, a quarter note. Bar 4: a dotted half note, a quarter rest. Bar 5: two quarter notes, two eighth notes, a quarter note. Bar 6: a half note, a quarter note, a quarter rest. Bar 7: a dotted quarter note, an eighth note, two quarter notes. Bar 8: two quarter notes, a half note.",
       "bpm": 80,
       "cap": "The same eight bars, at 80 beats per minute."
      }
     ]
    },
    {
     "h": "Now with a tune",
     "body": [
      "Here’s a small reward. These are **the same eight bars**, with the same long and short notes. The only thing that’s new is the pitch.",
      {
       "hear": [
        {
         "t": "Your rhythm, with a melody",
         "bpm": 84,
         "tracks": [
          {
           "voice": "piano",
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
             0.5
            ],
            [
             "F4",
             0.5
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
             "C4",
             1
            ],
            [
             null,
             1
            ],
            [
             "D4",
             0.5
            ],
            [
             "E4",
             0.5
            ],
            [
             "F4",
             1
            ],
            [
             "E4",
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
             3
            ],
            [
             null,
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
             0.5
            ],
            [
             "F4",
             0.5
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
             "C4",
             1
            ],
            [
             null,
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
             "D4",
             1
            ],
            [
             "C4",
             2
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             "C3",
             4,
             0.7
            ],
            [
             "C3",
             4,
             0.7
            ],
            [
             "G2",
             4,
             0.7
            ],
            [
             "G2",
             4,
             0.7
            ],
            [
             "C3",
             4,
             0.7
            ],
            [
             "C3",
             4,
             0.7
            ],
            [
             "G2",
             4,
             0.7
            ],
            [
             "C3",
             4,
             0.7
            ]
           ]
          }
         ],
         "say": "A short tune on the piano, with one low note in each bar. It has the same rhythm as the eight bars above."
        }
       ],
       "cap": "Tap along with the melody. Your hands already know it."
      },
      "That’s how a written melody works. The shapes tell you *when*, and the height on the page tells you *which note*. You can read the first half now. The second half comes next, in the unit on pitch."
     ]
    },
    {
     "h": "A small plan for any new rhythm",
     "body": [
      "You can use the same steps for every page that you’ll ever meet, short or long.",
      {
       "table": [
        [
         "Step",
         "What you do"
        ],
        [
         "1. Look",
         "Time signature, repeats, rests, the hardest bar"
        ],
        [
         "2. Say",
         "Count aloud, slowly, with a steady beat"
        ],
        [
         "3. Tap a piece",
         "One or two bars, until they’re right twice in a row"
        ],
        [
         "4. Join",
         "Practice the seams between the pieces"
        ],
        [
         "5. Play it all",
         "Slowly. Keep the beat, even when a note goes wrong"
        ]
       ]
      },
      "Give it a few minutes on several days, and not one long evening. Many musicians notice that a rhythm goes better the next day, although they did nothing in between.",
      "Common mix-ups? Starting too fast, always starting from bar 1, and stopping at every small mistake. All three are very human. Slow, small pieces, and a beat that goes on: that’s the cure.",
      {
       "terms": [
        "music-tempo",
        "music-rest",
        "music-dotted-note",
        "music-time-signature"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u2-l7-x1",
     "after": 1,
     "type": "mcq",
     "q": "Look at these four bars. Which other bar is **the same** as Bar 1?",
     "fixed": true,
     "options": [
      {
       "t": "Bar 2",
       "why": "In Bar 2, the eighth notes are on beat 2, not on beat 3."
      },
      {
       "t": "Bar 3",
       "ok": true,
       "why": "Bar 3 has two quarter notes, two eighth notes and a quarter note, just like Bar 1."
      },
      {
       "t": "Bar 4",
       "why": "In Bar 4, the eighth notes are on beat 1."
      }
     ],
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B B B/B/ B|\"^Bar 2\"B B/B/ B B|\"^Bar 3\"B B B/B/ B|\"^Bar 4\"B/B/ B B B|]",
     "scoreAlt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a quarter note, two eighth notes, two quarter notes. Bar 3: two quarter notes, two eighth notes, a quarter note. Bar 4: two eighth notes, three quarter notes."
    },
    {
     "id": "m1u2-l7-x2",
     "after": 3,
     "type": "number",
     "q": "How many times do you tap in these four bars?",
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B B/B/ B|B2 B z|B/B/ B B/B/ B|B3 z|]",
     "scoreAlt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a half note, a quarter note, a quarter rest. Bar 3: two eighth notes, a quarter note, two eighth notes, a quarter note. Bar 4: a dotted half note, a quarter rest.",
     "answer": 14,
     "tol": 0,
     "unit": "taps",
     "why": "The bars have 5 + 2 + 6 + 1 = 14 taps. You don’t tap on a rest, and a dot doesn’t add a tap.",
     "wrongs": [
      {
       "v": 16,
       "why": "You may have tapped on the two rests, but a rest is silent. (There are also 16 beats, but not 16 taps.)"
      },
      {
       "v": 15,
       "why": "Maybe you counted one of the rests, or the dot. You don’t tap on either of them."
      }
     ],
     "hint2": "Count one bar at a time: 5, then …"
    },
    {
     "id": "m1u2-l7-x3",
     "after": 4,
     "type": "mcq",
     "q": "Listen: four clicks, and then one bar from our rhythm or a very similar one. Which one is it?",
     "fixed": true,
     "hear": [
      {
       "t": "Listen",
       "bpm": 72,
       "tracks": [
        {
         "voice": "click",
         "seq": [
          [
           "high",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "low",
           1,
           1
          ],
          [
           "high",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ],
          [
           "low",
           1,
           0.4
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           null,
           4
          ],
          [
           "clap",
           1.5
          ],
          [
           "clap",
           0.5
          ],
          [
           "clap",
           1
          ],
          [
           "clap",
           1
          ]
         ]
        }
       ]
      }
     ],
     "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B B B/B/ B|\"^Bar 2\"B3/ B/ B B|\"^Bar 3\"B B B2|\"^Bar 4\"B/B/ B B/B/ B|]",
     "scoreAlt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a dotted quarter note, an eighth note, two quarter notes. Bar 3: two quarter notes, a half note. Bar 4: two eighth notes, a quarter note, two eighth notes, a quarter note.",
     "options": [
      {
       "t": "Bar 1",
       "why": "Bar 1 has quick notes on beat 3, but you don’t hear any there."
      },
      {
       "t": "Bar 2",
       "ok": true,
       "why": "You hear “clap, (2) and, clap, clap”, so the dotted quarter note comes first."
      },
      {
       "t": "Bar 3",
       "why": "In Bar 3, there’s a clap on 2, but you hear only the click there."
      },
      {
       "t": "Bar 4",
       "why": "Bar 4 has quick notes on beats 1 and 3, but you hear only one clap between the beats."
      }
     ]
    },
    {
     "id": "m1u2-l7-x4",
     "after": 5,
     "type": "tap",
     "q": "Tap the second half: bars 5 to 8.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^5\"B B B/B/ B|\"^6\"B2 B z|\"^7\"B3/ B/ B B|\"^8\"B B B2|]",
     "scoreAlt": "Bar 1: two quarter notes, two eighth notes, a quarter note. Bar 2: a half note, a quarter note, a quarter rest. Bar 3: a dotted quarter note, an eighth note, two quarter notes. Bar 4: two quarter notes, a half note.",
     "bpm": 66,
     "why": "The count is: 1, 2, 3 and 4. Then 1 (2) 3. Then 1, (2) and 3, 4. Then 1, 2, 3 (4)."
    },
    {
     "id": "m1u2-l7-x5",
     "after": 7,
     "type": "order",
     "q": "Put the steps for a new rhythm in a helpful order.",
     "items": [
      {
       "t": "Look for the time signature, repeats and the hardest bar",
       "why": "If you look at the rhythm for a minute first, you’ll make far fewer mistakes."
      },
      {
       "t": "Count one small piece aloud",
       "why": "When you count aloud, you notice which places are hard."
      },
      {
       "t": "Tap that piece until it’s right twice in a row",
       "why": "You learn fastest when you get small pieces right, one after the other."
      },
      {
       "t": "Join the pieces",
       "why": "You also need to practice the places where two pieces meet."
      },
      {
       "t": "Play everything from start to finish, slowly",
       "why": "You’ve practiced all the parts now, so you can play them together."
      }
     ]
    },
    {
     "id": "m1u2-l7-x6",
     "after": 6,
     "type": "mcq",
     "q": "Listen to the whole tune. When does the rhythm of the first bar **return**?",
     "hear": [
      {
       "t": "The tune",
       "bpm": 84,
       "tracks": [
        {
         "voice": "piano",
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
           0.5
          ],
          [
           "F4",
           0.5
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
           "C4",
           1
          ],
          [
           null,
           1
          ],
          [
           "D4",
           0.5
          ],
          [
           "E4",
           0.5
          ],
          [
           "F4",
           1
          ],
          [
           "E4",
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
           3
          ],
          [
           null,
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
           0.5
          ],
          [
           "F4",
           0.5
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
           "C4",
           1
          ],
          [
           null,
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
           "D4",
           1
          ],
          [
           "C4",
           2
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "Halfway through",
       "ok": true,
       "why": "The first rhythm comes back in bar 5, right after the first four bars."
      },
      {
       "t": "Only in the last bar",
       "why": "The last bar has two short notes and a long one, but the first bar has five notes."
      },
      {
       "t": "Never",
       "why": "Listen to what comes after the note of three beats and its rest. You’ll hear the opening again."
      }
     ]
    },
    {
     "id": "m1u2-l7-x7",
     "after": 7,
     "type": "explain",
     "q": "Imagine a friend always starts from bar 1, plays fast, and gets stuck at bar 7 each time. What would you tell them? Write two or three sentences.",
     "model": "Start with bar 7, and not with bar 1. Count it aloud slowly, and tap only that bar until it’s right twice in a row. Then add bar 6 before it and bar 8 after it, and play it all at a slower tempo.",
     "points": [
      "Practice the hard bar on its own",
      "Slow down, and count aloud",
      "Then join it to the bars around it"
     ]
    }
   ],
   "apply": {
    "intro": "You can read a rhythm. Now write one, too.",
    "tasks": [
     {
      "t": "Change one bar",
      "how": [
       "Copy bars 1 to 4 on paper. Lines drawn by hand are fine.",
       "Change one bar. Use only notes and rests that you know.",
       "Check that it still adds up to 4 beats. Tap both versions. Which do you prefer?"
      ],
      "write": "I changed bar … to: … It adds up to … I like it better/less, because…"
     },
     {
      "t": "Perform it once",
      "how": [
       "Tap all eight bars for a friend, a pet or a plant. Or record a voice memo for yourself.",
       "Don’t stop, whatever happens.",
       "Listen, or think back. What went well? Name that first."
      ],
      "write": "What went well: … One bar to practice: …"
     }
    ],
    "proof": "Your changed bar with its count, or one sentence about your performance."
   },
   "read": [
    {
     "book": "omt",
     "where": "Fundamentals, “Simple Meter and Time Signatures”",
     "note": "It has more rhythms to count, and worksheets."
    }
   ],
   "sources": [
    {
     "t": "Open Music Theory, version 2: Simple Meter and Time Signatures",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/simple-meter-and-time-signatures/"
    },
    {
     "t": "Open Music Theory, version 2: Notating Rhythm",
     "url": "https://viva.pressbooks.pub/openmusictheory/chapter/notating-rhythm/"
    },
    {
     "t": "Sierra College, Equipping the Musical Ear: Counting Methods",
     "url": "https://human.libretexts.org/Courses/Sierra_College/Equipping_the_Musical_Ear/02:_Simple_Meters/2.07:_Counting_Methods"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "m1u2-q01",
   "lesson": "m1u2-l1",
   "level": 1,
   "q": "What does the word **tempo** tell you?",
   "options": [
    {
     "t": "The speed of the beat",
     "ok": true,
     "why": "A quick song, for example, has a fast tempo."
    },
    {
     "t": "The loudness of the music",
     "why": "A piece can be loud or soft at any speed."
    },
    {
     "t": "The height of the notes",
     "why": "Pitch is the word for how high or low the notes are."
    },
    {
     "t": "The number of players",
     "why": "One person and a whole orchestra can play at the same tempo."
    }
   ]
  },
  {
   "id": "m1u2-q02",
   "lesson": "m1u2-l1",
   "level": 1,
   "q": "What makes a beat **steady**?",
   "options": [
    {
     "t": "Each beat being louder than the last",
     "why": "If each beat is louder, the loudness changes, but not the time between the beats."
    },
    {
     "t": "Equal time between beats",
     "ok": true,
     "why": "You always wait the same time, so you can guess when the next beat will come."
    },
    {
     "t": "A very slow speed",
     "why": "A beat can be steady at any speed, slow or fast."
    },
    {
     "t": "A drum in the band",
     "why": "You can have a steady beat without any drums at all."
    }
   ]
  },
  {
   "id": "m1u2-q03",
   "lesson": "m1u2-l1",
   "level": 2,
   "q": "At **60 bpm**, how long is one beat?",
   "options": [
    {
     "t": "6 seconds",
     "why": "If a beat took 6 seconds, there would be only 10 beats in a minute."
    },
    {
     "t": "60 seconds",
     "why": "If a beat took 60 seconds, there would be only one in a whole minute."
    },
    {
     "t": "1 second",
     "ok": true,
     "why": "There are 60 beats in 60 seconds, and 60 ÷ 60 = 1 second for each."
    },
    {
     "t": "Half a second",
     "why": "Beats of half a second would give you 120 bpm."
    }
   ]
  },
  {
   "id": "m1u2-q04",
   "lesson": "m1u2-l1",
   "level": 2,
   "q": "Which list goes from **slow to fast**?",
   "options": [
    {
     "t": "Allegro, Andante, Adagio",
     "why": "This list goes the other way, from fast to slow."
    },
    {
     "t": "Andante, Adagio, Allegro",
     "why": "Adagio is slower than Andante, so it comes first."
    },
    {
     "t": "Allegro, Adagio, Andante",
     "why": "Allegro is the fastest of the three, so it comes last."
    },
    {
     "t": "Adagio, Andante, Allegro",
     "ok": true,
     "why": "Adagio is slow, Andante is at a walking pace, and Allegro is fast."
    }
   ]
  },
  {
   "id": "m1u2-q05",
   "lesson": "m1u2-l1",
   "level": 3,
   "q": "You count **24 beats in 15 seconds**. What’s the tempo?",
   "options": [
    {
     "t": "24 bpm",
     "why": "You counted 24 beats in 15 seconds, but the tempo is for a whole minute."
    },
    {
     "t": "96 bpm",
     "ok": true,
     "why": "15 seconds is a quarter of a minute, so the tempo is 24 × 4 = 96."
    },
    {
     "t": "48 bpm",
     "why": "You multiplied by 2, but that would be right for 30 seconds."
    },
    {
     "t": "360 bpm",
     "why": "You worked out 24 × 15. Multiply by 4, because four times 15 seconds is a minute."
    }
   ]
  },
  {
   "id": "m1u2-q06",
   "lesson": "m1u2-l1",
   "level": 3,
   "q": "Someone plays a piece well, but always speeds up in the part they know best. What’s most likely to help?",
   "options": [
    {
     "t": "Playing that part louder",
     "why": "Playing louder doesn’t make the speed steady. It may even make them hurry."
    },
    {
     "t": "Starting the piece faster",
     "why": "If the piece starts faster, the part they know best will probably get faster still."
    },
    {
     "t": "Practicing with a metronome",
     "ok": true,
     "why": "With the click, they can hear where they get faster than the beat."
    },
    {
     "t": "Leaving out that part",
     "why": "They play the notes well, so they don’t have to leave them out. They only need to practice a steady beat."
    }
   ]
  },
  {
   "id": "m1u2-q07",
   "lesson": "m1u2-l2",
   "level": 1,
   "q": "How many beats does this note last? (A quarter note is one beat.)",
   "score": "M:2/4\nL:1/4\nK:C clef=perc stafflines=1\nB2|]",
   "scoreAlt": "One hollow oval with a stem.",
   "options": [
    {
     "t": "1 beat",
     "why": "A quarter note lasts one beat, but it would be filled in."
    },
    {
     "t": "3 beats",
     "why": "None of the three basic shapes lasts three beats."
    },
    {
     "t": "4 beats",
     "why": "A whole note lasts 4 beats, but it has no stem."
    },
    {
     "t": "2 beats",
     "ok": true,
     "why": "The note is hollow and has a stem, so it’s a half note."
    }
   ]
  },
  {
   "id": "m1u2-q08",
   "lesson": "m1u2-l2",
   "level": 1,
   "q": "Which note has **no stem**?",
   "options": [
    {
     "t": "Whole note",
     "ok": true,
     "why": "A whole note is only a hollow oval."
    },
    {
     "t": "Half note",
     "why": "A half note is hollow, but it does have a stem."
    },
    {
     "t": "Quarter note",
     "why": "A quarter note is filled, and it has a stem."
    },
    {
     "t": "None: all notes have stems",
     "why": "One of these notes doesn’t have a stem. Think of the simplest shape."
    }
   ]
  },
  {
   "id": "m1u2-q09",
   "lesson": "m1u2-l2",
   "level": 2,
   "q": "How many **quarter notes** last as long as one whole note?",
   "options": [
    {
     "t": "2",
     "why": "Two quarter notes last only as long as a half note."
    },
    {
     "t": "1",
     "why": "One quarter note lasts only a quarter as long as a whole note."
    },
    {
     "t": "4",
     "ok": true,
     "why": "A whole note is 4 beats and a quarter note is 1, so you need four of them."
    },
    {
     "t": "8",
     "why": "Eight quarter notes last as long as two whole notes."
    }
   ]
  },
  {
   "id": "m1u2-q10",
   "lesson": "m1u2-l2",
   "level": 2,
   "q": "A stem points **down** and not up. How does this change the length of the note?",
   "options": [
    {
     "t": "It’s twice as long",
     "why": "You can tell the length only from the shape and from whether the note is filled in."
    },
    {
     "t": "It’s half as long",
     "why": "The direction of the stem has nothing to do with time."
    },
    {
     "t": "It’s one beat longer",
     "why": "A stem never adds beats, whether it points up or down."
    },
    {
     "t": "Not at all",
     "ok": true,
     "why": "The stem can point up or down, and the note has the same length."
    }
   ]
  },
  {
   "id": "m1u2-q11",
   "lesson": "m1u2-l2",
   "level": 3,
   "q": "Which **one note** completes a four-beat bar that starts with a half note and a quarter note?",
   "options": [
    {
     "t": "Quarter note",
     "ok": true,
     "why": "The bar has 2 + 1 = 3 beats so far, so one beat is missing."
    },
    {
     "t": "Half note",
     "why": "With another half note, the bar would have 2 + 1 + 2 = 5 beats, and that’s one too many."
    },
    {
     "t": "Whole note",
     "why": "With a whole note, the bar would have 7 beats, but there’s only room for 4."
    },
    {
     "t": "None: it’s already full",
     "why": "A half note and a quarter note make only 3 beats, so the bar isn’t full."
    }
   ]
  },
  {
   "id": "m1u2-q12",
   "lesson": "m1u2-l2",
   "level": 3,
   "q": "Listen: four clicks, and then one bar. Which bar is it?",
   "fixed": true,
   "hear": [
    {
     "t": "Listen",
     "bpm": 84,
     "tracks": [
      {
       "voice": "click",
       "seq": [
        [
         "high",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "high",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ]
       ]
      },
      {
       "voice": "drum",
       "seq": [
        [
         null,
         4
        ],
        [
         "clap",
         1
        ],
        [
         "clap",
         1
        ],
        [
         "clap",
         2
        ]
       ]
      }
     ]
    }
   ],
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B2 B2|\"^Bar 2\"B2 B B|\"^Bar 3\"B B B B|\"^Bar 4\"B B B2|]",
   "scoreAlt": "Bar 1: two half notes. Bar 2: a half note, two quarter notes. Bar 3: four quarter notes. Bar 4: two quarter notes, a half note.",
   "options": [
    {
     "t": "Bar 1",
     "why": "Bar 1 has two claps, but you hear three."
    },
    {
     "t": "Bar 2",
     "why": "In Bar 2, the long note comes first, but you hear it at the end."
    },
    {
     "t": "Bar 3",
     "why": "Bar 3 has four claps, but you hear three."
    },
    {
     "t": "Bar 4",
     "ok": true,
     "why": "You hear three claps and then a wait, so the half note is last."
    }
   ]
  },
  {
   "id": "m1u2-q13",
   "lesson": "m1u2-l3",
   "level": 1,
   "q": "What does a **rest** tell you to do?",
   "options": [
    {
     "t": "Play more softly for a while",
     "why": "If you play softly, there’s still sound. During a rest, there isn’t any."
    },
    {
     "t": "Stop, and wait for a sign",
     "why": "You don’t wait for a sign. You keep counting and come back on time."
    },
    {
     "t": "Slow the beat down until you’re ready",
     "why": "The tempo stays the same during a rest."
    },
    {
     "t": "Be silent for an exact time",
     "ok": true,
     "why": "A rest has a fixed length, just like a note."
    }
   ]
  },
  {
   "id": "m1u2-q14",
   "lesson": "m1u2-l3",
   "level": 1,
   "q": "A small black block is **on top of** the line. Which rest is it?",
   "options": [
    {
     "t": "Half rest",
     "ok": true,
     "why": "The half rest sits on the line, like a hat on a table."
    },
    {
     "t": "Whole rest",
     "why": "The whole rest hangs under the line, not on top of it."
    },
    {
     "t": "Quarter rest",
     "why": "The quarter rest is tall and curly, so it doesn’t look like a block."
    },
    {
     "t": "It isn’t a rest",
     "why": "The block on the line and the one under it are both rests. This one lasts two beats."
    }
   ]
  },
  {
   "id": "m1u2-q15",
   "lesson": "m1u2-l3",
   "level": 2,
   "q": "How many beats of silence are in this bar?",
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB z B z|]",
   "scoreAlt": "A filled oval with a stem, a tall curly sign, a filled oval with a stem, and a tall curly sign.",
   "options": [
    {
     "t": "1",
     "why": "There are two rest signs, and each one lasts one beat."
    },
    {
     "t": "2",
     "ok": true,
     "why": "There are two quarter rests, so 1 + 1 = 2."
    },
    {
     "t": "3",
     "why": "Look at the signs after the first note again. One of them is a note, not a rest."
    },
    {
     "t": "4",
     "why": "If there were 4 beats of silence, nobody would play at all. But there are two notes here."
    }
   ]
  },
  {
   "id": "m1u2-q16",
   "lesson": "m1u2-l3",
   "level": 2,
   "q": "Which rest lasts as long as **four quarter rests**?",
   "options": [
    {
     "t": "Half rest",
     "why": "A half rest lasts only as long as two quarter rests."
    },
    {
     "t": "Quarter rest",
     "why": "A quarter rest lasts only as long as one of the four."
    },
    {
     "t": "Whole rest",
     "ok": true,
     "why": "Four quarter rests last 1 + 1 + 1 + 1 = 4 beats, and so does a whole rest."
    },
    {
     "t": "No single rest",
     "why": "There is one: the block that hangs under the line."
    }
   ]
  },
  {
   "id": "m1u2-q17",
   "lesson": "m1u2-l3",
   "level": 3,
   "q": "Listen: four clicks, and then one bar with soft clicks under it. Which bar is it?",
   "fixed": true,
   "hear": [
    {
     "t": "Listen",
     "bpm": 84,
     "tracks": [
      {
       "voice": "click",
       "seq": [
        [
         "high",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "high",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ]
       ]
      },
      {
       "voice": "drum",
       "seq": [
        [
         null,
         4
        ],
        [
         null,
         1
        ],
        [
         "clap",
         1
        ],
        [
         "clap",
         1
        ],
        [
         "clap",
         1
        ]
       ]
      }
     ]
    }
   ],
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B z B B|\"^Bar 2\"z B B B|\"^Bar 3\"B B B z|\"^Bar 4\"z B z B|]",
   "scoreAlt": "Bar 1: a quarter note, a quarter rest, two quarter notes. Bar 2: a quarter rest, three quarter notes. Bar 3: three quarter notes, a quarter rest. Bar 4: a quarter rest, a quarter note, a quarter rest, a quarter note.",
   "options": [
    {
     "t": "Bar 1",
     "why": "Bar 1 has a clap on beat 1, but you hear only a click there."
    },
    {
     "t": "Bar 2",
     "ok": true,
     "why": "You hear silence on 1 and then three claps."
    },
    {
     "t": "Bar 3",
     "why": "In Bar 3, the silence is on beat 4, but you hear it at the start."
    },
    {
     "t": "Bar 4",
     "why": "Bar 4 has two claps, but you hear three."
    }
   ]
  },
  {
   "id": "m1u2-q18",
   "lesson": "m1u2-l3",
   "level": 3,
   "q": "You **clap** a bar with two half notes. Then you clap a bar with quarter note, rest, quarter note, rest. Why do they sound the same?",
   "options": [
    {
     "t": "Rests don’t have a length",
     "why": "Rests do have a length. Each quarter rest here lasts one beat."
    },
    {
     "t": "A clap can’t be held",
     "ok": true,
     "why": "In both bars, you clap on 1 and 3. You’d need a held sound to hear where a note stops."
    },
    {
     "t": "The second bar is shorter",
     "why": "Both bars have 4 beats. The first has 2 + 2, and the second has 1 + 1 + 1 + 1."
    },
    {
     "t": "Half notes and quarter notes last equally long",
     "why": "A half note lasts twice as long as a quarter note. You’d hear that with a held sound."
    }
   ]
  },
  {
   "id": "m1u2-q19",
   "lesson": "m1u2-l4",
   "level": 1,
   "q": "A quarter note is one beat. How long is an **eighth note**?",
   "options": [
    {
     "t": "Eight beats",
     "why": "It takes eight of them to fill a whole note, so one of them is very short."
    },
    {
     "t": "A quarter of a beat",
     "why": "If an eighth note were a quarter of a beat, four would fit into one beat. But there’s only room for two."
    },
    {
     "t": "Half a beat",
     "ok": true,
     "why": "Two eighth notes share one beat, so each one gets half."
    },
    {
     "t": "One beat",
     "why": "A quarter note lasts one beat, but an eighth note is shorter."
    }
   ]
  },
  {
   "id": "m1u2-q20",
   "lesson": "m1u2-l4",
   "level": 1,
   "q": "You count “1 and 2 and”. Where does each **“and”** fall?",
   "options": [
    {
     "t": "On the beat",
     "why": "The numbers fall on the beats, so the “and” must be somewhere else."
    },
    {
     "t": "Just before the next number",
     "why": "If the “and” came so late, the two notes wouldn’t be even."
    },
    {
     "t": "Anywhere you like",
     "why": "The “and” always has the same place, right in the middle."
    },
    {
     "t": "Halfway between two beats",
     "ok": true,
     "why": "The “and” divides the beat into two equal parts."
    }
   ]
  },
  {
   "id": "m1u2-q21",
   "lesson": "m1u2-l4",
   "level": 2,
   "q": "How many beats are in this group of notes?",
   "score": "M:none\nL:1/4\nK:C clef=perc stafflines=1\nB/B/ B B|]",
   "scoreAlt": "Two filled ovals joined by a beam, and two filled ovals with plain stems.",
   "options": [
    {
     "t": "4",
     "why": "There are four notes, but two of them last only half a beat."
    },
    {
     "t": "3",
     "ok": true,
     "why": "The two eighth notes last ½ beat each and the quarter notes last 1 each, so ½ + ½ + 1 + 1 = 3 beats."
    },
    {
     "t": "2",
     "why": "The two quarter notes are already 2 beats. Now add the pair of eighth notes."
    },
    {
     "t": "5",
     "why": "The four notes last ½, ½, 1 and 1 beats, and that’s less than 5."
    }
   ]
  },
  {
   "id": "m1u2-q22",
   "lesson": "m1u2-l4",
   "level": 2,
   "q": "What’s the difference between two eighth notes with **flags** and two with a **beam**?",
   "options": [
    {
     "t": "The beamed ones are quicker",
     "why": "One beam and one flag mean the same length, so the notes are equally quick."
    },
    {
     "t": "The beamed ones are louder",
     "why": "A beam doesn’t tell you how loud the notes are."
    },
    {
     "t": "Only the look",
     "ok": true,
     "why": "They look different, but they last just as long and sound the same."
    },
    {
     "t": "The flagged ones have a gap between them",
     "why": "A flag doesn’t mean a gap. If there’s a gap, you see a rest."
    }
   ]
  },
  {
   "id": "m1u2-q23",
   "lesson": "m1u2-l4",
   "level": 3,
   "q": "Listen: four clicks, and then one bar. Which bar is it?",
   "fixed": true,
   "hear": [
    {
     "t": "Listen",
     "bpm": 72,
     "tracks": [
      {
       "voice": "click",
       "seq": [
        [
         "high",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "high",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ]
       ]
      },
      {
       "voice": "drum",
       "seq": [
        [
         null,
         4
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         1
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         1
        ]
       ]
      }
     ]
    }
   ],
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B/B/ B B/B/ B|\"^Bar 2\"B B/B/ B B/B/|\"^Bar 3\"B/B/ B B B|\"^Bar 4\"B/B/B/B/ B B|]",
   "scoreAlt": "Bar 1: two eighth notes, a quarter note, two eighth notes, a quarter note. Bar 2: a quarter note, two eighth notes, a quarter note, two eighth notes. Bar 3: two eighth notes, three quarter notes. Bar 4: four eighth notes, two quarter notes.",
   "options": [
    {
     "t": "Bar 1",
     "ok": true,
     "why": "You hear two quick notes, a clap, two quick notes and a clap, so the eighth notes are on beats 1 and 3."
    },
    {
     "t": "Bar 2",
     "why": "Bar 2 has its quick notes on beats 2 and 4, but you hear quick notes at the very start."
    },
    {
     "t": "Bar 3",
     "why": "Bar 3 has only one quick pair, but you hear two."
    },
    {
     "t": "Bar 4",
     "why": "In Bar 4, the first four notes are all quick, but you hear a plain clap after the first pair."
    }
   ]
  },
  {
   "id": "m1u2-q24",
   "lesson": "m1u2-l4",
   "level": 3,
   "q": "A bar of four beats has **six** notes, only quarter and eighth notes, and no rests. How many are eighth notes?",
   "options": [
    {
     "t": "4",
     "ok": true,
     "why": "Four eighth notes are 4 × ½ = 2 beats, and the 2 quarter notes are 2 more. 2 + 2 = 4."
    },
    {
     "t": "2",
     "why": "Two eighth notes are 2 × ½ = 1 beat, and the 4 quarter notes are 4. That’s 5 beats in all."
    },
    {
     "t": "3",
     "why": "Three eighth notes are 3 × ½ = 1½ beats, and the 3 quarter notes are 3. That’s 4½ beats in all."
    },
    {
     "t": "6",
     "why": "Six eighth notes are only 6 × ½ = 3 beats, so the bar isn’t full."
    }
   ]
  },
  {
   "id": "m1u2-q25",
   "lesson": "m1u2-l5",
   "level": 1,
   "q": "What does the **top** number of a time signature tell you?",
   "options": [
    {
     "t": "Which note is one beat",
     "why": "The bottom number tells you which note is one beat."
    },
    {
     "t": "How fast to play",
     "why": "The tempo tells you how fast to play, not the time signature."
    },
    {
     "t": "How many beats are in a bar",
     "ok": true,
     "why": "In 3/4, for example, the 3 means three beats in a bar."
    },
    {
     "t": "How many bars the piece has",
     "why": "To find out how many bars there are, you have to count them."
    }
   ]
  },
  {
   "id": "m1u2-q26",
   "lesson": "m1u2-l5",
   "level": 1,
   "q": "What’s a **bar line**?",
   "options": [
    {
     "t": "The line that joins eighth notes",
     "why": "The line that joins eighth notes is called a beam."
    },
    {
     "t": "The line on the side of a note",
     "why": "The line on the side of a note is called a stem."
    },
    {
     "t": "A sign that tells you to stop",
     "why": "You don’t stop at a bar line. You play straight through it, without a gap."
    },
    {
     "t": "An upright line between two bars",
     "ok": true,
     "why": "The bar line shows you where one group of beats ends and the next one begins."
    }
   ]
  },
  {
   "id": "m1u2-q27",
   "lesson": "m1u2-l5",
   "level": 2,
   "q": "Add up this bar. Which time signature fits?",
   "score": "M:none\nL:1/4\nK:C clef=perc stafflines=1\nB B/B/ B|]",
   "scoreAlt": "A filled oval with a stem, two filled ovals joined by a beam, and a filled oval with a stem.",
   "options": [
    {
     "t": "3/4",
     "ok": true,
     "why": "The bar has 1 + ½ + ½ + 1 = 3 quarter-note beats."
    },
    {
     "t": "4/4",
     "why": "There are four notes, but they last only three beats."
    },
    {
     "t": "2/4",
     "why": "The two quarter notes alone make 2 beats, and the eighth notes add one more."
    },
    {
     "t": "5/4",
     "why": "1 + ½ + ½ + 1 is less than 5, so there aren’t enough beats for 5/4."
    }
   ]
  },
  {
   "id": "m1u2-q28",
   "lesson": "m1u2-l5",
   "level": 2,
   "q": "Which single note fills a whole bar of **2/4**?",
   "options": [
    {
     "t": "Whole note",
     "why": "A whole note lasts four beats, so it’s too long for this bar."
    },
    {
     "t": "Half note",
     "ok": true,
     "why": "A half note lasts two quarter-note beats, and a bar of 2/4 has two."
    },
    {
     "t": "Quarter note",
     "why": "A quarter note fills only one of the two beats."
    },
    {
     "t": "Eighth note",
     "why": "An eighth note is only half a beat, so it’s much too short."
    }
   ]
  },
  {
   "id": "m1u2-q29",
   "lesson": "m1u2-l5",
   "level": 3,
   "q": "Two friends clap the same steady music. One writes it in **2/4**, and the other in **4/4**. Who’s right?",
   "options": [
    {
     "t": "Only 2/4 can be right",
     "why": "Two groups of two make a group of four, so 4/4 can work too."
    },
    {
     "t": "Only 4/4 can be right",
     "why": "4/4 is common, but you can write a march in 2/4 just as well."
    },
    {
     "t": "Neither: it must be 3/4",
     "why": "With groups of three, the heavy beats would be in other places."
    },
    {
     "t": "Both can be",
     "ok": true,
     "why": "Two bars of 2/4 can sound the same as one bar of 4/4."
    }
   ]
  },
  {
   "id": "m1u2-q30",
   "lesson": "m1u2-l5",
   "level": 3,
   "q": "A bar in **3/4** starts with a quarter rest and two eighth notes. What could complete it?",
   "options": [
    {
     "t": "One quarter note",
     "ok": true,
     "why": "The bar has 1 + ½ + ½ = 2 beats so far, so one beat is missing."
    },
    {
     "t": "Nothing: it’s full",
     "why": "The rest and the two eighth notes make only 2 beats, so the bar isn’t full."
    },
    {
     "t": "One half note",
     "why": "With a half note, the bar would have 4 beats, and that’s too many."
    },
    {
     "t": "Two quarter notes",
     "why": "With two quarter notes, the bar would have 4 beats, and that’s one too many."
    }
   ]
  },
  {
   "id": "m1u2-q31",
   "lesson": "m1u2-l6",
   "level": 1,
   "q": "What does a **dot** after a note do?",
   "options": [
    {
     "t": "Doubles its length",
     "why": "A dot doesn’t add the whole length again. It adds less than that."
    },
    {
     "t": "Adds half of its length",
     "ok": true,
     "why": "A half note of 2 beats, for example, lasts 3 beats with a dot."
    },
    {
     "t": "Makes it short and sharp",
     "why": "A dot *above* or *below* a note makes it short and sharp. This one is beside the note."
    },
    {
     "t": "Adds exactly one beat",
     "why": "The dot adds one beat only to a half note. A quarter note gets only half a beat more."
    }
   ]
  },
  {
   "id": "m1u2-q32",
   "lesson": "m1u2-l6",
   "level": 1,
   "q": "Two notes of the same pitch are joined by a **tie**. What do you do?",
   "options": [
    {
     "t": "Play both notes quickly",
     "why": "The tie joins the two notes, so you don’t play the second one again."
    },
    {
     "t": "Play only the second",
     "why": "You start on the first note, not on the second."
    },
    {
     "t": "Play once, and hold",
     "ok": true,
     "why": "The two lengths become one long sound."
    },
    {
     "t": "Leave a gap between them",
     "why": "With a tie, there’s no gap at all between the notes."
    }
   ]
  },
  {
   "id": "m1u2-q33",
   "lesson": "m1u2-l6",
   "level": 2,
   "q": "How long is a **dotted quarter note**, if a quarter note is one beat?",
   "options": [
    {
     "t": "1½ beats",
     "ok": true,
     "why": "The quarter note is 1 beat and the dot adds half of that, so 1 + ½ = 1½."
    },
    {
     "t": "2 beats",
     "why": "A half note lasts 2 beats, but a dotted quarter note is shorter."
    },
    {
     "t": "1¼ beats",
     "why": "You added a quarter of the note’s length, but the dot adds half."
    },
    {
     "t": "3 beats",
     "why": "A dotted half note lasts 3 beats, but this is a quarter note."
    }
   ]
  },
  {
   "id": "m1u2-q34",
   "lesson": "m1u2-l6",
   "level": 2,
   "q": "How many sounds do you hear in this bar?",
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB B-B B|]",
   "scoreAlt": "Four filled ovals with stems. A curve joins the second and the third.",
   "options": [
    {
     "t": "4",
     "why": "You counted four notes, but the curve joins two of them."
    },
    {
     "t": "3",
     "ok": true,
     "why": "There are four notes, but two of them are tied into one sound."
    },
    {
     "t": "2",
     "why": "Only one pair is tied. The other two notes have their own sounds."
    },
    {
     "t": "5",
     "why": "There are only four notes in the bar, so there can’t be five sounds."
    }
   ]
  },
  {
   "id": "m1u2-q35",
   "lesson": "m1u2-l6",
   "level": 3,
   "q": "Listen: four clicks, and then one bar. Which bar is it?",
   "fixed": true,
   "hear": [
    {
     "t": "Listen",
     "bpm": 69,
     "tracks": [
      {
       "voice": "click",
       "seq": [
        [
         "high",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "high",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ]
       ]
      },
      {
       "voice": "drum",
       "seq": [
        [
         null,
         4
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         1
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         2
        ]
       ]
      }
     ]
    }
   ],
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B B B B|\"^Bar 2\"B3/ B/ B B|\"^Bar 3\"B/ B B/ B2|\"^Bar 4\"B/B/ B B2|]",
   "scoreAlt": "Bar 1: four quarter notes. Bar 2: a dotted quarter note, an eighth note, two quarter notes. Bar 3: an eighth note, a quarter note, an eighth note, a half note. Bar 4: two eighth notes, a quarter note, a half note.",
   "options": [
    {
     "t": "Bar 1",
     "why": "Bar 1 has a clap on every beat and none between them."
    },
    {
     "t": "Bar 2",
     "why": "In Bar 2, nothing comes between beats 1 and 2, but you hear a quick clap there."
    },
    {
     "t": "Bar 3",
     "ok": true,
     "why": "The second and third claps come between the beats, and you hear only the click on 2."
    },
    {
     "t": "Bar 4",
     "why": "In Bar 4, there’s a clap on beat 2, but you hear only the click there."
    }
   ]
  },
  {
   "id": "m1u2-q36",
   "lesson": "m1u2-l6",
   "level": 3,
   "q": "A bar in **4/4** starts with a dotted quarter note and an eighth note. How many beats are **left**?",
   "options": [
    {
     "t": "1",
     "why": "If one beat were left, the first two notes would last 3 beats. They last only 2."
    },
    {
     "t": "2½",
     "why": "You may have forgotten the extra half beat from the dot. The two notes last 1½ + ½ = 2 beats."
    },
    {
     "t": "3",
     "why": "If 3 beats were left, the two notes would last only one beat. Together they last 2."
    },
    {
     "t": "2",
     "ok": true,
     "why": "The two notes last 1½ + ½ = 2 beats, so 4 − 2 = 2 beats are left."
    }
   ]
  },
  {
   "id": "m1u2-q37",
   "lesson": "m1u2-l7",
   "level": 1,
   "q": "You get lost while you play with others. What’s a good habit?",
   "options": [
    {
     "t": "Go back to the first bar at once, alone",
     "why": "The others have already played on, so you wouldn’t be together."
    },
    {
     "t": "Keep counting, and join at the next “1”",
     "ok": true,
     "why": "The beat goes on, and beat 1 is the easiest place to join in again."
    },
    {
     "t": "Tap faster until you catch up",
     "why": "If you tap faster, you lose the beat as well."
    },
    {
     "t": "Ask everyone to stop",
     "why": "If you miss one bar, the music can still go on. Stopping everyone would be much worse."
    }
   ]
  },
  {
   "id": "m1u2-q38",
   "lesson": "m1u2-l7",
   "level": 1,
   "q": "What should you look at **first** in a new rhythm?",
   "options": [
    {
     "t": "The last note",
     "why": "You’ll need the last note at the end, but it doesn’t tell you how to count."
    },
    {
     "t": "The number of pages",
     "why": "You need to know about the pages when you turn them, but they don’t help you with the beat."
    },
    {
     "t": "The time signature",
     "ok": true,
     "why": "The time signature tells you how to count every bar."
    },
    {
     "t": "The highest note",
     "why": "When a rhythm is written on one line, there are no high or low notes."
    }
   ]
  },
  {
   "id": "m1u2-q39",
   "lesson": "m1u2-l7",
   "level": 2,
   "q": "How many **taps** does this bar need?",
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB2 B z|]",
   "scoreAlt": "A hollow oval with a stem, a filled oval with a stem, and a tall curly sign.",
   "options": [
    {
     "t": "3",
     "why": "One of the three signs is a rest, and you don’t tap on it."
    },
    {
     "t": "4",
     "why": "The bar has 4 beats, but you don’t tap on every beat."
    },
    {
     "t": "1",
     "why": "The bar has more than one note. There’s a half note and a quarter note."
    },
    {
     "t": "2",
     "ok": true,
     "why": "You tap once for the half note and once for the quarter note. The rest is silent."
    }
   ]
  },
  {
   "id": "m1u2-q40",
   "lesson": "m1u2-l7",
   "level": 2,
   "q": "Bars 5 and 6 are exactly like bars 1 and 2. How does this help you?",
   "options": [
    {
     "t": "There’s less to learn",
     "ok": true,
     "why": "When you get to bars 5 and 6, you already know them."
    },
    {
     "t": "You can leave them out",
     "why": "The bars are part of the music, so you still have to play them."
    },
    {
     "t": "You can play them faster",
     "why": "The tempo stays the same through the whole piece."
    },
    {
     "t": "You don’t need to count them",
     "why": "You have to count every bar, even the ones you know."
    }
   ]
  },
  {
   "id": "m1u2-q41",
   "lesson": "m1u2-l7",
   "level": 3,
   "q": "You play bars 1–2 well, and bars 3–4 well, but you always stumble between them. What should you practice?",
   "options": [
    {
     "t": "Bar 1, many more times",
     "why": "You already play bar 1 well, so more practice there won’t help."
    },
    {
     "t": "Bars 5 to 8",
     "why": "Bars 5 to 8 won’t help you with the place where you stumble."
    },
    {
     "t": "Bar 2 into bar 3",
     "ok": true,
     "why": "You stumble where the two bars meet, so practice from one into the other."
    },
    {
     "t": "All of it, but faster",
     "why": "If you play faster, you’ll stumble there even more."
    }
   ]
  },
  {
   "id": "m1u2-q42",
   "lesson": "m1u2-l7",
   "level": 3,
   "q": "A rhythm in **4/4** has 8 bars, and you play it at **96 bpm**. How long does it take?",
   "options": [
    {
     "t": "5 seconds",
     "why": "In 5 seconds, you play only 8 beats at this tempo. But there are 8 bars with 4 beats each."
    },
    {
     "t": "32 seconds",
     "why": "32 seconds would be right at 60 bpm, with one beat every second."
    },
    {
     "t": "3 minutes",
     "why": "You divided 96 by 32. Do it the other way around, and divide the beats by the tempo."
    },
    {
     "t": "20 seconds",
     "ok": true,
     "why": "The rhythm has 8 × 4 = 32 beats, and 32 ÷ 96 = ⅓ of a minute. That’s 20 seconds."
    }
   ]
  }
 ],
 "checkpoint": [
  "m1u2-q01",
  "m1u2-q05",
  "m1u2-q08",
  "m1u2-q11",
  "m1u2-q14",
  "m1u2-q16",
  "m1u2-q19",
  "m1u2-q24",
  "m1u2-q28",
  "m1u2-q30",
  "m1u2-q33",
  "m1u2-q41"
 ],
 "cpBank": [
  {
   "id": "m1u2-cp01",
   "lesson": "m1u2-l1",
   "level": 1,
   "q": "One song is played at 70 bpm, and another at 140 bpm. Which has the **longer** beats?",
   "options": [
    {
     "t": "The song at 140 bpm",
     "why": "The beats at 140 bpm are only half as long as the others."
    },
    {
     "t": "The song at 70 bpm",
     "ok": true,
     "why": "If there are fewer beats in a minute, each one lasts longer."
    },
    {
     "t": "Both are the same",
     "why": "One song has twice as many beats in a minute, so its beats are half as long."
    },
    {
     "t": "Only the louder one",
     "why": "A beat lasts just as long whether the music is loud or soft."
    }
   ]
  },
  {
   "id": "m1u2-cp02",
   "lesson": "m1u2-l1",
   "level": 3,
   "q": "At **80 bpm**, how many beats pass in **45 seconds**?",
   "options": [
    {
     "t": "80",
     "why": "80 beats pass in a whole minute, but 45 seconds is less than that."
    },
    {
     "t": "45",
     "why": "45 beats would be right at 60 bpm, with one beat every second."
    },
    {
     "t": "60",
     "ok": true,
     "why": "45 seconds is ¾ of a minute, and ¾ of 80 is 60."
    },
    {
     "t": "36",
     "why": "You multiplied 80 by 0.45. A minute has 60 seconds, not 100."
    }
   ]
  },
  {
   "id": "m1u2-cp03",
   "lesson": "m1u2-l2",
   "level": 1,
   "q": "Which description fits a **half note**?",
   "options": [
    {
     "t": "A filled oval with a stem",
     "why": "A filled oval with a stem is a quarter note."
    },
    {
     "t": "A hollow oval on its own",
     "why": "A hollow oval on its own is a whole note."
    },
    {
     "t": "A filled oval with a flag",
     "why": "A filled oval with a flag is an eighth note."
    },
    {
     "t": "A hollow oval with a stem",
     "ok": true,
     "why": "A half note looks like this, and it lasts two quarter-note beats."
    }
   ]
  },
  {
   "id": "m1u2-cp04",
   "lesson": "m1u2-l2",
   "level": 2,
   "q": "How many beats do these notes last together? (A quarter note is one beat.)",
   "score": "M:none\nL:1/4\nK:C clef=perc stafflines=1\nB2 B B4|]",
   "scoreAlt": "A hollow oval with a stem, a filled oval with a stem, and a hollow oval without a stem.",
   "options": [
    {
     "t": "7",
     "ok": true,
     "why": "The notes last 2, 1 and 4 beats, so 2 + 1 + 4 = 7."
    },
    {
     "t": "5",
     "why": "You may have read the last note as a half note. It has no stem, so it lasts 4 beats."
    },
    {
     "t": "6",
     "why": "Look at the first note again. It’s hollow and has a stem, so it lasts 2 beats."
    },
    {
     "t": "3",
     "why": "You counted the notes, but you need to count the beats."
    }
   ]
  },
  {
   "id": "m1u2-cp05",
   "lesson": "m1u2-l3",
   "level": 1,
   "q": "Which sign **hangs under** the line and means four beats of silence?",
   "options": [
    {
     "t": "Half rest",
     "why": "The block of the half rest is on top of the line, and it lasts two beats."
    },
    {
     "t": "Quarter rest",
     "why": "The quarter rest is a tall, curly sign, and it lasts one beat."
    },
    {
     "t": "Whole rest",
     "ok": true,
     "why": "The whole rest is the block that hangs below the line."
    },
    {
     "t": "Eighth rest",
     "why": "The eighth rest looks like a small 7, and it lasts half a beat."
    }
   ]
  },
  {
   "id": "m1u2-cp06",
   "lesson": "m1u2-l3",
   "level": 2,
   "q": "Listen: four clicks, then one bar with soft clicks under it. Which bar do you hear?",
   "fixed": true,
   "hear": [
    {
     "t": "Listen",
     "bpm": 84,
     "tracks": [
      {
       "voice": "click",
       "seq": [
        [
         "high",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "high",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ]
       ]
      },
      {
       "voice": "drum",
       "seq": [
        [
         null,
         4
        ],
        [
         "clap",
         1
        ],
        [
         null,
         1
        ],
        [
         "clap",
         1
        ],
        [
         "clap",
         1
        ]
       ]
      }
     ]
    }
   ],
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B z B B|\"^Bar 2\"B B z B|\"^Bar 3\"z B B B|\"^Bar 4\"B B B B|]",
   "scoreAlt": "Bar 1: a quarter note, a quarter rest, two quarter notes. Bar 2: two quarter notes, a quarter rest, a quarter note. Bar 3: a quarter rest, three quarter notes. Bar 4: four quarter notes.",
   "options": [
    {
     "t": "Bar 1",
     "ok": true,
     "why": "You hear a clap, a silence and then two more claps, so the rest is on beat 2."
    },
    {
     "t": "Bar 2",
     "why": "In Bar 2, the silence is on beat 3, but you hear a clap there."
    },
    {
     "t": "Bar 3",
     "why": "Bar 3 starts with silence, but you hear a clap on beat 1."
    },
    {
     "t": "Bar 4",
     "why": "Bar 4 has no rest at all, but you hear a silence."
    }
   ]
  },
  {
   "id": "m1u2-cp07",
   "lesson": "m1u2-l4",
   "level": 2,
   "q": "How do you count a bar with **two eighths, quarter, quarter, two eighths**?",
   "options": [
    {
     "t": "1 and 2, 3, 4 and",
     "ok": true,
     "why": "The bar starts and ends with a pair of eighth notes, so they’re on beats 1 and 4."
    },
    {
     "t": "1, 2 and 3 and 4",
     "why": "If you count like this, the pairs are on beats 2 and 3."
    },
    {
     "t": "1 and 2 and 3, 4",
     "why": "If you count like this, the pairs are on beats 1 and 2."
    },
    {
     "t": "1, 2, 3, 4 and 5 and",
     "why": "A bar of four beats has no beat 5."
    }
   ]
  },
  {
   "id": "m1u2-cp08",
   "lesson": "m1u2-l4",
   "level": 3,
   "q": "Listen: four clicks, and then one bar. Which bar do you hear?",
   "fixed": true,
   "hear": [
    {
     "t": "Listen",
     "bpm": 72,
     "tracks": [
      {
       "voice": "click",
       "seq": [
        [
         "high",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "low",
         1,
         1
        ],
        [
         "high",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ],
        [
         "low",
         1,
         0.4
        ]
       ]
      },
      {
       "voice": "drum",
       "seq": [
        [
         null,
         4
        ],
        [
         "clap",
         1
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         0.5
        ],
        [
         "clap",
         1
        ]
       ]
      }
     ]
    }
   ],
   "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"^Bar 1\"B/B/ B B B|\"^Bar 2\"B B/B/ B/B/ B|\"^Bar 3\"B/B/ B/B/ B B|\"^Bar 4\"B B B/B/ B/B/|]",
   "scoreAlt": "Bar 1: two eighth notes, three quarter notes. Bar 2: a quarter note, four eighth notes, a quarter note. Bar 3: four eighth notes, two quarter notes. Bar 4: two quarter notes, four eighth notes.",
   "options": [
    {
     "t": "Bar 1",
     "why": "Bar 1 has a quick pair only on beat 1, but you hear quick notes on two beats."
    },
    {
     "t": "Bar 2",
     "ok": true,
     "why": "You hear a clap, two quick pairs and a clap, so the eighth notes are on beats 2 and 3."
    },
    {
     "t": "Bar 3",
     "why": "Bar 3 starts with quick notes, but you hear a plain clap first."
    },
    {
     "t": "Bar 4",
     "why": "In Bar 4, the quick notes are on beats 3 and 4, but you hear them sooner."
    }
   ]
  },
  {
   "id": "m1u2-cp09",
   "lesson": "m1u2-l5",
   "level": 1,
   "q": "In **3/4**, what does the **4** mean?",
   "options": [
    {
     "t": "There are four beats in a bar",
     "why": "The top number tells you how many beats there are, and here it’s three."
    },
    {
     "t": "Play it four times",
     "why": "When you should repeat something, you see a repeat sign."
    },
    {
     "t": "There are four bars",
     "why": "To find out how many bars there are, you count them on the page."
    },
    {
     "t": "A quarter note is one beat",
     "ok": true,
     "why": "The 4 stands for a quarter note, because four quarter notes make a whole note."
    }
   ]
  },
  {
   "id": "m1u2-cp10",
   "lesson": "m1u2-l5",
   "level": 2,
   "q": "A bar in **3/4** has a half note. What else could be in it?",
   "options": [
    {
     "t": "Two eighth notes",
     "ok": true,
     "why": "The half note lasts 2 beats and each eighth note lasts ½, so 2 + ½ + ½ = 3."
    },
    {
     "t": "Another half note",
     "why": "Two half notes last 2 + 2 = 4 beats, and that’s one too many."
    },
    {
     "t": "Two quarter notes",
     "why": "The bar would have 2 + 1 + 1 = 4 beats, and that’s one too many."
    },
    {
     "t": "One eighth note, and that’s all",
     "why": "The bar would have only 2 + ½ = 2½ beats, so it isn’t full."
    }
   ]
  },
  {
   "id": "m1u2-cp11",
   "lesson": "m1u2-l6",
   "level": 3,
   "q": "Which one sounds **exactly like** a dotted half note?",
   "options": [
    {
     "t": "A half note and a quarter note, without a tie",
     "why": "These last 3 beats too, but you hear two sounds."
    },
    {
     "t": "A half note tied to a quarter note",
     "ok": true,
     "why": "The tie makes one sound of 2 + 1 = 3 beats, and a dotted half note lasts just as long."
    },
    {
     "t": "A half note tied to a half note",
     "why": "Two half notes last 4 beats together, and that’s too long."
    },
    {
     "t": "A half note tied to an eighth note",
     "why": "The two notes last only 2½ beats together, and that’s too short."
    }
   ]
  },
  {
   "id": "m1u2-cp12",
   "lesson": "m1u2-l7",
   "level": 2,
   "q": "You keep making the same mistake in bar 7 of a rhythm. What’s the best next step?",
   "options": [
    {
     "t": "Start again from bar 1, every time",
     "why": "You’d practice bars 1 to 6 the most, and bar 7 the least."
    },
    {
     "t": "Play it all at a faster tempo",
     "why": "A hard place gets even harder when you play it faster."
    },
    {
     "t": "Tap bar 7 alone, slowly",
     "ok": true,
     "why": "First get bar 7 right on its own. Then join it to the bars before and after it."
    },
    {
     "t": "Leave bar 7 out from now on",
     "why": "You’d never learn bar 7, and the beat would jump."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "music-note-values",
   "title": "Notes and rests: how long each one lasts",
   "aka": [
    "note values",
    "whole note",
    "half note",
    "quarter note",
    "eighth note",
    "rests",
    "crotchet",
    "minim",
    "quaver",
    "semibreve"
   ],
   "tags": [
    "music",
    "rhythm"
   ],
   "checked": "2026-12-23",
   "summary": "The shapes of the most common notes and rests, and their lengths in beats.",
   "related": ["music-counting-rhythm","music-time-signatures","music-ways-to-write-music"],
   "levels": {
    "starter": [
     "The shape of a note tells you its length. When a quarter note is one beat:",
     {
      "table": [
       [
        "Note",
        "Beats",
        "Shape"
       ],
       [
        "Whole note",
        "4",
        "Hollow, no stem"
       ],
       [
        "Half note",
        "2",
        "Hollow, with a stem"
       ],
       [
        "Quarter note",
        "1",
        "Filled, with a stem"
       ],
       [
        "Eighth note",
        "½",
        "Filled, with a flag or a beam"
       ]
      ]
     },
     {
      "key": "Each note in the list lasts half as long as the one above it."
     }
    ],
    "builder": [
     {
      "score": "M:none\nL:1/4\nK:C clef=perc stafflines=1\n\"^1\"B4 z4|\"^2\"B2 z2|\"^3\"B z|\"^4\"B/ z/|]",
      "alt": "Four pairs of a note and its rest. 1: whole note and whole rest. 2: half note and half rest. 3: quarter note and quarter rest. 4: eighth note and eighth rest.",
      "play": false,
      "cap": "1: whole. 2: half. 3: quarter. 4: eighth. Each note is followed by the rest of the same length."
     },
     "**Rests:** the whole rest hangs under a line, and the half rest is on top of one. The quarter rest is tall and curly, and the eighth rest looks like a small 7.",
     "**[[music-dotted-note|Dot]]:** adds half of the note’s length. A dotted half note is 3 beats, and a dotted quarter note is 1½.",
     "**[[music-tie|Tie]]:** joins two notes of the same pitch into one sound."
    ],
    "pro": [
     "**British names:** semibreve (whole), minim (half), crotchet (quarter), quaver (eighth), semiquaver (sixteenth). Many other languages use fractions, like American English.",
     "**Smaller notes:** each extra flag or beam halves the length again. A sixteenth note has two flags, and a thirty-second note has three.",
     "**A silent bar** is usually written with a whole rest, also in 3/4 or 2/4. There it means “rest for the whole bar”, and not “four beats”.",
     "A second dot adds half of the first dot: a double-dotted half note is 2 + 1 + ½ = 3½ beats."
    ]
   }
  },
  {
   "id": "music-counting-rhythm",
   "title": "How to count a rhythm aloud",
   "aka": [
    "1 and 2 and",
    "counting",
    "ta ti-ti",
    "off the beat",
    "syncopation"
   ],
   "tags": [
    "music",
    "rhythm",
    "practice"
   ],
   "checked": "2026-12-23",
   "summary": "Turn any written rhythm into words that you can say, and then into sound.",
   "related": ["music-note-values","music-time-signatures","music-find-the-beat","music-cycles-layers"],
   "levels": {
    "starter": [
     "Say the beats as numbers, and the halves between them as “and”.",
     {
      "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B \"_2\"B/\"_&\"B/ \"_3\"B \"_4\"B/\"_&\"B/|\"_1\"B2 \"_3\"B \"_4\"B|]",
      "alt": "Bar 1: a quarter note, two eighth notes, a quarter note, two eighth notes. Bar 2: a half note, two quarter notes. The counts are under the notes.",
      "bpm": 72,
      "cap": "“1, 2 and 3, 4 and. 1 (2) 3, 4.”"
     },
     {
      "key": "Say it first. Then tap it."
     }
    ],
    "builder": [
     "**Long notes and rests:** keep counting. Whisper the beats where nothing new starts.",
     "**Dotted quarter + eighth:** “1, (2) **and**”. The second note comes after beat 2.",
     {
      "score": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\n\"_1\"B3/ \"_&\"B/ \"_3\"B \"_4\"B|\"_1\"B/ \"_&\"B \"_&\"B/ \"_3\"B2|]",
      "alt": "Bar 1: a dotted quarter note, an eighth note, two quarter notes. Bar 2: an eighth note, a quarter note, an eighth note, a half note. The counts are under the notes.",
      "bpm": 69,
      "cap": "Bar 1: dotted quarter note. Bar 2: off the beat."
     },
     "**[[music-syncopation|Syncopation]]:** weight comes where you don’t expect it, often on an “and”. Keep your foot on the beat.",
     "**Lost?** Keep counting, and come back in on the next “1”."
    ],
    "pro": [
     "**Sixteenth notes** cut a beat into four. Many people count them “1 e and a, 2 e and a”.",
     "**Triplets** cut a beat into three equal parts, often counted “1 and a” or “tri-pl-et”.",
     "**Swing:** in much jazz, two eighth notes are written as equals but played long-short. How long and how short depends on the tempo and the style, so listen.",
     "**Other systems:** “ta” and “ti-ti” are used in many schools, and *takadimi* in some colleges. All of them do the same job: they give each part of the beat its own sound."
    ]
   }
  },
  {
   "id": "music-time-signatures",
   "title": "Bars and time signatures: 2/4, 3/4, 4/4",
   "aka": [
    "measure",
    "bar line",
    "meter",
    "common time",
    "waltz time"
   ],
   "tags": [
    "music",
    "rhythm"
   ],
   "checked": "2026-12-23",
   "summary": "What the two numbers at the start of a piece mean.",
   "related": ["music-note-values","music-tempo-words","music-cycles-layers"],
   "levels": {
    "starter": [
     {
      "key": "Top number: how many beats are in a bar. Bottom number: which note is one beat (4 = quarter note)."
     },
     "2/4 has two beats in a bar, 3/4 has three, and 4/4 has four.",
     "The numbers say nothing about speed. That’s the job of the [[music-tempo|tempo]]."
    ],
    "builder": [
     {
      "table": [
       [
        "Sign",
        "Beats in a bar",
        "Often found in"
       ],
       [
        "2/4",
        "2",
        "Marches, polkas"
       ],
       [
        "3/4",
        "3",
        "Waltzes, many lullabies"
       ],
       [
        "4/4 or C",
        "4",
        "Pop, rock and much more"
       ]
      ]
     },
     "**Check a bar:** its notes and rests add up to the top number.",
     "**Pickup:** a short first bar, because the tune starts before beat 1.",
     "**2/4 or 4/4?** They can sound the same. The writer chooses what’s clearer."
    ],
    "pro": [
     "**The bottom number** can also be 2 (half note) or 8 (eighth note). In 6/8 there are six eighth notes in a bar, but people usually feel **two** big beats of three.",
     "**The C for 4/4** doesn’t come from the word “common”. It goes back to an old sign: a circle for groups of three, and a broken circle for groups of two.",
     "**Uneven bars:** 5/8 and 7/8 mix short and long beats, as in many dances from Bulgaria and its neighbors.",
     "Not all music has bars. Some is free, and some is organized in long cycles with their own names and rules."
    ]
   }
  },
  {
   "id": "music-tempo-words",
   "title": "Tempo: words, numbers and the metronome",
   "aka": [
    "bpm",
    "beats per minute",
    "allegro",
    "andante",
    "adagio",
    "metronome"
   ],
   "tags": [
    "music",
    "rhythm"
   ],
   "checked": "2026-12-23",
   "summary": "How fast the beat goes, in numbers and in words.",
   "related": ["music-counting-rhythm","music-find-the-beat"],
   "levels": {
    "starter": [
     "**Tempo** is the speed of the beat. It’s measured in beats per minute (bpm).",
     {
      "key": "60 bpm is one beat each second. 120 bpm is two."
     },
     "Practice slowly first. Go up a little when it’s right."
    ],
    "builder": [
     {
      "table": [
       [
        "Word",
        "Meaning"
       ],
       [
        "Largo",
        "Very slow and broad"
       ],
       [
        "Adagio",
        "Slow"
       ],
       [
        "Andante",
        "At a walking pace"
       ],
       [
        "Moderato",
        "Medium"
       ],
       [
        "Allegro",
        "Fast and lively"
       ],
       [
        "Presto",
        "Very fast"
       ]
      ]
     },
     "**Length of one beat in seconds:** 60 ÷ bpm. At 80 bpm, that’s 0.75 seconds.",
     "**Find the tempo of a song:** count the beats for 15 seconds, and multiply by 4."
    ],
    "pro": [
     "The words are older than the numbers, so their ranges overlap, and no list is official.",
     "**The metronome** became well known in the 1810s through Johann Maelzel. He improved a pendulum system by Dietrich Winkel of Amsterdam. The letters “M.M.” in old scores stand for “Maelzel’s metronome”.",
     "**Changes:** *ritardando* (rit.) means slowing down, *accelerando* (accel.) speeding up, and *a tempo* back to the first speed. *Rubato* is a flexible beat that gives and takes time."
    ]
   }
  }
 ],
 "terms": [
  {
   "id": "music-tempo",
   "term": "Tempo",
   "def": "The speed of the beat, often measured in beats per minute (bpm).",
   "codex": "music-tempo-words"
  },
  {
   "id": "music-whole-note",
   "term": "Whole note",
   "def": "A hollow note without a stem. It lasts as long as four quarter notes. British English: semibreve.",
   "codex": "music-note-values"
  },
  {
   "id": "music-half-note",
   "term": "Half note",
   "def": "A hollow note with a stem. It lasts as long as two quarter notes. British English: minim.",
   "codex": "music-note-values"
  },
  {
   "id": "music-quarter-note",
   "term": "Quarter note",
   "def": "A filled note with a stem. It’s often one beat. British English: crotchet.",
   "codex": "music-note-values"
  },
  {
   "id": "music-eighth-note",
   "term": "Eighth note",
   "def": "A filled note with a flag, or joined to others by a beam. It lasts half as long as a quarter note. British English: quaver.",
   "codex": "music-note-values"
  },
  {
   "id": "music-rest",
   "term": "Rest",
   "def": "A sign for silence with an exact length. Each note has a rest of the same length.",
   "codex": "music-note-values"
  },
  {
   "id": "music-bar",
   "term": "Bar",
   "def": "A small group of beats in written music, between two upright lines. Also called a measure.",
   "codex": "music-time-signatures"
  },
  {
   "id": "music-time-signature",
   "term": "Time signature",
   "def": "Two numbers at the start of a piece. The top one says how many beats are in a bar, and the bottom one says which note is one beat.",
   "codex": "music-time-signatures"
  },
  {
   "id": "music-dotted-note",
   "term": "Dotted note",
   "def": "A note with a dot after it. The dot makes the note longer by half of its own length.",
   "codex": "music-note-values"
  },
  {
   "id": "music-tie",
   "term": "Tie",
   "def": "A curve that joins two notes of the same pitch into one longer sound.",
   "codex": "music-note-values"
  },
  {
   "id": "music-syncopation",
   "term": "Syncopation",
   "def": "Weight or accents where you don’t expect them, often between the beats.",
   "codex": "music-counting-rhythm"
  }
 ]
});
