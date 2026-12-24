/* Languages and Computers · Unit 2 · Typing, Reading and Searching */
ICA.addUnit({
 "id": "t8u2",
 "track": "t8",
 "n": 2,
 "title": "Typing, Reading and Searching",
 "icon": "⌨️",
 "blurb": "How languages get into a machine and out again: keyboards and input methods, word suggestions, text from photos, sorted lists, search boxes, and forms that ask for a name.",
 "goals": [
  "Explain how a small keyboard writes thousands of characters",
  "Predict a word by counting, and say where suggestions fail",
  "Measure how well a machine has read a page",
  "Sort and search with the rules of another language in mind",
  "Make a form that accepts the names people really have"
 ],
 "read": [],
 "checkpoint": [
  "t8u2-q02",
  "t8u2-q04",
  "t8u2-q07",
  "t8u2-q10",
  "t8u2-q14",
  "t8u2-q17",
  "t8u2-q20",
  "t8u2-q23",
  "t8u2-q26",
  "t8u2-q29",
  "t8u2-q33",
  "t8u2-q35"
 ],
 "cpBank": [
  {
   "id": "t8u2-cp01",
   "lesson": "t8u2-l1",
   "level": 1,
   "q": "What does a key send to the computer when you press it?",
   "options": [
    {
     "t": "The letter that is printed on it",
     "why": "The print is only a label."
    },
    {
     "t": "Its position on the keyboard",
     "ok": true,
     "why": "The layout then decides which character belongs to that position."
    },
    {
     "t": "A picture of the letter",
     "why": "The shape comes later, from a font."
    },
    {
     "t": "The sound of the letter in the language that you’ve chosen",
     "why": "Sounds matter for some input methods, but a key doesn’t send them."
    }
   ]
  },
  {
   "id": "t8u2-cp02",
   "lesson": "t8u2-l2",
   "level": 1,
   "q": "What’s the usual order when somebody types Japanese?",
   "options": [
    {
     "t": "Choose a word, type the sound, confirm",
     "why": "There’s nothing to choose before you’ve typed something."
    },
    {
     "t": "Draw each stroke, and then type the word in English",
     "why": "Drawing is possible, but it isn’t the usual way."
    },
    {
     "t": "Confirm, type, and then look the word up in a paper dictionary",
     "why": "The dictionary is inside the software."
    },
    {
     "t": "Type the sound, choose a word, confirm",
     "ok": true,
     "why": "The list is needed because many words sound the same."
    }
   ]
  },
  {
   "id": "t8u2-cp03",
   "lesson": "t8u2-l4",
   "level": 1,
   "q": "Why can’t you search a photo of a newspaper page for a word?",
   "options": [
    {
     "t": "To the computer, it’s only light and dark dots",
     "ok": true,
     "why": "Text recognition has to turn the dots into characters first."
    },
    {
     "t": "Old newspapers used other alphabets",
     "why": "Most used the same letters as today."
    },
    {
     "t": "Photos are always protected by a password",
     "why": "They usually aren’t."
    },
    {
     "t": "A page has too many words for a computer to count",
     "why": "Computers can count far more."
    }
   ]
  },
  {
   "id": "t8u2-cp04",
   "lesson": "t8u2-l5",
   "level": 1,
   "q": "Where do you find words with Ö in a Swedish dictionary?",
   "options": [
    {
     "t": "Together with O",
     "why": "That’s how a German dictionary does it."
    },
    {
     "t": "Before A",
     "why": "No alphabet in this unit starts with Ö."
    },
    {
     "t": "At the end, after Z",
     "ok": true,
     "why": "Å, Ä and Ö are the last three letters of the Swedish alphabet."
    },
    {
     "t": "In a separate book for words from other languages",
     "why": "Ö is an ordinary Swedish letter."
    }
   ]
  },
  {
   "id": "t8u2-cp05",
   "lesson": "t8u2-l1",
   "level": 2,
   "q": "A family shares one laptop. They write in English, Polish and Yorùbá. What’s the most useful step?",
   "options": [
    {
     "t": "Buy three laptops",
     "why": "That’s expensive, and the hardware isn’t the problem."
    },
    {
     "t": "Add layouts for the languages, and show how to switch",
     "ok": true,
     "why": "It’s free, and everybody gets their letters."
    },
    {
     "t": "Agree to write only in English",
     "why": "The laptop should serve the family, and not the other way around."
    },
    {
     "t": "Print the missing letters on stickers and put them on the keys, without changing a setting",
     "why": "Stickers change the labels, but the keys still give the old characters."
    }
   ]
  },
  {
   "id": "t8u2-cp06",
   "lesson": "t8u2-l3",
   "level": 2,
   "q": "A small phone has read *good morning* 6 times, *good night* 4 times and *good idea* once. You type *good*. In which order does it offer the words?",
   "options": [
    {
     "t": "idea, morning, night",
     "why": "That’s alphabetical order, and prediction doesn’t use it."
    },
    {
     "t": "night, idea, morning",
     "why": "This order fits neither the counts nor the alphabet."
    },
    {
     "t": "It can’t offer anything before you’ve typed the first letter of the next word",
     "why": "Prediction starts as soon as it knows the word before."
    },
    {
     "t": "morning, night, idea",
     "ok": true,
     "why": "It follows the counts: 6, 4 and 1."
    }
   ]
  },
  {
   "id": "t8u2-cp07",
   "lesson": "t8u2-l4",
   "level": 2,
   "q": "The correct line has 50 characters. The machine made 2 wrong, 2 missing and 1 extra. What’s the character error rate?",
   "options": [
    {
     "t": "10%",
     "ok": true,
     "why": "2 + 2 + 1 = 5, and 5 ÷ 50 = 0.10."
    },
    {
     "t": "4%",
     "why": "You counted only the wrong ones."
    },
    {
     "t": "90%",
     "why": "That’s the share that came out right, more or less."
    },
    {
     "t": "5%",
     "why": "Five is the number of mistakes. Divide it by 50."
    }
   ]
  },
  {
   "id": "t8u2-cp08",
   "lesson": "t8u2-l6",
   "level": 2,
   "q": "Which question is best for the name field of a sports club?",
   "options": [
    {
     "t": "“First name (required), last name (required)”",
     "why": "It shuts out people with one name."
    },
    {
     "t": "“Name (letters A–Z only, no spaces)”",
     "why": "It refuses many real names."
    },
    {
     "t": "“What’s your name, as you’d like to see it on your card?”",
     "ok": true,
     "why": "It leaves the form of the name to the person."
    },
    {
     "t": "“Full legal name with all titles, as printed in your birth certificate”",
     "why": "A sports club doesn’t need that."
    }
   ]
  },
  {
   "id": "t8u2-cp09",
   "lesson": "t8u2-l2",
   "level": 3,
   "q": "An input method puts your most frequent choices first. When is that a disadvantage?",
   "options": [
    {
     "t": "When you write to somebody for the second time",
     "why": "Then its memory often helps."
    },
    {
     "t": "When you mean a rarer word and tap without looking",
     "ok": true,
     "why": "The usual choice slips in, and it’s spelled correctly, so nobody notices."
    },
    {
     "t": "Whenever the list has more than one page",
     "why": "A long list is slower, but the order still helps."
    },
    {
     "t": "Never, because the first choice is always the one that you mean",
     "why": "It’s a good guess, and guesses can be wrong."
    }
   ]
  },
  {
   "id": "t8u2-cp10",
   "lesson": "t8u2-l3",
   "level": 3,
   "q": "A company tests its suggestions only in English and says that they save 30% of all taps “for everyone”. What’s missing?",
   "options": [
    {
     "t": "The number of people who like the color of the keyboard",
     "why": "It doesn’t change the number of taps."
    },
    {
     "t": "Nothing, since all languages have words",
     "why": "They have words, but they build them in very different ways."
    },
    {
     "t": "A test with people who type without using a phone or a computer at all",
     "why": "They wouldn’t see any suggestions."
    },
    {
     "t": "Results for other languages, especially those with rich word endings",
     "ok": true,
     "why": "Such words are harder to predict, so the gain may be smaller."
    }
   ]
  },
  {
   "id": "t8u2-cp11",
   "lesson": "t8u2-l5",
   "level": 3,
   "q": "A hospital’s program finds no patient called *Zoë*, although she was there last year. Which mistake would be the most serious?",
   "options": [
    {
     "t": "Telling her that she was never a patient",
     "ok": true,
     "why": "No result only means that this search didn’t match. The ë may be stored in another way."
    },
    {
     "t": "Searching again with *Zoe*",
     "why": "That’s a good idea."
    },
    {
     "t": "Asking her how the name was written last year",
     "why": "That’s polite and useful."
    },
    {
     "t": "Searching by date of birth as well, and comparing the results",
     "why": "That’s a sensible second way."
    }
   ]
  },
  {
   "id": "t8u2-cp12",
   "lesson": "t8u2-l6",
   "level": 3,
   "q": "A form designer wants to help people by correcting names automatically: capitals first, marks removed, double spaces deleted. Which part does the most harm?",
   "options": [
    {
     "t": "Deleting double spaces",
     "why": "Two spaces are almost always a slip."
    },
    {
     "t": "None of it, because the computer only makes the list look tidy",
     "why": "For the people in the list, two of these changes damage a name."
    },
    {
     "t": "Removing the marks",
     "ok": true,
     "why": "It changes the name, and nobody can bring the marks back later without asking."
    },
    {
     "t": "Storing the names in a database at all, since names should be kept on paper",
     "why": "Storage isn’t the problem. The change is."
    }
   ]
  }
 ],
 "lessons": [
  {
   "id": "t8u2-l1",
   "title": "Why keyboards look the way they do",
   "minutes": 50,
   "goals": [
    "Explain what happens between pressing a key and seeing a letter",
    "Say what is known, and what is debated, about the QWERTY order",
    "Compare four ways to type a letter that has no key",
    "Choose a keyboard setup for a person or a place with several languages"
   ],
   "hook": {
    "q": "In 2015, France’s Ministry of Culture asked for a better French keyboard. One of these everyday characters was hard to type on the usual one. Which?",
    "options": [
     "The question mark",
     "The number 7",
     "A capital É"
    ],
    "answer": 2,
    "reveal": "**The capital É.** The usual keyboard in France had no easy way to type É, À or Ç as capitals, or the joined letters æ and œ. The word for “school”, *École*, begins with one of them. So a language can be the official language of a country and still not fit the country’s own keyboard."
   },
   "learn": [
    {
     "h": "The capital letter that was hard to reach",
     "body": [
      {
       "lead": "Type the French word for school at the beginning of a sentence, and you need É. For decades, many people in France simply wrote E."
      },
      "In 2015, the Ministry of Culture went to AFNOR, the body that writes France’s standards. The result came out in April 2019 as a standard with the plain name NF Z71-300. It describes two keyboards. One is an improved version of the usual French one. Its 26 letters and its numbers stay where they were, and other signs move to make room for É, æ, œ and the French quotation marks « ». The other, called *bépo*, starts again from the needs of French.",
      "Why two? The people around the table disagreed. Some wanted to change nothing, and others wanted to change everything. Nobody has to use either one, because the standard is voluntary.",
      "A **[[lang-keyboard-layout|keyboard layout]]** is the list that says which character each key gives. This story shows what a layout really is: a set of decisions, made by people, for some languages and not for others."
     ]
    },
    {
     "h": "What happens when you press a key",
     "body": [
      "You might think that the key marked A sends an A. It doesn’t. The key sends its **position**, a bit like “second row, first key”. Then the software looks in the current layout and finds the character for that position.",
      {
       "fig": "<svg viewBox=\"0 0 340 292\"><defs><marker id=\"t8u2-l1-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-panel\" x=\"70\" y=\"10\" width=\"200\" height=\"54\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"33\" text-anchor=\"middle\">You press one key:</text><text x=\"170\" y=\"52\" text-anchor=\"middle\">top letter row, first key</text><path class=\"d-ink\" fill=\"none\" d=\"M170 64 V82\" stroke-width=\"2\" marker-end=\"url(#t8u2-l1-a)\"/><rect class=\"d-gold\" x=\"70\" y=\"86\" width=\"200\" height=\"40\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"111\" text-anchor=\"middle\">Which layout is on?</text><path class=\"d-ink\" fill=\"none\" d=\"M110 126 L52 156\" stroke-width=\"2\" marker-end=\"url(#t8u2-l1-a)\"/><path class=\"d-ink\" fill=\"none\" d=\"M150 126 L131 156\" stroke-width=\"2\" marker-end=\"url(#t8u2-l1-a)\"/><path class=\"d-ink\" fill=\"none\" d=\"M190 126 L209 156\" stroke-width=\"2\" marker-end=\"url(#t8u2-l1-a)\"/><path class=\"d-ink\" fill=\"none\" d=\"M230 126 L288 156\" stroke-width=\"2\" marker-end=\"url(#t8u2-l1-a)\"/><rect class=\"d-lup\" x=\"12\" y=\"160\" width=\"72\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"48\" y=\"188\" text-anchor=\"middle\" font-weight=\"bold\">Q</text><text class=\"s\" x=\"48\" y=\"213\" text-anchor=\"middle\">English</text><rect class=\"d-lup\" x=\"94\" y=\"160\" width=\"72\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"130\" y=\"188\" text-anchor=\"middle\" font-weight=\"bold\">A</text><text class=\"s\" x=\"130\" y=\"213\" text-anchor=\"middle\">French</text><rect class=\"d-lup\" x=\"176\" y=\"160\" width=\"72\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"212\" y=\"188\" text-anchor=\"middle\" font-weight=\"bold\">Й</text><text class=\"s\" x=\"212\" y=\"213\" text-anchor=\"middle\">Russian</text><rect class=\"d-lup\" x=\"258\" y=\"160\" width=\"72\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"294\" y=\"188\" text-anchor=\"middle\" font-weight=\"bold\">F</text><text class=\"s\" x=\"294\" y=\"213\" text-anchor=\"middle\">Turkish F</text><text class=\"s\" x=\"170\" y=\"256\" text-anchor=\"middle\">The same finger, the same key,</text><text class=\"s\" x=\"170\" y=\"274\" text-anchor=\"middle\">four different letters</text></svg>",
       "alt": "You press the first key of the top letter row. The computer asks which layout is on. With US English the key gives Q, with French it gives A, with Russian it gives a Cyrillic letter, and with the Turkish F layout it gives F.",
       "cap": "The key stays the same. The layout decides."
      },
      "So the letters printed on the keys are only labels. You can change the layout in the settings, and the same hardware will write Greek or Arabic. The labels will be wrong, but the letters on the screen will be right.",
      {
       "key": "A key has a place. A layout gives that place a letter."
      }
     ]
    },
    {
     "h": "Where Q, W, E, R, T and Y came from",
     "body": [
      "Many people have heard this story: the order was designed to slow typists down, so that the metal arms of old typewriters wouldn’t hit each other.",
      "In 2011, Koichi and Motoko Yasuoka published *On the Prehistory of QWERTY*. They followed the first typewriters back to telegraph machines of the 19th century. An early one, they write, was developed for people who received Morse code messages. Its keys were moved again and again, as different wishes had to be met, and the order grew out of that. They call the story about slowing people down nonsense.",
      "Is everything settled? No. Others who have studied the order still think that jamming arms were a real problem for a while, and that the order helped with it. So a careful sentence sounds like this: *the origin is debated, and nobody has shown that the aim was to make people slow.*",
      "Once people had learned the order, and machines had been built with it, it stayed. Then it traveled to other languages, and it changed on the way."
     ]
    },
    {
     "h": "One layout, many cousins",
     "body": [
      {
       "table": [
        [
         "Layout",
         "Where you meet it",
         "What’s different"
        ],
        [
         "**QWERTY**",
         "Many countries, with small differences",
         "The US and UK versions put signs such as @ and # in different places"
        ],
        [
         "**AZERTY**",
         "France and Belgium",
         "A and Q change places, and so do Z and W. M moves up a row"
        ],
        [
         "**QWERTZ**",
         "Germany, Austria and neighbors",
         "Y and Z change places. Ä, Ö and Ü have their own keys"
        ],
        [
         "**ЙЦУКЕН**",
         "Russia, and Cyrillic layouts of other countries with changes",
         "The order was made for Cyrillic letters"
        ],
        [
         "**Turkish F**",
         "Türkiye, next to a Turkish QWERTY",
         "The order was made for Turkish words"
        ]
       ]
      },
      "The last row has a lesson of its own. The F layout was introduced in 1955 and became a national standard. In a small study with twelve computer students in 2019, people typed a text faster with it than with another layout made for Turkish. Yet the same authors had to ask why so few people use it. A layout can fit a language well and still lose against habit, laptops from abroad and what the shop has in stock."
     ]
    },
    {
     "h": "When your letter has no key",
     "body": [
      "Take four letters from four languages: ẹ (Yorùbá, Nigeria), ɗ (Hausa, West Africa), ṱ (Tshivenḓa, South Africa) and ł (Polish). None of them has a key of its own on a US keyboard. A mark on, under or through a letter is called a **[[lang-diacritic|diacritic]]**, and there are several ways to type one:",
      {
       "list": [
        "**A [[lang-dead-key|dead key]].** You press the mark first, and nothing happens. It’s waiting. Then you press the letter, and both appear as one.",
        "**A changing key.** On one free keyboard for the languages of Nigeria, you type *a* and then a semicolon, and the *a* becomes *ə*.",
        "**A long press.** On a phone, you hold the letter, and its relatives appear above your finger.",
        "**A layout of your own.** Somebody gives these letters real keys."
       ]
      },
      "The last way was chosen for South Africa. A case study in the journal *Lexikos* starts with Tshivenḓa, the language of the Vhavenḓa people. Without a special layout, the author says, it would be impossible to type it properly on a computer. The team then made *one* keyboard for all the country’s official written languages, because a school or an office can’t change keyboards for each colleague.",
      "And if there’s no way at all, or people don’t know it? Then they leave the marks out. For Yorùbá, that’s more than untidy. The writer and linguist Kólá Túbòsún explained in 2026 that the marks tell apart words that otherwise look the same. In the lesson on finding and sorting words, you’ll see what missing marks do to a search."
     ]
    },
    {
     "h": "Your turn: the switched keyboard",
     "body": [
      "A neighborhood library has one computer for visitors. The keys are printed for US English. Somebody has switched it to French, and the next visitor doesn’t know. Here are the letter rows of both layouts:",
      {
       "ex": "US English\nQ W E R T Y U I O P\nA S D F G H J K L\nZ X C V B N M\n\nFrench\nA Z E R T Y U I O P\nQ S D F G H J K L M\nW X C V B N",
       "label": "The letter rows",
       "mono": true
      },
      {
       "ol": [
        "The visitor looks at the printed keys and types *zebra*. What appears on the screen?",
        "Which common English word would come out right, although the layout is wrong? Find one with at least four letters.",
        "What small thing could the library do, so that this happens less often?"
       ]
      },
      "Would you like to try it on your phone? Add a second keyboard in the settings, and look at where the A is. You can remove it again in the same place."
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "ol": [
        "*webrq*. The key marked Z gives W, and the key marked A gives Q. E, B and R haven’t moved.",
        "Any word without A, Q, Z, W and M, such as *text*, *book* or *front*.",
        "For example, show the current language on the screen, and set it back after each visitor. A card next to the keyboard can explain how to switch. Visitors who write in other languages need that more than they need new keys."
       ]
      },
      "Did you notice something? The visitor did nothing wrong, and neither did the machine. The label and the layout just didn’t agree."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "Closer to the facts"
        ],
        [
         "“My keyboard can’t write that language.”",
         "The keys can. The layout may be missing, and you can usually add it"
        ],
        [
         "“QWERTY was made to slow people down.”",
         "The origin is debated, and the evidence for that aim is weak"
        ],
        [
         "“The best layout wins.”",
         "Habit, price and what’s in the shops count as well"
        ],
        [
         "“Good typists use all ten fingers in one way.”",
         "In a 2018 study with 168,000 online volunteers, people fell into eight groups with different habits"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**While traveling:** your password fails at a hotel computer, because its layout is different.",
        "**On your phone:** holding down a letter opens a small row of others.",
        "**In messages from friends:** a name without its marks, because the writer couldn’t find them."
       ]
      },
      "Before you go on, look at any keyboard near you. Which languages did its makers think of first? The printed keys will tell you.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-keyboard-layout",
        "lang-diacritic",
        "lang-dead-key"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u2-l1-x1",
     "after": 1,
     "type": "order",
     "q": "What happens between your finger and the screen? Put the steps in order.",
     "items": [
      {
       "t": "You press a key",
       "why": "It starts with a movement."
      },
      {
       "t": "The keyboard sends the position of the key",
       "why": "It doesn’t send a letter, only a place."
      },
      {
       "t": "The software looks up that position in the current layout",
       "why": "This is where the language comes in."
      },
      {
       "t": "It finds the character for that place",
       "why": "For example Q, A or Й."
      },
      {
       "t": "The character appears on the screen",
       "why": "A font draws its shape."
      }
     ]
    },
    {
     "id": "t8u2-l1-x2",
     "after": 1,
     "type": "mcq",
     "q": "You switch your laptop from English to Greek. What changes?",
     "options": [
      {
       "t": "The signals that the hardware sends to the computer for each key",
       "why": "The keyboard still sends positions. Only their meaning changes."
      },
      {
       "t": "The characters that the same keys give",
       "ok": true,
       "why": "The keys send the same positions as before. The layout gives them other characters."
      },
      {
       "t": "The letters printed on the keys",
       "why": "They’re paint or plastic, so they stay."
      },
      {
       "t": "The language of all the texts that you’ve saved",
       "why": "Saved text doesn’t change when you change the layout."
      }
     ]
    },
    {
     "id": "t8u2-l1-x3",
     "after": 2,
     "type": "mcq",
     "q": "Which sentence about QWERTY can you defend with this lesson?",
     "options": [
      {
       "t": "It was designed on purpose to make typists slow",
       "why": "This is the popular story, and the historians in the lesson reject it."
      },
      {
       "t": "It was chosen by scientific tests as the fastest order for English",
       "why": "Nothing in the lesson says so. The order grew out of many changes."
      },
      {
       "t": "It’s the same in each country that uses the Latin alphabet",
       "why": "France, Germany and Türkiye use other orders."
      },
      {
       "t": "Its origin is debated, and it kept changing in its first years",
       "ok": true,
       "why": "That’s what the 2011 paper describes, and others still discuss parts of the story."
      }
     ]
    },
    {
     "id": "t8u2-l1-x4",
     "after": 4,
     "type": "match",
     "q": "Match each way of typing with its description.",
     "pairs": [
      [
       "Dead key",
       "You press the mark first, and it waits for a letter",
       "Nothing appears after the first press. That’s why it’s called dead."
      ],
      [
       "Long press",
       "You hold a letter, and related letters appear",
       "It’s the usual way on phones."
      ],
      [
       "Changing key",
       "You type a letter, and the next key turns it into another",
       "On the Nigerian example, *a* and a semicolon give *ə*."
      ],
      [
       "A layout of its own",
       "The letter gets a real key",
       "It’s the most work to make and the quickest to use."
      ]
     ]
    },
    {
     "id": "t8u2-l1-x5",
     "after": 4,
     "type": "sort",
     "q": "A library wants its Polish, Hausa and French visitors to type easily. Which steps change the *layout*, and which change only the *hardware*?",
     "buckets": [
      "Changes the layout",
      "Changes only the hardware"
     ],
     "items": [
      {
       "t": "Add Polish in the settings of the computer",
       "b": 0,
       "why": "The same keys can now give ł and ż."
      },
      {
       "t": "Buy a keyboard with larger keys",
       "b": 1,
       "why": "It may be more comfortable, but it gives the same characters."
      },
      {
       "t": "Switch from US English to Hausa",
       "b": 0,
       "why": "The positions stay, and the characters change."
      },
      {
       "t": "Clean the keys and replace a broken one",
       "b": 1,
       "why": "Useful, but no new letters come from it."
      },
      {
       "t": "Install a free layout for several Nigerian languages",
       "b": 0,
       "why": "It adds new combinations for letters such as ɗ."
      }
     ]
    },
    {
     "id": "t8u2-l1-x6",
     "after": 5,
     "type": "mcq",
     "q": "The keys are printed for US English, but the French layout is on. A visitor types the word *quiz* by looking at the keys. What appears?",
     "options": [
      {
       "t": "auiw",
       "ok": true,
       "why": "Q gives A, and Z gives W. U and I are in the same place in both layouts."
      },
      {
       "t": "quiz",
       "why": "That would need the English layout, or a word without Q and Z."
      },
      {
       "t": "qui, and then nothing, because French has no letter for the last key",
       "why": "The last key does have a letter in French: W."
      },
      {
       "t": "zuiq",
       "why": "Q and Z don’t change places with each other. Q goes with A, and Z with W."
      }
     ]
    },
    {
     "id": "t8u2-l1-x7",
     "after": 4,
     "type": "explain",
     "q": "A colleague says, “I never put the marks on names in our visitor list. Our keyboard doesn’t have them.” Answer kindly in three or four sentences, with one practical idea.",
     "size": "3–4 sentences",
     "model": "I know, they’re hard to find! Most of them are there, though: on the phone you can hold the letter, and on the computer we can add another layout. For the person, the mark is part of the name, just as the letters are. Shall we make a small card with the ones that we need most?",
     "points": [
      "Stays friendly and doesn’t blame",
      "Says why the marks matter to the person",
      "Gives one way that works, such as a long press or an added layout"
     ]
    }
   ],
   "apply": {
    "intro": "Look at keyboards with new eyes.",
    "tasks": [
     {
      "t": "Three letters that I couldn’t type before",
      "how": [
       "Choose three letters with marks from names that you know, from a map, or from these: ẹ, ł, ñ, ş, ʻ.",
       "Find a way to type each one on your phone or computer. Try a long press first, and then another layout.",
       "Write the letter, the language, and the way that worked."
      ],
      "write": "Letter 1: … language: … how: … · Letter 2: … · Letter 3: …"
     },
     {
      "t": "Whose keyboard is it?",
      "how": [
       "Look at one shared keyboard: in a library, an office, a hotel, or at home.",
       "Which layout is it? Who uses it, and in which languages do they write?",
       "Suggest one small change. You don’t have to change anything yourself."
      ],
      "write": "The keyboard: … Its layout: … The people and their languages: … One change: …"
     }
    ],
    "proof": "Three letters typed, and one idea for a shared keyboard."
   },
   "sources": [
    {
     "t": "Yasuoka and Yasuoka (2011), On the prehistory of QWERTY",
     "url": "https://doi.org/10.14989/139379"
    },
    {
     "t": "AFNOR (2019, updated 2026), French keyboard: a voluntary standard to make it easier to type all characters",
     "url": "https://www.afnor.org/en/decryptions/electrical-technologies/french-keyboard-voluntary-standard/"
    },
    {
     "t": "Bailey, Creating a single South African keyboard layout to promote language, Lexikos 17",
     "url": "https://doi.org/10.5788/17-0-587"
    },
    {
     "t": "Tok, Tekin and Bicakci (2019), Analyzing Turkish F and Turkish E keyboard layouts using learning curves",
     "url": "https://arxiv.org/abs/1905.11791"
    },
    {
     "t": "Dhakal and others (2018), Observations on typing from 136 million keystrokes, CHI",
     "url": "https://doi.org/10.1145/3173574.3174220"
    },
    {
     "t": "Túbòsún (2026, preprint), Yorùbá in Unicode: an overview of a problem",
     "url": "https://arxiv.org/abs/2609.33734"
    },
    {
     "t": "SIL Global, Naija Type keyboard help",
     "url": "https://help.keyman.com/keyboard/naijatype"
    }
   ]
  },
  {
   "id": "t8u2-l2",
   "title": "Thousands of characters, one small keyboard: how Japanese and Chinese typing works",
   "minutes": 55,
   "goals": [
    "Explain the three steps of an input method: type, choose, confirm",
    "Compare typing by sound with typing by shape",
    "Choose the right word from a list by its meaning in a sentence",
    "Judge claims about typing and forgetting how to write by hand"
   ],
   "hook": {
    "q": "The first Japanese word processor was announced in 1978 and was as big as an office desk. What did its makers call the biggest problem in turning typed sounds into kanji (Chinese characters)?",
    "options": [
     "Drawing thousands of small shapes",
     "Choosing between words that sound the same",
     "Finding room for thousands of keys"
    ],
    "answer": 1,
    "reveal": "**Choosing between words that sound the same.** The machine had an ordinary number of keys, because people typed the *sounds* of the words. But one sound can be five different words in writing. So the machine had to guess which one you meant. Your phone still does that today, and in many more languages than Japanese."
   },
   "learn": [
    {
     "h": "A word processor the size of a desk",
     "body": [
      {
       "lead": "In 1978, a Japanese word processor was a piece of furniture. It was as big as an office desk, with a keyboard, a screen, a disk and a printer."
      },
      "Toshiba announced the JW-10 in September 1978, and the first ones were delivered in February 1979. The price started at 6.3 million yen. Before that, most computers in Japan could show only katakana, one of the two sets of Japanese sound signs. Kanji were out of reach, except on special machines.",
      "The JW-10 let you type words by their sound, phrase by phrase. It looked them up in a dictionary of about 62,000 words and put kanji on the screen. When several words had the same sound, it used the sentence around them and counted how often you had chosen each one.",
      "Nobody needed a keyboard with thousands of keys. The clever part was a dictionary, a guess, and a person who says yes or no."
     ]
    },
    {
     "h": "Type, choose, confirm",
     "body": [
      "Software that turns simple key presses into the characters of a writing system is called an **[[lang-input-method|input method]]**. Most input methods for Japanese and Chinese work in three steps.",
      {
       "fig": "<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t8u2-l2-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-lup\" x=\"40\" y=\"10\" width=\"260\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"33\" text-anchor=\"middle\" font-weight=\"bold\">1. Type the sound</text><text x=\"170\" y=\"57\" text-anchor=\"middle\">k o u e n → こうえん</text><path class=\"d-ink\" fill=\"none\" d=\"M170 72 V92\" stroke-width=\"2\" marker-end=\"url(#t8u2-l2-a)\"/><rect class=\"d-gold\" x=\"40\" y=\"96\" width=\"260\" height=\"132\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"119\" text-anchor=\"middle\" font-weight=\"bold\">2. Choose from the list</text><rect class=\"d-sage\" x=\"60\" y=\"130\" width=\"220\" height=\"26\" rx=\"5\" stroke-width=\"2\"/><text x=\"72\" y=\"148\">公園</text><text x=\"268\" y=\"148\" text-anchor=\"end\">a park</text><text x=\"72\" y=\"177\">講演</text><text x=\"268\" y=\"177\" text-anchor=\"end\">a lecture</text><text x=\"72\" y=\"206\">公演</text><text x=\"268\" y=\"206\" text-anchor=\"end\">a performance</text><path class=\"d-ink\" fill=\"none\" d=\"M170 228 V248\" stroke-width=\"2\" marker-end=\"url(#t8u2-l2-a)\"/><rect class=\"d-lup\" x=\"40\" y=\"252\" width=\"260\" height=\"62\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"275\" text-anchor=\"middle\" font-weight=\"bold\">3. Confirm</text><text x=\"170\" y=\"299\" text-anchor=\"middle\">公園 goes into your text</text></svg>",
       "alt": "Three steps from top to bottom. One, type the sound: the letters k, o, u, e, n become four Japanese sound signs. Two, choose from the list: a park, a lecture, or a performance, written with three different pairs of characters. The first is marked. Three, confirm: the chosen word goes into the text.",
       "cap": "All three words are pronounced kōen. Only the writing tells them apart."
      },
      "Words with the same sound are called **[[lang-homophone|homophones]]**. English has them too, such as *write* and *right*. The list of choices is the **[[lang-candidate-list|candidate list]]**. The keyboard side of this, from *ka* to か, is in the lesson *How Japanese writing works*. Here we look at what the machine does next."
     ]
    },
    {
     "h": "Chinese: by sound or by shape",
     "body": [
      "**By sound.** *Pinyin* is a system that writes the sounds of Mandarin Chinese with Latin letters. Type *shi*, and your phone offers a long row of characters, because many have that sound. Here are five:",
      {
       "table": [
        [
         "Character",
         "Mandarin sound",
         "One meaning"
        ],
        [
         "是",
         "shì",
         "to be"
        ],
        [
         "十",
         "shí",
         "ten"
        ],
        [
         "事",
         "shì",
         "a matter, a thing"
        ],
        [
         "市",
         "shì",
         "a city, a market"
        ],
        [
         "时",
         "shí",
         "time"
        ]
       ]
      },
      "The small marks show the tone, the rise or fall of the voice. People usually type without them. That saves time and makes the list longer. So most people type whole words or sentences, because *shi* alone says little, and more sound gives the machine more help.",
      "**By shape.** Other methods don’t ask how a character sounds. They ask what it’s made of. In a method called Cangjie, parts of characters are placed on the letter keys. For 是, you press the four keys A, M, Y and O. It takes longer to learn. In return, the list is very short, and you can type a character even if you don’t know its sound in Mandarin.",
      "The historian Thomas Mullaney tells this story in *The Chinese Computer* (2024). It begins with a prototype from 1959 in the United States. Its inventor noticed something useful: a few key presses don’t have to *draw* a character. They can work like an address, and tell the machine where to find it. Today, Mullaney writes, most people who type Chinese use some form of pinyin. In Taiwan, many use *zhuyin*, a set of sound signs that aren’t Latin letters."
     ]
    },
    {
     "h": "Other scripts do this too",
     "body": [
      "An input method helps whenever a script has more signs than the keyboard has keys, or when signs are built from parts.",
      {
       "list": [
        "**Korean** is written in blocks. You type the letters one after another: ㅎ, ㅏ, ㄴ. The software puts them together into one block: 한. There’s usually nothing to choose.",
        "**Amharic,** a language of Ethiopia, uses signs that hold a consonant and a vowel together. A common keyboard follows that pattern. You type a consonant and then a vowel, and you get one sign: *l* and *u* give ሉ.",
        "**Japanese** needs one more step, the list, because of its homophones."
       ]
      },
      "All three run on the same QWERTY hardware. People in these places haven’t been waiting for a bigger keyboard. They’ve built software that makes a small one enough."
     ]
    },
    {
     "h": "The list gets to know you",
     "body": [
      "Which word stands at the top of the list? Input methods look at the words around it, at how common each word is, and at what you chose before. That’s old: the JW-10 already counted the choices of each user in 1979.",
      "This has two consequences. First, wrong choices happen, and they can be funny or embarrassing. Your friend writes that they enjoyed the *lecture*, and they meant the *park*. A spell-checker often misses it, because each word is spelled correctly.",
      "Second, an input method sees everything that you type, names and private messages included. So treat it like any other app that handles private text. Install it from a source that you trust, and look in its settings for what it sends away and how to clear what it has learned."
     ]
    },
    {
     "h": "Do people forget how to write by hand?",
     "body": [
      "Many people who type Chinese or Japanese know the feeling. You can read a character, you can type it, and then your pen stops. The media call it *character amnesia*.",
      "In a study from 2021, 64 people wrote down 200 Chinese characters that they heard. Characters that are rare, or that people learn late, caused the most trouble. People who spent more time on screens, and less with a pen, had more trouble too.",
      "That sounds simple, but be careful. In 2018, an article in *The China Quarterly* looked at the proof that people usually give for character amnesia, and found much of it unreliable. A study with more than 5,800 pupils in three Chinese cities found that those who typed more with pinyin were weaker readers on average. It can’t show that typing was the *cause*. Children who struggle with reading may also write less by hand.",
      {
       "key": "Typing by sound practices the sound. If you want to keep the shape in your hand, write by hand sometimes."
      }
     ]
    },
    {
     "h": "Your turn: you are the input method",
     "body": [
      "You don’t need any Japanese for this. Somebody has typed *kōen* three times, and there are four candidates. Look at the shapes and the meanings:",
      {
       "table": [
        [
         "Candidate",
         "Meaning"
        ],
        [
         "公園",
         "park"
        ],
        [
         "講演",
         "lecture"
        ],
        [
         "公演",
         "performance on a stage"
        ],
        [
         "後援",
         "support, sponsorship"
        ]
       ]
      },
      {
       "ol": [
        "“We ate our lunch in the [kōen], under the trees.”",
        "“The dance group’s last [kōen] is on Sunday evening.”",
        "“After the [kōen], the professor answered questions.”",
        "Which characters do two of the candidates share? What does that tell you about a tired reader?"
       ]
      },
      "If you have a phone, add a Japanese or Chinese keyboard afterward. Type *kouen* or *shi*, and count the candidates that you can see. Then remove the keyboard again if you like."
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "ol": [
        "**公園,** park. *Lunch* and *trees* decide it.",
        "**公演,** performance. *Dance group* and *evening* help.",
        "**講演,** lecture. A professor who answers questions gives lectures.",
        "公 appears in 公園 and 公演, and 演 appears in 講演 and 公演. They look alike, so a tired reader can easily miss a wrong choice."
       ]
      },
      "You used the words around the gap, and so does the software. The difference is that you understood the sentence. The software has only seen which words often stand together. The next lesson shows how that works."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "Closer to the facts"
        ],
        [
         "“A Chinese keyboard has thousands of keys.”",
         "It’s usually the same hardware as elsewhere. The characters are in the software"
        ],
        [
         "“Typing Chinese must be slow.”",
         "A word often needs only a few presses, and the list offers whole phrases"
        ],
        [
         "“People type the strokes.”",
         "Some methods use shapes, but most people type sounds"
        ],
        [
         "“The computer knows which word I mean.”",
         "It ranks the choices by context and habit. You decide"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a colleague’s phone:** a row of characters that changes with each tap.",
        "**At a library desk:** a visitor types two Latin letters, and a Japanese title appears.",
        "**In your own language:** emoji. Many phones offer 🎂 when you type *cake*. That’s a small input method too."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-input-method",
        "lang-homophone",
        "lang-candidate-list"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u2-l2-x1",
     "after": 1,
     "type": "order",
     "q": "Somebody writes the Japanese word for “park” on a phone. Put the steps in order.",
     "items": [
      {
       "t": "They think of the sound of the word",
       "why": "The sound comes first, not the shape."
      },
      {
       "t": "They type the letters *kouen*",
       "why": "Ordinary keys are enough."
      },
      {
       "t": "The software shows the sound signs こうえん",
       "why": "Letters become Japanese sound signs."
      },
      {
       "t": "The software offers several words with this sound",
       "why": "The candidate list opens."
      },
      {
       "t": "They tap 公園, and it goes into the message",
       "why": "A person confirms the choice."
      }
     ]
    },
    {
     "id": "t8u2-l2-x2",
     "after": 1,
     "type": "mcq",
     "q": "Why does the candidate list exist?",
     "options": [
      {
       "t": "The software is too old to hold all the characters",
       "why": "Even modern software needs the list."
      },
      {
       "t": "People like to see many characters while they type a message",
       "why": "It isn’t there for fun. It solves a problem."
      },
      {
       "t": "Each character has several shapes that mean the same",
       "why": "The candidates are different words, not different shapes of one."
      },
      {
       "t": "One sound can be written as several words",
       "ok": true,
       "why": "The software can’t know for sure which one you mean, so it asks."
      }
     ]
    },
    {
     "id": "t8u2-l2-x3",
     "after": 2,
     "type": "match",
     "q": "Match each action with the kind of input.",
     "pairs": [
      [
       "Type *shi*, and pick 十 from a row",
       "By sound",
       "Pinyin gives you all the characters with that sound."
      ],
      [
       "Press the keys for the parts of 是",
       "By shape",
       "The method asks what the character is made of."
      ],
      [
       "Type ㅎ, ㅏ, ㄴ and get 한",
       "Building one block from letters",
       "Korean letters are put together, and there’s nothing to choose."
      ],
      [
       "Type a consonant and a vowel and get ሉ",
       "One sign for a consonant with its vowel",
       "That’s how the Amharic keyboard in this lesson works."
      ]
     ]
    },
    {
     "id": "t8u2-l2-x4",
     "after": 2,
     "type": "sort",
     "q": "Which of these help more with typing by *sound*, and which with typing by *shape*?",
     "buckets": [
      "By sound",
      "By shape"
     ],
     "items": [
      {
       "t": "You know how the word is spoken",
       "b": 0,
       "why": "Then you can type its sound."
      },
      {
       "t": "You see an unknown character on a sign and don’t know how to say it",
       "b": 1,
       "why": "You can describe its parts."
      },
      {
       "t": "You speak Mandarin at home",
       "b": 0,
       "why": "Pinyin follows Mandarin sounds."
      },
      {
       "t": "You know the character well, but not its Mandarin sound",
       "b": 1,
       "why": "The shape is enough."
      },
      {
       "t": "You’re dictating a long message to yourself in your head",
       "b": 0,
       "why": "The words come to you as sounds."
      }
     ]
    },
    {
     "id": "t8u2-l2-x5",
     "after": 3,
     "type": "number",
     "q": "A pinyin user types *shi* and sees 8 characters on each page of the list. The right one is number 21. On which page is it?",
     "answer": 3,
     "tol": 0,
     "unit": "page",
     "why": "21 divided by 8 is 2 and a bit. Pages 1 and 2 hold the first 16, so number 21 is on page 3. No wonder people type whole words instead.",
     "wrongs": [
      {
       "v": 2,
       "tol": 0,
       "why": "Two pages hold only 16 characters. You need one more page."
      },
      {
       "v": 21,
       "tol": 0,
       "why": "That’s the place in the list, not the page."
      },
      {
       "v": 2.625,
       "tol": 0.01,
       "why": "Good division, but a page is a whole number. Round up."
      }
     ]
    },
    {
     "id": "t8u2-l2-x6",
     "after": 5,
     "type": "mcq",
     "q": "A headline says, “Typing destroys children’s reading, study of thousands proves.” The study found that children who typed more with pinyin read less well on average. What’s the best reply?",
     "options": [
      {
       "t": "The two go together, but the study can’t say which causes which",
       "ok": true,
       "why": "Weaker readers may choose to type more, or a third thing may explain both."
      },
      {
       "t": "The study is useless, because it was done in only three cities",
       "why": "Three cities and thousands of children tell us something. It just isn’t proof of a cause."
      },
      {
       "t": "So children should stop using phones and computers completely",
       "why": "That goes far beyond the result."
      },
      {
       "t": "It’s true, since thousands of children took part in it",
       "why": "A large number doesn’t turn a link into a cause."
      }
     ]
    },
    {
     "id": "t8u2-l2-x7",
     "after": 4,
     "type": "explain",
     "q": "Your friend asks, “Is it safe to install this free keyboard for Chinese that I found on a website?” Answer in three or four sentences, without frightening your friend.",
     "size": "3–4 sentences",
     "model": "Good question, because a keyboard sees everything that you type, even private messages. Your phone probably has a Chinese keyboard already, so look in the settings first. If you want another one, take it from the official store, and read what it sends to the company. And don’t use a new one for passwords until you trust it.",
     "points": [
      "Explains that a keyboard can see all typed text",
      "Offers a safer way, such as the built-in keyboard or the official store",
      "Stays calm"
     ]
    }
   ],
   "apply": {
    "intro": "Watch an input method at work.",
    "tasks": [
     {
      "t": "Ask somebody who types it",
      "how": [
       "Do you know somebody who writes Japanese, Chinese, Korean, Amharic or another language with an input method? Ask whether they’d show you.",
       "Watch one sentence. How many taps, and how many choices?",
       "Ask what goes wrong most often. Don’t photograph their messages."
      ],
      "write": "The language: … What they type: … What they choose: … What goes wrong: …"
     },
     {
      "t": "Nobody to ask?",
      "how": [
       "Add a keyboard for one of these languages to your phone.",
       "Type *kouen*, *shi* or a sound of your choice. Write down how many candidates you see at first.",
       "Remove the keyboard again if you don’t need it."
      ],
      "write": "The language: … I typed: … Candidates that I saw: … One thing that surprised me: …"
     }
    ],
    "proof": "One sentence that you watched, or one candidate list that you counted."
   },
   "sources": [
    {
     "t": "Information Processing Society of Japan, Computer Museum: Toshiba JW-10",
     "url": "https://museum.ipsj.or.jp/en/computer/word/0049.html"
    },
    {
     "t": "Stanford Report (2024), 80,000-plus characters, one keyboard (on Thomas Mullaney, The Chinese Computer, MIT Press)",
     "url": "https://news.stanford.edu/stories/2024/06/china-s-fight-to-join-digital-age"
    },
    {
     "t": "Unicode, Unihan database: U+662F",
     "url": "https://www.unicode.org/cgi-bin/GetUnihanData.pl?codepoint=662F"
    },
    {
     "t": "Huang and others (2021), On the tip of the pen, Quarterly Journal of Experimental Psychology",
     "url": "https://doi.org/10.1177/17470218211004385"
    },
    {
     "t": "Reassessing the evidence of Chinese “character amnesia” (2018), The China Quarterly",
     "url": "https://doi.org/10.1017/S0305741018001418"
    },
    {
     "t": "Tan and others (2013), China’s language input system in the digital age affects children’s reading development, PNAS",
     "url": "https://doi.org/10.1073/pnas.1213586110"
    },
    {
     "t": "SIL Global and Geʾez Frontier Foundation, Amharic keyboard help",
     "url": "https://help.keyman.com/keyboard/gff_amharic"
    }
   ]
  },
  {
   "id": "t8u2-l3",
   "read": [{"book":"eling", "where":"Chapter 1, section 1.8 “How do ChatBots Synthesize Sentences?”", "note":"From Markov’s counting of letters to today’s chatbots, step by step. The last part describes hard working conditions, with disturbing content."}],
   "title": "The phone that finishes your sentence: prediction and autocorrect",
   "minutes": 50,
   "goals": [
    "Work out which word autocorrect will choose, and why",
    "Tell word prediction and autocorrect apart",
    "Explain why names, and languages with rich word endings, get worse suggestions",
    "Decide which of these helpers you want on your own phone"
   ],
   "hook": {
    "q": "In a study from 2020, people wrote short captions for pictures. Some of them saw word suggestions while they typed. How were their captions different?",
    "options": [
     "They were longer and more colorful",
     "They were shorter, with fewer unexpected words",
     "There was no difference"
    ],
    "answer": 1,
    "reveal": "**They were shorter, and they had fewer words that the system hadn’t predicted.** The researchers called their paper *Predictive text encourages predictable writing*. The suggestions also made people a little faster. So a helper that only offers words can change what gets written. How does it know what to offer? It has counted what usually comes next."
   },
   "learn": [
    {
     "h": "A machine that counts what comes next",
     "body": [
      {
       "lead": "Say this sentence, and stop: “Thank you very …” You’ve already heard the next word."
      },
      "In 1913, the Russian mathematician Andrei Markov took 20,000 letters from Pushkin’s verse novel *Eugene Onegin* and studied them by hand. He wanted to see how the kind of letter that comes next depends on the letters before it. It was the first time that he had tried his theory on a text. In 1951, Claude Shannon, an engineer in the United States, asked people to guess the next letter of an English text, again and again. They were often right. Language is full of patterns, and patterns can be counted.",
      "**[[lang-word-prediction|Word prediction]]** uses this. It looks at what you’ve written and offers likely next words. The simplest kind only counts pairs. A run of two, three or more words that is counted in this way is called an **[[lang-ngram|n-gram]]**. The *n* stands for the number of words. If you’d like to build such a counter with a pencil, *How a language model writes, and why it makes things up* does it with eight short notices.",
      "Counting has a weak side. What’s common gets suggested, what’s suggested gets chosen, and so it becomes even more common. A word that the phone has never seen isn’t offered at all. Phones today use neural networks that look at more words, and at groups of similar words. The basic question is still the same: what usually comes next?",
      {
       "key": "Prediction doesn’t begin with meaning. It begins with counting what usually follows."
      }
     ]
    },
    {
     "h": "Autocorrect asks another question",
     "body": [
      "[[autocorrect|Autocorrect]] doesn’t ask what comes next. It asks: **which word did you mean?** In 1964, Fred Damerau described four slips that a computer could test for. Here they are, with the word *library*:",
      {
       "table": [
        [
         "Slip",
         "What you typed"
        ],
        [
         "One letter is wrong",
         "li**v**rary"
        ],
        [
         "One letter is missing",
         "libary"
        ],
        [
         "There’s one letter too many",
         "libr**r**ary"
        ],
        [
         "Two neighbors have changed places",
         "li**rb**ary"
        ]
       ]
      },
      "The program looks for words in its dictionary that are one slip away. In Damerau’s test, it found the right word for over 95% of such errors. When there are several possible words, a phone also asks which one is more common, and which keys are close to each other.",
      "This leads to the best-known problem. If a word isn’t in the dictionary, autocorrect thinks that it must be a mistake. It “corrects” something that was right."
     ]
    },
    {
     "h": "Your turn: be the autocorrect",
     "body": [
      "The staff phone at a neighborhood library knows only six words. The number shows how often each one has been typed:",
      {
       "table": [
        [
         "Word",
         "Typed so far"
        ],
        [
         "book",
         "90 times"
        ],
        [
         "room",
         "40 times"
        ],
        [
         "look",
         "30 times"
        ],
        [
         "cook",
         "8 times"
        ],
        [
         "boot",
         "5 times"
        ],
        [
         "bloom",
         "3 times"
        ]
       ]
      },
      "Here’s your rule. Find the words that are one slip away. If there’s more than one, think of the keys: on a US keyboard, V has C on its left and B on its right, and L is far away. Then take the word that’s more common.",
      {
       "ol": [
        "Somebody types *vook*. Which three words are one slip away, and which one do you choose?",
        "*romo*",
        "*lok*",
        "“Dear Ms. Bok.” What will you do to her name?"
       ]
      }
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "ol": [
        "*Book*, *cook* and *look* all have one different letter. L is far from V, so *look* is unlikely. *Book* wins against *cook*, because it’s more common.",
        "*Room.* Two neighbors have changed places.",
        "*Look.* One O is missing.",
        "You’ll write “Dear Ms. Book.” The name is one slip away from your most common word, and it isn’t on your list."
       ]
      },
      "You followed the rule each time, and the fourth result is still wrong. Bok is a real family name. The rule has no way to say, “I don’t know this word, and that’s fine.”"
     ]
    },
    {
     "h": "Whose words are in the dictionary?",
     "body": [
      "**Names.** Many names are missing from the dictionaries of phones and word processors, and which ones are missing isn’t chance. In 2024, a campaign called *I am not a typo* started in the United Kingdom. It had tested names given to children in England and Wales in Microsoft Word. On some devices, 41% were marked as possible errors. In December 2025, a Welsh newspaper reported that Microsoft had added hundreds of names, among them Welsh, Irish, African and Asian ones. A list can be changed, when somebody asks.",
      "**Languages with rich endings.** In Finnish, *talo* is a house, and *talostani* means *from my house*. One word can have a very large number of such forms. Changing a word’s ending for grammar is called **[[lang-inflection|inflection]]**. A dictionary of whole words can’t hold them all, and a counter meets each form only rarely. In 2018, Ryan Cotterell and colleagues compared texts with the same content in 21 languages. In some languages, the next piece of text was harder to predict, and rich inflection was one cause.",
      "**Languages with little text.** Here, people find other ways. In 2022, William Lane, Atticus Harrigan and Antti Arppe described word completion for Plains Cree, whose speakers call it nêhiyawêwin. Its words can hold as much as an English sentence, so the program suggests the next *part* of a word. The part that the writer wanted was among the first ten suggestions in about 65 of 100 cases. In November 2026, another team published phone keyboards with suggestions for five endangered languages related to Finnish, among them Livonian and Skolt Sámi."
     ]
    },
    {
     "h": "Does it make you faster?",
     "body": [
      "In 2019, researchers looked at how more than 37,000 volunteers typed on their phones. The average was about 36 words a minute. People who used autocorrect typed faster than others. People who tapped on suggested words typed *slower*.",
      "Why could that be? Reading three suggestions takes time, and for a fast writer it may take longer than typing. It’s also possible that slower writers use suggestions more. The study shows a link, and not a cause.",
      "Speed isn’t the only reason to use them. If each tap is tiring or painful, or if spelling is hard work for you, a good suggestion can save a lot of effort."
     ]
    },
    {
     "h": "What it learns from you, and what you learn from it",
     "body": [
      "Your phone learns from your messages: names, places, the way you greet your sister. Where does this learning happen? A Google team described one way in 2018. The phone does the training itself, and sends back only what changed in the model, and not the messages. Other keyboards work in other ways. You can look in the settings, turn the learning off, and delete what has been learned.",
      "The influence also runs in the other direction. In a study from 2023, 1,506 people wrote about whether social media is good for society. Some had a writing helper that had been set up to argue for one side. It showed in their texts. It also showed later, when they were asked for their own opinion.",
      "So let the phone offer words, and ask one small question before you tap: *is this what I wanted to say?*"
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "Closer to the facts"
        ],
        [
         "“The phone understands me.”",
         "It knows what often follows, in general and in your own messages"
        ],
        [
         "“A red line means that the word is wrong.”",
         "It means that the word isn’t on the list"
        ],
        [
         "“Prediction and autocorrect are the same.”",
         "One looks forward, and the other looks back at what you typed"
        ],
        [
         "“It works equally well in all languages.”",
         "It depends on how much text there was, and on how words are built"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In a chat:** three words above the keyboard, and often one of them fits.",
        "**In a search box:** the question is finished before you’ve finished thinking.",
        "**In a school or an office:** a colleague’s name with a red line under it, every single day."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-word-prediction",
        "lang-ngram",
        "autocorrect",
        "lang-inflection"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u2-l3-x2",
     "after": 1,
     "type": "sort",
     "q": "Is it *prediction* or *autocorrect*?",
     "buckets": [
      "Prediction",
      "Autocorrect"
     ],
     "items": [
      {
       "t": "You type *Good*, and the phone offers *morning*",
       "b": 0,
       "why": "It looks forward to the next word."
      },
      {
       "t": "You type *teh*, and it becomes *the*",
       "b": 1,
       "why": "Two letters had changed places."
      },
      {
       "t": "A search box adds *near me* to your question",
       "b": 0,
       "why": "Many people have typed it before you."
      },
      {
       "t": "Your friend Aoife’s name turns into *Alfie*",
       "b": 1,
       "why": "The name wasn’t on the list, so it was treated as a slip."
      },
      {
       "t": "After *See you*, the phone shows *tomorrow, soon, later*",
       "b": 0,
       "why": "These are three likely next words."
      }
     ]
    },
    {
     "id": "t8u2-l3-x3",
     "after": 1,
     "type": "match",
     "q": "Match each slip with its kind. The word should be *garden*.",
     "pairs": [
      [
       "garfen",
       "One wrong letter",
       "F is next to D on many keyboards."
      ],
      [
       "gaden",
       "One letter missing",
       "The R is gone."
      ],
      [
       "gardeen",
       "One letter too many",
       "There’s an extra E."
      ],
      [
       "gadren",
       "Two neighbors have changed places",
       "D and R were typed in the wrong order."
      ]
     ]
    },
    {
     "id": "t8u2-l3-x1",
     "after": 3,
     "type": "number",
     "q": "Go back to the library phone and its six words. Somebody types *boom*. How many of the six are one slip away?",
     "answer": 4,
     "tol": 0,
     "unit": "words",
     "why": "*Room*, *book* and *boot* each have one different letter, and *bloom* has one letter more. *Look* and *cook* differ in two letters. And perhaps the person really meant *boom*.",
     "wrongs": [
      {
       "v": 3,
       "tol": 0,
       "why": "Did you find *bloom*? A missing letter is a slip, too."
      },
      {
       "v": 6,
       "tol": 0,
       "why": "Compare letter by letter: *look* and *cook* differ from *boom* in two places."
      }
     ]
    },
    {
     "id": "t8u2-l3-x4",
     "after": 4,
     "type": "mcq",
     "q": "A program marks *talostani* as a mistake in a Finnish text, although it’s correct Finnish. What’s the most likely reason?",
     "options": [
      {
       "t": "Finnish has no fixed spelling, so any program must fail",
       "why": "Finnish spelling is very regular. The list is the problem."
      },
      {
       "t": "The word is too long for a computer to store",
       "why": "Computers store much longer words without trouble."
      },
      {
       "t": "The writer should have used an English word instead",
       "why": "The word is correct where it stands."
      },
      {
       "t": "This form of the word isn’t in its list",
       "ok": true,
       "why": "A list of whole words can’t hold all the forms of a language with rich endings."
      }
     ]
    },
    {
     "id": "t8u2-l3-x5",
     "after": 5,
     "type": "mcq",
     "q": "In the 2019 study, people who tapped on suggested words typed more slowly than others. Your aunt has pain in her hands and likes the suggestions. What fits the evidence?",
     "options": [
      {
       "t": "She should keep them, since fewer taps may matter more to her than speed",
       "ok": true,
       "why": "The study measured speed in a large group. It says nothing against her reason."
      },
      {
       "t": "She should turn them off, because the study shows that they make people slow",
       "why": "It showed a link in a large group, and speed isn’t her problem."
      },
      {
       "t": "She should type faster, so that the suggestions work better",
       "why": "That would hurt, and it isn’t how they work."
      },
      {
       "t": "The study must be wrong, because she likes them",
       "why": "Both can be true: slower on average, and useful for her."
      }
     ]
    },
    {
     "id": "t8u2-l3-x6",
     "after": 6,
     "type": "spot",
     "q": "A school writes a notice about keyboard apps. Tap the sentences that claim **more than this lesson can support**.",
     "ask": "claims too much",
     "parts": [
      {
       "t": "“Many keyboards learn from what you type.”",
       "flag": false,
       "why": "That’s right, and it’s easy to check in the settings."
      },
      " ",
      {
       "t": "“They always send all your messages to the company.”",
       "flag": true,
       "why": "Some do the learning on the phone. *Always* and *all* go too far."
      },
      " ",
      {
       "t": "“You can usually turn the learning off.”",
       "flag": false,
       "why": "Many keyboards have such a setting."
      },
      " ",
      {
       "t": "“Suggestions make all people write badly.”",
       "flag": true,
       "why": "One study found shorter and more predictable captions. That isn’t *badly*, and not *all people*."
      },
      " ",
      {
       "t": "“Names that aren’t in the dictionary may be marked as mistakes.”",
       "flag": false,
       "why": "That’s how a word list works."
      }
     ]
    },
    {
     "id": "t8u2-l3-x7",
     "after": 4,
     "type": "explain",
     "q": "A new colleague has a name that the office software marks in red in each document. Somebody jokes about it. Write three or four sentences: what’s going on, and what can the office do?",
     "size": "3–4 sentences",
     "model": "The red line only means that the name isn’t in the software’s list yet. It says something about the list, and nothing about the name. We can add it to the dictionary on our computers in a few seconds. Let’s do that today, and check that we all spell it the way our colleague does.",
     "points": [
      "Explains that the word list is incomplete",
      "Doesn’t treat the name as the problem",
      "Suggests adding it to the dictionary"
     ]
    }
   ],
   "apply": {
    "intro": "Find out what your own phone has learned.",
    "tasks": [
     {
      "t": "One beginning, two keyboards",
      "how": [
       "Open an empty note, so that nothing is sent to anybody. Type *I am*, and write down the three suggestions.",
       "Do the same in a second language on your phone. Or ask a friend to type *I am* on theirs.",
       "Compare. Which suggestions come from you, and which from everybody? Share only what isn’t private."
      ],
      "write": "My three suggestions: … The other three: … I think they differ because: …"
     },
     {
      "t": "My settings, my choice",
      "how": [
       "Find the keyboard settings on your phone. Look for prediction, autocorrect, and learned words.",
       "Add one name that it always gets wrong to the dictionary.",
       "Decide for each helper: on, or off? There’s no right answer."
      ],
      "write": "Prediction: on / off, because … · Autocorrect: on / off, because … · Name that I added: …"
     }
    ],
    "proof": "Six suggestions side by side, and two decisions."
   },
   "sources": [
    {
     "t": "Arnold, Chauncey and Gajos (2020), Predictive text encourages predictable writing",
     "url": "https://doi.org/10.1145/3377325.3377523"
    },
    {
     "t": "Markov (1913, English 2006), An example of statistical investigation of the text Eugene Onegin, Science in Context",
     "url": "https://doi.org/10.1017/S0269889706001074"
    },
    {
     "t": "Damerau (1964), A technique for computer detection and correction of spelling errors",
     "url": "https://doi.org/10.1145/363958.363994"
    },
    {
     "t": "Cotterell and others (2018), Are all languages equally hard to language-model?",
     "url": "https://aclanthology.org/N18-2085/"
    },
    {
     "t": "Lane, Harrigan and Arppe (2022), Interactive word completion for Plains Cree",
     "url": "https://aclanthology.org/2022.acl-long.232/"
    },
    {
     "t": "Jakesch and others (2023), Co-writing with opinionated language models affects users’ views",
     "url": "https://doi.org/10.1145/3544548.3581196"
    },
    {
     "t": "Cambrian News (December 28, 2025), Microsoft adds Welsh names to dictionaries thanks to campaign",
     "url": "https://www.cambrian-news.co.uk/news/correct-autocorrect-microsoft-adds-welsh-names-to-dictionaries-thanks-to-campaign-860755"
    }
   ]
  },
  {
   "id": "t8u2-l4",
   "title": "From a photo to text: how machines read print and handwriting",
   "minutes": 55,
   "goals": [
    "Describe the steps from a photo of a page to text that you can search",
    "Measure errors by counting characters and words",
    "Say why some scripts and some kinds of handwriting are read less well",
    "Check a text made by a machine before you rely on it"
   ],
   "hook": {
    "q": "Around 2008, websites asked visitors to type two wavy words, to prove that they weren’t programs. What was one of the two words often good for?",
    "options": [
     "It was a secret advertisement",
     "It helped to read old books and newspapers",
     "It tested the visitor’s spelling"
    ],
    "answer": 1,
    "reveal": "**It helped to read old books and newspapers.** One word came from a scan that a computer couldn’t read. When several people typed the same answer, the word was solved. In 2008, the inventors reported 440 million words read in this way, on more than 40,000 websites. What was so hard for a machine, and so easy for a person on a bus? And is it still hard?"
   },
   "learn": [
    {
     "h": "A picture of words isn’t text",
     "body": [
      {
       "lead": "Take a photo of a poster, and try to search it for a word. Without help, you can’t. To the computer, it’s light and dark dots."
      },
      "**Text recognition** turns those dots into characters. The usual short name is **[[lang-ocr|OCR]]**, for *optical character recognition*. For handwriting, people often say HTR, *handwritten text recognition*.",
      "Some of the first people to profit were blind readers. In 1976, a machine by Ray Kurzweil’s company in the United States was presented to the public. You laid a printed page on it, it recognized the letters in many typefaces, and a computer voice read the page aloud. Today, a phone does this with a menu or a letter.",
      "Libraries use OCR for another reason. A shelf of old newspapers can be photographed in a week. Only after recognition can anybody search it for a street, a storm or a grandmother’s name."
     ]
    },
    {
     "h": "From dots to letters",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 372\"><defs><marker id=\"t8u2-l4-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-lup\" x=\"30\" y=\"10\" width=\"280\" height=\"54\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\" font-weight=\"bold\">1. Clean the picture</text><text class=\"s\" x=\"170\" y=\"52\" text-anchor=\"middle\">straighten it, make dark and light clearer</text><path class=\"d-ink\" fill=\"none\" d=\"M170 64 V80\" stroke-width=\"2\" marker-end=\"url(#t8u2-l4-a)\"/><rect class=\"d-lup\" x=\"30\" y=\"84\" width=\"280\" height=\"54\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"106\" text-anchor=\"middle\" font-weight=\"bold\">2. Find the lines</text><text class=\"s\" x=\"170\" y=\"126\" text-anchor=\"middle\">columns, headings, pictures, reading order</text><path class=\"d-ink\" fill=\"none\" d=\"M170 138 V154\" stroke-width=\"2\" marker-end=\"url(#t8u2-l4-a)\"/><rect class=\"d-gold\" x=\"30\" y=\"158\" width=\"280\" height=\"54\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"180\" text-anchor=\"middle\" font-weight=\"bold\">3. Read each line</text><text class=\"s\" x=\"170\" y=\"200\" text-anchor=\"middle\">which characters fit these shapes best?</text><path class=\"d-ink\" fill=\"none\" d=\"M170 212 V228\" stroke-width=\"2\" marker-end=\"url(#t8u2-l4-a)\"/><rect class=\"d-gold\" x=\"30\" y=\"232\" width=\"280\" height=\"54\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"254\" text-anchor=\"middle\" font-weight=\"bold\">4. Ask the language</text><text class=\"s\" x=\"170\" y=\"274\" text-anchor=\"middle\">“modern” is likelier than “rnodern”</text><path class=\"d-ink\" fill=\"none\" d=\"M170 286 V302\" stroke-width=\"2\" marker-end=\"url(#t8u2-l4-a)\"/><rect class=\"d-sage\" x=\"30\" y=\"306\" width=\"280\" height=\"54\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"328\" text-anchor=\"middle\" font-weight=\"bold\">5. A person checks</text><text class=\"s\" x=\"170\" y=\"348\" text-anchor=\"middle\">names, numbers and dates first</text></svg>",
       "alt": "Five boxes from top to bottom. One, clean the picture. Two, find the lines, with columns, headings and reading order. Three, read each line and find the characters that fit best. Four, ask the language: modern is likelier than r n odern. Five, a person checks names, numbers and dates first.",
       "cap": "Modern systems join some of these steps, but the jobs are the same."
      },
      "For step 3, nobody writes down rules such as *an A has two legs and a bar*. There are too many kinds of A. The program learns from examples, in the way that the lesson *Neural networks without the math* describes. An early success came in 1989. A network learned to read handwritten numbers from US mail, so that letters could be sorted by their zip codes.",
      "Step 4 helps and harms. A language model knows that *modern* is a word and *rnodern* isn’t. But an unusual name isn’t in its memory either, so it may turn the name into something more common. It’s autocorrect again, with old paper."
     ]
    },
    {
     "h": "Why handwriting is harder",
     "body": [
      "In print, each *a* in a book looks almost the same. In handwriting, your own *a* changes from line to line. Letters run into each other, words bend at the edge of the page, and someone has written a note across the corner.",
      "So a program for old handwriting is often trained for one hand or one kind of script. Somebody first types out some pages carefully. The program learns from them, makes a first version of the next pages, and a person corrects it.",
      "When you write on a **screen** with a finger, the machine has an easier job. It sees more than the finished shape. It also sees the order and the direction of each stroke. That’s why drawing a Japanese character in a dictionary app works better when you follow the usual stroke order."
     ]
    },
    {
     "h": "How good is it? Count the mistakes",
     "body": [
      "“Almost perfect” isn’t a measurement. The common one is the **[[lang-character-error-rate|character error rate]]**. You compare the machine’s text with a correct one. Then you count wrong, missing and extra characters, and divide by the number of characters in the *correct* text, spaces included.",
      {
       "ex": "Correct:  library open until nine\nMachine:  1ibrary open untll nin",
       "label": "A sign at a library",
       "mono": true
      },
      "The correct line has 23 characters. The machine wrote the number 1 for the first *l*, an *l* for the *i* in *until*, and left out the last *e*. That’s 3 mistakes: 3 ÷ 23 = 0.13, or 13%.",
      "Now count words. Three of the four words have a mistake, so the *word* error rate is 75%. Both numbers are honest. When somebody tells you a rate, ask: of characters or of words? And on what kind of page?"
     ]
    },
    {
     "h": "Which scripts are read well?",
     "body": [
      {
       "table": [
        [
         "What the machine meets",
         "Why it matters"
        ],
        [
         "A clean modern print in a widely used script",
         "It has seen millions of examples"
        ],
        [
         "Marks above and below, as in Yorùbá or Vietnamese",
         "A small dot looks like dirt on old paper"
        ],
        [
         "Letters that join, as in Arabic or in handwriting",
         "It isn’t clear where one letter ends"
        ],
        [
         "Several languages on one page",
         "The language step may “correct” one into the other"
        ],
        [
         "A script or language with few digital texts",
         "There are few examples to learn from"
        ]
       ]
      },
      "In 2022, a team built a test for 60 languages that have little digital text, and compared several systems on it. In 2020, Shruti Rijhwani and colleagues worked with scanned books in three endangered languages. General tools did badly, because they had hardly met such texts. The team added a second program that learned to repair typical mistakes from a small number of corrected pages. It lowered the error rate by about a third on average.",
      "This matters beyond the page. For many languages, the largest collection of texts is on paper: school readers, hymn books, story collections. If machines can read them, they become searchable. Who should decide about their use is another question, and the last unit of this track takes it up."
     ]
    },
    {
     "h": "Your turn: proofread the machine",
     "body": [
      "A volunteer photographed the notice next to a library’s door. The program read it like this:",
      {
       "ex": "Tbe rnodern libraiy opens at l0",
       "label": "Machine text",
       "mono": true
      },
      {
       "ol": [
        "What does the notice really say?",
        "Count the mistakes: wrong, missing and extra characters.",
        "The correct line has 30 characters, spaces included. What’s the character error rate?",
        "How many words have a mistake? Which mistake would do the most harm to a visitor or to a search?"
       ]
      },
      "If your phone can copy text from pictures, try it on a food package or a book cover. Don’t use a private letter or an ID card, because some apps send the picture to a company."
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "ol": [
        "*The modern library opens at 10*",
        "Five mistakes: *b* for *h*; *rn* for *m*, which counts as one wrong and one extra letter; *i* for *r*; and the letter *l* for the number 1.",
        "5 ÷ 30 = 0.17, or about 17%.",
        "Four of the six words have a mistake. Only *opens* and *at* are right. The worst one is probably *l0*. A reader can guess *library*, but nobody can check a wrong time by looking at the word."
       ]
      },
      "Numbers and names deserve your attention first. The language step can’t help there, because 10 is as good a number as 16."
     ]
    },
    {
     "h": "A wrong letter travels",
     "body": [
      "Suppose that a newspaper from 1905 mentions a teacher called *Emma*, and the machine reads *Ernma*. A search for Emma will never find her, and nothing on the screen tells you that something is missing. In 2020, a study on old newspapers and similar sources found that OCR mistakes make all the later steps worse, from search to finding names. Some jobs suffered badly.",
      {
       "list": [
        "**Keep the picture next to the text,** so that readers can compare.",
        "**Say how the text was made:** “read by a machine, not corrected”.",
        "**Search in more than one way:** a shorter piece of the word, a second spelling, a date.",
        "**If you find nothing,** don’t write “There’s nothing.” Write “I found nothing with this search.”"
       ]
      },
      {
       "key": "A text made by a machine is a finding aid. The page is the source."
      }
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "Closer to the facts"
        ],
        [
         "“If I can read it, the machine can.”",
         "You know the language, the topic and the writer. The machine often knows less"
        ],
        [
         "“99% correct is almost perfect.”",
         "On a page of 2,000 characters, that’s still 20 mistakes"
        ],
        [
         "“The scan can be searched, so it was checked.”",
         "Often nobody has read the text since the machine did"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**With your phone camera:** it copies a phone number from a poster.",
        "**At the bank or the post office:** machines read forms and addresses.",
        "**In a digital library:** a page with strange letters below an old photo of the same page."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-ocr",
        "lang-character-error-rate"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u2-l4-x1",
     "after": 1,
     "type": "order",
     "q": "Put the jobs in order, from the photo to a text that you can trust.",
     "items": [
      {
       "t": "Straighten the picture and make it clearer",
       "why": "The program needs clean shapes."
      },
      {
       "t": "Find the columns and the lines",
       "why": "Otherwise it reads across two columns."
      },
      {
       "t": "Recognize the characters in each line",
       "why": "Shapes become letters."
      },
      {
       "t": "Compare with what’s likely in the language",
       "why": "*Modern* wins over *rnodern*."
      },
      {
       "t": "Let a person check names and numbers",
       "why": "The language step can’t repair those."
      }
     ]
    },
    {
     "id": "t8u2-l4-x2",
     "after": 3,
     "type": "number",
     "q": "A correct text has 5,000 characters. The machine made 60 wrong, 25 missing and 15 extra characters. What’s the character error rate, in percent?",
     "answer": 2,
     "tol": 0.01,
     "unit": "%",
     "why": "60 + 25 + 15 = 100 mistakes. 100 ÷ 5,000 = 0.02, and that’s 2%. It sounds small, but it’s two mistakes in each hundred characters, or about one in each long line.",
     "wrongs": [
      {
       "v": 1.2,
       "tol": 0.01,
       "why": "You counted only the wrong characters. Missing and extra ones count too."
      },
      {
       "v": 0.02,
       "tol": 0.001,
       "why": "That’s the right number before you turn it into percent."
      },
      {
       "v": 98,
       "tol": 0.1,
       "why": "That’s the share of characters that came out right."
      }
     ]
    },
    {
     "id": "t8u2-l4-x3",
     "after": 3,
     "type": "mcq",
     "q": "Two companies want to read a library’s old newspapers. A says, “Only 3% errors!” B says, “20% errors.” What do you ask before you choose?",
     "options": [
      {
       "t": "Can A also reach 0%?",
       "why": "No system reaches that on old paper, and it’s the wrong first question."
      },
      {
       "t": "Why is B so bad?",
       "why": "We don’t know yet that B is worse."
      },
      {
       "t": "Which of you has worked with more libraries in more countries?",
       "why": "Experience is nice, but it doesn’t explain the numbers."
      },
      {
       "t": "What did each of you count, and on which pages?",
       "ok": true,
       "why": "A may count characters on clean print, and B words on old paper."
      }
     ]
    },
    {
     "id": "t8u2-l4-x4",
     "after": 4,
     "type": "match",
     "q": "Match each difficulty with an example.",
     "pairs": [
      [
       "Marks look like dirt",
       "A dot under a letter on old, spotted paper",
       "The machine may drop it, or see one where there’s none."
      ],
      [
       "Letters run together",
       "A quick note written by hand",
       "It’s hard to say where a letter ends."
      ],
      [
       "Few examples to learn from",
       "A book in a language with little digital text",
       "Then even clear print is read badly."
      ],
      [
       "The language step goes wrong",
       "A rare family name turned into a common word",
       "It prefers what it already knows."
      ]
     ]
    },
    {
     "id": "t8u2-l4-x5",
     "after": 6,
     "type": "spot",
     "q": "The original says: **Meeting on May 10 in Room 6. Bring the list of names.** Tap the pieces that the machine got **wrong**.",
     "ask": "differs from the original",
     "parts": [
      {
       "t": "Meeting",
       "flag": false,
       "why": "All the letters are right."
      },
      " ",
      {
       "t": "on",
       "flag": false,
       "why": "This one is fine."
      },
      " ",
      {
       "t": "May",
       "flag": false,
       "why": "Correct."
      },
      " ",
      {
       "t": "18",
       "flag": true,
       "why": "The original says 10. A zero became an eight, and people would come on the wrong day."
      },
      " in ",
      {
       "t": "Roorn",
       "flag": true,
       "why": "The *m* was read as *r* and *n*."
      },
      " ",
      {
       "t": "6.",
       "flag": false,
       "why": "Correct."
      },
      " Bring the ",
      {
       "t": "1ist",
       "flag": true,
       "why": "It begins with the number 1, and not with the letter *l*."
      },
      " of ",
      {
       "t": "names.",
       "flag": false,
       "why": "Correct."
      }
     ]
    },
    {
     "id": "t8u2-l4-x6",
     "after": 7,
     "type": "sort",
     "q": "You’re using a digital archive of old newspapers. Which sentences are careful, and which claim too much?",
     "buckets": [
      "Careful",
      "Claims too much"
     ],
     "items": [
      {
       "t": "“I found no article with this spelling.”",
       "b": 0,
       "why": "It says exactly what you did."
      },
      {
       "t": "“The newspaper never wrote about her.”",
       "b": 1,
       "why": "Her name may have been read wrongly."
      },
      {
       "t": "“The text below was read by a machine. See the picture.”",
       "b": 0,
       "why": "Readers know what they’re looking at."
      },
      {
       "t": "“The archive is complete, because all pages can be searched.”",
       "b": 1,
       "why": "A search only finds what was recognized correctly."
      },
      {
       "t": "“I also tried *Ernma*, because *rn* and *m* look alike.”",
       "b": 0,
       "why": "Clever, and it often works."
      }
     ]
    },
    {
     "id": "t8u2-l4-x7",
     "after": 7,
     "type": "explain",
     "q": "A friend searched an old newspaper archive for your town’s first women’s football team and found nothing. “So it didn’t exist!” Answer in three or four sentences with two better next steps.",
     "size": "3–4 sentences",
     "model": "It may have existed all the same, because the machine often misreads old print. Try a shorter word, such as only “football”, together with the year. Look also at the pictures of some sports pages from that spring, since your eyes read better than the program. If there’s still nothing, we can say that we haven’t found it yet.",
     "points": [
      "Explains that a search can miss misread words",
      "Suggests at least two next steps",
      "Doesn’t claim that the team existed"
     ]
    }
   ],
   "apply": {
    "intro": "Test a machine that reads.",
    "tasks": [
     {
      "t": "My phone’s error rate",
      "how": [
       "Choose a harmless printed text of one or two lines: a package, a poster, a book cover.",
       "Let your phone copy the text from a photo. No such function? Use the machine line in Your turn, or ask somebody to show you.",
       "Count the mistakes, and divide by the number of characters in the original.",
       "Do it again with your own handwriting. Compare."
      ],
      "write": "Print: … mistakes in … characters = …% · Handwriting: … mistakes in … characters = …% · The most typical mistake: …"
     },
     {
      "t": "One line for the archive",
      "how": [
       "Imagine that you publish 50 old photos of handwritten recipes with machine-made text below them.",
       "Write the sentence that tells readers how the text was made, and what they can do if they find a mistake."
      ],
      "write": "How this text was made: …"
     }
    ],
    "proof": "Two error rates, or one honest sentence for readers."
   },
   "sources": [
    {
     "t": "von Ahn and others (2008), reCAPTCHA: human-based character recognition via web security measures, Science",
     "url": "https://doi.org/10.1126/science.1160379"
    },
    {
     "t": "Lemelson-MIT, Raymond Kurzweil: Kurzweil Reading Machine",
     "url": "https://lemelson.mit.edu/resources/raymond-kurzweil"
    },
    {
     "t": "LeCun and others (1989), Backpropagation applied to handwritten zip code recognition, Neural Computation",
     "url": "https://doi.org/10.1162/neco.1989.1.4.541"
    },
    {
     "t": "Rijhwani, Anastasopoulos and Neubig (2020), OCR post correction for endangered language texts",
     "url": "https://aclanthology.org/2020.emnlp-main.478/"
    },
    {
     "t": "Ignat and others (2022), OCR improves machine translation for low-resource languages",
     "url": "https://aclanthology.org/2022.findings-acl.92/"
    },
    {
     "t": "van Strien and others (2020), Assessing the impact of OCR quality on downstream NLP tasks",
     "url": "https://doi.org/10.5220/0009169004840496"
    }
   ]
  },
  {
   "id": "t8u2-l5",
   "read": [{"book":"unicook", "where":"Chapter 3, section 3.9 “Pitfall: Canonical equivalence”", "note":"Three ways to store the letter Å, and how a computer can treat them as one. Fairly technical."}, {"book":"r4ds", "where":"Chapter 14, section 14.6 “Non-English text”", "note":"The parts “Letter variations” and “Locale-dependent functions” show the same problems in the programming language R, with Turkish and Czech."}],
   "title": "Finding and sorting words: why alphabetical order isn’t simple",
   "minutes": 55,
   "goals": [
    "Explain why the same words have different orders in different languages",
    "Sort a short list by a given alphabet",
    "Explain how two identical-looking words can fail to match in a search",
    "Search smarter when marks, endings or spaces get in the way"
   ],
   "hook": {
    "q": "In the Spanish Academy’s dictionary of 1992, which word came first: *chico* (small, or boy) or *cuna* (cradle)?",
    "options": [
     "*Chico*, because H comes before U",
     "*Cuna*",
     "They were in two different books"
    ],
    "answer": 1,
    "reveal": "***Cuna.*** At that time, *ch* counted as a letter of its own. Its words had their own section, after all the other words with *c*. In 1994, the Spanish-language academies agreed to sort *ch* as *c* plus *h*, and the next edition of the dictionary, in 2001, put *chico* before *cuna*. No word had changed. Only the agreement had."
   },
   "learn": [
    {
     "h": "Chico used to come after cuna",
     "body": [
      {
       "lead": "Alphabetical order feels like a law of nature. It’s an agreement, and agreements have dates."
      },
      "From 1754, Spanish counted *ch* and *ll* as letters. The Academy’s dictionary gave each of them a section, from 1803 to 1992. In 1994, a congress of the academies from Spain, the Americas and elsewhere decided to keep them as letters, but to *sort* them like two letters. Only in 2010 did they leave the alphabet as well. Since then, it has had 27 letters.",
      "Somebody who learned to use a dictionary in 1980 had to learn it again. And somebody who looks for *llave* (key) in an older dictionary has to look after *luna* (moon).",
      "The rules that decide which word comes first are called **[[lang-collation|collation]]**, or simply sort order. Computers need such rules all the time: for your contacts, for a library catalog, for each list with an A–Z button."
     ]
    },
    {
     "h": "The computer’s own order is strange",
     "body": [
      "Each character has a number, as the first lesson of this track explains. What happens if a program simply sorts by these numbers?",
      {
       "ex": "By number:   Bruno, Zoe, apple, emma, Émile\nFor people:  apple, Bruno, Émile, emma, Zoe",
       "label": "The same five entries",
       "mono": true
      },
      "All the capital letters have lower numbers than the small ones, so *Zoe* comes before *apple*. É has a higher number still, so *Émile* ends up behind everybody. The Unicode Consortium says it clearly: the place of a character in its charts does not tell you the sort order.",
      "Good software compares in steps. First it looks only at the basic letters. If they’re equal, it looks at the marks. If those are equal too, it looks at capitals. That’s how *role*, *rôle* and *roles* get a sensible order: *role*, *rôle*, *roles*. The missing *s* matters more than the mark."
     ]
    },
    {
     "h": "One list, several right answers",
     "body": [
      {
       "table": [
        [
         "Language",
         "What’s special",
         "So this order is right"
        ],
        [
         "**Swedish**",
         "Å, Ä and Ö are letters of their own, after Z",
         "Zon, Ål, Ärta, Örn"
        ],
        [
         "**German** (dictionary)",
         "Ä, Ö and Ü are sorted with A, O and U",
         "Ärta, Örn, Zon"
        ],
        [
         "**Danish**",
         "Ø comes after Z",
         "Sylt, Søren"
        ],
        [
         "**Slovak**",
         "CH is one letter, after H",
         "hora, chlieb"
        ],
        [
         "**German** (phone book)",
         "Ö is treated like OE",
         "öf before of"
        ]
       ]
      },
      "The two German rows show that even one language can have two orders, for two purposes. A dictionary and an old phone book had different jobs.",
      "Does it matter? Think of a Danish customer called Søren in a list of a thousand names. A colleague who doesn’t know Danish looks between *Sorem* and *Soret*, finds nothing, and says, “We don’t have you.” The name is there, further down. The list was right, the reader was right, and the two had different agreements."
     ]
    },
    {
     "h": "No alphabet, and still in order",
     "body": [
      "Chinese characters have no A and no Z. There are two common solutions. You can sort by **sound**, using the Latin spelling of pinyin. Or you can sort by **shape**, for example by the number of strokes. Here are four common family names:",
      {
       "table": [
        [
         "Sort by sound (pinyin)",
         "Sort by number of strokes"
        ],
        [
         "李 (Lǐ)",
         "王 (4 strokes)"
        ],
        [
         "刘 (Liú)",
         "刘 (6 strokes)"
        ],
        [
         "王 (Wáng)",
         "张 (7 strokes)"
        ],
        [
         "张 (Zhāng)",
         "李 (7 strokes)"
        ]
       ]
      },
      "Japanese has its own puzzle. The same characters in a name can often be read in more than one way, so a computer can’t sort names by looking at them. That’s why Japanese forms often have a second field for the sound of the name."
     ]
    },
    {
     "h": "Two letters that look the same and aren’t",
     "body": [
      "There are two ways to store the letter é. It can be one character. Or it can be two: a plain *e*, and then an accent that is drawn on top of it. On the screen, you can’t see the difference. A careless search program can.",
      {
       "fig": "<svg viewBox=\"0 0 340 250\"><text x=\"170\" y=\"22\" text-anchor=\"middle\" font-weight=\"bold\">Two ways to store é</text><rect class=\"d-lup\" x=\"14\" y=\"38\" width=\"146\" height=\"128\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"87\" y=\"60\" text-anchor=\"middle\">one character</text><rect class=\"d-panel\" x=\"57\" y=\"74\" width=\"60\" height=\"50\" rx=\"6\" stroke-width=\"2\"/><text x=\"87\" y=\"105\" text-anchor=\"middle\" font-weight=\"bold\">é</text><text class=\"s\" x=\"87\" y=\"150\" text-anchor=\"middle\">number 233</text><rect class=\"d-gold\" x=\"180\" y=\"38\" width=\"146\" height=\"128\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"253\" y=\"60\" text-anchor=\"middle\">two characters</text><rect class=\"d-panel\" x=\"192\" y=\"74\" width=\"54\" height=\"50\" rx=\"6\" stroke-width=\"2\"/><text x=\"219\" y=\"105\" text-anchor=\"middle\" font-weight=\"bold\">e</text><rect class=\"d-panel\" x=\"260\" y=\"74\" width=\"54\" height=\"50\" rx=\"6\" stroke-width=\"2\"/><path class=\"d-ink\" fill=\"none\" d=\"M282 102 L292 90\" stroke-width=\"3\"/><text class=\"s\" x=\"219\" y=\"150\" text-anchor=\"middle\">101</text><text class=\"s\" x=\"287\" y=\"150\" text-anchor=\"middle\">769</text><path class=\"d-ink\" fill=\"none\" d=\"M87 166 V184 H253 V166\" stroke-width=\"2\"/><text x=\"170\" y=\"206\" text-anchor=\"middle\">They look the same on the screen.</text><text x=\"170\" y=\"228\" text-anchor=\"middle\">Compared by number, they’re different.</text></svg>",
       "alt": "On the left, the letter é stored as one character with the number 233. On the right, the same letter stored as two characters: e with the number 101 and an accent with the number 769. They look the same on the screen, but compared by number they are different.",
       "cap": "Normalization turns both into the same form before comparing."
      },
      "The cure is called **[[lang-normalization|normalization]]**. Before a program compares two texts, it brings both into one agreed form. The Unicode standard asks programs to treat the two forms as equal. When a program forgets this step, you search for *café*, you see *café* on the page, and the search says “0 results”.",
      "For some languages, the problem is larger. In Yorùbá, a vowel can have a dot below and a tone mark above, as in ẹ́. There’s no single character for this letter with both marks, so it always takes at least two. Kólá Túbòsún showed in 2026 how such letters break in books, on websites, on phones and in searches. The paper asks for single characters for four of them. Older studies point the same way. In 2014, researchers sent 30 Yorùbá searches to four search engines, with the marks and without them. The engines didn’t connect the two versions."
     ]
    },
    {
     "h": "What’s a word, anyway?",
     "body": [
      "A search engine keeps a list of words, like the index at the back of a book. For that, it has to know where a word begins and ends.",
      {
       "list": [
        "**Thai, Lao and Khmer** are written without spaces between words. The program has to cut the text itself. That’s called **[[lang-word-segmentation|word segmentation]]**. Most programs use a dictionary for it, and they make mistakes. It’s as if you had to cut *nowhere*: into *now here*, or *no where*?",
        "**Arabic** joins small words to the next one. *And* is a single letter at the beginning of the following word. A simple search for *colleges* can miss *and-colleges*.",
        "**Finnish** puts *from my house* into one word, *talostani*. If you search for *talo* (house), you’d like to find it.",
        "**Turkish** has two letters where others have one: i with a dot, and ı without. The capital of *i* is İ, and the capital of *ı* is I. A search that ignores capital letters has to know which language it’s reading."
       ]
      },
      "So a good search box needs to know the language of the text. Web pages can say so with a small label. That’s a topic of the first unit."
     ]
    },
    {
     "h": "Your turn: two catalogs",
     "body": [
      "A neighborhood library has six cards with one word each. In one drawer, they’re sorted the Swedish way. In the other, they’re sorted the way a German dictionary does it.",
      {
       "ex": "Ärta · Zon · Apa · Örn · Olja · Ål",
       "label": "Six cards"
      },
      {
       "list": [
        "The Swedish alphabet ends like this: … X, Y, Z, Å, Ä, Ö.",
        "German sorts Ä with A and Ö with O. It treats Å, a guest from another language, like A."
       ]
      },
      {
       "ol": [
        "Write the Swedish order.",
        "Write the German order.",
        "A visitor wants the card *Örn*. In which drawer is it the last card? Where is it in the other one?"
       ]
      },
      "You can also use your contacts. Add a test entry such as *Ärta*, look where your phone puts it, and delete it again."
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "ol": [
        "**Swedish:** Apa, Olja, Zon, Ål, Ärta, Örn. All the special letters are at the end, in their own order.",
        "**German:** Ål, Apa, Ärta, Olja, Örn, Zon. Now the second letter decides: L, P and R after A, then L and R after O.",
        "In the Swedish drawer, *Örn* is the last card. In the German one, it’s the fifth, just before *Zon*."
       ]
      },
      "Neither drawer is wrong. They need a label, though: *sorted for Swedish*."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "Closer to the facts"
        ],
        [
         "“There’s one correct alphabetical order.”",
         "There’s one for each language, and sometimes one for each purpose"
        ],
        [
         "“No results means that it isn’t there.”",
         "It may be stored in another form, with other marks or with an ending"
        ],
        [
         "“Marks are decoration, so ignore them.”",
         "In many languages, they make another letter or another word"
        ],
        [
         "“Copy and paste can’t change a word.”",
         "The form behind the letter may be different from what you’d type"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In your contacts:** a friend with Å or Ş in their name isn’t where you look.",
        "**At work:** two people with the “same” name in a spreadsheet that the computer treats as different.",
        "**In a book index:** *see also Ø, at the end*."
       ]
      },
      {
       "h": "A small rule for searching"
      },
      "Nothing found? Try it without the marks, then with them, then with only the first half of the word. Three tries take ten seconds.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-collation",
        "lang-normalization",
        "lang-word-segmentation"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u2-l5-x1",
     "after": 3,
     "type": "order",
     "q": "The Danish alphabet ends with … X, Y, Z, Æ, Ø, Å. Put these Danish words in dictionary order.",
     "items": [
      {
       "t": "dag",
       "why": "D comes early."
      },
      {
       "t": "ost",
       "why": "O is before S."
      },
      {
       "t": "sol",
       "why": "S comes next here."
      },
      {
       "t": "æble",
       "why": "Æ is the first letter after Z."
      },
      {
       "t": "ø",
       "why": "Ø follows Æ."
      },
      {
       "t": "å",
       "why": "Å is the very last letter."
      }
     ]
    },
    {
     "id": "t8u2-l5-x2",
     "after": 3,
     "type": "mcq",
     "q": "Your colleague can’t find *Søren* in a Danish list, although the list is complete. What should they try?",
     "options": [
      {
       "t": "Look under Z, since Ø is close to Z",
       "why": "The name begins with S. Only its second letter is Ø."
      },
      {
       "t": "Look after all the names with *Sy*",
       "ok": true,
       "why": "In Danish, Ø comes after Z, so *Sø* follows *Sy*."
      },
      {
       "t": "Look between *Sorem* and *Soret*",
       "why": "That works where ø counts as a kind of o, but not in a Danish list."
      },
      {
       "t": "Ask Søren to use another name in the list",
       "why": "The name is fine. The reader needs the right order."
      }
     ]
    },
    {
     "id": "t8u2-l5-x3",
     "after": 4,
     "type": "match",
     "q": "Match each way of sorting with an example.",
     "pairs": [
      [
       "By basic letters, then marks",
       "role, rôle, roles",
       "The mark counts only when the letters are the same."
      ],
      [
       "By the number of strokes",
       "王, 刘, 张",
       "4, 6 and 7 strokes."
      ],
      [
       "By the character’s number",
       "Zoe, apple",
       "Capitals come first, so Z is before a."
      ],
      [
       "By a letter made of two signs",
       "hora, chlieb",
       "In Slovak, *ch* is one letter after *h*."
      ]
     ]
    },
    {
     "id": "t8u2-l5-x4",
     "after": 5,
     "type": "mcq",
     "q": "You search a document for *café*. You can see the word on the page, but the search finds nothing. What’s the most likely explanation?",
     "options": [
      {
       "t": "The document has been locked by its author against all searches",
       "why": "Then you’d usually find nothing at all, for any word."
      },
      {
       "t": "The word is too short to be found",
       "why": "Searches find short words, too."
      },
      {
       "t": "French words can’t be searched on an English computer",
       "why": "They can, if the program compares the letters properly."
      },
      {
       "t": "The é is stored in two different ways",
       "ok": true,
       "why": "One is a single character, and the other is *e* plus an accent. They look the same."
      }
     ]
    },
    {
     "id": "t8u2-l5-x5",
     "after": 6,
     "type": "sort",
     "q": "What does the search program have to do so that it finds the word?",
     "buckets": [
      "Cut the text into words",
      "Connect several forms of one word"
     ],
     "items": [
      {
       "t": "Thai text without spaces between words",
       "b": 0,
       "why": "It has to find the borders first."
      },
      {
       "t": "*Talo* and *talostani* in Finnish",
       "b": 1,
       "why": "Both are forms of the word for house."
      },
      {
       "t": "Khmer text, where spaces mark phrases",
       "b": 0,
       "why": "The spaces don’t show the words."
      },
      {
       "t": "*Colleges* and *and-colleges* in Arabic",
       "b": 1,
       "why": "One form has a small word attached to it."
      },
      {
       "t": "*House* and *houses* in English",
       "b": 1,
       "why": "It’s a small ending, but the same kind of job."
      }
     ]
    },
    {
     "id": "t8u2-l5-x6",
     "after": 7,
     "type": "number",
     "q": "A list has 26 letters, A to Z, with 40 cards each. The Swedish drawer adds Å, Ä and Ö, with 10 cards each. How many cards are in the drawer?",
     "answer": 1070,
     "tol": 0,
     "unit": "cards",
     "why": "26 × 40 = 1,040, and 3 × 10 = 30. Together that’s 1,070. The 30 extra cards are at the very end, after Z.",
     "wrongs": [
      {
       "v": 1040,
       "tol": 0,
       "why": "That’s A to Z only. The three letters after Z are missing."
      },
      {
       "v": 1160,
       "tol": 0,
       "why": "You gave Å, Ä and Ö 40 cards each. They have only 10."
      },
      {
       "v": 1050,
       "tol": 0,
       "why": "You added 10 cards once. There are three letters with 10 cards each."
      }
     ]
    },
    {
     "id": "t8u2-l5-x7",
     "after": 6,
     "type": "explain",
     "q": "A visitor says, “Your catalog is broken. I typed the title without the little marks, and it found nothing.” You’re at the library desk. Answer in three or four sentences.",
     "size": "3–4 sentences",
     "model": "Thank you for telling me, that’s useful. Our catalog treats a letter with a mark as a different letter, so the title without marks doesn’t match. Let’s type it together with the marks, or search for only the first part of the title. I’ll also pass this on, because a good catalog should find both.",
     "points": [
      "Thanks the visitor and doesn’t blame them",
      "Explains in simple words why nothing was found",
      "Offers another way, and passes the problem on"
     ]
    }
   ],
   "apply": {
    "intro": "Look for the agreement behind a list.",
    "tasks": [
     {
      "t": "Where does my phone put it?",
      "how": [
       "Add three test contacts: *Ärta*, *Zon* and *Olja*, or three words with marks that you know.",
       "Look where they are in the list. Change the language of the phone if you like, and look again.",
       "Delete the test contacts."
      ],
      "write": "Order on my phone: … Which language’s rules does it follow? …"
     },
     {
      "t": "One search, three tries",
      "how": [
       "Choose a word or a name with a mark: a dish, a town, a singer.",
       "Search for it with the mark, without the mark, and with only the first half.",
       "Compare the number of results, or the first three."
      ],
      "write": "The word: … With: … Without: … First half: … What I’d tell a friend: …"
     }
    ],
    "proof": "One list that you can explain, or one search that you tried in three ways."
   },
   "sources": [
    {
     "t": "Real Academia Española and ASALE, Ortografía: Letras y dígrafos, el estatus de ch y ll",
     "url": "https://www.rae.es/ortograf%C3%ADa/letras-y-d%C3%ADgrafos-el-estatus-de-ch-y-ll"
    },
    {
     "t": "Unicode (2026), UTS #10: Unicode Collation Algorithm, version 18.0.0",
     "url": "https://www.unicode.org/reports/tr10/"
    },
    {
     "t": "Unicode, FAQ: Normalization",
     "url": "https://www.unicode.org/faq/normalization.html"
    },
    {
     "t": "Unicode, FAQ: Character properties, case mappings and names",
     "url": "https://www.unicode.org/faq/casemap_charprop.html"
    },
    {
     "t": "W3C, Approaches to line breaking",
     "url": "https://www.w3.org/International/articles/typography/linebreak.en.html"
    },
    {
     "t": "Effects of diacritics on web search engines’ performance for retrieval of Yoruba documents (2014), Journal of Library and Information Studies",
     "url": "https://doi.org/10.6182/jlis.2014.12(1).001"
    },
    {
     "t": "Túbòsún (2026, preprint), Yorùbá in Unicode: an overview of a problem",
     "url": "https://arxiv.org/abs/2609.33734"
    }
   ]
  },
  {
   "id": "t8u2-l6",
   "read": [{"book":"eling", "where":"Chapter 2, section 2.4 “The power of names”", "note":"What names mean to people. One example is a letter written as 7, which a government didn’t allow in a name. It mentions Canada’s residential schools."}],
   "title": "“Please enter a valid name”: forms that don’t fit people",
   "minutes": 50,
   "goals": [
    "Describe five ways in which names differ around the world",
    "Find the rules in a form that turn real names away",
    "Say what the law and an official rule can and can’t do for a name",
    "Rewrite a name field so that more people can use it"
   ],
   "hook": {
    "q": "In 2013, a woman in Hawaii had a last name of 36 characters, an okina included. Her driver’s license cut off the end of it and left out her first name. What happened in the end?",
    "options": [
     "She had to use a shorter name",
     "The state changed its cards",
     "The name was written on the back by hand"
    ],
    "answer": 1,
    "reveal": "**The state changed its cards.** They now have room for 40 characters each for first and last names. She said that people in Hawaii were “no longer second class citizens because of the length of our name”. The *okina* is the Hawaiian letter that looks like a small turned comma, and the old card had left that out too. The name had never been the problem. The space on the card was."
   },
   "learn": [
    {
     "h": "Who’s wrong, the person or the box?",
     "body": [
      {
       "lead": "You type your name. The box turns red. “Please enter a valid name.”"
      },
      "Read that sentence again. It says that a person’s name isn’t valid. What it means is something else: *our form can’t handle this*. Behind the red box is a rule, and somebody wrote it down with some names in mind and not others.",
      "The World Wide Web Consortium (W3C), which makes many of the web’s standards, has had an article on this since 2011. It warns that people who build forms often don’t know how different names can be in other places. The result is a form that expects too much. Let’s look at what it expects."
     ]
    },
    {
     "h": "Names are built in many ways",
     "body": [
      {
       "table": [
        [
         "Where",
         "How a name can work",
         "What a form with “First name, last name” does"
        ],
        [
         "**Iceland**",
         "A given name, and then a **[[lang-patronymic|patronymic]]**, made from the father’s or mother’s name. Phone books are sorted by given name",
         "Treats the patronymic as a family name"
        ],
        [
         "**Parts of southern India, Malaysia and Indonesia**",
         "Many people have one name only",
         "Refuses to go on, because a box is empty"
        ],
        [
         "**Spanish-speaking countries**",
         "Often two family names, one from each parent",
         "Cuts off the second one, or takes it for the only one"
        ],
        [
         "**China, Japan, Korea, Hungary**",
         "Family name first",
         "Greets people with the wrong part"
        ],
        [
         "**Vietnam**",
         "Family name first, but people are addressed by the given name, even formally",
         "Writes “Dear Mr. Nguyễn”, which few people would say"
        ]
       ]
      },
      "A full name of just one part is called a **[[lang-single-name|single name]]**, or a *mononym*. It isn’t a nickname, and nothing is missing.",
      "Inside each country, too, people differ. They marry and keep their name, or they don’t. They move, and bring their names along. So the table is a warning against rules. It isn’t a new set of rules for guessing."
     ]
    },
    {
     "h": "What people do to get past the red box",
     "body": [
      "If a form demands a family name, people who have none must invent something. W3C reports what ends up in such boxes: a period, or “Mr.”. Later, the letter to this person begins “Dear Mr. Mr.”, and in the statistics there’s a large family called “.”.",
      "Other rules do similar harm:",
      {
       "list": [
        "**“At least two letters.”** Some people have a name with one letter, or a family name with one.",
        "**“Letters only.”** O’Brien, Al-Sayed, and *de la Cruz* contain an apostrophe, a hyphen and spaces.",
        "**“A to Z only.”** Then José, Łukasz and Nguyễn are “invalid”.",
        "**“No more than 20 characters.”** You’ve read what such a limit did in Hawaii.",
        "**Automatic capitals.** *McNamara* becomes *Mcnamara*, and *van der Meer* becomes *Van Der Meer*."
       ]
      },
      "None of these rules catches a liar. Someone who wants to give a false name simply types *John Smith*. The rules only stop honest people with other names."
     ]
    },
    {
     "h": "The marks belong to the name",
     "body": [
      "In Irish, a long vowel has a mark called a *fada*, as in *Seán* or *Róisín*. Computer systems often drop it, and people have complained. Does the law help?",
      "In the European Union, people have the right to have wrong data about them corrected. The same law led to two different answers in one year. In April 2019, Ireland’s data protection authority said that the right isn’t absolute. It looks at each case: what is the name used for, and can the person still be told apart from others?",
      "In October 2019, a court in Brussels had to decide about a bank customer whose name was written without its mark. The bank said that its computer system couldn’t do it. According to a law firm’s summary, the court didn’t accept that. A customer’s name has to be right, even if changing the system costs time and money.",
      "Passports add another limit. The two lines that machines read contain only the letters A to Z, as you can see in *Passports, visas and unequal mobility*. The name in the main part of the page can still keep its marks. That’s a good model for any system: a plain copy for the machine, and the real name for people."
     ]
    },
    {
     "h": "When a government writes the rule",
     "body": [
      "Sometimes the rule isn’t in a form. It’s in a regulation. Since April 21, 2022, Indonesia has had one for names on new population documents. It asks for at least two words and at most 60 characters, spaces included. Digits and punctuation marks aren’t allowed. The authority says that this makes administration easier.",
      "How strict is it about the two words? In May 2022, the head of the authority called that part a recommendation. Parents who insisted on one word could have it. In July 2025, the authority sounded stricter: officials may refuse a name that doesn’t follow the rules. If you need to know what counts today, ask the office itself.",
      "You can find such a rule sensible or not. For everybody else’s forms, one thing follows: a rule for *new* documents doesn’t change the names that people already have. Many adults in Indonesia have one name, and they travel, study and work all over the world. A library in another country still needs a form that they can fill in."
     ]
    },
    {
     "h": "Your turn: test the sign-up form",
     "body": [
      "A neighborhood library uses this form for new members. All fields marked with a star are required.",
      {
       "ex": "Title* (Mr./Mrs.)\nFirst name* (2 to 15 letters, A–Z)\nMiddle initial\nLast name* (2 to 15 letters, A–Z)",
       "label": "The old form",
       "mono": true
      },
      "Five people want to join. What goes wrong for each of them?",
      {
       "ol": [
        "**Nur** has one name.",
        "**María José Carreño Quiñones** has two given names and two family names.",
        "**Li O** has a family name with one letter: O.",
        "**Siobhán O’Connor** has a fada and an apostrophe.",
        "**Björg Guðmundsdóttir** has a patronymic with 14 letters. It would fit. So what’s wrong?"
       ]
      },
      "Then look at the first line. Does the library need it at all?"
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "ol": [
        "*Last name* is required, so Nur can’t go on without inventing one.",
        "Spaces aren’t allowed, and neither are É, Í and Ñ. With both family names, she also needs more than 15 letters: *Carreño Quiñones* has 16 characters.",
        "*O* is shorter than two letters.",
        "Á and the apostrophe are refused.",
        "Ö, Ð and Ó aren’t between A and Z. And a patronymic isn’t a last name: she’d like to be called Björg."
       ]
      },
      "The title is another trap. It has only two choices, and it asks one of them about marriage. A library can lend books without knowing any of this. The lesson *Forms* in the design track has the general rule: ask only for what you need."
     ]
    },
    {
     "h": "A form that fits more people",
     "body": [
      {
       "ex": "**Your name**\nWrite it the way you’d like to see it on your card.\n\n**What should we call you?** (optional)\nFor example in emails: Nur, Ms. O’Connor, Björg",
       "label": "The new form"
      },
      {
       "list": [
        "**One field for the full name,** with room for long names. W3C recommends asking first whether you really need two.",
        "**A second question for the greeting,** so that nobody has to guess.",
        "**Separate parts only for a reason.** If a list must be sorted, ask: “Under which letter should we file your card?”",
        "**No check for spelling.** Accept marks, spaces, hyphens, apostrophes and one letter. Check only that the field isn’t empty.",
        "**Keep what was typed,** with its capitals and marks, in the database and on the card.",
        "**A message that takes the blame.** “Our card has room for 40 characters. How would you like us to shorten your name?” sounds very different from “invalid”."
       ]
      },
      "Sometimes you do need a name exactly as it is on a passport, for a flight or for an exam. Then say so, and say why.",
      {
       "key": "A name is what a person says it is. If the box disagrees, change the box."
      }
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "Closer to the facts"
        ],
        [
         "“Everybody has a first and a last name.”",
         "Many people don’t, or have them in another order"
        ],
        [
         "“Strict rules keep the data clean.”",
         "They fill it with periods, invented names and missing marks"
        ],
        [
         "“Marks make a name difficult.”",
         "They make it right. The system is what makes it difficult"
        ],
        [
         "“These are rare cases.”",
         "In a list of the whole world, they’re a very large number of people"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**When you book a flight:** the ticket has no space between two given names.",
        "**In a video meeting:** the name label shows *Mar?a Jos?*.",
        "**In a letter:** “Dear Van,” to somebody called van der Meer."
       ]
      },
      "Perhaps you’re the person with the name that never fits. Then you know all this already, and you’re allowed to send this lesson to somebody who builds forms.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-single-name",
        "lang-patronymic",
        "lang-diacritic"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u2-l6-x1",
     "after": 1,
     "type": "match",
     "q": "Match each name with what a careful form should know about it.",
     "pairs": [
      [
       "Nguyễn Tấn Dũng",
       "People say “Mr. Dũng”, and not “Mr. Nguyễn”",
       "In Vietnam, the given name is used even formally."
      ],
      [
       "Guðmundur Gunnarsson",
       "The second part says whose son he is",
       "It’s a patronymic, not a family name."
      ],
      [
       "José Eduardo Santos Tavares Melo Silva",
       "There can be several family names",
       "That’s common in Brazil."
      ],
      [
       "Isa bin Osman",
       "*Bin* means “son of”",
       "So “Mr. Osman” would be his father."
      ]
     ]
    },
    {
     "id": "t8u2-l6-x2",
     "after": 2,
     "type": "sort",
     "q": "Which checks in a name field are reasonable for a library card, and which should go?",
     "buckets": [
      "Reasonable",
      "Should go"
     ],
     "items": [
      {
       "t": "The field isn’t empty",
       "b": 0,
       "why": "The library needs something to write on the card."
      },
      {
       "t": "At least two words",
       "b": 1,
       "why": "People with one name can’t sign up."
      },
      {
       "t": "Only letters from A to Z",
       "b": 1,
       "why": "It refuses marks, spaces and apostrophes."
      },
      {
       "t": "Tell people if the card has room for only 40 characters",
       "b": 0,
       "why": "It’s an honest limit, and they can choose how to shorten."
      },
      {
       "t": "No capital letter in the middle of a word",
       "b": 1,
       "why": "*McNamara* and *DeShawn* have one."
      }
     ]
    },
    {
     "id": "t8u2-l6-x3",
     "after": 2,
     "type": "mcq",
     "q": "A database has 312 people with the last name “.”. What’s the best conclusion?",
     "options": [
      {
       "t": "Those 312 people belong to one family",
       "why": "The period isn’t a name. It’s a way out."
      },
      {
       "t": "The form forced people without a last name to type something",
       "ok": true,
       "why": "They escaped the red box with the shortest thing that worked."
      },
      {
       "t": "Those people didn’t take the form seriously, so their entries should be deleted",
       "why": "They took it seriously enough to find a way through."
      },
      {
       "t": "The keyboard had a problem on that day",
       "why": "The same “mistake” 312 times points to a rule."
      }
     ]
    },
    {
     "id": "t8u2-l6-x4",
     "after": 3,
     "type": "mcq",
     "q": "What did Ireland’s data protection authority say about names without their fada?",
     "options": [
      {
       "t": "Every company has to add all missing marks at once",
       "why": "The authority said that the right isn’t absolute."
      },
      {
       "t": "Marks aren’t part of a name, so nobody can complain",
       "why": "It took such complaints seriously and examined them."
      },
      {
       "t": "Only people with an Irish passport can ask for the mark to be added to their name",
       "why": "The right belongs to the person’s data, not to one passport."
      },
      {
       "t": "People have a right to correction, but each case is looked at separately",
       "ok": true,
       "why": "It depends on what the name is used for, among other things."
      }
     ]
    },
    {
     "id": "t8u2-l6-x5",
     "after": 5,
     "type": "number",
     "q": "A card has room for 40 characters in one line. Spaces count. How many characters are left over if the name is *María José Carreño Quiñones*?",
     "answer": 13,
     "tol": 0,
     "unit": "characters",
     "why": "María (5) + space (1) + José (4) + space (1) + Carreño (7) + space (1) + Quiñones (8) = 27. And 40 − 27 = 13. The name fits easily. The old limit of 15 letters was the problem.",
     "wrongs": [
      {
       "v": 27,
       "tol": 0,
       "why": "That’s the length of the name. Subtract it from 40."
      },
      {
       "v": 16,
       "tol": 0,
       "why": "You left out the three spaces."
      },
      {
       "v": 24,
       "tol": 0,
       "why": "That’s the number of letters without the spaces."
      }
     ]
    },
    {
     "id": "t8u2-l6-x6",
     "after": 7,
     "type": "spot",
     "q": "A volunteer has written help texts for a new form. Tap the ones that **blame the person** or refuse a real name.",
     "ask": "blames the person or refuses a real name",
     "parts": [
      {
       "t": "“Write your name the way you’d like to see it.”",
       "flag": false,
       "why": "It’s clear and open."
      },
      " ",
      {
       "t": "“Please enter your real name.”",
       "flag": true,
       "why": "Somebody who has just typed a real name reads an accusation."
      },
      " ",
      {
       "t": "“Our card has room for 40 characters. How should we shorten your name?”",
       "flag": false,
       "why": "It names the limit as the card’s limit, and asks."
      },
      " ",
      {
       "t": "“Error: names have two parts.”",
       "flag": true,
       "why": "They don’t always."
      },
      " ",
      {
       "t": "“Please write the name from your passport, because the airline checks it.”",
       "flag": false,
       "why": "It gives a reason, and here the exact form matters."
      },
      " ",
      {
       "t": "“No special characters!”",
       "flag": true,
       "why": "For this person, é isn’t special. It’s a letter of their name."
      }
     ]
    },
    {
     "id": "t8u2-l6-x7",
     "after": 7,
     "type": "explain",
     "q": "Rewrite this message in one to three friendly sentences: “ERROR. INVALID LAST NAME. MINIMUM 2 CHARACTERS.” The form belongs to a language school, and it doesn’t really need a last name.",
     "size": "1–3 sentences",
     "model": "You can leave this field empty if you have only one name, or write a name with a single letter. We’ll use your name exactly as you type it. If you’d like us to call you something else in class, tell us below.",
     "points": [
      "Doesn’t call the name invalid or wrong",
      "Lets people with one name or one letter go on",
      "Sounds friendly and is easy to understand"
     ]
    }
   ],
   "apply": {
    "intro": "Test a real box, and mend one.",
    "tasks": [
     {
      "t": "Five names, one form",
      "how": [
       "Find a sign-up form that you know, on paper or on a screen: a club, a shop, a school. Don’t send anything, and don’t open an account.",
       "Read its rules, and look at the size of its fields. Would these five fit? Nur · Li O · Siobhán O’Connor · María José Carreño Quiñones · Björg Guðmundsdóttir",
       "Write down the rule that turns most of them away."
      ],
      "write": "The form: … Fits: … Doesn’t fit: … The rule: …"
     },
     {
      "t": "One better question",
      "how": [
       "Rewrite the name part of that form with as few fields as possible.",
       "If you know the people who run it, show them your version. Bring one example, and no blame."
      ],
      "write": "My version: … Why each field is there: …"
     }
    ],
    "proof": "A name field that all five people could fill in."
   },
   "sources": [
    {
     "t": "W3C (2011), Personal names around the world",
     "url": "https://www.w3.org/International/questions/qa-personal-names"
    },
    {
     "t": "NPR (December 31, 2013), on a new Hawaii ID card for a 36-character last name",
     "url": "https://www.npr.org/sections/thetwo-way/2013/12/31/258673819/hawaiian-woman-gets-ids-that-fit-her-36-character-last-name"
    },
    {
     "t": "Data Protection Commission, Ireland (2019), Examination of right to rectification complaints",
     "url": "https://dataprotection.ie/en/dpc-guidance/blogs/examination-right-rectification-complaints"
    },
    {
     "t": "CEE Legal Matters (2021), (Non)use of diacritics and right to correction of incorrect personal data (on Court of Appeal of Brussels, October 9, 2019, 2019/AR/1006)",
     "url": "https://ceelegalmatters.com/countries/serbia/non-use-of-diacritics-and-right-to-correction-of-incorrect-personal-data/"
    },
    {
     "t": "Ministry of Home Affairs, Indonesia (2025), on Regulation 73 of 2022 (names in population documents, in Indonesian)",
     "url": "https://dukcapil.kemendagri.go.id/blog/read/cegah-ortu-kasih-nama-1-huruf-dukcapil-tegaskan-nama-minimal-2-kata"
    },
    {
     "t": "Medcom.id (May 23, 2022), on the two-word rule as a recommendation (in Indonesian)",
     "url": "https://www.medcom.id/nasional/politik/yNLLndaN-aturan-nama-minimal-2-kata-dukcapil-hanya-imbauan"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "t8u2-q01",
   "lesson": "t8u2-l1",
   "level": 1,
   "q": "What is a keyboard layout?",
   "options": [
    {
     "t": "The number of keys on a keyboard, from the smallest to the largest",
     "why": "That’s the size of the hardware."
    },
    {
     "t": "The shape and color of the keys",
     "why": "A layout has nothing to do with looks."
    },
    {
     "t": "The list that says which character each key gives",
     "ok": true,
     "why": "It’s software, so you can change it in the settings."
    },
    {
     "t": "A program that corrects your spelling while you type",
     "why": "That’s autocorrect."
    }
   ]
  },
  {
   "id": "t8u2-q02",
   "lesson": "t8u2-l1",
   "level": 1,
   "q": "What does a dead key do?",
   "options": [
    {
     "t": "It deletes the last letter that you typed",
     "why": "That’s the backspace key."
    },
    {
     "t": "It waits, and adds a mark to the next letter",
     "ok": true,
     "why": "You press the mark, nothing happens, and then the letter appears with it."
    },
    {
     "t": "It’s a key that has stopped working",
     "why": "It works very well. It’s only silent at first."
    },
    {
     "t": "It locks the whole keyboard, so that nobody else can type",
     "why": "That would be a screen lock."
    }
   ]
  },
  {
   "id": "t8u2-q03",
   "lesson": "t8u2-l1",
   "level": 2,
   "q": "Your password works at home and fails on a hotel computer abroad. You’re sure that you pressed the same keys. What’s a likely reason?",
   "options": [
    {
     "t": "Passwords only work in the country where you made them",
     "why": "Passwords don’t know countries."
    },
    {
     "t": "The hotel has changed your password, because you’re a guest",
     "why": "A hotel can’t do that."
    },
    {
     "t": "Your fingers type more slowly abroad",
     "why": "Speed doesn’t change the letters."
    },
    {
     "t": "The hotel computer uses another layout",
     "ok": true,
     "why": "The same keys give other characters there, and you often can’t see them in a password box."
    }
   ]
  },
  {
   "id": "t8u2-q04",
   "lesson": "t8u2-l1",
   "level": 2,
   "q": "A volunteer types a visitor’s name, *Małgorzata*, on a phone. There’s no ł to see. What should the volunteer try first?",
   "options": [
    {
     "t": "Hold down the l and look for ł",
     "ok": true,
     "why": "On most phones, a long press shows related letters."
    },
    {
     "t": "Write *Malgorzata*, since nobody will notice",
     "why": "The visitor will notice. It’s their name."
    },
    {
     "t": "Ask the visitor for an easier name for the list",
     "why": "The problem is in the typing, not in the name."
    },
    {
     "t": "Copy the name by hand, take a photo, and store the photo instead of the name",
     "why": "A photo can’t be sorted or searched easily."
    }
   ]
  },
  {
   "id": "t8u2-q05",
   "lesson": "t8u2-l1",
   "level": 3,
   "q": "A company offers a new layout for a language. In a test, people type 20% faster after three months. Ten years later, few people use it. What does the story of the Turkish F layout suggest?",
   "options": [
    {
     "t": "The test must have been wrong, because the better layout always wins",
     "why": "A good result and little use can both be true."
    },
    {
     "t": "People in that country don’t like typing",
     "why": "Nothing points to that."
    },
    {
     "t": "Habit and the keyboards on sale can matter more than speed",
     "ok": true,
     "why": "A layout has to reach people. Winning a test isn’t enough."
    },
    {
     "t": "Three months were too short, so nobody can say anything about speed",
     "why": "The test did show a gain. The question is why people didn’t change."
    }
   ]
  },
  {
   "id": "t8u2-q06",
   "lesson": "t8u2-l1",
   "level": 3,
   "q": "South Africa’s official written languages could each have had their own layout. Why might one shared layout be more useful in an office?",
   "options": [
    {
     "t": "A shared layout has fewer letters, so it’s easier to learn",
     "why": "It needs more letters, because it serves more languages."
    },
    {
     "t": "Colleagues with different languages use the same computers",
     "ok": true,
     "why": "With one layout, nobody has to switch before writing a name or a letter."
    },
    {
     "t": "Each language has the same letters in any case",
     "why": "They don’t. Tshivenḓa has letters such as ḓ and ṱ."
    },
    {
     "t": "Software can store only one layout at a time for each country",
     "why": "Computers can hold many layouts."
    }
   ]
  },
  {
   "id": "t8u2-q07",
   "lesson": "t8u2-l2",
   "level": 1,
   "q": "What is an input method?",
   "options": [
    {
     "t": "A special keyboard with one key for each character of the language",
     "why": "No such keyboard is needed, because the work happens in software."
    },
    {
     "t": "A way of holding the phone while you type",
     "why": "It’s about characters, not about hands."
    },
    {
     "t": "Software that turns key presses into the characters of a script",
     "ok": true,
     "why": "It lets a small keyboard write thousands of characters."
    },
    {
     "t": "A dictionary that explains the meaning of words to learners",
     "why": "It contains a word list, but its job is typing."
    }
   ]
  },
  {
   "id": "t8u2-q08",
   "lesson": "t8u2-l2",
   "level": 1,
   "q": "What are homophones?",
   "options": [
    {
     "t": "Words that look the same in two languages",
     "why": "That’s about shape, not sound."
    },
    {
     "t": "Words that sound the same",
     "ok": true,
     "why": "For example, 公園 and 講演 in Japanese, or *write* and *right* in English."
    },
    {
     "t": "Keys that give two letters",
     "why": "That’s a question of the keyboard layout."
    },
    {
     "t": "Characters that have more than twenty strokes and take long to write",
     "why": "The number of strokes doesn’t matter here."
    }
   ]
  },
  {
   "id": "t8u2-q09",
   "lesson": "t8u2-l2",
   "level": 2,
   "q": "A message says, in Japanese, “The dog ran around in the *lecture*.” What probably happened?",
   "options": [
    {
     "t": "The writer doesn’t know the word for “park”",
     "why": "They typed its sound correctly."
    },
    {
     "t": "The phone translated the message from another language",
     "why": "Nothing suggests a translation."
    },
    {
     "t": "The spelling is wrong, so a spell-checker would have marked it",
     "why": "Both words are spelled correctly. That’s why the mistake slips through."
    },
    {
     "t": "The writer picked the wrong word from the list",
     "ok": true,
     "why": "*Kōen* can mean park or lecture, so a wrong tap is likely."
    }
   ]
  },
  {
   "id": "t8u2-q10",
   "lesson": "t8u2-l2",
   "level": 2,
   "q": "You see a Chinese character on a sign. You can’t say it, but you know how its parts are arranged. Which way of typing helps?",
   "options": [
    {
     "t": "A method by shape",
     "ok": true,
     "why": "It asks for the parts, and not for the sound."
    },
    {
     "t": "A method by sound, such as pinyin",
     "why": "You’d need to know the sound first."
    },
    {
     "t": "None, because unknown characters can’t be typed",
     "why": "Shape methods and drawing on the screen can both help."
    },
    {
     "t": "The Korean way of building blocks",
     "why": "Korean blocks are made from Korean letters."
    }
   ]
  },
  {
   "id": "t8u2-q11",
   "lesson": "t8u2-l2",
   "level": 3,
   "q": "In 1959, an inventor realized that key presses could work “like an address” for a character. Why was that such a useful idea?",
   "options": [
    {
     "t": "It made characters simpler, with fewer strokes",
     "why": "The characters stayed the same."
    },
    {
     "t": "It meant that each house in China got its own character",
     "why": "The address is a place in the machine’s memory."
    },
    {
     "t": "A few presses can find a complicated shape without drawing it",
     "ok": true,
     "why": "The machine stores the shape, and the keys only say which one."
    },
    {
     "t": "It allowed people to type without knowing any characters at all, in any language",
     "why": "You still have to know what you’re looking for."
    }
   ]
  },
  {
   "id": "t8u2-q12",
   "lesson": "t8u2-l2",
   "level": 3,
   "q": "A researcher finds that people who type a lot forget more characters when they write by hand. What should they check before they blame typing?",
   "options": [
    {
     "t": "Whether the keyboards were black or white",
     "why": "Color can’t explain it."
    },
    {
     "t": "Whether these people differ in other ways, such as how much they write by hand",
     "ok": true,
     "why": "Several things may change together, so the cause isn’t clear."
    },
    {
     "t": "Whether the characters are beautiful",
     "why": "Beauty isn’t what’s being measured."
    },
    {
     "t": "Nothing, because a link between two things is enough to name the cause",
     "why": "A link can have several explanations."
    }
   ]
  },
  {
   "id": "t8u2-q13",
   "lesson": "t8u2-l3",
   "level": 1,
   "q": "What does simple word prediction do?",
   "options": [
    {
     "t": "It looks up the meaning of your sentence in an encyclopedia",
     "why": "It doesn’t need the meaning."
    },
    {
     "t": "It checks whether what you write is true",
     "why": "Common isn’t the same as true."
    },
    {
     "t": "It counts which words usually follow, and offers those",
     "ok": true,
     "why": "Your pencil can do the same with a short text."
    },
    {
     "t": "It repairs words that you’ve spelled wrongly",
     "why": "That’s the job of autocorrect."
    }
   ]
  },
  {
   "id": "t8u2-q14",
   "lesson": "t8u2-l3",
   "level": 1,
   "q": "What does a red line under a word usually tell you?",
   "options": [
    {
     "t": "The word is wrong and has to be changed",
     "why": "The list may simply be incomplete."
    },
    {
     "t": "The word isn’t in the program’s list",
     "ok": true,
     "why": "It may still be a correct word or a name."
    },
    {
     "t": "The word is rude",
     "why": "Spelling tools don’t judge politeness in this way."
    },
    {
     "t": "The word comes from another language, which isn’t allowed in this text",
     "why": "No program can forbid a word. It only marks what it doesn’t know."
    }
   ]
  },
  {
   "id": "t8u2-q15",
   "lesson": "t8u2-l3",
   "level": 2,
   "q": "A phone has read these messages: *see you soon*, *see you later*, *see you soon*. You type *see you*. What does it offer first?",
   "options": [
    {
     "t": "later",
     "why": "It appeared once, and *soon* appeared twice."
    },
    {
     "t": "see",
     "why": "No message has *see* after *see you*."
    },
    {
     "t": "tomorrow",
     "why": "It’s a sensible word, but this phone has never read it."
    },
    {
     "t": "soon",
     "ok": true,
     "why": "It followed *see you* twice, and *later* only once."
    }
   ]
  },
  {
   "id": "t8u2-q16",
   "lesson": "t8u2-l3",
   "level": 2,
   "q": "Somebody types *recieve* and gets *receive*. Which slip was it?",
   "options": [
    {
     "t": "Two neighbors have changed places",
     "ok": true,
     "why": "*Ie* was typed for *ei*."
    },
    {
     "t": "One letter is missing",
     "why": "Both words have seven letters."
    },
    {
     "t": "One letter is too many",
     "why": "Nothing was added."
    },
    {
     "t": "A word that isn’t in the dictionary was added to it",
     "why": "The program found a known word one slip away."
    }
   ]
  },
  {
   "id": "t8u2-q17",
   "lesson": "t8u2-l3",
   "level": 3,
   "q": "Why does a suggestion that many people accept become stronger over time?",
   "options": [
    {
     "t": "Because the company checks each suggestion by hand every week",
     "why": "Counts grow by themselves, when people tap."
    },
    {
     "t": "Because long words are pushed out by short ones",
     "why": "Length isn’t what’s being counted."
    },
    {
     "t": "Each time it’s chosen, its count grows, and it’s offered even more",
     "ok": true,
     "why": "Counting rewards what’s already common."
    },
    {
     "t": "Because people forget the other words completely",
     "why": "They still know them. They just see them less often on the phone."
    }
   ]
  },
  {
   "id": "t8u2-q18",
   "lesson": "t8u2-l3",
   "level": 3,
   "q": "A team wants to build suggestions for a language with long words made of many parts, and with little text online. Which idea from the lesson fits best?",
   "options": [
    {
     "t": "Wait until a billion words are online, and count whole words then",
     "why": "That may never happen, and each long form would still be rare."
    },
    {
     "t": "Suggest the next part of the word",
     "ok": true,
     "why": "That’s what the program for Plains Cree does."
    },
    {
     "t": "Use the English dictionary, and change the font",
     "why": "English words don’t help a writer of another language."
    },
    {
     "t": "Ask people to write shorter words, so that the phone can count them",
     "why": "Software should fit the language, and not the other way around."
    }
   ]
  },
  {
   "id": "t8u2-q19",
   "lesson": "t8u2-l4",
   "level": 1,
   "q": "What does OCR do?",
   "options": [
    {
     "t": "It turns a picture of text into characters that you can search",
     "ok": true,
     "why": "Before that, a computer sees only light and dark dots."
    },
    {
     "t": "It makes old photos sharper and more colorful",
     "why": "That’s picture editing."
    },
    {
     "t": "It translates a text into another language",
     "why": "Recognition comes first. Translation is another step."
    },
    {
     "t": "It reads a person’s character from their handwriting",
     "why": "No machine can do that."
    }
   ]
  },
  {
   "id": "t8u2-q20",
   "lesson": "t8u2-l4",
   "level": 1,
   "q": "How do you calculate the character error rate?",
   "options": [
    {
     "t": "Correct words divided by all the pages of the book",
     "why": "Words and pages aren’t what’s being compared."
    },
    {
     "t": "The number of characters that the machine left out, and nothing else",
     "why": "Wrong and extra characters count as well."
    },
    {
     "t": "Mistakes divided by the characters in the correct text",
     "ok": true,
     "why": "Wrong, missing and extra characters all count as mistakes."
    },
    {
     "t": "The time that the machine needs for one character",
     "why": "That’s speed, not accuracy."
    }
   ]
  },
  {
   "id": "t8u2-q21",
   "lesson": "t8u2-l4",
   "level": 2,
   "q": "A machine reads the family name *Burnham* as *Bumham*. What’s the likely reason?",
   "options": [
    {
     "t": "Family names can’t be read by machines",
     "why": "They can, but they’re at higher risk."
    },
    {
     "t": "The letters r and n together look like m",
     "ok": true,
     "why": "It’s a classic mix-up in print and in handwriting."
    },
    {
     "t": "The page was upside down when it was photographed by the library",
     "why": "Then almost nothing would be right."
    },
    {
     "t": "The name is too long",
     "why": "Length isn’t the problem here."
    }
   ]
  },
  {
   "id": "t8u2-q22",
   "lesson": "t8u2-l4",
   "level": 2,
   "q": "You have ten minutes to check a machine-made text of a train notice. What do you look at first?",
   "options": [
    {
     "t": "The long, common words",
     "why": "Readers can guess those, even with a wrong letter."
    },
    {
     "t": "The spaces after each period",
     "why": "They matter least."
    },
    {
     "t": "The first sentence only, because the rest will be similar",
     "why": "Mistakes aren’t spread evenly."
    },
    {
     "t": "Times, dates and station names",
     "ok": true,
     "why": "A wrong number looks as good as a right one, and it does the most harm."
    }
   ]
  },
  {
   "id": "t8u2-q23",
   "lesson": "t8u2-l4",
   "level": 3,
   "q": "A program is trained on a language’s schoolbooks and then used on handwritten letters from 1900. The results are poor. Why?",
   "options": [
    {
     "t": "Its examples were too different from the new pages",
     "ok": true,
     "why": "A model does best with what it has seen."
    },
    {
     "t": "Letters contain feelings, and machines can’t read feelings",
     "why": "It only has to read the characters."
    },
    {
     "t": "Old paper can’t be photographed",
     "why": "It can, and libraries do it every day."
    },
    {
     "t": "The language must have been a completely different one in 1900",
     "why": "It has changed a little. The handwriting is the bigger step."
    }
   ]
  },
  {
   "id": "t8u2-q24",
   "lesson": "t8u2-l4",
   "level": 3,
   "q": "A digital archive shows 200 results for “fever” in 1918, and 90 for 1919. What should a careful reader consider?",
   "options": [
    {
     "t": "The word had disappeared from the language by 1919",
     "why": "One year is far too short for that."
    },
    {
     "t": "The archive has shown that illness fell by more than half",
     "why": "It counts recognized words, not sick people."
    },
    {
     "t": "The pages from 1919 may have been read less well",
     "ok": true,
     "why": "Then part of the difference comes from the machine, and not from history."
    },
    {
     "t": "Newspapers weren’t allowed to print the word any longer, because it had become too common",
     "why": "Nothing suggests this."
    }
   ]
  },
  {
   "id": "t8u2-q25",
   "lesson": "t8u2-l5",
   "level": 1,
   "q": "What is collation?",
   "options": [
    {
     "t": "The rules that decide which word comes first in a list",
     "ok": true,
     "why": "Each language has its own, and sometimes more than one."
    },
    {
     "t": "The work of collecting old books in a library",
     "why": "It’s about order, not about collecting."
    },
    {
     "t": "A program that removes marks from letters",
     "why": "Some programs do that, but it isn’t the meaning of the word."
    },
    {
     "t": "The number that each character has in Unicode",
     "why": "Those numbers don’t give a useful order for people."
    }
   ]
  },
  {
   "id": "t8u2-q26",
   "lesson": "t8u2-l5",
   "level": 1,
   "q": "What does normalization do before two texts are compared?",
   "options": [
    {
     "t": "It translates both into the same language",
     "why": "The words stay in their language."
    },
    {
     "t": "It makes both texts equally long",
     "why": "Length doesn’t matter."
    },
    {
     "t": "It brings both into the same stored form",
     "ok": true,
     "why": "Then é is equal to é, whichever way it was stored."
    },
    {
     "t": "It changes all the letters to capitals and removes the spaces",
     "why": "That’s another kind of cleaning."
    }
   ]
  },
  {
   "id": "t8u2-q27",
   "lesson": "t8u2-l5",
   "level": 2,
   "q": "A Swedish visitor looks for *Ö* at the end of your list and can’t find it. How is your list probably sorted?",
   "options": [
    {
     "t": "By the number of strokes in each letter",
     "why": "That’s a way to sort Chinese characters."
    },
    {
     "t": "Ö is sorted together with O",
     "ok": true,
     "why": "German and many other lists do it like this."
    },
    {
     "t": "In no order at all",
     "why": "It has an order, only not the Swedish one."
    },
    {
     "t": "The Swedish way, but somebody has removed all the words with this letter",
     "why": "The simplest reason is another sort order."
    }
   ]
  },
  {
   "id": "t8u2-q28",
   "lesson": "t8u2-l5",
   "level": 2,
   "q": "Your contacts show *Zoe* before *apple*. What did the program probably do?",
   "options": [
    {
     "t": "It sorted by how often you call people",
     "why": "Then the order would change with your calls."
    },
    {
     "t": "It used the Danish order",
     "why": "Danish doesn’t put Z before A."
    },
    {
     "t": "It put people before fruit, because names are more important than things",
     "why": "A simple program knows nothing about names or fruit."
    },
    {
     "t": "It sorted by the numbers of the characters",
     "ok": true,
     "why": "Capital letters have lower numbers than small ones."
    }
   ]
  },
  {
   "id": "t8u2-q29",
   "lesson": "t8u2-l5",
   "level": 3,
   "q": "A company joins its Danish and French customer lists. Each office wants “the correct order”. What’s the best solution?",
   "options": [
    {
     "t": "Keep one list, and sort it for each reader",
     "ok": true,
     "why": "The data stays the same. Only the view follows the reader’s language."
    },
    {
     "t": "Vote for one alphabet, and use it for everybody",
     "why": "Then one office will always search in the wrong place."
    },
    {
     "t": "Remove all the marks from the names",
     "why": "That damages the names and doesn’t solve the order."
    },
    {
     "t": "Keep two separate lists of customers",
     "why": "They’d soon have different contents."
    }
   ]
  },
  {
   "id": "t8u2-q30",
   "lesson": "t8u2-l5",
   "level": 3,
   "q": "In an old archive, a search for a Yorùbá name with its marks gives 4 results, and without them 31 different ones. What should a careful person do?",
   "options": [
    {
     "t": "Trust the 31, because more results are better",
     "why": "The four others would be lost."
    },
    {
     "t": "Trust the 4, because only correct spelling counts",
     "why": "Then 31 possible texts would be ignored."
    },
    {
     "t": "Look at both sets",
     "ok": true,
     "why": "People typed the name in different ways, so each search finds only a part."
    },
    {
     "t": "Report that the archive has 35 different people with this name",
     "why": "The results are pages, not people, and one person may appear in many."
    }
   ]
  },
  {
   "id": "t8u2-q31",
   "lesson": "t8u2-l6",
   "level": 1,
   "q": "What is a patronymic?",
   "options": [
    {
     "t": "A part of a name that is made from a parent’s name",
     "ok": true,
     "why": "In Iceland, *Gunnarsson* means the son of Gunnar."
    },
    {
     "t": "A family name that a whole family has used for centuries",
     "why": "It changes with each generation."
    },
    {
     "t": "A name that people use only on the internet",
     "why": "That’s a user name."
    },
    {
     "t": "A second given name that parents choose because they like it",
     "why": "That’s a middle name in some countries."
    }
   ]
  },
  {
   "id": "t8u2-q32",
   "lesson": "t8u2-l6",
   "level": 1,
   "q": "What does it mean if somebody has a single name?",
   "options": [
    {
     "t": "They haven’t told you their family name yet",
     "why": "There may be no family name to tell."
    },
    {
     "t": "They aren’t married",
     "why": "The word has nothing to do with marriage here."
    },
    {
     "t": "Their full name has one part",
     "ok": true,
     "why": "Nothing is missing. It’s common in some parts of Asia, for example."
    },
    {
     "t": "They use a stage name, as many singers and actors do",
     "why": "Some artists do that, but for most people it’s simply their name."
    }
   ]
  },
  {
   "id": "t8u2-q33",
   "lesson": "t8u2-l6",
   "level": 2,
   "q": "A form for a cooking class asks for a title, a first name, a middle initial and a last name. What’s the best change?",
   "options": [
    {
     "t": "Add more titles to the list, such as Dr., Prof., Rev. and Sir",
     "why": "The class doesn’t need any title."
    },
    {
     "t": "Ask for one name, and what to call the person",
     "ok": true,
     "why": "A cooking class needs nothing more."
    },
    {
     "t": "Make the middle initial required, so that the data is complete",
     "why": "Many people have none."
    },
    {
     "t": "Add a rule that names must have at least three letters",
     "why": "It would shut out people with short names."
    }
   ]
  },
  {
   "id": "t8u2-q34",
   "lesson": "t8u2-l6",
   "level": 2,
   "q": "An email from a shop begins “Dear Ms. María”. The customer is María José Carreño Quiñones. What went wrong?",
   "options": [
    {
     "t": "The customer typed her name in the wrong order",
     "why": "She typed it as it is."
    },
    {
     "t": "Spanish names can’t be used in emails",
     "why": "They can. Only the guess was bad."
    },
    {
     "t": "The email should have used her full name and address in each sentence",
     "why": "One correct greeting is enough."
    },
    {
     "t": "The program guessed which part to use",
     "ok": true,
     "why": "It split the name by itself. Asking “What should we call you?” would have been safer."
    }
   ]
  },
  {
   "id": "t8u2-q35",
   "lesson": "t8u2-l6",
   "level": 3,
   "q": "A manager says, “We need strict name rules, because of fraud.” What’s the best answer?",
   "options": [
    {
     "t": "Someone with a false name types an ordinary one, and the rules stop real people",
     "ok": true,
     "why": "The check hits the wrong group. Fraud needs other checks."
    },
    {
     "t": "Fraud never happens with online forms",
     "why": "It does. That’s why the argument needs a better answer."
    },
    {
     "t": "Then we should allow only names that are already in our database",
     "why": "New customers could never join."
    },
    {
     "t": "Strict rules are fine as long as the error message is polite",
     "why": "A polite message still sends the person away."
    }
   ]
  },
  {
   "id": "t8u2-q36",
   "lesson": "t8u2-l6",
   "level": 3,
   "q": "A new rule in one country says that names in new documents need two words. Your international course gets sign-ups from there. What should your form do?",
   "options": [
    {
     "t": "Require two words, since the law has decided it",
     "why": "The rule is about new documents in one country, not about your form."
    },
    {
     "t": "Ask people from that country to change their names first",
     "why": "A course can’t demand that."
    },
    {
     "t": "Still accept one name",
     "ok": true,
     "why": "Older documents and names go on, and other countries have other rules."
    },
    {
     "t": "Write the single name twice, so that both boxes are full",
     "why": "That creates a name which isn’t theirs."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "lang-input-method",
   "title": "Keyboard layouts and input methods",
   "aka": [
    "IME",
    "input method editor",
    "keyboard layout",
    "dead key",
    "candidate list",
    "typing Chinese and Japanese"
   ],
   "tags": [
    "languages",
    "typing",
    "computers"
   ],
   "summary": "How a few dozen keys write any script: layouts, marks, and software that lets you type a sound and choose.",
   "levels": {
    "starter": [
     "A key doesn’t send a letter. It sends its **place**, and the **layout** says which character belongs to that place. That’s why you can switch the same keyboard from English to Greek in the settings.",
     "Some letters have no key of their own. Then you have several ways:",
     {
      "list": [
       "Hold the letter down on a phone, and choose a relative of it.",
       "Press a **dead key** first: the mark waits for the next letter.",
       "Add the layout of the language."
      ]
     },
     "Some scripts have far more characters than any keyboard has keys. For these, there’s an **input method**: software that turns simple key presses into the script. In Japanese and Chinese, you usually type the sound of a word. A list opens, because many words sound the same. You choose one and confirm it.",
     "If something strange appears on a shared computer, look at the layout first. Somebody has probably switched it.",
     {
      "key": "Type, choose, confirm. The keys are few, and the software knows the rest."
     }
    ],
    "builder": [
     "**Set up a computer that several people share**",
     {
      "ol": [
       "List the languages that people really write there.",
       "Add a layout or an input method for each one. They’re usually free and already in the system.",
       "Show the current language on the screen, and write down how to switch.",
       "Set it back to one agreed layout after each session."
      ]
     },
     "**Which kind of input fits?**",
     {
      "table": [
       [
        "You want to write",
        "A good way"
       ],
       [
        "A language with a few extra letters",
        "Long press, dead key, or its own layout"
       ],
       [
        "Several languages with extra letters",
        "One shared layout, such as the free ones made for the languages of Nigeria or South Africa"
       ],
       [
        "Japanese",
        "Sound in Latin letters or kana, and then the list"
       ],
       [
        "Chinese",
        "Pinyin or another way by sound, or a method by shape"
       ],
       [
        "Korean",
        "Letter by letter. The blocks build themselves"
       ],
       [
        "Amharic",
        "Consonant and then vowel, which gives one sign"
       ]
      ]
     },
     "**Get better candidates.** Type whole words or phrases, and not single syllables. The software uses the neighbors to guess. Read the result once more before you send it, because a wrong word with the same sound is spelled correctly.",
     "**Think of privacy.** An input method can see all that you type. Use the one that came with the device, or one from a source that you trust. Look in the settings for cloud suggestions and for learned words, and clear them before you give a device away.",
     "**Passwords:** if one fails on a foreign computer, check the layout. Characters such as @, Z and Y may be somewhere else."
    ],
    "pro": [
     "**The history of the order.** Koichi and Motoko Yasuoka (2011) trace early typewriters to printing telegraphs, and to people who received Morse code. They reject the claim that QWERTY was meant to slow typists down. In economics, the layout became a textbook case of a standard that stays because everybody uses it. Stan Liebowitz and Stephen Margolis disputed that reading in *The Fable of the Keys* (1990).",
     "**Standards by committee.** France’s NF Z71-300 (2019) describes an improved AZERTY and the *bépo* layout. The authors of *AZERTY amélioré* (Communications of the ACM, 2021) call it the first national standard that was designed with the help of computer optimization. It’s voluntary, so shops decide what people get.",
     "**A layout alone isn’t enough.** The Turkish F layout, introduced in 1955 and later a national standard, is still used by a minority. In South Africa, the makers of one layout for all the country’s languages planned from the start how it would reach people.",
     "**Kana to kanji.** The Toshiba JW-10 (announced in 1978, delivered from 1979) had 54,000 ordinary words and 8,000 proper names in its dictionary. It ranked homophones by context and by how often each user had chosen them. The same two ideas are still at work, with neural models in place of simple counts.",
     "**Sound or shape.** The character 是 has the pinyin reading *shì* and the Cangjie code A-M-Y-O in Unicode’s Unihan database. Shape codes don’t depend on Mandarin, which matters to readers of other Chinese languages, such as Cantonese.",
     "**Handwriting.** Studies link much typing with trouble in writing characters by hand (64 participants, 2021). A review in *The China Quarterly* (2018) judged much of the usual evidence weak. Cause and effect aren’t settled."
    ]
   },
   "related": [
    "lang-word-prediction",
    "lang-collation",
    "lang-names"
   ],
   "read": [],
   "sources": [
    {
     "t": "Yasuoka and Yasuoka (2011), On the prehistory of QWERTY",
     "url": "https://doi.org/10.14989/139379"
    },
    {
     "t": "IPSJ Computer Museum, Toshiba JW-10",
     "url": "https://museum.ipsj.or.jp/en/computer/word/0049.html"
    },
    {
     "t": "AFNOR, French keyboard standard NF Z71-300",
     "url": "https://www.afnor.org/en/decryptions/electrical-technologies/french-keyboard-voluntary-standard/"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "lang-word-prediction",
   "title": "Word prediction and autocorrect",
   "aka": [
    "predictive text",
    "next-word suggestion",
    "n-gram",
    "autocomplete",
    "spell-checker"
   ],
   "tags": [
    "languages",
    "typing",
    "AI"
   ],
   "summary": "One helper guesses your next word, and the other guesses which word you meant. Both know only what they’ve seen.",
   "levels": {
    "starter": [
     "Your phone has two helpers above the keyboard, and they do different jobs.",
     "**Prediction** looks forward. It asks, “Which word usually comes next?” After *thank you very*, it offers *much*, because it has seen that so often.",
     "**Autocorrect** looks back. It asks, “Which word did you mean?” It compares what you typed with a list of known words. If a word isn’t on the list, it looks for one that is almost the same.",
     "That’s why your phone may change a correct name. The name isn’t wrong. It’s only missing from the list, and you can add it.",
     "Neither helper understands your message. So before you tap a suggestion, ask yourself whether it’s what *you* wanted to say. You can turn each of them off in the settings, or clear what they’ve learned.",
     {
      "key": "A red line says “not on my list”. It doesn’t say “wrong”."
     }
    ],
    "builder": [
     "**Try the method with a pencil.** Take ten short messages. For each word, write down which words follow it, and how often. Offer the most frequent one. That’s a model of word pairs, also called a bigram model, and it already works a little.",
     "**Four slips that autocorrect looks for**",
     {
      "list": [
       "one wrong letter: *livrary*",
       "one missing letter: *libary*",
       "one extra letter: *librrary*",
       "two neighbors changed: *lirbary*"
      ]
     },
     "Then it asks which known word is most common, and which keys are close to each other.",
     "**Make it work for you**",
     {
      "table": [
       [
        "Problem",
        "What to do"
       ],
       [
        "It changes a name or a dialect word",
        "Add the word to the personal dictionary"
       ],
       [
        "It suggests old or embarrassing words",
        "Clear the learned words"
       ],
       [
        "You mix two languages",
        "Turn on both keyboards, or switch before you write"
       ],
       [
        "Suggestions distract you",
        "Turn off prediction, and keep autocorrect"
       ],
       [
        "Typing hurts",
        "Keep prediction on, and try dictation as well"
       ]
      ]
     },
     "**In a group or an office,** add the names of all members to the shared dictionary. It takes a minute, and nobody has to see their name underlined in red.",
     "**What it does to texts.** In a 2020 study, picture captions written with suggestions were shorter and had fewer unexpected words. For a routine message, that may be fine. For a condolence letter or a poem, turn it off."
    ],
    "pro": [
     "**From counting to networks.** Markov (1913) counted 20,000 letters of *Eugene Onegin*. Shannon (1951) let people guess the next letter. Counts of word pairs and triples served for decades. Their weak point is that most possible sequences never appear in the training text. Neural models share information between similar words, and large language models carry the same next-word task much further.",
     "**Spelling.** Damerau (1964) covered one wrong, missing or extra letter and one swap. The number of such steps between two words is now called the Damerau–Levenshtein distance. A corrector combines it with how common each candidate is.",
     "**Languages differ.** Cotterell and colleagues (2018) used translated text in 21 languages, so that the content was the same. Texts in languages with complex inflection were harder to predict, with both counting and neural models. For Plains Cree, Lane, Harrigan and Arppe (2022) complete words part by part, with a grammar-based analyzer. The target was in the top ten for 64.9% of the queries. Hämäläinen, Rueter and Alnajjar (2026) combined small text collections with such analyzers for Erzya, Moksha, Komi-Zyrian, Livonian and Skolt Sámi.",
     "**Speed.** Palin and colleagues (2019) recorded 37,370 volunteers, with an average of 36.2 words per minute and 2.3% uncorrected errors. Autocorrect went together with faster typing, and choosing suggestions with slower typing. It’s a correlation in a group of volunteers.",
     "**Influence.** Jakesch and colleagues (2023, 1,506 participants) found that a helper with an opinion changed what people wrote, and what they said later in a survey.",
     "**Privacy.** In federated learning, described for a phone keyboard by Hard and colleagues at Google (2018), training happens on the phone, and only changes to the model leave it. That lowers a risk. Whether a certain keyboard works that way is in its privacy notice."
    ]
   },
   "related": [
    "lang-input-method",
    "it-tokens-and-embeddings",
    "lang-ocr"
   ],
   "read": [],
   "sources": [
    {
     "t": "Palin and others (2019), How do people type on mobile devices?",
     "url": "https://doi.org/10.1145/3338286.3340120"
    },
    {
     "t": "Cotterell and others (2018), Are all languages equally hard to language-model?",
     "url": "https://aclanthology.org/N18-2085/"
    },
    {
     "t": "Arnold, Chauncey and Gajos (2020), Predictive text encourages predictable writing",
     "url": "https://doi.org/10.1145/3377325.3377523"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "lang-ocr",
   "title": "Text recognition: print and handwriting",
   "aka": [
    "OCR",
    "optical character recognition",
    "HTR",
    "handwritten text recognition",
    "copy text from photo"
   ],
   "tags": [
    "languages",
    "libraries",
    "AI"
   ],
   "summary": "Turning a picture of words into text, measuring the mistakes, and using the result with care.",
   "levels": {
    "starter": [
     "A photo of a page is only light and dark dots. **Text recognition**, or **OCR**, turns the dots into characters that you can copy, search, enlarge or have read aloud.",
     "It works in steps: clean the picture, find the lines, recognize the characters, and compare with what’s likely in the language. A person should do the last step and check.",
     "Clean, modern print is easy. Handwriting, old paper, small marks and languages with few digital texts are harder.",
     "Typical mix-ups are *rn* and *m*, *1* and *l*, *0* and *O*. A wrong letter in a long word is easy to spot. A wrong digit isn’t, so look at **numbers, dates and names** first.",
     {
      "key": "Keep the picture. The machine’s text helps you to find things, and the page tells you what’s true."
     }
    ],
    "builder": [
     "**Get a better result from your phone**",
     {
      "list": [
       "Put the page flat, in even light, without your shadow.",
       "Hold the camera parallel to the page, and fill the picture.",
       "Choose the right language, if the app asks for it.",
       "Photograph columns one at a time."
      ]
     },
     "**Measure it.** Type 200 characters correctly by hand. Compare them with the machine’s version. Count wrong, missing and extra characters, and divide by 200. That’s the **character error rate**. For the word error rate, count the words with a mistake.",
     {
      "table": [
       [
        "Wrong part of the text",
        "What libraries called it",
        "A sensible way to use it"
       ],
       [
        "1 to 2%",
        "Good",
        "Read it, search it, and check numbers and names"
       ],
       [
        "2 to 10%",
        "Average",
        "Search with several spellings. Quote only from the picture"
       ],
       [
        "More than 10%",
        "Poor",
        "Treat it as a rough guide, or type the page again"
       ]
      ]
     },
     "The three groups were reported by the National Library of Australia in 2009, for old newspapers. They aren’t a standard. The libraries didn’t even agree on whether to count characters or words. The last column is only advice.",
     "**Search a machine-read archive:** try shorter pieces of a word, replace *m* with *rn*, add a date, and browse the pictures of the most likely days. If you find nothing, say what you searched for.",
     "**Publish with a label:** “This text was read by a machine and hasn’t been corrected. Please compare it with the picture.”",
     "**Private papers.** Some apps send the picture to a company. Don’t use them for other people’s letters, IDs or health papers without permission."
    ],
    "pro": [
     "**How it learns.** The network of LeCun and colleagues (1989) read handwritten zip code digits from the US Postal Service, from the picture to the answer. Modern systems read a whole line at once and combine shape with a language model. That model repairs damaged words, and it also replaces rare names with frequent ones.",
     "**Measuring.** The character error rate is the smallest number of insertions, deletions and substitutions, divided by the length of the correct text. It can be higher than 100% if the machine adds a lot. Rates can be compared only when the pages, the script and the rules for spaces and punctuation are the same.",
     "**Languages with little data.** Rijhwani, Anastasopoulos and Neubig (2020) made a test set of scanned books in three endangered languages. A correction model trained on few pages lowered the error rate by 34% on average, compared with the general system. Ignat and colleagues (2022) tested systems on 60 languages with few resources. They also asked how much quality is needed before the text helps a translation system.",
     "**Later steps.** Van Strien and colleagues (2020) compared several language tools on machine-read and corrected text. All suffered from OCR errors, and some were harmed much more than others. So a count of words over time can partly show changes in paper and print.",
     "**People in the loop.** reCAPTCHA (von Ahn and colleagues, 2008) used security checks to read words that machines had missed, with over 99% word accuracy. Its users were helping without always knowing it. Today’s correction projects usually ask volunteers openly, and give credit.",
     "**Rights.** That a book can be scanned doesn’t mean that its community wants it to become training data. Ask first."
    ]
   },
   "related": [
    "lang-word-prediction",
    "lang-collation",
    "it-neural-networks"
   ],
   "read": [],
   "sources": [
    {
     "t": "LeCun and others (1989), Handwritten zip code recognition",
     "url": "https://doi.org/10.1162/neco.1989.1.4.541"
    },
    {
     "t": "Rijhwani and others (2020), OCR post correction for endangered language texts",
     "url": "https://aclanthology.org/2020.emnlp-main.478/"
    },
    {
     "t": "van Strien and others (2020), Assessing the impact of OCR quality on downstream NLP tasks",
     "url": "https://doi.org/10.5220/0009169004840496"
    },
    {
     "t": "Holley (2009), How good can it get? Analysing and improving OCR accuracy, D-Lib Magazine",
     "url": "https://www.dlib.org/dlib/march09/holley/03holley.html"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "lang-collation",
   "title": "Sorting and searching in many languages",
   "aka": [
    "collation",
    "sort order",
    "alphabetical order",
    "normalization",
    "NFC",
    "word segmentation",
    "diacritics in search"
   ],
   "tags": [
    "languages",
    "search",
    "data"
   ],
   "summary": "Why each language sorts in its own way, why equal-looking words may not match, and how to search in spite of it.",
   "levels": {
    "starter": [
     "There’s no single alphabetical order. Swedish puts Å, Ä and Ö after Z. German puts Ä with A. Danish puts Ø after Z. In Slovak, CH is one letter after H. The rules for a language are called its **collation**.",
     "Scripts without an alphabet have an order as well. Chinese characters can be sorted by their sound or by the number of strokes.",
     "Searching has traps, too. The letter é can be stored as one character or as *e* plus an accent. Both look the same, but a careless program thinks that they’re different. The cure is called **normalization**: bring both into the same form first.",
     "If a search finds nothing, try again without the marks, with the marks, and with only the first half of the word. *No results* doesn’t mean that it isn’t there.",
     {
      "key": "If a name isn’t where you look, the list may follow another language’s rules."
     }
    ],
    "builder": [
     "**In a spreadsheet or a list**",
     {
      "list": [
       "Look for a language or *locale* setting. It decides the sort order.",
       "Sort a small test first: *Zon, Ärta, Apa, Örn, Ål, Olja*. Swedish gives *Apa, Olja, Zon, Ål, Ärta, Örn*, and German gives *Ål, Apa, Ärta, Olja, Örn, Zon*.",
       "Write above the list which order you’ve used, if readers come from several countries.",
       "Sort for the **reader**, and leave the data as it is."
      ]
     },
     "**Two entries look equal, and the computer says that they’re different.** Three common reasons: a hidden space, another stored form of a marked letter, or a letter from another script that looks the same. Type the word again by hand in a test cell, and compare.",
     {
      "table": [
       [
        "The language",
        "What makes searching harder"
       ],
       [
        "Thai, Lao, Khmer",
        "No spaces between words"
       ],
       [
        "Arabic",
        "Small words are joined to the next word"
       ],
       [
        "Finnish, Turkish",
        "Many endings on one word"
       ],
       [
        "Yorùbá, Vietnamese",
        "Marks that people may leave out when they type"
       ],
       [
        "Turkish",
        "i and ı are two letters, each with its own capital"
       ]
      ]
     },
     "**If you choose a search tool for a library or a shop,** test it with real names and titles in your visitors’ languages: with marks, without them, with an ending, and with a small typing mistake. A good tool finds all of them, and shows the exact match first."
    ],
    "pro": [
     "**The standard.** The Unicode Collation Algorithm (UTS #10, version 18.0.0 of August 2026) compares texts in levels: basic letters, then marks, then capitals. A default table covers all characters, and CLDR adds the changes for each language. *role*, *rôle* and *roles* shows the levels: the extra letter counts for more than the accent.",
     "**More than one order.** German has a dictionary order and a phone book order, where *ö* counts as *oe*. The Academy’s Spanish dictionary sorted *ch* and *ll* separately up to its 1992 edition, and CLDR still offers that as a traditional order. A database that upgrades its collation tables has to rebuild its indexes, or it may fail to find entries.",
     "**Four forms.** Normalization has the forms NFC, NFD, NFKC and NFKD. Unicode’s FAQ recommends NFC for general text. NFKC and NFKD also remove other differences and lose information, so they’re for special jobs, such as identifiers.",
     "**The Yorùbá case.** Letters with a dot below and a tone mark have no single-character form, so even NFC keeps them as a sequence, such as U+1EB9 plus U+0301 for ẹ́. Normalization forms are stable by policy: they don’t change for existing text. Túbòsún (2026) argues that this rule stands in the way of a simple repair, and asks for four new characters. A preprint states the author’s case. It isn’t a decision of the Unicode Consortium.",
     "**Capitals.** Turkish and Azerbaijani map *i* to İ (U+0130) and I to ı (U+0131). Code that changes case without knowing the language breaks words, file names and logins.",
     "**Loose or strict?** Ignoring marks finds more, and mixes different words. Good systems search loosely and rank exact matches first."
    ]
   },
   "related": [
    "lang-input-method",
    "lang-ocr",
    "sort-filter"
   ],
   "read": [],
   "sources": [
    {
     "t": "Unicode, UTS #10: Unicode Collation Algorithm",
     "url": "https://www.unicode.org/reports/tr10/"
    },
    {
     "t": "Unicode, FAQ: Normalization",
     "url": "https://www.unicode.org/faq/normalization.html"
    },
    {
     "t": "W3C, Approaches to line breaking",
     "url": "https://www.w3.org/International/articles/typography/linebreak.en.html"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "lang-names",
   "title": "People’s names in forms and databases",
   "aka": [
    "personal names",
    "mononym",
    "single name",
    "patronymic",
    "name field",
    "invalid name"
   ],
   "tags": [
    "languages",
    "forms",
    "data"
   ],
   "summary": "How names differ, which rules turn real people away, and a name field that fits almost everybody.",
   "levels": {
    "starter": [
     "Many forms ask for a first name and a last name. Many people don’t have exactly that.",
     {
      "list": [
       "Some have **one name** only.",
       "Some have two family names, or four.",
       "Some write the family name first.",
       "Some have a **patronymic**, made from a parent’s name, and no family name.",
       "Many names contain marks, spaces, hyphens, apostrophes, or just one letter."
      ]
     },
     "When a form says “invalid name”, the form has reached its limit. The name is fine.",
     "If you make a form, ask for **one full name**, with plenty of room. If you want to greet people, ask a second question: “What should we call you?” Then nobody has to guess.",
     "If you’re filling in a form that doesn’t fit, tell the people who run it, if you have the energy. Limits have been changed because somebody asked. Hawaii made more room on its ID cards in 2013 after one woman’s complaint.",
     {
      "key": "A name is what a person says it is."
     }
    ],
    "builder": [
     "**A name field in five decisions**",
     {
      "ol": [
       "**Do we need the name?** For a survey or a visit, perhaps not.",
       "**One field or more?** Start with one. Split only if a law, an airline or a sorted list needs the parts, and say which part goes where: *family name*, *given names*. Avoid *first* and *last*.",
       "**Which characters?** Accept letters of all scripts that your system can store, with marks, spaces, hyphens and apostrophes.",
       "**Which length?** Allow at least 100 characters. If something must be printed on a small card, let the person decide how to shorten it.",
       "**What if it’s unusual?** Show a gentle question, such as “Is this right?”, and never a wall."
      ]
     },
     {
      "table": [
       [
        "Old message",
        "Better message"
       ],
       [
        "Invalid name",
        "Please write your name"
       ],
       [
        "Last name required",
        "If you have only one name, leave this empty"
       ],
       [
        "Name too long",
        "Our card has room for 40 characters. How should we shorten your name?"
       ],
       [
        "Illegal character",
        "Our printer can’t show ẹ yet. We’re sorry. May we write e?"
       ]
      ]
     },
     "**Test it with real shapes of names:** one word, one letter, thirty letters, two family names, an apostrophe, a mark, a script that isn’t yours. Then print a card, send an email and sort the list, because names often break after the form.",
     "**Don’t repair names automatically.** Changing capitals or removing marks can’t be undone.",
     "For the other parts of a good form, see the lesson *Forms* in the design track."
    ],
    "pro": [
     "**The W3C article** (2011) is still the usual starting point. It recommends asking whether you need separate fields. It says that you shouldn’t require a family name, and shouldn’t take a single letter for an initial. It also says to keep the capitals as they were typed. It reports that forced fields fill up with entries such as “.”.",
     "**Two scripts.** For international services, store the name in its own script and, if it’s needed, a version in Latin letters, each in its own field. Japanese names also need a field for the reading, because the characters don’t show it and lists are sorted by it. The machine-readable lines of a passport hold only A to Z, so a ticket and a passport may differ from the everyday spelling.",
     "**Law, in the EU.** The GDPR asks for accurate data (Article 5) and gives a right to correction (Article 16). In a note of April 2019, the Irish authority weighed the purpose of the data and whether other details identify the person. It also pointed to a European Court of Human Rights decision, *Šiškins and Šiškina v. Latvia* (2001), in which missing marks in certain documents weren’t a violation. In October 2019, the Court of Appeal of Brussels was stricter with a bank (case 2019/AR/1006, in Dutch). As a law firm sums it up, the limits of a computer system were no excuse for writing a customer’s name without its marks. So the result can depend on the country and the purpose. This is general information, not legal advice.",
     "**Rules for new names.** Indonesia’s Regulation 73 of 2022 asks for at least two words and at most 60 characters in new population documents, without digits or punctuation. In May 2022, the authority called the two words a recommendation. In July 2025, it said that officials may refuse names that don’t follow the rules. Other countries keep lists of approved names or letters. Such rules bind the registry. They don’t describe the people who will use your form.",
     "**Matching records.** One person may appear as *María José Carreño Quiñones*, *Maria Carreno* and *Quinones, M. J.* Compare with several fields, such as a date of birth. Never decide something important by the name alone."
    ]
   },
   "related": [
    "html-forms",
    "lang-collation",
    "lang-input-method"
   ],
   "read": [],
   "sources": [
    {
     "t": "W3C, Personal names around the world",
     "url": "https://www.w3.org/International/questions/qa-personal-names"
    },
    {
     "t": "Data Protection Commission, Ireland (2019), Right to rectification complaints",
     "url": "https://dataprotection.ie/en/dpc-guidance/blogs/examination-right-rectification-complaints"
    }
   ],
   "checked": "2026-12"
  }
 ],
 "terms": [
  {
   "id": "lang-keyboard-layout",
   "term": "Keyboard layout",
   "def": "The list that says which character each key gives. You can change it in the settings without changing the keys.",
   "codex": "lang-input-method"
  },
  {
   "id": "lang-diacritic",
   "term": "Diacritic",
   "def": "A mark on, under or through a letter, such as the dot in ẹ or the line in ł. It often makes a different letter or a different word.",
   "codex": "lang-input-method"
  },
  {
   "id": "lang-dead-key",
   "term": "Dead key",
   "def": "A key for a mark. Nothing appears when you press it, because it waits for the next letter.",
   "codex": "lang-input-method"
  },
  {
   "id": "lang-input-method",
   "term": "Input method",
   "def": "Software that turns simple key presses into the characters of a script, often with a list to choose from. Also called an IME.",
   "codex": "lang-input-method"
  },
  {
   "id": "lang-homophone",
   "term": "Homophone",
   "def": "A word that sounds the same as another one but is written differently or means something else, such as *write* and *right*.",
   "codex": "lang-input-method"
  },
  {
   "id": "lang-candidate-list",
   "term": "Candidate list",
   "def": "The choices that an input method offers for the sound or shape that you’ve typed.",
   "codex": "lang-input-method"
  },
  {
   "id": "lang-word-prediction",
   "term": "Word prediction",
   "def": "A function that offers likely next words while you type. It learns from what usually follows.",
   "codex": "lang-word-prediction"
  },
  {
   "id": "lang-ngram",
   "term": "N-gram",
   "def": "A run of two, three or more words or letters that is counted, so that a program can guess what comes next.",
   "codex": "lang-word-prediction"
  },
  {
   "id": "lang-inflection",
   "term": "Inflection",
   "def": "A change in the form of a word for grammar, such as *house* and *houses*. Some languages have a very large number of forms for each word.",
   "codex": "lang-word-prediction"
  },
  {
   "id": "lang-ocr",
   "term": "OCR (text recognition)",
   "def": "Turning a picture of printed text into characters that a computer can search. For handwriting, people also say HTR.",
   "codex": "lang-ocr"
  },
  {
   "id": "lang-character-error-rate",
   "term": "Character error rate",
   "def": "Wrong, missing and extra characters, divided by the number of characters in the correct text.",
   "codex": "lang-ocr"
  },
  {
   "id": "lang-collation",
   "term": "Collation (sort order)",
   "def": "The rules that decide which word comes first in a list. They differ from language to language.",
   "codex": "lang-collation"
  },
  {
   "id": "lang-normalization",
   "term": "Normalization (of text)",
   "def": "Bringing text into one agreed stored form, so that an é made in two different ways counts as the same letter.",
   "codex": "lang-collation"
  },
  {
   "id": "lang-word-segmentation",
   "term": "Word segmentation",
   "def": "Finding where words begin and end in a text that is written without spaces between them.",
   "codex": "lang-collation"
  },
  {
   "id": "lang-single-name",
   "term": "Single name (mononym)",
   "def": "A full name that has only one part. Nothing is missing.",
   "codex": "lang-names"
  },
  {
   "id": "lang-patronymic",
   "term": "Patronymic",
   "def": "A part of a name that is made from a parent’s name, such as *Gunnarsson*, the son of Gunnar.",
   "codex": "lang-names"
  }
 ]
});
