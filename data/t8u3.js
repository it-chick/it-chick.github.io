/* Languages and Computers · Unit 3 · Translation and Speech */
ICA.addUnit({
 "id": "t8u3",
 "track": "t8",
 "n": 3,
 "title": "Translation and Speech",
 "icon": "🗣️",
 "blurb": "How computers learned to translate, to listen and to talk, whom they still misunderstand, and who should give permission for a voice or a video of signing.",
 "goals": [
  "Tell the story of machine translation, and choose texts that a tool can handle",
  "Test a translation in a language that you can’t read",
  "Follow speech from the air to the text, and count the errors for different groups",
  "Write a permission for a synthetic voice that protects the person",
  "Judge sign language technology by what Deaf people ask for"
 ],
 "read": [],
 "checkpoint": [
  "t8u3-q02",
  "t8u3-q04",
  "t8u3-q06",
  "t8u3-q08",
  "t8u3-q09",
  "t8u3-q12",
  "t8u3-q15",
  "t8u3-q16",
  "t8u3-q18",
  "t8u3-q21",
  "t8u3-q28",
  "t8u3-q29"
 ],
 "cpBank": [
  {
   "id": "t8u3-cp01",
   "lesson": "t8u3-l1",
   "level": 1,
   "q": "Which of these ideas came **first** in machine translation?",
   "options": [
    {
     "t": "One neural network for the whole sentence",
     "why": "Neural networks for whole sentences are the newest of these ideas."
    },
    {
     "t": "Counting words in millions of translated sentences",
     "why": "Researchers started counting words in translated sentences around 1990. One of these ideas is older."
    },
    {
     "t": "Rules and dictionaries written by people",
     "ok": true,
     "why": "In the 1950s, people wrote the rules and dictionaries for the computer by hand."
    },
    {
     "t": "Asking many users to vote for the best sentence",
     "why": "Voting by users was never the main method of machine translation."
    }
   ]
  },
  {
   "id": "t8u3-cp02",
   "lesson": "t8u3-l1",
   "level": 2,
   "q": "A system trained on parliament records translated *hear* as *bravo*. What does this show?",
   "options": [
    {
     "t": "A system learns the habits of the texts it has seen",
     "ok": true,
     "why": "In parliament, people call out *hear* in English where they’d call out *bravo* in French. The system learned this habit from its texts."
    },
    {
     "t": "The programmers wanted to be funny",
     "why": "Nobody planned this translation. The system picked it up from its training texts."
    },
    {
     "t": "French has no word for *hear*",
     "why": "French has a word for *hear*: *entendre*."
    },
    {
     "t": "The computer had listened to the speeches and heard the applause",
     "why": "The system never heard any speeches or applause. It compared written records."
    }
   ]
  },
  {
   "id": "t8u3-cp03",
   "lesson": "t8u3-l1",
   "level": 3,
   "q": "Which text would you give to a translation tool with the **least** worry?",
   "options": [
    {
     "t": "A love poem",
     "why": "A poem uses sounds, images and double meanings, and anything can come up in it. That’s very hard for a translation tool."
    },
    {
     "t": "A joke for a birthday card",
     "why": "A joke often depends on wordplay, and wordplay gets lost easily in translation."
    },
    {
     "t": "A long letter of apology to a friend from school days",
     "why": "In an apology, the tone matters most. A tool can easily get it wrong."
    },
    {
     "t": "A daily list of water levels at five bridges",
     "ok": true,
     "why": "The list uses only a few words, follows a fixed pattern and is mostly numbers."
    }
   ]
  },
  {
   "id": "t8u3-cp04",
   "lesson": "t8u3-l2",
   "level": 1,
   "q": "In a translation test, what’s a reference translation?",
   "options": [
    {
     "t": "The first version that a machine produces",
     "why": "The machine’s version is the text that you want to test."
    },
    {
     "t": "A human translation used for comparison",
     "ok": true,
     "why": "People compare the machine’s text with this human translation to see how close it is."
    },
    {
     "t": "A list of books about the topic",
     "why": "A list of books about a topic is called a bibliography."
    },
    {
     "t": "The original text",
     "why": "The original text is called the source."
    }
   ]
  },
  {
   "id": "t8u3-cp05",
   "lesson": "t8u3-l2",
   "level": 3,
   "q": "A company says: “Our translations match human quality.” Which answer would convince you **most**?",
   "options": [
    {
     "t": "“Ten languages, whole pages of patient leaflets, marked by professional translators for each language”",
     "ok": true,
     "why": "The answer tells you which languages and texts were tested, and who judged the translations."
    },
    {
     "t": "“Our score rose by six points in only one year of very hard work”",
     "why": "You don’t know which test they used or what they compared the score with."
    },
    {
     "t": "“Thousands of customers are happy”",
     "why": "Happy customers may never have seen the original, so they can’t tell if the translation is right."
    },
    {
     "t": "“We use the newest neural network”",
     "why": "A new method doesn’t tell you how good the translations are."
    }
   ]
  },
  {
   "id": "t8u3-cp06",
   "lesson": "t8u3-l3",
   "level": 1,
   "q": "A speech system turns *Thursday* into *Tuesday*. In the word error rate, this counts as",
   "options": [
    {
     "t": "one added word",
     "why": "There’s still one word in that place, so the number of words stays the same."
    },
    {
     "t": "one changed word",
     "ok": true,
     "why": "The system wrote one word in place of another, so one word was changed."
    },
    {
     "t": "one word left out",
     "why": "The system did write a word there, but it’s the wrong one."
    },
    {
     "t": "three errors, because the mistake is serious",
     "why": "The mistake may be serious, but the word error rate counts every word the same."
    }
   ]
  },
  {
   "id": "t8u3-cp07",
   "lesson": "t8u3-l3",
   "level": 2,
   "q": "Why may a phone line confuse *f* and *s* more easily than a studio microphone?",
   "options": [
    {
     "t": "People speak in another language on the phone",
     "why": "The language doesn’t matter here. The problem is what the phone line does to the sound."
    },
    {
     "t": "Phones add extra words to every sentence that’s said",
     "why": "A phone line changes the sound, but it can’t add words."
    },
    {
     "t": "A classic phone line leaves out the higher tones",
     "ok": true,
     "why": "The sounds *f* and *s* differ most in the higher tones, so you can’t tell them apart easily without those tones."
    },
    {
     "t": "The letters look alike",
     "why": "A speech system works with sounds. It never sees the letters."
    }
   ]
  },
  {
   "id": "t8u3-cp08",
   "lesson": "t8u3-l3",
   "level": 3,
   "q": "In a test, a system has an error rate of 10 percent on average. For one group of speakers, it’s 40 percent. What’s the best next step?",
   "options": [
    {
     "t": "Publish the average, because it’s correct",
     "why": "The average is correct, but it hides how badly the system works for one group."
    },
    {
     "t": "Ask that group to speak like the others",
     "why": "People shouldn’t have to change how they speak. The service should fit them."
    },
    {
     "t": "Remove that group from the test so that the average gets better",
     "why": "If you leave the group out, the average looks better. But these people will still call, and the system still won’t understand them."
    },
    {
     "t": "Collect more speech from that group, with permission, and test again",
     "ok": true,
     "why": "The system can only learn how this group speaks if it hears more of their speech."
    }
   ]
  },
  {
   "id": "t8u3-cp09",
   "lesson": "t8u3-l4",
   "level": 2,
   "q": "A voice actor signed a contract for an audiobook. The publisher now wants an AI voice made from the recordings. What does it need?",
   "options": [
    {
     "t": "A separate permission from the actor",
     "ok": true,
     "why": "The actor agreed to an audiobook. A synthetic voice is something different, so the publisher has to ask again."
    },
    {
     "t": "Only a faster computer",
     "why": "The publisher needs the right to use the voice. A faster computer can’t give it that."
    },
    {
     "t": "Nothing, since the book was paid for",
     "why": "The publisher paid for the audiobook only. The payment didn’t include an AI voice."
    },
    {
     "t": "The permission of the author of the book, who wrote every word of it",
     "why": "The author owns the text of the book, but not the voice of the actor."
    }
   ]
  },
  {
   "id": "t8u3-cp10",
   "lesson": "t8u3-l4",
   "level": 3,
   "q": "Which use of a synthetic voice is the **fairest** to everybody involved?",
   "options": [
    {
     "t": "A shop copies a radio host’s voice, because everybody knows it",
     "why": "The voice is valuable because everybody knows it, and nobody asked the radio host for permission."
    },
    {
     "t": "A son makes a surprise message in his father’s voice",
     "why": "If the message is a surprise, nobody has asked the father for permission."
    },
    {
     "t": "A bus line uses a voice whose owner agreed, and says that it’s a computer",
     "ok": true,
     "why": "The owner of the voice agreed, and passengers know that they’re listening to a computer."
    },
    {
     "t": "A hotline hides that the friendly voice is a machine, so that callers feel better",
     "why": "Callers have a right to know that they’re talking to a machine."
    }
   ]
  },
  {
   "id": "t8u3-cp11",
   "lesson": "t8u3-l5",
   "level": 1,
   "q": "Which part of the body is **also** important for grammar in many sign languages, besides the hands?",
   "options": [
    {
     "t": "The feet",
     "why": "Sign languages don’t use the feet for grammar."
    },
    {
     "t": "The face",
     "ok": true,
     "why": "The face is part of the grammar. Raised eyebrows, for example, can turn a statement into a question."
    },
    {
     "t": "The ears",
     "why": "Signers don’t use their ears, so the ears play no part in the grammar."
    },
    {
     "t": "The hair",
     "why": "The hair carries no grammar in sign languages."
    }
   ]
  },
  {
   "id": "t8u3-cp12",
   "lesson": "t8u3-l5",
   "level": 2,
   "q": "A hospital wants to save money and use an AI avatar instead of an interpreter when doctors explain operations. What do the guidelines of the World Federation of the Deaf say?",
   "options": [
    {
     "t": "It’s fine if the avatar looks friendly",
     "why": "A friendly look doesn’t protect a patient from a wrong translation."
    },
    {
     "t": "It’s fine if a nurse watches the talk from the door",
     "why": "A nurse who doesn’t know sign language can’t tell if the avatar signs correctly."
    },
    {
     "t": "It’s fine after a test period of two weeks with a few volunteers",
     "why": "The guidelines make no exception after a test period. In health care, the rule stays the same."
    },
    {
     "t": "In health care, AI can’t take the place of a qualified interpreter",
     "ok": true,
     "why": "A mistake in an operation talk could harm the patient, so the risk is too high."
    }
   ]
  }
 ],
 "lessons": [
  {
   "id": "t8u3-l1",
   "read": [{"book":"mtall", "where":"Chapter 2, section 2.6 “Artificial intelligence, machine learning and machine translation”", "note":"The same three ideas in more detail: rules, counting and neural networks."}],
   "title": "Seventy years of machine translation",
   "minutes": 50,
   "goals": [
    "Tell the story of machine translation in three big ideas",
    "Explain what a system can learn by comparing two texts",
    "Say why a small world, such as weather reports, is easier for a machine",
    "Name the new kind of mistake that came with neural systems"
   ],
   "hook": {
    "q": "In January 1954, a computer in New York turned more than sixty Russian sentences into English. How many words did it know?",
    "options": [
     "250",
     "25,000",
     "250,000"
    ],
    "answer": 0,
    "reveal": "**250 words, and six rules of grammar.** The show was on a front page the next day, and people expected the rest to follow in a few years. It took decades. In this lesson, you’ll see what went wrong, and which ideas brought it back."
   },
   "learn": [
    {
     "h": "Sixty sentences in New York",
     "body": [
      {
       "lead": "On January 7, 1954, guests in New York watched a computer turn Russian into English."
      },
      "The operator didn’t know a word of Russian. She punched short sentences into cards, spelled in Latin letters. A few seconds later, a printer wrote each one in English. The next morning, the story was on the front page of the *New York Times*.",
      "IBM and Georgetown University had built the system together. It was tiny, and every sentence had to stay inside its 250 words. Leon Dostert, who led the university’s side, was careful. You couldn’t yet put in a Russian book and take out an English one, he said. But in five years, or perhaps in three, machines might translate in important fields.",
      "It took much longer. Since that day, [[machine-translation]] has been rebuilt almost from zero, twice. Each time, somebody changed the answer to one question: **where does the machine’s knowledge come from?**"
     ]
    },
    {
     "h": "First idea: people write the rules",
     "body": [
      "The first answer was: from us. In **[[lang-rule-based-translation|rule-based translation]]**, people give the computer a dictionary and a list of grammar rules.",
      "Try it with one small English word. A dictionary offers two meanings for *light*: brightness, and not heavy. So you write a rule: *after “is”, choose “not heavy”*. It works for “The box is light.” Then somebody types “The best thing in this room is light from the window.” You need a second rule, and soon a third one that says when the first two don’t count.",
      "There’s a real advantage. When the result is wrong, a person can find the rule and repair it. But a language has so many exceptions that no team has time to write a rule for each one."
     ]
    },
    {
     "h": "The money stops, and weather reports go on",
     "body": [
      "In the United States, the government had paid for most of this work, and it grew impatient. A committee called ALPAC looked at the results. In 1966, it reported that machines were slower than human translators, made more mistakes and cost twice as much. It saw no useful machine translation coming soon.",
      "Critics called the report short-sighted. Still, research in the United States almost stopped for more than ten years. It went on in Canada, France and Germany, among other places. The committee had also given a piece of advice that’s easy to forget: build tools that *help* translators, such as automatic dictionaries. Many translators work with such tools today.",
      {
       "h": "A small world that works"
      },
      "Canada publishes its weather reports in English and in French, and a storm doesn’t wait for a translator. In the 1970s, a group at the University of Montreal built a system for this one job. Its name was Météo.",
      "By 1984, it was translating more than 11,000 words a day, 365 days a year. Why did this system succeed when bigger ones had failed? Because a weather report is a small world. The words are few, the patterns repeat, and nobody makes a joke about their aunt.",
      {
       "key": "The smaller the world of a text, the better a machine can handle it. This was true in 1976, and it’s still a good first question to ask."
      }
     ]
    },
    {
     "h": "Second idea: learn from pairs",
     "body": [
      "Around 1990, a team at IBM tried something that sounded almost rude to linguists. They gave the computer no grammar at all. They gave it the records of the Canadian parliament, which exist in English and in French. This is **[[lang-parallel-text|parallel text]]**: the same content in two languages, sentence by sentence.",
      "The computer counted which words kept turning up in matching sentences. That is **[[lang-statistical-translation|statistical translation]]**. The first test was modest. Of 73 new sentences, the team judged about half to be reasonable. But nobody had written a single rule.",
      "One result made people smile. For the English word *hear*, the computer’s favorite French partner was *bravo*, with a probability of 99 percent. Was it broken? No. In that parliament, English-speaking members show that they agree by calling “Hear, hear!” French-speaking members call “Bravo!” The computer was right about its texts and wrong about the rest of the world.",
      "Keep this one in mind for the whole track. **A system that learns from examples learns the world of its examples.**"
     ]
    },
    {
     "h": "Your turn: be the computer",
     "body": [
      "Here are three pairs from Indonesian. You don’t need to know the language. Compare and count, as the computer did.",
      {
       "table": [
        [
         "Indonesian",
         "English"
        ],
        [
         "rumah besar",
         "big house"
        ],
        [
         "rumah kecil",
         "small house"
        ],
        [
         "buku kecil",
         "small book"
        ]
       ]
      },
      {
       "ol": [
        "Which Indonesian word means *house*? How do you know?",
        "Which word means *small*?",
        "What do you notice about the order of the two words?",
        "Now translate something that isn’t in the list: *big book*."
       ]
      }
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "list": [
        "*Rumah* is *house*. It’s in both lines with *house*, and missing from the third.",
        "*Kecil* is *small*, for the same reason.",
        "The order is turned around. In Indonesian, the describing word comes second.",
        "So *big book* should be *buku besar*."
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 330\"><rect class=\"d-lup\" x=\"86\" y=\"8\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"190\" y=\"8\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"26\" text-anchor=\"middle\">rumah</text><text x=\"233\" y=\"26\" text-anchor=\"middle\">besar</text><path class=\"d-ink\" d=\"M129 34 L233 66\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M233 34 L129 66\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><rect class=\"d-gold\" x=\"86\" y=\"66\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"190\" y=\"66\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"84\" text-anchor=\"middle\">big</text><text x=\"233\" y=\"84\" text-anchor=\"middle\">house</text><rect class=\"d-lup\" x=\"86\" y=\"114\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"190\" y=\"114\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"132\" text-anchor=\"middle\">rumah</text><text x=\"233\" y=\"132\" text-anchor=\"middle\">kecil</text><path class=\"d-ink\" d=\"M129 140 L233 172\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M233 140 L129 172\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><rect class=\"d-gold\" x=\"86\" y=\"172\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"190\" y=\"172\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"190\" text-anchor=\"middle\">small</text><text x=\"233\" y=\"190\" text-anchor=\"middle\">house</text><rect class=\"d-lup\" x=\"86\" y=\"220\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"190\" y=\"220\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"238\" text-anchor=\"middle\">buku</text><text x=\"233\" y=\"238\" text-anchor=\"middle\">kecil</text><path class=\"d-ink\" d=\"M129 246 L233 278\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M233 246 L129 278\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><rect class=\"d-gold\" x=\"86\" y=\"278\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><rect class=\"d-lup\" x=\"190\" y=\"278\" width=\"86\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"296\" text-anchor=\"middle\">small</text><text x=\"233\" y=\"296\" text-anchor=\"middle\">book</text><text class=\"s\" x=\"4\" y=\"26\">Indonesian</text><text class=\"s\" x=\"4\" y=\"84\">English</text><text class=\"s\" x=\"170\" y=\"324\" text-anchor=\"middle\">Every pair shows the same crossing.</text></svg>",
       "alt": "Three pairs of words with crossing lines. Rumah besar and big house: rumah is linked to house, besar to big. Rumah kecil and small house: rumah is linked to house, kecil to small. Buku kecil and small book: buku is linked to book, kecil to small. In all three, the lines cross, because the order is turned around.",
       "cap": "What you worked out from three pairs. A statistical system does this with millions."
      },
      "You’ve just translated a phrase that nobody showed you. That’s the strength of this idea.",
      "Now the trap. *Buku besar* can mean a big book. But open the national dictionary of Indonesian, and you’ll find another meaning: the book in which a company records its accounts. In English, that’s a *ledger*. Your three pairs couldn’t tell you. The computer has the same problem when its texts come from only one corner of life."
     ]
    },
    {
     "h": "Third idea: one network for the whole sentence",
     "body": [
      "Since about 2014, one neural network does the whole job. It’s trained on pairs, like the second idea, but it doesn’t store tables of words. ({{it-neural-networks}} shows how a network learns.) It takes in the full sentence and then writes the translation piece by piece. A method called *attention* lets it look back, at every step, at the parts that matter for the next word. This is **[[lang-neural-translation|neural translation]]**.",
      "In 2016, Google reported that its new system made 60 percent fewer errors than its old one. That was the company’s own test, with simple sentences, one at a time. In 2017, a design called the *transformer* followed. It was first tried out on translation, from English into German and French. Today it’s also the design behind most chatbots (*How a language model writes, and why it makes things up*).",
      "One network can also serve many languages. In 2024, the journal *Nature* published a single model for 200 of them. On an automatic score, it was 44 percent better on average than earlier models. How such a score works, and what it hides, is the subject of the next lesson.",
      {
       "table": [
        [
         "The idea",
         "Its knowledge comes from",
         "A typical mistake"
        ],
        [
         "Rules",
         "People who write them down",
         "Stiff, word by word, lost without a rule"
        ],
        [
         "Counting in pairs",
         "Millions of translated sentences",
         "Learns odd habits, such as *bravo* for *hear*"
        ],
        [
         "One neural network",
         "Pairs, and now also huge amounts of other text",
         "A smooth sentence that says the wrong thing"
        ]
       ]
      },
      "Look at the last line. The old systems stumbled, so you noticed. A modern system can leave out “not” in perfect grammar."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the facts"
        ],
        [
         "“A computer once turned *The spirit is willing, but the flesh is weak* into a line about vodka and bad meat.”",
         "A good story, told since at least 1962. The historian John Hutchins looked for the machine behind it and found no sign of one"
        ],
        [
         "“It looks up each word in a dictionary.”",
         "That was the first idea. Today’s systems read the whole sentence"
        ],
        [
         "“It’s excellent now, so it’s excellent in every language.”",
         "Quality differs from language to language and from text to text"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In a shop:** a product label with one strange word. Perhaps the system knew another world better.",
        "**In the weather app of a country with several languages:** short, regular sentences that machines handle well.",
        "**At the library:** the opening hours are a small world. The poem on the wall isn’t."
       ]
      },
      {
       "key": "Rules, then counting, then neural networks. The source of the knowledge changed each time, and so did the mistakes."
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "machine-translation",
        "lang-rule-based-translation",
        "lang-parallel-text",
        "lang-statistical-translation",
        "lang-neural-translation"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u3-l1-x1",
     "after": 3,
     "type": "order",
     "q": "Put these events in the history of machine translation in order, from the earliest to the latest.",
     "items": [
      {
       "t": "A computer shows sixty Russian sentences in English",
       "why": "This happened in 1954. The computer had 250 words and six rules."
      },
      {
       "t": "A committee advises against paying for more translation research",
       "why": "This happened in 1966. After the committee’s report, the work almost stopped in the United States."
      },
      {
       "t": "A system starts translating Canadian weather reports",
       "why": "This was in the mid-1970s. Weather reports are a small world, and the system was a success for a long time."
      },
      {
       "t": "A team counts words in the records of a parliament",
       "why": "This was around 1990. The team used no grammar rules, only pairs of sentences."
      },
      {
       "t": "The transformer design is tested on translation",
       "why": "This was in 2017. Later, the same design was used for chatbots too."
      }
     ]
    },
    {
     "id": "t8u3-l1-x2",
     "after": 6,
     "type": "match",
     "q": "Match each translation result with the method that most likely produced it.",
     "pairs": [
      [
       "“I couldn’t translate this. No rule fits.”",
       "Hand-written rules",
       "A system with hand-written rules can’t translate a sentence if none of its rules fits."
      ],
      [
       "*Hear* becomes *bravo*, because the training texts came from a parliament",
       "Counting words in pairs of sentences",
       "The system had counted correctly, but its numbers only fit texts from a parliament."
      ],
      [
       "An elegant sentence in which “not required” has turned into “required”",
       "A neural network",
       "The grammar is fine but the meaning is wrong. You don’t notice that easily, because the sentence sounds good."
      ]
     ]
    },
    {
     "id": "t8u3-l1-x3",
     "after": 5,
     "type": "mcq",
     "q": "You learn one more Indonesian pair: *kursi kecil* means *small chair*. With everything you know from the lesson, what is *kursi besar*?",
     "options": [
      {
       "t": "A small house",
       "why": "*Kursi* doesn’t appear in the lines about houses, and *besar* doesn’t mean *small*."
      },
      {
       "t": "A chair",
       "why": "You’ve got *kursi*, but *besar* adds something to it."
      },
      {
       "t": "A big chair",
       "ok": true,
       "why": "*Kursi* is the new word for *chair*, and in the lesson *besar* always came with *big*."
      },
      {
       "t": "A big book",
       "why": "You’re right about *besar*, but the word for *book* was *buku*."
      }
     ]
    },
    {
     "id": "t8u3-l1-x4",
     "after": 1,
     "type": "spot",
     "q": "Tap the parts of this library notice that would come out **wrong** if a machine translated them word by word.",
     "ask": "means something different from its single words",
     "parts": [
      {
       "t": "The library opens at nine.",
       "flag": false,
       "why": "Each word has its usual meaning here, so a word-by-word translation works."
      },
      " ",
      {
       "t": "Drop us a line",
       "flag": true,
       "why": "*Drop us a line* means that you should write to us. A machine would translate it as if you had to drop something."
      },
      " ",
      {
       "t": "if you need a larger table.",
       "flag": false,
       "why": "These are plain words with their usual meaning. Even a simple system could translate them."
      },
      " ",
      {
       "t": "The repair evening was a piece of cake",
       "flag": true,
       "why": "*A piece of cake* means that something was easy. A machine would write about real cake."
      },
      {
       "t": ", and we’d like to do it again in May.",
       "flag": false,
       "why": "These words have their usual meaning, so a machine could translate them one by one."
      },
      " ",
      {
       "t": "Bring a lamp or a radio.",
       "flag": false,
       "why": "The sentence has two objects and a clear verb, so a machine could translate it word by word."
      },
      " ",
      {
       "t": "We’re all ears!",
       "flag": true,
       "why": "*We’re all ears* means that we’re listening. Word by word, the sentence makes no sense."
      }
     ]
    },
    {
     "id": "t8u3-l1-x5",
     "after": 2,
     "type": "sort",
     "q": "For machine translation, some texts are a “small world” with few words and fixed patterns, like weather reports. Which of these texts are a small world, and which are open?",
     "buckets": [
      "Small world",
      "Open world"
     ],
     "items": [
      {
       "t": "“Train 40 is running 10 minutes late”",
       "b": 0,
       "why": "The announcement always follows the same pattern, and only the numbers change."
      },
      {
       "t": "A letter from a grandmother",
       "b": 1,
       "why": "A grandmother can write about anything: her health, her cats or the year 1974."
      },
      {
       "t": "Avalanche warnings with five fixed danger levels",
       "b": 0,
       "why": "The warnings use only a few words, and each level has a fixed meaning."
      },
      {
       "t": "A comedian’s evening show",
       "b": 1,
       "why": "Comedy depends on surprises and double meanings, so you never know what comes next."
      },
      {
       "t": "“Item in stock: 12”",
       "b": 0,
       "why": "The store uses the same line again and again, and only the number changes."
      },
      {
       "t": "Comments under a football video",
       "b": 1,
       "why": "People write comments with slang, names, irony and half sentences."
      }
     ]
    },
    {
     "id": "t8u3-l1-x6",
     "after": 3,
     "type": "mcq",
     "q": "A translation system learned only from cookbooks. Then it meets the sentence “They beat us three times this year.” Which mistake is the most likely?",
     "options": [
      {
       "t": "It refuses, because sport is not allowed",
       "why": "The system has no rule against sport. It’ll write something, right or wrong."
      },
      {
       "t": "It chooses the word for mixing eggs",
       "ok": true,
       "why": "In cookbooks, *beat* nearly always means mixing eggs, so the system expects that meaning."
      },
      {
       "t": "It corrects the sentence to “They won against us” before it starts",
       "why": "The system would have to know what *beat* means in sport, and cookbooks don’t teach it that."
      },
      {
       "t": "It gets the number wrong",
       "why": "Cookbooks are full of numbers, so *three* is an easy word for this system."
      }
     ]
    },
    {
     "id": "t8u3-l1-x7",
     "after": 6,
     "type": "explain",
     "q": "A friend says, “They already had machine translation in 1954, so what took so long?” Answer in three or four sentences.",
     "size": "3–4 sentences",
     "model": "The machine in 1954 knew 250 words and six rules, so it was a demonstration, not a tool. For real texts, people had to write more and more rules, and the money ran out in the 1960s. Things moved again when computers began to learn from texts that exist in two languages. Today one network reads the whole sentence, and it still makes mistakes, only smoother ones.",
     "points": [
      "Says how small the first system was",
      "Names at least two of the three ideas",
      "Mentions a limit of today’s systems"
     ]
    }
   ],
   "apply": {
    "intro": "Look for the three ideas in your own languages. Use sentences without private information.",
    "tasks": [
     {
      "t": "One word, two worlds",
      "how": [
       "Choose a short English word with several meanings, such as *light*, *spring* or *match*. A word from any other language is fine too.",
       "Write two short sentences with two meanings.",
       "Translate both with any tool, or look the word up in a two-language dictionary and count the translations.",
       "Did the rest of the sentence help the tool to choose?"
      ],
      "write": "My word: … Sentence 1 became: … Sentence 2 became: … The words that helped: …"
     },
     {
      "t": "Find a small world",
      "how": [
       "Look around for a text that repeats itself every day: a menu, a timetable, an announcement on the bus.",
       "Write down the ten words that it needs most.",
       "Add one sentence that would break the pattern."
      ],
      "write": "The text: … Its ten words: … A sentence that breaks it: …"
     }
    ],
    "proof": "One word in two sentences with their translations, and ten words from a small world."
   },
   "sources": [
    {
     "t": "Hutchins (2004), The Georgetown-IBM experiment demonstrated in January 1954, AMTA",
     "url": "https://aclanthology.org/2004.amta-papers.12/"
    },
    {
     "t": "IBM press release (January 8, 1954), 701 Translator, Machine Translation Archive",
     "url": "https://aclanthology.org/www.mt-archive.info/IBM-1954.pdf"
    },
    {
     "t": "Hutchins (2014), The history of machine translation in a nutshell",
     "url": "https://aclanthology.org/www.mt-archive.info/10/Hutchins-2014.pdf"
    },
    {
     "t": "Macklovitch (1984), Recent Canadian experience in machine translation",
     "url": "https://aclanthology.org/www.mt-archive.info/70/BCS-1984-Macklovitch.pdf"
    },
    {
     "t": "Brown and colleagues (1990), A statistical approach to machine translation, Computational Linguistics",
     "url": "https://aclanthology.org/J90-2002/"
    },
    {
     "t": "Vaswani and colleagues (2017), Attention is all you need",
     "url": "https://arxiv.org/abs/1706.03762"
    },
    {
     "t": "NLLB Team (2024), Scaling neural machine translation to 200 languages, Nature",
     "url": "https://doi.org/10.1038/s41586-024-07335-x"
    }
   ]
  },
  {
   "id": "t8u3-l2",
   "read": [{"book":"mtall", "where":"Chapter 3, section 3.2 “Choosing a suitable MT engine for specialized translation purposes”", "note":"How professionals compare systems: scores by people, types of mistakes, and automatic scores such as BLEU. The later part is technical."}],
   "title": "How good is a translation? Testing it when you don’t know the language",
   "minutes": 55,
   "goals": [
    "Explain what an automatic score such as BLEU counts, and what it can’t see",
    "Tell a mistake in meaning from a mistake in style",
    "Read headlines about “human quality” with three questions",
    "Plan a small, honest test for a language that you don’t know"
   ],
   "hook": {
    "q": "A human translated a sign: “The library is closed on Monday.” A computer compares three machine versions with it, word by word. Which one gets the highest score?",
    "options": [
     "“We don’t open on Mondays.”",
     "“The library is open on Monday.”",
     "“The library is shut every Monday.”"
    ],
    "answer": 1,
    "reveal": "**The second one, and it’s wrong.** Five of its six words match. The first sentence is right, but it shares only one word with the human version. Counting is fast and useful, but it can’t understand what it’s counting. In this lesson, you’ll learn what to add to it."
   },
   "learn": [
    {
     "h": "A sign that nobody can check",
     "body": [
      {
       "lead": "Imagine that you work at a neighborhood library. The sign on the door now exists in nine languages, and your team can read three of them."
      },
      "A tool made the other six. The company’s page says that its translations have “near-human quality” and gives a number: 41. Forty-one of what? And would you hang the sign?",
      "You can’t judge the Vietnamese or the Amharic yourself. Yet you can find out a lot, if you know how translations are tested. There are two ways: **counting**, and **asking people**."
     ]
    },
    {
     "h": "The quick way: count what matches",
     "body": [
      "People who build translation systems change them every week. They can’t ask a group of translators each time. So in 2002, Kishore Papineni and three colleagues at IBM suggested a shortcut. A person translates some test sentences once. This is the **[[lang-reference-translation|reference translation]]**. After that, a computer compares every new machine version with it. The method is called **[[lang-bleu|BLEU]]**.",
      "In simple terms, BLEU counts how many words of the machine’s text also appear in the reference. Then it does the same with groups of two, three and four neighboring words, so that word order matters too. Very short texts lose points. The result is often written as a number from 0 to 100. Almost nothing gets 100, because the text would have to be identical to the reference. In the first paper, even a *human* translator reached only about 35, because two people never choose all the same words.",
      "The authors were ready for tricks. Suppose that a machine writes “the the the the the the the”, and the reference contains *the* twice. Then only two of the seven count.",
      {
       "fig": "<svg viewBox=\"0 0 340 236\"><text class=\"s\" x=\"4\" y=\"14\">Human translation, for comparison</text><rect class=\"d-panel\" x=\"4\" y=\"20\" width=\"36\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"38\" text-anchor=\"middle\">the</text><rect class=\"d-panel\" x=\"45\" y=\"20\" width=\"64\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"77\" y=\"38\" text-anchor=\"middle\">library</text><rect class=\"d-panel\" x=\"114\" y=\"20\" width=\"28\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"128\" y=\"38\" text-anchor=\"middle\">is</text><rect class=\"d-panel\" x=\"147\" y=\"20\" width=\"57\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"175.5\" y=\"38\" text-anchor=\"middle\">closed</text><rect class=\"d-panel\" x=\"209\" y=\"20\" width=\"28\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"223\" y=\"38\" text-anchor=\"middle\">on</text><rect class=\"d-panel\" x=\"242\" y=\"20\" width=\"57\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"270.5\" y=\"38\" text-anchor=\"middle\">Monday</text><text class=\"s\" x=\"4\" y=\"74\">Machine A: 5 of 6 words match</text><rect class=\"d-sage\" x=\"4\" y=\"80\" width=\"36\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"22\" y=\"98\" text-anchor=\"middle\">the</text><rect class=\"d-sage\" x=\"45\" y=\"80\" width=\"64\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"77\" y=\"98\" text-anchor=\"middle\">library</text><rect class=\"d-sage\" x=\"114\" y=\"80\" width=\"28\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"128\" y=\"98\" text-anchor=\"middle\">is</text><rect class=\"d-rose\" x=\"147\" y=\"80\" width=\"43\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"168.5\" y=\"98\" text-anchor=\"middle\">open</text><rect class=\"d-sage\" x=\"195\" y=\"80\" width=\"28\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"209\" y=\"98\" text-anchor=\"middle\">on</text><rect class=\"d-sage\" x=\"228\" y=\"80\" width=\"57\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"256.5\" y=\"98\" text-anchor=\"middle\">Monday</text><text class=\"s\" x=\"4\" y=\"134\">Machine B: 1 of 5 words matches</text><rect class=\"d-rose\" x=\"4\" y=\"140\" width=\"28\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"18\" y=\"158\" text-anchor=\"middle\">we</text><rect class=\"d-rose\" x=\"37\" y=\"140\" width=\"50\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"62\" y=\"158\" text-anchor=\"middle\">don’t</text><rect class=\"d-rose\" x=\"92\" y=\"140\" width=\"43\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"113.5\" y=\"158\" text-anchor=\"middle\">open</text><rect class=\"d-sage\" x=\"140\" y=\"140\" width=\"28\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"154\" y=\"158\" text-anchor=\"middle\">on</text><rect class=\"d-rose\" x=\"173\" y=\"140\" width=\"64\" height=\"26\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"205\" y=\"158\" text-anchor=\"middle\">Mondays</text><text x=\"170\" y=\"196\" text-anchor=\"middle\">A wins the count,</text><text x=\"170\" y=\"214\" text-anchor=\"middle\">and sends people to a locked door.</text></svg>",
       "alt": "A human translation says: the library is closed on Monday. Machine A says: the library is open on Monday. Five of its six words match, and only the word open is different. Machine B says: we don’t open on Mondays. Only one of its five words matches, the word on. Below: A wins the count, and sends people to a locked door.",
       "cap": "Counting single words. The full method also counts groups of words, over a whole test set."
      },
      "So is BLEU useless? No. Over thousands of sentences, small chance errors balance each other out. It’s good at one question: *did our system get better or worse since Tuesday, on this test?* It’s bad at yours: *is this sign safe to hang?* And you can’t compare 41 in one language with 41 in another, because words are built differently."
     ]
    },
    {
     "h": "The slow way: ask people",
     "body": [
      "Human judges look at two things. **[[lang-accuracy-fluency|Accuracy]]** asks: is the meaning all there, and nothing else? **Fluency** asks: does it read like something that a person would write?",
      "Fluency is easy to notice, and accuracy isn’t. A judge who reads only the translation will praise a smooth sentence with a wrong date. That’s why somebody has to compare it with the original.",
      "Today, many tests go one step further. Professional translators mark each mistake, name its type, and say how bad it is. This is called **[[lang-error-severity|error severity]]**. In one large study from 2021, a major error counted five times as much as a minor one.",
      {
       "table": [
        [
         "Type of mistake",
         "What it means",
         "On the library’s page"
        ],
        [
         "Added or missing",
         "Something new was added, or something was lost",
         "“Free” is gone from “free repair evening”"
        ],
        [
         "Wrong meaning",
         "The text says something else",
         "*Closed* has become *open*"
        ],
        [
         "Wrong term",
         "The word doesn’t fit this field",
         "A library *loan* sounds like a bank loan"
        ],
        [
         "Style or tone",
         "Correct, but odd or impolite",
         "The sign speaks to adults as if they were children"
        ],
        [
         "Local form",
         "Dates, times or money written in a foreign way",
         "6/7 instead of June 7"
        ]
       ]
      },
      "The first three can be major. The last two are often minor, but not always. If a date is in the wrong order, somebody may miss the evening."
     ]
    },
    {
     "h": "“As good as a human”?",
     "body": [
      "In 2018, a group of researchers reported that their system had reached human level for news, from Chinese into English. Samuel Läubli and two colleagues looked at the same translations again. They asked professional translators to compare the machine’s version with a human one.",
      "With single sentences, the judges saw no clear difference in accuracy. With *whole articles*, they preferred the human translation more strongly. In one short article, the machine had given the same app three different names. You can’t see that in a single sentence. (Only eight translators took part, so it’s a small test.)",
      "Those systems are old now. In 2025, a yearly contest called WMT compared 60 systems, and professionals judged 15 language pairs. In nine of the 15, the human translations were *not* in the top group. That’s remarkable, and you should know it. But the same report has a warning. One system came first in almost every automatic ranking, and the people placed it clearly lower. The best systems also still struggled with unusual input, special terms and gender.",
      "So when you read “human quality”, ask three things. **Which languages? What kind of text, and how long? Who judged it, and against which human?**"
     ]
    },
    {
     "h": "Your own small test",
     "body": [
      "You don’t need a laboratory. For the library, this takes two helpers and one evening.",
      {
       "ol": [
        "**Take your own sentences.** Choose ten that matter, and not the ones from the company’s advertisement. Include a “not”, a number, a date, a name, and one long sentence.",
        "**Mark what must survive.** In “Closed on Monday, June 7”, that’s *closed*, *Monday* and *June 7*.",
        "**Decide the limit before you look.** For example: no major mistake at all, and at most three minor ones.",
        "**Ask two people who read the language well.** Don’t tell them which version comes from a machine. Let them work alone first.",
        "**Ask what they’d do.** “When would you come? What would you bring?” The answer shows the meaning better than “Is it good?”",
        "**Test each language by itself**, and again when the tool changes."
       ]
      },
      "Pay your judges, or at least thank them properly. It’s skilled work. If you have nobody, the checks in {{ai-across-languages}} catch some mistakes: comparing numbers and names, and translating back. They’re a safety net, and not a test."
     ]
    },
    {
     "h": "Your turn: two versions, one reader",
     "body": [
      "The library tested its page in one language. A reader compared two versions with the original and made these notes. The library’s limit is: **no major mistake, and at most three minor ones**. A major mistake costs 5 points, and a minor one costs 1.",
      {
       "table": [
        [
         "Version 1",
         "Version 2"
        ],
        [
         "A comma is missing",
         "“Bring your own tools” has become “We bring the tools”"
        ],
        [
         "Uses a stiff word for *evening*",
         ""
        ],
        [
         "*Repair* is spelled in two ways",
         ""
        ]
       ]
      },
      {
       "ol": [
        "How many points does each version lose?",
        "Which version sounds better when you read it aloud? Can you know that from the notes?",
        "Which one do you publish, and what do you do with the other one?"
       ]
      }
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "list": [
        "**Version 1 loses 3 points** (three minor mistakes). **Version 2 loses 5** (one major mistake).",
        "You can’t know from the notes, but it may well be version 2. It has only one mistake, and no reader stumbles over it.",
        "Version 1 passes. Correct its three small things, and publish it. Version 2 fails, although it has fewer mistakes. Forty people would arrive without a screwdriver."
       ]
      },
      "Did you count mistakes, or weigh them? A count says 3 to 1 for version 2. With weights, the result is the opposite."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "A common mistake",
         "A better habit"
        ],
        [
         "“It reads well, so it’s right.”",
         "Read it next to the original"
        ],
        [
         "“The score is 41, so 41 percent is correct.”",
         "The number compares versions on one test. It isn’t a percentage of correct sentences"
        ],
        [
         "“Our Spanish page was perfect, so we trust the tool.”",
         "Test every language. Quality in one tells you little about another"
        ],
        [
         "Asking a colleague, “Is this OK?”",
         "Ask what they’d do after reading it"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In news about AI:** a headline with “human level” and no word about the languages.",
        "**At a clinic or a school:** a line that says “machine translated”. Somebody chose how much to check.",
        "**In a shop:** two instruction sheets for the same lamp. One was tested on readers."
       ]
      },
      {
       "key": "Counting shows whether a system changes. People show whether a text works. Weigh the mistakes, and don’t only count them."
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-reference-translation",
        "lang-bleu",
        "lang-accuracy-fluency",
        "lang-error-severity",
        "back-translation"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u3-l2-x1",
     "after": 1,
     "type": "number",
     "q": "A human translation, the reference, says “Bring your broken lamp on Friday”. A machine writes “Bring your old lamp on Friday”. What percentage of the machine’s **words** also appear in the reference?",
     "answer": 83.3,
     "tol": 0.8,
     "unit": "%",
     "why": "The machine wrote 6 words: *bring, your, old, lamp, on, Friday*. Five of them are in the reference, and 5 ÷ 6 = 0.833, so 83.3%. The word that’s missing is *broken*, and it was the most important one.",
     "wrongs": [
      {
       "v": 16.7,
       "tol": 0.8,
       "why": "You found the share of words that do **not** match: 1 ÷ 6."
      },
      {
       "v": 100,
       "tol": 0.5,
       "why": "One word is different. The machine wrote *old*, but the reference says *broken*."
      },
      {
       "v": 5,
       "tol": 0.1,
       "why": "You counted the matching words. Now divide by 6 and multiply by 100."
      }
     ]
    },
    {
     "id": "t8u3-l2-x2",
     "after": 2,
     "type": "sort",
     "q": "A translated notice has mistakes. The original says: “Free repair evening on June 7. Children under 12 need an adult.” Is each mistake major or minor for the reader?",
     "buckets": [
      "Major",
      "Minor"
     ],
     "items": [
      {
       "t": "“Children under 21 need an adult”",
       "b": 0,
       "why": "The two digits changed places. Now students think that they need an adult, and some will stay at home."
      },
      {
       "t": "A capital letter is missing at the start",
       "b": 1,
       "why": "A small first letter looks untidy, but nobody will do anything different because of it."
      },
      {
       "t": "“Free” is missing",
       "b": 0,
       "why": "Some people won’t come, because they think that they have to pay."
      },
      {
       "t": "“Evening” is translated with a slightly old-fashioned word",
       "b": 1,
       "why": "The word sounds a little odd, but everybody still understands it."
      },
      {
       "t": "“June 7” has become “July 7”",
       "b": 0,
       "why": "People will come in July instead of June, and the hall will be empty on the right day."
      },
      {
       "t": "There are two spaces before “Children”",
       "b": 1,
       "why": "Most readers won’t even notice the extra space."
      }
     ]
    },
    {
     "id": "t8u3-l2-x3",
     "after": 3,
     "type": "mcq",
     "q": "A headline says: “AI now translates as well as humans.” The test used 200 single sentences from news articles, in one language pair. Which conclusion is safe?",
     "options": [
      {
       "t": "It will work for our patient letters, because news is harder than letters",
       "why": "Letters to patients use other words, and mistakes in them are more dangerous. Nobody tested the system with them."
      },
      {
       "t": "For those sentences and that pair, judges saw little difference",
       "ok": true,
       "why": "The test looked only at these sentences and this language pair. It’s still an interesting result."
      },
      {
       "t": "The test is worthless, because machines can never translate",
       "why": "The result does tell you something, but not as much as the headline says."
      },
      {
       "t": "The result is true for whole books as well",
       "why": "With longer texts, judges saw differences that you can’t see in single sentences."
      }
     ]
    },
    {
     "id": "t8u3-l2-x4",
     "after": 4,
     "type": "order",
     "q": "Put the steps of a small, honest test of a translation tool in order.",
     "items": [
      {
       "t": "Choose ten sentences from your own page",
       "why": "Start with your own page, because your readers will need these sentences."
      },
      {
       "t": "Mark the facts that must survive",
       "why": "Next, mark the important facts. You can do this before you have any translation."
      },
      {
       "t": "Write down the limit: what passes, what fails?",
       "why": "Set the limit before you see the results. If you do it later, you may be too kind to your favorite."
      },
      {
       "t": "Let two readers mark mistakes, each one alone",
       "why": "Each reader works alone, so that one doesn’t influence the other."
      },
      {
       "t": "Compare the marks with your limit, and decide",
       "why": "Compare the marks with your limit at the end. Now you can easily explain your decision."
      }
     ]
    },
    {
     "id": "t8u3-l2-x5",
     "after": 4,
     "type": "mcq",
     "q": "A notice was translated into Amharic. You may ask one reader of that version one question. Which question tells you most about the translation?",
     "options": [
      {
       "t": "“Is this translation good?”",
       "why": "Many people will say yes to be polite, so you don’t learn much."
      },
      {
       "t": "“Would you say that the style is elegant, and is the grammar correct everywhere?”",
       "why": "You can ask about style and grammar later. The answer doesn’t show whether the reader understood the message."
      },
      {
       "t": "“Does it sound like a machine?”",
       "why": "Human texts can sound stiff, and machine texts can sound lovely. So the answer doesn’t show you if the text is right."
      },
      {
       "t": "“When would you come, and what would you bring?”",
       "ok": true,
       "why": "From the answer, you can see what the text really tells a reader to do."
      }
     ]
    },
    {
     "id": "t8u3-l2-x6",
     "after": 1,
     "type": "mcq",
     "q": "A team changes its translation system. The BLEU score on the same test rises from 30 to 34. What may the team say?",
     "options": [
      {
       "t": "Four more sentences in every hundred are now correct",
       "why": "BLEU counts matching words. It doesn’t tell you how many sentences are correct."
      },
      {
       "t": "The system is now better than one that reached 32 in another language",
       "why": "You can’t compare BLEU scores from different languages."
      },
      {
       "t": "On this test, its output is now closer to the reference",
       "ok": true,
       "why": "BLEU measures how close the output is to the reference. After that, people still have to judge it."
      },
      {
       "t": "Human checks are no longer needed",
       "why": "You still need human checks. Systems with the best automatic scores have done worse when people judged them."
      }
     ]
    },
    {
     "id": "t8u3-l2-x7",
     "after": 6,
     "type": "explain",
     "q": "Your manager says: “Version 2 has only one mistake, and version 1 has three. Take version 2.” Answer in two or three sentences.",
     "size": "2–3 sentences",
     "model": "Version 2 has one mistake, but it tells people that we bring the tools, so they’ll come without any. The three mistakes in version 1 are small, and nobody will do anything wrong because of them. I’d correct those three and publish version 1.",
     "points": [
      "Says what a reader would do because of the major mistake",
      "Explains that the three others are minor",
      "Ends with a clear suggestion"
     ]
    }
   ],
   "apply": {
    "intro": "Look at a text from your street or your phone the way a tester does. Use something public, never a private message.",
    "tasks": [
     {
      "t": "Mark what must survive",
      "how": [
       "Choose a short public notice: a sign, a timetable, an invitation.",
       "Underline every word or number that would change what a reader does.",
       "If you have a tool and a second language, translate it and check only those points. If not, ask yourself which underlined word is easiest to lose."
      ],
      "write": "The notice: … What must survive: … The easiest to lose: …"
     },
     {
      "t": "Write a limit",
      "how": [
       "Imagine that your club, school or shop publishes a page in a language that you can’t read.",
       "Write a limit in one sentence, before any translation exists.",
       "Add who could be your two readers, and how you’d thank them."
      ],
      "write": "It passes if: … My readers: … I’d thank them with: …"
     }
    ],
    "proof": "One notice with its key facts marked, and one limit that somebody else could use."
   },
   "sources": [
    {
     "t": "Papineni, Roukos, Ward and Zhu (2002), BLEU: a method for automatic evaluation of machine translation, ACL",
     "url": "https://aclanthology.org/P02-1040/"
    },
    {
     "t": "Läubli, Sennrich and Volk (2018), Has machine translation achieved human parity? A case for document-level evaluation, EMNLP",
     "url": "https://aclanthology.org/D18-1512/"
    },
    {
     "t": "Freitag and colleagues (2021), Experts, errors, and context: a large-scale study of human evaluation for machine translation, TACL",
     "url": "https://doi.org/10.1162/tacl_a_00437"
    },
    {
     "t": "Kocmi and colleagues (2025), Findings of the WMT25 general machine translation shared task",
     "url": "https://aclanthology.org/2025.wmt-1.22/"
    }
   ]
  },
  {
   "id": "t8u3-l3",
   "title": "How a computer hears you: speech, noise and accents",
   "minutes": 55,
   "goals": [
    "Follow a spoken sentence from the air to the text",
    "Calculate a word error rate, and say what it hides",
    "Explain why a system understands some groups of speakers better than others",
    "Name four things that make a voice service fairer"
   ],
   "hook": {
    "q": "In 2021, researchers in the Netherlands tested one speech system with recordings of people who read aloud in Dutch. Whose words came out with the fewest mistakes?",
    "options": [
     "Children",
     "Teenagers",
     "Adults over 65"
    ],
    "answer": 1,
    "reveal": "**The teenagers.** About 18 of 100 words were wrong for them, 24 for people over 65, and 35 for children. For adults who had learned Dutch later, it was 57. The people weren’t speaking badly. The machine had learned from some voices more than from others. You’ll see how that happens."
   },
   "learn": [
    {
     "h": "Ten digits, one voice",
     "body": [
      {
       "lead": "In 1952, three engineers at Bell Labs in the United States built a machine that could recognize the ten digits."
      },
      "It was right 97 to 99 times out of 100. There was a condition, though. The machine first had to be adjusted to *one* person. When somebody else spoke, it did worse, until it had been adjusted again.",
      "That was the whole problem in one small box. A digit is always the same word, but no two people say it in the same way. The systems in our phones know far more than ten words. The old question is still with them: **whose voice did they learn from?**",
      "Turning speech into text by machine is called **[[lang-speech-recognition|speech recognition]]**. Let’s follow one sentence through it."
     ]
    },
    {
     "h": "From air to numbers, and on to a guess",
     "body": [
      "You say, “The book is due.” The air moves, and a microphone measures the movement again and again. The number of measurements in one second is the **[[lang-sampling-rate|sampling rate]]**. For speech over a microphone, 16,000 a second is common. A classic telephone line uses 8,000, and it leaves out the higher tones. That’s why *f* and *s* are so easy to confuse on the phone, for people as well.",
      "A long row of numbers is hard to use. So the computer turns it into a picture, the **[[lang-spectrogram|spectrogram]]**. It shows which tones are strong at which moment. Every vowel leaves a pattern of its own.",
      {
       "fig": "<svg viewBox=\"0 0 340 330\"><defs><marker id=\"t8u3-l3-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><path class=\"d-ink\" fill=\"none\" d=\"M20 34 q5 -22 10 0 t10 0 t10 0 q5 -34 10 0 t10 0 t10 0 t10 0 q5 -12 10 0 t10 0 t10 0 q5 -28 10 0 t10 0 t10 0 t10 0\" stroke-width=\"2\"/><text x=\"176\" y=\"30\">1 Sound</text><text class=\"s\" x=\"176\" y=\"47\">air that moves</text><path class=\"d-ink\" fill=\"none\" d=\"M90 58 V76\" stroke-width=\"2\" marker-end=\"url(#t8u3-l3-a)\"/><rect class=\"d-lup\" x=\"20\" y=\"80\" width=\"140\" height=\"28\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"90\" y=\"99\" text-anchor=\"middle\">3, 9, 14, 8, −2, …</text><text x=\"176\" y=\"92\">2 Numbers</text><text class=\"s\" x=\"176\" y=\"109\">thousands a second</text><path class=\"d-ink\" fill=\"none\" d=\"M90 112 V144\" stroke-width=\"2\" marker-end=\"url(#t8u3-l3-a)\"/><rect class=\"d-panel\" x=\"20\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"34\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"48\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"62\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"76\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"90\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"104\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"118\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"132\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"146\" y=\"150\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"20\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"34\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"48\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"62\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"76\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"90\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"104\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"118\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"132\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"146\" y=\"162\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"20\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"34\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"48\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"62\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"76\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"90\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"104\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"118\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"132\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"146\" y=\"174\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"20\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"34\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"48\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"62\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"76\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"90\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-gold\" x=\"104\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-panel\" x=\"118\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"132\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><rect class=\"d-rose\" x=\"146\" y=\"186\" width=\"14\" height=\"12\" stroke-width=\"0.8\"/><text x=\"176\" y=\"168\">3 A picture of sound</text><text class=\"s\" x=\"176\" y=\"185\">low tones at the bottom,</text><text class=\"s\" x=\"176\" y=\"200\">time from left to right</text><path class=\"d-ink\" fill=\"none\" d=\"M90 202 V224\" stroke-width=\"2\" marker-end=\"url(#t8u3-l3-a)\"/><rect class=\"d-sage\" x=\"20\" y=\"228\" width=\"140\" height=\"44\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"90\" y=\"246\" text-anchor=\"middle\">due? do?</text><text x=\"90\" y=\"264\" text-anchor=\"middle\">dew?</text><text x=\"176\" y=\"246\">4 Guesses</text><text class=\"s\" x=\"176\" y=\"263\">which text is likely?</text><path class=\"d-ink\" fill=\"none\" d=\"M90 276 V292\" stroke-width=\"2\" marker-end=\"url(#t8u3-l3-a)\"/><text x=\"90\" y=\"312\" text-anchor=\"middle\">the book is due</text><text x=\"176\" y=\"312\">5 Text</text></svg>",
       "alt": "Five steps from top to bottom. One: sound, a wave, air that moves. Two: numbers, thousands a second. Three: a picture of sound, a grid with stronger and weaker squares, with low tones at the bottom and time from left to right. Four: guesses, due, do or dew, which text is likely. Five: the text, the book is due.",
       "cap": "From sound to text. A sketch, not measured data."
      },
      "Noise goes into the same picture. A fan, a bus or a second voice paints over the pattern that matters.",
      {
       "h": "The computer makes a guess"
      },
      "Written English has spaces between words. Speech doesn’t. *The stuffy nose* and *the stuff he knows* are almost the same stream of sound. And *due*, *do* and *dew* can be one and the same.",
      "So a modern system asks two questions at once. Which words fit this picture of sound? And which words are likely next to each other? After “the book is”, *due* is more likely than *dew*. The system has learned both from recordings with a written text next to them, often many thousands of hours.",
      "This second question is a great help, and also a risk. If you say something unusual, such as a rare name or a word from your village, the system may “correct” you to something more common."
     ]
    },
    {
     "h": "Counting the errors",
     "body": [
      "How do you measure all this? You compare the machine’s text with one that a careful person wrote down. Then you count three kinds of errors: a word that was **changed**, a word that was **left out**, and a word that was **added**. Divide the sum by the number of words that were really said. That’s the **[[lang-word-error-rate|word error rate]]**, or WER.",
      {
       "ex": "Said:  the book is due on the fifteenth of May (9 words)\nHeard: the book is do on the fifth of May\n\n2 changed + 0 left out + 0 added = 2\n2 ÷ 9 = 0.22, so the WER is 22%",
       "mono": true,
       "label": "One sentence, two errors"
      },
      "Look at the two errors. *Do* for *due* is harmless, because everybody can guess it. *Fifth* for *fifteenth* costs somebody a late fee. The WER counts them as equal. So read the number, and then read the errors.",
      "Two more things are good to know. The rate can be higher than 100 percent, because a system can add many words. And for languages written without spaces between words, such as Japanese or Thai, people often count characters."
     ]
    },
    {
     "h": "Who gets misheard",
     "body": [
      "In 2020, Allison Koenecke and colleagues tested the speech systems of five large US companies. They used interviews with 42 white and 73 Black speakers from five US cities. For white speakers, 19 of 100 words were wrong on average. For Black speakers, it was 35. All five systems showed the gap.",
      "The researchers also compared people who had said exactly the same phrases, and the gap was still there. So the choice of words didn’t cause it. The systems knew too little about the *sound* of Black Americans’ speech. African American English is a full variety with its own rules, and the authors ask for training data that include it.",
      "The Dutch study in the hook looked at other groups. The system had learned from speech in the Netherlands.",
      {
       "table": [
        [
         "Who read aloud",
         "Wrong words in 100"
        ],
        [
         "Teenagers from the Netherlands",
         "18"
        ],
        [
         "People over 65 from the Netherlands",
         "24"
        ],
        [
         "Children from the Netherlands",
         "35"
        ],
        [
         "Children from Flanders, in Belgium",
         "52"
        ],
        [
         "Adults who had learned Dutch later",
         "57"
        ]
       ]
      },
      "The Flemish children speak Dutch as their first language. They just don’t speak it like the voices in the training set. And here’s a detail for everybody who’s learning a language: learners at a middle level weren’t understood better than beginners. A machine that misses your words isn’t grading you.",
      "Both studies are a few years old, and newer systems make fewer errors. The question remains, and *Bias in algorithms, and who controls data* shows how to ask it: **what is the result for each group?**"
     ]
    },
    {
     "h": "Words that nobody said",
     "body": [
      "Newer systems have a new kind of mistake. In 2023, Koenecke and another team tested Whisper, a widely used system from OpenAI. Most of its texts were very accurate. But in about 1 of 100 recordings, it had written whole phrases that *nobody had said*. Some of them were violent, or gave false facts about a person.",
      "It happened more often when a recording had long pauses. That hurts people with aphasia, a loss of language after an injury to the brain, because they often need time for the next word. The machine filled the silence with something likely.",
      "For a shopping list, this is only a bit strange. For the notes of a doctor or a court, somebody has to listen again."
     ]
    },
    {
     "h": "Your turn: the library’s phone line",
     "body": [
      "The library tries a phone line that writes down what callers say. One message:",
      {
       "ex": "Said:  Hello can I keep the red bicycle book until Thursday\nHeard: Hello can I keep the red by cycle book Tuesday",
       "mono": true,
       "label": "A caller’s message"
      },
      {
       "ol": [
        "How many words did the caller say?",
        "Find the errors: changed, left out, added.",
        "Calculate the word error rate.",
        "Which error should worry the library, and why?"
       ]
      }
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "ol": [
        "The caller said **10 words**.",
        "*Bicycle* was changed to *by*, and *cycle* was added. *Until* was left out. *Thursday* was changed to *Tuesday*. That makes **4 errors**.",
        "4 ÷ 10 = 0.4, so the rate is **40%**.",
        "The day. *By cycle* looks silly, but the staff will understand it. *Tuesday* looks perfectly fine, and it’s wrong."
       ]
      },
      "Did you count *by cycle* as one error? Many people would. The usual rule sees two: one word changed, and one word added.",
      "So what makes such a line fairer? **Repeat the key fact:** “Until Thursday, is that right?” **Offer another way**, such as keys, a text message or a person. **Test it with the people who really call**, old and young, with all their accents, and in the noise of a kitchen. **Look at the errors for each group** as well as the average."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "A common mistake",
         "Closer to the facts"
        ],
        [
         "“I must lose my accent, so that it understands me.”",
         "Everybody has an accent. The system has heard too few people like you"
        ],
        [
         "“95% correct is almost perfect.”",
         "That’s one wrong word in 20, or several on every page. It depends on which ones"
        ],
        [
         "“The text is there, so somebody said it.”",
         "Systems can add phrases. For anything important, listen again"
        ]
       ]
      },
      "If you dictate, small things help: move closer to the microphone, turn off the fan, and read names and numbers again before you send.",
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a hotline:** “Please say in a few words why you’re calling.”",
        "**In a video:** automatic captions, with a strange word whenever a name comes up. For a deaf viewer, that isn’t a small thing ({{alt-text-and-captions-writing}}).",
        "**In a car:** the navigation understands you until somebody opens the window."
       ]
      },
      {
       "key": "A speech system guesses from the voices that it has heard. Ask for the errors in each group, and look at what the errors do."
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-speech-recognition",
        "lang-sampling-rate",
        "lang-spectrogram",
        "lang-word-error-rate",
        "algorithmic-bias"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u3-l3-x1",
     "after": 2,
     "type": "number",
     "q": "Somebody says: “Please call me back after six” (6 words). A speech-to-text system writes: “Please call me back at six”. What is the word error rate, in percent?",
     "answer": 16.7,
     "tol": 0.8,
     "unit": "%",
     "why": "The system changed one word: *after* became *at*. 1 ÷ 6 = 0.167, so the rate is 16.7%. That’s a low number, but because of this mistake somebody could miss a call.",
     "wrongs": [
      {
       "v": 83.3,
       "tol": 0.8,
       "why": "You found the share of words that are right: 5 ÷ 6."
      },
      {
       "v": 1,
       "tol": 0.05,
       "why": "You counted the errors. Now divide by 6 and multiply by 100."
      },
      {
       "v": 20,
       "tol": 0.5,
       "why": "You divided 1 by 5. The person said 6 words, so divide by 6."
      }
     ]
    },
    {
     "id": "t8u3-l3-x2",
     "after": 1,
     "type": "order",
     "q": "A system turns speech into text. Put the steps that a spoken sentence goes through in order.",
     "items": [
      {
       "t": "The air moves",
       "why": "When you speak, you move the air. Everything else starts with this sound."
      },
      {
       "t": "A microphone measures it thousands of times a second",
       "why": "The microphone turns the sound into a long row of numbers."
      },
      {
       "t": "The numbers become a picture of tones",
       "why": "This picture of tones is called a spectrogram."
      },
      {
       "t": "The system compares possible words",
       "why": "The system looks for words that fit the sound and also fit each other."
      },
      {
       "t": "One text appears on the screen",
       "why": "You see only the text that the system chose. It doesn’t show you where it was unsure."
      }
     ]
    },
    {
     "id": "t8u3-l3-x3",
     "after": 3,
     "type": "mcq",
     "q": "A study found that US speech recognition systems made more errors for Black speakers than for white speakers. The gap stayed when both groups had said the same phrases. What does that tell us?",
     "options": [
      {
       "t": "The recordings of one group were too short",
       "why": "Both groups said the same phrases, so the length can’t explain the gap."
      },
      {
       "t": "Grammar was the main reason for the gap",
       "why": "When everybody says the same phrases, the grammar is the same too. It can’t explain the gap."
      },
      {
       "t": "The systems had learned too little about how one group sounds",
       "ok": true,
       "why": "The words were the same, but the results were different. So the gap must come from the way the speakers sound."
      },
      {
       "t": "The speakers of one group should have practiced reading the phrases more carefully",
       "why": "The speakers did nothing wrong and spoke in their normal way. The study tested the systems."
      }
     ]
    },
    {
     "id": "t8u3-l3-x4",
     "after": 2,
     "type": "sort",
     "q": "A speech system writes down messages for a library. Which errors would change what the library does, and which would the staff simply understand?",
     "buckets": [
      "Changes the action",
      "Staff will understand"
     ],
     "items": [
      {
       "t": "“Book number 50” instead of “15”",
       "b": 0,
       "why": "Somebody will go to the shelf for book 50 and bring the wrong book."
      },
      {
       "t": "“Libary” instead of “library”",
       "b": 1,
       "why": "One letter is missing, but everybody knows what it means."
      },
      {
       "t": "“I can come” instead of “I can’t come”",
       "b": 0,
       "why": "Only one small sound is missing, but now the message says the opposite."
      },
      {
       "t": "“Thank you” written twice",
       "b": 1,
       "why": "The second “thank you” isn’t needed, but it does no harm."
      },
      {
       "t": "“Their open” instead of “they’re open”",
       "b": 1,
       "why": "The two words sound the same, and the staff will still understand the sentence."
      },
      {
       "t": "“June” instead of “July”",
       "b": 0,
       "why": "The library would plan everything a month too early."
      }
     ]
    },
    {
     "id": "t8u3-l3-x5",
     "after": 4,
     "type": "mcq",
     "q": "A 2023 test found that a widely used speech system sometimes wrote phrases that nobody had said. A clinic wants such a system to write notes on talks with patients. Which rule fits best?",
     "options": [
      {
       "t": "The person who was there reads the notes, and the recording is kept until then",
       "ok": true,
       "why": "Made-up phrases look like all the others. You only find them if you compare the notes with what was really said."
      },
      {
       "t": "Patients should speak without pauses",
       "why": "Some patients can’t speak without pauses, and they often need good notes the most."
      },
      {
       "t": "If the text has no spelling mistakes, it can go into the file",
       "why": "A made-up phrase can be spelled perfectly, so correct spelling doesn’t prove that the text is true."
      },
      {
       "t": "One recording in 100 is too few to matter, so no check is needed at all",
       "why": "A clinic has hundreds of talks a week. Even with one false recording in 100, some patients would get false notes."
      }
     ]
    },
    {
     "id": "t8u3-l3-x6",
     "after": 6,
     "type": "spot",
     "q": "A company describes its voice line. Tap the parts that help you judge whether it will work for **all** callers.",
     "ask": "tells you about different callers",
     "parts": [
      {
       "t": "“It understands 98 percent of all words.",
       "flag": false,
       "why": "98 percent is an average. You don’t know which callers it was measured with."
      },
      " ",
      {
       "t": "We tested it with callers aged 12 to 85.",
       "flag": true,
       "why": "Voices change with age, so it helps to know that they tested this. You can ask for the results."
      },
      " ",
      {
       "t": "Our customers love the friendly melody.",
       "flag": false,
       "why": "A friendly melody is nice, but it doesn’t show how well the system understands callers."
      },
      " ",
      {
       "t": "For people who learned the language later, the error rate is 9 percent.",
       "flag": true,
       "why": "The company gives a separate number for one group of callers, and it doesn’t hide that the rate is higher."
      },
      " ",
      {
       "t": "It uses the latest AI.",
       "flag": false,
       "why": "A new system can still understand some voices better than others."
      },
      " ",
      {
       "t": "Press 0 at any time to speak with a person.”",
       "flag": true,
       "why": "If the system doesn’t understand a caller, that person can still reach a human."
      }
     ]
    },
    {
     "id": "t8u3-l3-x7",
     "after": 3,
     "type": "explain",
     "q": "A colleague who learned your language as an adult says, “The app never understands me. My pronunciation must be terrible.” What do you answer? Write two or three sentences.",
     "size": "2–3 sentences",
     "model": "I understand you very well. These systems learn from recordings, and they’ve heard fewer people who speak like you. In one Dutch study, learners at a middle level weren’t recognized better than beginners, so the app isn’t a judge of your pronunciation.",
     "points": [
      "Takes the blame away from the speaker",
      "Says that the system learned from other voices",
      "Stays kind and concrete"
     ]
    }
   ],
   "apply": {
    "intro": "Listen like a tester. Use your own voice and harmless sentences. Don’t record other people without asking.",
    "tasks": [
     {
      "t": "Your own error rate",
      "how": [
       "Write down a sentence of exactly 20 words. Include a name, a number and a day.",
       "Dictate it to any phone or computer that offers it. If you have none, read it over a bad phone line to a friend, who writes it down.",
       "Count the words that were changed, left out or added. Divide by 20 and multiply by 100.",
       "Do it again with a tap running or a radio on."
      ],
      "write": "Quiet: … errors, … percent. With noise: … errors, … percent. The error that would matter: …"
     },
     {
      "t": "A better hotline",
      "how": [
       "Think of a phone line that annoyed you.",
       "Write the two sentences that it should say: one that repeats the key fact, and one that offers another way."
      ],
      "write": "“So you’d like …, is that right?” “If I don’t understand you, …”"
     }
    ],
    "proof": "Two error rates for the same sentence, and two sentences for a fairer phone line."
   },
   "sources": [
    {
     "t": "Davis, Biddulph and Balashek (1952), Automatic recognition of spoken digits, Journal of the Acoustical Society of America",
     "url": "https://doi.org/10.1121/1.1906946"
    },
    {
     "t": "Jurafsky and Martin (2026), Speech and language processing, 3rd edition draft, chapters 15 and 16",
     "url": "https://web.stanford.edu/~jurafsky/slp3/"
    },
    {
     "t": "Koenecke and colleagues (2020), Racial disparities in automated speech recognition, PNAS",
     "url": "https://doi.org/10.1073/pnas.1915768117"
    },
    {
     "t": "Feng, Kudina, Halpern and Scharenborg (2021), Quantifying bias in automatic speech recognition",
     "url": "https://arxiv.org/abs/2103.15122"
    },
    {
     "t": "Koenecke and colleagues (2024), Careless Whisper: speech-to-text hallucination harms, FAccT",
     "url": "https://doi.org/10.1145/3630106.3658996"
    }
   ]
  },
  {
   "id": "t8u3-l4",
   "title": "Voices made by machines: uses, and the question of permission",
   "minutes": 50,
   "goals": [
    "Explain in four steps how a text becomes a spoken voice",
    "Give examples of machine voices that help people",
    "Tell permission for a recording from permission for a synthetic voice",
    "Write a short permission note that a person can really agree to"
   ],
   "hook": {
    "q": "A voice artist recorded texts for a company. The company passed the recordings on, and another firm turned them into an AI voice for sale. In 2024, a court in Beijing had to decide. What did it say?",
    "options": [
     "The company owns the recordings, so it may do that",
     "It’s fine, as long as the artist’s name isn’t used",
     "The artist’s own permission was needed for the AI voice"
    ],
    "answer": 2,
    "reveal": "**Permission was needed.** The court found that people could recognize the artist in the AI voice, so his rights to his voice covered it too. A contract about recordings doesn’t automatically include a machine that can say *anything* in your voice. This lesson is about both sides: what such voices are good for, and what a real yes looks like."
   },
   "learn": [
    {
     "h": "A voice on file",
     "body": [
      {
       "lead": "Some people record their voice because they know that they may lose it."
      },
      "Motor neurone disease (its most common form is called ALS) weakens the muscles, and it often affects speech. In time, many people talk through a device. Without preparation, the device speaks with a stranger’s voice. With a **[[lang-voice-bank|voice bank]]**, it can use a voice that was built from the person’s own recordings.",
      "Simon Judge and Nicola Hayton looked at the records of a service in Sheffield, England, from 2018 and 2019. Fewer than half of the patients in the notes had been told about the possibility at all. One in four had finished their voice. Those who had one liked it, and every finished voice was used. It’s a small review of one city, and its message is simple: **tell people early**, while their voice is still strong.",
      "The same technique can put words into somebody’s mouth. So we need two questions in this lesson. What can it do? And who said yes?"
     ]
    },
    {
     "h": "How machines learned to talk",
     "body": [
      "People have wanted talking machines for a long time.",
      {
       "table": [
        [
         "When",
         "How the machine spoke"
        ],
        [
         "1791",
         "Wolfgang von Kempelen, in Vienna, describes a machine with bellows for lungs and a rubber mouth. A person plays it with both hands"
        ],
        [
         "1939",
         "The *Voder* speaks at the World’s Fair in New York. It’s electric, and its operator needs very long training"
        ],
        [
         "From about 1970",
         "Computers join small recorded pieces of speech, or build the sound from rules. You understand it, and you hear that it’s a machine"
        ],
        [
         "2016",
         "A neural network called WaveNet makes the sound itself. Listeners find it more natural than older systems, in English and in Mandarin"
        ],
        [
         "Today",
         "A system trained on thousands of voices needs perhaps three seconds of a new one to imitate it"
        ]
       ]
      },
      "The last line changed the question. A machine voice used to take one speaker many hours in a studio, and that person knew about it. Now a short voice message is enough. This is what people mean by a [[voice-clone|voice clone]].",
      {
       "h": "From a line of text to a voice"
      },
      "Turning text into speech is called **[[lang-text-to-speech|text-to-speech]]**. It sounds like the reverse of the last lesson, and it has traps of its own.",
      {
       "fig": "<svg viewBox=\"0 0 340 304\"><defs><marker id=\"t8u3-l4-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-panel\" x=\"8\" y=\"8\" width=\"150\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"83\" y=\"28\" text-anchor=\"middle\">1 Written text</text><text x=\"83\" y=\"45\" text-anchor=\"middle\">“Open 1/2, St. Ana”</text><text class=\"s\" x=\"170\" y=\"28\">signs and short forms</text><text class=\"s\" x=\"170\" y=\"45\"></text><path class=\"d-ink\" fill=\"none\" d=\"M83 54 V74\" stroke-width=\"2\" marker-end=\"url(#t8u3-l4-a)\"/><rect class=\"d-lup\" x=\"8\" y=\"80\" width=\"150\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"83\" y=\"100\" text-anchor=\"middle\">2 Words to say</text><text x=\"83\" y=\"117\" text-anchor=\"middle\">“the first of…”</text><text class=\"s\" x=\"170\" y=\"100\">Half? January 2?</text><text class=\"s\" x=\"170\" y=\"117\">Saint or Street?</text><path class=\"d-ink\" fill=\"none\" d=\"M83 126 V146\" stroke-width=\"2\" marker-end=\"url(#t8u3-l4-a)\"/><rect class=\"d-gold\" x=\"8\" y=\"152\" width=\"150\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"83\" y=\"172\" text-anchor=\"middle\">3 Sounds</text><text x=\"83\" y=\"189\" text-anchor=\"middle\">and melody</text><text class=\"s\" x=\"170\" y=\"172\">Which syllable is strong?</text><text class=\"s\" x=\"170\" y=\"189\">Is it a question?</text><path class=\"d-ink\" fill=\"none\" d=\"M83 198 V218\" stroke-width=\"2\" marker-end=\"url(#t8u3-l4-a)\"/><rect class=\"d-rose\" x=\"8\" y=\"224\" width=\"150\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"83\" y=\"244\" text-anchor=\"middle\">4 One voice</text><text x=\"83\" y=\"261\" text-anchor=\"middle\">speaks the sounds</text><text class=\"s\" x=\"170\" y=\"244\">Whose voice is it?</text><text class=\"s\" x=\"170\" y=\"261\">Did that person agree?</text><text class=\"s\" x=\"170\" y=\"294\" text-anchor=\"middle\">Each step can go wrong in its own way.</text></svg>",
       "alt": "Four boxes from top to bottom. One: written text, open 1/2, St. Ana, with signs and short forms. Two: words to say. Is it half or January 2, Saint or Street? Three: sounds and melody. Which syllable is strong? Is it a question? Four: one voice speaks the sounds. Whose voice is it? Did that person agree? Below: each step can go wrong in its own way.",
       "cap": "Four steps from text to voice."
      },
      "The first steps are about language, and they’re different in each one. In English, the system has to know that *lead* is a metal or a verb. In Yoruba, small marks show the tone, and many texts on computers leave them out. Then the machine has to guess. And names are difficult almost everywhere.",
      "You can help a machine voice. Write the date as “June 7” and not as “6/7”. Write “Street”. Listen to names once before you publish, and spell a difficult one in another way if you have to."
     ]
    },
    {
     "h": "Where a machine voice helps",
     "body": [
      {
       "list": [
        "**Reading the screen aloud.** Blind people have used [[screen-reader|screen readers]] for decades. Many set them so fast that a beginner can’t follow. For them, a clear voice matters more than a beautiful one.",
        "**Speaking for somebody who can’t.** A voice bank is one example. A child who talks by typing can finally shout in the playground.",
        "**Text for people who’d rather listen:** in a car, with tired eyes, or in a language that they speak better than they read.",
        "**Announcements that change every minute,** such as platform 4 instead of platform 2."
       ]
      },
      "The library uses a machine voice too. Its phone line reads out the opening hours in five languages, also at midnight.",
      "Not everybody is served. A voice exists only where somebody recorded and built one. Unit 4 looks at the languages that are still waiting."
     ]
    },
    {
     "h": "Whose voice is it?",
     "body": [
      "Back to Beijing. The artist found his own voice in videos that he’d never made. He traced it to an app. The company that he had worked for had passed his recordings to a second firm, and that firm had sold the AI voice on. Nobody had asked him.",
      "On April 23, 2024, the Beijing Internet Court decided that listeners could recognize him by his tone and his way of speaking. So his rights covered the AI voice as well. Two of the companies had to pay him 250,000 yuan. Another one had bought the product in good faith. It didn’t have to pay, but it had to apologize.",
      "Three months later, the High Court in Bombay, India, protected the singer Arijit Singh. Several platforms had offered tools that let anybody make recordings in his voice. The court ordered an early stop, before the full trial. It called the voice a key part of a star’s identity.",
      {
       "key": "A recording is one performance. A synthetic voice is a machine that can say anything, forever. They need two separate permissions."
      }
     ]
    },
    {
     "h": "What the rules say in December 2026",
     "body": [
      "Laws differ, and they’re changing fast. Three examples show three different ideas:",
      {
       "table": [
        [
         "Where",
         "The idea"
        ],
        [
         "China",
         "The Civil Code protects a person’s voice in a similar way to their picture"
        ],
        [
         "Tennessee, USA",
         "A law in force since July 1, 2024 protects everybody’s voice, famous or not. It also covers tools whose main purpose is to copy a particular person without permission"
        ],
        [
         "European Union",
         "Since August 2, 2026, businesses and organizations that publish a deepfake have to say so, with some exceptions. People also have to be told when they’re talking with an AI system. Makers of AI systems have to mark the output so that computers can detect it. Systems that were already on the market had until December 2, 2026 for the marks"
        ]
       ]
      },
      "This is a picture of the ideas, and no legal advice. Look for your own country’s rules before you publish a voice, and ask a legal advice center if money is involved.",
      "Can’t we just hear the difference? Often not. In a study published in 2025, 604 people listened to real voices and copies. In about 80 percent of the cases, they took the copy for the same person. They recognized an AI voice as AI only about 60 percent of the time, and guessing alone gives 50. For protection against fake calls, see *AI-made pictures, voices and video*."
     ]
    },
    {
     "h": "Your turn: a friendly offer",
     "body": [
      "A retired radio host offers to be the voice of the library’s phone line. Everybody is delighted. A colleague writes this note:",
      {
       "ex": "“I allow the library to record my voice and to use the recordings.” Date, signature.",
       "label": "The permission note"
      },
      {
       "ol": [
        "What did the host agree to? What did they **not** agree to?",
        "Write down at least four questions that the note leaves open.",
        "Write a better note in four to six short sentences."
       ]
      }
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      "The host agreed to recordings. Nothing in the note says that a machine may speak new sentences in their voice.",
      "These questions are open: *What exactly will the voice say? Where, and for how long? May the library pass it on to another company? Who keeps the files? Is there any payment? How can the host stop it? What happens after the host’s death?*",
      {
       "ex": "The library may make a synthetic copy of my voice. It may use the copy only for the phone line: opening hours, closing days and events. It won’t use it for advertising, and it won’t give it to anyone else. The permission ends on December 31, 2028. I can stop it earlier with an email, and then the library deletes the voice within two weeks. The phone line says at the start: “You’re listening to a computer voice.”",
       "label": "A better note"
      },
      "Yours may look different. Check it with one question: could the host be unpleasantly surprised next year? If not, it’s a good **[[lang-voice-permission|voice permission]]**."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the facts"
        ],
        [
         "“She put her voice online, so anybody may use it.”",
         "Public means that you can listen. It isn’t a yes to a copy"
        ],
        [
         "“I’d recognize my own brother.”",
         "People often take a copy for the same person"
        ],
        [
         "“Synthetic voices are only for tricks.”",
         "For many people, one is the way to read or to speak"
        ],
        [
         "“We don’t need to say that it’s a computer. It sounds so natural!”",
         "The better it sounds, the more a caller deserves to know"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In an audiobook store:** a line such as “narrated by a digital voice”.",
        "**In a contract for voice work:** a new paragraph about AI. Read that one twice.",
        "**On a train platform:** a calm voice that never gets a cold."
       ]
      },
      {
       "key": "Ask what the voice is for, who gave it, and how they can take it back. And tell people that they’re listening to a machine."
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-text-to-speech",
        "lang-voice-bank",
        "voice-clone",
        "lang-voice-permission",
        "screen-reader"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "t8u3-l4-x1",
     "after": 1,
     "type": "match",
     "q": "A machine voice reads these lines aloud. Match each one with the problem it has to solve.",
     "pairs": [
      [
       "“Dr. Diaz has moved to 12 Harbor Dr.”",
       "The same short form stands for two words",
       "The first *Dr.* means *Doctor*, and the second one means *Drive*."
      ],
      [
       "“I read it yesterday, and I read every day.”",
       "One spelling has two sounds",
       "*Read* sounds different in the past and in the present. The machine needs the rest of the sentence to know which one it is."
      ],
      [
       "“The meeting is on 5/4.”",
       "The figures can mean two dates",
       "The date is May 4 in some countries and April 5 in others."
      ],
      [
       "“You’re coming tomorrow?”",
       "The melody has to rise",
       "If the voice doesn’t rise at the end, the question sounds like an order."
      ]
     ]
    },
    {
     "id": "t8u3-l4-x2",
     "after": 3,
     "type": "mcq",
     "q": "Which sentence describes the difference between a recording and a synthetic voice best?",
     "options": [
      {
       "t": "A recording is old technology, and a synthetic voice is the modern form of it",
       "why": "People use both today, so the difference isn’t which one is more modern."
      },
      {
       "t": "A recording repeats what the person said, and a synthetic voice can say new things",
       "ok": true,
       "why": "A synthetic voice can say things that the person never said. So a permission for the recording isn’t enough."
      },
      {
       "t": "A recording belongs to a company, and a synthetic voice belongs to nobody",
       "why": "In a 2024 court case in Beijing, a voice artist had rights in both the recording and the synthetic voice."
      },
      {
       "t": "A recording sounds human, and a synthetic voice never does",
       "why": "Many synthetic voices sound human today, and listeners often can’t tell the difference."
      }
     ]
    },
    {
     "id": "t8u3-l4-x3",
     "after": 6,
     "type": "spot",
     "q": "Tap the parts of this contract that a voice artist should ask about **before** signing.",
     "ask": "should be asked about before signing",
     "parts": [
      {
       "t": "The artist reads 40 pages for a museum guide.",
       "flag": false,
       "why": "The task is clear: 40 pages for a museum guide."
      },
      " ",
      {
       "t": "The company may process the recordings with any present or future technology",
       "flag": true,
       "why": "“Any present or future technology” could include an AI voice, and much more."
      },
      {
       "t": " and share them with partners.",
       "flag": true,
       "why": "The contract doesn’t say who the partners are. In a court case in Beijing, the trouble began when a company passed the recordings on."
      },
      " ",
      {
       "t": "The recording takes place on March 3 in Lima.",
       "flag": false,
       "why": "The contract gives a clear date and place, so there’s no hidden risk here."
      },
      " ",
      {
       "t": "This permission has no end date.",
       "flag": true,
       "why": "Without an end date, the permission never stops. The artist should ask for a date, or for a way to stop it."
      },
      " ",
      {
       "t": "The fee will be paid within 30 days.",
       "flag": false,
       "why": "It’s good to have the payment date in writing, and there’s no problem with it."
      }
     ]
    },
    {
     "id": "t8u3-l4-x4",
     "after": 4,
     "type": "sort",
     "q": "Someone wants to use a synthetic copy of a person’s voice. Is there a clear permission, or is something still missing?",
     "buckets": [
      "Clear yes",
      "Something is missing"
     ],
     "items": [
      {
       "t": "“You may use my synthetic voice for the bus stops on line 6 until June 2028.”",
       "b": 0,
       "why": "The person says what the voice is for, where it will be used and when the permission ends."
      },
      {
       "t": "“She left us a voice message, so we have her voice.”",
       "b": 1,
       "why": "She left the message so that somebody would call back. She didn’t agree to a copy of her voice."
      },
      {
       "t": "“He said yes to an interview for the radio.”",
       "b": 1,
       "why": "He agreed to an interview. For a synthetic voice, you’d have to ask him again."
      },
      {
       "t": "“I’ve heard the finished voice, and I agree that my daughter’s tablet uses it.”",
       "b": 0,
       "why": "This person has heard the voice, and knows who will use it and on which device."
      },
      {
       "t": "“His family thinks that he’d like it.”",
       "b": 1,
       "why": "The family is only guessing. If somebody can ask him, they should ask him."
      },
      {
       "t": "“I agree to the phone line only. I can stop it at any time by email.”",
       "b": 0,
       "why": "The permission is only for the phone line, and the person can easily take it back."
      }
     ]
    },
    {
     "id": "t8u3-l4-x5",
     "after": 0,
     "type": "mcq",
     "q": "A review in Sheffield, England, looked at voice banks for patients whose illness may affect their speech. What did it suggest?",
     "options": [
      {
       "t": "Tell people about voice banks early, while they can still record",
       "ok": true,
       "why": "Fewer than half of the patients had been told about voice banks. Those who had a voice made used it."
      },
      {
       "t": "Build voices for all patients, whether they ask for one or not",
       "why": "Every patient should decide for themselves. The review says that they should at least hear about voice banks."
      },
      {
       "t": "Wait until the speech has changed, because the need is clearer then",
       "why": "When the speech has already changed, it may be too late to make good recordings."
      },
      {
       "t": "Stop the service, because so few people had finished a voice",
       "why": "The patients who had a finished voice used it and liked it. The problem was that too few people had been told about it."
      }
     ]
    },
    {
     "id": "t8u3-l4-x6",
     "after": 4,
     "type": "number",
     "q": "In a 2025 study, people recognized AI voices as AI about 60 percent of the time. Say you hear 50 AI voices and do just as well. How many of them do you take for **real**?",
     "answer": 20,
     "tol": 0.4,
     "unit": "voices",
     "why": "60% of 50 is 30, so you recognize 30 as AI. You take the other 20 for real voices. If you only guessed, you’d miss about 25.",
     "wrongs": [
      {
       "v": 30,
       "tol": 0.4,
       "why": "You found the number of voices that you recognize as AI. The question asks about the others."
      },
      {
       "v": 40,
       "tol": 0.4,
       "why": "40 is the percentage of voices that you miss. Take 40% of 50."
      },
      {
       "v": 25,
       "tol": 0.4,
       "why": "You’d miss 25 if you only guessed. In this test, you do a little better."
      }
     ]
    },
    {
     "id": "t8u3-l4-x7",
     "after": 6,
     "type": "explain",
     "q": "Write what the library’s phone line says in its first ten seconds. Callers should learn that the voice is a computer, what it can do, and how to reach a person.",
     "size": "2–3 sentences",
     "model": "Welcome to the library. You’re listening to a computer voice, and it can tell you our opening hours and our events. To speak with a person, press zero.",
     "points": [
      "Says early that it’s a computer voice",
      "Names one or two things that it can do",
      "Offers a person",
      "Is short enough to hear in one breath or two"
     ]
    }
   ],
   "apply": {
    "intro": "Listen, and write one page that protects somebody’s voice. Don’t copy anybody’s voice for practice.",
    "tasks": [
     {
      "t": "Give a machine voice three traps",
      "how": [
       "Find the function that reads a text aloud on your phone or computer. If you have none, listen to announcements for a day.",
       "Give it a sentence with a date in figures, a short form and a name from your family or your town.",
       "Write down what went wrong, and change the text until it sounds right."
      ],
      "write": "My sentence: … It said: … It worked after I wrote: …"
     },
     {
      "t": "A permission note",
      "how": [
       "Think of a use for a synthetic voice: a museum, a bus line, a grandparent’s stories.",
       "Write a note with the use, the place, the end date, a way to stop, and what listeners are told.",
       "Read it from the other side. Would you sign it?"
      ],
      "write": "My voice may be used for … It may not … It ends on … I can stop it by … Listeners hear: …"
     }
    ],
    "proof": "One sentence that a machine now reads correctly, and one note that you’d sign yourself."
   },
   "sources": [
    {
     "t": "Judge and Hayton (2022), Voice banking for individuals living with MND: a service review, Technology and Disability",
     "url": "https://doi.org/10.3233/tad-210366"
    },
    {
     "t": "Beijing Internet Court (April 23, 2024), Yin v Company A and others, case summary, WIPO Lex",
     "url": "https://www.wipo.int/wipolex/en/text/596035"
    },
    {
     "t": "Bombay High Court (July 26, 2024), Singh v. Codible Ventures, case analysis, Columbia Global Freedom of Expression",
     "url": "https://globalfreedomofexpression.columbia.edu/cases/singh-v-codible-ventures/"
    },
    {
     "t": "Tennessee (2024), Public Chapter 588, Ensuring Likeness, Voice, and Image Security Act",
     "url": "https://publications.tnsosfiles.com/acts/113/pub/pc0588.pdf"
    },
    {
     "t": "European Commission (2026), Guidelines on transparency obligations for providers and deployers of certain AI systems",
     "url": "https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations"
    },
    {
     "t": "Barrington, Cooper and Farid (2025), People are poorly equipped to detect AI-powered voice clones, Scientific Reports",
     "url": "https://arxiv.org/abs/2410.03791"
    },
    {
     "t": "Traunmüller, Wolfgang von Kempelen’s speaking machine and its successors, Columbia University copy",
     "url": "https://www.cs.columbia.edu/~julia/cs4706/tts-history.htm"
    }
   ]
  },
  {
   "id": "t8u3-l5",
   "read": [{"book":"eling", "where":"Chapter 3, section 3.1 “Modality”", "note":"Signed languages as linguists see them, and careful advice on the words “deaf” and “signed languages”."}],
   "title": "Sign languages and technology: what Deaf communities ask for",
   "minutes": 55,
   "goals": [
    "Explain why a sign language isn’t a spoken language on the hands",
    "Describe four jobs that computers try to do with signing",
    "Judge a new product with questions that Deaf researchers ask",
    "Say where a person is needed, and where a tool may help"
   ],
   "hook": {
    "q": "In 2022, seven research teams tried to translate Swiss German Sign Language into written German by computer. People who knew both languages gave points from 0 to 100. What did the best system get on average?",
    "options": [
     "Fewer than 5",
     "About 45",
     "About 75"
    ],
    "answer": 0,
    "reveal": "**Fewer than 5 points out of 100.** The two best systems got about 2 on average, and not quite 4 on the easier part of the test. Human translations got 87. The organizers said openly that such results can’t be used in practice. Systems keep changing, but an advertisement can still promise more than any test has shown. This lesson looks at why it’s hard, and at a more important question: what do Deaf people want from it?"
   },
   "learn": [
    {
     "h": "A glove, and a question",
     "body": [
      {
       "lead": "In June 2020, a journal for electronics presented a glove that turns signs into speech."
      },
      "About two weeks later, the same journal printed a comment on it. It came from Joseph Hill, who teaches in a department of American Sign Language and interpreting. The title was a question: “Do deaf communities actually want sign language gloves?” Such work, says the summary, has to *begin* with deaf contributors.",
      "Gloves like this one have been in the news again and again. They’re clever engineering. But look at who has to wear something, and who may stay as they are. And look at what a glove can’t feel: a face.",
      "A word about words. In this lesson, *Deaf* with a capital letter means people who share a sign language and its culture, and *deaf* is about hearing. Not everybody uses the two words in this way, so follow what a person says about themselves."
     ]
    },
    {
     "h": "Full languages, and the whole body speaks",
     "body": [
      "A **[[lang-sign-language|sign language]]** isn’t a spoken language shown with the hands. It has its own grammar and its own words, and it grew in a community. There are more than 200 of them. British Sign Language and American Sign Language are so different that a person who knows only one may not understand the other, although both countries speak English. There are regional forms too, and older and younger people sign differently.",
      "Much of the grammar is on the face and in the body. For a yes-or-no question in American Sign Language, you raise your eyebrows, open your eyes wider and lean forward. Your hands may do the same as in the statement.",
      {
       "fig": "<svg viewBox=\"0 0 340 312\"><path class=\"d-lup\" d=\"M122 262 V172 Q122 134 156 130 V112 H184 V130 Q218 134 218 172 V262 Z\" stroke-width=\"2\"/><circle class=\"d-soft\" cx=\"170\" cy=\"80\" r=\"38\" stroke-width=\"2\"/><path class=\"d-ink\" fill=\"none\" d=\"M146 63 q8 -8 16 -1 M178 62 q8 -7 16 1\" stroke-width=\"3\"/><circle class=\"d-inkf\" cx=\"155\" cy=\"78\" r=\"3.5\"/><circle class=\"d-inkf\" cx=\"185\" cy=\"78\" r=\"3.5\"/><path class=\"d-ink\" fill=\"none\" d=\"M158 98 q12 7 24 0\" stroke-width=\"2\"/><path class=\"d-lup\" d=\"M124 154 Q104 178 84 212 Q76 236 100 236 L146 228 L142 208 L112 211 Q124 194 134 180 Z\" stroke-width=\"2\"/><g transform=\"translate(340 0) scale(-1 1)\"><path class=\"d-lup\" d=\"M124 154 Q104 178 84 212 Q76 236 100 236 L146 228 L142 208 L112 211 Q124 194 134 180 Z\" stroke-width=\"2\"/></g><g transform=\"translate(141 206) rotate(-8) scale(1 1)\"><rect class=\"d-gold\" x=\"-12\" y=\"-26\" width=\"6\" height=\"22\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"-5.6\" y=\"-30\" width=\"6\" height=\"26\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"0.8\" y=\"-29\" width=\"6\" height=\"25\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"7.2\" y=\"-24\" width=\"6\" height=\"20\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"-3\" y=\"-16\" width=\"7\" height=\"16\" rx=\"3.5\" stroke-width=\"1.5\" transform=\"translate(13 6) rotate(48)\"/><rect class=\"d-gold\" x=\"-13\" y=\"-9\" width=\"27\" height=\"25\" rx=\"8\" stroke-width=\"1.5\"/></g><g transform=\"translate(203 197) rotate(8) scale(-1 1)\"><rect class=\"d-gold\" x=\"-12\" y=\"-26\" width=\"6\" height=\"22\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"-5.6\" y=\"-30\" width=\"6\" height=\"26\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"0.8\" y=\"-29\" width=\"6\" height=\"25\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"7.2\" y=\"-24\" width=\"6\" height=\"20\" rx=\"3\" stroke-width=\"1.5\"/><rect class=\"d-gold\" x=\"-3\" y=\"-16\" width=\"7\" height=\"16\" rx=\"3.5\" stroke-width=\"1.5\" transform=\"translate(13 6) rotate(48)\"/><rect class=\"d-gold\" x=\"-13\" y=\"-9\" width=\"27\" height=\"25\" rx=\"8\" stroke-width=\"1.5\"/></g><path class=\"d-ink\" d=\"M106 34 L144 56\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M232 74 L192 78\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M96 110 L154 100\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M242 160 L218 180\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M76 254 L118 250\" stroke-width=\"1\"/><text x=\"4\" y=\"26\" text-anchor=\"start\">Eyebrows</text><text class=\"s\" x=\"4\" y=\"42\" text-anchor=\"start\">a question,</text><text class=\"s\" x=\"4\" y=\"58\">or a statement?</text><text x=\"236\" y=\"70\" text-anchor=\"start\">Eyes</text><text class=\"s\" x=\"236\" y=\"86\" text-anchor=\"start\">who is meant?</text><text x=\"4\" y=\"112\" text-anchor=\"start\">Mouth, face</text><text class=\"s\" x=\"4\" y=\"128\" text-anchor=\"start\">more detail</text><text x=\"4\" y=\"248\" text-anchor=\"start\">Body</text><text class=\"s\" x=\"4\" y=\"264\" text-anchor=\"start\">leans, turns</text><text x=\"244\" y=\"146\" text-anchor=\"start\">Hands, space</text><text class=\"s\" x=\"244\" y=\"162\" text-anchor=\"start\">shape, place,</text><text class=\"s\" x=\"244\" y=\"178\">movement</text><text x=\"170\" y=\"298\" text-anchor=\"middle\">A glove measures only the hands.</text></svg>",
       "alt": "A drawing of a person who is signing, from the waist up, with labels. Eyebrows: a question, or a statement? Eyes: who is meant? Mouth and face: more detail. Body: leans, turns. Hands and space: shape, place, movement. Below: a glove measures only the hands.",
       "cap": "Where the information is. A simple sketch, and each sign language uses these parts in its own way."
      },
      "For a computer, there’s a second difficulty. Most sign languages have no written form that people use every day. A notation called SignWriting has been in Unicode since 2015, but nobody can collect millions of signed pages from the web. There’s only video. And a video always shows a person."
     ]
    },
    {
     "h": "Four jobs, and how well they go",
     "body": [
      {
       "table": [
        [
         "The job",
         "What it does",
         "An example"
        ],
        [
         "Recognition",
         "Finds out which signs are in a video",
         "You show a sign to a dictionary, and it finds the word"
        ],
        [
         "Generation",
         "Makes a figure sign, often a **[[lang-signing-avatar|signing avatar]]**",
         "A computer figure on a station screen"
        ],
        [
         "Translation",
         "Goes from a signed to a written or spoken language, or back",
         "A signed question becomes a text"
        ],
        [
         "Detection",
         "Notices that somebody is signing",
         "A video call puts that person’s picture in front"
        ]
       ]
      },
      "Translation is the hardest one. In the contest from the hook, the conditions were friendly: studio pictures, a still background, and signers whom the systems had seen before. The best result was still below 5 out of 100. In 2023, the organizers offered far more training videos and a new test. The best system got less than 1 point.",
      "A smaller job goes better. For ASL Citizen, a collection from 2023, 52 people agreed to film themselves, and together they made more than 83,000 short videos. A computer then looked up single signs, as in a dictionary. Its first answer was right in 63 percent of the cases. In 91 percent, the right sign was among the first ten. For a dictionary, that’s useful, because *you* choose.",
      "You know this pattern from the weather reports in the first lesson. The smaller the world, the better it works."
     ]
    },
    {
     "h": "What Deaf researchers found",
     "body": [
      "In 2024, Aashaka Desai, Maartje De Meulder, Julie Hochgesang, Annemarie Kocab and Alex Lu read 101 research papers about AI and sign languages. All five are deaf or hard of hearing, and they planned it that way. They wanted to talk openly about a field in which hearing people make most of the decisions.",
      {
       "list": [
        "**The same story again and again.** 64 of the 101 papers gave one main reason for their work: a “communication barrier” between deaf and hearing people. Deaf people do meet barriers. But they also joke, teach, argue and write poems in their languages, and they’ve long had ways to deal with hearing people.",
        "**Whose signing is it?** The papers used 43 public collections of videos. For 12 of them, nobody said whether the signers were deaf people or interpreters.",
        "**Interpreters on television.** Of the 60 papers about whole sentences, 41 used videos of interpreters only. Most interpreters are hearing, and they sign under time pressure. It’s as if you learned French only from people who translate the news live."
       ]
      },
      "The authors looked at papers from 2021 to 2023, and at one side of the field: systems that *read* signing. Their conclusion is clear. Deaf researchers should lead. A team in London, Neil Fox, Bencie Woll and Kearsy Cormier, gives similar advice: involve deaf people from the first plan, and collect natural signing instead of relying on interpreters."
     ]
    },
    {
     "h": "What Deaf communities ask for",
     "body": [
      "In December 2026, the World Federation of the Deaf published guidelines for AI and sign languages. The Federation welcomes tools that help. It also names conditions. In short:",
      {
       "list": [
        "**Deaf people decide,** with real power in the project from the first day.",
        "**Every signer says yes first.** The information has to be there in their own sign language. A public video is no permission.",
        "**Fair pay** for the people whose language makes the product possible.",
        "**Tests in real life,** with signers of different ages, regions and backgrounds. The results for each group are published.",
        "**Protection from being watched.** A face is part of the grammar, so signing can’t easily be made anonymous. A person can even be recognized by the way they sign.",
        "**An honest label** on every computer-made signer."
       ]
      },
      "The guidelines also say where AI may be used:",
      {
       "table": [
        [
         "Situation",
         "AI signing?"
        ],
        [
         "Everyday things with little risk, such as media or private chats",
         "Yes, if people can choose, and if it’s labeled"
        ],
        [
         "Recorded public information",
         "Only after qualified deaf reviewers have checked it"
        ],
        [
         "Health, courts, schools, emergencies",
         "Not in place of a person. Qualified interpreters are needed"
        ]
       ]
      },
      "Some technology is already loved, because it connects people. Video calls let friends sign across oceans. In a **[[lang-relay-service|relay service]]**, an interpreter passes a phone call on between a signing and a speaking person. Japan made this a public service on July 1, 2021. A deaf person can book a table by phone, with an interpreter on the line."
     ]
    },
    {
     "h": "Your turn: an offer for the library",
     "body": [
      "The library gets this email:",
      {
       "ex": "“Our avatar speaks universal sign language. It learned from 10,000 public videos on the web. It can replace the interpreter at your author evening, and it can greet visitors at the desk. We didn’t need any tests with users, because our engineers love it!”",
       "label": "The offer"
      },
      {
       "ol": [
        "Find at least four problems. Use the last section.",
        "What should the library do about the author evening?",
        "The opening hours change twice a year. What could be better than an avatar?"
       ]
      }
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "table": [
        [
         "In the email",
         "The problem"
        ],
        [
         "“universal sign language”",
         "There isn’t one. Which language does it sign, and from which region?"
        ],
        [
         "“10,000 public videos”",
         "Did the signers agree? Were they paid?"
        ],
        [
         "“replace the interpreter”",
         "A live talk with questions needs a person"
        ],
        [
         "“no tests with users”",
         "Nobody asked a single Deaf visitor"
        ],
        [
         "“our engineers love it”",
         "They aren’t the ones who have to understand it"
        ]
       ]
      },
      "For the author evening, the library books a qualified interpreter. Even better, it asks the local Deaf association first: whom do they recommend, and where should the interpreter stand?",
      "For the opening hours, a short video with a Deaf signer is a good answer. It’s filmed once, paid for and correct, and it can stay for half a year. New technology isn’t always the best tool. Sometimes the best one is a camera and a person who has been asked."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the facts"
        ],
        [
         "“Sign language is the same everywhere.”",
         "There are more than 200, each with its own grammar"
        ],
        [
         "“Captions are enough.”",
         "They’re a great help for many. But a written text may be somebody’s second language"
        ],
        [
         "“Deaf people are waiting for a machine.”",
         "Many ask for interpreters, sign language at school, and the right to help decide about new tools"
        ],
        [
         "“It’s only a video of hands.”",
         "It shows a face, a home and a person. Treat it as private data"
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**At a train station or on a public website:** a signing figure in a corner. Is there a label? Who checked it?",
        "**In a science headline:** “New glove gives deaf people a voice.” They have one. Look for a Deaf person in the article.",
        "**In a video meeting:** a function that notices signing, or one that leaves the signer in the smallest window."
       ]
      },
      {
       "key": "Start with the people whose language it is. Ask who decided, who agreed, who tested it, and what happens when it’s wrong."
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "lang-sign-language",
        "lang-signing-avatar",
        "lang-relay-service",
        "closed-captions",
        "biometrics"
       ]
      },
      "For how children in Nicaragua created a sign language, see *Language and thought*."
     ]
    }
   ],
   "try": [
    {
     "id": "t8u3-l5-x1",
     "after": 2,
     "type": "match",
     "q": "Match each situation with the job that the computer does.",
     "pairs": [
      [
       "You sign one word to your phone, and it shows an entry in a dictionary",
       "Recognition",
       "The computer has to find out which sign you made. That’s recognition."
      ],
      [
       "A figure on a screen signs that platform 3 is closed",
       "Generation",
       "The computer makes the signing itself, so its job is generation."
      ],
      [
       "A signed question turns into a written one",
       "Translation",
       "The computer carries the meaning from a sign language into a written one. That’s translation."
      ],
      [
       "A video call notices that somebody has begun to sign",
       "Detection",
       "The computer doesn’t understand the signs. It only notices that somebody is signing."
      ]
     ]
    },
    {
     "id": "t8u3-l5-x2",
     "after": 1,
     "type": "mcq",
     "q": "Two people make the same movements with their hands in American Sign Language. One of them raises the eyebrows and leans forward. What’s the most likely difference?",
     "options": [
      {
       "t": "One of them is asking a question",
       "ok": true,
       "why": "In American Sign Language, you show a yes-or-no question with your eyebrows, eyes and body."
      },
      {
       "t": "One of them is angry and wants the other person to stop at once",
       "why": "The face can show feelings too, but here it’s part of the grammar."
      },
      {
       "t": "One of them is using British Sign Language",
       "why": "British Sign Language has other words and other rules. The raised eyebrows don’t change one language into another."
      },
      {
       "t": "There’s no difference, because only the hands count",
       "why": "The face and the body are part of a sign language, so they can change the meaning."
      }
     ]
    },
    {
     "id": "t8u3-l5-x3",
     "after": 4,
     "type": "sort",
     "q": "Sort the uses by what the guidelines of the World Federation of the Deaf say about AI signing.",
     "buckets": [
      "Possible, with conditions",
      "A qualified person is needed"
     ],
     "items": [
      {
       "t": "A labeled avatar in a funny clip that you can skip",
       "b": 0,
       "why": "The clip has a label, and you can skip it. If the avatar makes a mistake, it does little harm."
      },
      {
       "t": "A talk with a doctor about an operation",
       "b": 1,
       "why": "A mistake in a talk about an operation can harm the patient."
      },
      {
       "t": "A recorded museum text, checked by deaf reviewers",
       "b": 0,
       "why": "The text was prepared in advance, and qualified people have checked the signing."
      },
      {
       "t": "A hearing in court",
       "b": 1,
       "why": "In court, somebody’s freedom, money or children may depend on one sentence."
      },
      {
       "t": "A live warning about a flood",
       "b": 1,
       "why": "During a flood, nobody has time to correct a mistake."
      },
      {
       "t": "A private chat between two friends who both like the tool",
       "b": 0,
       "why": "Both friends chose the tool. If something is unclear, they can ask each other."
      }
     ]
    },
    {
     "id": "t8u3-l5-x4",
     "after": 3,
     "type": "mcq",
     "q": "Why do researchers worry about teaching a computer sign language only from television interpreters?",
     "options": [
      {
       "t": "Television pictures are too small for computers",
       "why": "The size of the picture can be a problem, but the researchers worry about something else."
      },
      {
       "t": "Interpreters use a secret set of signs that the public can’t learn",
       "why": "Interpreters don’t use secret signs. They use the language of the community, but in a special situation."
      },
      {
       "t": "It’s forbidden to use television in research",
       "why": "The rules for using television are different from place to place. The researchers don’t argue about that."
      },
      {
       "t": "It teaches the system a way of signing that Deaf people may not use themselves",
       "ok": true,
       "why": "Most television interpreters are hearing, and they work live and under pressure. So their signing may be different from the way Deaf people sign."
      }
     ]
    },
    {
     "id": "t8u3-l5-x5",
     "after": 4,
     "type": "spot",
     "q": "Tap the parts of this product page for a signing avatar that are **good signs**, according to the guidelines of the World Federation of the Deaf.",
     "ask": "is a good sign",
     "parts": [
      {
       "t": "Three of the five people who lead the project are Deaf.",
       "flag": true,
       "why": "Deaf people make decisions in this project. They aren’t only asked for their opinion at the end."
      },
      " ",
      {
       "t": "The avatar is so real that you won’t notice it’s a computer.",
       "flag": false,
       "why": "People should know that they’re watching a computer, so the avatar needs a label."
      },
      " ",
      {
       "t": "All 80 signers were paid, and they can withdraw their videos.",
       "flag": true,
       "why": "The signers were paid, and they can still take their videos back."
      },
      " ",
      {
       "t": "It works for every country.",
       "flag": false,
       "why": "There are more than 200 sign languages. The page doesn’t say which ones the product knows."
      },
      " ",
      {
       "t": "In hospitals, it supports the interpreter and doesn’t replace them.",
       "flag": true,
       "why": "The interpreter is still there and stays responsible."
      },
      " ",
      {
       "t": "We won a prize for design.",
       "flag": false,
       "why": "A design prize is nice, but it doesn’t show whether people understand the signing."
      }
     ]
    },
    {
     "id": "t8u3-l5-x6",
     "after": 2,
     "type": "number",
     "q": "A sign dictionary shows ten suggestions. In a test with 200 signs, the right one was among the ten in 91 percent of the cases. For how many signs did the user **not** find the right one?",
     "answer": 18,
     "tol": 0.4,
     "unit": "signs",
     "why": "91% of 200 is 182, and 200 − 182 = 18. For a dictionary, that’s a useful result. For what a doctor says to a patient, it wouldn’t be good enough.",
     "wrongs": [
      {
       "v": 182,
       "tol": 0.4,
       "why": "You found the number of signs that the user did find. The question asks about the rest."
      },
      {
       "v": 9,
       "tol": 0.4,
       "why": "9 is the percentage of signs that weren’t found. Take 9% of 200."
      },
      {
       "v": 74,
       "tol": 0.4,
       "why": "You took 37% of 200, which is the result for the first suggestion alone."
      }
     ]
    },
    {
     "id": "t8u3-l5-x7",
     "after": 6,
     "type": "explain",
     "q": "Answer the email about the avatar in three or four polite sentences. Say what you need to know, and whom you’ll ask first.",
     "size": "3–4 sentences",
     "model": "Thank you for your offer. Before we go on, please tell us which sign language the avatar uses, whether the signers in the videos agreed, and who tested it with Deaf users. We’ll also ask our local Deaf association for its opinion. For the author evening, we’ve booked an interpreter.",
     "points": [
      "Asks which sign language it is",
      "Asks about permission or testing",
      "Names Deaf people or their association as the first to ask",
      "Keeps a person for the live event"
     ]
    }
   ],
   "apply": {
    "intro": "Learn from the people themselves. Don’t film anybody, and don’t ask a stranger to teach you for free.",
    "tasks": [
     {
      "t": "Find the sign languages near you",
      "how": [
       "Look for the national association of the deaf in your country, or in a country that you like. The World Federation of the Deaf lists its members.",
       "Find the name of the sign language, or of several ones.",
       "Is it recognized by law? What does the association ask for at the moment?"
      ],
      "write": "The language is called … The association asks for … I didn’t know that …"
     },
     {
      "t": "Four questions for one product",
      "how": [
       "Find an article or an advertisement about signing technology: a glove, an avatar, an app.",
       "Look for four answers: who decided, who agreed, who tested it, what happens when it’s wrong.",
       "Count the Deaf people who are named or quoted."
      ],
      "write": "Product: … Decided by: … Agreed: … Tested by: … If it’s wrong: … Deaf people quoted: …"
     }
    ],
    "proof": "The name of one sign language with one current request, and four answers (or empty lines) about a product."
   },
   "sources": [
    {
     "t": "World Federation of the Deaf (December 2026), The global sign language AI guidelines",
     "url": "https://wfdeaf.org/resources/the-global-sign-language-ai-guidelines/"
    },
    {
     "t": "Desai, De Meulder, Hochgesang, Kocab and Lu (2024), Systemic biases in sign language AI research: a Deaf-led call to reevaluate research agendas",
     "url": "https://arxiv.org/abs/2403.02563"
    },
    {
     "t": "Hill (2020), Do deaf communities actually want sign language gloves?, Nature Electronics",
     "url": "https://doi.org/10.1038/s41928-020-0451-7"
    },
    {
     "t": "Fox, Woll and Cormier (2025), Best practices for sign language technology research, summary by University College London",
     "url": "https://www.ucl.ac.uk/brain-sciences/dcal-research-briefs/how-can-sign-language-technology-research-improve-fox-woll-cormier-2025"
    },
    {
     "t": "Desai and colleagues (2023), ASL Citizen: a community-sourced dataset for advancing isolated sign language recognition",
     "url": "https://arxiv.org/abs/2304.05934"
    },
    {
     "t": "Müller and colleagues (2022), Findings of the first WMT shared task on sign language translation",
     "url": "https://aclanthology.org/2022.wmt-1.71/"
    },
    {
     "t": "Ministry of Internal Affairs and Communications, Japan (June 18, 2021), Ceremony to start telephone relay service",
     "url": "https://www.soumu.go.jp/main_sosiki/joho_tsusin/eng/pressrelease/2021/6/18_06.html"
    }
   ]
  }
 ],
 "bank": [
  {
   "id": "t8u3-q01",
   "lesson": "t8u3-l1",
   "level": 1,
   "q": "In January 1954, a computer in New York translated more than sixty Russian sentences into English. What did it know?",
   "options": [
    {
     "t": "Every word of a large Russian dictionary",
     "why": "A large dictionary has far more than the 250 words that this computer had."
    },
    {
     "t": "About 250 words and six rules",
     "ok": true,
     "why": "It was only a small demonstration, but it had a big effect."
    },
    {
     "t": "Thousands of translated books",
     "why": "Computers started to learn from translated texts decades later."
    },
    {
     "t": "No Russian words, only their sounds",
     "why": "The Russian sentences were punched into cards. Nobody spoke to the computer."
    }
   ]
  },
  {
   "id": "t8u3-q02",
   "lesson": "t8u3-l1",
   "level": 1,
   "q": "What is parallel text?",
   "options": [
    {
     "t": "Two texts that were written on the same day",
     "why": "It doesn’t matter when the texts were written."
    },
    {
     "t": "A text that’s printed in two columns to save paper",
     "why": "You can print parallel text in two columns, but that’s only one way to show it."
    },
    {
     "t": "The same content in two languages",
     "ok": true,
     "why": "Computers compare texts like these to learn which words belong together."
    },
    {
     "t": "Two translations by the same machine",
     "why": "If one machine made both translations, you wouldn’t have an original and its translation."
    }
   ]
  },
  {
   "id": "t8u3-q03",
   "lesson": "t8u3-l1",
   "level": 2,
   "q": "Why did the computer system that translated weather reports in Canada work so well?",
   "options": [
    {
     "t": "It had the largest computer of its time",
     "why": "The system didn’t work well because of the size of the computer."
    },
    {
     "t": "Weather reports use few words and fixed patterns",
     "ok": true,
     "why": "When a text uses only a few words in fixed patterns, a computer can handle it much more easily."
    },
    {
     "t": "Meteorologists corrected each word in every single report by hand for years",
     "why": "The system was useful because it saved people work. If somebody had to correct every word, it wouldn’t have helped."
    },
    {
     "t": "English and French have the same grammar",
     "why": "English and French have different grammar."
    }
   ]
  },
  {
   "id": "t8u3-q04",
   "lesson": "t8u3-l1",
   "level": 2,
   "q": "A neural translation system and an old rule-based one both make mistakes. Which mistake is typical for the **neural** one?",
   "options": [
    {
     "t": "It stops, because no rule fits",
     "why": "The older systems with rules stopped when no rule fit. A neural system will still write something."
    },
    {
     "t": "It writes the words in exactly the same order as the original",
     "why": "A simple word-by-word system makes this mistake."
    },
    {
     "t": "It prints the grammar rule next to the sentence",
     "why": "A neural system doesn’t have a list of grammar rules, so it can’t print them."
    },
    {
     "t": "It writes a natural sentence with a different meaning",
     "ok": true,
     "why": "A neural system often writes sentences that sound good. If the meaning is wrong, you may not notice it."
    }
   ]
  },
  {
   "id": "t8u3-q05",
   "lesson": "t8u3-l1",
   "level": 3,
   "q": "In an unknown language, *A B* means *red car* and *C B* means *red door*. Which guess is the best for *C*?",
   "options": [
    {
     "t": "*Door*",
     "ok": true,
     "why": "*C* appears only in the pair with *door*, and *B* appears both times, together with *red*."
    },
    {
     "t": "*Red*",
     "why": "*Red* is in both pairs, but *C* is only in one of them. *B* is in both."
    },
    {
     "t": "*Car*",
     "why": "*Car* appears only in the pair with *A*."
    },
    {
     "t": "It can’t be known without a grammar book of the language",
     "why": "You don’t need a grammar book for a first guess. You can compare the two pairs."
    }
   ]
  },
  {
   "id": "t8u3-q06",
   "lesson": "t8u3-l1",
   "level": 3,
   "q": "A translation tool was trained mainly on laws and contracts. You use it for a letter to a neighbor. What should you expect?",
   "options": [
    {
     "t": "A perfect letter, because laws are harder than letters",
     "why": "Laws may be harder, but they’re very different from a letter to a neighbor. The tool hasn’t seen many texts like that."
    },
    {
     "t": "An error message, because letters aren’t allowed",
     "why": "The tool has no rule against letters. It’ll write something in any case."
    },
    {
     "t": "A stiff letter with legal words",
     "ok": true,
     "why": "The tool has learned the style of laws and contracts, so it’ll use that style in your letter too."
    },
    {
     "t": "A letter without any names",
     "why": "Contracts have names in them too, so the tool has seen many."
    }
   ]
  },
  {
   "id": "t8u3-q07",
   "lesson": "t8u3-l2",
   "level": 1,
   "q": "BLEU is an automatic score for machine translation. What does it count?",
   "options": [
    {
     "t": "How many readers like the text",
     "why": "BLEU doesn’t ask any readers."
    },
    {
     "t": "How many mistakes a professional translator marks",
     "why": "When a translator marks mistakes, that’s human evaluation. BLEU is calculated by a program."
    },
    {
     "t": "How long the machine needed",
     "why": "BLEU doesn’t measure how fast the machine is."
    },
    {
     "t": "How many words match a human version",
     "ok": true,
     "why": "BLEU compares the machine’s text with a human translation and counts the words that are the same."
    }
   ]
  },
  {
   "id": "t8u3-q08",
   "lesson": "t8u3-l2",
   "level": 1,
   "q": "A translation reads beautifully, but the date is wrong. What’s the problem?",
   "options": [
    {
     "t": "Accuracy",
     "ok": true,
     "why": "A wrong date changes the meaning, so the translation isn’t accurate."
    },
    {
     "t": "Fluency",
     "why": "The translation reads well, so its fluency is fine."
    },
    {
     "t": "Both in the same way",
     "why": "The language is good, and only the content is wrong. So the two aren’t equally bad."
    },
    {
     "t": "Neither, if the reader is happy",
     "why": "The reader may be happy at first, but not after arriving on the wrong day."
    }
   ]
  },
  {
   "id": "t8u3-q09",
   "lesson": "t8u3-l2",
   "level": 2,
   "q": "A translation system gets a BLEU score of 35. Why doesn’t that mean “35 percent correct”?",
   "options": [
    {
     "t": "Because the best possible score is 35",
     "why": "A BLEU score can be much higher than 35."
    },
    {
     "t": "Because it measures matching words, and not correct sentences",
     "ok": true,
     "why": "A correct sentence gets only a few points if it uses other words than the reference."
    },
    {
     "t": "Because only whole books can be scored, and never single pages of text",
     "why": "You can use BLEU for a test with sentences or with whole pages."
    },
    {
     "t": "Because it’s made by people who guess",
     "why": "Nobody has to guess, because a program calculates the score."
    }
   ]
  },
  {
   "id": "t8u3-q10",
   "lesson": "t8u3-l2",
   "level": 2,
   "q": "You’re testing translation tools. Why should you decide what score is good enough **before** you see the results?",
   "options": [
    {
     "t": "So that the readers finish sooner",
     "why": "The readers need the same time, whether you have a limit or not."
    },
    {
     "t": "So that you can choose easier sentences afterward",
     "why": "If you chose easier sentences after seeing the results, the test would be worthless."
    },
    {
     "t": "So that you judge your favorite fairly",
     "ok": true,
     "why": "If the limit is already fixed, you can’t change it later to help your favorite."
    },
    {
     "t": "Because the tool needs the number to work",
     "why": "The tool doesn’t know your limit, and it doesn’t need it."
    }
   ]
  },
  {
   "id": "t8u3-q11",
   "lesson": "t8u3-l2",
   "level": 3,
   "q": "In a translation test, judges see no difference between human and machine for single sentences. For whole articles, they prefer the human version. Which explanation fits?",
   "options": [
    {
     "t": "Some problems only show when sentences stand together",
     "ok": true,
     "why": "In a whole article, names, terms or *he* and *she* can change from one sentence to the next. You can’t see that in a single sentence."
    },
    {
     "t": "Judges get tired, so they always choose the human one in the end",
     "why": "The judges don’t know which version is human, so they can’t choose it on purpose."
    },
    {
     "t": "Single sentences are harder to translate than articles",
     "why": "If single sentences were harder, the machine would do worse there, not better."
    },
    {
     "t": "The articles were in another language",
     "why": "The texts and the languages were the same in both parts."
    }
   ]
  },
  {
   "id": "t8u3-q12",
   "lesson": "t8u3-l2",
   "level": 3,
   "q": "Translation A of a medicine label has four minor mistakes. Translation B has one: “Take the medicine *with* food” has become “*without* food”. A major mistake counts 5 and a minor one 1. Which statement is right?",
   "options": [
    {
     "t": "B is better, because one mistake is less than four",
     "why": "Compare the points, not the number of mistakes: B loses 5 and A loses 4."
    },
    {
     "t": "Both are equal, since a mistake is a mistake",
     "why": "A minor mistake doesn’t hurt the patient, but a wrong instruction about medicine can."
    },
    {
     "t": "A can’t be used at all, because four mistakes are too many for any text",
     "why": "You can correct four minor mistakes in a minute, so A is still useful."
    },
    {
     "t": "A is safer, and B fails because of its meaning",
     "ok": true,
     "why": "A loses 4 points and B loses 5. The mistake in B could also make somebody ill."
    }
   ]
  },
  {
   "id": "t8u3-q13",
   "lesson": "t8u3-l3",
   "level": 1,
   "q": "What does a spectrogram show?",
   "options": [
    {
     "t": "How many words a person knows",
     "why": "A spectrogram is a picture of sound. It can’t show what a person knows."
    },
    {
     "t": "Which tones are strong at which moment",
     "ok": true,
     "why": "In a spectrogram, time runs along one side and the tones run along the other."
    },
    {
     "t": "The spelling of each word",
     "why": "The system works out the words later. A spectrogram only shows the sound."
    },
    {
     "t": "The distance between the speaker and the microphone",
     "why": "The distance may change the sound, but you can’t read it from the picture."
    }
   ]
  },
  {
   "id": "t8u3-q14",
   "lesson": "t8u3-l3",
   "level": 1,
   "q": "Which three kinds of errors go into the word error rate of a speech-to-text system?",
   "options": [
    {
     "t": "Changed, left out and added words",
     "ok": true,
     "why": "Add up these three kinds of errors and divide by the number of words that were said."
    },
    {
     "t": "Mistakes in spelling, in grammar and in commas",
     "why": "A teacher might count mistakes like these at school. The word error rate compares the words themselves."
    },
    {
     "t": "Slow, fast and unclear words",
     "why": "The word error rate doesn’t look at how fast or how clearly somebody speaks."
    },
    {
     "t": "Rude, wrong and foreign words",
     "why": "The word error rate doesn’t care what kind of word it is."
    }
   ]
  },
  {
   "id": "t8u3-q15",
   "lesson": "t8u3-l3",
   "level": 2,
   "q": "Somebody says 25 words. A speech-to-text system changes 2, leaves out 1 and adds 2. What’s the word error rate?",
   "options": [
    {
     "t": "5 percent",
     "why": "5 is the number of errors. Divide it by the 25 words."
    },
    {
     "t": "8 percent",
     "why": "You counted only the 2 changed words. Left out and added words are errors too."
    },
    {
     "t": "20 percent",
     "ok": true,
     "why": "Add up the errors: 2 + 1 + 2 = 5. Then divide by the words that were said: 5 ÷ 25 = 0.2."
    },
    {
     "t": "12 percent",
     "why": "You forgot the 2 words that the system added. They’re errors too."
    }
   ]
  },
  {
   "id": "t8u3-q16",
   "lesson": "t8u3-l3",
   "level": 2,
   "q": "A speech recognition system understood Flemish children from Belgium badly, although Dutch is their first language. Why?",
   "options": [
    {
     "t": "They read more slowly than all the other groups in the study",
     "why": "The study didn’t find that these children read more slowly."
    },
    {
     "t": "It had learned from speech in the Netherlands",
     "ok": true,
     "why": "The system had heard very little speech like theirs when it learned Dutch."
    },
    {
     "t": "Flemish has no fixed spelling",
     "why": "Flemish children use Dutch words with the same spelling."
    },
    {
     "t": "They were learning Dutch as a new language",
     "why": "Dutch is the first language of these children."
    }
   ]
  },
  {
   "id": "t8u3-q17",
   "lesson": "t8u3-l3",
   "level": 3,
   "q": "A caption service says: “Average error rate only 4 percent.” What’s the most useful next question?",
   "options": [
    {
     "t": "“Which colors can the captions have?”",
     "why": "Good colors help people read the captions, but they don’t tell you how correct the captions are."
    },
    {
     "t": "“How many languages do you plan to add next year, and in what order?”",
     "why": "The company’s plans are about the future. You want to know how well the service works now."
    },
    {
     "t": "“Is it cheaper for a whole year?”",
     "why": "The price doesn’t tell you which speakers the service understands."
    },
    {
     "t": "“What’s the rate for older callers and for other accents?”",
     "ok": true,
     "why": "The average can be low even when the service works badly for one group."
    }
   ]
  },
  {
   "id": "t8u3-q18",
   "lesson": "t8u3-l3",
   "level": 3,
   "q": "A doctor pauses for a long time while dictating to a speech system. Later, the text contains a sentence about a drug that the doctor never mentioned. What probably happened?",
   "options": [
    {
     "t": "The system filled the silence with likely words",
     "ok": true,
     "why": "Some newer systems are known to do this. They make up words, above all when somebody pauses."
    },
    {
     "t": "The microphone recorded another room",
     "why": "That’s possible in theory, but the known problem with pauses is a simpler explanation."
    },
    {
     "t": "The system corrected a mistake by the doctor",
     "why": "The system doesn’t know what’s medically right, so it can’t correct a doctor."
    },
    {
     "t": "Someone must have changed the text by hand after the recording was over",
     "why": "You don’t need another person to explain this. Some systems make up sentences on their own."
    }
   ]
  },
  {
   "id": "t8u3-q19",
   "lesson": "t8u3-l4",
   "level": 1,
   "q": "What’s a voice bank for?",
   "options": [
    {
     "t": "To pay by voice",
     "why": "If you paid with your voice, it would be part of a security check. A voice bank is a store for voices."
    },
    {
     "t": "To keep a person’s own voice for later",
     "ok": true,
     "why": "If the person can’t speak later, a device can use a voice that’s similar to theirs."
    },
    {
     "t": "To collect the best singers of a country",
     "why": "A voice bank isn’t a collection of singers. People store their voice there for their own use."
    },
    {
     "t": "To store phone calls for the police",
     "why": "A voice bank has nothing to do with the police or with phone calls."
    }
   ]
  },
  {
   "id": "t8u3-q20",
   "lesson": "t8u3-l4",
   "level": 1,
   "q": "What does text-to-speech do?",
   "options": [
    {
     "t": "It writes down what you say",
     "why": "When a computer writes down what you say, that’s speech recognition."
    },
    {
     "t": "It translates speech",
     "why": "Translating speech is a different step. Text-to-speech can be used after it to read out the result."
    },
    {
     "t": "It reads a written text aloud",
     "ok": true,
     "why": "Text-to-speech starts with written words and turns them into sound."
    },
    {
     "t": "It removes noise from a recording",
     "why": "There are tools that remove noise, but they have another name."
    }
   ]
  },
  {
   "id": "t8u3-q21",
   "lesson": "t8u3-l4",
   "level": 2,
   "q": "A voice artist’s recordings were turned into an AI voice and sold. Why did a court in Beijing decide for the artist?",
   "options": [
    {
     "t": "The artist’s name was written on the product",
     "why": "The court didn’t decide this because of the artist’s name."
    },
    {
     "t": "The recordings were older than ten years",
     "why": "It didn’t matter to the court how old the recordings were."
    },
    {
     "t": "AI voices are forbidden in China in all cases, with or without a yes",
     "why": "AI voices are possible in China if the person agrees."
    },
    {
     "t": "Listeners could recognize him, and he hadn’t agreed to an AI voice",
     "ok": true,
     "why": "The court said that his rights also cover a synthetic voice, because listeners could recognize him in it."
    }
   ]
  },
  {
   "id": "t8u3-q22",
   "lesson": "t8u3-l4",
   "level": 2,
   "q": "A machine voice reads “Meet me at St. Paul’s St.” What must it work out first?",
   "options": [
    {
     "t": "Which words the two short forms stand for",
     "ok": true,
     "why": "The first *St.* means *Saint*, and the second one means *Street*."
    },
    {
     "t": "Whether the listener is at home",
     "why": "The words stay the same, wherever the listener is."
    },
    {
     "t": "Whether the speaker is a man or a woman",
     "why": "You choose the voice separately. It doesn’t change which words the machine has to read."
    },
    {
     "t": "How long the street is",
     "why": "The machine can read the sentence aloud without knowing how long the street is."
    }
   ]
  },
  {
   "id": "t8u3-q23",
   "lesson": "t8u3-l4",
   "level": 3,
   "q": "Which sentence is the best start for a permission to use a synthetic copy of your voice?",
   "options": [
    {
     "t": "“You may use my voice for all purposes, now and in the future.”",
     "why": "This permission has no limit and no end, and the person can’t take it back."
    },
    {
     "t": "“My voice may read the bus stops on line 4 until the end of 2028.”",
     "ok": true,
     "why": "The sentence says what the voice may be used for, where, and until when."
    },
    {
     "t": "“I like the idea of a computer voice.”",
     "why": "It’s a friendly sentence, but it doesn’t say what the company may do."
    },
    {
     "t": "“The company knows best what my voice can be used for, and I trust it completely.”",
     "why": "Even if you trust the company, write down clearly what it may do with your voice. Then you can go on trusting each other."
    }
   ]
  },
  {
   "id": "t8u3-q24",
   "lesson": "t8u3-l4",
   "level": 3,
   "q": "A museum wants to use a synthetic copy of the voice of a famous actor who has died. Fans say, “She’d have loved it!” What’s missing?",
   "options": [
    {
     "t": "A better microphone",
     "why": "The museum doesn’t have a problem with the sound."
    },
    {
     "t": "More fans who agree",
     "why": "Fans can’t decide this for the actor, no matter how many of them agree."
    },
    {
     "t": "Permission from those who may legally decide, and a label for visitors",
     "ok": true,
     "why": "The museum needs the legal right to use the voice, and visitors should know that it isn’t a real recording."
    },
    {
     "t": "Nothing, because the dead have no rights anywhere in the world",
     "why": "In some places, a person’s voice is still protected after death. Tennessee’s law, for example, speaks of heirs."
    }
   ]
  },
  {
   "id": "t8u3-q25",
   "lesson": "t8u3-l5",
   "level": 1,
   "q": "Which statement about sign languages is true?",
   "options": [
    {
     "t": "They’re full languages, and different in each community",
     "ok": true,
     "why": "There are more than 200 sign languages, and each one is a full language."
    },
    {
     "t": "There’s one sign language for the whole world, and only the accents differ",
     "why": "Many people believe this, but it’s wrong. Different communities have different sign languages."
    },
    {
     "t": "They’re spoken languages shown with the hands",
     "why": "Sign languages have their own grammar. They don’t copy a spoken language."
    },
    {
     "t": "They were designed by engineers",
     "why": "Nobody designed them. They developed among the people who used them."
    }
   ]
  },
  {
   "id": "t8u3-q26",
   "lesson": "t8u3-l5",
   "level": 1,
   "q": "What’s a signing avatar?",
   "options": [
    {
     "t": "A person who interprets on television",
     "why": "A person who signs on television is an interpreter."
    },
    {
     "t": "A glove with sensors",
     "why": "A glove with sensors is a device that measures how the hands move."
    },
    {
     "t": "A written form of signs",
     "why": "To write signs down, you use a notation such as SignWriting."
    },
    {
     "t": "A computer figure that signs",
     "ok": true,
     "why": "A computer program makes the figure and its signs, so there should be a label that says so."
    }
   ]
  },
  {
   "id": "t8u3-q27",
   "lesson": "t8u3-l5",
   "level": 2,
   "q": "Why can’t a glove catch everything that’s said in a sign language?",
   "options": [
    {
     "t": "Because gloves are always too warm",
     "why": "A glove may be warm, but that doesn’t stop it from catching signs."
    },
    {
     "t": "Because signs are too fast for any computer to follow in real time",
     "why": "A glove can measure fast movements too. It misses something else."
    },
    {
     "t": "Because the face and the body carry part of the grammar",
     "ok": true,
     "why": "Eyebrows, for example, can mark a question, and a glove can’t notice them."
    },
    {
     "t": "Because each signer needs a glove in another color",
     "why": "The color of the glove makes no difference."
    }
   ]
  },
  {
   "id": "t8u3-q28",
   "lesson": "t8u3-l5",
   "level": 2,
   "q": "A town wants to announce changed bus times in sign language. It uses an avatar for recorded messages. What do the guidelines of the World Federation of the Deaf ask for here?",
   "options": [
    {
     "t": "Nothing, because buses aren’t dangerous",
     "why": "People plan their day with this information, so mistakes matter here too."
    },
    {
     "t": "A check by qualified deaf reviewers first",
     "ok": true,
     "why": "For public information that’s prepared in advance, the guidelines ask for this check."
    },
    {
     "t": "A ban on every kind of avatar",
     "why": "The guidelines don’t ban all avatars. They allow some uses, with conditions."
    },
    {
     "t": "A written text that explains what the avatar is wearing",
     "why": "Nobody needs to know what the avatar is wearing. A label should say that it’s made by a computer."
    }
   ]
  },
  {
   "id": "t8u3-q29",
   "lesson": "t8u3-l5",
   "level": 3,
   "q": "A team wants to collect sign language videos from social media to train a system. “They’re public,” it says. What’s the strongest objection?",
   "options": [
    {
     "t": "Public videos have poor light",
     "why": "Some videos do have poor light, but there’s a bigger problem."
    },
    {
     "t": "Videos from phones can’t be read by computers",
     "why": "Computers can read videos from phones. Otherwise the team couldn’t even plan this."
    },
    {
     "t": "There are too few of them on the web",
     "why": "There are a lot of sign language videos on the web. The team has another problem."
    },
    {
     "t": "The people in them never agreed to this use",
     "ok": true,
     "why": "These people made their videos public, but they didn’t agree to train a system. Anyone can recognize a person who signs, because you see their face."
    }
   ]
  },
  {
   "id": "t8u3-q30",
   "lesson": "t8u3-l5",
   "level": 3,
   "q": "A system looks up single signs. In 91 of 100 cases, the right entry is among its ten suggestions. A company concludes: “So we can translate conversations.” What’s wrong?",
   "options": [
    {
     "t": "Finding single signs is a much smaller task",
     "ok": true,
     "why": "In a conversation, the system would also have to understand grammar, faces, names and context."
    },
    {
     "t": "91 percent is too low for a dictionary",
     "why": "When a dictionary shows you ten suggestions, 91 percent is a useful result."
    },
    {
     "t": "Conversations are easier, so the number should be 100",
     "why": "Conversations are much harder than single signs, not easier."
    },
    {
     "t": "The number must be false, because computers can’t see hands",
     "why": "Computers can analyze video, so the number may well be true. The company’s conclusion is the problem."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "lang-translation-history",
   "title": "Machine translation: three ideas",
   "aka": [
    "MT",
    "neural machine translation",
    "statistical machine translation",
    "rule-based machine translation",
    "history of machine translation"
   ],
   "tags": [
    "translation",
    "language technology",
    "AI"
   ],
   "summary": "Rules, counting and neural networks: where a translation system gets its knowledge, and which mistakes follow.",
   "levels": {
    "starter": [
     "**Machine translation** means that a computer turns a text in one language into another. People have worked on it since the 1950s. In that time, the answer to one question has changed twice: where does the machine’s knowledge come from?",
     {
      "list": [
       "**From rules.** People wrote dictionaries and grammar rules. It worked for small, regular texts.",
       "**From counting.** Computers compared millions of sentences that existed in two languages, and learned which words belong together.",
       "**From a neural network.** One network reads the whole sentence and writes a new one. Today’s tools work like this."
      ]
     },
     "Think of three students. The first one memorizes a grammar book. The second one compares two editions of a newspaper. The third one has read so much that a sentence simply comes out, and it sounds right. The third student is the most fluent, and also the one whose mistakes you notice last.",
     {
      "key": "The smaller and more regular the world of a text, the safer the machine. A weather report is easy. A joke isn’t."
     }
    ],
    "builder": [
     "**What each idea does well, and where it fails**",
     {
      "table": [
       [
        "Idea",
        "Strength",
        "Weakness"
       ],
       [
        "Rules",
        "You can see and repair the cause of a mistake",
        "Language has too many exceptions"
       ],
       [
        "Counting",
        "Learns without a grammar, from parallel texts",
        "Copies the habits of its texts, and joins pieces badly"
       ],
       [
        "Neural",
        "Uses the whole sentence, and serves many languages in one model",
        "Smooth sentences can leave out or change the meaning"
       ]
      ]
     },
     "**The word *bravo*.** In 1990, a system that had learned from the Canadian parliament linked *hear* to the French *bravo*. In that room, “Hear, hear!” and “Bravo!” do the same job. The example shows what every learning system does: it learns the world of its examples. Ask which texts a tool has seen, and whether they’re like yours.",
     "**Choosing a tool for a text**",
     {
      "ol": [
       "Is the world small? Fixed phrases, few topics: a tool will probably do well.",
       "Is there a lot of text in this language pair? If not, expect more mistakes.",
       "Would a mistake change what somebody does? Then a person who knows both languages checks it.",
       "Does the text play with words, or with politeness? Then start with a person."
      ]
     },
     "**Prepare the text.** Short sentences, clear subjects and no idioms help every kind of system. {{ai-across-languages}} has a checklist for that, and for what comes back."
    ],
    "pro": [
     "**Dates to know.** Warren Weaver suggested statistical methods in 1949. The Georgetown–IBM demonstration took place on January 7, 1954, with 250 words and six rules. The ALPAC report of 1966 ended most funding in the United States. Météo translated Canadian weather reports from the mid-1970s, over 11,000 words a day by 1984. IBM’s statistical paper appeared in 1990, and neural systems with attention in 2014. The transformer followed in 2017.",
     "**How the statistical idea worked.** The system looked for the sentence that was most probable, given the source. It multiplied two estimates: how well the words match the source (the translation model), and how normal the result sounds (the language model). In the first test, 5 percent of 73 sentences were identical to the human version, and 48 percent were judged reasonable.",
     "**What neural systems changed.** An encoder turns the source into numbers, and a decoder writes the target text. Attention lets the decoder weigh different source words at each step. Google’s report of 2016 gave 60 percent fewer errors than its older system, measured on isolated simple sentences by the company itself. A model in *Nature* (2024) covered 200 languages in one network, and improved an automatic score by 44 percent on average.",
     "**Language models as translators.** In the WMT contest of 2025, most teams built on large language models. The organizers report progress, and also weak points: unusual input, special terms, gender, and texts that come from speech.",
     "**A story to stop telling.** “The spirit is willing, but the flesh is weak” never came back as vodka and meat from any known system. John Hutchins followed the tale back to a magazine article of 1962, and found no evidence that such a system existed."
    ]
   },
   "related": [
    "lang-translation-testing",
    "ai-across-languages",
    "machine-translation-japanese",
    "it-neural-networks"
   ],
   "read": [],
   "sources": [
    {
     "t": "Hutchins (2014), The history of machine translation in a nutshell",
     "url": "https://aclanthology.org/www.mt-archive.info/10/Hutchins-2014.pdf"
    },
    {
     "t": "Brown and colleagues (1990), A statistical approach to machine translation",
     "url": "https://aclanthology.org/J90-2002/"
    },
    {
     "t": "Hutchins (1995), “The whisky was invisible”, or persistent myths of MT",
     "url": "https://aclanthology.org/www.mt-archive.info/90/MTNI-1995-Hutchins.pdf"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "lang-translation-testing",
   "title": "Testing a translation: scores and human judges",
   "aka": [
    "BLEU",
    "MQM",
    "translation quality",
    "MT evaluation",
    "human parity"
   ],
   "tags": [
    "translation",
    "testing",
    "quality"
   ],
   "summary": "What automatic scores count, how people judge accuracy and fluency, and how to run a small test for a language that you can’t read.",
   "levels": {
    "starter": [
     "How do you know whether a translation is good, if you can’t read it? There are two ways to find out.",
     {
      "list": [
       "**Counting.** A computer compares the machine’s text with a human translation and counts matching words. It’s fast and cheap, and it doesn’t understand anything.",
       "**Asking.** People who know both languages mark mistakes and say how serious they are. It’s slow, and it’s the real test."
      ]
     },
     "A sentence can match nearly every word and still be wrong. “The library is open on Monday” shares five of six words with “The library is closed on Monday”.",
     "When people judge, they look at two things. **Accuracy:** is the whole meaning there? **Fluency:** does it read well? A fluent text can be wrong, so somebody has to compare it with the original.",
     {
      "key": "Weigh mistakes, and don’t only count them. One wrong date is worse than five missing commas."
     }
    ],
    "builder": [
     "**A small test that you can run**",
     {
      "ol": [
       "Take ten sentences from your own text. Include a “not”, a number, a date and a name.",
       "Mark what must survive in each one.",
       "Decide the limit before you see results, for example: no major mistake, and at most three minor ones.",
       "Ask two fluent readers. Each one works alone and doesn’t know which version comes from a machine.",
       "Ask what they would do after reading. Compare that with your intention.",
       "Test every language separately, and again when the tool changes."
      ]
     },
     "**Major or minor?** A mistake is major if a reader would do or believe something wrong. In many cases, a wrong number, a missing “not”, a wrong term in medicine or law is major. An odd word order is usually minor.",
     {
      "table": [
       [
        "Question in a headline",
        "Why it matters"
       ],
       [
        "Which languages?",
        "Quality in one pair says little about another"
       ],
       [
        "Which texts, and how long?",
        "Single sentences hide mistakes that a whole page shows"
       ],
       [
        "Who judged?",
        "Professionals find more than untrained judges"
       ],
       [
        "Which human was it compared with?",
        "Human translations differ in quality too"
       ]
      ]
     },
     "**If you have no reader at all,** compare numbers, names and the count of sentences, and translate back with a second tool. That catches some mistakes. It can’t show that a text is good."
    ],
    "pro": [
     "**BLEU in more detail.** It measures precision for groups of one to four words, with clipped counts: a word in the output is credited only as often as it appears in a reference. The four values are combined with a geometric mean, and a brevity penalty punishes output that’s too short. It’s calculated over a whole test set. A score depends on the language, the way of cutting text into words, and the number of references, so compare only scores that were made in the same way.",
     "**Newer metrics.** Some compare meaning with the help of a neural network. They agree better with human judges, but they also have favorites. In WMT 2025, one system was first in all but one of the automatic rankings, and human judges placed it considerably lower.",
     "**Human methods.** In Multidimensional Quality Metrics (MQM), professional translators mark error spans, choose a category and a severity. In a study by Markus Freitag and colleagues (2021), a major error counted 5, a minor one 1, and a minor punctuation error 0.1. The ranking of systems differed clearly from the one that crowd workers had produced. WMT now mostly uses Error Span Annotation, a lighter version.",
     "**“Human parity”.** Läubli, Sennrich and Volk (2018) repeated a comparison of Chinese–English news. With single sentences, professional translators showed no significant preference in accuracy. With full documents, the preference for the human version was stronger. In WMT 2025, human references reached the top group in six of 15 language pairs. Both results are true, and neither can be moved to another language or kind of text."
    ]
   },
   "related": [
    "lang-translation-history",
    "ai-across-languages",
    "it-testing-a-model"
   ],
   "read": [],
   "sources": [
    {
     "t": "Papineni and colleagues (2002), BLEU",
     "url": "https://aclanthology.org/P02-1040/"
    },
    {
     "t": "Freitag and colleagues (2021), Experts, errors, and context",
     "url": "https://doi.org/10.1162/tacl_a_00437"
    },
    {
     "t": "Kocmi and colleagues (2025), Findings of WMT25",
     "url": "https://aclanthology.org/2025.wmt-1.22/"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "lang-speech-recognition",
   "title": "Speech recognition",
   "aka": [
    "ASR",
    "speech-to-text",
    "dictation",
    "voice recognition",
    "WER",
    "word error rate"
   ],
   "tags": [
    "speech",
    "language technology",
    "fairness"
   ],
   "summary": "How a computer turns speech into text, how errors are counted, and why some voices are understood better than others.",
   "levels": {
    "starter": [
     "**Speech recognition** turns spoken words into text. It’s behind dictation, automatic captions and phone lines that ask what you want.",
     "The computer measures the sound thousands of times a second. It turns the numbers into a picture of tones, and then it guesses: which words fit this picture, and which words are likely next to each other?",
     "The guess depends on the voices from which the system has learned. If it has heard few children, few older people or few speakers of your variety, it’ll misunderstand them more often. That’s a fact about the machine, and not about the person.",
     {
      "list": [
       "Move closer to the microphone, and turn off the fan.",
       "Check names, numbers and the word *not*.",
       "For important notes, compare the text with the recording."
      ]
     },
     {
      "key": "Don’t ask only how many words are wrong. Ask which ones, and for whom."
     }
    ],
    "builder": [
     "**Counting errors.** Compare the text with a careful human transcript. Count the words that were changed, left out and added, and divide by the number of words that were really said. This is the **word error rate** (WER).",
     {
      "ex": "Said:  bring it back on the thirtieth (6 words)\nHeard: bring it back on the thirteenth\n1 ÷ 6 = 17%",
      "mono": true,
      "label": "A small rate, a big mistake"
     },
     "**What makes it harder**",
     {
      "table": [
       [
        "Easier",
        "Harder"
       ],
       [
        "Reading aloud",
        "Free talk between people"
       ],
       [
        "A quiet room, a microphone near the mouth",
        "A street, a car with open windows"
       ],
       [
        "A voice like those in the training data",
        "A child, an older person, another accent"
       ],
       [
        "Everyday words",
        "Names, rare words, two languages in one sentence"
       ]
      ]
     },
     "**Before you buy or use a system:** Which languages and varieties was it tested with? What’s the error rate for each group? Does it repeat key facts to the speaker? Can people reach a person? Where do the recordings go, and who may listen?",
     "**Captions.** Automatic captions are a first draft. For somebody who can’t hear the original, a wrong word is all they get. Correct them, or have them written by a person: {{alt-text-and-captions-writing}}."
    ],
    "pro": [
     "**The signal.** Telephone speech is usually sampled 8,000 times a second, which keeps tones up to 4,000 hertz. Microphone speech is often sampled at 16,000. The signal is cut into short overlapping windows, and each window becomes one column of a spectrogram.",
     "**The model.** Older systems combined separate parts: sounds, a pronunciation dictionary and a language model. Since the 2010s, one network usually goes from the sound features to the text. Whisper (2022) was trained on 680,000 hours of audio from the internet.",
     "**WER, with care.** It can exceed 100 percent, because insertions count. Numbers, spelling and hesitation sounds are usually unified before counting. For writing systems without spaces, a character error rate is common. WER treats every word as equal, so add a check of the words that matter for your purpose.",
     "**Differences between groups.** Koenecke and colleagues (2020) tested five commercial systems on interviews with 42 white and 73 Black speakers in five US cities. The average WER was 0.19 and 0.35. The gap stayed for identical phrases, so the authors locate it in the acoustic part. For Dutch, Feng and colleagues (2021) found 18 percent for teenagers who read aloud, 35 for children, and 57 for adult second-language speakers, with one system. Both studies are snapshots of older systems.",
     "**Made-up text.** Koenecke and colleagues (2024) found whole phrases that nobody had said in about 1 percent of recordings that Whisper had transcribed in 2023, more often when there were long stretches without speech. 38 percent of these phrases contained something harmful. Keep the recording until a person has checked the text."
    ]
   },
   "related": [
    "lang-text-to-speech",
    "alt-text-and-captions-writing",
    "it-testing-a-model"
   ],
   "read": [],
   "sources": [
    {
     "t": "Jurafsky and Martin (2026), Speech and language processing, chapters 15 and 16",
     "url": "https://web.stanford.edu/~jurafsky/slp3/"
    },
    {
     "t": "Koenecke and colleagues (2020), Racial disparities in automated speech recognition, PNAS",
     "url": "https://doi.org/10.1073/pnas.1915768117"
    },
    {
     "t": "Koenecke and colleagues (2024), Careless Whisper",
     "url": "https://doi.org/10.1145/3630106.3658996"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "lang-text-to-speech",
   "title": "Synthetic voices and permission",
   "aka": [
    "text-to-speech",
    "TTS",
    "speech synthesis",
    "voice cloning",
    "voice banking",
    "AI voice"
   ],
   "tags": [
    "speech",
    "consent",
    "language technology"
   ],
   "summary": "How a text becomes a voice, who is helped by it, and what a fair permission for a synthetic voice contains.",
   "levels": {
    "starter": [
     "**Text-to-speech** lets a computer read a text aloud. You hear it at train stations, in navigation apps and in the screen readers that blind people use.",
     "The computer first decides which words to say. “St.” may be *Saint* or *Street*. Then it chooses sounds and a melody, and at last one voice speaks them.",
     "That voice can be built from recordings of a person. Today, a few seconds may be enough for a copy. This is wonderful for somebody who’s losing their speech and wants to keep their own sound. It’s harmful if somebody copies you without asking.",
     {
      "list": [
       "**A recording** repeats what you said.",
       "**A synthetic voice** can say anything, also things that you’d never say."
      ]
     },
     {
      "key": "A yes to a recording isn’t a yes to a synthetic voice. Ask separately, and tell listeners that they hear a computer."
     }
    ],
    "builder": [
     "**What a fair permission contains**",
     {
      "table": [
       [
        "Point",
        "Example"
       ],
       [
        "Use",
        "Opening hours and events, and nothing else"
       ],
       [
        "Place",
        "The library’s phone line"
       ],
       [
        "Time",
        "Until December 31, 2028"
       ],
       [
        "Others",
        "The voice isn’t given or sold to anyone"
       ],
       [
        "Money",
        "A fee, or a clear “without payment”"
       ],
       [
        "Stop",
        "An email is enough, and the voice is deleted within two weeks"
       ],
       [
        "Label",
        "The line says that it’s a computer voice"
       ]
      ]
     },
     "Let the person hear the finished voice before they sign, and keep a copy of the note where both sides can find it.",
     "**Write for the voice.** Dates in words, no short forms, short sentences. Listen to every name once. If a tool says a name wrongly, change the spelling for the voice only, and not on the page.",
     "**Voice banks.** People with an illness that may affect speech can record themselves early. A speech therapist or a patients’ organization can say what’s offered locally. In a review from Sheffield (2018–2019), fewer than half of the patients had been told about it.",
     "**When you hear a voice that asks for money or codes,** the sound proves nothing. Hang up, and call the person on a number that you know: {{ai-generated-content}}."
    ],
    "pro": [
     "**Methods.** After mechanical and electrical machines came two families of computer voices: rules that shape a sound source, and recorded pieces joined together, often from the middle of one sound to the middle of the next. WaveNet (2016) generated the waveform with a neural network, and listeners rated it as more natural than both, in English and Mandarin. Many current systems treat speech as a row of audio tokens. They continue a short sample of a voice, perhaps three seconds long, with the sounds for a new text.",
     "**Can people tell?** Barrington, Cooper and Farid (2025) used copies of 220 speakers. One group of listeners took the copy and the original for the same person in about 80 percent of the cases. Another group recognized AI voices as AI in about 60 percent. The speakers were all native speakers of English in the United States, and one commercial tool made the copies.",
     "**Courts and laws (December 2026).** The Beijing Internet Court (April 23, 2024) extended a voice artist’s rights to an AI voice that listeners could connect with him, and set 250,000 yuan as compensation. The Bombay High Court (July 26, 2024) gave the singer Arijit Singh early protection against voice tools. Tennessee’s law, in force since July 1, 2024, names voice next to name, photograph and likeness, and covers tools whose primary purpose is an unauthorized copy. Article 50 of the EU’s AI Act has applied since August 2, 2026: businesses and organizations must disclose deepfakes, with some exceptions, and providers mark AI output in a machine-readable way. Older systems had until December 2, 2026 for the marks.",
     "These rules protect different things: personality, commercial value and honest information. A project can satisfy one and break another. This isn’t legal advice."
    ]
   },
   "related": [
    "ai-generated-content",
    "lang-speech-recognition",
    "consent-process"
   ],
   "read": [],
   "sources": [
    {
     "t": "Judge and Hayton (2022), Voice banking for individuals living with MND",
     "url": "https://doi.org/10.3233/tad-210366"
    },
    {
     "t": "Beijing Internet Court (2024), Yin v Company A and others, WIPO Lex",
     "url": "https://www.wipo.int/wipolex/en/text/596035"
    },
    {
     "t": "European Commission (2026), Guidelines on transparency obligations, Article 50 of the AI Act",
     "url": "https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "lang-sign-language-technology",
   "title": "Sign languages and technology",
   "aka": [
    "signing avatar",
    "sign language AI",
    "sign language recognition",
    "sign language gloves",
    "video relay service"
   ],
   "tags": [
    "sign language",
    "accessibility",
    "language technology"
   ],
   "summary": "What computers try to do with signing, how well it works, and what Deaf organizations and researchers ask for.",
   "levels": {
    "starter": [
     "There are more than 200 **sign languages**. Each one is a full language with its own grammar, and it isn’t a spoken language shown with the hands. The face, the eyes and the body carry a part of the meaning.",
     "Computers can try four things: recognize signs, make a figure sign, translate, and notice that somebody is signing. Small tasks work best, such as looking up one sign in a dictionary. Translating free conversation is still very hard.",
     "Deaf organizations welcome tools that help. They also say what has to come first:",
     {
      "list": [
       "Deaf people decide, and are paid.",
       "Signers agree before their videos are used.",
       "Qualified interpreters stay, above all in hospitals, courts, schools and emergencies."
      ]
     },
     {
      "key": "Before you buy or share a signing tool, ask your local Deaf association. They know the language, and they know what’s missing."
     }
    ],
    "builder": [
     "**Questions for a product**",
     {
      "table": [
       [
        "Question",
        "A good answer sounds like this"
       ],
       [
        "Which sign language?",
        "One name, one region, and its limits"
       ],
       [
        "Who leads the project?",
        "Deaf people with a real vote"
       ],
       [
        "Whose videos?",
        "Signers who agreed, were paid and can withdraw"
       ],
       [
        "Who tested it?",
        "Deaf users of different ages, in real situations"
       ],
       [
        "Is it labeled?",
        "Yes, each computer-made signer is marked"
       ],
       [
        "What if it’s wrong?",
        "There’s a way to reach a person"
       ]
      ]
     },
     "**Where may AI signing be used?** The guidelines of the World Federation of the Deaf (2026) see three levels. For everyday content with little risk, it’s acceptable with a choice and a label. Recorded public information needs a check by qualified deaf reviewers. In health, law, education and emergencies, it can’t take the place of a qualified interpreter.",
     "**Often better than an avatar:** a short video with a Deaf signer for information that seldom changes, an interpreter for a live event, a relay service for phone calls, and good captions in addition.",
     "**In a video meeting** with a signing person: keep the signer’s window large, leave light on faces, and let one person speak at a time. Ask the person what works."
    ],
    "pro": [
     "**The data problem.** Most sign languages have no written form in everyday use. SignWriting has had a block in Unicode since version 8.0 (2015), but it isn’t part of daily life in most communities. Researchers often write signs as *glosses*, words of a spoken language in capital letters. Deaf linguists warn that a gloss isn’t a translation and loses what the face, the space and the movement say.",
     "**Results.** In the first WMT contest for sign language translation (2022), from Swiss German Sign Language into German, the two best systems got about 2 of 100 points from human judges on average, and 3.6 to 3.8 on the easier part of the test. Human translations got 87. The organizers named too little data and the lack of basic tools as reasons. In 2023, with more data and a new test, the best system got 0.7, and human translations got 84. For single signs, ASL Citizen (2023, 52 signers, 83,399 videos, 2,731 signs) gave 63 percent for the first suggestion and 91 percent for the first ten, with signers whom the system had never seen.",
     "**What Deaf researchers criticize.** Desai and colleagues (2024) reviewed 101 papers. 64 were motivated by communication barriers. 12 of 43 datasets didn’t say whether the signers were deaf or interpreters. 41 of 60 papers on continuous signing relied on three collections with interpreters only. Fox, Woll and Cormier recommend Deaf involvement from the first plan and data from natural signing.",
     "**Privacy.** Face and body are part of the grammar, so a signer can hardly be made anonymous. The World Federation of the Deaf asks to treat such data as high-risk personal data by default, and rejects their use for surveillance. Public video isn’t consent.",
     "**Rights.** The UN Convention on the Rights of Persons with Disabilities defines “language” so that it includes signed languages (Article 2), and names professional sign language interpreters (Article 9). According to the Federation, AI may add to these duties of a state, and can’t replace them."
    ]
   },
   "related": [
    "accessibility-in-practice",
    "alt-text-and-captions-writing",
    "lang-text-to-speech"
   ],
   "read": [],
   "sources": [
    {
     "t": "World Federation of the Deaf (2026), The global sign language AI guidelines",
     "url": "https://wfdeaf.org/resources/the-global-sign-language-ai-guidelines/"
    },
    {
     "t": "Desai and colleagues (2024), Systemic biases in sign language AI research",
     "url": "https://arxiv.org/abs/2403.02563"
    },
    {
     "t": "Fox, Woll and Cormier (2025), Best practices for sign language technology research",
     "url": "https://doi.org/10.1007/s10209-023-01039-1"
    },
    {
     "t": "Müller and colleagues (2023), Findings of the second WMT shared task on sign language translation",
     "url": "https://aclanthology.org/2023.wmt-1.4/"
    }
   ],
   "checked": "2026-12"
  }
 ],
 "terms": [
  {
   "id": "lang-rule-based-translation",
   "term": "Rule-based translation",
   "def": "Machine translation with a dictionary and grammar rules that people wrote by hand.",
   "codex": "lang-translation-history"
  },
  {
   "id": "lang-statistical-translation",
   "term": "Statistical translation",
   "def": "Machine translation that learned by counting which words and phrases match in millions of translated sentences.",
   "codex": "lang-translation-history"
  },
  {
   "id": "lang-neural-translation",
   "term": "Neural translation",
   "def": "Machine translation by one neural network, which takes in the whole sentence and writes the new one piece by piece.",
   "codex": "lang-translation-history"
  },
  {
   "id": "lang-reference-translation",
   "term": "Reference translation",
   "def": "A translation by a person, used for comparison when a machine’s version is tested.",
   "codex": "lang-translation-testing"
  },
  {
   "id": "lang-bleu",
   "term": "BLEU",
   "def": "An automatic score for machine translation. It counts how many words and short word groups also appear in a human translation.",
   "codex": "lang-translation-testing"
  },
  {
   "id": "lang-accuracy-fluency",
   "term": "Accuracy and fluency",
   "def": "The two sides of a translation. Accuracy: the whole meaning is there. Fluency: the text reads as if a person had written it.",
   "codex": "lang-translation-testing"
  },
  {
   "id": "lang-error-severity",
   "term": "Error severity",
   "def": "How much harm a mistake does. A major error changes what a reader understands or does, and a minor one only disturbs.",
   "codex": "lang-translation-testing"
  },
  {
   "id": "lang-speech-recognition",
   "term": "Speech recognition",
   "def": "Turning spoken words into written text by computer.",
   "codex": "lang-speech-recognition"
  },
  {
   "id": "lang-sampling-rate",
   "term": "Sampling rate",
   "def": "How many times a second a sound is measured when it’s turned into numbers.",
   "codex": "lang-speech-recognition"
  },
  {
   "id": "lang-spectrogram",
   "term": "Spectrogram",
   "def": "A picture of a sound. It shows which tones are strong at which moment.",
   "codex": "lang-speech-recognition"
  },
  {
   "id": "lang-word-error-rate",
   "term": "Word error rate (WER)",
   "def": "The words that a speech system changed, left out or added, divided by the number of words that were really said.",
   "codex": "lang-speech-recognition"
  },
  {
   "id": "lang-text-to-speech",
   "term": "Text-to-speech",
   "def": "Turning written text into a spoken voice by computer.",
   "codex": "lang-text-to-speech"
  },
  {
   "id": "lang-voice-bank",
   "term": "Voice bank",
   "def": "Recordings of a person’s own voice, made in time, so that a device can speak with a similar voice if they lose their speech.",
   "codex": "lang-text-to-speech"
  },
  {
   "id": "lang-voice-permission",
   "term": "Voice permission",
   "def": "A person’s clear yes to a synthetic copy of their voice, for a named use and time. It’s separate from a yes to a recording.",
   "codex": "lang-text-to-speech"
  },
  {
   "id": "lang-sign-language",
   "term": "Sign language",
   "def": "A full language made with the hands, the face and the body, with its own words and grammar. There are more than 200.",
   "codex": "lang-sign-language-technology"
  },
  {
   "id": "lang-signing-avatar",
   "term": "Signing avatar",
   "def": "A computer-made figure that signs.",
   "codex": "lang-sign-language-technology"
  },
  {
   "id": "lang-relay-service",
   "term": "Relay service",
   "def": "A service in which an interpreter passes on a phone call between a person who signs and a person who speaks.",
   "codex": "lang-sign-language-technology"
  }
 ]
});
