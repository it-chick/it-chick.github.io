/* Languages and Computers · Unit 1 · Writing Systems Meet the Machine */
ICA.addUnit({
 "id": "t8u1",
 "track": "t8",
 "n": 1,
 "title": "Writing Systems Meet the Machine",
 "icon": "🔤",
 "blurb": "Every letter on your screen is a number that people agreed on. See how the world’s scripts got their numbers, why text sometimes turns into nonsense or empty boxes, and who decides which character comes next.",
 "goals": [
  "Explain how a computer stores letters, and what Unicode and UTF-8 do",
  "Read the signs of garbled text and empty boxes, and choose the right repair",
  "Label a text with its language, so that shared characters appear in the right shape",
  "Describe what a screen does with text that runs right to left, joins its letters or has no spaces",
  "Say how a new script or emoji gets onto the list, and who has a vote"
 ],
 "read": [],
 "checkpoint": [
  "t8u1-q02",
  "t8u1-q04",
  "t8u1-q05",
  "t8u1-q08",
  "t8u1-q10",
  "t8u1-q11",
  "t8u1-q15",
  "t8u1-q17",
  "t8u1-q21",
  "t8u1-q23",
  "t8u1-q27",
  "t8u1-q30"
 ],
 "cpBank": [
  {
   "id": "t8u1-cp01",
   "lesson": "t8u1-l1",
   "level": 1,
   "q": "What is UTF-8?",
   "options": [
    {
     "t": "A font with the letters of all languages",
     "why": "UTF-8 is a way to store text, so it doesn’t contain any drawings of letters."
    },
    {
     "t": "The company that looks after Unicode",
     "why": "A nonprofit organization, the Unicode Consortium, looks after Unicode."
    },
    {
     "t": "A way to save Unicode numbers as bytes",
     "ok": true,
     "why": "UTF-8 stores each character as one to four bytes."
    },
    {
     "t": "An older list with 128 letters and signs",
     "why": "The older list with 128 letters and signs is ASCII. It’s a part of UTF-8."
    }
   ]
  },
  {
   "id": "t8u1-cp02",
   "lesson": "t8u1-l2",
   "level": 1,
   "q": "What does the sign � tell you?",
   "options": [
    {
     "t": "A program couldn’t make sense of the bytes here",
     "ok": true,
     "why": "The sign marks the place, so that you know something was there."
    },
    {
     "t": "The writer wasn’t sure about a word",
     "why": "If writers aren’t sure about a word, they use an ordinary question mark."
    },
    {
     "t": "The character is too new for your phone",
     "why": "If your phone doesn’t have the character yet, you’d usually see a box."
    },
    {
     "t": "The text is protected by its author and can’t be copied",
     "why": "The sign � has nothing to do with an author’s rights."
    }
   ]
  },
  {
   "id": "t8u1-cp03",
   "lesson": "t8u1-l4",
   "level": 1,
   "q": "Which of these scripts is written without spaces between the words?",
   "options": [
    {
     "t": "Hebrew",
     "why": "Hebrew has spaces between words."
    },
    {
     "t": "Hindi (Devanagari)",
     "why": "Hindi has spaces, and a line along the top of each word."
    },
    {
     "t": "Thai",
     "ok": true,
     "why": "In Thai, you only find spaces at the end of a phrase or a sentence."
    },
    {
     "t": "Arabic",
     "why": "Arabic has spaces, although some letters inside a word don’t join."
    }
   ]
  },
  {
   "id": "t8u1-cp04",
   "lesson": "t8u1-l5",
   "level": 1,
   "q": "Who has a full vote in the Unicode technical committee?",
   "options": [
    {
     "t": "Everybody who has proposed an emoji",
     "why": "Anybody may propose an emoji, but you don’t get a vote for that."
    },
    {
     "t": "The full members, which were all companies in July 2026",
     "ok": true,
     "why": "There were eight full members at that time, and all of them were companies."
    },
    {
     "t": "Every country in the world, with one vote each",
     "why": "Countries don’t have seats. A few public bodies are supporting members."
    },
    {
     "t": "The first three founders",
     "why": "The votes belong to members, not to the people who started Unicode."
    }
   ]
  },
  {
   "id": "t8u1-cp05",
   "lesson": "t8u1-l1",
   "level": 2,
   "q": "A message in English has 100 plain letters and one €. How many bytes does it need in UTF-8?",
   "options": [
    {
     "t": "101",
     "why": "You counted the € as one byte, but it takes more than that."
    },
    {
     "t": "102",
     "why": "Many European letters take two bytes, but the € takes three."
    },
    {
     "t": "202",
     "why": "You counted two bytes for each plain letter, but they only take one."
    },
    {
     "t": "103",
     "ok": true,
     "why": "The letters need 100 × 1 bytes and the € needs 3, so 100 + 3 = 103."
    }
   ]
  },
  {
   "id": "t8u1-cp06",
   "lesson": "t8u1-l2",
   "level": 2,
   "q": "A colleague sees boxes in your message, and you see the text. What do you suggest?",
   "options": [
    {
     "t": "To open the message with another encoding",
     "why": "If the encoding were wrong, your colleague would see wrong characters and not boxes."
    },
    {
     "t": "To open it on a newer or updated device",
     "ok": true,
     "why": "The characters have arrived, but your colleague’s device doesn’t have a font for them. A newer or updated one probably does."
    },
    {
     "t": "To reply, so that the text comes back",
     "why": "A reply might show you that the text is complete, but your colleague still can’t read it."
    },
    {
     "t": "To delete it, because the text is damaged",
     "why": "The text isn’t damaged. All of its characters are there."
    }
   ]
  },
  {
   "id": "t8u1-cp07",
   "lesson": "t8u1-l3",
   "level": 2,
   "q": "A Korean page needs a language label. Which is the best one?",
   "options": [
    {
     "t": "`kr`",
     "why": "`kr` is the label for Kanuri, a language in Africa."
    },
    {
     "t": "`ko-Hang-KR-Seoul`",
     "why": "This label is longer than it needs to be, and the last part isn’t registered."
    },
    {
     "t": "`ko`",
     "ok": true,
     "why": "`ko` is the code for Korean. A label should be as short as possible, and this page doesn’t need more."
    },
    {
     "t": "`korean`",
     "why": "Language labels are short codes, not English words."
    }
   ]
  },
  {
   "id": "t8u1-cp08",
   "lesson": "t8u1-l4",
   "level": 2,
   "q": "The Arabic pair lām and alif is drawn as one shape, لا. How many numbers are in memory?",
   "options": [
    {
     "t": "One, for the new shape",
     "why": "You see one shape, but it’s only a drawing. The memory holds letters."
    },
    {
     "t": "Two, one for each letter",
     "ok": true,
     "why": "Both letters are stored, and the font joins them when it draws the text."
    },
    {
     "t": "Four, one for each possible form",
     "why": "An Arabic letter can have several forms, but the forms aren’t stored."
    },
    {
     "t": "None, as it’s a picture",
     "why": "لا is text and not a picture, so you can search for it."
    }
   ]
  },
  {
   "id": "t8u1-cp09",
   "lesson": "t8u1-l3",
   "level": 3,
   "q": "A museum’s database has no field for the language of a title. It holds titles in Chinese and Japanese. What will happen on the screen?",
   "options": [
    {
     "t": "The titles in one of the languages will turn into question marks as soon as somebody saves them",
     "why": "All the characters have Unicode numbers, so nothing gets lost when somebody saves them."
    },
    {
     "t": "The database will translate them into one language",
     "why": "A database only stores the titles. It doesn’t translate them by itself."
    },
    {
     "t": "Every title is readable, but some shapes may look foreign to its readers",
     "ok": true,
     "why": "Without a language label, the device has to guess which font to use."
    },
    {
     "t": "Japanese titles will be sorted out as mistakes",
     "why": "The Japanese titles are written correctly, so there’s no mistake to find."
    }
   ]
  },
  {
   "id": "t8u1-cp10",
   "lesson": "t8u1-l4",
   "level": 3,
   "q": "An Arabic sentence with an exclamation mark is pasted into an English page. The mark appears at the right end. What’s the best repair?",
   "options": [
    {
     "t": "Tell the page that this sentence runs from right to left",
     "ok": true,
     "why": "An exclamation mark has no direction of its own, so it follows the direction that you set."
    },
    {
     "t": "Delete the mark and type it at the beginning",
     "why": "It looks right for the moment, but now the stored text is wrong."
    },
    {
     "t": "Turn all the letters of the sentence around",
     "why": "The letters are already stored in the correct order, so don’t change them."
    },
    {
     "t": "Use a larger font for the sentence",
     "why": "A larger font changes the size of the sentence, but not its direction."
    }
   ]
  },
  {
   "id": "t8u1-cp11",
   "lesson": "t8u1-l5",
   "level": 3,
   "q": "Which of these ideas has the best chance under the published guidelines?",
   "options": [
    {
     "t": "The logo of a well-loved charity",
     "why": "The guidelines don’t allow logos, not even for a charity."
    },
    {
     "t": "A simple object that also stands for a feeling, with strong search numbers",
     "ok": true,
     "why": "It helps an idea if it has several meanings and if you can prove that people would use it."
    },
    {
     "t": "A tenth kind of fish, because there are already nine, and this one is still missing",
     "why": "The guidelines count “X exists, so Y should too” against a proposal."
    },
    {
     "t": "The portrait of a president, for national holidays",
     "why": "The guidelines don’t allow emoji of particular people."
    }
   ]
  },
  {
   "id": "t8u1-cp12",
   "lesson": "t8u1-l2",
   "level": 3,
   "q": "A form has saved Greek names as “?????.” A colleague wants to open the file as UTF-8 to bring them back. What do you say?",
   "options": [
    {
     "t": "“Good idea. It worked with *cafÃ©*, so it will work here.”",
     "why": "With *cafÃ©*, the right bytes were still in the file. Here they aren’t."
    },
    {
     "t": "“First install a Greek font.”",
     "why": "The file has real question marks in it, so a Greek font would only draw nicer question marks."
    },
    {
     "t": "“Save it in the older format first.”",
     "why": "The Greek letters were never stored, so another format can’t bring them back."
    },
    {
     "t": "“It won’t help. The file holds real question marks now.”",
     "ok": true,
     "why": "The Greek letters are gone. Ask the people for their names again, and repair the form."
    }
   ]
  }
 ],
 "lessons": [
  {
   "id": "t8u1-l1",
   "read": [{"book":"unicook", "where":"Chapter 1, section 1.2 “Encoding”", "note":"The longer history: from telegraph codes to ASCII and Unicode. Written in 2018 for linguists."}],
   "title": "A number for every letter: from ASCII to Unicode",
   "minutes": 55,
   "goals": [
    "Explain how a computer keeps text as numbers",
    "Say why the first lists of letters were too short, and what replaced them",
    "Tell a character apart from its number, its bytes and its drawing",
    "Count roughly how much room a short text needs in different scripts"
   ],
   "hook": {
    "q": "You’re writing a text message, the kind that the phone network counts in parts. You have 150 characters of plain English. Then you add one 🙂. How many parts will the network count now?",
    "options": [
     "Still one",
     "Two",
     "Three"
    ],
    "answer": 2,
    "reveal": "**Three.** One part has room for 140 bytes. With a short list of common letters, that’s enough for 160 characters. The smiling face isn’t on that list, so the whole message changes to a larger one. Now each character needs more room, and a part holds only 70. (Chat apps count differently.) This lesson is about those lists."
   },
   "learn": [
    {
     "h": "Text is a row of numbers",
     "body": [
      {
       "lead": "A computer doesn’t store letters. It stores numbers, and a list says which number stands for which letter."
      },
      "One early list is still inside your phone. It’s called **[[lang-ascii|ASCII]]** (say *ASS-kee*), the American Standard Code for Information Interchange. An internet document from October 1969 prints the whole table. Capital A is 65, B is 66 and C is 67. Small a is 97. Even the space between two words has a number, 32.",
      {
       "ex": "H = 72   i = 105   ! = 33\nSo “Hi!” is stored as 72 105 33.",
       "label": "For example",
       "mono": true
      },
      "ASCII has 128 places, because it was built on seven [[bit|bits]], and seven bits can be set in 128 ways. ({{bits-bytes}} shows why.) Some places aren’t letters at all. Number 7 once rang a bell on the other person’s machine.",
      "The list has the 26 letters of English, ten digits and some signs. It has no é, no ñ, no ß. Greek, Arabic, Amharic, Hindi and Chinese are missing completely. The people who made it were solving a problem in the United States, and they had very little room."
     ]
    },
    {
     "h": "Everybody makes a list",
     "body": [
      "Computers spread, and people everywhere needed their own letters. A [[byte]] has eight bits, so it can count up to 256 different values. That left 128 free places after ASCII. Each region filled them in its own way.",
      "Look at what happened to number 233:",
      {
       "table": [
        [
         "List made for",
         "Number 233 means"
        ],
        [
         "Western Europe",
         "é"
        ],
        [
         "Cyrillic (an international list)",
         "щ"
        ],
        [
         "Cyrillic (used on many Windows computers)",
         "й"
        ],
        [
         "Greek",
         "ι"
        ],
        [
         "Hebrew",
         "י"
        ]
       ]
      },
      "Each list worked well at home. But a file carried only the numbers, and often nothing said which list to use. A French é could arrive in Sofia as щ. A text with French *and* Greek in it was a headache, because one list couldn’t hold both.",
      "For Chinese, 256 places were never enough. There, two bytes together stood for one character, again with several lists that didn’t match. In the end, there were hundreds of them worldwide."
     ]
    },
    {
     "h": "One list for everybody",
     "body": [
      "In 1988, Joe Becker of Xerox described a single list, worked out together with Lee Collins and Mark Davis. Its name was **[[unicode|Unicode]]**. It was meant to suggest three words: unique, unified, universal. Version 1.0 came out in October 1991.",
      "The idea is simple. Every [[lang-code-point|character gets one number]], and that number is the same in every country, on every device. The number is called a **code point**. People write it with U+ in front, and they count with 16 digits, 0 to 9 and then A to F. So é is U+00E9. That’s our old friend 233, written another way.",
      {
       "fig": "<svg viewBox=\"0 0 340 262\"><rect class=\"d-rose\" x=\"110\" y=\"8\" width=\"216\" height=\"46\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"14\" y=\"36\">A person</text><text x=\"124\" y=\"29\">é</text><text class=\"s\" x=\"124\" y=\"46\">one letter, as you know it</text><path class=\"d-ink\" d=\"M218 56 v14 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"110\" y=\"72\" width=\"216\" height=\"46\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"14\" y=\"100\">The list</text><text x=\"124\" y=\"93\">U+00E9</text><text class=\"s\" x=\"124\" y=\"110\">its number, the same everywhere</text><path class=\"d-ink\" d=\"M218 120 v14 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"110\" y=\"136\" width=\"216\" height=\"46\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"14\" y=\"164\">The file</text><text x=\"124\" y=\"157\">C3 A9</text><text class=\"s\" x=\"124\" y=\"174\">two bytes, ready to save or send</text><path class=\"d-ink\" d=\"M218 184 v14 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"110\" y=\"200\" width=\"216\" height=\"46\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"14\" y=\"228\">The font</text><text x=\"124\" y=\"221\">é <tspan font-family=\"serif\" dx=\"8\">é</tspan> <tspan font-family=\"monospace\" font-weight=\"700\" dx=\"8\">é</tspan></text><text class=\"s\" x=\"124\" y=\"238\">a drawing, different in each font</text></svg>",
       "alt": "Four boxes from top to bottom, joined by arrows. A person: the letter é. The list: U+00E9, its number, the same everywhere. The file: C3 A9, two bytes, ready to save or send. The font: é three times, a drawing, different in each font.",
       "cap": "One letter on its way through a computer. Only the second box is the work of Unicode’s list."
      },
      "Becker thought that 65,536 places would be enough for all the modern writing of the world. They weren’t. Today there’s room for 1,114,112. Version 18.0, from September 2026, fills 172,808 of those places. About 60% of the characters in use are Chinese characters, which are shared by several languages. That story comes in lesson 3."
     ]
    },
    {
     "h": "A number isn’t a picture",
     "body": [
      "The list says *which* character it is. It doesn’t say how the character looks. The drawing, called a **[[lang-glyph|glyph]]**, comes from a [[font]]. Your phone and your computer may draw the same number in two styles, and both are right.",
      "It works the other way too. These three look like one letter:",
      {
       "ex": "A   U+0041   Latin\nΑ   U+0391   Greek\nА   U+0410   Cyrillic",
       "label": "Same look, three characters",
       "mono": true
      },
      "Why keep them apart? Think of small letters. The small form of Latin A is a, but the small form of Greek Α is α. A computer that changes capitals to small letters has to know which one it has. Search needs to know it as well.",
      "But Unicode doesn’t have an “English A” and a separate “Spanish A.” It lists the characters of *scripts*, and not of languages. One set of Latin letters serves thousands of languages, from Vietnamese to Swahili."
     ]
    },
    {
     "h": "From number to bytes",
     "body": [
      "A number still has to be saved. The way that numbers become bytes is called an [[text-encoding|encoding]]. The one that you meet almost everywhere is **[[utf-8|UTF-8]]**. Ken Thompson worked it out in September 1992, with ideas from Rob Pike. It gives each character between one and four bytes.",
      {
       "table": [
        [
         "Characters",
         "Bytes for each",
         "For example"
        ],
        [
         "The 128 of ASCII",
         "1",
         "A, 7, !"
        ],
        [
         "Most other letters of Europe, and Hebrew and Arabic",
         "2",
         "é, щ, א"
        ],
        [
         "Most scripts of India, Thai, Ethiopic, Chinese, Japanese, Korean, and some signs",
         "3",
         "ह, 図, €"
        ],
        [
         "Most emoji, rare characters and some newer scripts",
         "4",
         "🙂"
        ]
       ]
      },
      "The first row is the reason for its success. A plain ASCII file from 1970 is already correct UTF-8, byte for byte. Nobody had to convert it.",
      "It also means that the same number of characters can need different amounts of room. *Library* has 7 characters and needs 7 bytes. *Библиотека*, the Russian word, has 10 characters and needs 20 bytes. 図書館, the Japanese one, has 3 characters and needs 9 bytes. Bytes don’t tell you how long a word is, or how much it says."
     ]
    },
    {
     "h": "Who came when, and who is still waiting",
     "body": [
      "By 1993, the list covered 23 scripts, among them Latin, Arabic, Devanagari (used for Hindi), Hebrew, Thai and Chinese characters. Others waited longer:",
      {
       "list": [
        "**1999:** Ethiopic, Khmer, Cherokee, Mongolian, and Braille patterns",
        "**2006:** N’Ko, made in 1949 for the Manding languages of West Africa",
        "**2009:** Javanese",
        "**2016:** Adlam, which two brothers in Guinea made for the Fulani language (also called Pular, Pulaar or Fulfulde), and Osage, which the Osage Nation in the United States worked out for its own language",
        "**2024:** Garay, published in 1961 for Wolof in Senegal"
       ]
      },
      "Until a script is on the list, people can’t send it as text. They can only send a photo of it, and nobody can search a photo as easily.",
      "The work goes on. The Script Encoding Initiative at the University of California, Berkeley, has helped more than 120 scripts since 2002. It says that over 150 are still missing. Some of them are ancient. Others are in use, such as Masaba, made around 1930 in Mali for the Bambara language. A few hundred people use it, and for some of them it’s the only script that they write.",
      {
       "key": "A script isn’t on the list because it’s “important.” It’s there because somebody described it carefully, and others checked the work. For many scripts, nobody has had the time or the money yet."
      }
     ]
    },
    {
     "h": "Your turn: be the computer",
     "body": [
      "The neighborhood library has a small screen at the door. This morning, it shows only numbers. You have the list: A is 65, and the capitals follow in order up to Z, 90. A space is 32.",
      {
       "ex": "79 80 69 78   84 73 76 76   57",
       "label": "The screen says",
       "mono": true
      },
      {
       "ol": [
        "Decode the message. One hint: the digits 0 to 9 have the numbers 48 to 57.",
        "The library wants to add *café* to its page. How many characters is that, and how many bytes in UTF-8?",
        "It also wants to show the word ไทย (*Thai*, in Thai). It has 3 characters. How many bytes?",
        "A colleague says, “UTF-8 is unfair, because Thai needs three times as much room.” What’s true in that, and what’s missing?"
       ]
      }
     ]
    },
    {
     "h": "Check Your turn, and mix-ups",
     "body": [
      {
       "ol": [
        "**OPEN TILL 9.** Did you get 57 right? It’s the *character* 9, and not the amount 57.",
        "**4 characters, 5 bytes.** The é needs two.",
        "**9 bytes,** three for each character.",
        "Each Thai character does need three bytes. But a page also has pictures, and one photo can take up more room than a whole book of text. So for a web page, the difference rarely matters. In a text message, or where people pay by size, it can."
       ]
      },
      {
       "h": "Mix-ups"
      },
      {
       "table": [
        [
         "Easy to think",
         "Closer to the facts"
        ],
        [
         "“Unicode is a font.”",
         "It’s a list of characters with numbers. Fonts draw them"
        ],
        [
         "“Unicode and UTF-8 are the same.”",
         "Unicode gives the number. UTF-8 is one way to save it"
        ],
        [
         "“One character is always one byte.”",
         "That’s true for ASCII only"
        ],
        [
         "“All the world’s scripts are in there now.”",
         "175 are, in version 18.0. More than 150 are waiting"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In a text message:** the counter can jump when you add an emoji or a letter such as ş.",
        "**On a sign-up form:** “Your name is too long,” although you count only a few letters. The form may be counting bytes.",
        "**In a web address or a file:** codes such as `%C3%A9`. Those are the two bytes of é."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-ascii",
        "lang-code-point",
        "lang-glyph",
        "unicode",
        "utf-8"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u1-l1-x1",
     "after": 0,
     "type": "number",
     "q": "In ASCII, A is 65, and the capital letters follow in order. Which number does G have?",
     "answer": 71,
     "tol": 0,
     "unit": "",
     "why": "A is 65, so B is 66, C is 67, D is 68, E is 69, F is 70 and G is 71. G is six steps after A.",
     "wrongs": [
      {
       "v": 72,
       "tol": 0,
       "why": "72 is H. G is the seventh letter, but it’s only six steps after A."
      },
      {
       "v": 7,
       "tol": 0,
       "why": "G is the seventh letter of the alphabet, but the capitals in the list start at 65."
      },
      {
       "v": 103,
       "tol": 0,
       "why": "103 is small g. Capitals and small letters have their own numbers."
      }
     ]
    },
    {
     "id": "t8u1-l1-x2",
     "after": 1,
     "type": "mcq",
     "q": "An old file from France arrives in Sofia. Every é has turned into щ. What happened to the file on its way?",
     "options": [
      {
       "t": "The numbers were damaged, so new letters appeared",
       "why": "If the numbers had been damaged, the result would be random. Here every é became the same letter."
      },
      {
       "t": "Someone translated the French letters into Bulgarian ones",
       "why": "щ isn’t a translation of é. The two letters have nothing to do with each other."
      },
      {
       "t": "Nothing: the same number was looked up in another list",
       "ok": true,
       "why": "Number 233 is é in one list and щ in another. The file is fine."
      },
      {
       "t": "The computer had no font for French, so it chose another letter",
       "why": "If a font is missing, you see an empty box and not a wrong letter."
      }
     ]
    },
    {
     "id": "t8u1-l1-x3",
     "after": 3,
     "type": "sort",
     "q": "Who decides this: Unicode’s list, or the font?",
     "buckets": [
      "Unicode’s list",
      "The font"
     ],
     "items": [
      {
       "t": "Greek Α and Latin A are two characters",
       "b": 0,
       "why": "Greek Α and Latin A look the same, but the list says that they’re two characters."
      },
      {
       "t": "The lines of the letter are thick",
       "b": 1,
       "why": "The font decides if a letter is drawn thick or thin."
      },
      {
       "t": "ह has the number U+0939",
       "b": 0,
       "why": "The list’s main job is to give each character a number."
      },
      {
       "t": "Zero has a small line through it",
       "b": 1,
       "why": "Many fonts for programmers draw zero like that, but it’s still the same zero."
      },
      {
       "t": "The small g has one loop or two",
       "b": 1,
       "why": "Both shapes are the same character, so the font can choose."
      },
      {
       "t": "Spanish and Swahili use the same letter m",
       "b": 0,
       "why": "The list has one Latin m for all the languages that write it."
      }
     ]
    },
    {
     "id": "t8u1-l1-x4",
     "after": 4,
     "type": "match",
     "q": "How many bytes does each character need in UTF-8?",
     "pairs": [
      [
       "k",
       "One",
       "The letter k is on the ASCII list, and those characters still need only one byte."
      ],
      [
       "ñ",
       "Two",
       "A Latin letter with a mark, like ñ, isn’t on the ASCII list, so it needs a second byte."
      ],
      [
       "館",
       "Three",
       "館 is a Chinese character, and most of those need three bytes."
      ],
      [
       "🙂",
       "Four",
       "Most emoji have high numbers, so they need the most bytes."
      ]
     ]
    },
    {
     "id": "t8u1-l1-x5",
     "after": 4,
     "type": "number",
     "q": "A sign says **Zoë 🙂** (three letters, a space and a face). How many bytes is that in UTF-8?",
     "answer": 9,
     "tol": 0,
     "unit": "bytes",
     "why": "Z is 1, o is 1, ë is 2, the space is 1 and 🙂 is 4. Together, that’s 9.",
     "wrongs": [
      {
       "v": 5,
       "tol": 0,
       "why": "You counted the characters. There are 5, but two of them need more than one byte."
      },
      {
       "v": 8,
       "tol": 0,
       "why": "Did you forget the space, or count ë as one byte?"
      },
      {
       "v": 6,
       "tol": 0,
       "why": "You counted ë as two, but the face needs four."
      }
     ]
    },
    {
     "id": "t8u1-l1-x6",
     "after": 5,
     "type": "order",
     "q": "Put these events in order, from the earliest to the latest.",
     "items": [
      {
       "t": "An internet document prints the ASCII table",
       "why": "The document was printed in 1969."
      },
      {
       "t": "Joe Becker proposes Unicode",
       "why": "Joe Becker proposed it in 1988. By then, there were many lists that didn’t match."
      },
      {
       "t": "Ken Thompson works out UTF-8",
       "why": "He worked it out in 1992, a year after the first version of Unicode."
      },
      {
       "t": "Cherokee and Ethiopic join the list",
       "why": "Cherokee and Ethiopic joined the list in 1999."
      },
      {
       "t": "Adlam joins the list",
       "why": "Adlam joined in 2016. Its two inventors were adults by then."
      }
     ]
    },
    {
     "id": "t8u1-l1-x7",
     "after": 3,
     "type": "explain",
     "q": "Somebody at the library asks, “Why does Unicode need three different A’s? They look the same!” Answer in two to four sentences.",
     "size": "2–4 sentences",
     "model": "Latin A, Greek Α and Cyrillic А look alike, but they belong to three scripts. Their small forms are different, for example a and α, so a computer has to know which one it has. Unicode lists characters, not drawings. That’s also why it has only one Latin A for English, Spanish and Swahili.",
     "points": [
      "Says that the letters belong to different scripts",
      "Gives a practical reason, such as small letters, sorting or search",
      "Separates the character from its drawing"
     ]
    }
   ],
   "apply": {
    "intro": "Look for the numbers behind your own text.",
    "tasks": [
     {
      "t": "Watch the counter",
      "how": [
       "Open the app for ordinary text messages (SMS). You don’t need to send anything.",
       "Write a long message in plain letters until a counter appears. Many phones show one only near the limit, and some never do.",
       "Add one emoji or a letter with a mark. What happens to the counter?",
       "No counter? Work it out: up to 160 characters in one part without special letters, up to 70 with them."
      ],
      "write": "Before: … characters, … part(s). I added … After: … What I think happened: …"
     },
     {
      "t": "My name in bytes",
      "how": [
       "Write your name, or a word that you like, in the script that you use for it.",
       "Use the table in “From number to bytes” to count its bytes. A letter that carries two marks, as in Vietnamese ế, needs three.",
       "Now write a word in another script that you see around you, and count again."
      ],
      "write": "My word: … Characters: … Bytes: … The other word: … Characters: … Bytes: …"
     }
    ],
    "proof": "One word that you’ve counted twice: in characters and in bytes."
   },
   "sources": [
    {
     "t": "Unicode Consortium (2026), The Unicode Standard, Version 18.0.0",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/"
    },
    {
     "t": "Cerf (1969), ASCII format for network interchange, RFC 20",
     "url": "https://www.rfc-editor.org/rfc/rfc20.txt"
    },
    {
     "t": "Becker (1988), Unicode 88",
     "url": "https://www.unicode.org/history/unicode88.pdf"
    },
    {
     "t": "Yergeau (2003), UTF-8, a transformation format of ISO 10646, RFC 3629",
     "url": "https://www.rfc-editor.org/rfc/rfc3629.txt"
    },
    {
     "t": "Wilde and Vaha-Sipila (2010), URI scheme for SMS, RFC 5724 (message lengths)",
     "url": "https://www.rfc-editor.org/rfc/rfc5724.txt"
    },
    {
     "t": "Unicode Consortium, Supported scripts, with the year of each",
     "url": "https://www.unicode.org/standard/supported.html"
    },
    {
     "t": "Script Encoding Initiative (2026), SEI in 2026",
     "url": "https://sei.berkeley.edu/2026/02/24/sei-in-2026/"
    }
   ]
  },
  {
   "id": "t8u1-l2",
   "read": [{"book":"r4ds", "where":"Chapter 14, section 14.6 “Non-English text”", "note":"See the part “Encoding”: a Spanish and a Japanese example, first garbled and then repaired. It uses the programming language R."}],
   "title": "When text turns to nonsense: garbled letters and empty boxes",
   "minutes": 55,
   "goals": [
    "Tell garbled letters, question marks and empty boxes apart",
    "Find the step where a text went wrong",
    "Rescue a garbled text without making it worse",
    "Explain why one country changed the way it stores its texts"
   ],
   "hook": {
    "q": "You send a friend a message in a script that you’ve just learned. The friend sees only this: □□□□. What has happened to your text?",
    "options": [
     "It was damaged on the way, so you have to send it again",
     "It arrived complete, and only the drawings are missing",
     "The friend’s phone deleted the letters that it didn’t know"
    ],
    "answer": 1,
    "reveal": "**It arrived complete.** Each box stands for a character that came through safely. The phone just has no font that can draw it. If your friend forwards the message to you, you’ll see your letters again. Garbled letters such as cafÃ© are a different problem, with a different repair."
   },
   "learn": [
    {
     "h": "One page, two phones",
     "body": [
      {
       "lead": "In 2019, two people in Myanmar could open the same web page and see two different things. On one phone it was clear. On the other, the letters were all jumbled."
      },
      "Neither phone was broken. The two phones followed two different agreements about what each number means. You’ll find out below how the country dealt with that.",
      "You’ve probably met a smaller version. An email says *donâ€™t*. A label says *KrakÃ³w*. A message from abroad is a row of boxes. It looks like damage, but it’s usually a misunderstanding between two programs. So the first question isn’t “How do I repair this?” It’s “Where did it go wrong?”"
     ]
    },
    {
     "h": "Four steps, four kinds of trouble",
     "body": [
      "Between two people, a text goes through four steps. Lesson 1 followed a healthy letter on this route. Now look at what can go wrong.",
      {
       "fig": "<svg viewBox=\"0 0 340 272\"><rect class=\"d-rose\" x=\"10\" y=\"8\" width=\"112\" height=\"52\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"22\" y=\"31\">1. Typed</text><text class=\"s\" x=\"136\" y=\"29\">Wrong key or keyboard</text><text x=\"136\" y=\"50\">cafe, not café</text><path class=\"d-ink\" d=\"M66 62 v14 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"10\" y=\"78\" width=\"112\" height=\"52\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"22\" y=\"101\">2. Saved</text><text class=\"s\" x=\"136\" y=\"99\">The list has no such letter</text><text x=\"136\" y=\"120\">caf?</text><path class=\"d-ink\" d=\"M66 132 v14 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"10\" y=\"148\" width=\"112\" height=\"52\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"22\" y=\"171\">3. Opened</text><text class=\"s\" x=\"136\" y=\"169\">Read with the wrong list</text><text x=\"136\" y=\"190\">cafÃ©</text><path class=\"d-ink\" d=\"M66 202 v14 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"10\" y=\"218\" width=\"112\" height=\"52\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"22\" y=\"241\">4. Drawn</text><text class=\"s\" x=\"136\" y=\"239\">No font has this letter</text><text x=\"136\" y=\"260\">caf</text><rect class=\"d-ink\" x=\"158\" y=\"247\" width=\"11\" height=\"14\" fill=\"none\" stroke-width=\"1.5\"/></svg>",
       "alt": "Four steps from top to bottom. 1, Typed: wrong key or keyboard, cafe without its accent. 2, Saved: the list has no such letter, caf and a question mark. 3, Opened: read with the wrong list, caf followed by Ã and a copyright sign. 4, Drawn: no font has this letter, caf and an empty box.",
       "cap": "The word café, and what each step can do to it"
      },
      "Steps 3 and 4 look bad, and they’re the harmless ones. The file still holds the right numbers. Step 2 looks like a small thing, only a question mark. But the letter was never saved. It’s gone."
     ]
    },
    {
     "h": "Read the signs",
     "body": [
      {
       "table": [
        [
         "You see",
         "Probable cause",
         "Is the text safe?"
        ],
        [
         "**More characters than there should be:** Ã©, â€™, ðŸ™‚",
         "UTF-8 text, opened with an old one-byte list",
         "Usually yes"
        ],
        [
         "**The right number of letters, but the wrong ones:** Ðóññêèé",
         "One old list opened as another",
         "Usually yes"
        ],
        [
         "**This sign:** �",
         "Bytes that make no sense in the list that was used",
         "Yes in the original, no in a copy that was saved afterward"
        ],
        [
         "**Question marks:** ?????",
         "Saved with a list that didn’t have these letters",
         "Often no"
        ],
        [
         "**Empty boxes:** □",
         "No font for these characters",
         "Yes"
        ],
        [
         "**Right letters, badly joined or in the wrong order**",
         "The app or the font can’t handle this script (lesson 4)",
         "Yes"
        ]
       ]
      },
      "The sign � has a name, the **[[lang-replacement-character|replacement character]]**. A program puts it where it couldn’t make sense of the bytes. It’s a polite way to say, “Something was here.”",
      "Boxes come in several styles. Some devices draw an empty one, and others put a question mark, a cross or the code of the character inside. Many people call them [[tofu]]."
     ]
    },
    {
     "h": "How one letter becomes two",
     "body": [
      "The best-known mess has a simple cause. In UTF-8, é takes two bytes, C3 and A9. An old list for Western Europe has one character for each byte. It reads C3 as Ã, and A9 as ©. So é becomes Ã©.",
      {
       "ex": "don’t → donâ€™t\nKraków → KrakÃ³w\n5 € → 5 â‚¬\n🙂 → ðŸ™‚",
       "label": "The same accident, four times",
       "mono": true
      },
      "The curly ’ has three bytes, so it turns into three signs. The face has four. That’s how you can recognize this kind of [[encoding-mojibake|garbled text]]. The plain letters are fine, and each special one has turned into a small group that often begins with Ã, â or ð.",
      "Why are the plain letters fine? You know it from lesson 1. The first 128 numbers mean the same in nearly all of these lists. An English writer may not notice the problem for years. A Polish or Russian one sees it at once."
     ]
    },
    {
     "h": "First aid",
     "body": [
      {
       "ol": [
        "**Don’t correct it by hand, and don’t save.** You could turn a wrong *view* into a wrong *file*.",
        "**Go back to the original:** the first file, the attachment or the page itself.",
        "**Open it again, and choose the list.** Look for a menu called “encoding,” “character set” or “file origin.” Try UTF-8 first.",
        "**Check a word that you know,** such as a name or a city. Look at a € or a ’ too.",
        "**Still wrong?** Ask the sender to save it again as UTF-8, or to send a PDF.",
        "**For the next time,** save as UTF-8 yourself, and say so."
       ]
      },
      "For a table that opens badly in a spreadsheet, {{csv-files}} has the exact steps. On a web page, the author has to repair it, by naming the right encoding in the page.",
      {
       "warn": "“Repair” websites ask you to paste the text. Never do that with a private letter or a customer list. The steps above work without them."
      }
     ]
    },
    {
     "h": "Boxes need a font, and time",
     "body": [
      "When a device meets a character that its font doesn’t have, it looks in its other fonts. This is called **[[lang-font-fallback|font fallback]]**. If none of them has the character, you get a box. Three things can help: a system update, a font for that script, or another app. Small phones may leave out rarer fonts to save room.",
      "For a new script, the wait can be long. Adlam was made for Fulani by two brothers in Guinea, who began when they were 14 and 10. It joined Unicode in 2016. Windows could show it from May 2019. In between, the characters existed, and on many screens they were boxes. Its first letter is 𞤀. If you see a box, your device is still waiting for that font. If you see a real letter, somebody has given you the font.",
      "Emoji show it too. The woman firefighter 👩‍🚒 is made of a woman, an invisible joining character and a fire engine. An older phone may show a woman and a fire engine side by side. The message is complete. Only the combined picture is missing."
     ]
    },
    {
     "h": "A country changes its code",
     "body": [
      "Back to Myanmar. Burmese has been in Unicode since 1999, but early phones and computers didn’t support it well. International sanctions had also kept many companies away. In 2006, a font called Zawgyi offered a way that worked, and most people used it.",
      "It had a hidden cost. Zawgyi used the *same numbers* as Unicode, with different meanings. No font could show both correctly. Search missed words, because one word could be written in several ways. And Zawgyi had no room for other languages of the country, such as Shan and Mon.",
      "By April 2019, the government’s ministries had changed over to Unicode. For everybody else, October 1 was set as the starting day. One large social network started to convert posts automatically. Even that wasn’t perfect, because a program can’t always tell which system a short message uses.",
      {
       "key": "A code works only as long as everybody means the same thing by it. The most used one isn’t always the one that serves everybody."
      }
     ]
    },
    {
     "h": "Your turn: the library’s inbox",
     "body": [
      "Five things went wrong at the neighborhood library this week. For each one, name the step (typed, saved, opened, drawn), and say whether the text is lost.",
      {
       "ol": [
        "A newsletter begins, “We canâ€™t open on Friday.”",
        "An old catalog file shows the subject *Ðóññêèé*. It should say *Русский* (Russian).",
        "Letters go out with the line “Dear ????? ??????.” The names on the sign-up form were written in Greek.",
        "The welcome screen at the door says hello in twelve languages. Two of them are rows of boxes.",
        "The Spanish page says *ano* where it should say *año* (year)."
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "**Opened.** The curly ’ has become three signs. The text is safe, so send it again with the right encoding.",
        "**Opened.** Seven letters became seven others, so one old list was read as another. Open the file again as a Cyrillic one, then save it as UTF-8.",
        "**Saved.** The form’s storage had no Greek letters. These names are lost, and somebody has to ask the people again. Then the form needs a repair, before the next person signs up.",
        "**Drawn.** The words are there. The screen needs a font or an update.",
        "**Typed.** No encoding problem at all: somebody didn’t have ñ on the keyboard. It matters, because *ano* is another word (*anus*)."
       ]
      }
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "list": [
        "**“The file is broken.”** Usually only the view is. Close it without saving, and open it another way.",
        "**“Boxes mean the wrong encoding.”** They mean a missing font. Changing the encoding won’t help.",
        "**“It works for me.”** Of course it does: your device has the font, and it guessed right. Test with somebody else’s phone.",
        "**“Let’s just leave out the accents.”** That changes people’s names and sometimes the meaning, as you’ve just seen."
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a package:** an address label with Ã in the street name.",
        "**In subtitles:** an old film file with strange signs where the accents should be.",
        "**In song or file names** that came from an old computer.",
        "**In a new emoji** that your friend can see and you can’t."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "encoding-mojibake",
        "lang-replacement-character",
        "tofu",
        "lang-font-fallback"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u1-l2-x1",
     "after": 2,
     "type": "match",
     "q": "Match each sign with its most probable cause.",
     "pairs": [
      [
       "Ã¼ in the place of ü",
       "UTF-8 text, opened with an old one-byte list",
       "One letter has turned into two, and the first one is Ã."
      ],
      [
       "□ in the place of a letter",
       "No font has a drawing for it",
       "The character’s number arrived, but the device has no picture for it."
      ],
      [
       "? in the place of each letter",
       "Saved with a list that lacked these letters",
       "The program couldn’t save these letters, so it wrote question marks instead."
      ],
      [
       "n in the place of ñ",
       "Typed that way by a person",
       "No program would remove a mark so neatly. The person who typed it probably didn’t have the ñ key."
      ]
     ]
    },
    {
     "id": "t8u1-l2-x2",
     "after": 3,
     "type": "number",
     "q": "The word *naïve* has 5 letters. It’s saved in UTF-8, and then opened with an old list that has one character for each byte. How many characters does the reader see?",
     "answer": 6,
     "tol": 0,
     "unit": "characters",
     "why": "The four plain letters stay as they are. The ï has two bytes, so it becomes two characters: naÃ¯ve.",
     "wrongs": [
      {
       "v": 5,
       "tol": 0,
       "why": "The correct word has 5 letters. But the ï has two bytes, and here each byte becomes a character."
      },
      {
       "v": 10,
       "tol": 0,
       "why": "You counted two bytes for every letter. Only ï takes two, and the plain letters take one each."
      },
      {
       "v": 7,
       "tol": 0,
       "why": "You counted three bytes for the ï, but it only has two."
      }
     ]
    },
    {
     "id": "t8u1-l2-x3",
     "after": 3,
     "type": "spot",
     "q": "This message came from the library. Tap the places that were *opened with the wrong list*. Leave ordinary spelling mistakes alone.",
     "ask": "Tap each garbled place.",
     "parts": [
      "Dear reader, ",
      {
       "t": "your book has arrived",
       "flag": false,
       "why": "These words have only plain letters, and nothing is wrong with them."
      },
      ". ",
      {
       "t": "Itâ€™s",
       "flag": true,
       "why": "The curly ’ has three bytes, and each one turned into a separate sign."
      },
      " waiting at the desk in ",
      {
       "t": "the cafÃ©",
       "flag": true,
       "why": "The é has two bytes, and they turned into Ã and ©."
      },
      ". You will ",
      {
       "t": "recieve",
       "flag": false,
       "why": "A person typed this spelling mistake. The word should be *receive*."
      },
      " a second book from ",
      {
       "t": "KrakÃ³w",
       "flag": true,
       "why": "The ó has two bytes, and they turned into Ã and ³."
      },
      " in ",
      {
       "t": "Febuary",
       "flag": false,
       "why": "This is a spelling mistake too (February). All its letters are plain, so the wrong list couldn’t change them."
      },
      "."
     ]
    },
    {
     "id": "t8u1-l2-x4",
     "after": 4,
     "type": "order",
     "q": "A colleague has opened a list of names, and many are garbled. Put the steps in a safe order.",
     "items": [
      {
       "t": "Close the file without saving",
       "why": "If you save the file now, you could damage it. Close it first, so that the numbers in it stay as they are."
      },
      {
       "t": "Find the original file from the sender",
       "why": "The sender’s original is the cleanest copy that you can get."
      },
      {
       "t": "Open it again, and choose UTF-8",
       "why": "Most newer files use UTF-8, so try it first."
      },
      {
       "t": "Check a few names that you know",
       "why": "When you look at a name you know, you can see at once if you chose the right encoding."
      },
      {
       "t": "Save a clean copy for your colleague",
       "why": "Save only now, when you know that the text is right."
      }
     ]
    },
    {
     "id": "t8u1-l2-x5",
     "after": 5,
     "type": "mcq",
     "q": "A teacher sends a word in Adlam to a class. Half of the students see boxes. What’s the best first step?",
     "options": [
      {
       "t": "Send the word again, more slowly, letter by letter",
       "why": "The word did arrive. If you send it again, the students get the same boxes."
      },
      {
       "t": "Tell the students to change the encoding of the message",
       "why": "The numbers in the message are right, so changing the encoding won’t remove the boxes."
      },
      {
       "t": "Update these phones, or install a font for Adlam",
       "ok": true,
       "why": "The characters are in the message. The phones just don’t have the drawings for them yet."
      },
      {
       "t": "Replace the script with one that every phone already has",
       "why": "The language would lose its own script, and you can solve the problem with a font."
      }
     ]
    },
    {
     "id": "t8u1-l2-x6",
     "after": 6,
     "type": "mcq",
     "q": "In Myanmar, why couldn’t one clever font show both Zawgyi and Unicode text?",
     "options": [
      {
       "t": "The same number meant different things in the two systems",
       "ok": true,
       "why": "A font only sees the numbers. It can’t know which of the two meanings the writer had in mind."
      },
      {
       "t": "The Burmese script has too many letters for one font",
       "why": "The number of letters can’t be the reason, because fonts for Chinese hold many thousands of characters."
      },
      {
       "t": "The two systems were made for two different languages",
       "why": "Both systems were used for Burmese. Only Unicode also works for Shan, Mon and other languages."
      },
      {
       "t": "Fonts were forbidden on phones until October 2019",
       "why": "Nobody forbade fonts. October 2019 was when the country officially changed to Unicode."
      }
     ]
    },
    {
     "id": "t8u1-l2-x7",
     "after": 2,
     "type": "explain",
     "q": "A colleague says, “Boxes, question marks, strange letters: it’s all the same mess.” Explain the difference in three or four sentences.",
     "size": "3–4 sentences",
     "model": "Boxes mean that the text arrived and the font is missing, so an update or another device shows it. Strange letters such as Ã© mean that the file was read with the wrong list, so I open it again as UTF-8. Question marks can be the worst case. The letters may never have been saved, and then somebody has to type them again.",
     "points": [
      "Links boxes to a missing font",
      "Links strange letters to reading with the wrong list",
      "Says that question marks can mean lost text",
      "Names at least one fitting repair"
     ]
    }
   ],
   "apply": {
    "intro": "Go on a small hunt, and make one habit.",
    "tasks": [
     {
      "t": "Find one garbled text",
      "how": [
       "Look through old emails, song titles, subtitles, labels or receipts for Ã, �, ? or □.",
       "Use the table “Read the signs.” Which step went wrong?",
       "Nothing to find? Take *Zoë’s café* and write what it would look like after the accident in “How one letter becomes two.” In the old list, ë becomes Ã«."
      ],
      "write": "I found: … It should say: … The step: … Lost or safe: … My repair: …"
     },
     {
      "t": "A note for the sender",
      "how": [
       "Write two friendly sentences to somebody whose text arrived garbled.",
       "Say what you see, and what you’d like them to do. Leave out blame and technical words that they don’t need."
      ],
      "write": "Hello! Your message arrived, but … Could you please …?"
     }
    ],
    "proof": "One garbled text with its cause, or a kind note that you can really send."
   },
   "sources": [
    {
     "t": "Unicode Consortium, Display problems?",
     "url": "https://www.unicode.org/help/display_problems.html"
    },
    {
     "t": "W3C, Character encodings for beginners",
     "url": "https://www.w3.org/International/questions/qa-what-is-encoding"
    },
    {
     "t": "Unicode Consortium, Frequently asked questions: Myanmar scripts and languages",
     "url": "https://www.unicode.org/faq/myanmar.html"
    },
    {
     "t": "Global Voices (2019), Unified under one font system as Myanmar prepares to migrate from Zawgyi to Unicode",
     "url": "https://globalvoices.org/2019/09/04/unified-under-one-font-system-as-myanmar-prepares-to-migrate-from-zawgyi-to-unicode/"
    },
    {
     "t": "Facebook Engineering (2019), Integrating autoconversion: Facebook’s path from Zawgyi to Unicode",
     "url": "https://engineering.fb.com/2019/09/26/android/unicode-font-converter/"
    },
    {
     "t": "Barry and Barry (2023), Adlam, talk at the Unicode Technology Workshop",
     "url": "https://unicode.org/events/utw/2023/talks/adlam/"
    },
    {
     "t": "Microsoft, Adlam: can an alphabet save a culture? (a company page)",
     "url": "https://unlocked.microsoft.com/adlam-can-an-alphabet-save-a-culture/"
    }
   ]
  },
  {
   "id": "t8u1-l3",
   "read": [{"book":"unicook", "where":"Chapter 2, section 2.3 “Character encoding system”", "note":"More about the difference between a character and its drawings, on which the shared code is built. Fairly technical."}],
   "title": "One character, several shapes: Chinese, Japanese and Korean share a code",
   "minutes": 55,
   "goals": [
    "Explain why one number can have several correct shapes",
    "Say what was decided about shared characters, by whom, and what critics answered",
    "Read and choose short language labels such as ja, zh-Hant and es-419",
    "Find the reason when a correct text looks foreign to its readers"
   ],
   "hook": {
    "q": "The library puts up a sign in Japanese. Every word is correct. Still, a Japanese visitor says, “Some of these characters look Chinese.” What’s the most probable reason?",
    "options": [
     "The translator typed Chinese characters by mistake",
     "The characters are right, but they were drawn with a font made for Chinese",
     "Japanese readers can’t read characters that come from China"
    ],
    "answer": 1,
    "reveal": "**They were drawn with a font made for Chinese.** The numbers in the file are the right ones. But a number doesn’t say which language it belongs to, and nobody had told the computer. The repair is a label of two letters. The text itself doesn’t change."
   },
   "learn": [
    {
     "h": "The sign that looked foreign",
     "body": [
      {
       "lead": "A character can be correct and still look wrong, like a guest who has come to the right party in somebody else’s coat."
      },
      "Chinese characters have traveled for well over a thousand years. Chinese is written with them. Japanese uses them together with two sets of sound signs. Korean is mostly written in its own letters today, and the characters appear in some names, books and signs. Vietnamese used them before it changed to the Latin alphabet, along with thousands of characters made in Vietnam. In Japan they’re called [[kanji-term|kanji]], in Korea *hanja*, and in China *hanzi*.",
      "So is a character such as 雪 (snow) Chinese or Japanese? Unicode’s own answer is another question: is the letter *a* English or French? It belongs to a script, and several languages share it."
     ]
    },
    {
     "h": "One number, several habits",
     "body": [
      "Sharing isn’t the same as looking identical. Over the centuries, each region has made small choices about lines and corners. Look at two characters, each drawn for four kinds of readers.",
      {
       "fig": "<svg viewBox=\"0 0 340 176\"><text class=\"s\" x=\"50\" y=\"16\" text-anchor=\"middle\">Simplified</text><text class=\"s\" x=\"130\" y=\"16\" text-anchor=\"middle\">Traditional</text><text class=\"s\" x=\"210\" y=\"16\" text-anchor=\"middle\">Japanese</text><text class=\"s\" x=\"290\" y=\"16\" text-anchor=\"middle\">Korean</text><path class=\"d-inkf\" d=\"M28.9 42.6V82.1H19.1V86.8H81V82.1H71.6V42.6H49.8L51 37.2H78.9V32.6H51.8L52.7 27.2L47.1 26.7L46.5 32.6H21.1V37.2H45.9L44.9 42.6ZM33.8 56.7H66.5V62.1H33.8ZM33.8 52.8V47H66.5V52.8ZM33.8 66.1H66.5V72H33.8ZM33.8 82.1V76H66.5V82.1Z\"/><path class=\"d-inkf\" d=\"M108.9 42.6V82.1H99.1V86.8H161V82.1H151.6V42.6H129.8L131 37.2H158.9V32.6H131.8L132.7 27.2L127.1 26.7L126.5 32.6H101.1V37.2H125.9L124.9 42.6ZM113.8 56.7H146.5V62.1H113.8ZM113.8 52.8V47H146.5V52.8ZM113.8 66.1H146.5V72H113.8ZM113.8 82.1V76H146.5V82.1Z\"/><path class=\"d-inkf\" d=\"M201.2 56.4H227.3V61.9H201.2ZM201.2 65.6H227.3V71.3H201.2ZM201.2 47.1H227.3V52.7H201.2ZM183.8 45.2V89.3H188.8V85.7H240.6V81H188.8V45.2ZM208.4 26.5 208 33H180.2V37.7H207.5L206.8 43.3H196.3V75.2H232.4V43.3H211.9L212.9 37.7H240.1V33H213.5L214.3 26.9Z\"/><path class=\"d-inkf\" d=\"M281.2 56.4H307.3V61.9H281.2ZM281.2 65.6H307.3V71.3H281.2ZM281.2 47.1H307.3V52.7H281.2ZM263.8 45.2V89.3H268.8V85.7H320.6V81H268.8V45.2ZM288.4 26.5 288 33H260.2V37.7H287.5L286.8 43.3H276.3V75.2H312.4V43.3H291.9L292.9 37.7H320.1V33H293.5L294.3 26.9Z\"/><path class=\"d-inkf\" d=\"M30.9 109.6V127.3H21.4V140.3H26.1V131.7H73.7V140.3H78.6V127.3H69V109.6ZM35.8 127.3V121.5H49.7V127.3ZM63.9 127.3H54.2V118H35.8V113.7H63.9ZM64.9 140.1V145.3H35V140.1ZM30.2 136V169.3H35V158.4H64.9V163.8C64.9 164.7 64.6 165 63.5 165.1C62.5 165.1 58.8 165.2 54.9 165.1C55.6 166.2 56.3 168 56.5 169.3C61.7 169.3 65.1 169.2 67.2 168.5C69.2 167.9 69.8 166.6 69.8 163.9V136ZM35 149.1H64.9V154.5H35Z\"/><path class=\"d-inkf\" d=\"M117.6 147C125.6 147.6 135.9 149.6 141.4 151.5L142.8 147.6C137.2 145.7 126.9 143.9 118.9 143.6ZM110.9 109.6V127.3H101.4V140.3H106.1V131.7H153.7V140.3H158.6V127.3H149V109.6ZM125.5 117.9V127.3H115.8V113.7H143.9V117.9ZM143.9 127.3H130.1V121.5H143.9ZM115.7 156.6 117.4 161.1 144.9 155.8V163.6C144.9 164.6 144.6 164.9 143.5 164.9C142.5 164.9 138.8 164.9 134.9 164.9C135.6 166 136.3 167.8 136.5 169C141.7 169.1 145.1 169.1 147.2 168.3C149.2 167.6 149.8 166.4 149.8 163.6V136H110.2V146.6C110.2 152.6 109.7 160.5 105 166.4C106.1 167 108.2 168.5 109.2 169.3C114.2 162.8 115.1 153.4 115.1 146.6V140.1H144.9V151.6C134.1 153.6 123.1 155.5 115.7 156.6Z\"/><path class=\"d-inkf\" d=\"M190.9 109.6V127.3H181.4V140.3H186.1V131.7H233.7V140.3H238.6V127.3H229V109.6ZM206.2 118V127.3H195.8V113.7H223.9V118ZM223.9 127.3H210.7V121.5H223.9ZM223.5 140.1V145.3H196.6V140.1ZM191.7 136V169.3H196.6V158.4H223.5V163.8C223.5 164.7 223.1 165 222.1 165.1C221.1 165.1 217.4 165.2 213.5 165.1C214.1 166.2 214.8 168 215 169.3C220.3 169.3 223.7 169.2 225.8 168.5C227.8 167.9 228.4 166.6 228.4 163.9V136ZM196.6 149.1H223.5V154.5H196.6Z\"/><path class=\"d-inkf\" d=\"M270.9 109.6V127.3H261.4V140.3H266.1V131.7H313.7V140.3H318.6V127.3H309V109.6ZM286.2 118V127.3H275.8V113.7H303.9V118ZM303.9 127.3H290.7V121.5H303.9ZM303.5 140.1V145.3H276.6V140.1ZM271.7 136V169.3H276.6V158.4H303.5V163.8C303.5 164.7 303.1 165 302.1 165.1C301.1 165.1 297.4 165.2 293.5 165.1C294.1 166.2 294.8 168 295 169.3C300.3 169.3 303.7 169.2 305.8 168.5C307.8 167.9 308.4 166.6 308.4 163.9V136ZM276.6 149.1H303.5V154.5H276.6Z\"/></svg>",
       "alt": "Two characters, each drawn four times: for simplified Chinese, traditional Chinese, Japanese and Korean. The first is a box with lines inside. In the two Chinese shapes it stands on one long line. In the Japanese and Korean shapes, the line at the bottom also goes up the left side, like an L. The second character has a small corner inside its top part. The corner is on the left in simplified Chinese and on the right in the other three. In the traditional shape, two strokes in the lower part are slanted.",
       "cap": "*Straight* (U+76F4) above and *bone* (U+9AA8) below: two numbers, eight drawings. Outlines from the font family Noto Sans CJK, SIL Open Font License."
      },
      "All four drawings of *straight* have the same number. If you copy one of them into a message, you copy only the number, not the drawing. The reader’s font decides which one appears.",
      "One more example. Many characters for plants begin with a “grass” part at the top. It has four strokes in the shapes used in Taiwan, Hong Kong and Macao, and three elsewhere. Everybody can read both. But people learned one of them at school, and the other looks like a small mistake."
     ]
    },
    {
     "h": "Three rules",
     "body": [
      "Who says that two shapes are “the same character”? When the shared list was made, it needed rules. Here they are in plain words:",
      {
       "table": [
        [
         "The question",
         "The decision",
         "For example"
        ],
        [
         "Did an older national standard already keep the two apart?",
         "Two numbers",
         "高 and 髙, two forms of *tall*. The second is common in Japanese family names"
        ],
        [
         "Do they only look alike, but come from different words?",
         "Two numbers",
         "土 (*earth*) and 士 (*scholar*). Compare the two flat lines"
        ],
        [
         "Is it one word and one basic form, with small differences in drawing?",
         "One number",
         "The four drawings of *straight*"
        ]
       ]
      },
      "This work has a name: **[[lang-han-unification|Han unification]]**. *Han* is an old name for Chinese.",
      {
       "warn": "Simplified and traditional Chinese are more than two habits of drawing. *Country* is 国 in one and 國 in the other. Those are different forms with two numbers, so a font can’t change one into the other. That needs a conversion of the text."
      }
     ]
    },
    {
     "h": "Who took part?",
     "body": [
      "People sometimes say that American companies pushed the languages together carelessly. The record tells a longer story.",
      {
       "list": [
        "**1980:** Takahashi Tokutaro of Japan’s National Diet Library proposed a shared East Asian set of characters to the International Organization for Standardization (ISO). It came with a report on Japan’s own list from 1978.",
        "**1986 and 1988:** engineers at Xerox and then Apple in the United States built databases that matched the national sets. Apple’s work started from a list that research libraries already had.",
        "**1989 to 1991:** experts met in Beijing, Seoul and Tokyo. China had a draft of its own. The Korean delegation proposed a joint group. Rules from the Japanese delegation were used to check the result.",
        "**1992:** the first shared list was finished. From 1994 on, characters from Vietnam joined as well."
       ]
      },
      "The group still meets, with experts from East Asia, Vietnam and other places. In version 18.0, the list holds 102,999 Chinese characters. Daily life needs far fewer. In 2005, the group chose a core set of about 10,000, which covers nearly all modern texts. Many of the others are for names and old books."
     ]
    },
    {
     "h": "The criticism",
     "body": [
      "Not everybody was happy. In 1995, Masataka Ohta of the Tokyo Institute of Technology wrote a clear objection. A shared number doesn’t tell you which language it’s in. So a program needs extra information to choose the shape, and a text that mixes Chinese and Japanese has a problem.",
      "The need was real. The answer that won is to give that information separately: a label on the text, or a font chosen for each part. It works well where people use it. Plain text, such as a simple message or a name in a database, has no room for a label. There, the reader’s device guesses.",
      "Names are the most sensitive case. Someone may write a family name with one special form, and care about it deeply. Unicode later added invisible signs that ask for an exact form. They help only if the font and the program support them. Mistakes in the first list were also found. Some characters that had been joined were separated later, and corrections still appear in new versions.",
      {
       "key": "The number says *which character*. The language label says *whose habits*. A careful page gives both."
      }
     ]
    },
    {
     "h": "Give the text a label",
     "body": [
      "A **[[lang-language-tag|language tag]]** is a short label for the language of a text. Web pages, documents and apps use the same system. It starts with the language. If necessary, a script or a region follows.",
      {
       "table": [
        [
         "Label",
         "Meaning"
        ],
        [
         "`ja`",
         "Japanese"
        ],
        [
         "`mas`",
         "Maasai, spoken in Kenya and Tanzania"
        ],
        [
         "`fr-CA`",
         "French as used in Canada"
        ],
        [
         "`es-419`",
         "Spanish for Latin America. 419 is a United Nations number for the region"
        ],
        [
         "`zh-Hans` and `zh-Hant`",
         "Chinese in simplified and in traditional characters"
        ],
        [
         "`az-Latn`",
         "Azerbaijani in the Latin alphabet. It’s also written in others"
        ]
       ]
      },
      "The rule is: as short as possible. If the region makes no difference to your readers, leave it out.",
      "The label does more than choose a font. A [[screen-reader]] picks the right voice with it. Programs use it for spelling, for dividing words at the end of a line, and for search and translation. The lesson “A whole page” shows where it goes in a web page. In a word processor, look for “language” in the menu for checking spelling.",
      "Phones and websites also use the word **[[lang-locale|locale]]**. That’s a language tag that stands for a whole set of preferences, such as the way to write dates and to sort names."
     ]
    },
    {
     "h": "Your turn: label the shelf",
     "body": [
      "The library prints a small leaflet with five texts. You don’t need to read the languages. Choose a label for each from the table above, or make one by the same rules: `en`, `ja`, `ko` (Korean), `es-419`, `fr-CA`, `zh-Hans`, `zh-Hant`.",
      {
       "ol": [
        "A welcome for families from Mexico, Peru and Chile",
        "The opening hours in traditional Chinese characters",
        "A story in Japanese, with one English sentence in the middle",
        "A poem in Korean",
        "A notice that says, in French, that the library in Montreal sends its regards"
       ]
      },
      "And one question: the Japanese story has no label, and the reader’s phone is set to Chinese. What will probably happen?",
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "**`es-419`.** Plain `es` would be fine too, if nothing in the text depends on the region.",
        "**`zh-Hant`.** The label `zh` alone doesn’t say which characters.",
        "**`ja`** for the story, and **`en`** for the sentence inside it. A text can carry a second label for a part.",
        "**`ko`.** Nearly all modern Korean is written in one script, so nothing more is needed.",
        "**`fr-CA`** or `fr`. Is there a word or a spelling that’s special to Canada? Then the longer one helps."
       ]
      },
      "The phone will probably choose its Chinese font for the shared characters. The story stays readable, and it looks slightly foreign. That’s the sign from the beginning of this lesson."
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
         "“Unicode has one number for all forms of a character.”",
         "Only for small differences. Simplified and traditional forms often have two"
        ],
        [
         "“The wrong shape means a wrong character.”",
         "Check the label and the font first"
        ],
        [
         "“`jp` is the label for Japanese.”",
         "`jp` is Japan in web addresses. The language is `ja`"
        ],
        [
         "“Shared characters mean that Chinese and Japanese are nearly the same.”",
         "They’re unrelated languages. 湯 is hot water in Japanese and usually soup in Chinese"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a menu or a museum sign** abroad, where one line looks as if it came from another country.",
        "**In subtitles and games,** when the language was added late.",
        "**In your phone’s settings:** the order of your languages can decide which shapes you see when a text has no label."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-han-unification",
        "lang-language-tag",
        "lang-locale"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u1-l3-x1",
     "after": 1,
     "type": "mcq",
     "q": "Look at the four drawings. They show one character, *order* (in the sense of a command), for four kinds of readers. How many numbers does it have in Unicode?",
     "options": [
      {
       "t": "Four, because each country has its own shape",
       "why": "If there were four numbers, a search in one country would never find the word from another."
      },
      {
       "t": "Two, because C and D look different from A and B",
       "why": "The lower part does look different, but that’s only a matter of drawing. It’s still the same character."
      },
      {
       "t": "None, until somebody has chosen the right shape",
       "why": "The character already has its number before anybody draws it. The shape is chosen later."
      },
      {
       "t": "One, as they’re four habits of one character",
       "ok": true,
       "why": "All four are U+4EE4, and the font decides which drawing you see."
      }
     ],
     "fig": "<svg viewBox=\"0 0 340 94\"><text class=\"s\" x=\"48\" y=\"16\" text-anchor=\"middle\">A</text><text class=\"s\" x=\"128\" y=\"16\" text-anchor=\"middle\">B</text><text class=\"s\" x=\"208\" y=\"16\" text-anchor=\"middle\">C</text><text class=\"s\" x=\"288\" y=\"16\" text-anchor=\"middle\">D</text><path class=\"d-inkf\" d=\"M41.6 44.6C45.2 47.5 49.4 51.7 51.3 54.5L55 51.5C53 48.7 48.6 44.6 45.1 41.9ZM26.8 56.1V60.7H61.6C57.9 64.6 53.2 69.2 48.8 73.4C45.5 71.2 42 69.1 39 67.3L35.6 70.7C42.8 75 52 81.5 56.3 85.8L60 81.7C58.2 80.1 55.7 78.1 52.9 76.2C59.1 70.1 66 63 70.8 58L67.2 55.8L66.4 56.1ZM48.6 26.3C42 35.4 29.9 44 18.2 48.9C19.6 50 21 51.7 21.8 52.9C31.3 48.4 41 41.7 48.3 34.1C55.5 41.5 66.1 48.8 74.8 52.8C75.5 51.5 77.2 49.5 78.3 48.4C69.2 44.9 57.9 37.7 51.3 30.8L53 28.6Z\"/><path class=\"d-inkf\" d=\"M115.3 44.9V49.4H139.5V44.9ZM107.1 54.6V59.3H141.4C137.4 63.3 132.3 68.3 127.7 72.7C124.5 70.4 121.2 68.2 118.3 66.4L114.9 69.8C121.9 74.3 130.7 81 134.8 85.2L138.4 81.3C136.8 79.7 134.4 77.7 131.8 75.7C138.2 69.4 145.5 62 150.6 56.4L147 54.3L146.2 54.6ZM127.1 26.2C120.8 34.8 109.3 43.1 98.6 48C99.8 49.2 101.3 50.8 102.1 52.1C111.2 47.6 120.5 40.8 127.5 33.3C134.6 40.7 145.2 48 153.7 51.8C154.4 50.5 156.1 48.5 157.3 47.4C148.2 43.9 137 36.7 130.4 29.9L131.5 28.5Z\"/><path class=\"d-inkf\" d=\"M207.7 31.3C213.7 39.2 225 48.5 234.8 54.1C235.6 52.7 236.9 51 238 49.9C228 45 216.7 35.8 209.9 26.6H205.1C200.1 34.8 189.2 44.7 178.2 50.6C179.3 51.6 180.7 53.3 181.2 54.4C192.1 48.2 202.4 39 207.7 31.3ZM194.5 45.7V50.1H221.6V45.7ZM184.3 57.9V62.3H201.3V85.4H206.3V62.3H224.9V75.5C224.9 76.2 224.6 76.4 223.6 76.5C222.6 76.5 218.9 76.5 215.2 76.4C215.9 77.7 216.7 79.6 216.9 81C221.9 81 225.2 81 227.2 80.2C229.2 79.4 229.8 78 229.8 75.5V57.9Z\"/><path class=\"d-inkf\" d=\"M287.7 31.3C293.7 39.2 305 48.5 314.8 54.1C315.6 52.7 316.9 51 318 49.9C308 45 296.7 35.8 289.9 26.6H285.1C280.1 34.8 269.2 44.7 258.2 50.6C259.3 51.6 260.7 53.3 261.2 54.4C272.1 48.2 282.4 39 287.7 31.3ZM274.5 45.7V50.1H301.6V45.7ZM264.3 57.9V62.3H281.3V85.4H286.3V62.3H304.9V75.5C304.9 76.2 304.6 76.4 303.6 76.5C302.6 76.5 298.9 76.5 295.2 76.4C295.9 77.7 296.7 79.6 296.9 81C301.9 81 305.2 81 307.2 80.2C309.2 79.4 309.8 78 309.8 75.5V57.9Z\"/></svg>",
     "alt": "One character, drawn four times. All have a roof shape at the top with a short stroke under it. In A, that stroke is slanted, and in the others it’s flat. In A and B, the lower part ends in a slanted stroke to the right. In C and D, it has a vertical line and a hook.",
     "cap": "A for simplified Chinese, B for traditional Chinese, C for Japanese, D for Korean"
    },
    {
     "id": "t8u1-l3-x2",
     "after": 2,
     "type": "sort",
     "q": "Does Unicode give each pair one shared number, or two?",
     "buckets": [
      "One number, different drawings",
      "Two numbers"
     ],
     "items": [
      {
       "t": "The character for *straight*, with and without a line on its left side",
       "b": 0,
       "why": "The line on the left side is only a habit of the region, so the character stays the same."
      },
      {
       "t": "土 (earth) and 士 (scholar)",
       "b": 1,
       "why": "The two characters look alike, but they’re different words."
      },
      {
       "t": "国 and 國 (country)",
       "b": 1,
       "why": "The simplified and the traditional form look too different to share one number."
      },
      {
       "t": "The grass part of a Chinese character with three or four strokes",
       "b": 0,
       "why": "People see the same character, with three strokes or with four."
      },
      {
       "t": "高 and 髙 (tall)",
       "b": 1,
       "why": "An older standard already kept these two apart, and people use the second one in names."
      },
      {
       "t": "雪 (snow) in a thin and in a bold font",
       "b": 0,
       "why": "A font can draw a character thin or bold, but that never makes it a new character."
      }
     ]
    },
    {
     "id": "t8u1-l3-x3",
     "after": 3,
     "type": "order",
     "q": "Put the steps toward the shared list in order.",
     "items": [
      {
       "t": "Japan’s National Diet Library proposes a shared set",
       "why": "The library made its proposal in 1980. It was the first step on this list."
      },
      {
       "t": "Engineers in the United States compare the national sets",
       "why": "The engineers did this in 1986 and 1988."
      },
      {
       "t": "Experts meet in Beijing and then in Seoul",
       "why": "The experts met in October 1989 and in February 1990."
      },
      {
       "t": "A meeting in Tokyo works with rules from the Japanese delegation",
       "why": "They met in Tokyo in July 1991."
      },
      {
       "t": "The first shared list is finished",
       "why": "The first shared list was ready in March 1992."
      },
      {
       "t": "Characters from Vietnam join the work",
       "why": "Vietnamese characters were part of the work from 1994."
      }
     ]
    },
    {
     "id": "t8u1-l3-x4",
     "after": 5,
     "type": "match",
     "q": "Match each text with its language label.",
     "pairs": [
      [
       "A leaflet in Maasai",
       "`mas`",
       "Maasai has a label with three letters, because the two-letter labels cover only some languages."
      ],
      [
       "A notice for readers in Taiwan and Hong Kong",
       "`zh-Hant`",
       "`Hant` stands for traditional characters, which are used in both places."
      ],
      [
       "A form in Azerbaijani with Latin letters",
       "`az-Latn`",
       "Azerbaijani is written in more than one script, so the label has to say which one you mean."
      ],
      [
       "A letter for readers in all of Latin America",
       "`es-419`",
       "`es` is Spanish, and 419 stands for the whole region of Latin America."
      ]
     ]
    },
    {
     "id": "t8u1-l3-x5",
     "after": 1,
     "type": "number",
     "q": "The character for *flower* has a grass part on top. In Japan it has 7 strokes, 3 of them in the grass part. In Taiwan, the grass part has 4, and the rest is the same. How many strokes are there in Taiwan?",
     "answer": 8,
     "tol": 0,
     "unit": "strokes",
     "why": "The lower part has 7 − 3 = 4 strokes. In Taiwan, the grass part has 4, so 4 + 4 = 8.",
     "wrongs": [
      {
       "v": 7,
       "tol": 0,
       "why": "Seven is the Japanese count. In Taiwan, the grass part has one more stroke."
      },
      {
       "v": 11,
       "tol": 0,
       "why": "You added four strokes to the whole character. In Taiwan, the four strokes of the grass part replace the three, so they aren’t extra ones."
      },
      {
       "v": 4,
       "tol": 0,
       "why": "You counted only one part of the character. Add the grass part and the lower part together."
      }
     ]
    },
    {
     "id": "t8u1-l3-x6",
     "after": 5,
     "type": "spot",
     "q": "Somebody has labeled the texts on the library’s page. Tap the labels that are wrong.",
     "ask": "Tap each wrong label.",
     "parts": [
      "The Japanese page has ",
      {
       "t": "`jp`",
       "flag": true,
       "why": "`jp` is the ending for the country in web addresses. The label for the language is `ja`."
      },
      ". The French one has ",
      {
       "t": "`fr`",
       "flag": false,
       "why": "`fr` is the short, correct label for French."
      },
      ". The Korean page has ",
      {
       "t": "`kr`",
       "flag": true,
       "why": "The label for Korean is `ko`. `kr` belongs to Kanuri, a language spoken around Lake Chad."
      },
      ". The page in traditional Chinese has ",
      {
       "t": "`zh-Hant`",
       "flag": false,
       "why": "The label gives the language and the script, so the device can choose a fitting font."
      },
      ", and the English one has ",
      {
       "t": "`en`",
       "flag": false,
       "why": "`en` is enough for an English text. You don’t need to add a region."
      },
      "."
     ]
    },
    {
     "id": "t8u1-l3-x7",
     "after": 4,
     "type": "explain",
     "q": "Somebody says, “Unicode forces Chinese shapes on Japanese readers.” Write a fair answer in three or four sentences.",
     "size": "3–4 sentences",
     "model": "Unicode gives a shared character one number, and it doesn’t fix the shape. Experts from Japan helped to write the rules. The criticism has a real point, because the number alone doesn’t say which language a text is in. If the text is labeled as Japanese and the device has a Japanese font, readers see the shapes that they know.",
     "points": [
      "Separates the number from the drawing",
      "Names what’s right in the criticism: the language information is missing",
      "Mentions the label or the font as the answer",
      "Corrects the idea that nobody from the region was asked"
     ]
    }
   ],
   "apply": {
    "intro": "See how your own device chooses.",
    "tasks": [
     {
      "t": "Look at your language list",
      "how": [
       "Open the settings of your phone or computer, and find “language and region” or a similar name. Look, and change nothing.",
       "Which languages are on the list, and in which order? Is there a region too?",
       "Now think of one app or site that guesses your language wrongly. What could it be looking at?"
      ],
      "write": "My list: … The order: … One wrong guess that I’ve seen: … It was probably looking at: …"
     },
     {
      "t": "Label one real thing",
      "how": [
       "Choose a sign, a leaflet or a web page near you with two or more languages.",
       "Write the shortest correct label for each part.",
       "Is one language missing that you’d expect? Note that too."
      ],
      "write": "The text: … The labels: … A language that I’d expect: …"
     }
    ],
    "proof": "A short list of correct language labels for one real text."
   },
   "sources": [
    {
     "t": "Unicode Consortium, Frequently asked questions: Chinese and Japanese",
     "url": "https://www.unicode.org/faq/han_cjk.html"
    },
    {
     "t": "The Unicode Standard 18.0 (2026), Appendix E: Han unification history",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/appendix-e/"
    },
    {
     "t": "The Unicode Standard 18.0 (2026), Chapter 18: East Asia",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-18/"
    },
    {
     "t": "Ohta (1995), Character sets ISO-10646 and ISO-10646-J-1, RFC 1815",
     "url": "https://www.rfc-editor.org/rfc/rfc1815.txt"
    },
    {
     "t": "W3C, Language tags in HTML and XML",
     "url": "https://www.w3.org/International/articles/language-tags/"
    },
    {
     "t": "W3C, Why use the language attribute?",
     "url": "https://www.w3.org/International/questions/qa-lang-why"
    }
   ]
  },
  {
   "id": "t8u1-l4",
   "read": [{"book":"unicook", "where":"Chapter 3, section 3.2 “Pitfall: Characters are not glyphs”", "note":"Short: how characters and their drawings fit together in Hebrew, Arabic, Tamil and Sinhala."}, {"book":"unicook", "where":"Chapter 3, section 3.5 “Pitfall: Faulty rendering”", "note":"Short: why some programs still draw complex scripts badly. Written in 2018."}],
   "title": "Right to left, and letters that join: Arabic, Hebrew, Hindi and Thai",
   "minutes": 60,
   "goals": [
    "Explain why Arabic isn’t stored “backwards”",
    "Predict how a line with two directions will look on the screen",
    "Describe what the computer has to do for Arabic, Hebrew, Hindi and Thai before you can read them",
    "Spot three typical mistakes on a sign, even in a script that you can’t read"
   ],
   "hook": {
    "q": "The Arabic word for *book* is كتاب. It’s written and read from right to left. Which of its letters comes first in the computer’s memory?",
    "options": [
     "The one on the left, because files begin on the left",
     "The one on the right, because people read it first",
     "It depends on the phone or computer"
    ],
    "answer": 1,
    "reveal": "**The one on the right.** Memory is like a row of numbered drawers, and it has no left or right. The first letter that you read goes into the first drawer, in Arabic as in English. The direction is added later, when the screen draws the line. So Arabic isn’t stored backwards at all."
   },
   "learn": [
    {
     "h": "Memory has no left or right",
     "body": [
      {
       "lead": "Open any book in Arabic or Hebrew, and you start on the right. The computer’s memory doesn’t need to know that. It only needs to know what comes first."
      },
      "The word كتاب is said *kitāb*. It has four letters: k, t, long ā and b. (Arabic doesn’t usually write the short i.) They’re stored in the order in which you read them. This is called **[[lang-logical-order|logical order]]**.",
      {
       "fig": "<svg viewBox=\"0 0 340 226\"><text x=\"20\" y=\"20\">In memory: 1, 2, 3, 4</text><rect class=\"d-rose\" x=\"20\" y=\"32\" width=\"66\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"53\" y=\"53\" text-anchor=\"middle\">k</text><text class=\"s\" x=\"53\" y=\"71\" text-anchor=\"middle\">drawer 1</text><rect class=\"d-gold\" x=\"96\" y=\"32\" width=\"66\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"129\" y=\"53\" text-anchor=\"middle\">t</text><text class=\"s\" x=\"129\" y=\"71\" text-anchor=\"middle\">drawer 2</text><rect class=\"d-sage\" x=\"172\" y=\"32\" width=\"66\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"205\" y=\"53\" text-anchor=\"middle\">ā</text><text class=\"s\" x=\"205\" y=\"71\" text-anchor=\"middle\">drawer 3</text><rect class=\"d-lup\" x=\"248\" y=\"32\" width=\"66\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"281\" y=\"53\" text-anchor=\"middle\">b</text><text class=\"s\" x=\"281\" y=\"71\" text-anchor=\"middle\">drawer 4</text><text x=\"20\" y=\"126\">On the screen: start at the right</text><rect class=\"d-rose\" x=\"248\" y=\"138\" width=\"66\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"281\" y=\"159\" text-anchor=\"middle\">k</text><text class=\"s\" x=\"281\" y=\"177\" text-anchor=\"middle\">from 1</text><rect class=\"d-gold\" x=\"172\" y=\"138\" width=\"66\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"205\" y=\"159\" text-anchor=\"middle\">t</text><text class=\"s\" x=\"205\" y=\"177\" text-anchor=\"middle\">from 2</text><rect class=\"d-sage\" x=\"96\" y=\"138\" width=\"66\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"129\" y=\"159\" text-anchor=\"middle\">ā</text><text class=\"s\" x=\"129\" y=\"177\" text-anchor=\"middle\">from 3</text><rect class=\"d-lup\" x=\"20\" y=\"138\" width=\"66\" height=\"48\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"53\" y=\"159\" text-anchor=\"middle\">b</text><text class=\"s\" x=\"53\" y=\"177\" text-anchor=\"middle\">from 4</text><path class=\"d-ink\" d=\"M312 208 H28 m8 -5 l-8 5 l8 5\" fill=\"none\" stroke-width=\"1.5\"/></svg>",
       "alt": "Two rows of four boxes. The upper row, in memory: drawer 1 holds k, drawer 2 holds t, drawer 3 holds a long a, drawer 4 holds b. The lower row, on the screen: from left to right it shows b, long a, t, k. An arrow under it runs from right to left.",
       "cap": "The same four letters in memory and on the screen, with Latin letters in place of the Arabic ones"
      },
      "That’s practical. You can type the first two letters of a word, and search finds it. Sorting works, and a screen reader reads the letters in the right order. All of that would fail if some languages were stored from the end."
     ]
    },
    {
     "h": "Two directions in one line",
     "body": [
      "Now mix two scripts. An English sentence contains a Hebrew name, or an Arabic one contains a web address. The line has to run in two directions. The general word for this is [[bidirectional-text|bidirectional text]], often shortened to *bidi*.",
      "Unicode has a set of rules for it. **[[lang-directional-character|Every character has a direction]]**, or at least an opinion. Letters are strong: Latin ones run to the right, and Arabic or Hebrew ones to the left. Digits run from left to right, even in the middle of an Arabic sentence. (A few scripts differ. In N’Ko and Adlam, digits run from right to left as well.) Spaces and most punctuation marks are neutral. They follow their neighbors, or the paragraph.",
      "Let’s play it with English. Imagine that CAPITALS belong to a script that runs from right to left:",
      {
       "ex": "In memory:      The word SUN is here!\nOn the screen:  The word NUS is here!",
       "label": "For example",
       "mono": true
      },
      "Only the piece in capitals turns around. The trouble usually starts with a neutral sign. If the exclamation mark belongs to the Hebrew sentence, it should be on the left, at the *end* of that sentence. But when the page is set up as English, it stays on the right. Phone numbers have a similar problem. Written in groups in an Arabic line, they can appear with the groups in reverse order.",
      "The repair is information again. The page or the paragraph needs a direction. A name that comes from somewhere else can be kept apart, as if it were in an envelope, so that it doesn’t disturb its neighbors. For the designer’s side, with mirrored pages and bilingual notices, see {{multilingual-typography}}."
     ]
    },
    {
     "h": "Letters that join",
     "body": [
      "In Arabic, most letters join the next one, and their shape depends on their place in the word. (The lesson “Many writing systems: right to left” shows the four [[contextual-forms|forms]] of one letter.) Do they have four numbers? No. You type one letter, one number is stored, and the software picks the shape when it draws the word. This step is called **[[lang-text-shaping|text shaping]]**.",
      "Look at كتاب again. The first three letters join, and the last one stands alone, because the long ā never joins the letter after it. That’s four numbers and two connected pieces.",
      "Some pairs even become a new shape. When *lām* (ل) is followed by *alif* (ا), nearly every font has to draw them as one: لا. It’s the word for *no*. Two numbers, one drawing.",
      "Hebrew runs in the same direction, but its printed letters stand apart. Five of them look different at the end of a word. Here Unicode followed the older Hebrew standards, and those five forms have their own numbers."
     ]
    },
    {
     "h": "Hindi: the vowel that jumps ahead",
     "body": [
      "Hindi has the same word for *book*. It came from Arabic, and it’s written किताब, from left to right, in the script Devanagari.",
      {
       "ex": "In memory:  क (k)   ि (short i)   त (t)   ा (long ā)   ब (b)\nOn the screen:  किताब",
       "label": "Five characters",
       "mono": true
      },
      "Look at the beginning on the screen. The tall curved stroke on the far left is the short i. You say it *after* the k, and it’s stored after the k. But it’s drawn *before* it. The software has to move it.",
      "It also melts consonants together. If no vowel stands between two of them, they can form a new shape, a [[conjunct-consonant|conjunct]]. So क and ष, with a joining sign between them, become क्ष. Many scripts of South and Southeast Asia do similar things, among them Bengali, Tamil, Khmer and Burmese."
     ]
    },
    {
     "h": "Thai: first come, first stored",
     "body": [
      "Thai also has vowels that stand to the left of their consonant. You might expect the same solution as for Hindi. But Unicode took over the way of an older Thai national standard. There, people typed and stored what they saw, from left to right. So in ไทย (*Thai*), the vowel ไ comes first on the screen *and* first in memory, although it’s said after the t.",
      "Neither solution is wrong. Both respect how people in each place had been working.",
      "Thai has another surprise for the computer: it writes no spaces between words. A space comes at the end of a phrase or a sentence. Readers see the words, and the computer has to find them. This is called [[lang-word-segmentation|word segmentation]]. It’s needed for breaking a line, for a double tap on a word, for search and for a screen reader.",
      "In English, *topend* could be *top end* or *to pend*. In 1996, a researcher in Bangkok looked for such cases in Thai texts of 400,000 words. About one in twenty of the possible word breaks was unclear. น้ำดี can be two words, *good water*, or one word, *bile*. Newer programs do better because they look at the whole sentence. They still make mistakes with names and new words.",
      {
       "table": [
        [
         "Script",
         "Direction",
         "Before you can read it, the software has to…"
        ],
        [
         "Arabic",
         "Right to left",
         "turn the line, join the letters, pick each shape"
        ],
        [
         "Hebrew",
         "Right to left",
         "turn the line"
        ],
        [
         "Devanagari (Hindi)",
         "Left to right",
         "move the short i, build conjuncts, place marks above and below"
        ],
        [
         "Thai",
         "Left to right",
         "place marks above and below, and find the words"
        ]
       ]
      }
     ]
    },
    {
     "h": "When it goes wrong",
     "body": [
      "All this happens in a fraction of a second, thousands of times a day. It fails when a program lacks one of the steps. You can see three signs of trouble without reading the script:",
      {
       "list": [
        "**Arabic letters stand apart,** like beads on a table. They should be joined in groups.",
        "**The letters are in reverse order.** Compare the sign with the text that you were sent. Does it begin with the same letter on the right?",
        "**A small dotted circle ◌ appears.** Usually, a mark has lost its letter, or the program couldn’t join the two."
       ]
      },
      "Even large companies make mistakes. In February 2018, a message with one Telugu character combination could crash iPhones, and also the same company’s computers and watches. An update repaired it that month. The census of 2011 counted about 81 million Telugu speakers in India.",
      {
       "tip": "Never “repair” an Arabic sign by turning the letters around by hand. It may look right on that one screen, and it will be wrong in search, in a copy and for a screen reader. Use a program that supports the script, and let a reader check the result."
      }
     ]
    },
    {
     "h": "Your turn: check the proofs",
     "body": [
      "The library is printing a new sign. CAPITALS stand for a script that runs from right to left.",
      {
       "ol": [
        "Memory holds `OPEN TODAY`, and the whole line is in that script. What appears on the screen?",
        "Memory holds `Our café is called MOON now`. What appears?",
        "The library sent the word كتاب to the printer. The proof shows this: ب ا ت ك. Name two mistakes.",
        "Texts without spaces: cut `notable` into words in as many ways as you can."
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "**`YADOT NEPO`.** You start on the right, and you read *open today*.",
        "**`Our café is called NOOM now`.** The English words stay in place.",
        "The letters **aren’t joined**, and they’re in the **reverse order**. In the correct word, ك is on the far right.",
        "*Notable*, *not able*, *no table*. You may need the whole sentence to choose, and sometimes a program for Thai does, too."
       ]
      }
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "list": [
        "**“Arabic is stored backwards.”** It’s stored from first to last, just as English is. Only the drawing turns around.",
        "**“Arabic needs four numbers for each letter.”** One is enough. The software picks the shape. (Unicode does hold separate shapes for the sake of older systems, but nobody should type with them.)",
        "**“Numbers run from right to left in Arabic.”** The digits of a number run from left to right there too.",
        "**“No spaces means no words.”** Thai readers see the words clearly. The spaces just do another job."
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a poster or a T-shirt:** Arabic letters that stand apart, printed by a program that couldn’t join them.",
        "**In a chat:** a question mark that jumps to the wrong end of a Hebrew message.",
        "**In a form:** you select a mixed line with your finger, and the colored area splits into two parts."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-logical-order",
        "bidirectional-text",
        "lang-directional-character",
        "lang-text-shaping",
        "conjunct-consonant"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u1-l4-x1",
     "after": 0,
     "type": "mcq",
     "q": "You search a long Hebrew text by typing only the first two letters of a word. The program finds it. Why does that work?",
     "options": [
      {
       "t": "The program turns every Hebrew word around before it searches",
       "why": "The program doesn’t need to turn anything around. The word is already stored from first to last."
      },
      {
       "t": "The letters are stored in the order in which people read them",
       "ok": true,
       "why": "The first two letters that you typed are also the first two that are stored."
      },
      {
       "t": "Hebrew letters are stored from the left side of the screen",
       "why": "Memory has no left side. And if the end of the word came first, your search would fail."
      },
      {
       "t": "The program translates the Hebrew word into English first",
       "why": "A search only compares numbers, so the program doesn’t need to know what the word means."
      }
     ]
    },
    {
     "id": "t8u1-l4-x2",
     "after": 1,
     "type": "mcq",
     "q": "CAPITALS stand for a right-to-left script. In an English line, memory holds: `I like RICE a lot`. What does the screen show?",
     "options": [
      {
       "t": "`I like RICE a lot`",
       "why": "The line looks like this in memory. On the screen, a right-to-left word is drawn from the right."
      },
      {
       "t": "`tol a ECIR ekil I`",
       "why": "The English words are still drawn from left to right, so they don’t turn around."
      },
      {
       "t": "`a lot RICE I like`",
       "why": "In an English line, the parts stay in their places."
      },
      {
       "t": "`I like ECIR a lot`",
       "ok": true,
       "why": "Only the word in capitals is drawn from right to left. The English words stay as they are."
      }
     ]
    },
    {
     "id": "t8u1-l4-x3",
     "after": 2,
     "type": "number",
     "q": "The Arabic word كتاب is written with four letters. On the screen you see two connected pieces. How many numbers are stored for the word?",
     "answer": 4,
     "tol": 0,
     "unit": "numbers",
     "why": "Each letter has one number. The font joins the letters when it draws them, but nothing changes in memory.",
     "wrongs": [
      {
       "v": 2,
       "tol": 0,
       "why": "You counted the connected pieces on the screen. The memory holds letters."
      },
      {
       "v": 16,
       "tol": 0,
       "why": "An Arabic letter can have up to four shapes, but the shapes aren’t stored."
      },
      {
       "v": 1,
       "tol": 0,
       "why": "The word is stored as a row of letters, and each letter has its own number."
      }
     ]
    },
    {
     "id": "t8u1-l4-x4",
     "after": 3,
     "type": "order",
     "q": "Put the parts of the Hindi word *kitāb* in the order in which memory holds them.",
     "items": [
      {
       "t": "क, the consonant k",
       "why": "You say the k first, so it’s stored first."
      },
      {
       "t": "ि, the sign for short i",
       "why": "The sign is *drawn* to the left of क, but you say it after the k, and it’s stored after it too."
      },
      {
       "t": "त, the consonant t",
       "why": "The second syllable begins with this consonant."
      },
      {
       "t": "ा, the sign for long ā",
       "why": "This vowel sign is stored after its consonant, and it’s drawn after it too."
      },
      {
       "t": "ब, the consonant b",
       "why": "The b is the last sound of the word, so it’s stored last."
      }
     ]
    },
    {
     "id": "t8u1-l4-x5",
     "after": 4,
     "type": "sort",
     "q": "Which script does each sentence describe?",
     "buckets": [
      "Arabic",
      "Hebrew",
      "Hindi (Devanagari)",
      "Thai"
     ],
     "items": [
      {
       "t": "Most letters join the next one, and their shape changes",
       "b": 0,
       "why": "Because the shapes change, the software has to pick the right one for each letter."
      },
      {
       "t": "It runs from right to left, and its printed letters stand apart",
       "b": 1,
       "why": "Hebrew runs in the same direction as Arabic, but its letters don’t join."
      },
      {
       "t": "A vowel is stored after its consonant and drawn before it",
       "b": 2,
       "why": "The short i in Hindi works like this, for example in किताब."
      },
      {
       "t": "There are no spaces between the words",
       "b": 3,
       "why": "In Thai, spaces come at the end of phrases or sentences."
      },
      {
       "t": "Two certain letters nearly always become one shape, لا",
       "b": 0,
       "why": "The two letters are lām and alif. They have two numbers, but you see one drawing."
      },
      {
       "t": "Two consonants can melt into one new shape",
       "b": 2,
       "why": "A shape like this is called a conjunct, for example क्ष."
      },
      {
       "t": "Five letters have a second form with its own number",
       "b": 1,
       "why": "Hebrew uses these second forms at the end of a word."
      },
      {
       "t": "A vowel on the left is stored first, just as you see it",
       "b": 3,
       "why": "You can see this in ไทย. An older Thai standard already worked that way."
      }
     ]
    },
    {
     "id": "t8u1-l4-x6",
     "after": 5,
     "type": "spot",
     "q": "A colleague has described the proof of a new sign. Tap the things that need a repair.",
     "ask": "Tap each sign of trouble.",
     "parts": [
      "On the proof, ",
      {
       "t": "the Hebrew letters stand apart",
       "flag": false,
       "why": "Printed Hebrew letters do stand apart, so this is fine."
      },
      ", and ",
      {
       "t": "the Arabic letters stand apart too",
       "flag": true,
       "why": "Arabic letters have to join, so this is a mistake."
      },
      ". In the Hindi line, ",
      {
       "t": "there’s a small dotted circle under one mark",
       "flag": true,
       "why": "The dotted circle shows that the mark has lost its letter."
      },
      ". ",
      {
       "t": "The Thai line has no spaces between the words",
       "flag": false,
       "why": "Thai is written without spaces between words, so this is correct."
      },
      ". In the Arabic line, ",
      {
       "t": "the digits of the year run from left to right",
       "flag": false,
       "why": "Digits run from left to right in Arabic too, so this is correct."
      },
      ", and ",
      {
       "t": "the final exclamation mark is at the right end",
       "flag": true,
       "why": "The sentence ends on the left, so the exclamation mark belongs there."
      },
      "."
     ]
    },
    {
     "id": "t8u1-l4-x7",
     "after": 5,
     "type": "explain",
     "q": "A designer says, “My program shows the Arabic letters in the wrong order, so I’ll just type them from the end.” What do you answer? Write three or four sentences.",
     "size": "3–4 sentences",
     "model": "Please don’t, because the text is right and the program is the problem. If you type it from the end, the letters will still not join correctly. Search and screen readers will also get a wrong word. Use a program that supports Arabic, paste the original text, and ask a reader to look at the proof.",
     "points": [
      "Says that the stored text is correct as it is",
      "Names one harm: joining, search, copying or a screen reader",
      "Suggests a program that supports the script",
      "Asks somebody who reads Arabic to check"
     ]
    }
   ],
   "apply": {
    "intro": "Look at the two directions with your own fingers.",
    "tasks": [
     {
      "t": "Select a mixed line",
      "how": [
       "Find this line: **My book كتاب has 120 pages.** Put your finger or mouse at the beginning, and select slowly to the right.",
       "Watch what happens at the Arabic word. Where does the colored area grow first?",
       "Paste the line into an empty note, and delete one character at a time from the end. Which letter of the Arabic word goes first?"
      ],
      "write": "The selection: … Deleting: the first Arabic letter to go was the one on the … side, because …"
     },
     {
      "t": "Inspect one real sign",
      "how": [
       "Look for a sign, a package or a website with Arabic, Hebrew, Hindi or Thai on it.",
       "Check for the three signs of trouble. If you find one, compare it with the same word on another page.",
       "Nothing near you? A food package or an international airport’s website usually has something."
      ],
      "write": "The text: … The script: … Joined? … Order? … Dotted circles? … My result: …"
     }
    ],
    "proof": "One mixed line that you’ve selected and explained, or one sign that you’ve checked."
   },
   "sources": [
    {
     "t": "Unicode Consortium (2026), Unicode Bidirectional Algorithm, Standard Annex 9",
     "url": "https://www.unicode.org/reports/tr9/"
    },
    {
     "t": "The Unicode Standard 18.0 (2026), Chapter 9: Middle East (Hebrew, Arabic)",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-9/"
    },
    {
     "t": "The Unicode Standard 18.0 (2026), Chapter 12: South and Central Asia (Devanagari)",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-12/"
    },
    {
     "t": "The Unicode Standard 18.0 (2026), Chapter 16: Southeast Asia (Thai)",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-16/"
    },
    {
     "t": "Cooper (1996), Ambiguous (((Par(t)(it))((ion))(s))(in)) Thai Text, PACLIC 11",
     "url": "https://aclanthology.org/Y96-1012/"
    },
    {
     "t": "National Vulnerability Database, CVE-2018-4124 (the Telugu bug)",
     "url": "https://nvd.nist.gov/vuln/detail/CVE-2018-4124"
    },
    {
     "t": "The News Minute (2018), What India speaks (numbers of the 2011 census)",
     "url": "https://www.thenewsminute.com/news/what-india-speaks-south-indian-languages-are-growing-not-fast-hindi-83823"
    }
   ]
  },
  {
   "id": "t8u1-l5",
   "title": "Who decides on a new emoji?",
   "minutes": 50,
   "goals": [
    "Follow an idea from a private person to a character on every phone",
    "Judge an emoji idea with the published factors",
    "Say who has a vote in the Unicode Consortium, and who doesn’t",
    "Explain why the same emoji can mean different things on two phones"
   ],
   "hook": {
    "q": "Anybody may propose a new emoji. You have to show how often people search for your idea, compared with one fixed word. Which word is it?",
    "options": [
     "Smile",
     "Elephant",
     "Pizza"
    ],
    "answer": 1,
    "reveal": "**Elephant.** The official guidelines ask for search graphs that put your idea next to *elephant*. Everybody uses the same measure, so the ideas can be compared. A petition with thousands of signatures, on the other hand, doesn’t count at all."
   },
   "learn": [
    {
     "h": "The elephant test",
     "body": [
      {
       "lead": "Emoji are in the same list as the letters of this sentence. So somebody has to say yes before a new one gets its number."
      },
      "That somebody is the **[[lang-unicode-consortium|Unicode Consortium]]**, the nonprofit organization behind the list from lesson 1. It takes proposals from anyone: a pupil, a scientist, a company. In 2026, the window was open from April 2 to July 31, with answers promised by the end of November. The next one opens in 2027.",
      "A proposal has a fixed form. It needs a name, sample pictures, reasons and evidence. The pictures must be clear at 18 by 18 pixels, which is tiny. The evidence comes from searches for words, books and videos, always next to *elephant*. If your idea is popular in one region and hardly known in English, you may add searches in that language.",
      "Only a very small percentage of ideas get through. A declined one has to wait four years before anybody can propose it again."
     ]
    },
    {
     "h": "Where emoji came from",
     "body": [
      "You’ll often read that one man in Japan invented emoji in 1999. The set that Shigetaka Kurita and his colleagues made for a phone company was important. The Computer History Museum calls it one of the earliest. Small pictures between letters are older: a computer system for teaching had them in the 1970s, and a well-known symbol font came out in 1990.",
      "In Japan, each phone company soon had its own set. A heart sent to a friend at another company could arrive as something else, or as nothing. You know this problem. It’s the old story of many lists.",
      "In 2000, somebody proposed emoji for Unicode, and nothing happened. Ten years later, the pictures were too common to ignore. Version 6.0 took in 608 new ones, so that messages from Japan could travel safely. In September 2026, there were 3,960 emoji, if you count every combination, skin tone and flag."
     ]
    },
    {
     "h": "What helps, and what doesn’t",
     "body": [
      "The guidelines are public, and they’re surprisingly clear. Here’s a short version:",
      {
       "table": [
        [
         "It helps if the emoji…",
         "It hurts if the idea…",
         "It’s an automatic no for…"
        ],
        [
         "can mean several things",
         "can already be shown with one or two others",
         "logos and brands"
        ],
        [
         "works well in combinations",
         "is very narrow: one kind of one dish",
         "a particular person or building"
        ],
        [
         "says something new",
         "opens a door without an end (“then we need every breed of dog”)",
         "gods and other holy figures"
        ],
        [
         "is easy to recognize when small",
         "will be forgotten in a few years",
         "pictures that contain words"
        ],
        [
         "is likely to be used a lot",
         "has only one argument: a similar thing is already there",
         "flags of places without an official code"
        ]
       ]
      },
      "Many good causes ask to get in. The committee doesn’t accept a cause as a reason, however good it is. It asks how people will use the picture in messages. An emoji stays forever once it’s in, because old messages must remain readable.",
      "Good evidence can turn an answer around. Bubble tea was declined at first, for lack of data, and approved in 2020. A person with a headscarf was proposed in 2016 by a 15-year-old, and it was accepted."
     ]
    },
    {
     "h": "Who has a vote?",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 300\"><rect class=\"d-rose\" x=\"20\" y=\"6\" width=\"300\" height=\"44\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"34\" y=\"25\">Anyone</text><text class=\"s\" x=\"34\" y=\"42\">writes a proposal, with evidence</text><path class=\"d-ink\" d=\"M170 51 v13 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-panel\" x=\"20\" y=\"66\" width=\"300\" height=\"44\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"34\" y=\"85\">A working group for emoji</text><text class=\"s\" x=\"34\" y=\"102\">compares the ideas and gives advice</text><path class=\"d-ink\" d=\"M170 111 v13 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"20\" y=\"126\" width=\"300\" height=\"44\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"34\" y=\"145\">The technical committee</text><text class=\"s\" x=\"34\" y=\"162\">votes, four times a year</text><path class=\"d-ink\" d=\"M170 171 v13 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"20\" y=\"186\" width=\"300\" height=\"44\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"34\" y=\"205\">The standard</text><text class=\"s\" x=\"34\" y=\"222\">a new number and a name</text><path class=\"d-ink\" d=\"M170 231 v13 m-5 -6 l5 6 l5 -6\" fill=\"none\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"20\" y=\"246\" width=\"300\" height=\"44\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"34\" y=\"265\">Makers of phones and apps</text><text class=\"s\" x=\"34\" y=\"282\">each draws a picture of its own</text></svg>",
       "alt": "Five boxes joined by arrows, from top to bottom. Anyone writes a proposal, with evidence. A working group for emoji compares the ideas and gives advice. The technical committee votes, four times a year. The standard gets a new number and a name. Makers of phones and apps each draw a picture of their own.",
       "cap": "The way of an emoji. Letters and signs go through the same committee."
      },
      "The technical committee makes the decision. Its voters are *members*. Full members have one vote each, and supporting members have half a vote. Private people and partner organizations can join in the discussion, without a vote.",
      "Who are they? In July 2026, there were eight full members, all of them companies: Adobe, Airbnb, Apple, Google, Meta, Microsoft, Salesforce and Translated. The four supporting members were two universities (Stanford and Berkeley), the government of the Indian state of Tamil Nadu, and India’s ministry for information technology. Not everybody comes each time. That month, only four of the companies and one university took part in the meeting.",
      "Is that fair? There are good arguments on both sides. An emoji is useless until the big companies draw it, so they need to be in the room. Still, billions of people write with this list, and most of them have no voice in it. The minutes of every meeting are public, and anyone can send comments."
     ]
    },
    {
     "h": "The same committee, and other people waiting",
     "body": [
      "Emoji get the headlines, but they’re a small part of the work. Version 18.0 added 13,007 characters, and only nine of them were new emoji. Most of the others were 11,328 old Chinese characters in the seal style. There were also new money signs, for the currencies of Oman, the United Arab Emirates and the Maldives.",
      "People also ask the same committee to add their scripts. In July 2026, Chisoi was moved from version 18.0 to 19.0. It was made in 1986 for the Kurmali language of eastern India. Ndiko Jonam, made for Luo in Kenya, has to wait until questions about rights are settled. For another new script, the experts asked two plain questions. Is it stable, or do its letters still change? Is a community really using it?",
      "The questions make sense, since a number can never be taken back. They also cost time, and a small community has no department for standards. That’s why helpers such as the Script Encoding Initiative from lesson 1 matter."
     ]
    },
    {
     "h": "One number, many drawings",
     "body": [
      "The committee decides on a number and a name. It doesn’t decide on the final picture. Each company draws its own, so your cheerful face may look nervous on a friend’s phone.",
      "Does that matter? In 2016, Hannah Miller and her colleagues asked people online to judge popular emoji from several companies. When two people looked at the *same* picture, they disagreed one time in four about whether it was positive, neutral or negative. With different pictures of the same emoji, they disagreed even more. The drawings have changed since then, but people still read faces differently.",
      "Many emoji are small groups of characters, called **[[lang-emoji-sequence|emoji sequences]]**. A thumb plus a skin tone makes 👍🏽. A flag is two letters of a country code, so 🇰🇪 is the letters K and E. A device that doesn’t know the combination shows the parts.",
      "Is emoji a universal language, then? Unicode itself says that emoji don’t replace written language. Try to write “The library is closed next Tuesday” with them. How the meaning changes from one group to another is a topic of {{chat-texts-cultures}}."
     ]
    },
    {
     "h": "Your turn: five ideas from the library",
     "body": [
      "The neighborhood library wants its own emoji. Visitors have put five ideas into a box. Judge each one with the table. Which would you send in, if you had to choose?",
      {
       "ol": [
        "A library card",
        "The library’s logo",
        "The face of a famous poet",
        "A bookmark with the word READ on it",
        "An open door with light behind it"
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "**Weak.** There’s already an identity card, 🪪. Together with 📚, it says nearly the same.",
        "**Automatic no.** Logos are excluded.",
        "**Automatic no.** So are particular people.",
        "**Automatic no** in this form, because of the word. A bookmark without text could be discussed. But 🔖 is already there.",
        "**The best of the five.** It can mean *welcome*, *we’re open* or *a new chance*. Its weak point is 🚪, which is quite close. You’d need strong search numbers."
       ]
      },
      "Did you defend another idea with a factor from the table? That’s fine. The committee weighs the factors too, and they don’t add up to a score."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "list": [
        "**“Apple invents the emoji.”** It draws its own versions, and it has one vote.",
        "**“Enough signatures will do it.”** Petitions aren’t evidence. Use is.",
        "**“Unicode refused our flag.”** It follows official codes for countries and regions, and it doesn’t decide who gets one.",
        "**“They only work on emoji.”** Nine of 13,007 new characters in 2026 were emoji."
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In September,** when the news shows “the new emoji.” They reach phones months later, with updates.",
        "**In a chat** where someone writes, “I only see two boxes.”",
        "**In your own message,** when a friendly face gets a cold answer. Perhaps it looked different over there."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-unicode-consortium",
        "lang-emoji-sequence",
        "lang-glyph"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u1-l5-x1",
     "after": 0,
     "type": "mcq",
     "q": "A town wants a new emoji of its favorite cake. It has collected 20,000 signatures. What will help its proposal to Unicode most?",
     "options": [
      {
       "t": "Collecting another 20,000 signatures before the summer",
       "why": "The guidelines don’t count petitions, however long they are."
      },
      {
       "t": "Showing how often people search for the cake, compared with *elephant*",
       "ok": true,
       "why": "The guidelines ask for this kind of evidence, because it shows how many people might use the emoji."
      },
      {
       "t": "Explaining that the cake is 200 years old and loved by everybody in town",
       "why": "It’s a nice story, but it doesn’t show that people would use the picture."
      },
      {
       "t": "Asking a phone company to draw a beautiful picture first",
       "why": "The drawing comes last, and each company makes its own."
      }
     ]
    },
    {
     "id": "t8u1-l5-x2",
     "after": 2,
     "type": "sort",
     "q": "Under Unicode’s rules for new emoji, what does each point do for a proposal?",
     "buckets": [
      "Helps the proposal",
      "Hurts the proposal",
      "Automatic no"
     ],
     "items": [
      {
       "t": "The picture can mean *growth*, *a garden* or *patience*",
       "b": 0,
       "why": "People can use this picture for several meanings, and the guidelines like that."
      },
      {
       "t": "A famous coffee company’s sign",
       "b": 2,
       "why": "The guidelines don’t allow logos and brands."
      },
      {
       "t": "Two existing emoji already say the same",
       "b": 1,
       "why": "If two emoji already say the same thing, a new one doesn’t add much."
      },
      {
       "t": "The statue in front of one city hall",
       "b": 2,
       "why": "The statue is one particular thing in one particular place, and the guidelines don’t allow that."
      },
      {
       "t": "“There’s a red one, so we need a green one”",
       "b": 1,
       "why": "You could go on like that with every color, so this argument counts against you."
      },
      {
       "t": "It’s still clear at 18 by 18 pixels",
       "b": 0,
       "why": "People see emoji at a small size, so the picture has to be clear there."
      },
      {
       "t": "A dance that became popular this summer",
       "b": 1,
       "why": "People may soon forget the dance, but the emoji’s number stays forever."
      }
     ]
    },
    {
     "id": "t8u1-l5-x3",
     "after": 3,
     "type": "order",
     "q": "Put the steps to a new emoji in order.",
     "items": [
      {
       "t": "Somebody checks that the idea isn’t on the list yet",
       "why": "Check this first. If the emoji already exists, nobody has to do the rest of the work."
      },
      {
       "t": "They send a proposal with pictures and search data",
       "why": "They can only send it during the time when proposals are open."
      },
      {
       "t": "A working group compares the ideas",
       "why": "The working group gives advice, but it doesn’t have the last word."
      },
      {
       "t": "The technical committee votes",
       "why": "In this step, the members with a vote decide."
      },
      {
       "t": "The new version of the standard gives it a number",
       "why": "Now the emoji is official, and it stays on the list."
      },
      {
       "t": "Phone makers draw it and send out an update",
       "why": "People can only use the emoji once their phones have a picture for it."
      }
     ]
    },
    {
     "id": "t8u1-l5-x4",
     "after": 3,
     "type": "number",
     "q": "In July 2026, Unicode’s technical committee had 8 full members with one vote each and 4 supporting members with half a vote each. How many votes were there in all?",
     "answer": 10,
     "tol": 0,
     "unit": "votes",
     "why": "8 × 1 = 8, and 4 × ½ = 2. Together, that’s 10.",
     "wrongs": [
      {
       "v": 12,
       "tol": 0,
       "why": "There are 12 members in all, but four of them have only half a vote."
      },
      {
       "v": 8,
       "tol": 0,
       "why": "You counted only the full members. The supporting members have votes too."
      },
      {
       "v": 6,
       "tol": 0,
       "why": "You gave every member half a vote, but the full members have one each."
      }
     ]
    },
    {
     "id": "t8u1-l5-x5",
     "after": 5,
     "type": "match",
     "q": "How is each emoji built?",
     "pairs": [
      [
       "☕",
       "One character",
       "The cup of coffee has a single number of its own."
      ],
      [
       "👍🏽",
       "A picture plus a skin tone",
       "The skin tone is a second character that comes after the thumb."
      ],
      [
       "🇰🇪",
       "Two letters of a country code",
       "The two letters are K and E, for Kenya."
      ],
      [
       "👩‍🚒",
       "Two pictures and an invisible joining character",
       "This emoji is made of a woman, the joining character and a fire engine."
      ]
     ]
    },
    {
     "id": "t8u1-l5-x6",
     "after": 5,
     "type": "mcq",
     "q": "In a 2016 study, two people looking at the same emoji disagreed one time in four about whether it felt positive, neutral or negative. What follows for your messages?",
     "options": [
      {
       "t": "Emoji are useless, because nobody understands them",
       "why": "In the study, the two people still agreed three times in four, so most of the time they understood an emoji the same way."
      },
      {
       "t": "People with the same phone always read a face the same way",
       "why": "In the study, people looked at the same picture and still disagreed at times."
      },
      {
       "t": "Everybody should change to phones from one company, so that the pictures match",
       "why": "Matching pictures wouldn’t be enough, because people also disagreed about one and the same picture."
      },
      {
       "t": "For an important message, put the feeling into words as well",
       "ok": true,
       "why": "If you also write how you feel, nobody has to guess, whichever picture appears."
      }
     ]
    },
    {
     "id": "t8u1-l5-x7",
     "after": 4,
     "type": "explain",
     "q": "A friend says, “Those people at Unicode waste their time on smileys while real languages are waiting.” Write a fair answer in three or four sentences.",
     "size": "3–4 sentences",
     "model": "Emoji are a small part of the work: in 2026, nine of 13,007 new characters. But it’s true that scripts are waiting, such as Ndiko Jonam from Kenya. Each one needs experts, evidence and a community that agrees on the letters. More help for small communities would speed that up more than fewer smileys.",
     "points": [
      "Uses a number: nine of 13,007",
      "Admits that some scripts really are waiting",
      "Names a reason for the wait, such as evidence, stability or rights"
     ]
    }
   ],
   "apply": {
    "intro": "Think like the committee for ten minutes.",
    "tasks": [
     {
      "t": "Half a page for a new emoji",
      "how": [
       "Choose a thing or a feeling that you often want to show and can’t.",
       "Look through the emoji on your phone first. Can two of them together do the job?",
       "Write its name, two or three meanings, and one honest weak point.",
       "Compare it with *elephant* in a free tool that shows search trends, if you have one at hand. No tool? Ask three people when they’d use it."
      ],
      "write": "Name: … It can mean: … I can’t show it now because: … Weak point: … Evidence: …"
     },
     {
      "t": "One face, three readers",
      "how": [
       "Choose a face that you use often. Don’t say what you mean by it.",
       "Ask three people of different ages or places: “What does this one say to you?”",
       "Write down their words, and compare."
      ],
      "write": "The face: … I mean: … Reader 1: … Reader 2: … Reader 3: … What I’ll do from now on: …"
     }
    ],
    "proof": "A half-page proposal, or three readings of one face."
   },
   "sources": [
    {
     "t": "Unicode Consortium (2026), Guidelines for submitting emoji proposals",
     "url": "https://www.unicode.org/emoji/proposals.html"
    },
    {
     "t": "Unicode Consortium (2026), Unicode Emoji, Technical Standard 51",
     "url": "https://www.unicode.org/reports/tr51/"
    },
    {
     "t": "Unicode Technical Committee (2026), Approved minutes of meeting 188",
     "url": "https://www.unicode.org/L2/L2026/26151.htm"
    },
    {
     "t": "Proposal to encode the Chisoi script (2022), document L2/22-218",
     "url": "https://www.unicode.org/L2/L2022/22218r3-chisoi.pdf"
    },
    {
     "t": "Unicode Consortium, The technical committee and its votes",
     "url": "https://www.unicode.org/consortium/utc.html"
    },
    {
     "t": "Unicode blog (2026), Announcing the Unicode Standard, Version 18.0",
     "url": "https://blog.unicode.org/2026/09/announcing-unicode-standard-version-180.html"
    },
    {
     "t": "Computer History Museum, Little emoji, big story",
     "url": "https://computerhistory.org/exhibits/little-emoji-big-story/"
    },
    {
     "t": "Miller and others (2016), “Blissfully happy” or “ready to fight”: varying interpretations of emoji, ICWSM",
     "url": "https://doi.org/10.1609/icwsm.v10i1.14757"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "t8u1-q01",
   "lesson": "t8u1-l1",
   "level": 1,
   "q": "What does Unicode give to every character?",
   "options": [
    {
     "t": "A drawing that looks the same on every device",
     "why": "The drawings come from fonts, and they can look different on every device."
    },
    {
     "t": "One number that’s the same everywhere",
     "ok": true,
     "why": "The number that Unicode gives to a character is called a code point."
    },
    {
     "t": "A sound, so that computers can read it aloud",
     "why": "The same character can have different sounds in different languages, so Unicode doesn’t list them."
    },
    {
     "t": "A place in the alphabet of each language",
     "why": "Every language has its own alphabetical order, and Unicode’s numbers don’t decide it."
    }
   ]
  },
  {
   "id": "t8u1-q02",
   "lesson": "t8u1-l1",
   "level": 1,
   "q": "Why does the ASCII list have exactly 128 places?",
   "options": [
    {
     "t": "It was built on seven bits",
     "ok": true,
     "why": "Each bit can be 0 or 1, so seven bits give you 128 different numbers."
    },
    {
     "t": "It holds the letters of 128 languages",
     "why": "ASCII doesn’t cover 128 languages. It has the letters for English and some signs."
    },
    {
     "t": "Early screens could show 128 letters in one line",
     "why": "The length of a line on the screen has nothing to do with the 128 places."
    },
    {
     "t": "Its makers counted all the letters of the world at that time",
     "why": "The makers planned the list for the United States, and the world has far more letters than that."
    }
   ]
  },
  {
   "id": "t8u1-q03",
   "lesson": "t8u1-l1",
   "level": 2,
   "q": "The word *señor* has five characters. How many bytes does it need in UTF-8?",
   "options": [
    {
     "t": "Five, one for each character",
     "why": "One byte is only enough for the 128 characters of ASCII, and the ñ isn’t one of them."
    },
    {
     "t": "Ten, because each character takes two",
     "why": "The plain letters take only one byte each."
    },
    {
     "t": "Six, because the ñ takes two",
     "ok": true,
     "why": "The four plain letters take one byte each and the ñ takes two, so 4 + 2 = 6."
    },
    {
     "t": "Seven, because the ñ takes three",
     "why": "The ñ takes only two bytes, like other Latin letters with one common mark."
    }
   ]
  },
  {
   "id": "t8u1-q04",
   "lesson": "t8u1-l1",
   "level": 2,
   "q": "Latin A and Greek Α look the same. Why do they have two numbers?",
   "options": [
    {
     "t": "Greece asked for its own number for each letter in Europe’s lists",
     "why": "Letters in Unicode don’t belong to a country."
    },
    {
     "t": "One of them is a little wider in most fonts",
     "why": "The width of a letter is a matter of drawing, so it’s up to the font."
    },
    {
     "t": "Unicode made a mistake that it can’t repair",
     "why": "It wasn’t a mistake. Unicode decided this on purpose and had good reasons."
    },
    {
     "t": "Their small forms differ, so a program must know which it has",
     "ok": true,
     "why": "The small forms are a and α. If both capitals had the same number, a program couldn’t know which small letter to use."
    }
   ]
  },
  {
   "id": "t8u1-q05",
   "lesson": "t8u1-l1",
   "level": 3,
   "q": "A shop’s form allows 20 *bytes* for a name. Who will reach the limit first?",
   "options": [
    {
     "t": "Somebody whose name has 15 plain Latin letters",
     "why": "Fifteen plain letters take 15 bytes, so there’s still room."
    },
    {
     "t": "Somebody whose name has 8 letters in Thai",
     "ok": true,
     "why": "Thai letters take three bytes each, and 8 × 3 = 24. That’s more than the form allows."
    },
    {
     "t": "Somebody whose name has 9 letters in Greek",
     "why": "Greek letters take two bytes each, and 9 × 2 = 18. The name just fits."
    },
    {
     "t": "Somebody whose name has 5 Chinese characters",
     "why": "These characters take three bytes each, and 5 × 3 = 15, so the name fits."
    }
   ]
  },
  {
   "id": "t8u1-q06",
   "lesson": "t8u1-l1",
   "level": 3,
   "q": "A community uses its own script every day, and it isn’t in Unicode. What’s the biggest practical problem?",
   "options": [
    {
     "t": "People can’t write it by hand anymore",
     "why": "People can still write with pen and paper, because that doesn’t need any numbers."
    },
    {
     "t": "Nobody is allowed to print books in it",
     "why": "People can still print books with special tools. It’s only harder."
    },
    {
     "t": "Texts can be sent as pictures, but not typed, searched or copied as text",
     "ok": true,
     "why": "The characters have no numbers, so a computer sees only a picture and no text."
    },
    {
     "t": "The language disappears from schools, because lessons need a script with numbers",
     "why": "Teachers can still use the script with pen, paper and chalk."
    }
   ]
  },
  {
   "id": "t8u1-q07",
   "lesson": "t8u1-l2",
   "level": 1,
   "q": "What does an empty box □ in a message usually mean?",
   "options": [
    {
     "t": "The device has no font for this character",
     "ok": true,
     "why": "The character’s number arrived, but your device has no drawing for it."
    },
    {
     "t": "The sender has deleted a letter",
     "why": "If the sender deletes a letter, you don’t see anything in its place."
    },
    {
     "t": "The message contains a virus that should be removed",
     "why": "A box is a harmless sign. It has nothing to do with a virus."
    },
    {
     "t": "The text was saved in the wrong language",
     "why": "A wrong language label can’t turn characters into boxes."
    }
   ]
  },
  {
   "id": "t8u1-q08",
   "lesson": "t8u1-l2",
   "level": 1,
   "q": "A page shows *cafÃ©*. Where did it go wrong?",
   "options": [
    {
     "t": "When it was typed",
     "why": "Nobody would type Ã and © there by accident."
    },
    {
     "t": "When it was drawn by the font",
     "why": "If the font didn’t have a drawing, you’d see a box."
    },
    {
     "t": "When it was opened with the wrong list",
     "ok": true,
     "why": "The é is saved as two bytes, and the wrong list turned them into two characters."
    },
    {
     "t": "When it was translated from French into English",
     "why": "A translation doesn’t split one letter into two."
    }
   ]
  },
  {
   "id": "t8u1-q09",
   "lesson": "t8u1-l2",
   "level": 2,
   "q": "You open a list of customers and see *JosÃ©*. What should you do first?",
   "options": [
    {
     "t": "Replace each Ã© with é and save the file",
     "why": "Other names may have other wrong signs in them, and you could make the file worse."
    },
    {
     "t": "Close it without saving, and open it again as UTF-8",
     "ok": true,
     "why": "The file itself is probably fine, and it was only opened with the wrong list."
    },
    {
     "t": "Ask José to write the name without the accent",
     "why": "José’s name is spelled correctly, so the program has to change and not José."
    },
    {
     "t": "Install a new font for French and Spanish names, and restart",
     "why": "The font is already drawing Ã and ©, and those are the wrong characters. A new font would draw them too."
    }
   ]
  },
  {
   "id": "t8u1-q10",
   "lesson": "t8u1-l2",
   "level": 2,
   "q": "Which of these texts is probably lost for good?",
   "options": [
    {
     "t": "A row of empty boxes in a chat",
     "why": "The characters are still there, and another device can show them."
    },
    {
     "t": "*KrakÃ³w* on a web page",
     "why": "The right bytes are still there. They were only read with the wrong list."
    },
    {
     "t": "*Ðóññêèé* in an old file from another office",
     "why": "This text was saved with one old list and read with another, and you can undo that."
    },
    {
     "t": "*?????* in a saved database of names",
     "ok": true,
     "why": "The letters were never stored in the database. It only has question marks."
    }
   ]
  },
  {
   "id": "t8u1-q11",
   "lesson": "t8u1-l2",
   "level": 3,
   "q": "Before 2019, many phones in Myanmar used Zawgyi. Why was that a problem, although it worked on those phones?",
   "options": [
    {
     "t": "Its numbers clashed with the shared standard, so texts and searches failed elsewhere",
     "ok": true,
     "why": "The same number meant one thing in Zawgyi and another in Unicode."
    },
    {
     "t": "It could show Burmese only in black and white",
     "why": "The problem had nothing to do with color."
    },
    {
     "t": "It was written from right to left, unlike the standard, so readers had to learn a second way",
     "why": "Burmese runs from left to right in both systems."
    },
    {
     "t": "It cost money for each message that people sent or received",
     "why": "Zawgyi was easy to get, and that’s why so many people used it."
    }
   ]
  },
  {
   "id": "t8u1-q12",
   "lesson": "t8u1-l2",
   "level": 3,
   "q": "A new script joined Unicode this September. Your phone still shows boxes for it. What’s the best explanation?",
   "options": [
    {
     "t": "The phone company has refused the script",
     "why": "You can’t tell that from the boxes. The company may only need more time."
    },
    {
     "t": "The number exists now, and fonts and updates come later",
     "ok": true,
     "why": "This can take years. Adlam waited from 2016 to 2019 for one large system."
    },
    {
     "t": "The new characters are too large for a phone screen",
     "why": "New characters aren’t larger than others, so they fit on the screen."
    },
    {
     "t": "The sender forgot to save the text as UTF-8",
     "why": "If the encoding were wrong, you’d see strange letters and not boxes."
    }
   ]
  },
  {
   "id": "t8u1-q13",
   "lesson": "t8u1-l3",
   "level": 1,
   "q": "The character for *straight* is drawn a little differently for Chinese, Japanese and Korean readers. What do the drawings have in common?",
   "options": [
    {
     "t": "The same font",
     "why": "The drawings come from different fonts, or from different parts of one font."
    },
    {
     "t": "The same number in Unicode",
     "ok": true,
     "why": "All the drawings share one number, and each region has its own habit of drawing the character."
    },
    {
     "t": "The same pronunciation in all three languages",
     "why": "Each language has its own way to say the word."
    },
    {
     "t": "The same meaning as the English letter I",
     "why": "The character is a word, not a Latin letter."
    }
   ]
  },
  {
   "id": "t8u1-q14",
   "lesson": "t8u1-l3",
   "level": 1,
   "q": "Which label says that a text is in Japanese?",
   "options": [
    {
     "t": "`jp`",
     "why": "`jp` is the ending for Japan in web addresses, not the label for the language."
    },
    {
     "t": "`jpn-JP-kanji`",
     "why": "This label is much too long. It should be as short as possible."
    },
    {
     "t": "`zh-Hant`",
     "why": "`zh-Hant` means Chinese in traditional characters."
    },
    {
     "t": "`ja`",
     "ok": true,
     "why": "`ja` stands for Japanese, and these two letters are enough."
    }
   ]
  },
  {
   "id": "t8u1-q15",
   "lesson": "t8u1-l3",
   "level": 2,
   "q": "Simplified 国 and traditional 國 both mean *country*. How does Unicode treat them?",
   "options": [
    {
     "t": "As one number, and the font shows the right one",
     "why": "The two forms are too different, so a font can’t switch between them."
    },
    {
     "t": "As one number with a label for each region, which the font then reads",
     "why": "A label only says which language a text is in. It doesn’t decide how many numbers there are."
    },
    {
     "t": "As two numbers, because the basic forms are different",
     "ok": true,
     "why": "Because they’re two characters, the text has to be converted to change one into the other."
    },
    {
     "t": "It holds only the older one of them",
     "why": "Both characters are in Unicode, the older one and the simplified one."
    }
   ]
  },
  {
   "id": "t8u1-q16",
   "lesson": "t8u1-l3",
   "level": 2,
   "q": "What was the main point of Masataka Ohta’s criticism of Unicode in 1995?",
   "options": [
    {
     "t": "The number alone doesn’t tell you which language a text is in",
     "ok": true,
     "why": "A program that sees only the number needs extra information to know the language."
    },
    {
     "t": "The list had too few characters for Japanese newspapers",
     "why": "Ohta criticized the shared numbers, not the size of the list."
    },
    {
     "t": "Computers were too slow for Chinese characters",
     "why": "Ohta didn’t say anything about speed. His criticism was about the numbers."
    },
    {
     "t": "Each country should give up its own fonts and use a single one",
     "why": "Ohta worried about the opposite: he feared that the right shapes would get lost."
    }
   ]
  },
  {
   "id": "t8u1-q17",
   "lesson": "t8u1-l3",
   "level": 3,
   "q": "A page mixes Chinese and Japanese paragraphs. Readers of both say that some characters look slightly foreign. What’s the best repair?",
   "options": [
    {
     "t": "Write the page in English instead",
     "why": "The readers wanted the text in their own languages, and you’d be taking it away from them."
    },
    {
     "t": "Use pictures of the text, one for each language",
     "why": "Nobody can search or copy a picture of a text, or listen to it."
    },
    {
     "t": "Look for other characters that have the right shape, and type the whole text again",
     "why": "The characters are already right, so you’d type the same ones again."
    },
    {
     "t": "Label each paragraph with its own language, and give each a fitting font",
     "ok": true,
     "why": "With the labels, the device knows which shapes the readers of each language are used to."
    }
   ]
  },
  {
   "id": "t8u1-q18",
   "lesson": "t8u1-l3",
   "level": 3,
   "q": "“American companies merged the characters of East Asia without asking anyone there.” Which fact speaks most strongly against this?",
   "options": [
    {
     "t": "Xerox was already comparing the sets in 1986",
     "why": "Xerox is an American company, so this fact doesn’t answer the claim."
    },
    {
     "t": "A Japanese library proposed a shared set in 1980, and experts from the region helped to build it",
     "ok": true,
     "why": "The fact shows that the idea and the work came from the region too."
    },
    {
     "t": "Chinese characters are more than a thousand years old",
     "why": "It’s true that they’re very old, but that doesn’t tell you who decided about the list."
    },
    {
     "t": "The list now has more than 100,000 of them",
     "why": "The size of the list doesn’t show who was asked."
    }
   ]
  },
  {
   "id": "t8u1-q19",
   "lesson": "t8u1-l4",
   "level": 1,
   "q": "In which order are the letters of an Arabic word stored?",
   "options": [
    {
     "t": "From the left side of the screen to the right",
     "why": "The memory doesn’t know where a letter appears on the screen."
    },
    {
     "t": "In alphabetical order, to save room",
     "why": "If the letters were in alphabetical order, nobody could put the word together again."
    },
    {
     "t": "From the last letter to the first",
     "why": "Many people believe this about Arabic, but it isn’t true."
    },
    {
     "t": "In the order in which people read them",
     "ok": true,
     "why": "The letter that you read first is also stored first."
    }
   ]
  },
  {
   "id": "t8u1-q20",
   "lesson": "t8u1-l4",
   "level": 1,
   "q": "What does *text shaping* mean?",
   "options": [
    {
     "t": "Software picks and joins the right shapes of the letters",
     "ok": true,
     "why": "Without text shaping, nobody could read Arabic or Hindi on a screen."
    },
    {
     "t": "Writing a text so that it has a clear beginning, middle and end",
     "why": "A clear beginning, middle and end make a good text, but that’s up to the writer and not the software."
    },
    {
     "t": "Making a text narrower so that it fits the screen",
     "why": "When software fits a text to the screen, it’s called layout."
    },
    {
     "t": "Changing a printed text into a digital one",
     "why": "Turning a printed text into a digital one is called text recognition."
    }
   ]
  },
  {
   "id": "t8u1-q21",
   "lesson": "t8u1-l4",
   "level": 2,
   "q": "CAPITALS stand for a right-to-left script. Memory holds `Bus to PORT leaves`. What appears in an English line?",
   "options": [
    {
     "t": "`Bus to PORT leaves`",
     "why": "The word in capitals runs from right to left, so it can’t look the same as in memory."
    },
    {
     "t": "`sevael PORT ot suB`",
     "why": "The English words still run from left to right."
    },
    {
     "t": "`Bus to TROP leaves`",
     "ok": true,
     "why": "Only the word in capitals is drawn from the right, so PORT becomes TROP."
    },
    {
     "t": "`leaves PORT to Bus`",
     "why": "In an English line, the parts stay in their places."
    }
   ]
  },
  {
   "id": "t8u1-q22",
   "lesson": "t8u1-l4",
   "level": 2,
   "q": "Hindi and Thai both have vowels to the left of a consonant. What’s the difference in memory?",
   "options": [
    {
     "t": "Hindi stores no vowels at all",
     "why": "Hindi does store its vowels. The short i, for example, has its own number."
    },
    {
     "t": "Hindi stores the vowel after the consonant, and Thai stores it before",
     "ok": true,
     "why": "Each language follows the habits of older standards in its country."
    },
    {
     "t": "Thai stores vowels in a separate file",
     "why": "The vowels are in the same row as the other characters."
    },
    {
     "t": "Both store the vowel twice, once on each side of the consonant, to be safe",
     "why": "Each vowel has one number and is stored only once."
    }
   ]
  },
  {
   "id": "t8u1-q23",
   "lesson": "t8u1-l4",
   "level": 3,
   "q": "A tattoo studio shows you an Arabic word on its screen. The letters stand apart. What’s the best advice?",
   "options": [
    {
     "t": "It’s fine, since separate letters are only another style of writing",
     "why": "In Arabic, the letters join in print and in handwriting, so this word isn’t written correctly."
    },
    {
     "t": "Turn the word around, and the letters will join",
     "why": "If you turn the word around, the order is wrong and the letters still don’t join."
    },
    {
     "t": "Choose a bolder font from the same program",
     "why": "The program itself doesn’t join the letters, so another font may not help."
    },
    {
     "t": "Stop, use a program that joins them, and ask a reader",
     "ok": true,
     "why": "A tattoo stays on the skin, so it’s worth asking somebody who can read it."
    }
   ]
  },
  {
   "id": "t8u1-q24",
   "lesson": "t8u1-l4",
   "level": 3,
   "q": "Why does a Thai text need more work than an English one when a program looks for single words?",
   "options": [
    {
     "t": "Thai words are much longer than English ones",
     "why": "The length of the words doesn’t make the search difficult."
    },
    {
     "t": "Nothing marks the end of a word, so the program has to work it out",
     "ok": true,
     "why": "The program has to use dictionaries and look at the whole sentence."
    },
    {
     "t": "Thai is written from right to left, and the program has to turn it",
     "why": "Thai runs from left to right, just like English."
    },
    {
     "t": "Each Thai letter has four different numbers",
     "why": "Each Thai letter has only one number."
    }
   ]
  },
  {
   "id": "t8u1-q25",
   "lesson": "t8u1-l5",
   "level": 1,
   "q": "Who may send in a proposal for a new emoji?",
   "options": [
    {
     "t": "Only members of the Unicode Consortium",
     "why": "The members vote, but other people can send in proposals too."
    },
    {
     "t": "Only companies that make phones",
     "why": "Phone makers draw the pictures later, when the emoji is already on the list."
    },
    {
     "t": "Only artists with a finished drawing in the right size",
     "why": "A proposal needs sample pictures, but you don’t have to be an artist to make them."
    },
    {
     "t": "Anybody, while the yearly window is open",
     "ok": true,
     "why": "Even pupils have sent in proposals."
    }
   ]
  },
  {
   "id": "t8u1-q26",
   "lesson": "t8u1-l5",
   "level": 1,
   "q": "Who draws the emoji that you see on your phone?",
   "options": [
    {
     "t": "The person who proposed it",
     "why": "The person who proposes an emoji sends only a sample picture."
    },
    {
     "t": "The technical committee of Unicode",
     "why": "The committee decides on the number and the name, but not on the picture you see."
    },
    {
     "t": "The maker of your phone or app",
     "ok": true,
     "why": "Each company draws its own, so the same emoji looks different on other phones."
    },
    {
     "t": "A museum that keeps the original drawings",
     "why": "Museums only collect emoji. Your phone doesn’t get its pictures from them."
    }
   ]
  },
  {
   "id": "t8u1-q27",
   "lesson": "t8u1-l5",
   "level": 2,
   "q": "Which argument helps a proposal for a new emoji most?",
   "options": [
    {
     "t": "“There’s already a cat, so we need a hamster and a rabbit.”",
     "why": "In the guidelines, “X exists, so we need Y” counts against an idea."
    },
    {
     "t": "“People could use it for *patience*, *slow* and *old*.”",
     "ok": true,
     "why": "If people can use an emoji for several meanings, its chances are better."
    },
    {
     "t": "“Our charity would be very happy.”",
     "why": "The guidelines don’t accept a good cause as a reason."
    },
    {
     "t": "“It’s the most popular song of this summer.”",
     "why": "By next summer, people may have forgotten the song."
    }
   ]
  },
  {
   "id": "t8u1-q28",
   "lesson": "t8u1-l5",
   "level": 2,
   "q": "Why is an emoji never taken off the list again?",
   "options": [
    {
     "t": "Its inventor has a right to it",
     "why": "Nobody owns the number of an emoji, not even its inventor."
    },
    {
     "t": "The committee has no time to check old emoji",
     "why": "The committee has a rule about this, so it isn’t a question of time."
    },
    {
     "t": "Phone companies have paid for the drawings",
     "why": "The rule has nothing to do with money."
    },
    {
     "t": "Old messages must stay readable",
     "ok": true,
     "why": "If a number lost its meaning, old texts would have holes in them."
    }
   ]
  },
  {
   "id": "t8u1-q29",
   "lesson": "t8u1-l5",
   "level": 3,
   "q": "“Emoji are a universal language.” Which answer fits the evidence best?",
   "options": [
    {
     "t": "Yes, because the numbers are the same in every country, so everybody understands the same thing",
     "why": "The numbers are the same everywhere, but people don’t always understand the same thing."
    },
    {
     "t": "Yes, because a picture means the same to everybody",
     "why": "In one study, people disagreed one time in four about the same picture."
    },
    {
     "t": "No, because each country has a list of its own",
     "why": "There’s only one shared list now. Different lists were used before Unicode."
    },
    {
     "t": "No, because people read the same picture differently, and it can’t replace sentences",
     "ok": true,
     "why": "Even Unicode’s own standard says that emoji don’t replace written language."
    }
   ]
  },
  {
   "id": "t8u1-q30",
   "lesson": "t8u1-l5",
   "level": 3,
   "q": "A small community asks for its script to be added to Unicode. The committee asks if the letters are still changing. Why?",
   "options": [
    {
     "t": "A number can’t be taken back, so the letters should be settled first",
     "ok": true,
     "why": "If the letters change later, the old forms stay on the list even though nobody uses them."
    },
    {
     "t": "It wants to choose the most beautiful form of each letter",
     "why": "It doesn’t matter how beautiful the letters are, and the community decides on them itself."
    },
    {
     "t": "New scripts have to look like the Latin alphabet",
     "why": "Adlam, N’Ko and many other scripts don’t look like the Latin alphabet."
    },
    {
     "t": "The members have to learn the script before they can vote",
     "why": "The members don’t have to learn the script. They rely on experts and on the community."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "lang-unicode",
   "title": "Unicode: a number for every character",
   "aka": [
    "Unicode Standard",
    "code point",
    "UTF-8",
    "ASCII",
    "character set"
   ],
   "tags": [
    "languages",
    "text",
    "computers"
   ],
   "checked": "2026-12",
   "summary": "How computers store letters as numbers, what UTF-8 does with them, and how to count the room that a text needs.",
   "levels": {
    "starter": [
     "A computer stores text as numbers. **Unicode** is the shared list that says which number belongs to which character. So an é that you type in Lima is still an é in Hanoi.",
     {
      "list": [
       "**Code point:** the number, such as U+00E9 for é",
       "**Encoding:** the way that the number is saved, nearly always [[utf-8|UTF-8]]",
       "**Glyph:** the drawing, which comes from a [[font]]"
      ]
     },
     "Before Unicode, there were hundreds of lists, and one number could mean a French letter here and a Greek one there. The first version came out in 1991. In September 2026, version 18.0 held 172,808 characters from 175 scripts.",
     "The list isn’t complete. The Script Encoding Initiative counts more than 150 scripts that are still missing. Some are ancient, and others are used today.",
     {
      "key": "Unicode knows characters and not languages. English, Swahili and Vietnamese share the same Latin a."
     }
    ],
    "builder": [
     "**Count the room.** In UTF-8, characters take one to four bytes.",
     {
      "table": [
       [
        "Characters",
        "Bytes"
       ],
       [
        "English letters, digits, common signs",
        "1"
       ],
       [
        "Latin letters with one common mark, Greek, Cyrillic, Hebrew, Arabic, N’Ko",
        "2"
       ],
       [
        "Most scripts of South and Southeast Asia, Ethiopic, Chinese, Japanese, Korean",
        "3"
       ],
       [
        "Most emoji, Adlam, rare Chinese characters",
        "4"
       ]
      ]
     },
     "**Why it matters.** A form with a limit of 20 bytes takes a name of 20 plain letters, and only 6 letters of a Thai name. If you order or test a form, ask for a limit in characters, and make it generous.",
     "**Text messages** are a special case. One part holds up to 160 characters from a small set, or 70 as soon as a single character is outside it. One emoji can turn one part into three.",
     "**Find a number.** The code charts on Unicode’s website show every character with its number and name. The name is a good search word. ₹, for example, is INDIAN RUPEE SIGN, U+20B9.",
     "**Twins.** Latin A, Greek Α and Cyrillic А look the same and have three numbers. A search for one doesn’t find the others. Criminals use this for false web addresses. If an address surprises you, type it yourself.",
     "**Say it in one line** when you order a website or a database: “All text in UTF-8, from the form to the backup.” Most trouble comes from one old part in the chain."
    ],
    "pro": [
     "**The space.** Code points run from U+0000 to U+10FFFF. That makes 17 planes of 65,536 places, or 1,114,112. Living scripts are mostly in plane 0. Most emoji, Adlam and many historic scripts are in plane 1, and rarer Chinese characters fill planes 2 and 3.",
     "**The 16-bit dream.** Joe Becker’s paper from 1988 planned 16 bits for each character. When that became too small, UTF-16 kept old programs alive: characters beyond plane 0 take a pair of 16-bit units, called *surrogates*. That’s why some programming languages say that 🙂 has a length of 2.",
     "**UTF-8 in detail.** The first byte tells how many follow, and each following byte begins with the bits 10. A program can start in the middle of a file and find the next character. The rules forbid longer forms than necessary, because attackers used them to slip past filters. RFC 3629 describes this.",
     "**Stability.** In 1996, version 2.0 moved the Korean syllables to other numbers. People have called it the “Korean mess,” and the committees promised never to do such a thing again. Characters are never moved or removed now. A wrong name stays wrong, with a correction beside it.",
     "**Characters and what people see.** One visible sign can be several code points: a letter and a mark, a Hindi syllable or a family emoji. For cursor movement, deleting and length limits, count *grapheme clusters* (what a reader sees as one sign), and not code points.",
     "**Properties.** Each character comes with data: its kind, its direction, its capital form, its value if it’s a digit. Software for sorting, searching and line breaks depends on these tables, so a new version of Unicode is mostly an update of data."
    ]
   },
   "sources": [
    {
     "t": "The Unicode Standard, Version 18.0.0",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/"
    },
    {
     "t": "Unicode 18.0 character counts",
     "url": "https://www.unicode.org/versions/stats/charcountv18_0.html"
    },
    {
     "t": "RFC 3629: UTF-8",
     "url": "https://www.rfc-editor.org/rfc/rfc3629.txt"
    },
    {
     "t": "RFC 5724: SMS message lengths",
     "url": "https://www.rfc-editor.org/rfc/rfc5724.txt"
    },
    {
     "t": "Script Encoding Initiative, About us",
     "url": "https://sei.berkeley.edu/about-us/"
    }
   ],
   "related": [
    "lang-garbled-text",
    "lang-han-characters",
    "lang-complex-text",
    "lang-emoji-process",
    "bits-bytes"
   ]
  },
  {
   "id": "lang-garbled-text",
   "title": "Garbled text and empty boxes: a repair guide",
   "aka": [
    "mojibake",
    "tofu",
    "Ã©",
    "�",
    "Zawgyi"
   ],
   "tags": [
    "languages",
    "text",
    "troubleshooting"
   ],
   "checked": "2026-12",
   "summary": "Look at the signs, find the step that failed, and choose a repair that doesn’t make things worse.",
   "levels": {
    "starter": [
     "Text can go wrong in four steps: when it’s typed, saved, opened or drawn. The signs tell you which one it was.",
     {
      "table": [
       [
        "You see",
        "It means",
        "Do this"
       ],
       [
        "Ã©, â€™",
        "Opened with the wrong list",
        "Open it again as UTF-8"
       ],
       [
        "�",
        "Bytes that made no sense here",
        "Go back to the original file"
       ],
       [
        "□",
        "No font for this character",
        "Update, or use another device"
       ],
       [
        "?????",
        "Perhaps never saved",
        "Ask for the text again"
       ]
      ]
     },
     {
      "ol": [
       "Don’t correct it by hand.",
       "Close the file without saving.",
       "Find the original, and open it as UTF-8.",
       "Check a name that you know."
      ]
     },
     "An empty box is good news in a way. The text has arrived, and only the drawing is missing. If you forward it to somebody with the right font, they can read it.",
     {
      "warn": "Never paste a private text into a “repair” website."
     }
    ],
    "builder": [
     "**Know the pattern.** In UTF-8, characters outside the plain English set take two to four bytes. An old one-byte list turns each byte into a sign of its own.",
     {
      "table": [
       [
        "Should be",
        "Looks like"
       ],
       [
        "é",
        "Ã©"
       ],
       [
        "ü",
        "Ã¼"
       ],
       [
        "ó",
        "Ã³"
       ],
       [
        "’",
        "â€™"
       ],
       [
        "€",
        "â‚¬"
       ],
       [
        "🙂",
        "ðŸ™‚"
       ]
      ]
     },
     "If you see Ã followed by a sign, think of a Latin letter with a mark. If you see â€, think of curly quotation marks or a dash.",
     "**The other direction** gives �. An old file in a one-byte list, opened as UTF-8, has bytes that break the rules. The program shows one � for each. If you save now, the letters are gone, since the file then holds the sign and not the letter.",
     "**The right number of letters, all wrong,** is a mix-up of two old lists. *Русский* becomes *Ðóññêèé* when a Cyrillic file for Windows is read with the Western list. Open it as “Cyrillic (Windows)” and save it as UTF-8.",
     "**Twice garbled.** If one é has become four strange signs, somebody has opened it wrongly, saved it and opened it wrongly again. It can often be undone, one step at a time. Ask for help, and work on a copy.",
     "**Boxes.** Try these in order: another app on the same device, a system update, a font for that script, another device. For very new characters, only waiting helps. The number comes first, and fonts follow months or years later."
    ],
    "pro": [
     "**Undoing it.** Classic mojibake is a decoding error, so you can reverse it. Encode the garbled text with the list that was used wrongly (often Windows-1252), and decode the bytes as UTF-8. In Python: `s.encode(\"cp1252\").decode(\"utf-8\")`. If it fails, some bytes had no character in the wrong list and may be lost. A few fields of a database may be right already, so test each row before you change it.",
     "**Declare it.** Name the encoding in every link of the chain: the HTTP header or `<meta charset=\"utf-8\">`, the database and its connection, the export and the import. For CSV files, some spreadsheet programs recognize UTF-8 only if the file begins with a *byte order mark*, three bytes that other programs may show as ï»¿.",
     "**Guessing has limits.** Programs that detect an encoding compare the bytes with typical patterns of languages. Short texts give them little to work with. Names and single words are the worst case.",
     "**Zawgyi and Unicode.** For years, most phones in Myanmar used a font called Zawgyi, which gave the Unicode numbers of the Burmese script other meanings. The two can’t be told apart with certainty, and no font can serve both. October 1, 2019 was the official day for the change to Unicode. Old posts, archives and databases still have to be converted. If you work with Burmese text from before 2020, ask which system it’s in.",
     "**Lost on the way in.** `?` in stored data shows that a program replaced what it couldn’t write. Look for the old component, for example a mail gateway, a label printer or a column in the wrong format. Test every new form with four names: one in Latin letters with marks, one in Thai or Hindi, one in Arabic or Hebrew, and one with a rare Chinese character."
    ]
   },
   "sources": [
    {
     "t": "Unicode, Display problems?",
     "url": "https://www.unicode.org/help/display_problems.html"
    },
    {
     "t": "W3C, Character encodings for beginners",
     "url": "https://www.w3.org/International/questions/qa-what-is-encoding"
    },
    {
     "t": "Unicode, FAQ: Myanmar scripts and languages",
     "url": "https://www.unicode.org/faq/myanmar.html"
    },
    {
     "t": "Liao (2017), Encoding for access: how Zawgyi success impedes full participation in digital Myanmar, ACM Computers and Society",
     "url": "https://doi.org/10.1145/3040489.3040493"
    }
   ],
   "related": [
    "lang-unicode",
    "csv-files",
    "csv-python"
   ]
  },
  {
   "id": "lang-han-characters",
   "title": "Shared Chinese characters, and language labels",
   "aka": [
    "Han unification",
    "CJK",
    "language tag",
    "zh-Hans",
    "zh-Hant",
    "lang attribute",
    "locale"
   ],
   "tags": [
    "languages",
    "Chinese",
    "Japanese",
    "Korean",
    "web"
   ],
   "checked": "2026-12",
   "summary": "Why one number can have several correct shapes, and how a short label brings back the right one.",
   "levels": {
    "starter": [
     "Chinese, Japanese, Korean and Vietnamese have shared thousands of characters. Unicode gives a shared character **one number**, even if each region draws it a little differently. The [[font]] decides which drawing appears.",
     "So a Japanese text can appear in Chinese shapes. All the words are right, and Japanese readers still feel that something is odd. The repair is a **language label**:",
     {
      "table": [
       [
        "Label",
        "Language"
       ],
       [
        "`ja`",
        "Japanese"
       ],
       [
        "`ko`",
        "Korean"
       ],
       [
        "`zh-Hans`",
        "Chinese, simplified characters"
       ],
       [
        "`zh-Hant`",
        "Chinese, traditional characters"
       ]
      ]
     },
     "With the label, the device can choose a fitting font. A [[screen-reader]] can choose the right voice, too. Without one, the device guesses, often from the order of the languages in its settings.",
     {
      "key": "The number says which character. The label says whose habits. A good page gives both."
     }
    ],
    "builder": [
     "**Who decided?** Japan’s National Diet Library proposed a shared set in 1980. Engineers in the United States worked on the idea from 1986. Experts from China, Japan, South Korea and other places then met several times, and the first shared list was finished in 1992. Characters from Vietnam followed.",
     "**Three rules, in plain words:**",
     {
      "list": [
       "Did an older national standard keep two forms apart? Then they have two numbers, like 高 and 髙.",
       "Are they different words that look alike? Two numbers, like 土 (*earth*) and 士 (*scholar*).",
       "Is it one word in one basic form? One number, whatever the small differences are."
      ]
     },
     "**Simplified and traditional** forms usually have two numbers when they differ clearly, like 国 and 國. A font can’t turn one into the other. Conversion isn’t always one to one, either. Simplified 台 can stand for several traditional characters, so a reader has to check the result.",
     "**How to label.** In a web page, write `lang=\"ja\"` on the page, or on a part of it. In a word processor, select the text and choose the language for checking spelling. On a printed sign, choose a font that was made for the language, and say so to the printer.",
     "**Short is good.** Use `ko` and not `ko-KR`, unless the region makes a difference. Languages aren’t countries: Japanese is `ja` and not `jp`, and Korean is `ko` and not `kr`."
    ],
    "pro": [
     "**The criticism.** In RFC 1815 (1995), Masataka Ohta argued that a program needs extra information to show a shared character properly, and that mixed Chinese and Japanese text wasn’t practical without it. Today’s answer is information outside the characters: language tags and fonts for each region. Plain text still has no such place, so file names, chat messages and database fields depend on the device’s guess.",
     "**Corrections.** Some characters had been joined by mistake, and later versions separated them, up to version 18.0. The group behind this work has experts from China, Hong Kong, Macao, Japan, South Korea, Taiwan, Vietnam, the United Kingdom and the Unicode Consortium. Version 18.0 holds 102,999 Han characters.",
     "**Exact forms for names.** An *ideographic variation sequence* is a character followed by an invisible selector, which asks for one registered form. Government and publishing systems use them for family names. Check that the font, the database and the search all handle the extra code point.",
     "**How a tag is built.** Language, then script, then region: `zh-Hant-HK`. The rules are in BCP 47, and the subtags are in a public registry. `es-419` uses a United Nations number for Latin America. `az-Latn` names the script, because Azerbaijani is written in more than one.",
     "**What else the label does.** It guides hyphenation, quotation marks in some styles, spelling checks, speech, Braille and machine translation. A wrong label can be worse than none: a screen reader will read Spanish with English sounds.",
     "**Design.** Large font families keep one design with regional shapes. Order the fonts with care: if a Chinese font comes first in a list for a Japanese page, its shapes win for all shared characters."
    ]
   },
   "sources": [
    {
     "t": "Unicode, FAQ: Chinese and Japanese",
     "url": "https://www.unicode.org/faq/han_cjk.html"
    },
    {
     "t": "The Unicode Standard 18.0, Appendix E",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/appendix-e/"
    },
    {
     "t": "The Unicode Standard 18.0, Chapter 18: East Asia",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-18/"
    },
    {
     "t": "RFC 1815 (1995)",
     "url": "https://www.rfc-editor.org/rfc/rfc1815.txt"
    },
    {
     "t": "W3C, Language tags in HTML and XML",
     "url": "https://www.w3.org/International/articles/language-tags/"
    }
   ],
   "related": [
    "lang-unicode",
    "multilingual-typography",
    "japanese-writing-system"
   ]
  },
  {
   "id": "lang-complex-text",
   "title": "Text that turns, joins and moves",
   "aka": [
    "bidi",
    "right to left",
    "text shaping",
    "Arabic text",
    "Hebrew text",
    "Devanagari",
    "Thai word breaks"
   ],
   "tags": [
    "languages",
    "Arabic",
    "Hebrew",
    "Hindi",
    "Thai"
   ],
   "checked": "2026-12",
   "summary": "What software does between memory and screen for Arabic, Hebrew, Hindi and Thai, and how to spot a mistake.",
   "levels": {
    "starter": [
     "Text is stored in the order in which people write and read it. The first letter comes first in memory, in Arabic as in English. The rest happens on the way to the screen:",
     {
      "list": [
       "**Turning:** Arabic and Hebrew lines run from right to left.",
       "**Joining:** Arabic letters connect, and change their shape.",
       "**Moving:** in Hindi, one vowel is drawn before the letter that it follows.",
       "**Finding words:** Thai has no spaces between words, so the software has to look for them ([[lang-word-segmentation|word segmentation]])."
      ]
     },
     "You can check a sign without reading it. Three things show that a program has failed: Arabic letters that stand apart, a word in reverse order, and a small dotted circle ◌ under or beside a mark.",
     {
      "warn": "Don’t repair a word by typing it from the end. The text is right, and the program is the problem. Use a program that supports the script, and ask a reader."
     }
    ],
    "builder": [
     "**Two directions in one line.** Letters have a fixed direction. Digits run from left to right in Arabic and Hebrew too, but from right to left in N’Ko and Adlam. Spaces and most punctuation marks are neutral, and they follow the text around them. That’s why a question mark or a bracket jumps to the wrong side.",
     {
      "table": [
       [
        "Problem",
        "Repair"
       ],
       [
        "The final mark is at the wrong end",
        "Set the direction of the paragraph"
       ],
       [
        "A Hebrew name disturbs the English line around it",
        "Isolate the name (in a web page, `<bdi>`)"
       ],
       [
        "Groups of a phone number change places",
        "Isolate the number, left to right"
       ],
       [
        "The whole page feels wrong",
        "Mirror the layout as well as the text"
       ]
      ]
     },
     "**Letters that join.** You type one Arabic letter, and one number is stored. The font picks one of up to four shapes. Lām followed by alif becomes one drawing, لا. If the letters stand apart, the program can’t shape text.",
     "**Hindi and its neighbors.** The short i in कि is stored after the consonant and drawn before it. Consonants without a vowel between them can melt into one shape, such as क्ष. When you delete, one keystroke may remove only a part of what you see.",
     "**Thai.** Its left vowels are stored first, as people type them. Lines should break between words, and that needs a dictionary. A break in the wrong place can change the meaning, as if *no table* were cut from *notable*. If a name breaks badly, you can put an invisible space (*zero width space*) at the right place.",
     "**Before you print,** compare the proof with the original on a phone, letter by letter, and let somebody who reads the language say yes."
    ],
    "pro": [
     "**The bidirectional algorithm** (Unicode Standard Annex 9) gives each character a level. Even levels run left to right, and odd ones right to left. Neutrals between two pieces of the same direction join them. Otherwise, they take the direction of the paragraph. Reversing the pieces by level gives the order on the screen.",
     "**Isolates.** Since Unicode 6.3, the characters U+2066 to U+2069 can wrap a piece of text, so that it doesn’t affect its surroundings. On the web, `dir` and `<bdi>` do the same job and are easier to maintain. The older override characters force a direction. They’ve been misused to hide the real ending of a file name or the real order of program code, so many systems warn about them.",
     "**Shaping** is done by the font together with a shaping engine. The engine divides the text into runs of one script and applies the font’s rules for joining, replacing and placing. Letter spacing breaks joined scripts, so don’t add any. Unicode also has ready-made Arabic *presentation forms*. They exist for old systems, and they shouldn’t be stored or exchanged.",
     "**Two models for left vowels.** The Indic blocks follow India’s ISCII standard, with vowels stored after the consonant. Thai and Lao follow the Thai national standard, with left vowels stored first. Sorting and searching have to take that into account: Thai dictionaries order a word by its consonant, and not by the vowel in front.",
     "**Word finding.** In Doug Cooper’s study from 1996, a Thai collection of 400,000 words had 36,267 places that could be cut in more than one way. Newer systems learn from texts that people have divided by hand. Test them with names, new words and slang.",
     "**Robustness.** Shaping code handles complex input, and it can fail. In February 2018, a string with a Telugu character crashed iPhones and other devices until an update came (CVE-2018-4124). Test with real text in the languages that you serve."
    ]
   },
   "sources": [
    {
     "t": "Unicode Bidirectional Algorithm, Standard Annex 9",
     "url": "https://www.unicode.org/reports/tr9/"
    },
    {
     "t": "The Unicode Standard 18.0, Chapter 9: Middle East",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-9/"
    },
    {
     "t": "The Unicode Standard 18.0, Chapter 12: South and Central Asia",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-12/"
    },
    {
     "t": "The Unicode Standard 18.0, Chapter 16: Southeast Asia",
     "url": "https://www.unicode.org/versions/Unicode18.0.0/core-spec/chapter-16/"
    },
    {
     "t": "Cooper (1996), Ambiguous Thai text, PACLIC 11",
     "url": "https://aclanthology.org/Y96-1012/"
    },
    {
     "t": "MITRE ATT&CK, Right-to-left override (how the character is misused)",
     "url": "https://attack.mitre.org/techniques/T1036/002/"
    },
    {
     "t": "Unicode Collation Algorithm, Technical Standard 10 (sorting Thai)",
     "url": "https://www.unicode.org/reports/tr10/"
    }
   ],
   "related": [
    "lang-unicode",
    "multilingual-typography",
    "lang-garbled-text"
   ]
  },
  {
   "id": "lang-emoji-process",
   "title": "How an emoji or a script gets into Unicode",
   "aka": [
    "new emoji",
    "Unicode Consortium",
    "emoji proposal",
    "script encoding"
   ],
   "tags": [
    "languages",
    "emoji",
    "standards"
   ],
   "checked": "2026-12",
   "summary": "Who may propose, what counts as evidence, who votes, and why it takes years.",
   "levels": {
    "starter": [
     "Emoji and letters are in the same list, and the same committee decides on both. Anybody can propose something new.",
     {
      "ol": [
       "Somebody writes a proposal, with evidence.",
       "A group of experts compares and advises.",
       "The technical committee of the Unicode Consortium votes.",
       "A new version of the list gives it a number.",
       "Companies draw it, and updates bring it to phones."
      ]
     },
     "For an emoji, the evidence is use: how often do people look for this idea? Petitions don’t count. Logos, particular people and pictures with words are refused automatically.",
     "For a script, the evidence is a community and its texts. The letters should be settled, because a number can never be taken back.",
     {
      "key": "Unicode decides on a number and a name. Each company makes its own drawing, so the same emoji can look different on your friend’s phone."
     }
    ],
    "builder": [
     "**An emoji proposal** in 2026 could be sent from April 2 to July 31, with answers by November 30. The guidelines are public and change from year to year, so read the newest ones.",
     {
      "table": [
       [
        "Helps",
        "Hurts"
       ],
       [
        "Several meanings",
        "Very narrow"
       ],
       [
        "Works in combinations",
        "Two existing emoji can already say it"
       ],
       [
        "Clear at 18 × 18 pixels",
        "Popular only this year"
       ],
       [
        "Strong search numbers next to *elephant*",
        "“X exists, so we need Y”"
       ]
      ]
     },
     "A declined idea has to wait four years. If your idea is known in one region only, add searches in that language.",
     "**Who votes?** Full members have one vote and supporting members half a vote. In July 2026, the eight full members were companies. The supporting members were two universities, the government of Tamil Nadu and a ministry of India. Private people may take part in the discussion, without a vote.",
     "**A script proposal** needs more: a chart of the letters, their names, how they join and in which direction they run, examples from real texts, and people who use it. Adlam, N’Ko and Cherokee have gone this way. The Script Encoding Initiative in Berkeley helps communities with it.",
     "**After the yes,** fonts and keyboards are still missing. For Adlam, there were three years between the number (2016) and support in one large system (2019). Plan for that, and tell your community."
    ],
    "pro": [
     "**The history.** Phones in Japan had picture sets from the late 1990s, different for each company. Older sets existed on computers. A proposal in 2000 led to nothing. Unicode 6.0 (2010) added 608 new characters, so that Japanese carriers’ pictures could be exchanged. The aim was compatibility, and not a new language.",
     "**The numbers.** Version 18.0 lists 3,960 emoji, built from 1,397 single characters. The rest are sequences: skin tones, joined pictures, flags. One new emoji of a person can bring 18 versions with it, so a small yes can mean a lot of drawing.",
     "**Flags** use pairs of 26 region letters. The code stands for the region, and the picture of the flag may change with it. Unicode follows the international list of country codes, and doesn’t judge who should be on it.",
     "**The meetings** take place four times a year, and the minutes are public. They show how ordinary the work is. In July 2026, the committee moved the script Chisoi to version 19.0, and left Ndiko Jonam and N’ti waiting until questions of rights are clear.",
     "**Criticism and limits.** In July 2026, seven of the ten votes belonged to companies from the United States. Defenders answer that a character is useless until these companies support it. It’s still fair to ask who carries the cost: a small community has to collect the evidence for its own script. The documents are public, so you can judge for yourself. In version 18.0, nine of 13,007 new characters were emoji.",
     "**Meaning.** In a study from 2016 with an online survey, two people disagreed 25% of the time about whether the same picture was positive, neutral or negative. Across platforms, they disagreed more. Don’t use an emoji as the only carrier of an important message, and remember that screen readers speak its name."
    ]
   },
   "sources": [
    {
     "t": "Unicode, Guidelines for submitting emoji proposals",
     "url": "https://www.unicode.org/emoji/proposals.html"
    },
    {
     "t": "Unicode Emoji, Technical Standard 51",
     "url": "https://www.unicode.org/reports/tr51/"
    },
    {
     "t": "Unicode, Technical committee",
     "url": "https://www.unicode.org/consortium/utc.html"
    },
    {
     "t": "Unicode, FAQ: emoji submissions",
     "url": "https://www.unicode.org/faq/emoji_submission.html"
    },
    {
     "t": "Script Encoding Initiative (2026), SEI in 2026",
     "url": "https://sei.berkeley.edu/2026/02/24/sei-in-2026/"
    },
    {
     "t": "Miller and others (2016), Varying interpretations of emoji, ICWSM",
     "url": "https://doi.org/10.1609/icwsm.v10i1.14757"
    }
   ],
   "related": [
    "lang-unicode",
    "chat-texts-cultures",
    "digital-design-history"
   ]
  }
 ],
 "terms": [
  {
   "id": "lang-code-point",
   "term": "code point",
   "def": "The number of a character in Unicode, written with U+ in front. For example, é is U+00E9 on every device.",
   "codex": "lang-unicode"
  },
  {
   "id": "lang-ascii",
   "term": "ASCII",
   "def": "An early list from the United States with 128 numbers for English letters, digits, signs and commands. Its numbers are still the first 128 in Unicode.",
   "codex": "lang-unicode"
  },
  {
   "id": "lang-glyph",
   "term": "glyph",
   "def": "The drawn shape of a character in a font. One character can have many glyphs, for example in thin and bold fonts.",
   "codex": "lang-unicode"
  },
  {
   "id": "lang-replacement-character",
   "term": "replacement character (�)",
   "def": "The sign that a program shows where the bytes made no sense in the list that it used.",
   "codex": "lang-garbled-text"
  },
  {
   "id": "lang-font-fallback",
   "term": "font fallback",
   "def": "What a device does when a font lacks a character: it looks in its other fonts. If none has it, you see an empty box.",
   "codex": "lang-garbled-text"
  },
  {
   "id": "lang-han-unification",
   "term": "Han unification",
   "def": "The decision to give one number to a character that Chinese, Japanese, Korean and Vietnamese share, even if each region draws it a little differently.",
   "codex": "lang-han-characters"
  },
  {
   "id": "lang-language-tag",
   "term": "language tag",
   "def": "A short label for the language of a text, such as *ja* (Japanese) or *zh-Hant* (Chinese in traditional characters).",
   "codex": "lang-han-characters"
  },
  {
   "id": "lang-locale",
   "term": "locale",
   "def": "A language tag that stands for a set of preferences, such as language, region, date style and sort order.",
   "codex": "lang-han-characters"
  },
  {
   "id": "lang-logical-order",
   "term": "logical order",
   "def": "The order in which text is stored: the character that people read first comes first, whichever way the script runs.",
   "codex": "lang-complex-text"
  },
  {
   "id": "lang-directional-character",
   "term": "strong and neutral characters",
   "def": "Letters have a fixed writing direction, so they’re strong. Spaces and most punctuation marks are neutral, and follow the text around them.",
   "codex": "lang-complex-text"
  },
  {
   "id": "lang-text-shaping",
   "term": "text shaping",
   "def": "The step in which software chooses, joins and places the shapes of the letters, as Arabic, Hindi and many other scripts need.",
   "codex": "lang-complex-text"
  },
  {
   "id": "lang-unicode-consortium",
   "term": "Unicode Consortium",
   "def": "The nonprofit organization that keeps the shared list of characters. Its members vote on new letters, signs and emoji.",
   "codex": "lang-emoji-process"
  },
  {
   "id": "lang-emoji-sequence",
   "term": "emoji sequence",
   "def": "Two or more characters that appear as one picture, such as a thumb with a skin tone, or two letters that make a flag.",
   "codex": "lang-emoji-process"
  }
 ]
});
