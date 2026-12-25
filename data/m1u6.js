/* Music Foundations, Unit 6. Made by dev/music-track/build_m1u6.js */
ICA.addUnit({
 "id": "m1u6",
 "track": "m1",
 "n": 6,
 "title": "Music Around the World",
 "icon": "🪘",
 "blurb": "Meet some of the world’s great musical systems in their own words, and hear notes and rhythms that a piano can’t show you.",
 "goals": [
  "Hear and name several kinds of scales, tunings and rhythm cycles",
  "Tap an Ewe bell pattern, a clave and adi tala",
  "Say who a piece of music belongs to, and how to use it fairly"
 ],
 "lessons": [
  {
   "id": "m1u6-l1",
   "title": "Pentatonic scales in many places",
   "minutes": 45,
   "goals": [
    "Hear and play two very different five-note scales",
    "Say what “pentatonic” means, and what it doesn’t tell you",
    "Name five-note systems from several parts of the world in their own words",
    "Play a tune that uses only five notes"
   ],
   "hook": {
    "q": "Find a piano, or the one below. Play **only the black keys**, in any order. Why does it sound so much like a tune?",
    "options": [
     "Black keys are tuned more softly than white keys",
     "There are only five black keys in each octave, and no two of them are direct neighbors",
     "The black keys are all the same note"
    ],
    "answer": 1,
    "reveal": "**Five notes, and no close neighbors.** The sharpest clashes on a piano come from keys that are right next to each other. The black keys never are. Five-note scales are used on every inhabited continent, but they’re not all this one."
   },
   "learn": [
    {
     "h": "Start on the black keys",
     "body": [
      {
       "lead": "Try it now. Stay on the black keys, go slowly, and stop where it feels finished."
      },
      {
       "piano": {
        "from": "C4",
        "to": "B5",
        "say": "Black keys only. Wander up and down. Repeat a little shape that you like."
       },
       "cap": "You’re improvising: making music up as you go. There’s no wrong order."
      },
      "You’ve just used a **[[music-pentatonic|pentatonic scale]]**. *Penta* is Greek for “five”: a set of five notes in each [[music-octave|octave]].",
      "One thing to know from the start: “pentatonic” only **counts** the notes. It doesn’t say which five, how they’re tuned, or what a musician does with them. There are many kinds."
     ]
    },
    {
     "h": "Two sets of five",
     "body": [
      "Listen to these two. Both have five notes, and then the first one again, an octave higher.",
      {
       "hear": [
        {
         "t": "Scale 1",
         "seq": [
          [
           60,
           1
          ],
          [
           62,
           1
          ],
          [
           64,
           1
          ],
          [
           67,
           1
          ],
          [
           69,
           1
          ],
          [
           72,
           2
          ]
         ],
         "bpm": 100,
         "voice": "pluck",
         "say": "C, D, E, G, A, and C again. The steps are medium and large. There are no tiny steps."
        },
        {
         "t": "Scale 2",
         "seq": [
          [
           64,
           1
          ],
          [
           65,
           1
          ],
          [
           69,
           1
          ],
          [
           71,
           1
          ],
          [
           72,
           1
          ],
          [
           76,
           2
          ]
         ],
         "bpm": 100,
         "voice": "pluck",
         "say": "E, F, A, B, C, and E again. Two steps are tiny (E to F, and B to C), and two are wide."
        }
       ],
       "cap": "Rough sketches in computer tones, on piano tuning. Real players tune and bend these notes in their own ways."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 108\"><rect class=\"kw on\" x=\"2.0\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"35.6\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"69.2\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"102.8\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"136.4\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"170.0\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"203.6\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"237.2\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw\" x=\"270.8\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kw on\" x=\"304.4\" y=\"4\" width=\"33.6\" height=\"100\" rx=\"3\"/><rect class=\"kb\" x=\"22.8\" y=\"4\" width=\"19.5\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"62.5\" y=\"4\" width=\"19.5\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"122.6\" y=\"4\" width=\"19.5\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"160.3\" y=\"4\" width=\"19.5\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"197.9\" y=\"4\" width=\"19.5\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"258.0\" y=\"4\" width=\"19.5\" height=\"60.0\" rx=\"2\"/><rect class=\"kb\" x=\"297.7\" y=\"4\" width=\"19.5\" height=\"60.0\" rx=\"2\"/><text class=\"kt\" x=\"18.8\" y=\"95\" text-anchor=\"middle\">1</text><text class=\"kt\" x=\"52.4\" y=\"95\" text-anchor=\"middle\">1</text><text class=\"kt\" x=\"86.0\" y=\"95\" text-anchor=\"middle\">1 2</text><text class=\"kt\" x=\"119.6\" y=\"95\" text-anchor=\"middle\">2</text><text class=\"kt\" x=\"153.2\" y=\"95\" text-anchor=\"middle\">1</text><text class=\"kt\" x=\"186.8\" y=\"95\" text-anchor=\"middle\">1 2</text><text class=\"kt\" x=\"220.4\" y=\"95\" text-anchor=\"middle\">2</text><text class=\"kt\" x=\"254.0\" y=\"95\" text-anchor=\"middle\">1 2</text><text class=\"kt\" x=\"321.2\" y=\"95\" text-anchor=\"middle\">2</text></svg>",
       "alt": "Piano keys from C to the E an octave higher. Scale 1 is marked on C, D, E, G, A and the next C. Scale 2 is marked on E, F, A, B, the next C and the next E.",
       "cap": "Scale 1 starts on C. Scale 2 starts on the first E."
      },
      "The difference is in the **steps**. Scale 1 has no neighbors on the piano. Scale 2 has two pairs of them: E–F and B–C. Same count, another world of sound."
     ]
    },
    {
     "h": "China: five names, five starting points",
     "body": [
      "Chinese musicians have written about five notes for more than two thousand years. They’re called **gōng, shāng, jué, zhǐ, yǔ** (roughly *goong, shahng, joo-eh, jrr, yoo*). Any of the five can be the home note, and each choice gives a different mode, which is a different mood and path.",
      {
       "hear": [
        {
         "t": "Home on gōng",
         "seq": [
          [
           60,
           1
          ],
          [
           62,
           1
          ],
          [
           64,
           1
          ],
          [
           67,
           1
          ],
          [
           69,
           1
          ],
          [
           72,
           2
          ]
         ],
         "bpm": 100,
         "voice": "pluck",
         "say": "C, D, E, G, A, C. The home note is C."
        },
        {
         "t": "Home on yǔ",
         "seq": [
          [
           57,
           1
          ],
          [
           60,
           1
          ],
          [
           62,
           1
          ],
          [
           64,
           1
          ],
          [
           67,
           1
          ],
          [
           69,
           2
          ]
         ],
         "bpm": 100,
         "voice": "pluck",
         "say": "A, C, D, E, G, A. The same five notes, but the home note is A."
        }
       ],
       "cap": "A rough sketch. On the guqin (*goo-chin*), a quiet seven-string zither, slides and trembling notes matter as much as the notes themselves."
      },
      "Chinese music isn’t only pentatonic, either. Many pieces add two more notes, and theory books have described seven-note scales for centuries.",
      "Try it on the keys. Play around on the marked notes and always finish on C. Then play the same notes, and always finish on A. Only the home note has changed.",
      {
       "piano": {
        "from": "A3",
        "to": "C5",
        "marks": [
         "A3",
         "C4",
         "D4",
         "E4",
         "G4",
         "A4",
         "C5"
        ],
        "say": "Finish on C for a while. Then finish on A."
       },
       "cap": "Many people hear a small change of mood between the two. You may hear it as something else, and that’s fine."
      }
     ]
    },
    {
     "h": "Japan: names for the small steps",
     "body": [
      "Scale 2 is close to a scale that’s often called **miyako-bushi** (*mee-yah-koh boo-shee*). You can hear it in much music for koto, a long zither, and shamisen, a three-string lute. The scholar Fumio Koizumi, and others after him, described more Japanese five-note types, such as the *min’yō* scale of many folk songs and the *Ryūkyū* scale of Okinawa.",
      {
       "score": "M:4/4\nL:1/4\nK:C\nA A B2|A A B2|A B c B|A B/A/ F2|]",
       "bpm": 80,
       "voice": "pluck",
       "alt": "Four bars of Sakura Sakura: A, A, B held. A, A, B held. A, B, C, B. A, B, A, F held.",
       "cap": "The start of “Sakura Sakura”, a traditional song about cherry blossoms, and a famous first piece for koto. Tap a note to hear it."
      },
      "Look at the notes in the score: only A, B, C and F so far. Later in the song, E joins them. The low F at the end of the line feels unfinished, because the tune isn’t home yet.",
      "A koto player can also press the string on the far side of the bridge, and the note rises a little after it’s plucked. So a single note can move. That’s hard to see on paper, but you’ll hear it in a recording."
     ]
    },
    {
     "h": "Ethiopia: four families, and a feeling",
     "body": [
      "In the highlands of Ethiopia, singers and players use **qeñet** (*kuh-nyit*): ways of tuning and singing, most with five notes. Four names come up most often: **tizita, bati, ambassel** and **anchihoye** (*ahn-chee-hoy-yeh*). *Tizita* also means memory or longing, and it’s the name of a much-loved kind of song.",
      {
       "hear": [
        {
         "t": "Tizita (one form)",
         "seq": [
          [
           60,
           1
          ],
          [
           62,
           1
          ],
          [
           64,
           1
          ],
          [
           67,
           1
          ],
          [
           69,
           1
          ],
          [
           72,
           2
          ]
         ],
         "bpm": 96,
         "voice": "pluck",
         "say": "C, D, E, G, A, C, in the way that it’s often written down."
        },
        {
         "t": "Anchihoye",
         "seq": [
          [
           60,
           1
          ],
          [
           61,
           1
          ],
          [
           65,
           1
          ],
          [
           66,
           1
          ],
          [
           69,
           1
          ],
          [
           72,
           2
          ]
         ],
         "bpm": 96,
         "voice": "pluck",
         "say": "C, C sharp, F, F sharp, A, C, in the way that it’s often written down. Tiny steps and very wide ones."
        }
       ],
       "cap": "Rough sketches again. A krar (a lyre) or a masinko (a one-string fiddle) is tuned by ear, and a singer decorates every note."
      },
      "On paper, this tizita has the same five notes as Scale 1. Nobody who knows the music would mix it up with a Chinese or Scottish song. The ornaments, the rhythm, the language and the way of singing make the difference.",
      "The written version leaves out one more thing. These are the *nearest* piano keys. In real tuning, a note can be a little higher or lower, and musicians and scholars don’t always write a qeñet in the same way."
     ]
    },
    {
     "h": "Your turn: a Scottish tune on five notes",
     "body": [
      "The poet Robert Burns sent the words of “Auld Lang Syne” to publishers. They were printed with this tune in 1799. The melody uses only C, D, E, G and A.",
      {
       "piano": {
        "from": "G3",
        "to": "C5",
        "names": true,
        "say": "Tap **Hear it** first. Then try **Follow the lights**.",
        "tune": [
         [
          "G3",
          1
         ],
         [
          "C4",
          1.5
         ],
         [
          "C4",
          0.5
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
          "D4",
          1.5
         ],
         [
          "C4",
          0.5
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
          1.5
         ],
         [
          "C4",
          0.5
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
          3
         ],
         [
          "A4",
          1
         ],
         [
          "G4",
          1.5
         ],
         [
          "E4",
          0.5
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
          "D4",
          1.5
         ],
         [
          "C4",
          0.5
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
          1.5
         ],
         [
          "A3",
          0.5
         ],
         [
          "A3",
          1
         ],
         [
          "G3",
          1
         ],
         [
          "C4",
          3
         ]
        ],
        "bpm": 92,
        "tuneDone": "**That’s a whole verse on five notes.** In many countries, people sing it to say goodbye."
       }
      },
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "The first note is low, and the second jumps up to C.",
        "You never pressed F or B.",
        "The last note is C, and it sounds like home."
       ]
      }
     ]
    },
    {
     "h": "What the word can and can’t tell you",
     "body": [
      {
       "table": [
        [
         "Where",
         "One name to know",
         "Good to remember"
        ],
        [
         "China",
         "gōng, shāng, jué, zhǐ, yǔ",
         "Five notes, any of them can be home"
        ],
        [
         "Japan",
         "miyako-bushi, min’yō, Ryūkyū",
         "Several five-note types, not one"
        ],
        [
         "Ethiopia",
         "tizita, bati, ambassel, anchihoye",
         "A name can mean a tuning, a mood and a song"
        ],
        [
         "Southern Mali",
         "Wassoulou (*wah-soo-loo*) songs, often with a harp called *kamale ngoni*",
         "Many of the melodies use five notes"
        ],
        [
         "Scotland",
         "Old airs and pipe tunes",
         "Many use five notes, others six or seven"
        ]
       ]
      },
      "So no five-note scale is “the sound of Asia”, or of any people. It also isn’t a first step on the way to seven notes. It’s a choice, and whole libraries of music are built on it.",
      "You’ll meet five-note music in many more places: in blues guitar solos, in pipe tunes, in lullabies. When you do, ask two questions. Which five? And how do they move?",
      {
       "video": [
        {
         "t": "“Guqin and its music”: UNESCO’s page about the Chinese guqin and its players",
         "by": "UNESCO Intangible Cultural Heritage",
         "url": "https://ich.unesco.org/en/RL/guqin-and-its-music-00061"
        },
        {
         "t": "Yumi Kurosawa performs “Lucky Stars” on the koto",
         "by": "PBS",
         "url": "https://www.pbs.org/video/yumi-kurosawa-performs-lucky-stars-on-the-koto-4zmw0s/"
        },
        {
         "t": "“Tizita” in a jazz version, by the drummer Abinnet Berhanu’s band Hebret Musica",
         "by": "CapitalBop",
         "url": "https://www.capitalbop.com/videos/abinnet-berhanu-hebret-musica-tizita-video/"
        }
       ],
       "note": "Our buttons only sketch the notes. Here are real musicians. Listen for how they get from one note to the next."
      },
      {
       "terms": [
        "music-pentatonic",
        "music-octave"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u6-l1-x1",
     "after": 1,
     "type": "keys",
     "q": "Build Scale 1 yourself, from C up to the next C. Skip two white keys on the way.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "Start on **C**.",
        "ok": [
         "C4"
        ],
        "hint": "C is just left of the two black keys. Take the low one.",
        "yes": "C."
       },
       {
        "ask": "**D**.",
        "ok": [
         "D4"
        ],
        "hint": "D is between the two black keys.",
        "yes": "D."
       },
       {
        "ask": "**E**.",
        "ok": [
         "E4"
        ],
        "hint": "E is just right of the two black keys.",
        "yes": "E."
       },
       {
        "ask": "Now skip one white key: **G**.",
        "ok": [
         "G4"
        ],
        "hint": "Skip F. G is between the first and second of the three black keys.",
        "yes": "G. That’s a wider step."
       },
       {
        "ask": "**A**.",
        "ok": [
         "A4"
        ],
        "hint": "A is the next white key to the right of G.",
        "yes": "A."
       },
       {
        "ask": "Skip one more white key: **C**.",
        "ok": [
         "C5"
        ],
        "hint": "Skip B. C is the last key on the right.",
        "yes": "Home again."
       }
      ],
      "done": "Five notes, and the first one again."
     },
     "why": "Scale 1 is C, D, E, G, A, so it leaves out F and B. Those two notes make the tiny steps E–F and B–C, and without them this scale has no tiny steps at all."
    },
    {
     "id": "m1u6-l1-x2",
     "after": 2,
     "type": "mcq",
     "q": "Listen to these two rough sketches. Which one has **tiny steps** in it?",
     "hear": [
      {
       "t": "Sound 1",
       "seq": [
        [
         62,
         1
        ],
        [
         64,
         1
        ],
        [
         66,
         1
        ],
        [
         69,
         1
        ],
        [
         71,
         1
        ],
        [
         74,
         2
        ]
       ],
       "bpm": 90,
       "voice": "pluck"
      },
      {
       "t": "Sound 2",
       "seq": [
        [
         62,
         1
        ],
        [
         63,
         1
        ],
        [
         67,
         1
        ],
        [
         69,
         1
        ],
        [
         70,
         1
        ],
        [
         74,
         2
        ]
       ],
       "bpm": 90,
       "voice": "pluck"
      }
     ],
     "options": [
      {
       "t": "Sound 2",
       "ok": true,
       "why": "Sound 2 has two pairs of notes that are close neighbors, like Scale 2."
      },
      {
       "t": "Sound 1",
       "why": "All the steps in Sound 1 are medium or wide, like the black keys."
      },
      {
       "t": "Both",
       "why": "Only one of them has close neighbors. Listen to the start of each."
      },
      {
       "t": "Neither",
       "why": "One of them starts with a very small step."
      }
     ]
    },
    {
     "id": "m1u6-l1-x3",
     "after": 4,
     "type": "match",
     "q": "Match each word with its meaning in music.",
     "pairs": [
      [
       "Gōng",
       "The first of five note names in China",
       "Gōng is the first name in the list, but any of the five notes can be the home note."
      ],
      [
       "Miyako-bushi",
       "A five-note type described in Japan",
       "Miyako-bushi has five notes, and two of its steps are small."
      ],
      [
       "Tizita",
       "An Ethiopian qeñet, and a song of memory",
       "The word *tizita* also means memory or longing."
      ],
      [
       "Wassoulou",
       "Songs from southern Mali, often with a harp",
       "Many Wassoulou melodies use five notes."
      ]
     ]
    },
    {
     "id": "m1u6-l1-x4",
     "after": 1,
     "type": "number",
     "q": "A flute plays a scale of five different notes, and finishes on its first note, an octave higher. How many sounds do you hear?",
     "answer": 6,
     "tol": 0,
     "unit": "sounds",
     "why": "You hear the five different notes and then the first one again: 5 + 1 = 6.",
     "wrongs": [
      {
       "v": 5,
       "why": "You counted the **different** notes. The last sound repeats the first one, an octave higher."
      },
      {
       "v": 8,
       "why": "You’d hear eight sounds in a seven-note scale with its first note repeated."
      }
     ],
     "hint2": "Count the last note too."
    },
    {
     "id": "m1u6-l1-x5",
     "after": 6,
     "type": "spot",
     "q": "Imagine that you find this text on a concert poster. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "A pentatonic scale has five notes in each octave.",
       "flag": false,
       "why": "The word “pentatonic” means this, so this part is fine."
      },
      " ",
      {
       "t": "It’s the one scale of all Asian music.",
       "flag": true,
       "why": "Asia has a huge number of scales, and people also use five-note scales far from Asia."
      },
      " ",
      {
       "t": "There are several kinds of five-note scales.",
       "flag": false,
       "why": "This part is fine. C D E G A and E F A B C are two different kinds."
      },
      " ",
      {
       "t": "They’re an early, unfinished form of the seven-note scale.",
       "flag": true,
       "why": "Five-note scales are complete systems, and people use them by choice."
      }
     ]
    },
    {
     "id": "m1u6-l1-x6",
     "after": 5,
     "type": "sort",
     "q": "Which notes are in the tune of “Auld Lang Syne” as you played it?",
     "buckets": [
      "In the tune",
      "Not in the tune"
     ],
     "items": [
      {
       "t": "C",
       "b": 0,
       "why": "C is the home note."
      },
      {
       "t": "F",
       "b": 1,
       "why": "The tune skips F the whole time."
      },
      {
       "t": "G",
       "b": 0,
       "why": "The tune starts on a low G."
      },
      {
       "t": "A",
       "b": 0,
       "why": "A is the highest note of the tune, in the middle of the verse."
      },
      {
       "t": "B",
       "b": 1,
       "why": "The tune skips B, too."
      },
      {
       "t": "E",
       "b": 0,
       "why": "You played E in the first line."
      }
     ]
    },
    {
     "id": "m1u6-l1-x7",
     "after": 6,
     "type": "explain",
     "q": "A friend says, “This song sounds pentatonic, so it must be Chinese.” Answer kindly, in two or three sentences.",
     "size": "2–3 sentences",
     "model": "“Pentatonic” only means that it uses five notes in each octave. People in Scotland, Ethiopia, southern Mali, Japan and many other places do that too, and they don’t all use the same five. To find out where a song comes from, look at who sings it, in which language and in which style.",
     "points": [
      "Says that the word only counts notes",
      "Names at least two places outside China",
      "Says what would tell you more"
     ]
    }
   ],
   "apply": {
    "intro": "Five notes are enough to make something of your own.",
    "tasks": [
     {
      "t": "Make a five-note tune",
      "how": [
       "Choose the black keys, or C, D, E, G and A.",
       "Pick one note to be home. Start there, and finish there.",
       "Play a short shape, then play it again with a different ending."
      ],
      "write": "My home note was… My tune goes… The part I like is…"
     },
     {
      "t": "Listen to one real recording",
      "how": [
       "Open one of the links in the lesson.",
       "Listen for one minute without doing anything else.",
       "Notice one thing that our button could never show: a slide, a breath, a tremble."
      ],
      "write": "I listened to… I noticed…"
     }
    ],
    "proof": "The letters of your tune, or one thing that you noticed."
   },
   "sources": [
    {
     "t": "Harvard University, Sounding China: Chinese Music Theory",
     "url": "https://soundingchina.fas.harvard.edu/Service.html"
    },
    {
     "t": "Atsumi Kaneshiro, A review of the ryukyu scale (summary in English, with Koizumi’s view)",
     "url": "https://www.jstage.jst.go.jp/article/toyoongakukenkyu1936/1990/55/1990_55_91/_article"
    },
    {
     "t": "Flutopedia: “Sakura Sakura”, sheet music after a Japanese book of 1888",
     "url": "https://www.flutopedia.com/song_Sakura.htm"
    },
    {
     "t": "Retta and others (2023), Kiñit classification in Ethiopian music (PLOS One)",
     "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0284560"
    },
    {
     "t": "Chromatone: Ethiopian scales, with their notes and an Ethiopian Herald article",
     "url": "https://chromatone.center/theory/scales/ethiopian/"
    },
    {
     "t": "Traditional Tune Archive: “Auld Lang Syne”, history",
     "url": "https://tunearch.org/wiki/Annotation:Auld_Lang_Syne_(1)"
    },
    {
     "t": "Afropop Worldwide: The Women of Wassoulou Music, a primer",
     "url": "https://www.afropop.org/articles/the-women-of-wassoulou-music-a-primer"
    }
   ]
  },
  {
   "id": "m1u6-l2",
   "title": "The notes between the piano keys",
   "minutes": 50,
   "goals": [
    "Hear a note that a piano can’t play",
    "Say what a maqam, a makam and a dastgah are, and that they’re three different systems",
    "Recognize the third note of Rast by ear",
    "Explain why exact numbers never tell the whole story"
   ],
   "hook": {
    "q": "An oud player in Cairo plays a note between E♭ and E. What’s going on?",
    "options": [
     "It’s exactly the right note",
     "It’s a small mistake",
     "The oud needs new strings"
    ],
    "answer": 0,
    "reveal": "**It’s exactly the right note.** The piano cuts the octave into 12 equal steps. That’s one design among many. On an oud, which has no frets, a player can stop the string anywhere, and in Arab music that “in-between” note has its own name and its own place."
   },
   "learn": [
    {
     "h": "Hear a note that isn’t on the piano",
     "body": [
      {
       "lead": "Three notes. The first and the last are piano keys. The middle one isn’t."
      },
      {
       "hear": [
        {
         "t": "E♭, in between, E",
         "seq": [
          [
           "Eb4",
           2
          ],
          [
           63.5,
           2
          ],
          [
           "E4",
           2
          ]
         ],
         "bpm": 80,
         "voice": "pluck",
         "say": "Three notes that climb in two very small steps. The middle one is halfway between the piano’s E flat and E."
        }
       ],
       "cap": "A rough sketch in computer tones."
      },
      "Play it a few times. At first, the middle note may sound “off”. That’s only habit: your ear has heard the piano’s steps thousands of times. After some weeks with this music, it may start to sound like home.",
      "English calls an interval smaller than a [[music-half-step|half step]] a **[[music-microtone|microtone]]**. That word measures from the piano. For the people who play these notes every day, they’re just notes.",
      "Which instruments can play them? The voice, always. Fiddles, flutes and lutes without frets. Instruments with movable frets, such as the Persian *tar* and *setar* or the Turkish *tanbur*, where frets are tied around the neck and can be shifted. And the *qanun*, a zither with small levers that change a string in the middle of a tune."
     ]
    },
    {
     "h": "Three systems, three names",
     "body": [
      "Arab, Turkish and Persian art music have shared cities, instruments and ideas for centuries. But they’re **three different systems**, each with its own teachers, words and masterpieces.",
      {
       "table": [
        [
         "System",
         "Say it roughly",
         "What it is"
        ],
        [
         "Arab **maqam**",
         "ma-KAHM; plural maqamat",
         "A melodic world: notes, small building blocks, and habits of moving"
        ],
        [
         "Turkish **makam**",
         "mah-KAHM",
         "A melodic world with its own theory, tuning and a typical path, the *seyir*"
        ],
        [
         "Persian **dastgah**",
         "dast-GAH",
         "A family of short melodies, learned in order, that a player builds on"
        ]
       ]
      },
      "None of the three is only a [[music-scale|scale]]. A scale is a list of notes. These also tell a musician where to begin, where to rest, and how to move."
     ]
    },
    {
     "h": "Arab maqam: building with small blocks",
     "body": [
      "Musicians and teachers of this tradition often start with a **jins** (*jinss*, plural *ajnas*): a small group of notes, often four or five. Jins Rast is one of the first that many people learn. Its third note is the in-between one.",
      {
       "hear": [
        {
         "t": "Jins Rast",
         "seq": [
          [
           60,
           1
          ],
          [
           62,
           1
          ],
          [
           63.5,
           1
          ],
          [
           65,
           1
          ],
          [
           67,
           2
          ],
          [
           65,
           1
          ],
          [
           63.5,
           1
          ],
          [
           62,
           1
          ],
          [
           60,
           3
          ]
         ],
         "bpm": 96,
         "voice": "pluck",
         "say": "Up five notes and down again. The third note is between E flat and E."
        },
        {
         "t": "Maqam Bayati",
         "seq": [
          [
           62,
           1
          ],
          [
           63.5,
           1
          ],
          [
           65,
           1
          ],
          [
           67,
           1
          ],
          [
           69,
           1
          ],
          [
           70,
           1
          ],
          [
           72,
           1
          ],
          [
           74,
           3
          ]
         ],
         "bpm": 96,
         "voice": "pluck",
         "say": "Up from D: D, a note between E flat and E, F, G, A, B flat, C, D. The second note is the in-between one."
        }
       ],
       "cap": "A rough sketch. We put the note exactly in the middle, and real players don’t have to. Its place changes with the maqam, the melody, the city and the player."
      },
      "In a solo called a **taqsim** (*tahk-seem*), a player explores a maqam without a fixed beat, moves to related ones, and finds the way home. When it goes well, listeners sigh and call out. Arabic has a word for that shared joy in music: *tarab*.",
      "Notice where the melody rests. In Rast, the first note is home, and the fifth is a second resting place. In Bayati, the line often stays low at first, close to home, and climbs only later. That’s the kind of thing that a teacher shows by singing, not by drawing a scale.",
      {
       "tip": "You may read about “24 quarter tones”. That’s a handy way to write the notes down, not a rule for how the notes must sound. In 1932, musicians and scholars met at a famous congress in Cairo. Whether to fix such a scale was one of the big arguments there."
      }
     ]
    },
    {
     "h": "Turkish makam: nine tiny parts",
     "body": [
      "Turkish theory, as many schools teach it, divides a whole step (C to D) into **nine commas**. A full octave has 53. So a note can be one comma lower, or four, or five. The makam Rast also has a special third note, but it’s much closer to the piano’s E.",
      {
       "hear": [
        {
         "t": "Arab sketch, third note",
         "seq": [
          [
           60,
           1
          ],
          [
           62,
           1
          ],
          [
           63.5,
           2
          ],
          [
           65,
           1
          ],
          [
           67,
           2
          ]
         ],
         "bpm": 90,
         "voice": "pluck",
         "say": "The third note is halfway between E flat and E."
        },
        {
         "t": "Turkish theory, third note",
         "seq": [
          [
           60,
           1
          ],
          [
           62.04,
           1
          ],
          [
           63.85,
           2
          ],
          [
           64.98,
           1
          ],
          [
           67.02,
           2
          ]
         ],
         "bpm": 90,
         "voice": "pluck",
         "say": "The third note is only a little lower than the piano’s E."
        }
       ],
       "cap": "A rough sketch. The Turkish one follows the 53-comma theory. Researchers who measure recordings find that players often place notes differently from the theory."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 190\"><text class=\"s\" x=\"20\" y=\"20\" text-anchor=\"start\">Piano</text><path class=\"d-soft\" stroke-width=\"1.5\" d=\"M20 34H314\"/><text class=\"s\" x=\"20\" y=\"78\" text-anchor=\"start\">Arab sketch</text><path class=\"d-soft\" stroke-width=\"1.5\" d=\"M20 92H314\"/><text class=\"s\" x=\"20\" y=\"136\" text-anchor=\"start\">Turkish theory</text><path class=\"d-soft\" stroke-width=\"1.5\" d=\"M20 150H314\"/><circle class=\"d-panel\" cx=\"20.0\" cy=\"34\" r=\"6\"/><text class=\"d-inkf\" x=\"20.0\" y=\"56\" text-anchor=\"middle\">C</text><circle class=\"d-panel\" cx=\"104.0\" cy=\"34\" r=\"6\"/><text class=\"d-inkf\" x=\"104.0\" y=\"56\" text-anchor=\"middle\">D</text><circle class=\"d-panel\" cx=\"146.0\" cy=\"34\" r=\"6\"/><text class=\"d-inkf\" x=\"146.0\" y=\"56\" text-anchor=\"middle\">E♭</text><circle class=\"d-panel\" cx=\"188.0\" cy=\"34\" r=\"6\"/><text class=\"d-inkf\" x=\"188.0\" y=\"56\" text-anchor=\"middle\">E</text><circle class=\"d-panel\" cx=\"230.0\" cy=\"34\" r=\"6\"/><text class=\"d-inkf\" x=\"230.0\" y=\"56\" text-anchor=\"middle\">F</text><circle class=\"d-panel\" cx=\"314.0\" cy=\"34\" r=\"6\"/><text class=\"d-inkf\" x=\"314.0\" y=\"56\" text-anchor=\"middle\">G</text><circle class=\"d-rose\" cx=\"20.0\" cy=\"92\" r=\"6\"/><text class=\"d-inkf\" x=\"20.0\" y=\"114\" text-anchor=\"middle\">1</text><circle class=\"d-rose\" cx=\"104.0\" cy=\"92\" r=\"6\"/><text class=\"d-inkf\" x=\"104.0\" y=\"114\" text-anchor=\"middle\">2</text><circle class=\"d-rose\" cx=\"167.0\" cy=\"92\" r=\"6\"/><text class=\"d-inkf\" x=\"167.0\" y=\"114\" text-anchor=\"middle\">3</text><circle class=\"d-rose\" cx=\"230.0\" cy=\"92\" r=\"6\"/><text class=\"d-inkf\" x=\"230.0\" y=\"114\" text-anchor=\"middle\">4</text><circle class=\"d-rose\" cx=\"314.0\" cy=\"92\" r=\"6\"/><text class=\"d-inkf\" x=\"314.0\" y=\"114\" text-anchor=\"middle\">5</text><circle class=\"d-lup\" cx=\"20.0\" cy=\"150\" r=\"6\"/><text class=\"d-inkf\" x=\"20.0\" y=\"172\" text-anchor=\"middle\">1</text><circle class=\"d-lup\" cx=\"105.7\" cy=\"150\" r=\"6\"/><text class=\"d-inkf\" x=\"105.7\" y=\"172\" text-anchor=\"middle\">2</text><circle class=\"d-lup\" cx=\"181.7\" cy=\"150\" r=\"6\"/><text class=\"d-inkf\" x=\"181.7\" y=\"172\" text-anchor=\"middle\">3</text><circle class=\"d-lup\" cx=\"229.2\" cy=\"150\" r=\"6\"/><text class=\"d-inkf\" x=\"229.2\" y=\"172\" text-anchor=\"middle\">4</text><circle class=\"d-lup\" cx=\"314.8\" cy=\"150\" r=\"6\"/><text class=\"d-inkf\" x=\"314.8\" y=\"172\" text-anchor=\"middle\">5</text></svg>",
       "alt": "Three lines that show how high the first five notes are. On the piano line, E flat and E are close together. In the Arab sketch, the third note is halfway between them. In Turkish theory, the third note is just a little below E.",
       "cap": "The first five notes of Rast in both sketches. Look at note 3."
      },
      "Two pieces in one makam can feel quite different from pieces in another makam with nearly the same notes, because each has its own **seyir** (*say-eer*), its path. Some start low and climb. Some start high and come down."
     ]
    },
    {
     "h": "Persian dastgah: a treasury of melodies",
     "body": [
      "In Iran, a student learns the **radif** (*rah-deef*): a large collection of melodies, handed down from master to student. Each short melody is a **gusheh** (*goo-sheh*), which means “corner”. The gushehs are grouped into seven main dastgahs and several smaller systems that belong to them. UNESCO added the radif to its list of living heritage in 2009.",
      "After years of learning, the player uses this memory to improvise. Two signs help in writing: a **koron** lowers a note by a small amount, and a **sori** raises one.",
      {
       "hear": [
        {
         "t": "Notes of dastgah Shur",
         "seq": [
          [
           67,
           1
          ],
          [
           68.5,
           1
          ],
          [
           70,
           1
          ],
          [
           72,
           1
          ],
          [
           74,
           1
          ],
          [
           75,
           1
          ],
          [
           77,
           1
          ],
          [
           79,
           3
          ]
         ],
         "bpm": 90,
         "voice": "pluck",
         "say": "Up from G: G, a note between A flat and A, B flat, C, D, E flat, F, G."
        }
       ],
       "cap": "A rough sketch, and only the bare notes. Persian intervals aren’t fixed at a quarter tone. They vary with the instrument, the gusheh and the player."
      },
      "A performance often begins alone and without a beat. The player stays low, and moves up step by step, from gusheh to gusheh, until the music reaches its high point. Then it comes back down. Poetry is never far away: singers use verses by poets such as Hafez and Rumi, and the rhythm of the words shapes the melody."
     ]
    },
    {
     "h": "Your turn: find the in-between note",
     "body": [
      "Play each button twice. In which tune does the third note sound lower than a piano’s E?",
      {
       "hear": [
        {
         "t": "Tune 1",
         "seq": [
          [
           60,
           1
          ],
          [
           62,
           1
          ],
          [
           64,
           2
          ],
          [
           62,
           1
          ],
          [
           60,
           2
          ]
         ],
         "bpm": 80,
         "voice": "flute",
         "say": "C, D, the piano’s E, D, C."
        },
        {
         "t": "Tune 2",
         "seq": [
          [
           60,
           1
          ],
          [
           62,
           1
          ],
          [
           63.5,
           2
          ],
          [
           62,
           1
          ],
          [
           60,
           2
          ]
         ],
         "bpm": 80,
         "voice": "flute",
         "say": "C, D, a note between E flat and E, D, C."
        }
       ],
       "cap": "Rough sketches, made for this exercise."
      },
      {
       "h": "Check your turn"
      },
      "It’s **Tune 2**. If you didn’t hear it, play only the long note of each. Small differences become clearer after a few days, not after a few minutes."
     ]
    },
    {
     "h": "Listen to the masters",
     "body": [
      "Now leave the sketches behind.",
      {
       "video": [
        {
         "t": "Simon Shaheen: Understanding Arabic Music",
         "by": "The Kennedy Center",
         "url": "https://www.kennedy-center.org/education/resources-for-educators/classroom-resources/media-and-interactives/media/international/simon-shaheen-understanding-arabic-music/"
        },
        {
         "t": "Sufi Sounds from the Sultan’s Court: The Nevâ Duo, on tanbur (lute) and ney (flute), audio",
         "by": "Smithsonian National Museum of Asian Art",
         "url": "https://asia-archive.si.edu/podcast/sounds-from-the-sultans-court-the-neva-duo/"
        },
        {
         "t": "Kayhan Kalhor: Tiny Desk Concert (Persian music)",
         "by": "NPR Music",
         "url": "https://www.npr.org/2012/03/24/149058105/kayhan-kalhor-tiny-desk-concert"
        }
       ],
       "note": "Three traditions, three performances. Listen to one today, and to another tomorrow."
      },
      "What to listen for: Where’s home? How long does the player wait before leaving it? And which note makes you hold your breath?",
      {
       "table": [
        [
         "Mix-up",
         "Better"
        ],
        [
         "“Maqam, makam and dastgah are the same thing”",
         "They’re related neighbors, with different theory, tuning and repertoire"
        ],
        [
         "“The notes are out of tune”",
         "They’re in tune with their own system"
        ],
        [
         "“There’s a chart with the exact numbers”",
         "Charts are useful averages. A good player’s ear decides"
        ]
       ]
      },
      {
       "terms": [
        "music-maqam",
        "music-microtone",
        "music-pitch"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u6-l2-x1",
     "after": 0,
     "type": "mcq",
     "q": "Listen to two pairs of computer tones. In which pair are the notes **closer together** than any two keys on a piano?",
     "hear": [
      {
       "t": "Pair 1",
       "seq": [
        [
         64,
         1.5
        ],
        [
         64.5,
         1.5
        ]
       ],
       "bpm": 70,
       "voice": "flute"
      },
      {
       "t": "Pair 2",
       "seq": [
        [
         64,
         1.5
        ],
        [
         65,
         1.5
        ]
       ],
       "bpm": 70,
       "voice": "flute"
      }
     ],
     "options": [
      {
       "t": "Pair 2",
       "why": "These two notes are a piano step apart, such as E and F."
      },
      {
       "t": "Pair 1",
       "ok": true,
       "why": "The second note in Pair 1 is half a piano step above the first."
      },
      {
       "t": "Both pairs",
       "why": "Only one pair is closer than neighboring keys."
      }
     ]
    },
    {
     "id": "m1u6-l2-x2",
     "after": 4,
     "type": "match",
     "q": "Match each word with the tradition that uses it and what it means.",
     "pairs": [
      [
       "Jins",
       "Arab: a small block of notes",
       "Musicians put several of these blocks together to build a maqam."
      ],
      [
       "Seyir",
       "Turkish: the path of a melody",
       "The seyir tells a player where to begin and how to travel through the notes."
      ],
      [
       "Gusheh",
       "Persian: one short melody in the radif",
       "The word *gusheh* means “corner”."
      ],
      [
       "Taqsim",
       "Arab: a solo without a fixed beat",
       "In a taqsim, the player explores a maqam and then returns home."
      ]
     ]
    },
    {
     "id": "m1u6-l2-x3",
     "after": 3,
     "type": "number",
     "q": "In Turkish theory, an octave has 53 commas. The steps of Rast are 9, 8, 5, 9, 9, 8 and one more. How many commas are in the last step?",
     "answer": 5,
     "tol": 0,
     "unit": "commas",
     "why": "Add the six steps you know: 9 + 8 + 5 + 9 + 9 + 8 = 48. Then 53 − 48 = 5.",
     "wrongs": [
      {
       "v": 9,
       "why": "If the last step had 9 commas, the total would be 57. An octave has 53."
      },
      {
       "v": 4,
       "why": "If the last step had 4 commas, the total would be 52. Add the six steps again: they make 48."
      }
     ],
     "hint2": "Add the six steps, then take the sum away from 53."
    },
    {
     "id": "m1u6-l2-x4",
     "after": 4,
     "type": "sort",
     "q": "Is this only a scale, or does it belong to a fuller system such as maqam, makam or dastgah?",
     "buckets": [
      "A scale can tell you this",
      "Only the fuller system tells you this"
     ],
     "items": [
      {
       "t": "Which notes are used",
       "b": 0,
       "why": "A scale is a list of notes, so it tells you this."
      },
      {
       "t": "Where a melody likes to begin and rest",
       "b": 1,
       "why": "This is part of the melody’s path, such as the Turkish seyir. A list of notes doesn’t show it."
      },
      {
       "t": "How many notes there are in an octave",
       "b": 0,
       "why": "You can count the notes in the scale."
      },
      {
       "t": "Which short melodies a player has learned",
       "b": 1,
       "why": "In Iran, players learn these melodies in the radif. A scale doesn’t contain them."
      },
      {
       "t": "Which related modes to visit on the way",
       "b": 1,
       "why": "In a good taqsim, the player visits related modes and then comes home. A list of notes doesn’t tell you which ones."
      }
     ]
    },
    {
     "id": "m1u6-l2-x5",
     "after": 5,
     "type": "mcq",
     "q": "Listen to the small sketch of a tune, then to the three long notes. Which long note is the tune’s **third** note?",
     "hear": [
      {
       "t": "The tune",
       "seq": [
        [
         60,
         1
        ],
        [
         62,
         1
        ],
        [
         63.5,
         2
        ],
        [
         65,
         1
        ],
        [
         63.5,
         3
        ]
       ],
       "bpm": 80,
       "voice": "flute"
      },
      {
       "t": "Note 1",
       "seq": [
        [
         "Eb4",
         3
        ]
       ],
       "bpm": 80,
       "voice": "flute"
      },
      {
       "t": "Note 2",
       "seq": [
        [
         63.5,
         3
        ]
       ],
       "bpm": 80,
       "voice": "flute"
      },
      {
       "t": "Note 3",
       "seq": [
        [
         "E4",
         3
        ]
       ],
       "bpm": 80,
       "voice": "flute"
      }
     ],
     "options": [
      {
       "t": "Note 1",
       "why": "Note 1 is E♭. It’s a little too low."
      },
      {
       "t": "Note 3",
       "why": "Note 3 is the piano’s E. It’s a little too high."
      },
      {
       "t": "Note 2",
       "ok": true,
       "why": "The third note of the tune is in between. It’s lower than the piano’s E and higher than E♭."
      }
     ]
    },
    {
     "id": "m1u6-l2-x6",
     "after": 6,
     "type": "spot",
     "q": "Imagine that a travel blog says this. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "Persian students learn a collection of melodies called the radif.",
       "flag": false,
       "why": "This is right. Masters pass the radif on to their students."
      },
      " ",
      {
       "t": "The players use notes between the piano keys because their instruments are badly tuned.",
       "flag": true,
       "why": "The players choose these notes with great care."
      },
      " ",
      {
       "t": "Maqam and dastgah are two spellings of one word.",
       "flag": true,
       "why": "Maqam and dastgah are different words, and they name different systems."
      },
      " ",
      {
       "t": "The exact height of such a note can change from city to city.",
       "flag": false,
       "why": "This is right. The height depends on the region, the melody and the player."
      }
     ]
    },
    {
     "id": "m1u6-l2-x7",
     "after": 3,
     "type": "order",
     "q": "Put these notes in order, from **lowest to highest**.",
     "items": [
      {
       "t": "E♭ on the piano",
       "why": "E♭ is the lowest of the four notes."
      },
      {
       "t": "The third note of Rast in our Arab sketch",
       "why": "In our Arab sketch, this note is halfway between E♭ and E."
      },
      {
       "t": "The third note of Rast in Turkish theory",
       "why": "In Turkish theory, this note is just below the piano’s E."
      },
      {
       "t": "E on the piano",
       "why": "E on the piano is the highest of the four notes."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Look for sounds between the keys around you.",
    "tasks": [
     {
      "t": "Slide between two notes",
      "how": [
       "Hum, whistle, or run a wet finger along a glass. You can also slide a finger along any string.",
       "Go from one note to a higher one as slowly as you can.",
       "Every point on the way is a note that a piano skips."
      ],
      "write": "I made a slide with… It passed through about … notes that I could tell apart."
     },
     {
      "t": "One minute with a master",
      "how": [
       "Open one link from the last section.",
       "Close your eyes. Raise a finger each time the music seems to come home."
      ],
      "write": "I listened to… It came home … times. I noticed…"
     }
    ],
    "proof": "One sentence about what you heard between the notes."
   },
   "sources": [
    {
     "t": "Maqam World: Jins Rast",
     "url": "https://maqamworld.com/en/jins/rast.php"
    },
    {
     "t": "Sami Abu Shumays, Maqam Analysis: A Primer (MaqamLessons)",
     "url": "https://maqamlessons.com/analysis/media/MaqamAnalysisAPrimer_2013WebFormat.pdf"
    },
    {
     "t": "King’s College London: the 1932 Cairo Congress of Arab Music",
     "url": "https://1932muscon.kcl.ac.uk/bernard-moussali-and-the-echoes-of-1932-arab-music-in-search-of-itself/"
    },
    {
     "t": "Istanbul University: a study of the mismatch between theory and performance in Turkish makam music (in Turkish)",
     "url": "https://avesis.istanbul.edu.tr/yayin/e37686f0-4d04-4bdd-b66c-daaf9d4713c9/turk-makam-muziginde-nazariyat-icra-ortusmezligine-bir-cozum"
    },
    {
     "t": "Ozan Yarman and Esra Berkman, Istanbul University: Turkish Makam Theory (53 commas, and what players do)",
     "url": "https://avesis.istanbul.edu.tr/yayin/9a6c34fa-b760-4ddb-b534-0921ce49a946/turkish-makam-theory-for-ableton-live-12"
    },
    {
     "t": "Encyclopaedia Iranica: Šur, modal system (its notes and half flats)",
     "url": "https://www.iranicaonline.org/articles/shur-modal-system"
    },
    {
     "t": "UNESCO: The Radif of Iranian music",
     "url": "https://ich.unesco.org/en/RL/the-radif-of-iranian-music-00279"
    }
   ]
  },
  {
   "id": "m1u6-l3",
   "title": "Raga and tala: Hindustani and Carnatic music",
   "minutes": 55,
   "goals": [
    "Explain why a raga is more than a scale",
    "Hear how two ragas can share the same five notes",
    "Keep tintal’s 16 beats and adi tala’s 8 beats with your hands",
    "Name the two great classical traditions of South Asia, and one thing that’s special in each"
   ],
   "hook": {
    "q": "Bhupali and Deshkar are two ragas from North India. Both use the same five notes. Are they the same raga?",
    "options": [
     "Yes: same notes, same raga",
     "Only when they’re played at the same speed",
     "No: they’re two different ragas"
    ],
    "answer": 2,
    "reveal": "**They’re two different ragas.** Each gives its weight to different notes, moves in its own way, and has its own time of day: Bhupali belongs to the evening, and Deshkar to the morning. People who know them hear the difference quickly."
   },
   "learn": [
    {
     "h": "First, the sound under everything",
     "body": [
      {
       "lead": "Press the button, close your eyes, and wait a little."
      },
      {
       "hear": [
        {
         "t": "A drone",
         "seq": [
          [
           "G3",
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
           "C3",
           1
          ],
          [
           "G3",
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
           "C3",
           1
          ],
          [
           "G3",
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
           "C3",
           1
          ],
          [
           "G3",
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
           "C3",
           1
          ]
         ],
         "bpm": 66,
         "voice": "pluck",
         "say": "G, C, C, and a low C, plucked softly again and again. Nothing else changes."
        }
       ],
       "cap": "A rough sketch. A real tanpura shimmers in a way that computer tones can’t copy."
      },
      "This low, steady sound comes from an instrument such as the **tanpura**. It holds the home note, called **sa**, and usually the fifth above it, **pa**. Everything that the singer does is heard against that sound.",
      "South Asia has two great classical traditions: **Hindustani** music in the north (India, Pakistan, Bangladesh, Nepal and beyond) and **Carnatic** music in the south of India. They share old roots, but they’re separate systems with their own composers, forms, instruments and schools."
     ]
    },
    {
     "h": "Seven names, any height",
     "body": [
      "The notes are called **sa, re (or ri), ga, ma, pa, dha, ni**. Sa isn’t tied to one key on a piano. Each singer chooses a sa that fits the voice, and the others follow. In our sketches, sa is C.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "marks": [
         "C4",
         "D4",
         "E4",
         "G4",
         "A4",
         "C5"
        ],
        "say": "Sa, re, ga, pa, dha and high sa of raga Bhupali are marked, with sa on C. Try them slowly."
       },
       "cap": "Five notes going up: sa, re, ga, pa, dha."
      }
     ]
    },
    {
     "h": "Same notes, two ragas",
     "body": [
      "Here are two lines on those five notes. Which note does each one keep coming back to?",
      {
       "hear": [
        {
         "t": "Weight on ga",
         "bpm": 76,
         "tracks": [
          {
           "voice": "flute",
           "seq": [
            [
             "E4",
             2
            ],
            [
             "D4",
             0.5
            ],
            [
             "C4",
             0.5
            ],
            [
             "D4",
             1
            ],
            [
             "E4",
             2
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
             "A4",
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
             3
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             [
              "C3",
              "G3"
             ],
             4
            ],
            [
             [
              "C3",
              "G3"
             ],
             4
            ],
            [
             [
              "C3",
              "G3"
             ],
             4
            ],
            [
             [
              "C3",
              "G3"
             ],
             4
            ],
            [
             [
              "C3",
              "G3"
             ],
             4
            ]
           ]
          }
         ],
         "say": "The line rests on E, which is ga, and comes down to C."
        },
        {
         "t": "Weight on dha",
         "bpm": 76,
         "tracks": [
          {
           "voice": "flute",
           "seq": [
            [
             "A4",
             2
            ],
            [
             "G4",
             0.5
            ],
            [
             "A4",
             0.5
            ],
            [
             "C5",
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
             "A4",
             1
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
             "E4",
             0.5
            ],
            [
             "D4",
             0.5
            ],
            [
             "C4",
             3
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             [
              "C3",
              "G3"
             ],
             4
            ],
            [
             [
              "C3",
              "G3"
             ],
             4
            ],
            [
             [
              "C3",
              "G3"
             ],
             4
            ],
            [
             [
              "C3",
              "G3"
             ],
             4
            ],
            [
             [
              "C3",
              "G3"
             ],
             4
            ]
           ]
          }
         ],
         "say": "The line rests on A, which is dha, high up, and only touches E in passing."
        }
       ],
       "cap": "Two small lines written for this lesson. They only show the idea of weight. They aren’t performances of Bhupali or Deshkar."
      },
      "So what is a **[[music-raga|raga]]** (*rah-gah*)? It’s a set of notes, and also a way to go up and a way to come down, notes that get extra weight, small phrases that everyone recognizes, slides and trembles, and a mood.",
      {
       "key": "A scale tells you **which notes**. A raga tells you **how they work together**."
      },
      "Many Hindustani ragas also have a time of day or a season. In Carnatic music, the slides and shakes called **gamaka** are part of the note itself. Without them, many ragas lose their character.",
      "And the mood? Teachers describe it with images: evening light, longing, courage, calm. You may feel something else, and that’s allowed. What counts is that the musician stays inside the raga, and still finds something new to say in it for ten minutes, or for an hour."
     ]
    },
    {
     "h": "Tala: time that goes around",
     "body": [
      "A **[[music-tala|tala]]** (*tah-lah*) is a cycle of [[music-beat|beats]]. It comes around again and again, and the first beat, **sam** in the north, is where everyone meets. When a long, wild solo falls exactly on sam, audiences gasp and smile.",
      "**Tintal** (*teen-tahl*) is the best-known Hindustani tala. It has **16 beats**, in four groups of four. Tabla players speak it before they play it. The spoken pattern is called a **theka**:",
      {
       "fig": "<svg viewBox=\"0 0 340 208\"><text class=\"d-inkf\" x=\"12\" y=\"16\" text-anchor=\"start\">Clap on gold. Wave on blue.</text><rect class=\"d-gold\" x=\"13.0\" y=\"26\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"51.5\" y=\"48\" text-anchor=\"middle\">1 Dha</text><rect class=\"d-panel\" x=\"92.0\" y=\"26\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"130.5\" y=\"48\" text-anchor=\"middle\">2 Dhin</text><rect class=\"d-panel\" x=\"171.0\" y=\"26\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"209.5\" y=\"48\" text-anchor=\"middle\">3 Dhin</text><rect class=\"d-panel\" x=\"250.0\" y=\"26\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"288.5\" y=\"48\" text-anchor=\"middle\">4 Dha</text><rect class=\"d-gold\" x=\"13.0\" y=\"72\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"51.5\" y=\"94\" text-anchor=\"middle\">5 Dha</text><rect class=\"d-panel\" x=\"92.0\" y=\"72\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"130.5\" y=\"94\" text-anchor=\"middle\">6 Dhin</text><rect class=\"d-panel\" x=\"171.0\" y=\"72\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"209.5\" y=\"94\" text-anchor=\"middle\">7 Dhin</text><rect class=\"d-panel\" x=\"250.0\" y=\"72\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"288.5\" y=\"94\" text-anchor=\"middle\">8 Dha</text><rect class=\"d-lup\" x=\"13.0\" y=\"118\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"51.5\" y=\"140\" text-anchor=\"middle\">9 Dha</text><rect class=\"d-panel\" x=\"92.0\" y=\"118\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"130.5\" y=\"140\" text-anchor=\"middle\">10 Tin</text><rect class=\"d-panel\" x=\"171.0\" y=\"118\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"209.5\" y=\"140\" text-anchor=\"middle\">11 Tin</text><rect class=\"d-panel\" x=\"250.0\" y=\"118\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"288.5\" y=\"140\" text-anchor=\"middle\">12 Ta</text><rect class=\"d-gold\" x=\"13.0\" y=\"164\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"51.5\" y=\"186\" text-anchor=\"middle\">13 Ta</text><rect class=\"d-panel\" x=\"92.0\" y=\"164\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"130.5\" y=\"186\" text-anchor=\"middle\">14 Dhin</text><rect class=\"d-panel\" x=\"171.0\" y=\"164\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"209.5\" y=\"186\" text-anchor=\"middle\">15 Dhin</text><rect class=\"d-panel\" x=\"250.0\" y=\"164\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"288.5\" y=\"186\" text-anchor=\"middle\">16 Dha</text></svg>",
       "alt": "Sixteen boxes in four rows of four. Row 1: Dha Dhin Dhin Dha. Row 2: Dha Dhin Dhin Dha. Row 3: Dha Tin Tin Ta. Row 4: Ta Dhin Dhin Dha. Clap on beats 1, 5 and 13. Wave on beat 9.",
       "cap": "Clap on 1, 5 and 13. On 9, turn your palm up without a sound. That’s the “empty” beat, *khali*."
      },
      {
       "hear": [
        {
         "t": "Two rounds of tintal",
         "seq": [
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ],
          [
           [
            "low",
            "high"
           ],
           1
          ]
         ],
         "bpm": 110,
         "voice": "drum",
         "say": "Sixteen steady beats, twice. The low sound is there at the start. It drops out on beats 10 to 13, and comes back on 14."
        }
       ],
       "cap": "A rough sketch in drum tones. A tabla has many more kinds of sound than these two."
      },
      "Listen for the place where the **low sound disappears**. That’s how you can hear, without counting, that the cycle is turning toward home.",
      "Try it: play the button again, clap on 1, 5 and 13, and turn your palm up on 9. If you miss one, don’t stop. The circle comes back, and you can step in again at the next sam."
     ]
    },
    {
     "h": "Adi tala: count on your hand",
     "body": [
      "At a Carnatic concert, look at the audience. Many people keep the tala with their hands. **Adi tala** (*ah-dee*) has **8 beats**: 4 + 2 + 2.",
      {
       "fig": "<svg viewBox=\"0 0 340 116\"><text class=\"d-inkf\" x=\"12\" y=\"16\" text-anchor=\"start\">Adi tala: 4 + 2 + 2</text><rect class=\"d-gold\" x=\"13.0\" y=\"26\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"51.5\" y=\"48\" text-anchor=\"middle\">1 Clap</text><rect class=\"d-panel\" x=\"92.0\" y=\"26\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"130.5\" y=\"48\" text-anchor=\"middle\">2 Little</text><rect class=\"d-panel\" x=\"171.0\" y=\"26\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"209.5\" y=\"48\" text-anchor=\"middle\">3 Ring</text><rect class=\"d-panel\" x=\"250.0\" y=\"26\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"288.5\" y=\"48\" text-anchor=\"middle\">4 Middle</text><rect class=\"d-gold\" x=\"13.0\" y=\"72\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"51.5\" y=\"94\" text-anchor=\"middle\">5 Clap</text><rect class=\"d-lup\" x=\"92.0\" y=\"72\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"130.5\" y=\"94\" text-anchor=\"middle\">6 Wave</text><rect class=\"d-gold\" x=\"171.0\" y=\"72\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"209.5\" y=\"94\" text-anchor=\"middle\">7 Clap</text><rect class=\"d-lup\" x=\"250.0\" y=\"72\" width=\"77.0\" height=\"34\" rx=\"6\"/><text class=\"d-inkf\" x=\"288.5\" y=\"94\" text-anchor=\"middle\">8 Wave</text></svg>",
       "alt": "Eight boxes in two rows. 1 clap, 2 little finger, 3 ring finger, 4 middle finger, 5 clap, 6 wave, 7 clap, 8 wave.",
       "cap": "Clap your hand on your thigh, touch the fingers with your thumb or tap them on your leg, and turn your palm up for the wave."
      },
      {
       "h": "Your turn"
      },
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB4|B2 B2|B4|B2 B2|]",
       "bpm": 72,
       "alt": "Two rounds of adi tala’s claps on one line. Claps come on beats 1, 5 and 7 of each round of eight.",
       "cap": "Tap only the **claps**: beats 1, 5 and 7. Do the fingers and waves with your other hand, or in your head. The staff line is only for this tapping tool. Carnatic music has its own notation."
      },
      {
       "h": "Check your turn"
      },
      "Say it aloud: “**clap**, two, three, four, **clap**, wave, **clap**, wave”. If the claps come out long, short, short, you’ve got it."
     ]
    },
    {
     "h": "How it’s learned, and who made it",
     "body": [
      "For centuries, this music has passed from teacher to student, by listening and repeating, often over many years. Hindustani musicians call this bond *guru-shishya parampara*, or *ustad* and *shagird*. It’s one form of **[[music-oral-tradition|oral tradition]]**: knowledge kept in people rather than on paper.",
      {
       "table": [
        [
         "",
         "Hindustani",
         "Carnatic"
        ],
        [
         "Where",
         "North India, Pakistan, Bangladesh, Nepal",
         "South India"
        ],
        [
         "At the center",
         "Improvising on a raga, often around a short composition",
         "Composed songs called *kritis*, with improvising around them"
        ],
        [
         "Drum",
         "Tabla, or pakhavaj",
         "Mridangam"
        ],
        [
         "Names to look for",
         "Kishori Amonkar, Ravi Shankar, Zakir Hussain",
         "M. S. Subbulakshmi; the composers Tyagaraja, Dikshitar and Syama Sastri"
        ]
       ]
      }
     ]
    },
    {
     "h": "Hear it for real",
     "body": [
      {
       "video": [
        {
         "t": "Veena Sahasrabuddhe sings raga Rageshree, with explanations",
         "by": "OpenLearn, The Open University",
         "url": "https://www.open.edu/openlearn/history-the-arts/music/composition-and-improvisation-cross-cultural-perspective/content-section-2.1"
        },
        {
         "t": "L. Subramaniam and Ambi Subramaniam, violins, with mridangam and kanjira: a Carnatic concert (audio)",
         "by": "Smithsonian National Museum of Asian Art",
         "url": "https://archive.asia.si.edu/podcasts/related/subramaniam/progNotes.asp"
        },
        {
         "t": "About raga Deshkar, with recordings to listen to",
         "by": "Darbar",
         "url": "https://darbar.org/raga/deshkar/"
        }
       ],
       "note": "Our buttons are very simple. Listen to how a singer bends into a note, and how long one note can stay interesting."
      },
      "Carnatic music has a raga with the same five steps as Bhupali, too. It’s called **Mohanam**, and it has its own songs, phrases and gamaka.",
      "A Hindustani performance often opens with an **alap** (*ah-lahp*): no drum, no fixed beat, only the raga, unfolding note by note over the drone. The tabla joins later, and the cycle begins. A Carnatic concert moves through many songs, and one of them grows into the big main piece. Then the drummer may get a solo, the *tani avartanam*. If you listen to only two minutes, listen to the moment when the drum comes in.",
      {
       "terms": [
        "music-raga",
        "music-tala",
        "music-oral-tradition"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u6-l3-x1",
     "after": 1,
     "type": "keys",
     "q": "With sa on **C**, play the five notes of Bhupali going up, and finish on high sa.",
     "piano": {
      "from": "C4",
      "to": "C5",
      "steps": [
       {
        "ask": "**Sa**",
        "ok": [
         "C4"
        ],
        "hint": "Sa is on C here, just left of the two black keys.",
        "yes": "Sa."
       },
       {
        "ask": "**Re**",
        "ok": [
         "D4"
        ],
        "hint": "Re is the next white key, D.",
        "yes": "Re."
       },
       {
        "ask": "**Ga**",
        "ok": [
         "E4"
        ],
        "hint": "Ga is E, just right of the two black keys.",
        "yes": "Ga."
       },
       {
        "ask": "**Pa** (skip ma)",
        "ok": [
         "G4"
        ],
        "hint": "Skip F. Pa is G.",
        "yes": "Pa."
       },
       {
        "ask": "**Dha**",
        "ok": [
         "A4"
        ],
        "hint": "Dha is A, the next white key.",
        "yes": "Dha."
       },
       {
        "ask": "High **sa** (skip ni)",
        "ok": [
         "C5"
        ],
        "hint": "Skip B. High sa is the last key.",
        "yes": "Home, one octave up."
       }
      ],
      "done": "Sa, re, ga, pa, dha, sa."
     },
     "why": "Bhupali leaves out ma and ni, so you played its notes. The raga itself begins when you know how to give ga extra weight and how to move."
    },
    {
     "id": "m1u6-l3-x2",
     "after": 3,
     "type": "tap",
     "q": "Tap the **claps** of tintal: beats 1, 5 and 13. On beat 9, wave: don’t tap.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nB4|B4|z4|B4|]",
     "scoreAlt": "Four bars of four beats. A clap on the first beat of bars 1, 2 and 4. Bar 3 is silent.",
     "bpm": 96,
     "why": "Tintal has four groups of four. The third group starts with a wave, so the hand is silent on beat 9. When the clap is missing, everyone knows where they are."
    },
    {
     "id": "m1u6-l3-x3",
     "after": 2,
     "type": "sort",
     "q": "Is it part of a raga, or part of a tala?",
     "buckets": [
      "Raga",
      "Tala"
     ],
     "items": [
      {
       "t": "A phrase that everyone recognizes",
       "b": 0,
       "why": "A raga has typical phrases that listeners recognize."
      },
      {
       "t": "A cycle of 16 beats",
       "b": 1,
       "why": "The cycle of 16 beats is called tintal, and it’s a tala."
      },
      {
       "t": "Notes that get extra weight",
       "b": 0,
       "why": "Each raga has notes that get extra weight. In Bhupali, for example, it’s ga."
      },
      {
       "t": "Sam, the beat where everyone meets",
       "b": 1,
       "why": "Sam is beat 1 of the cycle, so it belongs to the tala."
      },
      {
       "t": "A time of day",
       "b": 0,
       "why": "Many Hindustani ragas belong to a certain time of day."
      },
      {
       "t": "Claps and waves",
       "b": 1,
       "why": "The claps and waves show where you are in the cycle."
      }
     ]
    },
    {
     "id": "m1u6-l3-x4",
     "after": 4,
     "type": "order",
     "q": "Put one round of adi tala in order.",
     "items": [
      {
       "t": "Clap, then count three fingers",
       "why": "The round begins here, with beats 1 to 4."
      },
      {
       "t": "Clap for the second time",
       "why": "The second clap is on beat 5."
      },
      {
       "t": "Wave for the first time",
       "why": "The first wave is on beat 6."
      },
      {
       "t": "Clap for the third time",
       "why": "The third clap is on beat 7."
      },
      {
       "t": "Wave for the last time",
       "why": "The last wave is on beat 8. Then the round starts again."
      }
     ]
    },
    {
     "id": "m1u6-l3-x5",
     "after": 4,
     "type": "number",
     "q": "A Carnatic song goes around adi tala four times. How many **claps** does your hand make? Don’t count the fingers or waves.",
     "answer": 12,
     "tol": 0,
     "unit": "claps",
     "why": "Each round has 3 claps (on beats 1, 5 and 7), and the song goes around four times: 4 × 3 = 12.",
     "wrongs": [
      {
       "v": 32,
       "why": "You counted all the beats: 4 × 8. Only three beats in each round are claps."
      },
      {
       "v": 20,
       "why": "You counted the waves, too. There are two in each round."
      }
     ],
     "hint2": "How many claps are in one round?"
    },
    {
     "id": "m1u6-l3-x6",
     "after": 2,
     "type": "mcq",
     "q": "Listen to one phrase, a sketch in computer tones. Which note does it **rest on the longest**?",
     "hear": [
      {
       "t": "The phrase",
       "bpm": 76,
       "tracks": [
        {
         "voice": "flute",
         "seq": [
          [
           "C4",
           0.5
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
           "G4",
           0.5
          ],
          [
           "A4",
           4
          ],
          [
           "G4",
           0.5
          ],
          [
           "A4",
           1.5
          ]
         ]
        },
        {
         "voice": "pluck",
         "seq": [
          [
           [
            "C3",
            "G3"
           ],
           4
          ],
          [
           [
            "C3",
            "G3"
           ],
           4
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "The highest note",
       "ok": true,
       "why": "The melody climbs to its top note and stays there."
      },
      {
       "t": "The lowest note",
       "why": "The melody touches its lowest note only at the start."
      },
      {
       "t": "A note in the middle",
       "why": "The melody passes quickly through the notes in the middle."
      }
     ]
    },
    {
     "id": "m1u6-l3-x7",
     "after": 2,
     "type": "explain",
     "q": "A friend says, “A raga is just the Indian word for a scale.” What would you add? Use two or three sentences.",
     "size": "2–3 sentences",
     "model": "A raga does have a set of notes, so your friend is partly right. But it also has notes that get extra weight, a way to go up and down, typical phrases, slides and a mood. That’s why Bhupali and Deshkar can share five notes and still be two different ragas.",
     "points": [
      "Agrees that a raga has a set of notes",
      "Adds at least two more things that belong to it",
      "Gives an example, such as two ragas with the same notes"
     ]
    }
   ],
   "apply": {
    "intro": "Tala is something that you can carry in your hands.",
    "tasks": [
     {
      "t": "Keep adi tala for one minute",
      "how": [
       "Walk, or tap your foot, at a calm, steady speed.",
       "Do the hand pattern: clap, little, ring, middle, clap, wave, clap, wave.",
       "If you get lost, stop, breathe, and start again on the clap."
      ],
      "write": "I kept it going for about … rounds. I got lost at…"
     },
     {
      "t": "Follow the claps in a recording",
      "how": [
       "Open one of the links in the lesson.",
       "Try to find a beat that returns, and mark it with a tap on the table."
      ],
      "write": "I listened to… I could / couldn’t find the cycle. What helped was…"
     }
    ],
    "proof": "How many rounds you kept, or where you got lost."
   },
   "sources": [
    {
     "t": "Darbar: raga Deshkar, and how it differs from Bhoopali",
     "url": "https://darbar.org/raga/deshkar/"
    },
    {
     "t": "Darbar: Carnatic Rhythms 101",
     "url": "https://darbar.org/carnatic-rhythms-101-how-to-slap-your-thigh-like-a-pro/"
    },
    {
     "t": "David Nelson, Karnatak Tala (Garland Encyclopedia of World Music)",
     "url": "https://music.arts.uci.edu/abauer/148_2018/readings/Nelson_Karnatak_Tala_India_Garland.pdf"
    },
    {
     "t": "Parag Chordia, Stanford: Listener’s Guide to Solo Tabla",
     "url": "https://ccrma.stanford.edu/~pchordia/soloTablaNotes.htm"
    },
    {
     "t": "University of Washington, Music 428: thekas of common talas",
     "url": "https://sites.math.washington.edu/~gangolli/Music428Thekas.html"
    }
   ]
  },
  {
   "id": "m1u6-l4",
   "title": "Many rhythms at once: West Africa and across the Atlantic",
   "minutes": 55,
   "goals": [
    "Hear several rhythms at the same time, and follow one of them",
    "Tap the Ewe bell pattern that holds a whole ensemble together",
    "Explain how this music crossed the Atlantic, slavery included",
    "Tap a clave rhythm from Cuba"
   ],
   "hook": {
    "q": "In an Ewe drumming group in Ghana, one small part repeats almost without change while the lead drum “talks”. Everyone listens to it to know where they are. Which part is it?",
    "options": [
     "The largest drum",
     "An iron bell",
     "A singer who counts aloud"
    ],
    "answer": 1,
    "reveal": "**An iron bell.** In many pieces, a double bell called **gankogui** plays one short pattern from beginning to end. Drummers, singers and dancers all place themselves against it. The clock isn’t the biggest drum. It’s the bell."
   },
   "learn": [
    {
     "h": "One bell, then the beat under it",
     "body": [
      {
       "lead": "Start with the bell alone. Then add the dancers’ steps."
      },
      {
       "hear": [
        {
         "t": "The bell alone",
         "bpm": 150,
         "voice": "pluck",
         "seq": [
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ],
          [
           null,
           0.5
          ],
          [
           72,
           0.5
          ]
         ],
         "say": "Seven strokes in each round of twelve quick pulses: long, long, short, long, long, long, short."
        },
        {
         "t": "The bell and the steps",
         "bpm": 150,
         "tracks": [
          {
           "voice": "pluck",
           "seq": [
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             72,
             0.5
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             "low",
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ]
           ]
          }
         ],
         "say": "The same bell, with four low, even beats under each round."
        }
       ],
       "cap": "A rough sketch in computer tones. A real gankogui has two pitches, and a player gives it life."
      },
      "Did the bell sound different when the steps came in? The bell didn’t change. **You** found the beat under it.",
      "The Ewe people (roughly *eh-veh*) have their homeland in southeastern Ghana, southern Togo and nearby Benin. In their communities, drumming, singing and dancing belong together. In English, teachers often say **dance-drumming**, because the music isn’t complete without the steps.",
      "Everybody can have a part: some play, some sing, many clap or dance. A leader sings a line, and the group answers: that’s [[music-call-and-response|call and response]]. The music belongs to occasions, too, such as festivals, funerals and the installing of a chief. A piece can also tell history. Agbekor, for example, is remembered as a dance of warriors."
     ]
    },
    {
     "h": "See the twelve pulses",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 136\"><text class=\"d-inkf\" x=\"8\" y=\"23\" text-anchor=\"start\">Bell</text><rect class=\"d-gold\" x=\"107.0\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"125.8\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"144.7\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"163.5\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"182.3\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"201.2\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"220.0\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"238.8\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"257.7\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"276.5\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"295.3\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"314.2\" y=\"8\" width=\"16.8\" height=\"22\" rx=\"4\"/><text class=\"d-inkf\" x=\"8\" y=\"55\" text-anchor=\"start\">Steps</text><rect class=\"d-rose\" x=\"107.0\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"125.8\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"144.7\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-rose\" x=\"163.5\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"182.3\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"201.2\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-rose\" x=\"220.0\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"238.8\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"257.7\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-rose\" x=\"276.5\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"295.3\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"314.2\" y=\"40\" width=\"16.8\" height=\"22\" rx=\"4\"/><text class=\"d-inkf\" x=\"8\" y=\"87\" text-anchor=\"start\">Helper</text><rect class=\"d-lup\" x=\"107.0\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"125.8\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-lup\" x=\"144.7\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"163.5\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-lup\" x=\"182.3\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"201.2\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-lup\" x=\"220.0\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"238.8\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-lup\" x=\"257.7\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"276.5\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-lup\" x=\"295.3\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"314.2\" y=\"72\" width=\"16.8\" height=\"22\" rx=\"4\"/><text class=\"s\" x=\"115.4\" y=\"114\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"134.3\" y=\"114\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"153.1\" y=\"114\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"171.9\" y=\"114\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"190.8\" y=\"114\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"209.6\" y=\"114\" text-anchor=\"middle\">6</text><text class=\"s\" x=\"228.4\" y=\"114\" text-anchor=\"middle\">7</text><text class=\"s\" x=\"247.3\" y=\"114\" text-anchor=\"middle\">8</text><text class=\"s\" x=\"266.1\" y=\"114\" text-anchor=\"middle\">9</text><text class=\"s\" x=\"284.9\" y=\"114\" text-anchor=\"middle\">10</text><text class=\"s\" x=\"303.8\" y=\"114\" text-anchor=\"middle\">11</text><text class=\"s\" x=\"322.6\" y=\"114\" text-anchor=\"middle\">12</text></svg>",
       "alt": "Three rows of twelve boxes. The bell plays on 1, 3, 5, 6, 8, 10 and 12. The steps come on 1, 4, 7 and 10. The third row plays on 1, 3, 5, 7, 9 and 11.",
       "cap": "One round, from left to right. The third row is a helper part that we added, so that you can see the crossing."
      },
      "Look at column 1: everyone meets there. Then the rows drift apart, and they cross again on the way. When two or more different rhythms run at the same time like this, English-speaking writers call it **[[music-polyrhythm|polyrhythm]]**. The Ewe drummer and teacher C. K. Ladzekpo compares the main beat to a purpose in life. The beat that crosses it is like an obstacle on the way.",
      {
       "h": "Your turn"
      },
      {
       "tap": "M:12/8\nL:1/8\nK:C clef=perc stafflines=1\nB2 B2 B B2 B2 B2 B|B2 B2 B B2 B2 B2 B|]",
       "bpm": 60,
       "alt": "The bell pattern, twice. In each round of twelve pulses there are seven strokes: long, long, short, long, long, long, short.",
       "cap": "Tap the bell. Say it first: “long, long, short, long, long, long, short”. The staff notation is only for this tool. Many players learn the pattern by ear and by speaking it."
      }
     ]
    },
    {
     "h": "Three against two",
     "body": [
      "Here’s one of the smallest crossings. One hand plays two even beats while the other plays three, in the same length of time.",
      {
       "hear": [
        {
         "t": "Two",
         "bpm": 100,
         "voice": "drum",
         "seq": [
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ]
         ],
         "say": "Even low beats."
        },
        {
         "t": "Three",
         "bpm": 100,
         "voice": "drum",
         "seq": [
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ]
         ],
         "say": "Even high beats, a little faster."
        },
        {
         "t": "Both",
         "bpm": 100,
         "tracks": [
          {
           "voice": "drum",
           "seq": [
            [
             "low",
             1.5
            ],
            [
             "low",
             1.5
            ],
            [
             "low",
             1.5
            ],
            [
             "low",
             1.5
            ],
            [
             "low",
             1.5
            ],
            [
             "low",
             1.5
            ],
            [
             "low",
             1.5
            ],
            [
             "low",
             1.5
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ],
            [
             "high",
             1
            ]
           ]
          }
         ],
         "say": "They start together, separate, and meet again: together, right, left, right."
        }
       ],
       "cap": "A rough sketch. Tap it with two hands on the table: “together, right, left, right”."
      },
      {
       "tip": "Tap the slower part with your foot first. Add your hand only when the foot runs by itself."
      },
      "Now a small discovery. Listen to **Both** again, and decide that the low drum is your foot. Then listen once more, and decide that the high drum is. The sound is the same, but the music feels different. Players of this music use that all the time."
     ]
    },
    {
     "h": "More than rhythm",
     "body": [
      "An Ewe ensemble has bells, rattles (*axatse*) and several drums. The lead drummer guides the dancers with signals, and drum patterns can follow the tones and rhythm of spoken Ewe. So a drum phrase can carry words.",
      "That changes how you listen. A repeated drum figure may be a sentence that the community knows: a proverb, a greeting, a tease. Outsiders hear “a rhythm”. Insiders may hear someone speaking.",
      "The Ghanaian scholar **Kofi Agawu** has a warning for all of us. For a long time, writers from outside described “African music” as if it were one thing, and as if it were only rhythm. Africa has more than fifty countries and a huge number of musical traditions: choirs, lutes, harps, xylophones, court orchestras, pop. This lesson shows just a small part of one region."
     ]
    },
    {
     "h": "Across the Atlantic, by force",
     "body": [
      "From the 1500s to the 1800s, European and American traders forced about **12.5 million** African people onto ships to the Americas. Nearly **two million died** on the way. More went to Brazil than to any other country. Those who survived were enslaved, and so were their children.",
      "They couldn’t bring much. They did carry songs, rhythms, languages, faiths and skills. Enslavers often feared the drums, because drums could call people together. After an uprising in 1739, the colony of South Carolina passed a law that banned enslaved people from using drums and horns. People used voices, hands, feet and whatever they had.",
      "So this music didn’t “spread” like a fashion. People kept it, changed it and made new music, under violence that was meant to break them. It gave comfort, memory, worship, news and joy, and at times a way to resist."
     ]
    },
    {
     "h": "New music in new places",
     "body": [
      {
       "table": [
        [
         "Where",
         "Music",
         "Something to listen for"
        ],
        [
         "Cuba",
         "Rumba",
         "Voices, drums, and two sticks called *claves*"
        ],
        [
         "Bahia, Brazil",
         "Samba de roda",
         "A circle of people who clap, sing and dance"
        ],
        [
         "United States",
         "Spirituals, blues, gospel, jazz",
         "Call and answer, and notes placed around the beat"
        ],
        [
         "Pacific coast of Colombia and Ecuador",
         "Marimba music",
         "A palm-wood marimba with drums and shakers"
        ]
       ]
      },
      "In Cuba, two hardwood sticks play a short pattern that the whole band follows, much as an Ewe group follows its bell. Scholars see family ties between such patterns, but no single, simple path from one to the other. People from many parts of West and Central Africa met there, and Spanish music played a part, too.",
      "The same is true in the north. The banjo grew out of lutes and gourd instruments that Africans remembered and built again. Spirituals and work songs led toward blues, gospel and jazz, and from there toward much of the pop music that’s played around the world today.",
      {
       "hear": [
        {
         "t": "Son clave",
         "bpm": 170,
         "tracks": [
          {
           "voice": "drum",
           "seq": [
            [
             "clap",
             0.5
            ],
            [
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
            ],
            [
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
            ],
            [
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
            ],
            [
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
            ],
            [
             null,
             0.5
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
             null,
             0.5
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
             null,
             0.5
            ],
            [
             null,
             0.5
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             [
              "low"
             ],
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ],
            [
             null,
             0.5
            ]
           ]
          }
         ],
         "say": "Three strokes, then two: long, long, short, and after a rest, two more. Low, even beats run under them."
        }
       ],
       "cap": "A rough sketch of the pattern known as 3–2 son clave."
      },
      {
       "tap": "M:4/4\nL:1/8\nK:C clef=perc stafflines=1\nB3 B3 B2|z2 B2 B4|B3 B3 B2|z2 B2 B4|]",
       "bpm": 84,
       "alt": "The clave pattern, twice. In the first bar, strokes on beat 1, after beat 2, and on beat 4. In the second bar, strokes on beats 2 and 3.",
       "cap": "Three strokes in the first bar, two in the second. The second stroke comes just **after** beat 2."
      },
      "Some of these rhythms are sacred, for example in Afro-Brazilian Candomblé and Cuban Santería. We don’t turn those into buttons. They belong to ceremonies and to the people who are trained to play them."
     ]
    },
    {
     "h": "Hear the people whose music it is",
     "body": [
      {
       "video": [
        {
         "t": "“Agbadza at Tufts”: a film about the Ewe music and dance Agbadza, and about David Locke’s work with the Ewe master drummer Gideon Foli Alorwoyie",
         "by": "Tufts Digital Library",
         "url": "https://dl.tufts.edu/concern/videos/41687z415"
        },
        {
         "t": "Rumba in Cuba: UNESCO’s page about the music, the dances and the people",
         "by": "UNESCO Intangible Cultural Heritage",
         "url": "https://ich.unesco.org/en/RL/rumba-in-cuba-a-festive-combination-of-music-and-dances-and-all-the-practices-associated-01185"
        },
        {
         "t": "Samba de roda of the Recôncavo of Bahia",
         "by": "UNESCO Intangible Cultural Heritage",
         "url": "https://ich.unesco.org/en/RL/samba-de-roda-of-the-reconcavo-of-bahia-00101"
        }
       ],
       "note": "Choose one sound, such as the bell or the clapping, and follow only that one for a minute."
      },
      {
       "terms": [
        "music-polyrhythm"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u6-l4-x1",
     "after": 1,
     "type": "tap",
     "q": "Tap the bell pattern again. This time, feel a slow, even step under it.",
     "tap": "M:12/8\nL:1/8\nK:C clef=perc stafflines=1\nB2 B2 B B2 B2 B2 B|B2 B2 B B2 B2 B2 B|]",
     "scoreAlt": "The bell pattern, twice. Seven strokes in each round of twelve pulses.",
     "bpm": 66,
     "why": "The strokes fall on pulses 1, 3, 5, 6, 8, 10 and 12. The steps fall on 1, 4, 7 and 10, so they meet the bell only on 1 and 10."
    },
    {
     "id": "m1u6-l4-x2",
     "after": 5,
     "type": "tap",
     "q": "Tap the 3–2 son clave.",
     "tap": "M:4/4\nL:1/8\nK:C clef=perc stafflines=1\nB3 B3 B2|z2 B2 B4|B3 B3 B2|z2 B2 B4|]",
     "scoreAlt": "The clave pattern, twice: three strokes in one bar, two in the next.",
     "bpm": 92,
     "why": "The pattern has three strokes and then two. In the first bar, the second stroke comes just after beat 2. You don’t expect it there, and this makes the rhythm pull you along."
    },
    {
     "id": "m1u6-l4-x3",
     "after": 2,
     "type": "mcq",
     "q": "Listen to these two computer sketches. In which one do **two different speeds** run at the same time?",
     "hear": [
      {
       "t": "Sound 1",
       "bpm": 100,
       "tracks": [
        {
         "voice": "drum",
         "seq": [
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ],
          [
           "high",
           1
          ]
         ]
        }
       ]
      },
      {
       "t": "Sound 2",
       "bpm": 100,
       "tracks": [
        {
         "voice": "drum",
         "seq": [
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ],
          [
           "low",
           1.5
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           "high",
           1.5
          ],
          [
           "high",
           1.5
          ],
          [
           "high",
           1.5
          ],
          [
           "high",
           1.5
          ],
          [
           "high",
           1.5
          ],
          [
           "high",
           1.5
          ],
          [
           "high",
           1.5
          ],
          [
           "high",
           1.5
          ]
         ]
        }
       ]
      }
     ],
     "options": [
      {
       "t": "Sound 2",
       "why": "In Sound 2, you hear both the high and the low drum, but they always play together."
      },
      {
       "t": "Sound 1",
       "ok": true,
       "why": "In Sound 1, one drum plays two even beats while the other plays three in the same time."
      },
      {
       "t": "Both",
       "why": "In one of them, the two drums never separate."
      }
     ]
    },
    {
     "id": "m1u6-l4-x4",
     "after": 1,
     "type": "number",
     "q": "One part plays 4 even beats in a round, and another plays 6 even beats in the same time. How many times do they hit at the same moment in one round?",
     "answer": 2,
     "tol": 0,
     "unit": "times",
     "why": "Count in twelve pulses. The 4-beat part plays on 1, 4, 7, 10. The 6-beat part plays on 1, 3, 5, 7, 9, 11. They share 1 and 7.",
     "wrongs": [
      {
       "v": 1,
       "why": "They do meet on pulse 1. Look in the middle of the round, too."
      },
      {
       "v": 4,
       "why": "You gave the number of beats in the slower part. Most of them fall between the beats of the other part."
      }
     ],
     "hint2": "Write 1 to 12. Mark every third number from 1, and every second number from 1."
    },
    {
     "id": "m1u6-l4-x5",
     "after": 4,
     "type": "spot",
     "q": "Imagine that a museum label says this. Tap the parts that are **wrong or misleading**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "African music spread to the Americas because it was popular with travelers.",
       "flag": true,
       "why": "The label hides what happened. Millions of people were taken by force and enslaved, and they kept and remade their music."
      },
      " ",
      {
       "t": "In South Carolina, a law of the 1700s banned enslaved people from using drums.",
       "flag": false,
       "why": "This is right. The law came after an uprising in 1739."
      },
      " ",
      {
       "t": "African music is mostly rhythm.",
       "flag": true,
       "why": "Kofi Agawu and others show how much is missing here: melody, harmony, words, and whole traditions."
      },
      " ",
      {
       "t": "Samba de roda comes from Bahia, in Brazil.",
       "flag": false,
       "why": "This is right. Samba de roda is from the Recôncavo, a region in the state of Bahia."
      }
     ]
    },
    {
     "id": "m1u6-l4-x6",
     "after": 5,
     "type": "match",
     "q": "Match each word with what it is.",
     "pairs": [
      [
       "Gankogui",
       "A double iron bell",
       "The pattern of this bell guides the whole Ewe ensemble."
      ],
      [
       "Axatse",
       "A rattle",
       "The axatse plays in the Ewe ensemble, together with the bell."
      ],
      [
       "Claves",
       "Two hardwood sticks",
       "The claves play the pattern that a Cuban band follows."
      ],
      [
       "Samba de roda",
       "A circle of song, clapping and dance",
       "People sing, clap and dance in a circle. Samba de roda is from Bahia, Brazil."
      ]
     ]
    },
    {
     "id": "m1u6-l4-x7",
     "after": 4,
     "type": "explain",
     "q": "In three or four sentences, tell a friend why it matters to mention slavery when we talk about blues, rumba or samba.",
     "size": "3–4 sentences",
     "model": "The people who made this music, or their parents and grandparents, had been taken from Africa by force and enslaved. They kept rhythms and songs alive under violence, and they created something new with them. If we leave that out, the music looks like a happy accident. Telling it gives credit to the people who carried it.",
     "points": [
      "Says that people were taken by force",
      "Says that they kept music alive and made new music",
      "Says why credit or memory matters"
     ]
    }
   ],
   "apply": {
    "intro": "Two rhythms at once feel strange at first, and then suddenly they don’t.",
    "tasks": [
     {
      "t": "Three against two, at the table",
      "how": [
       "Say slowly: “together, right, left, right”.",
       "Hit with both hands on “together”, then follow the words.",
       "Go around ten times. Slow is good."
      ],
      "write": "After … rounds it felt… The hard part was…"
     },
     {
      "t": "Follow one part",
      "how": [
       "Open one of the links, or play any song with several drums.",
       "Choose one instrument. Follow only that one for a minute."
      ],
      "write": "I followed the… It repeated / changed when…"
     }
    ],
    "proof": "One sentence about the moment when the two rhythms came together, or didn’t yet."
   },
   "sources": [
    {
     "t": "C. K. Ladzekpo, Foundation Course in African Dance-Drumming: cross rhythms",
     "url": "https://richardhodges.com/ladzekpo/SixFour.html"
    },
    {
     "t": "C. K. Ladzekpo, Foundation Course in African Dance-Drumming: the drums and the bell",
     "url": "https://richardhodges.com/ladzekpo/Drums.html"
    },
    {
     "t": "Kofi Agawu, Structural Analysis or Cultural Analysis? The “Standard Pattern” of West African Rhythm (2006)",
     "url": "https://academicworks.cuny.edu/gc_pubs/935/"
    },
    {
     "t": "SlaveVoyages: estimates of the Trans-Atlantic slave trade",
     "url": "https://legacy.slavevoyages.org/assessment/estimates"
    },
    {
     "t": "US National Park Service: The Superpower of Singing, Music and the Struggle Against Slavery",
     "url": "https://www.nps.gov/articles/000/the-superpower-of-singing-music-and-the-struggle-against-slavery.htm"
    },
    {
     "t": "UNESCO: Marimba music of the Colombian South Pacific and Esmeraldas, Ecuador",
     "url": "https://ich.unesco.org/en/RL/marimba-music-traditional-chants-and-dances-from-the-colombia-south-pacific-region-and-esmeraldas-province-of-ecuador-01099"
    },
    {
     "t": "UNESCO: Samba de Roda of the Recôncavo of Bahia",
     "url": "https://ich.unesco.org/en/RL/samba-de-roda-of-the-reconcavo-of-bahia-00101"
    }
   ]
  },
  {
   "id": "m1u6-l5",
   "title": "Gongs and other tunings: gamelan in Java and Bali",
   "minutes": 50,
   "goals": [
    "Hear a cycle that ends, rather than begins, on the big gong",
    "Tell sléndro and pélog apart by their steps",
    "Explain why one gamelan’s instruments don’t fit into another set",
    "Hear how two Balinese parts lock together into one fast line"
   ],
   "hook": {
    "q": "A village in Java has two complete gamelan sets. One metal instrument in the first set is broken. Can players borrow the same instrument from the second set?",
    "options": [
     "Usually not: each set has its own tuning",
     "Yes: all sets have the same notes",
     "Only if both sets are the same size"
    ],
    "answer": 0,
    "reveal": "**Usually not.** A gamelan is made and tuned as **one family**. There’s no common standard such as the piano’s, so the “same” note in another set can be clearly higher or lower. Many sets have their own names, and players treat them with great respect."
   },
   "learn": [
    {
     "h": "Wait for the gong",
     "body": [
      {
       "lead": "Count to eight, again and again. Notice where the deepest sound comes."
      },
      {
       "hear": [
        {
         "t": "Two rounds",
         "bpm": 80,
         "tracks": [
          {
           "voice": "pluck",
           "seq": [
            [
             64.8,
             1
            ],
            [
             62.4,
             1
            ],
            [
             64.8,
             1
            ],
            [
             60,
             1
            ],
            [
             64.8,
             1
            ],
            [
             67.2,
             1
            ],
            [
             64.8,
             1
            ],
            [
             62.4,
             1
            ],
            [
             64.8,
             1
            ],
            [
             62.4,
             1
            ],
            [
             64.8,
             1
            ],
            [
             60,
             1
            ],
            [
             64.8,
             1
            ],
            [
             67.2,
             1
            ],
            [
             64.8,
             1
            ],
            [
             62.4,
             1
            ]
           ]
          },
          {
           "voice": "gong",
           "seq": [
            [
             null,
             7
            ],
            [
             36,
             1
            ],
            [
             null,
             7
            ],
            [
             36,
             1
            ]
           ]
          }
         ],
         "say": "Eight even notes, twice. The deep gong sounds on the eighth note, at the end of each round."
        }
       ],
       "cap": "A rough sketch in computer tones. A real gong is felt in the body as much as heard."
      },
      "If you’re used to counting “ONE, two, three, four”, you may expect the big sound at the start. In Java, players usually feel the strong beat at the **end** of a group. The cycle leads **toward** the gong, and the gong completes it.",
      {
       "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nz4|z3 B|z4|z3 B|]",
       "bpm": 80,
       "alt": "Four bars of four beats. The only strokes come on the last beat of bar 2 and the last beat of bar 4.",
       "cap": "You’re the gong player. Count to eight, and play only on **8**. Waiting well is part of the skill."
      },
      "Smaller gongs divide the long cycle into parts, like quarters on a clock face. After a while, you don’t count anymore. You feel the big gong coming."
     ]
    },
    {
     "h": "One orchestra, many layers",
     "body": [
      "A **[[music-gamelan|gamelan]]** (*gah-meh-lahn*) is an ensemble, mostly of gongs and metal bars, often bronze, with drums. It often includes voices, a flute, a fiddle and more. It plays for dance, theater, shadow puppets, ceremonies, and for its own sake. Java and Bali have different styles, and there are others in Indonesia. UNESCO added gamelan to its list of living heritage in 2021.",
      {
       "table": [
        [
         "Layer in a Javanese gamelan",
         "Instruments",
         "What it does"
        ],
        [
         "Marks the big cycle",
         "Gong ageng, kempul, kenong",
         "Shows where you are, like a map of time"
        ],
        [
         "Core melody",
         "Saron, slenthem",
         "Plays steady, plain notes"
        ],
        [
         "Flowing around it",
         "Bonang, gendèr, gambang, rebab, voices",
         "Weaves faster or freer lines"
        ],
        [
         "Leads the time",
         "Kendhang (drums)",
         "Gives signals to speed up, slow down or stop"
        ]
       ]
      },
      "No player is “the star”. Many musicians say that a good player listens to all the others first.",
      "The drummer leads without a stick or a podium. A few strokes on the kendhang say “slower”, and the core melody stretches out like a rubber band. Then the fast instruments have room for twice as many notes. The core gets calmer, and the surface gets busier, at the same time."
     ]
    },
    {
     "h": "Two tunings: sléndro and pélog",
     "body": [
      "A tuning system is called a **laras**. There are two main ones. **Sléndro** (*slen-dro*) has five notes in an octave, with steps of roughly similar size. **Pélog** (*pay-log*) has seven, with small and large steps mixed, and most pieces use five of them at a time.",
      {
       "hear": [
        {
         "t": "Sléndro, a sketch",
         "seq": [
          [
           60,
           1
          ],
          [
           62.4,
           1
          ],
          [
           64.8,
           1
          ],
          [
           67.2,
           1
          ],
          [
           69.6,
           1
          ],
          [
           72,
           2
          ]
         ],
         "bpm": 84,
         "voice": "gong",
         "say": "Five steps of the same size, up one octave."
        },
        {
         "t": "Pélog, a sketch",
         "seq": [
          [
           60,
           1
          ],
          [
           61.4,
           1
          ],
          [
           62.8,
           1
          ],
          [
           65.5,
           1
          ],
          [
           66.8,
           1
          ],
          [
           68,
           1
          ],
          [
           69.5,
           1
          ],
          [
           72,
           2
          ]
         ],
         "bpm": 84,
         "voice": "gong",
         "say": "Seven steps up one octave: some small, some large."
        }
       ],
       "cap": "Rough sketches, not the tuning of any real gamelan. For sléndro we made all five steps equal, which real sets don’t do. For pélog we only show the idea of small and large steps."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 120\"><text class=\"d-inkf\" x=\"12\" y=\"22\" text-anchor=\"start\">Sléndro (sketch)</text><path class=\"d-soft\" stroke-width=\"1.5\" d=\"M20 36H320\"/><circle class=\"d-gold\" cx=\"20.0\" cy=\"36\" r=\"7\"/><circle class=\"d-gold\" cx=\"80.0\" cy=\"36\" r=\"7\"/><circle class=\"d-gold\" cx=\"140.0\" cy=\"36\" r=\"7\"/><circle class=\"d-gold\" cx=\"200.0\" cy=\"36\" r=\"7\"/><circle class=\"d-gold\" cx=\"260.0\" cy=\"36\" r=\"7\"/><circle class=\"d-gold\" cx=\"320.0\" cy=\"36\" r=\"7\"/><text class=\"d-inkf\" x=\"12\" y=\"80\" text-anchor=\"start\">Pélog (sketch)</text><path class=\"d-soft\" stroke-width=\"1.5\" d=\"M20 94H320\"/><circle class=\"d-rose\" cx=\"20.0\" cy=\"94\" r=\"7\"/><circle class=\"d-rose\" cx=\"55.0\" cy=\"94\" r=\"7\"/><circle class=\"d-rose\" cx=\"90.0\" cy=\"94\" r=\"7\"/><circle class=\"d-rose\" cx=\"157.5\" cy=\"94\" r=\"7\"/><circle class=\"d-rose\" cx=\"190.0\" cy=\"94\" r=\"7\"/><circle class=\"d-rose\" cx=\"220.0\" cy=\"94\" r=\"7\"/><circle class=\"d-rose\" cx=\"257.5\" cy=\"94\" r=\"7\"/><circle class=\"d-rose\" cx=\"320.0\" cy=\"94\" r=\"7\"/></svg>",
       "alt": "Two lines for one octave. On the sléndro line, six dots are the same distance apart. On the pélog line, eight dots have small and large gaps.",
       "cap": "The dots show the notes of our two sketches. Even gaps above, uneven gaps below."
      },
      "A full Javanese gamelan is really two sets in one: a sléndro set and a pélog set, side by side. Players turn around to change from one to the other.",
      "Each tuning also has several modes, called **pathet** (*pah-tet*). They help to decide which notes feel important, and in a Javanese shadow-puppet play they follow the hours of the night. So here, too, the scale is only the beginning."
     ]
    },
    {
     "h": "Every set has its own voice",
     "body": [
      "Makers tune the bars and gongs by ear, and file or hammer them until the set sounds right **with itself**. When researchers measure famous sets, the numbers differ from set to set. That isn’t bad tuning. Musicians enjoy the special color of each one, as you’d know a friend’s voice.",
      "In Bali, many instruments come in **pairs**. One of the two is tuned slightly higher than the other. Together they make a shimmer, a wave in the sound, called **ombak** (*om-bahk*).",
      {
       "hear": [
        {
         "t": "One note",
         "seq": [
          [
           69,
           4
          ]
         ],
         "bpm": 60,
         "voice": "gong",
         "say": "One steady metal note."
        },
        {
         "t": "The same note, as a pair",
         "seq": [
          [
           [
            69,
            69.27
           ],
           4
          ]
         ],
         "bpm": 60,
         "voice": "gong",
         "say": "Two notes that are very close together. The sound seems to tremble quickly."
        }
       ],
       "cap": "A rough sketch. In Bali, the speed of the wave is chosen with care."
      },
      "So [[music-tuning|tuning]] doesn’t always mean “make both exactly the same”. Here, the small difference **is** the beauty."
     ]
    },
    {
     "h": "Two players, one fast line",
     "body": [
      "Balinese music can be amazingly fast. One secret is **kotekan** (*koh-teh-kahn*): two parts that interlock. The first is called **polos**, and the second **sangsih** (*sahng-see*). Polos is often the plainer part, closer to the beat. Neither makes full sense alone.",
      {
       "hear": [
        {
         "t": "Polos only",
         "bpm": 92,
         "tracks": [
          {
           "voice": "pluck",
           "seq": [
            [
             60,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ]
           ]
          }
         ],
         "say": "A part with gaps."
        },
        {
         "t": "Sangsih only",
         "bpm": 92,
         "tracks": [
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ]
           ]
          }
         ],
         "say": "A shorter part, which plays in the gaps of the first."
        },
        {
         "t": "Both together",
         "bpm": 92,
         "tracks": [
          {
           "voice": "pluck",
           "seq": [
            [
             60,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             60,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             61.4,
             0.25
            ],
            [
             null,
             0.25
            ]
           ]
          },
          {
           "voice": "pluck",
           "seq": [
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ],
            [
             null,
             0.25
            ],
            [
             62.8,
             0.25
            ]
           ]
          }
         ],
         "say": "One smooth, fast line with no gaps."
        }
       ],
       "cap": "A small pattern written for this lesson, in computer tones. Real kotekan are richer, and often much faster."
      },
      "Why share a line? One reason is speed: two people can play faster together than one alone. Another is the feeling. You can’t show off. You can’t be late. The line exists only while both of you trust each other.",
      {
       "fig": "<svg viewBox=\"0 0 340 108\"><text class=\"d-inkf\" x=\"8\" y=\"23\" text-anchor=\"start\">Polos</text><rect class=\"d-gold\" x=\"107.0\" y=\"8\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"135.3\" y=\"8\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"163.5\" y=\"8\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"191.8\" y=\"8\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"220.0\" y=\"8\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"248.3\" y=\"8\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-gold\" x=\"276.5\" y=\"8\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"304.8\" y=\"8\" width=\"26.3\" height=\"22\" rx=\"4\"/><text class=\"d-inkf\" x=\"8\" y=\"55\" text-anchor=\"start\">Sangsih</text><rect class=\"d-panel\" x=\"107.0\" y=\"40\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"135.3\" y=\"40\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-lup\" x=\"163.5\" y=\"40\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"191.8\" y=\"40\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"220.0\" y=\"40\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-lup\" x=\"248.3\" y=\"40\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-panel\" x=\"276.5\" y=\"40\" width=\"26.3\" height=\"22\" rx=\"4\"/><rect class=\"d-lup\" x=\"304.8\" y=\"40\" width=\"26.3\" height=\"22\" rx=\"4\"/><text class=\"s\" x=\"120.1\" y=\"82\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"148.4\" y=\"82\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"176.6\" y=\"82\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"204.9\" y=\"82\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"233.1\" y=\"82\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"261.4\" y=\"82\" text-anchor=\"middle\">6</text><text class=\"s\" x=\"289.6\" y=\"82\" text-anchor=\"middle\">7</text><text class=\"s\" x=\"317.9\" y=\"82\" text-anchor=\"middle\">8</text></svg>",
       "alt": "Two rows of eight boxes. Polos plays on 1, 2, 4, 5 and 7. Sangsih plays on 3, 6 and 8.",
       "cap": "In our pattern, every gap in one part is a note in the other. In many real kotekan, the two parts also meet on some notes."
      }
     ]
    },
    {
     "h": "Your turn: be half of the line",
     "body": [
      "Press **Polos only** above, and tap the missing notes on the table: 3, 6 and 8. If you’re with a friend, each of you taps one row. Start very slowly.",
      {
       "h": "Check your turn"
      },
      {
       "list": [
        "Counting 1 to 8, somebody taps on every number.",
        "Nobody taps at the same time as the other person.",
        "When it works, you stop hearing two people."
       ]
      }
     ]
    },
    {
     "h": "Good manners, and real sound",
     "body": [
      "In many places, people take off their shoes before they play, and they never step over an instrument. Notes are often written with numbers. Many players still learn mostly by watching, listening and joining in.",
      "In Bali, a neighborhood or village group may own its gamelan together. In Java, there are famous sets in the palaces, but also in schools, radio stations and community halls. There are groups in many other countries now, and many of them welcome beginners.",
      {
       "video": [
        {
         "t": "Javanese gamelan music (audio)",
         "by": "Smithsonian National Museum of Asian Art",
         "url": "https://asia.si.edu/explore-art-culture/audio/javanese-gamelan-music"
        },
        {
         "t": "Shimmering Sounds from Bali: The Gamelan Ensemble of the Indonesian Institute of the Arts",
         "by": "Smithsonian National Museum of Asian Art",
         "url": "https://asia.si.edu/shimmering-sounds-from-bali-the-gamelan-ensemble-of-the-indonesian-institute-of-the-arts"
        },
        {
         "t": "Gamelan: UNESCO’s page about the tradition",
         "by": "UNESCO Intangible Cultural Heritage",
         "url": "https://ich.unesco.org/en/RL/gamelan-01607"
        }
       ],
       "note": "First Java, then Bali. What’s different in speed and in brightness?"
      },
      {
       "terms": [
        "music-gamelan",
        "music-tuning"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u6-l5-x1",
     "after": 2,
     "type": "mcq",
     "q": "Listen to these two rough sketches. Which one has **uneven steps**, some small and some large?",
     "hear": [
      {
       "t": "Sketch 1",
       "seq": [
        [
         60,
         1
        ],
        [
         61.4,
         1
        ],
        [
         62.8,
         1
        ],
        [
         66.8,
         1
        ],
        [
         68,
         1
        ],
        [
         72,
         2
        ]
       ],
       "bpm": 84,
       "voice": "gong"
      },
      {
       "t": "Sketch 2",
       "seq": [
        [
         60,
         1
        ],
        [
         62.4,
         1
        ],
        [
         64.8,
         1
        ],
        [
         67.2,
         1
        ],
        [
         69.6,
         1
        ],
        [
         72,
         2
        ]
       ],
       "bpm": 84,
       "voice": "gong"
      }
     ],
     "options": [
      {
       "t": "Sketch 2",
       "why": "In Sketch 2, all the steps are the same size."
      },
      {
       "t": "Both",
       "why": "In one of the sketches, every step is the same."
      },
      {
       "t": "Sketch 1",
       "ok": true,
       "why": "Sketch 1 mixes small and large steps, as pélog does."
      }
     ]
    },
    {
     "id": "m1u6-l5-x2",
     "after": 0,
     "type": "tap",
     "q": "Play the gong part. Count to eight, and tap only on **8**.",
     "tap": "M:4/4\nL:1/4\nK:C clef=perc stafflines=1\nz4|z3 B|z4|z3 B|]",
     "scoreAlt": "Four bars of four beats. The only strokes come on the last beat of bar 2 and of bar 4.",
     "bpm": 92,
     "why": "The gong comes at the end of the cycle and completes it. In sixteen beats, you only tap twice."
    },
    {
     "id": "m1u6-l5-x3",
     "after": 4,
     "type": "number",
     "q": "A fast line has 8 notes in each round. Polos plays on 1, 3, 4, 6 and 8. Sangsih fills every gap, and they never play together. How many notes does sangsih play?",
     "answer": 3,
     "tol": 0,
     "unit": "notes",
     "why": "Polos leaves gaps on 2, 5 and 7, and sangsih plays there: 8 − 5 = 3 notes.",
     "wrongs": [
      {
       "v": 5,
       "why": "You counted the notes that polos plays."
      },
      {
       "v": 8,
       "why": "You counted the whole line, with both parts together."
      }
     ],
     "hint2": "Write 1 to 8, and cross out the polos notes."
    },
    {
     "id": "m1u6-l5-x4",
     "after": 4,
     "type": "match",
     "q": "Match each word with its meaning.",
     "pairs": [
      [
       "Laras",
       "A tuning system",
       "The two main tuning systems are sléndro and pélog."
      ],
      [
       "Ombak",
       "The wave between two close notes",
       "Balinese instruments are often tuned in pairs, with a small difference, so you hear this wave."
      ],
      [
       "Kotekan",
       "Two parts that lock into one line",
       "The two parts are called polos and sangsih."
      ],
      [
       "Kendhang",
       "The drums that guide the speed",
       "The drummers show everyone when the music is going to change."
      ]
     ]
    },
    {
     "id": "m1u6-l5-x5",
     "after": 3,
     "type": "sort",
     "q": "True for sléndro, or true for pélog?",
     "buckets": [
      "Sléndro",
      "Pélog"
     ],
     "items": [
      {
       "t": "Five notes in an octave",
       "b": 0,
       "why": "Sléndro has five notes in an octave."
      },
      {
       "t": "Seven notes in an octave",
       "b": 1,
       "why": "Pélog has seven notes in an octave."
      },
      {
       "t": "Steps of roughly similar size",
       "b": 0,
       "why": "The steps in sléndro are similar, but in real sets they aren’t completely equal."
      },
      {
       "t": "Clearly small and clearly large steps",
       "b": 1,
       "why": "Pélog typically mixes small and large steps."
      },
      {
       "t": "Most pieces choose five of its notes at a time",
       "b": 1,
       "why": "Pélog has seven notes, but a piece usually uses a group of five."
      }
     ]
    },
    {
     "id": "m1u6-l5-x6",
     "after": 3,
     "type": "mcq",
     "q": "A visitor measures two instruments in a Balinese pair and says, “One is a little too high. Shall I fix it?” What’s the best answer?",
     "options": [
      {
       "t": "Yes, both must match exactly",
       "why": "If both match, the wave in the sound disappears."
      },
      {
       "t": "Yes, tune both to a piano",
       "why": "A gamelan is tuned to itself, not to a piano."
      },
      {
       "t": "No, that’s the shimmer",
       "ok": true,
       "why": "The makers tune the pair a little apart on purpose. This makes the ombak."
      },
      {
       "t": "No, nobody can hear it",
       "why": "People hear the difference clearly, as a quick trembling."
      }
     ]
    },
    {
     "id": "m1u6-l5-x7",
     "after": 5,
     "type": "spot",
     "q": "Imagine a program note for a concert. Tap the parts that are **wrong**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "The big gong completes each long cycle.",
       "flag": false,
       "why": "This is right. The whole cycle leads toward the big gong."
      },
      " ",
      {
       "t": "All gamelans in Indonesia share one exact tuning.",
       "flag": true,
       "why": "Each gamelan is tuned to itself, so the sets are different."
      },
      " ",
      {
       "t": "Java and Bali have different styles.",
       "flag": false,
       "why": "This is right. The two styles differ in speed, tuning, repertoire and more."
      },
      " ",
      {
       "t": "Balinese players are fast because each one plays every note alone.",
       "flag": true,
       "why": "Two players share the fast line, and their parts interlock."
      }
     ]
    }
   ],
   "apply": {
    "intro": "Your kitchen may hold a small gamelan of its own.",
    "tasks": [
     {
      "t": "Make a set that fits together",
      "how": [
       "Find five things that ring: cups, glasses, jars, pan lids. Tap them gently.",
       "Put them in order from low to high.",
       "Play them in a circle, and finish each round on the deepest one."
      ],
      "write": "My set was… The deepest was… Would it fit with somebody else’s set?"
     },
     {
      "t": "Share one line",
      "how": [
       "Ask someone to tap 1, 2, 4, 5 and 7 while you tap 3, 6 and 8. Alone, use two hands.",
       "Go slowly until there are no holes."
      ],
      "write": "We managed it at a slow / medium / fast speed. It felt like…"
     }
    ],
    "proof": "A list of your five sounds, from low to high."
   },
   "sources": [
    {
     "t": "UNESCO: Gamelan",
     "url": "https://ich.unesco.org/en/RL/gamelan-01607"
    },
    {
     "t": "Bill Alves, Harvey Mudd College: Graphic Representation of Some Gamelan Tunings",
     "url": "https://pages.hmc.edu/alves/laras.html"
    },
    {
     "t": "Grinnell College, Roger Vetter: gamelan performance in palace life (Yogyakarta)",
     "url": "https://vetter.sites.grinnell.edu/gamelan/gamelan-performance-in-palace-life"
    },
    {
     "t": "Smithsonian National Museum of Asian Art: Shimmering Sounds from Bali",
     "url": "https://asia.si.edu/shimmering-sounds-from-bali-the-gamelan-ensemble-of-the-indonesian-institute-of-the-arts"
    },
    {
     "t": "Leslie Tilley, Making It Up Together: audio and video examples (University of Chicago Press)",
     "url": "https://press.uchicago.edu/sites/tilley/index.html"
    }
   ]
  },
  {
   "id": "m1u6-l6",
   "title": "Music that travels: carry, share, borrow, take",
   "minutes": 50,
   "goals": [
    "Tell apart carrying, sharing, borrowing and taking",
    "Ask three questions about any borrowed music: credit, consent, money",
    "Tell the story of one song that was taken, and what changed",
    "Say why returning old recordings matters"
   ],
   "hook": {
    "q": "In 1939, the South African singer Solomon Linda recorded a song called “Mbube” in Johannesburg. It became one of the most famous melodies in the world. How did he live in his last years?",
    "options": [
     "He was rich from the royalties",
     "He had moved to Hollywood",
     "He was poor"
    ],
    "answer": 2,
    "reveal": "**He was poor.** He died in 1962, after the melody had already become a hit in the United States as “The Lion Sleeps Tonight”. His daughters went to court, and a settlement came in **2006**. It’s one of the clearest stories about what can go wrong when music travels."
   },
   "learn": [
    {
     "h": "Every tune has a passport",
     "body": [
      {
       "lead": "You already know a tune that has traveled far. Listen."
      },
      {
       "hear": [
        {
         "t": "As a Scottish song",
         "bpm": 92,
         "voice": "piano",
         "seq": [
          [
           "G3",
           1
          ],
          [
           "C4",
           1.5
          ],
          [
           "C4",
           0.5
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
           "D4",
           1.5
          ],
          [
           "C4",
           0.5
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
           1.5
          ],
          [
           "C4",
           0.5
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
           3
          ]
         ],
         "say": "The first line of “Auld Lang Syne”, at a walking speed."
        },
        {
         "t": "The same tune, in a new style",
         "bpm": 132,
         "tracks": [
          {
           "voice": "flute",
           "seq": [
            [
             "G3",
             1
            ],
            [
             "C4",
             1.5
            ],
            [
             "C4",
             0.5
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
             "D4",
             1.5
            ],
            [
             "C4",
             0.5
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
             1.5
            ],
            [
             "C4",
             0.5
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
             3
            ]
           ]
          },
          {
           "voice": "drum",
           "seq": [
            [
             null,
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "The same notes, but faster, with a flute sound and a beat."
        }
       ],
       "cap": "Rough sketches in computer tones. Notes stay the same, and nearly everything else can change."
      },
      "In Japan, this melody has a different text, “Hotaru no Hikari”, and people hear it at graduations. Many shops play it at closing time, too. Music has always moved. The question isn’t whether it should travel. It’s **how**."
     ]
    },
    {
     "h": "Four ways to travel",
     "body": [
      {
       "table": [
        [
         "Way",
         "What happens",
         "An example"
        ],
        [
         "**Carry**",
         "People move, and their music moves with them, by choice or by force",
         "Rhythms that enslaved Africans kept alive in Brazil and Cuba"
        ],
        [
         "**Share**",
         "People invite each other in",
         "Kayhan Kalhor from Iran and Erdal Erzincan from Turkey, who play together"
        ],
        [
         "**Borrow**",
         "Someone uses an idea in new work, and says where it’s from",
         "The Chinese song “Mo Li Hua”, in print in London by about 1796, and later in Puccini’s opera *Turandot*"
        ],
        [
         "**Take**",
         "Someone uses it without credit, permission or fair pay",
         "“Mbube”, below"
        ]
       ]
      },
      "Real cases are often a mix, and people argue about them for a long time. So don’t look for a label first. Look for the facts.",
      "What does borrowing sound like? Often only the shape of a [[music-melody|melody]] stays.",
      {
       "hear": [
        {
         "t": "A small tune",
         "bpm": 96,
         "voice": "flute",
         "seq": [
          [
           "E4",
           0.5
          ],
          [
           "G4",
           0.5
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
           "D4",
           0.5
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
           "C4",
           2
          ]
         ],
         "say": "A short tune that goes up, turns, and comes home."
        },
        {
         "t": "A new tune that borrows its start",
         "bpm": 96,
         "voice": "piano",
         "seq": [
          [
           "E4",
           0.5
          ],
          [
           "G4",
           0.5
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
           "A4",
           0.5
          ],
          [
           "B4",
           0.5
          ],
          [
           "C5",
           1
          ],
          [
           "G4",
           2
          ]
         ],
         "say": "The first five notes are the same. Then the tune goes its own way."
        }
       ],
       "cap": "Two small tunes written for this lesson, in computer tones. The first five notes are shared."
      }
     ]
    },
    {
     "h": "Three questions",
     "body": [
      {
       "key": "**Credit:** Are the people named? **Consent:** Did they say yes? **Money:** If someone earns, do they share?"
      },
      "These three aren’t the same. A person can be named and still not be asked. A person can be paid once, a tiny amount, and lose everything after that.",
      {
       "h": "Your turn"
      },
      "Imagine that a film uses a lullaby recorded in a village. The credits say “traditional music”. The singer is alive, and nobody called her. Which of the three questions has a good answer?",
      {
       "h": "Check your turn"
      },
      "None of them. “Traditional” hides a name. Nobody asked her. And there’s no sign that she was paid."
     ]
    },
    {
     "h": "“Mbube”: a song that was taken",
     "body": [
      "Solomon Linda was a Zulu singer who worked for a record company. His group, the Original Evening Birds, sang “Mbube”, which means “lion”. He sold the rights for very little. In the 1950s, American folk singers sang it as “Wimoweh”, a misheard version of the Zulu word *uyimbube*. In 1961, it became “The Lion Sleeps Tonight”. Later, it was in films and stage shows.",
      "Linda’s daughters lived in poverty in Soweto. In 2004, their side went to court in South Africa. In 2006, there was a settlement. Linda was recognized as a co-writer, and the family received payment for the past and a share for the future.",
      "So a wrong was partly put right, more than forty years after his death. His singing also lives on in later music: the style called *mbube* helped to shape *isicathamiya*, the soft-stepping choir music that Ladysmith Black Mambazo made famous."
     ]
    },
    {
     "h": "Sampling: a voice in a machine",
     "body": [
      "A **sample** is a piece of a recording that’s used in a new one. Now the borrowed thing isn’t only a tune. It’s a real person’s voice.",
      {
       "hear": [
        {
         "t": "The recording",
         "bpm": 96,
         "voice": "flute",
         "seq": [
          [
           "E4",
           0.5
          ],
          [
           "G4",
           0.5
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
           "D4",
           0.5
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
           "C4",
           2
          ]
         ],
         "say": "The small tune, complete."
        },
        {
         "t": "Cut and looped over a beat",
         "bpm": 104,
         "tracks": [
          {
           "voice": "flute",
           "seq": [
            [
             "E4",
             0.5
            ],
            [
             "G4",
             0.5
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
             0.5
            ],
            [
             "G4",
             0.5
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
             0.5
            ],
            [
             "G4",
             0.5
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
             0.5
            ],
            [
             "G4",
             0.5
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
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ],
            [
             "low",
             1
            ],
            [
             "clap",
             1
            ]
           ]
          }
         ],
         "say": "Only the first part of the tune, four times, with a drum beat."
        }
       ],
       "cap": "A rough sketch of how a sample works: cut a piece, repeat it, and build something new on top."
      },
      {
       "table": [
        [
         "Whose voice",
         "What happened",
         "What followed"
        ],
        [
         "Difang (Kuo Ying-nan) and Igay (Kuo Hsiu-chu), Amis singers from Taiwan",
         "Their singing was used in Enigma’s 1990s hit “Return to Innocence” without their knowledge",
         "They went to court. In 1999, a settlement brought credit and payment"
        ],
        [
         "Afunakwa, a Baegu woman from Malaita, Solomon Islands",
         "Her lullaby, recorded by the researcher Hugo Zemp, was used in Deep Forest’s 1992 hit “Sweet Lullaby”",
         "Zemp protested in print. Now a film and a foundation carry her name. In November 2026, her family was still asking for recognition and payment"
        ],
        [
         "Los Kjarkas, a Bolivian group",
         "Their song “Llorando se fue” became the 1989 world hit “Lambada”",
         "After legal action, the Bolivian writers were recognized"
        ]
       ]
      },
      "In each case, somebody spoke up. That’s often how credit begins."
     ]
    },
    {
     "h": "Recordings that go home",
     "body": [
      "For more than a hundred years, researchers recorded songs around the world. Many recordings ended up in archives far away, often without a word to the singers’ families.",
      "In 1890, members of the **Passamaquoddy** people, in what’s now Maine in the United States, sang for an early recording machine. The wax cylinders went to a museum, and later to the Library of Congress. Now digital copies have come home. Passamaquoddy experts listen, write down the words, and decide with the library how each song is described and shared. Some of the songs are being sung again.",
      "In 1950, Hugh Tracey recorded young **Kipsigis** singers in Kenya. According to Tracey, the title of their song “Chemirocha” came from the name of an American singer, Jimmie Rodgers. People in the area explain the word in more than one way. In the 2010s, the International Library of African Music and Kenya’s Ketebul Music brought copies back.",
      "Some songs are only for certain people, places or seasons. That’s why communities may want to decide who can listen. Special labels, called **TK Labels** (Traditional Knowledge), help them say so."
     ]
    },
    {
     "h": "What you can do",
     "body": [
      {
       "list": [
        "**Name people.** Write “sung by Afunakwa, Baegu, Solomon Islands”, not “tribal voice”.",
        "**Find the source.** Read the notes of the album, or the page of the archive.",
        "**Ask** before you use a recording, and learn if a song is sacred or private.",
        "**Learn from teachers** of the tradition, and pay them.",
        "**Say what you changed.**"
       ]
      },
      "You don’t need to be afraid of music from elsewhere. Listen, learn, play, enjoy. Just remember to name the people behind the notes.",
      {
       "piano": {
        "from": "C4",
        "to": "C5",
        "marks": [
         "C4",
         "D4",
         "E4",
         "G4",
         "A4",
         "C5"
        ],
        "say": "Play five notes that you like. Then change the last two. Keep the start and change the end, and you’ve made a new tune from an old one."
       },
       "cap": "If the start came from somebody else’s song, say so when you share it."
      },
      {
       "video": [
        {
         "t": "Kayhan Kalhor and Erdal Erzincan at globalFEST 2013",
         "by": "NPR Music",
         "url": "https://www.npr.org/2013/01/16/168490717/kayhan-kalhor-erdal-erzincan-globalfest-2013"
        },
        {
         "t": "In a Kenyan Village, a 65-Year-Old Recording Comes Home",
         "by": "NPR",
         "url": "https://www.npr.org/2015/06/28/417462792/in-a-kenyan-village-a-65-year-old-recording-comes-home"
        },
        {
         "t": "Historic Recordings Revitalize Language for Passamaquoddy Tribal Members",
         "by": "NPR",
         "url": "https://www.npr.org/2019/09/03/748604202/historic-recordings-revitalize-language-for-passamaquoddy-tribal-members"
        }
       ],
       "note": "A meeting of two traditions, and two stories of recordings that came home."
      },
      {
       "terms": [
        "music-oral-tradition"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "m1u6-l6-x1",
     "after": 1,
     "type": "sort",
     "q": "Which word fits each case best?",
     "buckets": [
      "Carry",
      "Share",
      "Take"
     ],
     "items": [
      {
       "t": "A family moves to another country and still sings its wedding songs",
       "b": 0,
       "why": "The family moved, and their music came with them."
      },
      {
       "t": "Two musicians from different traditions invite each other to play",
       "b": 1,
       "why": "Both musicians said yes, so they’re sharing."
      },
      {
       "t": "A company releases a singer’s melody under another person’s name",
       "b": 2,
       "why": "The company doesn’t name the singer, and nobody gave permission."
      },
      {
       "t": "Enslaved people keep the rhythms of their homelands",
       "b": 0,
       "why": "These people were moved by force, but they carried their music with them."
      },
      {
       "t": "A teacher shows visitors a dance, and is glad that they learn it",
       "b": 1,
       "why": "The teacher chose to give the dance to the visitors."
      }
     ]
    },
    {
     "id": "m1u6-l6-x2",
     "after": 2,
     "type": "match",
     "q": "Match each question with what it asks.",
     "pairs": [
      [
       "Credit",
       "Are the right people named?",
       "The word “traditional” on a recording can hide a person’s name."
      ],
      [
       "Consent",
       "Did they say yes?",
       "Even if there’s a name on the cover, maybe nobody asked that person."
      ],
      [
       "Money",
       "Do they get a fair share?",
       "If a song becomes a world hit, one small payment may not be fair."
      ],
      [
       "Return",
       "Can the community hear its own recordings?",
       "Archives can give copies back to the community, and control as well."
      ]
     ]
    },
    {
     "id": "m1u6-l6-x3",
     "after": 3,
     "type": "order",
     "q": "Put the story of “Mbube” in order.",
     "items": [
      {
       "t": "Solomon Linda records the song in Johannesburg",
       "why": "Linda recorded “Mbube” in 1939."
      },
      {
       "t": "American folk singers sing it as “Wimoweh”",
       "why": "The American folk singers sang it in the 1950s."
      },
      {
       "t": "“The Lion Sleeps Tonight” becomes a hit",
       "why": "The song became a hit in 1961."
      },
      {
       "t": "Linda dies poor",
       "why": "Linda died in 1962, a year after the hit."
      },
      {
       "t": "His family reaches a settlement",
       "why": "The family reached the settlement in 2006, many years after his death."
      }
     ]
    },
    {
     "id": "m1u6-l6-x4",
     "after": 0,
     "type": "mcq",
     "q": "Listen to these two rough sketches. What’s **the same** in both?",
     "hear": [
      {
       "t": "Version 1",
       "bpm": 84,
       "voice": "piano",
       "seq": [
        [
         "G3",
         1
        ],
        [
         "C4",
         1.5
        ],
        [
         "C4",
         0.5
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
         "D4",
         1.5
        ],
        [
         "C4",
         0.5
        ],
        [
         "D4",
         1
        ],
        [
         "E4",
         1
        ]
       ]
      },
      {
       "t": "Version 2",
       "bpm": 138,
       "tracks": [
        {
         "voice": "flute",
         "seq": [
          [
           "G3",
           1
          ],
          [
           "C4",
           1.5
          ],
          [
           "C4",
           0.5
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
           "D4",
           1.5
          ],
          [
           "C4",
           0.5
          ],
          [
           "D4",
           1
          ],
          [
           "E4",
           1
          ]
         ]
        },
        {
         "voice": "drum",
         "seq": [
          [
           null,
           1
          ],
          [
           "low",
           1
          ],
          [
           "clap",
           1
          ],
          [
           "low",
           1
          ],
          [
           "clap",
           1
          ],
          [
           "low",
           1
          ],
          [
           "clap",
           1
          ],
          [
           "low",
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
     "options": [
      {
       "t": "The speed",
       "why": "The second one is clearly faster."
      },
      {
       "t": "The instrument sound",
       "why": "The first sketch sounds like a piano, and the second sounds like a flute."
      },
      {
       "t": "The beat behind it",
       "why": "Only the second one has drums."
      },
      {
       "t": "The melody",
       "ok": true,
       "why": "The notes of the melody go up and down in the same way both times."
      }
     ]
    },
    {
     "id": "m1u6-l6-x5",
     "after": 2,
     "type": "mcq",
     "q": "To use other people’s music fairly, you need credit, consent and money. An album names the village choir on its cover, but nobody asked the choir, and it earned nothing. Which of the three does this album have?",
     "options": [
      {
       "t": "Only credit",
       "ok": true,
       "why": "The choir is named, but it wasn’t asked or paid."
      },
      {
       "t": "Only consent",
       "why": "Nobody asked the choir, so there was no consent."
      },
      {
       "t": "Credit and money",
       "why": "The choir earned nothing."
      },
      {
       "t": "All three",
       "why": "Two of the three are missing."
      }
     ]
    },
    {
     "id": "m1u6-l6-x6",
     "after": 5,
     "type": "spot",
     "q": "Imagine the notes on an archive’s website. Tap the parts that a careful archive would **change**.",
     "ask": "wrong",
     "parts": [
      {
       "t": "Singer: unknown native woman.",
       "flag": true,
       "why": "The archive should try to find her name with the community. If that isn’t possible, it can say in respectful words that nobody wrote it down."
      },
      " ",
      {
       "t": "Copies were given to the community in 2015.",
       "flag": false,
       "why": "This is good. When an archive gives copies back, it’s a real step toward return."
      },
      " ",
      {
       "t": "Everyone may use this ceremonial song for any purpose.",
       "flag": true,
       "why": "Some ceremonial songs are only for certain people or times, so the community should decide."
      },
      " ",
      {
       "t": "The description was written together with members of the community.",
       "flag": false,
       "why": "This is good, because the members of the community know what the song means."
      }
     ]
    },
    {
     "id": "m1u6-l6-x7",
     "after": 6,
     "type": "explain",
     "q": "You want to use a short clip of a village singer in your own video. Write three or four sentences about what you’d do first.",
     "size": "3–4 sentences",
     "model": "First, I’d find out who the singer is and where the recording comes from. Then I’d ask for permission from her or her family, and from the archive. If I earn money with the video, I’d offer a fair share. In the video, I’d write her name, her community and the place, and I’d leave the clip out if the answer is no.",
     "points": [
      "Finds out who the singer is",
      "Asks for permission",
      "Thinks about money",
      "Accepts that the answer can be no"
     ]
    }
   ],
   "apply": {
    "intro": "Follow one piece of music back to its people.",
    "tasks": [
     {
      "t": "A passport for a song",
      "how": [
       "Choose a song that you like.",
       "Look up who wrote it, who sings it, and whether it uses a sample or an older tune.",
       "Write three lines: where it began, where it went, who’s named."
      ],
      "write": "The song is… It began with… On the way it… The people named are…"
     },
     {
      "t": "Write a fair credit line",
      "how": [
       "Choose one recording from this unit’s links.",
       "Write one line that names the people, the place, and the page where you found it."
      ],
      "write": "Performed by… from… Found at…"
     }
    ],
    "proof": "Your song passport, or your credit line."
   },
   "sources": [
    {
     "t": "DJ Mag, November 12, 2026: Afunakwa’s family seeks royalties for “Sweet Lullaby”",
     "url": "https://djmag.com/news/family-seeks-royalties-solomon-islands-singer-sampled-deep-forests-sweet-lullaby"
    },
    {
     "t": "WIPO Magazine: Copyright in the Courts, The Return of the Lion",
     "url": "https://www.wipo.int/web/wipo-magazine/articles/copyright-in-the-courts-the-return-of-the-lion-35180"
    },
    {
     "t": "Taipei Times (2002): on the death of Difang, Amis singer",
     "url": "https://www.taipeitimes.com/News/front/archives/2002/03/30/0000129773"
    },
    {
     "t": "UK government: launch of the Afunakwa documentary and foundation",
     "url": "https://www.gov.uk/government/news/british-high-commission-hosts-launch-of-afunakwa-documentary-and-foundation"
    },
    {
     "t": "La Nación: the story of Kaoma’s “Lambada” (in Spanish)",
     "url": "https://www.lanacion.com.ar/espectaculos/musica/lambada-hit-del-verano-termino-escandalo-nid2212302/"
    },
    {
     "t": "Local Contexts: TK Labels",
     "url": "https://localcontexts.org/labels/traditional-knowledge-labels/"
    },
    {
     "t": "Harvard University, Sounding China: the story of “Mo Li Hua” in London",
     "url": "https://soundingchina.fas.harvard.edu/01.html"
    },
    {
     "t": "Kids Web Japan: Graduation Ceremony (“Hotaru no Hikari”)",
     "url": "https://web-japan.org/kidsweb/explore/calendar/march/graduation.html"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "m1u6-q01",
   "lesson": "m1u6-l1",
   "level": 1,
   "q": "What does “pentatonic” tell you about a scale?",
   "options": [
    {
     "t": "It comes from China",
     "why": "People use five-note scales in many parts of the world."
    },
    {
     "t": "It has five notes in each octave",
     "ok": true,
     "why": "*Penta* is the Greek word for five."
    },
    {
     "t": "It’s played only on black keys",
     "why": "The black keys are only one example of a pentatonic scale. There are many others."
    },
    {
     "t": "It’s made for beginners",
     "why": "Great masters use five-note scales all their lives."
    }
   ]
  },
  {
   "id": "m1u6-q02",
   "lesson": "m1u6-l1",
   "level": 1,
   "q": "Which of these sets of notes is pentatonic?",
   "options": [
    {
     "t": "C, D, E, F, G, A, B",
     "why": "This set has seven different notes."
    },
    {
     "t": "C, E, G",
     "why": "This set has only three different notes."
    },
    {
     "t": "C, D, E, G, A",
     "ok": true,
     "why": "This set has five different notes, so it’s pentatonic."
    },
    {
     "t": "C, D, E, F, G, A",
     "why": "This set has six different notes."
    }
   ]
  },
  {
   "id": "m1u6-q03",
   "lesson": "m1u6-l1",
   "level": 2,
   "q": "The scales C D E G A and E F A B C both have five notes. What makes them sound so different?",
   "options": [
    {
     "t": "The number of notes",
     "why": "Both scales have five notes, so this isn’t the difference."
    },
    {
     "t": "The loudness of the notes",
     "why": "You can play both softly or loudly."
    },
    {
     "t": "The black keys that they use",
     "why": "Neither of them uses a black key."
    },
    {
     "t": "The sizes of the steps",
     "ok": true,
     "why": "The second scale has two tiny steps, E–F and B–C. The first one has none."
    }
   ]
  },
  {
   "id": "m1u6-q04",
   "lesson": "m1u6-l1",
   "level": 2,
   "q": "Listen to this rough sketch. How many **different** notes are there before the first one returns an octave higher?",
   "hear": [
    {
     "t": "Listen",
     "seq": [
      [
       62,
       1
      ],
      [
       64,
       1
      ],
      [
       66,
       1
      ],
      [
       69,
       1
      ],
      [
       71,
       1
      ],
      [
       74,
       2
      ]
     ],
     "bpm": 80,
     "voice": "pluck"
    }
   ],
   "options": [
    {
     "t": "5",
     "ok": true,
     "why": "You hear five different notes. The sixth sound is the first note again, an octave higher."
    },
    {
     "t": "7",
     "why": "You’d hear seven different notes from C to C on all the white keys."
    },
    {
     "t": "3",
     "why": "There are more than three. Listen again, and count on your fingers."
    },
    {
     "t": "12",
     "why": "You’d hear twelve if someone played every key on the piano, one after another."
    }
   ]
  },
  {
   "id": "m1u6-q05",
   "lesson": "m1u6-l1",
   "level": 3,
   "q": "In China, the five notes gōng, shāng, jué, zhǐ and yǔ can make several modes. How?",
   "options": [
    {
     "t": "Each mode adds two new notes",
     "why": "Some music does add notes, but these modes don’t come from that."
    },
    {
     "t": "Any of them can be the home note",
     "ok": true,
     "why": "The five notes stay the same, but they feel different when another one is home."
    },
    {
     "t": "Each mode is played at its own speed",
     "why": "You can play a mode at any speed."
    },
    {
     "t": "Each mode belongs to one instrument only",
     "why": "Many instruments can play all of these modes."
    }
   ]
  },
  {
   "id": "m1u6-q06",
   "lesson": "m1u6-l1",
   "level": 3,
   "q": "An Ethiopian tizita and a Scottish air can be written with the same five notes. Why don’t they sound like one style?",
   "options": [
    {
     "t": "One of them must be written down wrongly",
     "why": "Both can be written correctly. Notes on paper leave a lot out."
    },
    {
     "t": "Five notes sound random without chords",
     "why": "Both styles are full of clear melodies that you can sing."
    },
    {
     "t": "Ornaments, rhythm, language and voice differ",
     "ok": true,
     "why": "The two styles share their notes, but the notes are only one part of a musical style."
    },
    {
     "t": "Scottish music doesn’t really use five-note tunes",
     "why": "Many Scottish tunes do use five notes, such as “Auld Lang Syne”."
    }
   ]
  },
  {
   "id": "m1u6-q07",
   "lesson": "m1u6-l2",
   "level": 1,
   "q": "Which three words belong to three **different** musical systems?",
   "options": [
    {
     "t": "Gusheh, radif, koron",
     "why": "All three belong to Persian music."
    },
    {
     "t": "Jins, ajnas, taqsim",
     "why": "All three are used in Arab music. *Ajnas* is the plural of *jins*."
    },
    {
     "t": "Sa, re, ga",
     "why": "These three are note names from South Asia."
    },
    {
     "t": "Maqam, makam, dastgah",
     "ok": true,
     "why": "Arab, Turkish and Persian music each have their own system."
    }
   ]
  },
  {
   "id": "m1u6-q08",
   "lesson": "m1u6-l2",
   "level": 1,
   "q": "What is a microtone?",
   "options": [
    {
     "t": "An interval smaller than a half step",
     "ok": true,
     "why": "A microtone is smaller than the step between two neighboring piano keys."
    },
    {
     "t": "A very quiet note",
     "why": "A microtone has to do with pitch, not loudness."
    },
    {
     "t": "A very short note",
     "why": "A microtone has to do with pitch, not length."
    },
    {
     "t": "The highest note on a piano",
     "why": "The highest note on a piano is a very high C."
    }
   ]
  },
  {
   "id": "m1u6-q09",
   "lesson": "m1u6-l2",
   "level": 2,
   "q": "Why can an oud play notes that a piano can’t?",
   "options": [
    {
     "t": "It has more strings than a piano",
     "why": "A piano has far more strings than an oud."
    },
    {
     "t": "It has no frets, so a finger can stop anywhere",
     "ok": true,
     "why": "On an oud, the player listens and decides where to put the finger."
    },
    {
     "t": "It’s played much more softly",
     "why": "You can play loudly or softly on both, but this doesn’t change which notes are possible."
    },
    {
     "t": "It’s always tuned one step higher than a piano",
     "why": "If you tuned an oud higher, you still wouldn’t get new notes between the keys."
    }
   ]
  },
  {
   "id": "m1u6-q10",
   "lesson": "m1u6-l2",
   "level": 2,
   "q": "What is the Persian **radif**?",
   "options": [
    {
     "t": "A drum with two heads",
     "why": "The radif isn’t an instrument."
    },
    {
     "t": "A scale with 24 equal steps",
     "why": "The radif is made of melodies, not of equal steps."
    },
    {
     "t": "A collection of melodies that students learn",
     "ok": true,
     "why": "The short melodies in the radif are called gushehs."
    },
    {
     "t": "A chart of exact note heights for every player",
     "why": "There’s no chart like this, because the heights vary with the player and the melody."
    }
   ]
  },
  {
   "id": "m1u6-q11",
   "lesson": "m1u6-l2",
   "level": 2,
   "q": "Listen to this rough sketch of three notes. What happens?",
   "hear": [
    {
     "t": "Listen",
     "seq": [
      [
       63,
       2
      ],
      [
       63.5,
       2
      ],
      [
       64,
       2
      ]
     ],
     "bpm": 80,
     "voice": "flute"
    }
   ],
   "options": [
    {
     "t": "The notes are all the same",
     "why": "The notes aren’t the same. They rise a little each time."
    },
    {
     "t": "The notes jump by an octave",
     "why": "An octave is much, much wider."
    },
    {
     "t": "The notes go down",
     "why": "The notes go up a little each time."
    },
    {
     "t": "The steps are smaller than piano steps",
     "ok": true,
     "why": "On a piano, there’s only one step from E♭ to E. Here you hear a note in the middle of it."
    }
   ]
  },
  {
   "id": "m1u6-q12",
   "lesson": "m1u6-l2",
   "level": 3,
   "q": "A Turkish theory book gives the exact place of a note, but recordings of great players show it a little lower. What’s the best conclusion?",
   "options": [
    {
     "t": "Theory and practice can differ",
     "ok": true,
     "why": "A theory describes the music, but good players also use their ears."
    },
    {
     "t": "The great players were wrong",
     "why": "The recordings of great players are part of the tradition, too."
    },
    {
     "t": "The recordings must be damaged",
     "why": "A damaged recording wouldn’t change one note and leave the others in place."
    },
    {
     "t": "The book must be about Arab music",
     "why": "The book can be about Turkish music. Even there, theory and practice sometimes differ."
    }
   ]
  },
  {
   "id": "m1u6-q13",
   "lesson": "m1u6-l3",
   "level": 1,
   "q": "How many beats does **tintal** have?",
   "options": [
    {
     "t": "8",
     "why": "Adi tala has eight beats, not tintal."
    },
    {
     "t": "16",
     "ok": true,
     "why": "Tintal has four groups of four beats."
    },
    {
     "t": "12",
     "why": "Tintal has four groups of four, not three."
    },
    {
     "t": "7",
     "why": "There are cycles with seven beats, but tintal isn’t one of them."
    }
   ]
  },
  {
   "id": "m1u6-q14",
   "lesson": "m1u6-l3",
   "level": 1,
   "q": "What is a **tala**?",
   "options": [
    {
     "t": "A set of notes with a mood",
     "why": "A set of notes with a mood is closer to a raga."
    },
    {
     "t": "A long-necked lute",
     "why": "A tala isn’t an instrument."
    },
    {
     "t": "A cycle of beats",
     "ok": true,
     "why": "The cycle goes around again and again, and everyone meets on beat 1."
    },
    {
     "t": "A teacher of singing",
     "why": "A teacher can be called a guru or an ustad, but not a tala."
    }
   ]
  },
  {
   "id": "m1u6-q15",
   "lesson": "m1u6-l3",
   "level": 2,
   "q": "Bhupali and Deshkar use the same five notes. What makes them two ragas?",
   "options": [
    {
     "t": "Bhupali is written in another country’s notation",
     "why": "Notation doesn’t make a raga, and both of these are Hindustani ragas."
    },
    {
     "t": "Deshkar is always played one octave lower",
     "why": "A raga doesn’t have a fixed height. You can start it higher or lower."
    },
    {
     "t": "Bhupali is for drums, and Deshkar is for voice",
     "why": "You can sing both ragas or play them on instruments."
    },
    {
     "t": "Different notes that get extra weight, and different phrases",
     "ok": true,
     "why": "In Bhupali, ga gets extra weight, and in Deshkar it’s dha."
    }
   ]
  },
  {
   "id": "m1u6-q16",
   "lesson": "m1u6-l3",
   "level": 2,
   "q": "You keep adi tala with your hand: clap, three fingers, clap, wave, clap, wave. On which beats are the **claps**?",
   "options": [
    {
     "t": "1, 5 and 7",
     "ok": true,
     "why": "The groups are 4 + 2 + 2, and each group starts with a clap."
    },
    {
     "t": "1, 3 and 5",
     "why": "On beat 3, you count with a finger."
    },
    {
     "t": "1, 5 and 13",
     "why": "On these beats, you’d clap for tintal."
    },
    {
     "t": "2, 4, 6 and 8",
     "why": "On beats 6 and 8, you wave."
    }
   ]
  },
  {
   "id": "m1u6-q17",
   "lesson": "m1u6-l3",
   "level": 3,
   "q": "In the tintal pattern, the low drum sound is missing on beats 10 to 13. How does that help the players?",
   "options": [
    {
     "t": "It lets the drummer rest a hand for the next song",
     "why": "The pattern isn’t there to rest the hand. It helps the music inside each round."
    },
    {
     "t": "They hear where they are without counting",
     "ok": true,
     "why": "When the low sound disappears, everyone hears that they’re in the third part of the cycle."
    },
    {
     "t": "It makes the music four beats shorter",
     "why": "The beats are still there, and only the low sound is missing."
    },
    {
     "t": "It tells the singer to change to a new raga",
     "why": "The raga stays the same, and the cycle goes on."
    }
   ]
  },
  {
   "id": "m1u6-q18",
   "lesson": "m1u6-l3",
   "level": 3,
   "q": "Listen to one round of tintal, sketched in drum tones. What changes in the second half?",
   "hear": [
    {
     "t": "Listen",
     "seq": [
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       "high",
       1
      ],
      [
       "high",
       1
      ],
      [
       "high",
       1
      ],
      [
       "high",
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ],
      [
       [
        "low",
        "high"
       ],
       1
      ]
     ],
     "bpm": 110,
     "voice": "drum"
    }
   ],
   "options": [
    {
     "t": "The beat gets faster",
     "why": "The speed stays the same all the way."
    },
    {
     "t": "A melody begins",
     "why": "You only hear drum sounds here, no melody."
    },
    {
     "t": "The low sound drops out for a while",
     "ok": true,
     "why": "The low sound is missing on beats 10 to 13, and then it returns."
    },
    {
     "t": "The drum stops completely",
     "why": "The high sound never stops."
    }
   ]
  },
  {
   "id": "m1u6-q19",
   "lesson": "m1u6-l4",
   "level": 1,
   "q": "What is the **gankogui** in an Ewe ensemble?",
   "options": [
    {
     "t": "The lead drum",
     "why": "The lead drum has a different job: it “talks” to the dancers."
    },
    {
     "t": "A wooden flute",
     "why": "A gankogui is made of iron, and the player strikes it."
    },
    {
     "t": "A dance step",
     "why": "The dancers listen to the gankogui, but it’s an instrument."
    },
    {
     "t": "A double iron bell",
     "ok": true,
     "why": "This bell plays a short pattern that guides everyone."
    }
   ]
  },
  {
   "id": "m1u6-q20",
   "lesson": "m1u6-l4",
   "level": 1,
   "q": "What does “polyrhythm” mean?",
   "options": [
    {
     "t": "Different rhythms at the same time",
     "ok": true,
     "why": "In a polyrhythm, you can hear three even beats against two, for example."
    },
    {
     "t": "One rhythm played by many people",
     "why": "If many people play one rhythm, they’re playing in unison."
    },
    {
     "t": "A rhythm that gets faster and faster",
     "why": "If a rhythm gets faster and faster, the speed changes, but it’s still one rhythm."
    },
    {
     "t": "A song with several verses",
     "why": "Verses are part of a song’s form, not its rhythm."
    }
   ]
  },
  {
   "id": "m1u6-q21",
   "lesson": "m1u6-l4",
   "level": 2,
   "q": "Three even beats against two, starting together. How many separate moments do you hear in one round?",
   "options": [
    {
     "t": "5",
     "why": "You added 3 + 2, but the two parts share the first beat."
    },
    {
     "t": "4",
     "ok": true,
     "why": "You hear both together, then three, two, three. The two parts share the first beat."
    },
    {
     "t": "6",
     "why": "There are six small pulses in a round, but two of them are silent."
    },
    {
     "t": "2",
     "why": "You counted only the part with two beats. The other part has beats, too."
    }
   ]
  },
  {
   "id": "m1u6-q22",
   "lesson": "m1u6-l4",
   "level": 2,
   "q": "Why did the colony of South Carolina ban drums for enslaved people after 1739?",
   "options": [
    {
     "t": "Drums were too costly to make",
     "why": "The law was meant to control people. It had nothing to do with the cost."
    },
    {
     "t": "Nobody could play them well",
     "why": "Many people played the drums with great skill."
    },
    {
     "t": "Drums could call people together",
     "ok": true,
     "why": "There had just been an uprising, and enslavers feared that people would use drums to call others to a new one."
    },
    {
     "t": "The churches wanted more organs",
     "why": "The law had nothing to do with churches. It followed an uprising against slavery."
    }
   ]
  },
  {
   "id": "m1u6-q23",
   "lesson": "m1u6-l4",
   "level": 3,
   "q": "What does Kofi Agawu warn listeners and writers about?",
   "options": [
    {
     "t": "Learning African music from African teachers and performers",
     "why": "Agawu wouldn’t warn against this, because it’s a good way to learn."
    },
    {
     "t": "Writing about any music with the help of numbers or diagrams at all",
     "why": "Numbers and diagrams can help. The danger is a picture of African music that’s far too small."
    },
    {
     "t": "Listening to recordings that were made outside Ghana",
     "why": "It’s worth listening to recordings from many places."
    },
    {
     "t": "Treating “African music” as one thing, and as only rhythm",
     "ok": true,
     "why": "Africa is a whole continent with thousands of kinds of music. They have melody, harmony and words, too."
    }
   ]
  },
  {
   "id": "m1u6-q24",
   "lesson": "m1u6-l4",
   "level": 3,
   "q": "Listen to this rough sketch of 3–2 son clave, played twice. How many strokes are there in one full pattern?",
   "hear": [
    {
     "t": "Listen",
     "seq": [
      [
       "clap",
       0.5
      ],
      [
       null,
       0.5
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
       null,
       0.5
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
       null,
       0.5
      ],
      [
       null,
       0.5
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
       null,
       0.5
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
       null,
       0.5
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
       null,
       0.5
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
       null,
       0.5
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
       null,
       0.5
      ],
      [
       null,
       0.5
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
       null,
       0.5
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
       null,
       0.5
      ],
      [
       null,
       0.5
      ]
     ],
     "bpm": 150,
     "voice": "drum"
    }
   ],
   "options": [
    {
     "t": "5",
     "ok": true,
     "why": "You hear three strokes and then two."
    },
    {
     "t": "3",
     "why": "You counted only the first half of the pattern."
    },
    {
     "t": "8",
     "why": "The pattern has eight slow beats, but not a stroke on every one."
    },
    {
     "t": "10",
     "why": "You counted the strokes of both rounds together."
    }
   ]
  },
  {
   "id": "m1u6-q25",
   "lesson": "m1u6-l5",
   "level": 1,
   "q": "What are **sléndro** and **pélog**?",
   "options": [
    {
     "t": "Two islands",
     "why": "Java and Bali are islands."
    },
    {
     "t": "Two tuning systems",
     "ok": true,
     "why": "A full Javanese gamelan has instruments for both tunings."
    },
    {
     "t": "Two kinds of drum",
     "why": "The drums in a gamelan are called kendhang."
    },
    {
     "t": "Two famous composers",
     "why": "Sléndro and pélog aren’t people. They’re tunings, or *laras*."
    }
   ]
  },
  {
   "id": "m1u6-q26",
   "lesson": "m1u6-l5",
   "level": 1,
   "q": "In a Javanese gamelan cycle, where does the biggest gong sound?",
   "options": [
    {
     "t": "Only at the start of a concert",
     "why": "The big gong sounds again and again during the music, not just once."
    },
    {
     "t": "On every beat",
     "why": "The big gong is much rarer. Players save it for the most important point."
    },
    {
     "t": "At the end",
     "ok": true,
     "why": "The whole cycle leads toward the big gong, and its sound completes the round."
    },
    {
     "t": "Wherever the player likes",
     "why": "The big gong has a fixed place in the cycle."
    }
   ]
  },
  {
   "id": "m1u6-q27",
   "lesson": "m1u6-l5",
   "level": 2,
   "q": "Why can’t you usually move one metal instrument from one gamelan to another?",
   "options": [
    {
     "t": "The metal would lose its sound",
     "why": "The metal sounds the same after you move it."
    },
    {
     "t": "Each set has a different number of players",
     "why": "The number of players doesn’t matter here. The problem is the pitch."
    },
    {
     "t": "The law in Indonesia forbids it",
     "why": "No law forbids it. The reason is musical."
    },
    {
     "t": "Each set is tuned only to itself",
     "ok": true,
     "why": "The “same” note can be higher or lower in another set."
    }
   ]
  },
  {
   "id": "m1u6-q28",
   "lesson": "m1u6-l5",
   "level": 2,
   "q": "Listen to this rough sketch. First there’s one note, and then a pair. What’s special about the pair?",
   "hear": [
    {
     "t": "Listen",
     "seq": [
      [
       69,
       4
      ],
      [
       [
        69,
        69.27
       ],
       4
      ]
     ],
     "bpm": 70,
     "voice": "gong"
    }
   ],
   "options": [
    {
     "t": "It trembles, like a fast wave",
     "ok": true,
     "why": "Two notes that are very close together make a wave. In Bali, it’s called ombak."
    },
    {
     "t": "It gets much louder and then stops at once",
     "why": "The pair fades slowly, as metal does."
    },
    {
     "t": "It’s an octave higher than the first",
     "why": "The pair has nearly the same height as the first note."
    },
    {
     "t": "It’s a chord with three clearly different notes",
     "why": "You hear only two notes, and they’re almost the same."
    }
   ]
  },
  {
   "id": "m1u6-q29",
   "lesson": "m1u6-l5",
   "level": 3,
   "q": "Polos plays on 1, 2, 4, 5 and 7 of eight fast notes. Sangsih must fill all the gaps. Where does it play?",
   "options": [
    {
     "t": "1, 3, 5 and 7",
     "why": "Sangsih can’t play on 1, 5 and 7, because polos already plays there."
    },
    {
     "t": "3, 6 and 8",
     "ok": true,
     "why": "Now the two parts together cover every number from 1 to 8."
    },
    {
     "t": "2, 4, 6 and 8",
     "why": "Polos already plays on 2 and 4, and the 3 is still empty."
    },
    {
     "t": "3 and 6",
     "why": "Nobody plays on 8 yet, so there’s still a gap."
    }
   ]
  },
  {
   "id": "m1u6-q30",
   "lesson": "m1u6-l5",
   "level": 3,
   "q": "Someone measures two gamelans, gets different numbers for the same note and says, “One is out of tune.” What’s the best reply?",
   "options": [
    {
     "t": "The older one must be right",
     "why": "A gamelan isn’t right just because it’s older."
    },
    {
     "t": "The one closer to a piano is right",
     "why": "A piano has only one of many possible tunings. You can’t use it to judge all the others."
    },
    {
     "t": "Each one is in tune with itself",
     "ok": true,
     "why": "Each gamelan has its own tuning. There’s no single standard that all sets must match."
    },
    {
     "t": "Both are out of tune",
     "why": "Makers tune each set with great care, so neither is out of tune."
    }
   ]
  },
  {
   "id": "m1u6-q31",
   "lesson": "m1u6-l6",
   "level": 1,
   "q": "What does **consent** mean when someone uses a recording?",
   "options": [
    {
     "t": "The people on it are named",
     "why": "If the people are named, they get credit."
    },
    {
     "t": "The people on it are paid",
     "why": "Paying people answers the question about money."
    },
    {
     "t": "The recording is very old",
     "why": "A recording can be very old, and you may still need permission."
    },
    {
     "t": "The people on it said yes",
     "ok": true,
     "why": "Someone asked the people on the recording, and they agreed."
    }
   ]
  },
  {
   "id": "m1u6-q32",
   "lesson": "m1u6-l6",
   "level": 1,
   "q": "What is a **sample** in music?",
   "options": [
    {
     "t": "A piece of a recording used in a new one",
     "ok": true,
     "why": "With a sample, you may hear a real person’s voice in the new work."
    },
    {
     "t": "A free gift from a music shop",
     "why": "The word can mean this in a shop, but in music it has another meaning."
    },
    {
     "t": "The first page of a score",
     "why": "The page of a score is paper. A sample is a sound."
    },
    {
     "t": "A song that’s sung by many people at once",
     "why": "Many people who sing together are a choir."
    }
   ]
  },
  {
   "id": "m1u6-q33",
   "lesson": "m1u6-l6",
   "level": 2,
   "q": "What happened in 2006 in the story of the song “Mbube”?",
   "options": [
    {
     "t": "Solomon Linda recorded the song",
     "why": "Linda recorded the song in 1939."
    },
    {
     "t": "Linda’s family reached a settlement",
     "ok": true,
     "why": "In the settlement, Linda was recognized as a co-writer, and his family received a share."
    },
    {
     "t": "The song was forgotten",
     "why": "People didn’t forget the song. It was still world-famous."
    },
    {
     "t": "A court banned the song everywhere",
     "why": "No court banned the song, and people still sing it."
    }
   ]
  },
  {
   "id": "m1u6-q34",
   "lesson": "m1u6-l6",
   "level": 2,
   "q": "A film names the singer of an old lullaby, but nobody asked her and she wasn’t paid. What’s there, and what’s missing?",
   "options": [
    {
     "t": "Consent is there. Credit and money are missing.",
     "why": "Nobody asked her, so she didn’t give consent."
    },
    {
     "t": "All three are there, because her name is in the film.",
     "why": "Her name in the film only gives her credit. Look at the other two questions."
    },
    {
     "t": "Credit is there. Consent and money are missing.",
     "ok": true,
     "why": "The film names her, so she gets credit. But nobody asked her or paid her."
    },
    {
     "t": "Money is there. Credit and consent are missing.",
     "why": "She wasn’t paid, but the film does name her."
    }
   ]
  },
  {
   "id": "m1u6-q35",
   "lesson": "m1u6-l6",
   "level": 3,
   "q": "An archive returns copies of songs from 1890 to a community. Why might the community keep some of them private?",
   "options": [
    {
     "t": "Old recordings aren’t interesting to anyone",
     "why": "Old recordings can mean a great deal to people, for example if they want to save a language."
    },
    {
     "t": "Digital copies can be played only once",
     "why": "You can play digital copies as often as you like."
    },
    {
     "t": "Archives aren’t allowed to share any recordings",
     "why": "Archives do share many recordings, with the right permission."
    },
    {
     "t": "Some songs are only for certain people or times",
     "ok": true,
     "why": "The people who know the songs should decide who may hear them."
    }
   ]
  },
  {
   "id": "m1u6-q36",
   "lesson": "m1u6-l6",
   "level": 3,
   "q": "A producer says, “It’s a traditional song, so nobody needs to be asked.” What’s the weak point?",
   "options": [
    {
     "t": "The recording has real singers",
     "ok": true,
     "why": "The song may be old, but the voice on the recording belongs to somebody. A community may also have its own rules."
    },
    {
     "t": "Traditional songs are never old",
     "why": "Many traditional songs are very old."
    },
    {
     "t": "Producers can’t use any song at all",
     "why": "Producers can use songs with credit, consent and fair pay."
    },
    {
     "t": "Only songs with sheet music can be used",
     "why": "A song can be used with or without sheet music, so this isn’t the weak point."
    }
   ]
  }
 ],
 "cpBank": [
  {
   "id": "m1u6-cp01",
   "lesson": "m1u6-l1",
   "level": 1,
   "q": "Which statement about five-note scales is true?",
   "options": [
    {
     "t": "They’re all C, D, E, G, A",
     "why": "E, F, A, B, C is a five-note scale too, and it’s very different."
    },
    {
     "t": "There are many kinds",
     "ok": true,
     "why": "Five-note scales can have very different steps and tunings."
    },
    {
     "t": "They’re found only in Asia",
     "why": "People use five-note scales in Africa, Europe, the Americas and elsewhere, too."
    },
    {
     "t": "They were a step toward seven notes",
     "why": "Five-note scales aren’t an early version of anything. They’re complete systems."
    }
   ]
  },
  {
   "id": "m1u6-cp02",
   "lesson": "m1u6-l1",
   "level": 2,
   "q": "Someone plays only the black keys of a piano. Why do the notes rarely clash?",
   "options": [
    {
     "t": "Black keys are quieter than white ones",
     "why": "Black keys are just as loud as white ones."
    },
    {
     "t": "Black keys all play the same note",
     "why": "In each octave, the black keys play five different notes."
    },
    {
     "t": "No two black keys are direct neighbors",
     "ok": true,
     "why": "Keys that are direct neighbors clash the most, and there are no such pairs among the black keys."
    },
    {
     "t": "Black keys are tuned between the white keys’ notes by ear",
     "why": "The black keys are part of the same twelve equal steps as the white ones."
    }
   ]
  },
  {
   "id": "m1u6-cp03",
   "lesson": "m1u6-l2",
   "level": 1,
   "q": "What is a **jins** in Arab music?",
   "options": [
    {
     "t": "A solo without a fixed beat",
     "why": "A solo without a fixed beat is a taqsim."
    },
    {
     "t": "A lute without frets",
     "why": "The lute without frets is an oud."
    },
    {
     "t": "A shared joy in music",
     "why": "The shared joy in music is called tarab."
    },
    {
     "t": "A small block of notes",
     "ok": true,
     "why": "Several of these blocks together build a maqam."
    }
   ]
  },
  {
   "id": "m1u6-cp04",
   "lesson": "m1u6-l2",
   "level": 3,
   "q": "Two teachers place the third note of Rast at slightly different heights. One learned in Cairo, the other in Istanbul. What’s the best explanation?",
   "options": [
    {
     "t": "Their traditions differ",
     "ok": true,
     "why": "Arab maqam and Turkish makam are separate systems. Both have a Rast, but it isn’t the same."
    },
    {
     "t": "One of them can’t hear well",
     "why": "Both teachers hear well. Each one is right in their own tradition."
    },
    {
     "t": "Rast has no third note",
     "why": "Rast does have a third note, and people talk about it more than any other note in it."
    },
    {
     "t": "One of them is playing dastgah Shur by mistake",
     "why": "Shur belongs to Persian music, and it has a different set of notes."
    }
   ]
  },
  {
   "id": "m1u6-cp05",
   "lesson": "m1u6-l3",
   "level": 2,
   "q": "At a Carnatic concert, the people around you clap, touch their fingers and turn their palms. What are they doing?",
   "options": [
    {
     "t": "Asking for a different song",
     "why": "The movements follow the beats, so they aren’t a request."
    },
    {
     "t": "Keeping the tala",
     "ok": true,
     "why": "The pattern of the hand shows where you are in the cycle."
    },
    {
     "t": "Showing the notes of the raga",
     "why": "The hand movements show the time, not the notes."
    },
    {
     "t": "Telling the musicians that the concert must end soon",
     "why": "Nobody wants the concert to end. These people are following the music with joy."
    }
   ]
  },
  {
   "id": "m1u6-cp06",
   "lesson": "m1u6-l3",
   "level": 3,
   "q": "You learn all the notes of a raga from a book, but no recording and no teacher. What are you missing the most?",
   "options": [
    {
     "t": "The names of the notes",
     "why": "You can learn the names of the notes from a book."
    },
    {
     "t": "How many notes there are in the raga",
     "why": "You can count the notes on the page."
    },
    {
     "t": "How the notes move and which ones get extra weight",
     "ok": true,
     "why": "A raga needs its phrases and slides, and it matters which notes get extra weight. You have to hear this."
    },
    {
     "t": "Which piano keys come closest to the notes",
     "why": "A book can tell you that, too."
    }
   ]
  },
  {
   "id": "m1u6-cp07",
   "lesson": "m1u6-l4",
   "level": 1,
   "q": "In much Ewe music, which part helps every player to know where they are?",
   "options": [
    {
     "t": "The conductor’s stick",
     "why": "An Ewe ensemble doesn’t have a conductor with a stick."
    },
    {
     "t": "The sheet music",
     "why": "People mostly learn this music by ear and by speaking the patterns."
    },
    {
     "t": "The highest singer",
     "why": "The singers listen for their place in the music, too."
    },
    {
     "t": "The bell pattern",
     "ok": true,
     "why": "The bell pattern repeats, and everyone places their part against it."
    }
   ]
  },
  {
   "id": "m1u6-cp08",
   "lesson": "m1u6-l4",
   "level": 2,
   "q": "Why isn’t “African rhythms spread to the Americas” a full account?",
   "options": [
    {
     "t": "It hides that people were taken by force",
     "ok": true,
     "why": "The rhythms didn’t just spread by themselves. About 12.5 million people were forced onto ships."
    },
    {
     "t": "The rhythms came from Europe alone",
     "why": "Many of these rhythms came with people from West and Central Africa."
    },
    {
     "t": "No African music reached the Americas",
     "why": "African music did reach the Americas, and it helped to create many new styles."
    },
    {
     "t": "The Americas had no music of their own before that",
     "why": "Indigenous peoples had rich music long before, and they still do."
    }
   ]
  },
  {
   "id": "m1u6-cp09",
   "lesson": "m1u6-l5",
   "level": 2,
   "q": "Which pair matches?",
   "options": [
    {
     "t": "Ombak: the largest gong",
     "why": "Ombak is the wave between two close notes."
    },
    {
     "t": "Kotekan: two parts that interlock",
     "ok": true,
     "why": "The two parts, polos and sangsih, make one fast line together."
    },
    {
     "t": "Laras: a drum that gives signals",
     "why": "Laras means a tuning system."
    },
    {
     "t": "Kendhang: a tuning with seven notes",
     "why": "Kendhang are drums. The tuning with seven notes is pélog."
    }
   ]
  },
  {
   "id": "m1u6-cp10",
   "lesson": "m1u6-l5",
   "level": 3,
   "q": "A museum wants to “improve” an old gamelan by tuning it to a piano. What would be lost?",
   "options": [
    {
     "t": "Nothing at all",
     "why": "The set would lose its special color."
    },
    {
     "t": "The number of instruments",
     "why": "The museum would still have all the instruments."
    },
    {
     "t": "The set’s own voice",
     "ok": true,
     "why": "No other gamelan has the same tuning, so this set would no longer sound like itself."
    },
    {
     "t": "The chance to play long pieces of music on it",
     "why": "You can play long pieces in any tuning."
    }
   ]
  },
  {
   "id": "m1u6-cp11",
   "lesson": "m1u6-l6",
   "level": 2,
   "q": "Which case is the clearest example of **sharing**?",
   "options": [
    {
     "t": "A company sells a singer’s tune under a new name",
     "why": "The company takes the tune and hides who sang it."
    },
    {
     "t": "A film uses a voice and calls it “tribal chant”",
     "why": "The film names nobody, and nobody was asked."
    },
    {
     "t": "A song is copied from an archive without a word to the family",
     "why": "Nobody asked the family, so there’s no consent."
    },
    {
     "t": "A teacher invites guests to learn a song",
     "ok": true,
     "why": "The teacher chooses to give the song to the guests."
    }
   ]
  },
  {
   "id": "m1u6-cp12",
   "lesson": "m1u6-l6",
   "level": 3,
   "q": "You post a video with a field recording from an archive. Which credit line is the best?",
   "options": [
    {
     "t": "The singers’ names, their community, the place and the archive",
     "ok": true,
     "why": "The credit line names the people first, and it helps others find the source."
    },
    {
     "t": "“Traditional”",
     "why": "The word “Traditional” alone hides the singers."
    },
    {
     "t": "“Music: unknown, from the internet, all rights belong to the owners”",
     "why": "This line names nobody, and it doesn’t give you permission."
    },
    {
     "t": "“Field recording, found and edited by me, with thanks to everybody involved”",
     "why": "This line only talks about you. The singers aren’t named."
    }
   ]
  }
 ],
 "checkpoint": [
  "m1u6-q03",
  "m1u6-q05",
  "m1u6-q07",
  "m1u6-q12",
  "m1u6-q15",
  "m1u6-q16",
  "m1u6-q20",
  "m1u6-q22",
  "m1u6-q27",
  "m1u6-q29",
  "m1u6-q33",
  "m1u6-q35"
 ],
 "codex": [
  {
   "id": "music-scale-systems", "related": ["music-scales-steps","music-note-names-world"],
   "title": "Scales and tunings around the world",
   "aka": [
    "pentatonic",
    "maqam",
    "makam",
    "dastgah",
    "raga",
    "slendro",
    "pelog",
    "microtones"
   ],
   "tags": [
    "music",
    "world music"
   ],
   "checked": "2026-12-23",
   "summary": "Short notes on several musical systems, each in its own words.",
   "levels": {
    "starter": [
     "The piano has 12 equal steps in an octave. That’s one design. Many musical systems choose other notes, and other ways to use them.",
     {
      "key": "Each system is complete, and in tune with itself."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "System",
        "Where",
        "In one line"
       ],
       [
        "Pentatonic scales",
        "Many regions",
        "Five notes in an octave, of many kinds"
       ],
       [
        "Maqam",
        "Arab countries",
        "Small blocks of notes, and habits of moving between them"
       ],
       [
        "Makam",
        "Turkey",
        "A melodic path, with whole steps divided into nine commas in theory"
       ],
       [
        "Dastgah",
        "Iran",
        "A family of short melodies from the radif"
       ],
       [
        "Raga",
        "South Asia",
        "Notes, weight, phrases, slides and mood"
       ],
       [
        "Sléndro and pélog",
        "Java and Bali",
        "Five or seven notes, tuned anew for each gamelan"
       ]
      ]
     }
    ],
    "pro": [
     "**A scale isn’t the system.** A raga, a maqam and a dastgah also contain ways to move, notes to rest on and phrases to know.",
     "**Numbers are averages.** Measurements of recordings and instruments vary with region, period, player and piece. A half-flat sign means “somewhere between”, not “exactly in the middle”.",
     "**Related, but separate:** Arab, Turkish and Persian music share a long history and some names, such as Rast, but not one theory or one tuning."
    ]
   }
  },
  {
   "id": "music-cycles-layers", "related": ["music-counting-rhythm","music-time-signatures"],
   "title": "Cycles and layers: tala, bell patterns, gongs",
   "aka": [
    "tintal",
    "adi tala",
    "bell pattern",
    "clave",
    "kotekan",
    "polyrhythm",
    "cross rhythm"
   ],
   "tags": [
    "music",
    "rhythm",
    "world music"
   ],
   "checked": "2026-12-23",
   "summary": "Patterns that go around, from three traditions, for tapping along.",
   "levels": {
    "starter": [
     "Much music goes around in circles of beats. When you can feel the circle, you can find your way home.",
     {
      "list": [
       "**Adi tala** (South India): 8 beats. Clap on 1, 5 and 7.",
       "**Tintal** (North India and neighbors): 16 beats. Clap on 1, 5 and 13, and wave on 9.",
       "**Gamelan** (Java): the big gong completes the cycle at its end."
      ]
     }
    ],
    "builder": [
     {
      "table": [
       [
        "Pattern",
        "Pulses in one round",
        "Strokes on"
       ],
       [
        "Ewe bell pattern",
        "12",
        "1, 3, 5, 6, 8, 10, 12"
       ],
       [
        "3–2 son clave (Cuba)",
        "16",
        "1, 4, 7, 11, 13"
       ],
       [
        "Three against two",
        "6",
        "Three: 1, 3, 5. Two: 1, 4"
       ]
      ]
     },
     "**Kotekan** (Bali) shares one fast line between two parts, polos and sangsih."
    ],
    "pro": [
     "The Ewe bell pattern has the step sizes 2, 2, 1, 2, 2, 2, 1. Writers often call it the “standard pattern”. Kofi Agawu has written about how differently outsiders and insiders explain it.",
     "“Polyrhythm” is a word used in English. Musicians in a tradition may describe the same thing as conversation, dance or balance."
    ]
   }
  },
  {
   "id": "music-credit-consent", "related": ["music-write-a-tune"],
   "title": "Using someone’s music fairly",
   "aka": [
    "sampling",
    "credit",
    "consent",
    "royalties",
    "archives",
    "cultural appropriation"
   ],
   "tags": [
    "music",
    "ethics"
   ],
   "checked": "2026-12-23",
   "summary": "Three questions to ask before you use a song or a recording.",
   "levels": {
    "starter": [
     {
      "list": [
       "**Credit:** Are the people named?",
       "**Consent:** Did they say yes?",
       "**Money:** If someone earns, do they share?"
      ]
     }
    ],
    "builder": [
     "Before you use a recording, find out who sings, who recorded it, where, and who decides about it. Ask the archive or the community. Write a full credit line: names, community, place, source.",
     "If the answer is no, choose something else. Some songs are only for certain people, places or seasons."
    ],
    "pro": [
     "**The law and what’s fair aren’t always the same.** A song may be too old for copyright, while the recording, or a community’s own rules, still matter. Laws differ from country to country.",
     "**Cases to know:** “Mbube” (settled in 2006), “Return to Innocence” and the Amis singers Difang and Igay, “Sweet Lullaby” and Afunakwa.",
     "**Return:** archives work with communities to give back copies, correct descriptions and share decisions. This is general information, not legal advice."
    ]
   }
  }
 ],
 "terms": [
  {
   "id": "music-pentatonic",
   "term": "Pentatonic scale",
   "def": "A scale with five notes in each octave. There are many different kinds.",
   "codex": "music-scale-systems"
  },
  {
   "id": "music-maqam",
   "term": "Maqam",
   "def": "In Arab music, a melodic system of notes, small building blocks and habits of moving. Turkish makam and Persian dastgah are related but separate systems.",
   "codex": "music-scale-systems"
  },
  {
   "id": "music-microtone",
   "term": "Microtone",
   "def": "An interval smaller than a half step on the piano.",
   "codex": "music-scale-systems"
  },
  {
   "id": "music-raga",
   "term": "Raga",
   "def": "In South Asian classical music, a melodic world: notes, phrases, notes that get extra weight, slides and a mood.",
   "codex": "music-scale-systems"
  },
  {
   "id": "music-tuning",
   "term": "Tuning",
   "def": "The exact heights of the notes on an instrument or in a system, and the work of setting them.",
   "codex": "music-scale-systems"
  },
  {
   "id": "music-tala",
   "term": "Tala",
   "def": "In South Asian classical music, a cycle of beats that repeats, such as tintal (16 beats) or adi tala (8 beats).",
   "codex": "music-cycles-layers"
  },
  {
   "id": "music-polyrhythm",
   "term": "Polyrhythm",
   "def": "Two or more different rhythms at the same time.",
   "codex": "music-cycles-layers"
  },
  {
   "id": "music-gamelan",
   "term": "Gamelan",
   "def": "An ensemble from Indonesia, mostly of gongs and metal bars with drums, made and tuned as one set.",
   "codex": "music-cycles-layers"
  },
  {
   "id": "music-oral-tradition",
   "term": "Oral tradition",
   "def": "Songs, stories or knowledge passed on by listening, watching and repeating rather than by writing.",
   "codex": "music-credit-consent"
  }
 ]
});
