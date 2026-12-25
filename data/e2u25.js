/* Social Science Primers · Unit 5 (Psychology 1 of 3) · The Brain, the Senses and the Body */
ICA.addUnit({
 "id": "e2u25",
 "track": "e2",
 "n": 5,
 "title": "The Brain, the Senses and the Body",
 "icon": "🧠",
 "blurb": "What does it mean to study a mind? See how psychology began in more than one place, and go inside the body: nerve cells, the brain, hormones, genes, sleep and the senses.",
 "goals": [
  "Explain what psychology studies, and how its questions differ from those of sociology and other neighbors",
  "Tell the history of psychology as a story with several starting places, and say who was left out",
  "Compare reaction times, brain scans and questionnaires, and say what each one can and can’t show",
  "Explain what a heritability number says about a group, and why it can’t say how much of one person comes from genes",
  "Describe a night of sleep, the two processes behind it, and what is known and not known about dreams",
  "Follow light and sound from the eye and the ear to the brain, and explain how touch, pain, taste and smell work"
 ],
 "read": [
  {
   "book": "psych2e",
   "where": "Chapter 1, “Introduction to Psychology”, and Chapter 3, “Biopsychology”",
   "note": "A free textbook from 2020. Read each section after its lesson. Where newer research has changed the picture, the lesson says so."
  },
  {
   "book": "psych2e",
   "where": "Section 3.1, “Human Genetics”; Chapter 4, “States of Consciousness”; Chapter 5, “Sensation and Perception”",
   "note": "The free OpenStax textbook (2020). Read each section after the matching lesson. The lessons add newer research."
  }
 ],
 "lessons": [
  {
   "id": "e2u25-l1",
   "title": "What psychology studies, and how it differs from sociology",
   "minutes": 80,
   "hook": {
    "q": "In English, a word that you know but can’t find is “on the tip of your tongue”. A researcher compared 51 languages. In how many did people use the tongue to describe this feeling?",
    "options": [
     "In 3",
     "In 12",
     "In 45"
    ],
    "answer": 2,
    "reveal": "**In 45 of the 51.** Bennett Schwartz published this comparison in 1999. But an expression in a language isn’t proof of what people feel. So other researchers went to speakers of a language with no usual name for it. You’ll read what they found in a moment."
   },
   "goals": [
    "Define psychology, and tell behavior apart from mental processes",
    "Explain how researchers study something that nobody can see",
    "Say how psychology’s questions differ from those of sociology, neuroscience and psychiatry",
    "Explain why a finding can seem obvious once you’ve heard it"
   ],
   "learn": [
    {
     "h": "The word that won’t come",
     "body": [
      {
       "lead": "What do you call the instrument that sailors once used to measure the angle between the horizon and the sun or a star?"
      },
      "Maybe the word came at once. Maybe you never learned it. Or maybe you’re in a strange place between the two. You *know* that you know it. It’s a short word. You may even feel how it begins.",
      "In 1966, Roger Brown and David McNeill at Harvard University read definitions like this one to students. Some students got stuck in that place in between. They were asked to guess things about the missing word. Quite often they knew its first letter, or how many syllables it had. They had part of a word without the word.",
      "This is the **[[psych-tip-of-the-tongue|tip-of-the-tongue state]]**. Does everybody have it, or only people whose language talks about tongues? In 2007, Tim Brennen and his colleagues reported on speakers of Q’eqchi’, a Maya language of Guatemala. The researchers found hardly any sign of a fixed expression for the feeling. Yet most people knew it when it was described to them, whether they could read or not. Deaf people who use sign language know it too. Some call it “tip of the fingers”. In a study in the United States, signers remembered the shape of the hand more often than its movement.",
      "The instrument is a **sextant**, by the way. Now you can relax."
     ]
    },
    {
     "h": "Behavior you can see, and a mind you can’t",
     "body": [
      "That little experience contains the whole subject. **[[psych-psychology|Psychology]] is the scientific study of mind and behavior.** Take the two words one at a time.",
      {
       "list": [
        "**Behavior** is what a person or an animal does, and what others can observe. You frown. You say “it starts with S”. You take four seconds to answer.",
        "A **[[psych-mental-process|mental process]]** is something that goes on inside: remembering, noticing, wanting, worrying, deciding. Nobody else can see it."
       ]
      },
      "So how can anyone study the second kind? The same way that you know that somebody is home when the lights go on. You look for traces. Brown and McNeill never saw a memory. They saw guesses. The guesses were right more often than luck allows, so something about the word had to be there.",
      {
       "key": "Psychologists observe behavior, reports and signals from the body. From these they draw careful conclusions about the mind."
      },
      "This also shows where mistakes can creep in. The behavior is a fact. The mental process is an explanation, and another explanation may fit as well. A student who says nothing may have forgotten, or may be shy, or may not have heard the question. Good studies are planned so that they can tell such explanations apart."
     ]
    },
    {
     "h": "One question, three distances",
     "body": [
      "Suppose that a nurse named Hana notices a mistake in a hospital form, and says nothing. Why? You can look from three distances.",
      {
       "fig": "<svg viewBox=\"0 0 340 318\"><rect class=\"d-sage\" x=\"8\" y=\"8\" width=\"324\" height=\"302\" rx=\"16\" stroke-width=\"2\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\">Around the person</text><text class=\"s\" x=\"170\" y=\"50\" text-anchor=\"middle\">Who else is there? Who has power?</text><text class=\"s\" x=\"170\" y=\"66\" text-anchor=\"middle\">What happened to the last one who spoke?</text><rect class=\"d-lup\" x=\"34\" y=\"82\" width=\"272\" height=\"216\" rx=\"16\" stroke-width=\"2\"/><text x=\"170\" y=\"106\" text-anchor=\"middle\">In the person’s mind</text><text class=\"s\" x=\"170\" y=\"124\" text-anchor=\"middle\">What did she notice and expect?</text><text class=\"s\" x=\"170\" y=\"140\" text-anchor=\"middle\">What does she remember or fear?</text><rect class=\"d-gold\" x=\"62\" y=\"158\" width=\"216\" height=\"124\" rx=\"16\" stroke-width=\"2\"/><text x=\"170\" y=\"188\" text-anchor=\"middle\">In the body</text><text class=\"s\" x=\"170\" y=\"208\" text-anchor=\"middle\">Has she slept?</text><text class=\"s\" x=\"170\" y=\"226\" text-anchor=\"middle\">Is her heart racing?</text><text class=\"s\" x=\"170\" y=\"244\" text-anchor=\"middle\">What are her nerve cells doing?</text></svg>",
       "alt": "Three boxes, one inside another. The inner box is the body: has she slept, is her heart racing, what are her nerve cells doing. The middle box is the person’s mind: what did she notice and expect, what does she remember or fear. The outer box is around the person: who else is there, who has power, what happened to the last one who spoke.",
       "cap": "The same silence, seen from three distances. Each one can be true at the same time."
      },
      "None of the three is the “real” reason. A tired body makes it harder to notice. An unkind boss makes it harder to speak. And in the middle is a person who weighs it all in a second.",
      "Psychologists often begin in the middle, and then walk in either direction. That’s why this primer starts with cells and ends with friendship, love and care."
     ]
    },
    {
     "h": "Psychology and its neighbors",
     "body": [
      "You’ve just come from four units of {{sociology}}. It asks about groups, institutions and patterns in society. Psychology asks mostly about the person: what goes on when *somebody* perceives, learns, decides or gets angry. The border is open. Social psychology is right on it. You met two of its best-known studies in the lesson *Conformity, obedience and groupthink*.",
      {
       "table": [
        [
         "Field",
         "A question it might ask about exam nerves"
        ],
        [
         "Psychology",
         "What do nervous thoughts do to a person’s memory during the exam?"
        ],
        [
         "Sociology",
         "Why does one exam decide so much in some school systems, and who does well in them?"
        ],
        [
         "Neuroscience",
         "What happens in nerve cells and brain networks under stress?"
        ],
        [
         "Psychiatry (a part of medicine)",
         "When does fear become an illness, and which treatment helps?"
        ],
        [
         "Anthropology",
         "What do exams mean in this community, seen from inside?"
        ]
       ]
      },
      {
       "h": "Who’s who"
      },
      "The job titles confuse people everywhere. A **psychiatrist** is a medical doctor who specialized in mental health. A **psychologist** studied psychology. Some psychologists do research. Others work in schools, companies or courts, and clinical psychologists assess and treat people. A **psychotherapist** is somebody trained in talking treatments. The law decides who may use these names, and it isn’t the same in every country. So it’s fine to ask: “What’s your training?”"
     ]
    },
    {
     "h": "What it’s good for: airplane handles",
     "body": [
      "Many people think first of a couch and a therapist. That’s one room in a large house. Here’s another room.",
      "During the Second World War, pilots of the United States Army Air Forces made strange errors. Some wanted to move the wing flaps, and moved the landing wheels instead. One easy answer was careless pilots. In 1947, the psychologists Paul Fitts and Richard Jones published an analysis of 460 such errors, collected from pilots themselves. The most common kind was simple: taking one control for another.",
      "So the question changed from “What’s wrong with these men?” to “What’s wrong with these handles?” They were often close together and felt the same. The psychologist Alphonse Chapanis and others worked on controls that a hand can tell apart. US rules still say that in large airplanes, the handle for the landing wheels has to be shaped like a small wheel.",
      {
       "key": "When many careful people make the same mistake, look at the situation as well as the people."
      },
      "Psychologists describe what people do, try to explain and predict it, and sometimes help to change it. You’ll find them designing road signs, testing teaching methods, supporting patients after a stroke, and asking why people don’t take their medicine."
     ]
    },
    {
     "h": "Your turn",
     "body": [
      "Imagine a town library. It has a new machine for borrowing books. Many older visitors still wait in line for the librarian.",
      {
       "ol": [
        "Name one behavior that a researcher could count.",
        "Name two different mental processes that could explain it.",
        "Write one question that a sociologist might ask instead.",
        "What’s the “look at the handles” question here?"
       ]
      }
     ]
    },
    {
     "h": "Check Your turn",
     "body": [
      {
       "ol": [
        "For example: how many visitors walk past the machine, or how long they stand in front of it. “They’re afraid of it” isn’t a behavior. It’s already an explanation.",
        "Perhaps they **expect** to fail at it. Perhaps they didn’t **notice** it. Or they **like** the chat with the librarian, which is a very good reason.",
        "For example: who in this town has had the chance to use machines like this at work or at school?",
        "Is the text on the screen large enough? Is the first step clear? Can somebody in a wheelchair reach it?"
       ]
      },
      "Did you find an explanation that isn’t about age at all? That’s a good habit."
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the truth"
        ],
        [
         "“Psychologists can read your mind.”",
         "They can’t. They work with what people do, say and show, and they can be wrong."
        ],
        [
         "“Psychology is about mental illness.”",
         "That’s one part. Seeing, learning, friendship, work and aging belong to it too."
        ],
        [
         "“It’s all common sense.”",
         "Many results only feel obvious afterward. This is **[[psych-hindsight-bias|hindsight bias]]**: once we know how something ended, we believe that we saw it coming."
        ],
        [
         "“A study says it, so it’s true for me.”",
         "Studies describe what’s more common in a group of people. You may be different. And many studies asked only a small part of humanity. {{sociology}} and *Validity, reliability and the proposal* in Research Skills say more."
        ]
       ]
      },
      "Hindsight bias has been tested directly. In 1972, before President Nixon’s visits to China and the Soviet Union, students in Israel guessed how likely certain results were. Later they were asked what they’d guessed. Many remembered giving a higher number than they really had to things that, as they now believed, had happened. So when a finding makes you say “of course”, try the opposite sentence. Would you have said “of course” to that one too?",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-psychology",
        "psych-mental-process",
        "psych-tip-of-the-tongue",
        "psych-hindsight-bias"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l1-x1",
     "after": 1,
     "type": "sort",
     "q": "Which of these can another person observe, and which are mental processes that somebody has to infer?",
     "buckets": [
      "Behavior",
      "Mental process"
     ],
     "items": [
      {
       "t": "Amara checks the door lock three times.",
       "b": 0,
       "why": "You could stand there and count how often she checks. Why she does it is another question."
      },
      {
       "t": "Amara remembers a burglary next door.",
       "b": 1,
       "why": "Nobody else can see her memory. She could tell you about it, and then the telling would be behavior."
      },
      {
       "t": "Tomás answers after six seconds.",
       "b": 0,
       "why": "You can measure six seconds with a clock. The pause is only a trace of something that happens inside him."
      },
      {
       "t": "Tomás doubts his answer.",
       "b": 1,
       "why": "His doubt is inside him. A long pause can be a sign of doubt, but it could also mean something else."
      },
      {
       "t": "A child hides behind her father.",
       "b": 0,
       "why": "Anybody in the room can see her hide. “She’s shy” would be an explanation."
      },
      {
       "t": "A child expects a loud noise.",
       "b": 1,
       "why": "Expecting something happens in the child’s mind. If she covered her ears, that would be behavior that suggests it."
      }
     ]
    },
    {
     "id": "e2u25-l1-x2",
     "after": 0,
     "type": "mcq",
     "q": "Why was it useful to ask speakers of Q’eqchi’ about the “tip of the tongue” feeling?",
     "options": [
      {
       "t": "Their language has no usual name for the feeling, so the feeling can’t come from the name.",
       "ok": true,
       "why": "If people have the same state without having an expression for it, then the words can’t have created it."
      },
      {
       "t": "Their language uses the tongue for this feeling more often than any other language does.",
       "why": "It was the other way around. Q’eqchi’ has no usual expression for the feeling."
      },
      {
       "t": "People who speak a Maya language forget fewer words than English speakers.",
       "why": "The study didn’t compare who forgets more. It asked whether the state exists there at all."
      },
      {
       "t": "It showed that sign languages have the same feeling.",
       "why": "That result came from a different study, with deaf signers in the United States."
      }
     ]
    },
    {
     "id": "e2u25-l1-x3",
     "after": 3,
     "type": "match",
     "q": "Everyone here is interested in loneliness. Match each question to the field that asks it.",
     "pairs": [
      [
       "Do lonely people notice unfriendly faces faster?",
       "Psychology",
       "This question asks what goes on inside a person who perceives something. Here it’s about attention."
      ],
      [
       "Are people lonelier in countries where more people live alone?",
       "Sociology",
       "This question compares whole societies and how they’re organized."
      ],
      [
       "Which brain networks are active when someone feels left out?",
       "Neuroscience",
       "This question looks at the nervous system itself."
      ],
      [
       "Does this patient, who has slept badly for months, need medical treatment?",
       "Psychiatry",
       "A doctor would ask this about one person’s health."
      ]
     ]
    },
    {
     "id": "e2u25-l1-x4",
     "after": 4,
     "type": "spot",
     "q": "A company writes a report after five workers pressed the wrong button on the same machine. Tap the parts that explain the mistake only by the **character** of the people.",
     "ask": "blames character",
     "parts": [
      "The five errors happened within one month. ",
      {
       "t": "The workers were simply careless.",
       "flag": true,
       "why": "This sentence judges the people. When five people make the same error, we should look at the button too."
      },
      " ",
      {
       "t": "The two buttons are the same size and color.",
       "flag": false,
       "why": "This sentence describes the situation. Buttons that look the same are easy to confuse."
      },
      " ",
      {
       "t": "All five errors happened on the night shift, under weak light.",
       "flag": false,
       "why": "This sentence reports the conditions during the errors, and they could be a cause."
      },
      " ",
      {
       "t": "Lazy people will always find a way to press the wrong thing.",
       "flag": true,
       "why": "This sentence blames a type of person. You also can’t test it, because it fits every possible result."
      }
     ]
    },
    {
     "id": "e2u25-l1-x5",
     "after": 7,
     "type": "mcq",
     "q": "Priya reads that people who sleep badly remember less the next day. “Everybody knows that,” she says. What’s the best way to check for hindsight bias?",
     "options": [
      {
       "t": "Ask whether the opposite result would also have sounded obvious.",
       "ok": true,
       "why": "If both results feel like common sense, then that feeling tells us little, and the study tells us more."
      },
      {
       "t": "Decide that the study was a waste of time, because its result was expected.",
       "why": "Expected results still need testing. Sometimes the obvious thing turns out to be wrong."
      },
      {
       "t": "Look for a study with a result that surprises her more.",
       "why": "A result isn’t more likely to be true because it surprises people."
      },
      {
       "t": "Ask a friend who also believes it.",
       "why": "Her friend may have the same feeling of “I knew it”, so asking wouldn’t test anything."
      }
     ]
    },
    {
     "id": "e2u25-l1-x6",
     "after": 7,
     "type": "explain",
     "q": "A friend says: “You can’t study the mind scientifically, because nobody can see it.” Answer your friend, and use one study from this lesson.",
     "size": "3–4 sentences",
     "model": "It’s true that nobody can see a mental process. But it leaves traces in what people do and say, and those can be observed and counted. In 1966, students who were stuck on a word could often guess its first letter or its number of syllables. They were right more often than chance allows, so part of the word had to be in memory. Researchers can still choose a wrong explanation, and that’s why they test it against others.",
     "points": [
      "Agrees that mental processes can’t be seen directly",
      "Says that they leave traces in behavior",
      "Uses a study from the lesson",
      "Mentions that the conclusion has to be tested"
     ]
    }
   ],
   "apply": {
    "intro": "Two small tasks with paper and pencil, or a phone note. Nobody else has to take part.",
    "tasks": [
     {
      "t": "Catch a word on the tip of your tongue",
      "how": [
       "The next time a word or a name won’t come, wait a moment before you look it up.",
       "Write down what you *do* have: the first letter, the length, a word that sounds like it, a picture.",
       "Then look it up, or wait until it comes by itself. Compare."
      ],
      "write": "The word was… What I already had… What was right about it…"
     },
     {
      "t": "Find two handles",
      "how": [
       "Look for two things at home or in a public place that are easy to mix up: switches, keys, bottles, buttons.",
       "Write down why a careful person could get them wrong.",
       "Think of one small change that a hand or an eye would notice."
      ],
      "write": "The two things… Why they’re easy to mix up… My change…"
     }
    ],
    "proof": "A short note about one lost word, or about two things that are easy to mix up and how to tell them apart."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 1.1, “What Is Psychology?”, and Section 1.3, “Contemporary Psychology”"
    }
   ],
   "sources": [
    {
     "t": "Brown, R. & McNeill, D. (1966), The “tip of the tongue” phenomenon, Journal of Verbal Learning and Verbal Behavior 5: 325–337",
     "url": "https://doi.org/10.1016/S0022-5371(66)80040-3"
    },
    {
     "t": "Schwartz, B. L. (1999), Sparkling at the end of the tongue: The etiology of tip-of-the-tongue phenomenology, Psychonomic Bulletin & Review 6: 379–393",
     "url": "https://doi.org/10.3758/BF03210827"
    },
    {
     "t": "Brennen, T., Vikan, A. & Dybdahl, R. (2007), Are tip-of-the-tongue states universal? Evidence from the speakers of an unwritten language, Memory 15: 167–176",
     "url": "https://doi.org/10.1080/09658210601164743"
    },
    {
     "t": "Thompson, R., Emmorey, K. & Gollan, T. H. (2005), “Tip of the fingers” experiences by deaf signers, Psychological Science 16: 856–860",
     "url": "https://doi.org/10.1111/j.1467-9280.2005.01626.x"
    },
    {
     "t": "Fitts, P. M. & Jones, R. E. (1947), Analysis of factors contributing to 460 “pilot-error” experiences in operating aircraft controls (US Defense Technical Information Center)",
     "url": "https://apps.dtic.mil/sti/pdfs/ADA800143.pdf"
    },
    {
     "t": "US Code of Federal Regulations, Title 14, § 25.781, Cockpit control knob shape",
     "url": "https://www.ecfr.gov/current/title-14/section-25.781"
    },
    {
     "t": "Fischhoff, B. & Beyth, R. (1975), “I knew it would happen”: Remembered probabilities of once-future things, Organizational Behavior and Human Performance 13: 1–16",
     "url": "https://doi.org/10.1016/0030-5073(75)90002-1"
    }
   ]
  },
  {
   "id": "e2u25-l2",
   "title": "A short history with more than one starting place",
   "minutes": 80,
   "hook": {
    "q": "By 1895, Mary Whiton Calkins had finished everything that Harvard University asked for in a doctorate in psychology. Her professors called her work excellent. What did Harvard do?",
    "options": [
     "It gave her the degree with honors",
     "It refused the degree, because she was a woman",
     "It asked her to write a second book first"
    ],
    "answer": 1,
    "reveal": "**It refused.** Calkins never got the degree from Harvard. She had already started a laboratory at Wellesley College, and she went on working there. In 1905, she became the first woman to lead the American Psychological Association. A history of psychology has to ask who was in the room, and who was kept outside."
   },
   "goals": [
    "Explain why 1879 is a useful date, and why it isn’t the whole beginning",
    "Name early centers of psychology on several continents",
    "Compare four ways of doing psychology: introspection, behaviorism, psychoanalysis and cognitive psychology",
    "Say what is kept from Freud today, and what isn’t"
   ],
   "learn": [
    {
     "h": "A click and a key in Leipzig",
     "body": [
      {
       "lead": "A student in Leipzig, Germany, hears a sound, and presses a telegraph key as fast as he can. A clock measures the time in thousandths of a second."
      },
      "It looks like a game. It was one of the first experiments in the laboratory of **Wilhelm Wundt**, a professor who had trained as a doctor. Textbooks often give the year 1879 as the birth of psychology, because around then his laboratory began its own research with students.",
      "Wundt wanted to measure the simplest parts of experience: how long it takes to notice, to tell apart, to choose. His trained observers also reported what they noticed in themselves. This is called **[[psych-introspection|introspection]]**.",
      "He also believed that a laboratory has limits. Language, religion and customs can’t be studied with a key and a clock, he argued. So he wrote ten more volumes about them. Many short histories forget that half."
     ]
    },
    {
     "h": "The questions are much older",
     "body": [
      "A laboratory can have a birthday. A question can’t. People have studied the mind for as long as we have texts.",
      {
       "list": [
        "**South and East Asia:** more than two thousand years ago, Buddhist teachers trained people to observe their own feelings and thoughts moment by moment. Their schools made long, ordered lists of mental states.",
        "**Greece:** Aristotle wrote a whole book about memory, and asked why one memory brings up another.",
        "**Cairo, early 1000s:** in his *Book of Optics*, Ibn al-Haytham argued that seeing isn’t finished in the eye. We compare, remember and judge, so fast that we don’t notice. You met him in the lesson *Scholarship in the Islamic world, and how knowledge traveled*. Psychologists still study that idea, and the lesson *How the brain fills in what’s missing* comes back to it."
       ]
      },
      "What was new in the 1800s was the attempt to **measure**. In 1850, Hermann von Helmholtz measured how fast a signal runs along a nerve. In 1860, Gustav Fechner published a book on how the strength of a light or a weight is related to the strength of what we feel. Wundt could build on both."
     ]
    },
    {
     "h": "Many laboratories, soon after",
     "body": [
      "Students came to Leipzig from many countries and carried the idea home. Others built on teachers elsewhere. Within about forty years, there were laboratories on several continents.",
      {
       "fig": "<svg viewBox=\"0 0 340 470\"><path class=\"d-soft\" d=\"M34 20 L34 440\" stroke-width=\"3\"/><circle class=\"d-sage\" cx=\"34\" cy=\"28\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"28\">early 1000s · Cairo</text><text class=\"s\" x=\"54\" y=\"45\">Ibn al-Haytham: seeing needs judgment</text><circle class=\"d-lup\" cx=\"34\" cy=\"80\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"80\">1860 · Leipzig</text><text class=\"s\" x=\"54\" y=\"97\">Fechner measures sensations</text><circle class=\"d-lup\" cx=\"34\" cy=\"132\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"132\">1879 · Leipzig</text><text class=\"s\" x=\"54\" y=\"149\">Wundt’s laboratory begins its research</text><circle class=\"d-lup\" cx=\"34\" cy=\"184\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"184\">1899 · Buenos Aires</text><text class=\"s\" x=\"54\" y=\"201\">Horacio Piñero opens a laboratory</text><circle class=\"d-lup\" cx=\"34\" cy=\"236\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"236\">1903 · Tokyo</text><text class=\"s\" x=\"54\" y=\"253\">Yujiro Motora’s laboratory</text><circle class=\"d-gold\" cx=\"34\" cy=\"288\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"288\">1913 · Baltimore</text><text class=\"s\" x=\"54\" y=\"305\">Watson: study only behavior</text><circle class=\"d-lup\" cx=\"34\" cy=\"340\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"340\">about 1915–1917</text><text class=\"s\" x=\"54\" y=\"357\">laboratories in Kolkata and Beijing</text><circle class=\"d-gold\" cx=\"34\" cy=\"392\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"392\">1950s–1960s</text><text class=\"s\" x=\"54\" y=\"409\">the mind comes back: cognition</text><circle class=\"d-gold\" cx=\"34\" cy=\"436\" r=\"8\" stroke-width=\"2\"/><text x=\"54\" y=\"436\">1970s · Manila</text><text class=\"s\" x=\"54\" y=\"453\">a psychology in Filipino terms</text></svg>",
       "alt": "A timeline from top to bottom. Early 1000s, Cairo: Ibn al-Haytham. 1860, Leipzig: Fechner. 1879, Leipzig: Wundt’s laboratory. 1899, Buenos Aires: Horacio Piñero. 1903, Tokyo: Yujiro Motora. 1913, Baltimore: Watson. About 1915 to 1917: laboratories in Kolkata and Beijing. 1950s to 1960s: cognition. 1970s, Manila: a psychology in Filipino terms.",
       "cap": "Some starting places. The spaces between the points aren’t to scale."
      },
      "In the United States, **William James** wrote *The Principles of Psychology* (1890). He cared less about the parts of the mind than about its use. What is a habit *for*? What is attention *for*?",
      "**Yujiro Motora** took his doctorate at Johns Hopkins University, and then taught the new subject in Tokyo. In Kolkata (then Calcutta), N. N. Sen Gupta led one of India’s first laboratories. In Beijing, a laboratory opened at Peking University in 1917. Its president, Cai Yuanpei, had studied in Leipzig himself."
     ]
    },
    {
     "h": "Four big answers to “How should we study people?”",
     "body": [
      "The new science soon had arguments. That’s normal in a science. Each group could see something that the others missed.",
      {
       "table": [
        [
         "Approach",
         "What it said",
         "What’s left of it"
        ],
        [
         "**Introspection** (Wundt’s time)",
         "Train people to observe their own experience.",
         "Careful reports and reaction times are still used. Alone, such reports proved hard to check."
        ],
        [
         "**[[psych-psychoanalysis|Psychoanalysis]]** (Freud, from the 1890s)",
         "Hidden wishes and conflicts shape us. Talking can bring them out.",
         "The question of what we do without noticing, and the idea that talking can help."
        ],
        [
         "**[[psych-behaviorism|Behaviorism]]** (Watson 1913, later Skinner)",
         "Leave out the mind. Study what can be observed.",
         "Strict methods, and much of what we know about learning and habits."
        ],
        [
         "**[[psych-cognitive-psychology|Cognitive psychology]]** (from the 1950s)",
         "The mind handles information. We can test ideas about it through behavior.",
         "The main approach to memory, attention and thinking today."
        ]
       ]
      },
      "A fifth group asked how we see *wholes*: a face, a melody, a flock of birds. You’ll find it in {{gestalt-in-design}}. Its founders worked in Germany. After 1933, the Nazi government drove Jewish scholars and others out of the universities, and psychology lost many people there.",
      "In Moscow, **Lev Vygotsky** and **Alexander Luria** asked how language and culture shape thinking. You’ll meet them again in this primer."
     ]
    },
    {
     "h": "What about Freud?",
     "body": [
      "Ask people to name a psychologist, and many say Sigmund Freud. He was a doctor for nerves in Vienna, and a great writer. So what do researchers keep?",
      {
       "list": [
        "**Kept, in a changed form:** a lot happens in the mind without our noticing. Early experience can matter. Being listened to can help. Modern talking treatments that grew out of his work have been tested, and some of them do help.",
        "**Not kept as science:** a dictionary of dream symbols, or his fixed stages of childhood desire. He built large claims on a small number of patients. Many claims could explain any result, so no result could show that they were wrong."
       ]
      },
      {
       "key": "An idea can be very important in history without being right. Ask two questions: What did it change? And does the evidence support it?"
      }
     ]
    },
    {
     "h": "Who was left out, and what grew from that",
     "body": [
      "For a long time, a small group of people chose the questions. Many women and people of color were refused places, degrees or jobs. In 1920, Francis Cecil Sumner became the first African American to earn a doctorate in psychology in the United States. He then built up the department at Howard University, where many Black psychologists were trained.",
      "Psychology also did harm. Some psychologists used tests to rank peoples and to support unjust laws. The lesson *Intelligence: what tests measure, and a history of misuse* tells that story.",
      "In many countries, people learned a psychology that had been made elsewhere, in another language. In the 1970s, **Virgilio Enriquez** in the Philippines asked what a psychology would be like if it began at home. He and his colleagues built it on Filipino words. One is *kapwa*: the self that is shared with others, so that the other person isn’t simply “other”. Work of this kind is often called **[[psych-indigenous-psychology|indigenous psychology]]**. Similar movements grew in India, Taiwan, Mexico and elsewhere."
     ]
    },
    {
     "h": "Your turn",
     "body": [
      "Mei is afraid of dogs. Four people explain it. Which approach from the table does each one sound like?",
      {
       "ol": [
        "“A dog knocked her over once, and since then dogs and pain belong together for her. Let’s change what she does, step by step.”",
        "“The dog stands for something else that she’s afraid of and doesn’t know about.”",
        "“She thinks that every dog will bite. Let’s look at that expectation and test it.”",
        "“Please describe exactly what you notice in yourself when the dog comes in.”"
       ]
      },
      "**Answers.** (1) Behaviorism: it looks at events and actions. (2) Psychoanalysis: a hidden meaning. How could we find out that this is wrong? (3) Cognitive psychology: what she expects. (4) Introspection. Many therapists today combine 1 and 3, and ask question 4 on the way."
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the truth"
        ],
        [
         "“Psychology began in 1879 in one room.”",
         "That laboratory was important for teaching and research. The questions, and some measurements, are older."
        ],
        [
         "“Freud founded psychology.”",
         "He founded psychoanalysis. Laboratories were running before he was famous."
        ],
        [
         "“Behaviorists believed that people have no thoughts.”",
         "Most of them argued about method: a science should use what everyone can observe."
        ],
        [
         "“Old schools were simply wrong.”",
         "Each left tools that are still used. The mistakes helped later researchers, too."
        ]
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-introspection",
        "psych-behaviorism",
        "psych-psychoanalysis",
        "psych-cognitive-psychology",
        "psych-indigenous-psychology"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l2-x1",
     "after": 2,
     "type": "order",
     "q": "Put these in order, from the earliest to the latest.",
     "items": [
      {
       "t": "Ibn al-Haytham writes that seeing needs comparison and judgment",
       "why": "Ibn al-Haytham wrote this in Cairo in the early 1000s."
      },
      {
       "t": "Fechner publishes measurements of sensation",
       "why": "Fechner’s book came out in 1860. It gave Wundt something to build on."
      },
      {
       "t": "Wundt’s laboratory begins its research",
       "why": "Wundt’s laboratory in Leipzig began its research around 1879."
      },
      {
       "t": "Watson says that psychology should study only behavior",
       "why": "Watson wrote this in 1913, partly as an answer to introspection."
      },
      {
       "t": "Cognitive psychology brings mental processes back",
       "why": "This began in the 1950s, when there were new ways to test ideas about the mind."
      }
     ]
    },
    {
     "id": "e2u25-l2-x2",
     "after": 3,
     "type": "match",
     "q": "Match each sentence to the approach it fits.",
     "pairs": [
      [
       "“Count how often the rat presses the bar. Leave its feelings out of the report.”",
       "Behaviorism",
       "Behaviorists report only what can be observed, so the rat’s feelings stay out."
      ],
      [
       "“Tell me your dream. What might it be hiding?”",
       "Psychoanalysis",
       "Psychoanalysts look for a hidden meaning in a dream."
      ],
      [
       "“People forget the list when we interrupt them. So where was it stored?”",
       "Cognitive psychology",
       "Here, behavior (forgetting the list) is used to test an idea about memory."
      ],
      [
       "“Describe the taste, part by part, exactly as you notice it.”",
       "Introspection",
       "In introspection, a trained person reports their own experience."
      ]
     ]
    },
    {
     "id": "e2u25-l2-x3",
     "after": 1,
     "type": "mcq",
     "q": "Textbooks often give 1879 as the year psychology began. What’s the fairest thing to say about that year?",
     "options": [
      {
       "t": "It’s a useful sign for the start of research in Wundt’s laboratory.",
       "ok": true,
       "why": "The date marks a place where students did research. People had asked questions about the mind long before that."
      },
      {
       "t": "It’s the year in which people first asked how the mind works.",
       "why": "People in many regions had asked and written about this for more than two thousand years."
      },
      {
       "t": "It’s the first time that anybody measured anything about nerves or sensation, anywhere.",
       "why": "Helmholtz measured nerve speed in 1850, and Fechner’s book appeared in 1860."
      },
      {
       "t": "It’s a mistake, because Wundt had no laboratory.",
       "why": "Wundt did have a laboratory. The debate is about how much one date can stand for."
      }
     ]
    },
    {
     "id": "e2u25-l2-x4",
     "after": 4,
     "type": "sort",
     "q": "Which ideas from Freud’s circle are kept today in some form, and which aren’t supported by evidence?",
     "buckets": [
      "Kept in some form",
      "Not supported"
     ],
     "items": [
      {
       "t": "A lot in the mind happens without our noticing.",
       "b": 0,
       "why": "Later research agrees with this, though its picture of the unnoticed mind is different from Freud’s."
      },
      {
       "t": "An umbrella in a dream has one fixed hidden meaning.",
       "b": 1,
       "why": "There’s no good evidence that dream symbols have fixed meanings you could look up in a dictionary."
      },
      {
       "t": "Talking with a trained person can help.",
       "b": 0,
       "why": "Studies support several kinds of treatment in which people talk with a trained person."
      },
      {
       "t": "All children pass through Freud’s fixed stages of desire.",
       "b": 1,
       "why": "Research on children hasn’t supported these stages."
      },
      {
       "t": "Experiences in childhood can matter later.",
       "b": 0,
       "why": "Childhood experiences can matter later, but they don’t decide everything."
      }
     ]
    },
    {
     "id": "e2u25-l2-x5",
     "after": 5,
     "type": "mcq",
     "q": "What did Virgilio Enriquez want to change?",
     "options": [
      {
       "t": "He wanted Filipino psychology to begin with Filipino ideas and words.",
       "ok": true,
       "why": "*Kapwa* is one of the Filipino ideas that he and his colleagues worked with."
      },
      {
       "t": "He wanted psychologists in Manila to translate Wundt’s ten volumes as carefully as possible.",
       "why": "Enriquez wanted the opposite. He didn’t want to begin with imported ideas."
      },
      {
       "t": "He wanted to show that culture makes no difference to the mind.",
       "why": "Enriquez argued that culture and language matter from the first question on."
      },
      {
       "t": "He wanted to end all research with experiments.",
       "why": "Enriquez criticized methods that didn’t fit people’s lives. He didn’t ask for an end to research."
      }
     ]
    },
    {
     "id": "e2u25-l2-x6",
     "after": 5,
     "type": "explain",
     "q": "Why does it matter **who** does psychology? Explain it with one example from this lesson.",
     "size": "3–4 sentences",
     "model": "The people who do research choose the questions, the words and the people they study. When a group is kept out, some questions are never asked. Harvard refused Calkins her degree because she was a woman, and many other people had no chance to do research at all. In the Philippines, Enriquez started from Filipino ideas such as kapwa, and that led to new questions about the self and others.",
     "points": [
      "Says that researchers choose the questions or the methods",
      "Gives one example from the lesson",
      "Says what gets lost, or what was gained"
     ]
    }
   ],
   "apply": {
    "intro": "One task for a quiet moment. A pencil is enough.",
    "tasks": [
     {
      "t": "Be Wundt’s observer for one minute",
      "how": [
       "Choose something small and pleasant: a piece of fruit, a cup of tea, a sound outside, a warm stone in your hand.",
       "For one minute, notice only single parts: temperature, pressure, sweetness, pitch.",
       "Write five words. Then ask yourself: could somebody else check them? What could they check, and what couldn’t they?"
      ],
      "write": "My five words… What someone else could check… What only I know…"
     },
     {
      "t": "Find a word for the self",
      "how": [
       "Think of a language that you know, or ask someone who’d enjoy the question.",
       "Is there a word about people, respect, face or belonging that’s hard to translate?",
       "Write what a psychologist would miss without that word."
      ],
      "write": "The word… It means roughly… Without it, you’d miss…"
     }
    ],
    "proof": "Five words from one minute of careful noticing, or one word that’s hard to translate and why it matters."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 1.2, “History of Psychology”",
     "note": "The book tells mostly the European and US part. The lesson adds other places."
    }
   ],
   "sources": [
    {
     "t": "Kim, A., Wilhelm Maximilian Wundt, Stanford Encyclopedia of Philosophy",
     "url": "https://plato.stanford.edu/entries/wilhelm-wundt/"
    },
    {
     "t": "Howard, I. P. (1996), Alhazen’s neglected discoveries of visual phenomena, Perception 25: 1203–1217",
     "url": "https://doi.org/10.1068/p251203"
    },
    {
     "t": "Baker, D. B. (ed.) (2012), The Oxford Handbook of the History of Psychology: Global Perspectives, Oxford University Press",
     "url": "https://doi.org/10.1093/oxfordhb/9780195366556.001.0001"
    },
    {
     "t": "University of Tokyo, Department of Psychology: Timetable of significant events on the laboratory",
     "url": "https://www.l.u-tokyo.ac.jp/psy/psychoHP/history/english/timetab.html"
    },
    {
     "t": "Ibarra, M. F., Rodriguez Sturla, P. A. & Ferro, C. M. (2020), on Horacio Piñero, Enrique Mouchet and the laboratory of experimental psychology in Buenos Aires (in Spanish), Anuario de Investigaciones 27: 367–374",
     "url": "https://www.redalyc.org/journal/3691/369166429043/html/"
    },
    {
     "t": "Pe-Pua, R. & Protacio-Marcelino, E. (2000), Sikolohiyang Pilipino (Filipino psychology): A legacy of Virgilio G. Enriquez, Asian Journal of Social Psychology 3: 49–71",
     "url": "https://doi.org/10.1111/1467-839X.00054"
    },
    {
     "t": "American Psychological Association, Mary Whiton Calkins: 1905 APA President",
     "url": "https://www.apa.org/about/governance/president/bio-mary-whiton-calkins"
    }
   ]
  },
  {
   "id": "e2u25-l3",
   "title": "How do you measure a mind? Reaction times, brain scans and questionnaires",
   "minutes": 85,
   "hook": {
    "q": "In 2009, researchers put a salmon in a brain scanner, and showed it photos of people. A small spot in its brain seemed to react. What was special about this salmon?",
    "options": [
     "It had been trained for months",
     "It was dead",
     "It had grown up among people"
    ],
    "answer": 1,
    "reveal": "**It was dead.** Craig Bennett and his colleagues used it to show what happens when you check thousands of tiny brain spots and don’t correct for luck: some of them seem to react anyway. With the right correction, the spot disappeared. Good tools need careful users."
   },
   "goals": [
    "Explain what a reaction time can tell us about a mental process",
    "Compare EEG and fMRI, and say what each one records",
    "Spot three common traps in news about brain scans",
    "Say why asking people is useful, and what can go wrong with it"
   ],
   "learn": [
    {
     "h": "Catch the ruler",
     "body": [
      {
       "lead": "Here’s a psychology laboratory for the kitchen table. You need a ruler of 30 centimeters and a friend."
      },
      {
       "ol": [
        "Your friend holds the ruler at the top, so that it hangs down. You hold your thumb and finger open at the 0 mark, without touching it.",
        "Your friend lets go without warning. You catch it.",
        "Read the number at your thumb. Do it five times, and take the middle result."
       ]
      },
      "The further it falls, the slower you were. A fall of 10 centimeters takes about 0.14 seconds, 20 centimeters about 0.20, and 30 centimeters about 0.25.",
      "You can’t see the ruler well? Let your friend tap your other hand at the moment of letting go. No ruler, or no grip? Ask someone to clap at any moment within a minute, and say “yes” as fast as you can. You’ll notice the same small gap.",
      "That gap is your **[[psych-reaction-time|reaction time]]**. It feels like nothing. But in it, a signal has traveled to your brain, you’ve noticed it, and an order has traveled to your hand. A US study in 2015 tested almost 1,500 adults with a simple signal on a screen. The average was a little under a quarter of a second."
     ]
    },
    {
     "h": "What a fraction of a second can tell you",
     "body": [
      "In the 1860s, the Dutch doctor Franciscus Donders had a clever thought. If a task has one extra mental step, it should take longer. And the extra time should be the time of that step.",
      "So he compared tasks. In the simple one, there was one signal and one answer. In another, there were two signals, one on the right and one on the left, and each hand answered its own side. People were slower when they first had to find out which side it was. The difference was a small part of a second. It was one of the first times that somebody put a number on a choice.",
      {
       "fig": "<svg viewBox=\"0 0 340 214\"><text x=\"12\" y=\"24\">One signal, one answer</text><rect class=\"d-lup\" x=\"12\" y=\"34\" width=\"190\" height=\"34\" rx=\"6\" stroke-width=\"2\"/><text x=\"107\" y=\"56\" text-anchor=\"middle\">notice and move</text><text x=\"12\" y=\"98\">Two signals, two answers</text><rect class=\"d-lup\" x=\"12\" y=\"108\" width=\"190\" height=\"34\" rx=\"6\" stroke-width=\"2\"/><text x=\"107\" y=\"130\" text-anchor=\"middle\">notice and move</text><rect class=\"d-gold\" x=\"202\" y=\"108\" width=\"96\" height=\"34\" rx=\"6\" stroke-width=\"2\"/><text x=\"250\" y=\"130\" text-anchor=\"middle\">choose</text><path class=\"d-soft\" d=\"M202 72 L202 104\" stroke-width=\"2\" stroke-dasharray=\"4 4\"/><text class=\"s\" x=\"12\" y=\"172\">The extra length is the time for choosing.</text><text class=\"s\" x=\"12\" y=\"198\">A sketch, not measured data</text></svg>",
       "alt": "Two bars for time. The first, one signal and one answer, has one part: notice and move. The second, two signals and two answers, has the same part and an extra part: choose. The extra length is the time for choosing. A sketch, not measured data.",
       "cap": "Donders’ idea: take one time away from the other, and see what’s left."
      },
      "The method has a limit. An extra step can also change the other steps. Still, researchers compare times in this way to this day.",
      {
       "h": "Say the color, not the word"
      },
      "In 1935, John Ridley Stroop asked 100 students in Tennessee to name colors as fast as they could. With simple colored squares, 100 items took them about 63 seconds. Then the colors were ink, and the ink formed the *wrong* word: “red” printed in blue. Now it took about 110 seconds.",
      "This is the **[[psych-stroop-effect|Stroop effect]]**, and it has been repeated many hundreds of times. For a practiced reader, reading starts by itself. The word gets in the way, even when you want to ignore it.",
      {
       "tip": "You don’t need colors to try it. Ask a friend to say “high” in a low voice and “low” in a high voice, in any order. Name the *voice*, not the word. Or count the digits in **4 4** and in **2 2 2**. You have to hold back the answer that comes first."
      }
     ]
    },
    {
     "h": "Listening to the brain",
     "body": [
      "A stopwatch only sees the beginning and the end. Two other tools look in between.",
      "**[[psych-eeg|EEG]]** uses small sensors on the head. Groups of nerve cells that work together make tiny electrical changes, and the sensors pick them up. The German doctor Hans Berger published the first recordings from people in 1929. EEG is very fast. It shows *when* something happens, to a few thousandths of a second. It’s poor at showing exactly *where*.",
      "**[[psych-fmri|fMRI]]** is used in a large, loud, tube-shaped scanner. It doesn’t see thoughts, and it doesn’t even record nerve signals directly. When a part of the brain works harder, more fresh blood flows there. The scanner picks up that change. It shows *where* within a few millimeters. But blood is slow: the change is strongest about five seconds later.",
      {
       "key": "The colored spots on a brain scan aren’t light in the brain. They’re the result of statistics: places where the signal differed between two tasks."
      }
     ]
    },
    {
     "h": "Three traps in brain news",
     "body": [
      {
       "ol": [
        "**Luck.** A scan has many thousands of tiny spots. Test them all, and some will seem to react by chance. That’s the lesson of the salmon. Serious studies correct for this.",
        "**Going backward.** “This area is active in fear. It was active now. So the person was afraid.” This is called **[[psych-reverse-inference|reverse inference]]**. It’s weak, because one area takes part in many things. If it’s raining, the street is wet. If the street is wet, somebody may have washed a car.",
        "**Too few people.** In 2022, Scott Marek and colleagues used scans from about 50,000 people. They asked how well brain differences between people go together with things like test scores. The links were small, and it took *thousands* of people to find them reliably. A typical study had about 25."
       ]
      },
      "The third point doesn’t make all small studies useless. Studying a few people very thoroughly, many times, can teach us a lot. But a headline such as “Scientists find the brain area for kindness” should be read calmly and carefully."
     ]
    },
    {
     "h": "You can also just ask",
     "body": [
      "How strong is your pain? Do you feel at home in this town? No scanner can answer that for you. Only you know, so researchers ask.",
      "{{survey-design}} shows how to write good questions. Psychology adds a special difficulty: here, the thing to be measured is inside the person who fills in the form.",
      {
       "list": [
        "**We don’t always know.** People are good at saying what they feel. They’re less good at saying *why* they did something.",
        "**We like to look good.** Most people prefer to be seen as fair, tidy and hard-working. Anonymous forms help.",
        "**Words change meaning.** What’s “often”? Twice a day, or twice a year? A translated question may ask something new.",
        "**Scales are used in different ways.** Some people hardly ever choose the ends of a scale. In some places that’s simply good manners."
       ]
      },
      "That’s why a serious questionnaire is tested for years. Does it give a similar result next month ([[reliability]])? Does it measure what it says ([[validity]])? A quiz in a magazine has usually been through none of that."
     ]
    },
    {
     "h": "Several tools are better than one",
     "body": [
      {
       "table": [
        [
         "Tool",
         "What it records",
         "Good at",
         "Can’t tell you alone"
        ],
        [
         "Reaction time",
         "How long an answer takes",
         "Small differences between tasks",
         "Why this person was slow today"
        ],
        [
         "EEG",
         "Electrical activity at the head",
         "*When* something happens",
         "Exactly where"
        ],
        [
         "fMRI",
         "Changes in blood oxygen",
         "*Where* activity changes",
         "What a person is thinking"
        ],
        [
         "Questionnaire",
         "What people say about themselves",
         "Feelings, views, history",
         "What they don’t notice or don’t want to say"
        ]
       ]
      },
      "No tool shows “the mind itself”. Each one gives a trace. When several different traces point the same way, we can trust the conclusion more.",
      {
       "h": "Your turn"
      },
      "A company says: “We scanned 16 people while they used our app. An area that’s known from studies of love was active. Our users love the app!” Find two traps, and suggest a simpler way to find out.",
      "**Answer.** It goes backward from an area to a feeling, and one area does many jobs. Also, 16 people can’t speak for all users, and we don’t know if luck was corrected for. A simpler way: ask users, without names, and look at whether they come back when nobody reminds them."
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the truth"
        ],
        [
         "“A brain scan shows what someone is thinking.”",
         "It shows where the signal changed. In special studies, computers can guess some things, after long training with one person who cooperates."
        ],
        [
         "“Numbers from a machine are facts. Answers from people are opinions.”",
         "Both have errors. Good research states them for both."
        ],
        [
         "“A slow reaction means a slow mind.”",
         "Sleep, age, the device, practice and worry all play a part. One test on one day says very little about a person."
        ],
        [
         "“Online tests tell me who I am.”",
         "Most have never been checked. Enjoy them like a horoscope."
        ]
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-reaction-time",
        "psych-stroop-effect",
        "psych-eeg",
        "psych-fmri",
        "psych-reverse-inference"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l3-x1",
     "after": 1,
     "type": "number",
     "q": "Fatima presses a key whenever a light comes on. Her average is **265** milliseconds. Then there are two lights and two keys, and she has to choose. Her average is **410** milliseconds. Using Donders’ idea, about how long did the extra step take?",
     "answer": 145,
     "tol": 1,
     "unit": "milliseconds",
     "why": "Subtract the simple time from the longer one: 410 − 265 = **145 milliseconds**. She needed about a seventh of a second to tell the lights apart and choose a key.",
     "wrongs": [
      {
       "v": 675,
       "tol": 1,
       "why": "You added the two times. The longer task already includes the simple one, so subtract."
      },
      {
       "v": 410,
       "tol": 1,
       "why": "410 milliseconds is the time for the whole second task, so it includes noticing the light and moving the finger."
      },
      {
       "v": 265,
       "tol": 1,
       "why": "265 milliseconds is the time for the simple task. The question asks how much time was added."
      }
     ]
    },
    {
     "id": "e2u25-l3-x2",
     "after": 1,
     "type": "mcq",
     "q": "Kenji names the ink color of the word “green”, printed in red. He’s slow. What does this show best?",
     "options": [
      {
       "t": "For a practiced reader, reading starts without being asked.",
       "ok": true,
       "why": "The meaning of the word comes to him by itself, and he has to push it aside before he can name the color."
      },
      {
       "t": "He has trouble telling red from green, so he needs an eye test.",
       "why": "If he couldn’t tell red from green, he’d be slow with plain color squares too. This effect appears in people who see colors well."
      },
      {
       "t": "He can’t read English quickly.",
       "why": "If he couldn’t read the word, it wouldn’t disturb him. He’s slow because he reads it so easily."
      },
      {
       "t": "Naming colors is impossible under pressure.",
       "why": "People name the colors of plain squares quickly. It’s the wrong word that slows them down."
      }
     ]
    },
    {
     "id": "e2u25-l3-x3",
     "after": 2,
     "type": "sort",
     "q": "Which tool fits each question better, EEG or fMRI?",
     "buckets": [
      "EEG",
      "fMRI"
     ],
     "items": [
      {
       "t": "How many milliseconds after a wrong note does the brain react?",
       "b": 0,
       "why": "You need exact timing for this question, and EEG is fast enough."
      },
      {
       "t": "Which small region changes its activity more for faces than for houses?",
       "b": 1,
       "why": "This question asks about a place in the brain, and fMRI can show places to within a few millimeters."
      },
      {
       "t": "Does a baby on a parent’s lap react to a new sound right away?",
       "b": 0,
       "why": "EEG sensors are light, so the baby can stay on the lap. A scanner is loud, and you have to lie still in it."
      },
      {
       "t": "Which deep areas take part when people find their way through a town?",
       "b": 1,
       "why": "EEG mostly picks up activity near the surface of the head. fMRI can show deeper areas."
      },
      {
       "t": "In what order do two reactions follow, 50 milliseconds apart?",
       "b": 0,
       "why": "The two reactions are only 50 milliseconds apart. Changes in the blood are far too slow to show that, but EEG can."
      }
     ]
    },
    {
     "id": "e2u25-l3-x4",
     "after": 3,
     "type": "spot",
     "q": "Tap the parts of this news text that go further than a scan can.",
     "ask": "claims too much",
     "parts": [
      {
       "t": "Researchers scanned 20 volunteers while they looked at photos of food.",
       "flag": false,
       "why": "This sentence only says what the researchers did. You may note that 20 people is a small group."
      },
      " ",
      {
       "t": "One area showed a stronger signal for cake than for bread.",
       "flag": false,
       "why": "This sentence carefully describes a difference between two conditions."
      },
      " ",
      {
       "t": "This proves that the volunteers felt guilty about cake.",
       "flag": true,
       "why": "The writer sees an active area and concludes that there was a feeling. Nobody asked the volunteers."
      },
      " ",
      {
       "t": "Scientists have now found the brain’s cake center.",
       "flag": true,
       "why": "One stronger spot isn’t a “center” for one thing. Brain areas take part in many tasks."
      },
      " ",
      {
       "t": "The team plans to repeat the study with a larger group.",
       "flag": false,
       "why": "It’s good practice to repeat a study with a larger group."
      }
     ]
    },
    {
     "id": "e2u25-l3-x5",
     "after": 4,
     "type": "match",
     "q": "A questionnaire went wrong. Match each case to the problem.",
     "pairs": [
      [
       "Half of the people read “often” as “daily”, the others as “monthly”.",
       "Words change meaning",
       "The word “often” means different amounts to different people."
      ],
      [
       "Nearly everybody says that they always wash their hands. Observers in the restroom see less.",
       "We like to look good",
       "People tend to give the answer that makes them sound better."
      ],
      [
       "Shoppers give a reason for choosing one jar, but tests show that this reason didn’t cause their choice.",
       "We don’t always know",
       "The shoppers can feel sure about their reason and still be mistaken."
      ],
      [
       "In one town, almost nobody marks 1 or 10, however strong the feeling is.",
       "Scales are used in different ways",
       "People there may avoid 1 and 10 out of habit or good manners. It doesn’t have to mean that their feelings are weaker."
      ]
     ]
    },
    {
     "id": "e2u25-l3-x6",
     "after": 5,
     "type": "explain",
     "q": "A friend says: “Why ask people how they feel? Just scan their brains. That’s objective.” What would you answer?",
     "size": "3–4 sentences",
     "model": "A scan is useful, but it records changes in blood oxygen, not feelings. The same area can be active for many reasons, so we can’t simply go back from the picture to the feeling. In fact, researchers learn what an area may have to do with a feeling by asking people as well. Questionnaires have their own errors, so it’s best to use several tools and see whether they agree.",
     "points": [
      "Says what a scan really records",
      "Explains that one area has many jobs",
      "Says what asking people adds",
      "Suggests using more than one tool"
     ]
    }
   ],
   "apply": {
    "intro": "Choose one. If you ask someone to join in, tell them what it’s for, and let them say no.",
    "tasks": [
     {
      "t": "Your own reaction times",
      "how": [
       "Do the ruler test, or another version from the first part, five times in the morning and five times when you’re tired.",
       "Write down the middle result of each five.",
       "Think about what else was different: light, noise, practice. Which of these could explain the difference?"
      ],
      "write": "Morning… Tired… Other explanations…"
     },
     {
      "t": "Read one brain headline",
      "how": [
       "Find a news text with “brain” in the title.",
       "Look for the number of people, for what was compared with what, and for any step from an area back to a feeling.",
       "Write a calmer headline."
      ],
      "write": "The headline… What I found… My calmer headline…"
     }
    ],
    "proof": "Two middle results with another possible explanation, or one calmer headline."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 2.2, “Approaches to Research”, and the part on brain imaging in Section 3.4, “The Brain and Spinal Cord”"
    }
   ],
   "sources": [
    {
     "t": "Woods, D. L. et al. (2015), Factors influencing the latency of simple reaction time, Frontiers in Human Neuroscience 9: 131",
     "url": "https://doi.org/10.3389/fnhum.2015.00131"
    },
    {
     "t": "Stroop, J. R. (1935), Studies of interference in serial verbal reactions, Journal of Experimental Psychology 18: 643–662 (full text at Classics in the History of Psychology)",
     "url": "https://psychclassics.yorku.ca/Stroop/"
    },
    {
     "t": "MacLeod, C. M. (1991), Half a century of research on the Stroop effect: An integrative review, Psychological Bulletin 109: 163–203",
     "url": "https://pubmed.ncbi.nlm.nih.gov/2034749/"
    },
    {
     "t": "Radboud University, Donders Institute: Biography F. C. Donders",
     "url": "https://www.ru.nl/en/donders-institute/about-us/about-fc-donders"
    },
    {
     "t": "Bennett, C. M. et al. (2009), Neural correlates of interspecies perspective taking in the post-mortem Atlantic salmon: An argument for multiple comparisons correction, NeuroImage 47 (Supplement 1)",
     "url": "https://doi.org/10.1016/S1053-8119(09)71202-9"
    },
    {
     "t": "Poldrack, R. A. (2006), Can cognitive processes be inferred from neuroimaging data?, Trends in Cognitive Sciences 10: 59–63",
     "url": "https://doi.org/10.1016/j.tics.2005.12.004"
    },
    {
     "t": "Marek, S. et al. (2022), Reproducible brain-wide association studies require thousands of individuals, Nature 603: 654–660",
     "url": "https://doi.org/10.1038/s41586-022-04492-9"
    }
   ]
  },
  {
   "id": "e2u25-l4",
   "title": "Neurons: how one cell talks to the next",
   "minutes": 85,
   "hook": {
    "q": "For decades, books said that a human brain has 100 billion nerve cells. How did a team in Brazil finally count them, in 2009?",
    "options": [
     "With a very strong brain scanner",
     "By turning whole brains into an even liquid, and counting a sample",
     "By counting one thin slice and multiplying"
    ],
    "answer": 1,
    "reveal": "**They made a “brain soup”.** The brains had been donated after death. Suzana Herculano-Houzel and her colleagues dissolved the tissue, but kept the center of each cell whole. Then they counted those centers in small samples. The result was about **86 billion** neurons. The team studied four men between 50 and 71, so for other people the number may differ."
   },
   "goals": [
    "Name the main parts of a neuron, and say what each one does",
    "Describe the electrical signal inside a neuron, and the chemical step between two neurons",
    "Explain why one neurotransmitter can’t be “the happiness chemical”",
    "Judge a claim about a “chemical imbalance”"
   ],
   "learn": [
    {
     "h": "An idea at three in the morning",
     "body": [
      {
       "lead": "One spring night around 1920, the scientist Otto Loewi woke up in Graz, Austria, with a wonderful idea. He wrote it on a scrap of paper and went back to sleep. In the morning, he couldn’t read his own writing."
      },
      "The next night, he said, the idea came back at three o’clock. This time he got up and went straight to his laboratory.",
      "The question was an old one. Nerve cells send signals with electricity. But how does the signal get from one cell to the *next*? As a spark? Or with a chemical?",
      "Loewi took the hearts of two frogs and kept them beating in salt water. He stimulated a nerve of the first heart that makes it slow down. Then he moved the liquid from the first heart to the second one. No nerve touched the second heart. It slowed down all the same.",
      "So something in the *liquid* carried the message. In 1936, Loewi and Henry Dale received a Nobel Prize for this work. Loewi told the story of the dream many years later, and the details don’t always match. But the experiment has held up."
     ]
    },
    {
     "h": "A cell with arms and one long cable",
     "body": [
      "A **[[psych-neuron|neuron]]** is a nerve cell. Neurons come in many shapes, but most have the same parts.",
      {
       "fig": "<svg viewBox=\"0 0 340 236\"><defs><marker id=\"e2u25-l4-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs><path class=\"d-ink\" d=\"M56 96 L34 70 L14 66 M34 70 L30 48 M52 110 L26 112 L8 100 M26 112 L10 128 M58 124 L40 148 L18 154 M40 148 L42 170\" stroke-width=\"3\" stroke-linecap=\"round\"/><path class=\"d-ink\" d=\"M96 110 L282 110\" stroke-width=\"3\"/><circle class=\"d-lup\" cx=\"76\" cy=\"110\" r=\"25\" stroke-width=\"2\"/><circle class=\"d-gold\" cx=\"76\" cy=\"110\" r=\"8\" stroke-width=\"2\"/><rect class=\"d-sage\" x=\"116\" y=\"101\" width=\"42\" height=\"18\" rx=\"9\" stroke-width=\"2\"/><rect class=\"d-sage\" x=\"168\" y=\"101\" width=\"42\" height=\"18\" rx=\"9\" stroke-width=\"2\"/><rect class=\"d-sage\" x=\"220\" y=\"101\" width=\"42\" height=\"18\" rx=\"9\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M282 110 L308 84 M282 110 L312 110 M282 110 L308 136\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle class=\"d-rose\" cx=\"311\" cy=\"81\" r=\"7\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"316\" cy=\"110\" r=\"7\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"311\" cy=\"139\" r=\"7\" stroke-width=\"2\"/><text x=\"8\" y=\"26\">Dendrites</text><path class=\"d-soft\" d=\"M32 32 L31 44\" stroke-width=\"1.5\"/><text x=\"70\" y=\"62\">Cell body</text><path class=\"d-soft\" d=\"M92 67 L82 82\" stroke-width=\"1.5\"/><text x=\"170\" y=\"78\">Myelin</text><path class=\"d-soft\" d=\"M190 83 L190 98\" stroke-width=\"1.5\"/><text x=\"132\" y=\"150\">Axon</text><path class=\"d-soft\" d=\"M154 138 L163 114\" stroke-width=\"1.5\"/><text x=\"332\" y=\"62\" text-anchor=\"end\">Endings</text><path class=\"d-ink\" d=\"M66 196 L286 196\" stroke-width=\"2\" marker-end=\"url(#e2u25-l4-a)\"/><text class=\"s\" x=\"170\" y=\"218\" text-anchor=\"middle\">The signal travels this way</text></svg>",
       "alt": "A neuron drawn from left to right. Branches called dendrites lead to a round cell body with a center. One long axon leaves the cell body. It’s wrapped in pieces of myelin with small gaps between them. At the right it splits into three branches with rounded endings. An arrow shows that the signal travels from left to right.",
       "cap": "The main parts of a neuron. In real life the axon is much longer and thinner."
      },
      {
       "list": [
        "**Dendrites** are the branches that receive messages, often from thousands of other cells.",
        "The **cell body** keeps the cell alive. Here the messages add up.",
        "The **axon** is the one long cable that carries the cell’s own signal away. Some are shorter than a millimeter. Some reach from your lower back to your toes.",
        "**[[psych-myelin|Myelin]]** is a fatty cover around many axons. It makes the signal much faster. In multiple sclerosis, this cover is damaged, and signals slow down or get lost.",
        "The **endings** pass the message on."
       ]
      },
      "Neurons aren’t alone. About as many other cells, mostly **glia**, feed and protect them, make the myelin and help keep the signals in order."
     ]
    },
    {
     "h": "Inside the cell: all or nothing",
     "body": [
      "A resting neuron is like a small battery. There’s slightly more negative charge inside than outside. Pumps in its skin keep it ready.",
      "Messages arrive the whole time. Some say “go”, others say “wait”. If enough “go” comes together, tiny gates open at the start of the axon. Charged sodium rushes in, and the inside turns positive for about a thousandth of a second. This opens the next gates, and those open the next. The change runs along the axon like a wave through a stadium. This is the **[[psych-action-potential|action potential]]**. People also say that the neuron *fires*.",
      {
       "key": "A neuron fires fully, or it doesn’t fire. There’s no half signal."
      },
      "So how can you tell a soft touch from a firm one? A stronger touch makes neurons fire **more often**, and brings in **more** neurons. It works like knocking on a door. You can’t send half a knock, but you can knock faster, or bring friends.",
      "The fastest axons carry signals at about 100 meters a second. Thin ones without myelin manage about one. That’s why you feel a stubbed toe twice: first the bump, and then, a moment later, the slow, dull pain."
     ]
    },
    {
     "h": "Between the cells: a tiny gap",
     "body": [
      "The place where one neuron meets the next is called a **[[psych-synapse|synapse]]**. At most of them, there’s a gap. It’s about 20 millionths of a millimeter wide. The electrical signal stops here, and chemistry takes over.",
      {
       "fig": "<svg viewBox=\"0 0 340 330\"><path class=\"d-lup\" d=\"M120 6 L120 50 C70 60 56 90 62 122 C66 140 90 144 170 144 C250 144 274 140 278 122 C284 90 270 60 220 50 L220 6\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">Sender</text><circle class=\"d-gold\" cx=\"112\" cy=\"92\" r=\"16\" stroke-width=\"2\"/><circle class=\"d-gold\" cx=\"170\" cy=\"84\" r=\"16\" stroke-width=\"2\"/><circle class=\"d-gold\" cx=\"226\" cy=\"94\" r=\"16\" stroke-width=\"2\"/><g class=\"d-inkf\"><circle cx=\"107\" cy=\"88\" r=\"3\"/><circle cx=\"117\" cy=\"90\" r=\"3\"/><circle cx=\"111\" cy=\"99\" r=\"3\"/><circle cx=\"165\" cy=\"80\" r=\"3\"/><circle cx=\"175\" cy=\"81\" r=\"3\"/><circle cx=\"170\" cy=\"91\" r=\"3\"/><circle cx=\"221\" cy=\"90\" r=\"3\"/><circle cx=\"231\" cy=\"91\" r=\"3\"/><circle cx=\"226\" cy=\"101\" r=\"3\"/><circle cx=\"116\" cy=\"162\" r=\"3\"/><circle cx=\"140\" cy=\"176\" r=\"3\"/><circle cx=\"168\" cy=\"160\" r=\"3\"/><circle cx=\"186\" cy=\"178\" r=\"3\"/><circle cx=\"214\" cy=\"164\" r=\"3\"/><circle cx=\"236\" cy=\"178\" r=\"3\"/></g><text class=\"s\" x=\"170\" y=\"126\" text-anchor=\"middle\">1 packets of messenger</text><text class=\"s\" x=\"6\" y=\"168\">2 the gap</text><path class=\"d-sage\" d=\"M56 204 C100 198 240 198 284 204 L284 268 L56 268 Z\" stroke-width=\"2\"/><path class=\"d-rose\" d=\"M100 192 L100 214 L108 214 L108 202 L118 202 L118 214 L126 214 L126 192 L118 192 L118 196 L108 196 L108 192 Z\" stroke-width=\"1.5\"/><path class=\"d-rose\" d=\"M157 190 L157 212 L165 212 L165 200 L175 200 L175 212 L183 212 L183 190 L175 190 L175 194 L165 194 L165 190 Z\" stroke-width=\"1.5\"/><path class=\"d-rose\" d=\"M214 192 L214 214 L222 214 L222 202 L232 202 L232 214 L240 214 L240 192 L232 192 L232 196 L222 196 L222 192 Z\" stroke-width=\"1.5\"/><text class=\"s\" x=\"170\" y=\"232\" text-anchor=\"middle\">3 receptors</text><text x=\"170\" y=\"256\" text-anchor=\"middle\">Receiver</text><text class=\"s\" x=\"170\" y=\"292\" text-anchor=\"middle\">4 Afterward the gap is cleared: the messenger</text><text class=\"s\" x=\"170\" y=\"309\" text-anchor=\"middle\">is taken back or broken down.</text></svg>",
       "alt": "A synapse. Above, the ending of the sending neuron with three round packets of messenger. Small dots of messenger are in the gap below. The receiving cell has three receptors at its edge. Numbers show four steps: 1 packets of messenger, 2 the gap, 3 receptors, 4 the gap is cleared because the messenger is taken back or broken down.",
       "cap": "One synapse, very much enlarged. Real gaps are far narrower compared with the cells."
      },
      {
       "ol": [
        "The signal reaches the ending. Small packets open and let out a chemical, a **[[psych-neurotransmitter|neurotransmitter]]**.",
        "The chemical drifts across the gap in far less than a thousandth of a second.",
        "It fits into **receptors** on the next cell, as a key fits a lock. This tells the cell “go” or “wait”.",
        "The gap is cleared, so that the next message can be heard."
       ]
      },
      "And then the next cell adds up all its messages, and fires or doesn’t. When we learn, many synapses become stronger or weaker. *What learning is: a change that lasts* tells more. (A few synapses are electrical and have no real gap. They’re very fast.)"
     ]
    },
    {
     "h": "One messenger, many jobs",
     "body": [
      "You may have heard that dopamine is “the pleasure chemical” and serotonin “the happiness chemical”. It would be handy. But look at what they do:",
      {
       "table": [
        [
         "Messenger",
         "Some of its jobs"
        ],
        [
         "Glutamate",
         "The main “go” messenger in the brain. Important for learning."
        ],
        [
         "GABA",
         "The main “wait” messenger. It keeps activity from running wild."
        ],
        [
         "Acetylcholine",
         "Makes muscles move. Also takes part in attention and memory. (It was the chemical in Loewi’s frogs.)"
        ],
        [
         "Dopamine",
         "Movement, wanting something, learning when things turn out better or worse than expected."
        ],
        [
         "Serotonin",
         "Sleep, mood, body temperature, digestion. Most of the body’s serotonin is in the gut."
        ]
       ]
      },
      "The effect depends on the receptor and on the place, not on the chemical alone. A bell means one thing at a school and another on a bicycle. Many medicines, and also caffeine and alcohol, act at synapses. The lesson *Caffeine, alcohol and other substances* returns to this."
     ]
    },
    {
     "h": "The story of the “chemical imbalance”",
     "body": [
      "“Depression is caused by too little serotonin.” For years this sentence was in advertisements and leaflets. It’s easy to remember, and many people found it a relief: it’s not my fault. That part is right. But the sentence is too simple.",
      "In 2022, a large review led by Joanna Moncrieff found no consistent evidence that depression is caused by low serotonin. In 2023, a group of other researchers answered. They said that the review had weak methods and chose its data too selectively, and that serotonin does play some part. The two sides disagree about a lot. But hardly any expert defends the simple picture of a tank that’s too empty.",
      {
       "warn": "How a medicine works is one question. Whether it helps is another, and it’s tested in trials with patients. Nobody should stop or change a medicine because of a sentence like this. Talk to the doctor who knows you."
      },
      "What depression is, and what helps, has its own place later in this primer: *Anxiety, depression and other common conditions*."
     ]
    },
    {
     "h": "Your turn",
     "body": [
      "Tell the story of a single tickle. A feather touches your foot, and you know it. Put these words in it: **dendrites, fires, axon, gap, neurotransmitter, receptor**. Four or five sentences are plenty.",
      "**One possible answer.** The feather bends the skin, and a nerve cell **fires**. The signal runs along its long **axon** into the spinal cord. Where the axon ends, there’s a **gap**. A **neurotransmitter** crosses the gap and fits into a **receptor** on the **dendrites** of the next cell. That cell fires too, and after a few such steps the message is in the brain. (Cells that feel touch have a special shape. Their “receiving end” is in the skin itself.)"
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the truth"
        ],
        [
         "“Nerves carry electricity like wires.”",
         "The charge moves in and out of the cell all along the way. That’s much slower than current in a wire."
        ],
        [
         "“A stronger feeling is a bigger signal.”",
         "Each signal has about the same size. There are more of them, from more cells."
        ],
        [
         "“Dopamine is pleasure.”",
         "It takes part in movement, wanting and learning as well."
        ],
        [
         "“Artificial neurons work like ours.”",
         "They borrow one idea: add up the inputs, and compare. *Neural networks without the math* shows how simple they are."
        ]
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-neuron",
        "psych-myelin",
        "psych-action-potential",
        "psych-synapse",
        "psych-neurotransmitter"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l4-x1",
     "after": 1,
     "type": "match",
     "q": "Match each part of the neuron to its job.",
     "pairs": [
      [
       "Dendrites",
       "Receive messages from other cells",
       "Dendrites are the branches on the receiving side of the cell."
      ],
      [
       "Cell body",
       "Adds up the messages and keeps the cell alive",
       "The cell body adds everything up, and the sum decides whether the cell fires."
      ],
      [
       "Axon",
       "Carries the cell’s own signal away",
       "The axon is the one long cable that leads away from the cell body."
      ],
      [
       "Myelin",
       "Makes the signal travel faster",
       "Myelin is a fatty cover with small gaps, and it speeds the signal up."
      ],
      [
       "Endings",
       "Pass the message on to the next cell",
       "Packets of messenger are waiting in the endings, ready for the next cell."
      ]
     ]
    },
    {
     "id": "e2u25-l4-x2",
     "after": 2,
     "type": "mcq",
     "q": "You press your thumb against a table, first softly and then firmly. How do the nerve cells report the difference?",
     "options": [
      {
       "t": "They fire more often, and more of them take part.",
       "ok": true,
       "why": "Each single signal stays the same when you press harder. What changes is the number of signals."
      },
      {
       "t": "Each signal gets taller and stronger, like a louder voice.",
       "why": "A signal is all or nothing, so it can’t get taller or stronger."
      },
      {
       "t": "They send a different neurotransmitter for firm and for soft.",
       "why": "The cell doesn’t change its messenger when you press harder."
      },
      {
       "t": "They send the signal through the axon at a higher speed.",
       "why": "The speed depends mostly on the axon and its myelin. Pressing harder doesn’t change it much."
      }
     ]
    },
    {
     "id": "e2u25-l4-x3",
     "after": 2,
     "type": "number",
     "q": "You stub your toe. The slow pain signal travels **1.6** meters to the brain at **0.8** meters a second. How many seconds does it need?",
     "answer": 2,
     "tol": 0.01,
     "unit": "seconds",
     "why": "Divide the distance by the speed: 1.6 ÷ 0.8 = **2 seconds**. The signal for the bump uses faster fibers and arrives in a few hundredths of a second. (These are example numbers. Real speeds vary.)",
     "wrongs": [
      {
       "v": 1.28,
       "tol": 0.01,
       "why": "You multiplied the two numbers. To get the time, divide the distance by the speed."
      },
      {
       "v": 0.5,
       "tol": 0.01,
       "why": "You divided the speed by the distance. Turn it around: 1.6 ÷ 0.8."
      }
     ]
    },
    {
     "id": "e2u25-l4-x4",
     "after": 3,
     "type": "order",
     "q": "What happens at a synapse? Put the steps in order.",
     "items": [
      {
       "t": "The electrical signal reaches the ending of the axon",
       "why": "Nothing happens at the synapse until the signal arrives there."
      },
      {
       "t": "Packets open and release the neurotransmitter",
       "why": "The electrical signal makes the packets open and let the neurotransmitter out."
      },
      {
       "t": "The neurotransmitter crosses the gap",
       "why": "The neurotransmitter is now in the space between the two cells."
      },
      {
       "t": "It fits into receptors on the next cell",
       "why": "The next cell “hears” the message only when the neurotransmitter fits into its receptors."
      },
      {
       "t": "The gap is cleared",
       "why": "The messenger is taken back or broken down, so the next message can come."
      }
     ]
    },
    {
     "id": "e2u25-l4-x5",
     "after": 5,
     "type": "spot",
     "q": "Tap the parts of this advertisement that the evidence doesn’t support.",
     "ask": "isn’t supported",
     "parts": [
      {
       "t": "Your brain has billions of nerve cells.",
       "flag": false,
       "why": "This is supported: there were about 86 billion in the brains that were counted."
      },
      " ",
      {
       "t": "They talk to each other with chemicals such as serotonin.",
       "flag": false,
       "why": "Most synapses work with chemical messengers, so this part is fine."
      },
      " ",
      {
       "t": "Serotonin has one job: to make you happy.",
       "flag": true,
       "why": "Serotonin doesn’t have only one job. It takes part in sleep, digestion, body temperature and more."
      },
      " ",
      {
       "t": "If you’re sad, your serotonin tank is empty.",
       "flag": true,
       "why": "A large research review in 2022 found no consistent evidence for this simple picture, and even the review’s critics don’t defend an “empty tank”."
      },
      " ",
      {
       "t": "Talk to a doctor before you change any medicine.",
       "flag": false,
       "why": "It’s sensible to talk to a doctor first, whether an ad says so or not."
      }
     ]
    },
    {
     "id": "e2u25-l4-x6",
     "after": 3,
     "type": "explain",
     "q": "Why was it so important that the **second** frog heart slowed down in Loewi’s experiment?",
     "size": "2–4 sentences",
     "model": "The second heart had no connection to the nerve that was stimulated. Only the liquid from the first heart reached it. When it slowed down as well, the message had to be in the liquid. So the nerve had released a chemical. This was strong evidence that nerve cells can pass on messages with chemicals as well as with electricity.",
     "points": [
      "Says that no nerve connected the two hearts",
      "Says that only the liquid was moved",
      "Concludes that a chemical carried the message"
     ]
    }
   ],
   "apply": {
    "intro": "One task for your hands, and one for your ears.",
    "tasks": [
     {
      "t": "Build a neuron",
      "how": [
       "Use what’s there: string, paper, pasta, buttons, dough, or your own arm. (Fingers for dendrites, palm for the cell body, forearm for the axon, sleeve for the myelin.)",
       "Show it to someone, or explain it to a patient houseplant. Say what each part does.",
       "Say what your model gets wrong."
      ],
      "write": "I used… My model gets this wrong…"
     },
     {
      "t": "Collect a “chemical” sentence",
      "how": [
       "Watch for one sentence this week in which a brain chemical explains a feeling, in an ad, a video or a talk.",
       "Write down the sentence. What’s true in it?",
       "Write a more careful version that’s still short."
      ],
      "write": "The sentence… True in it… My version…"
     }
    ],
    "proof": "A small neuron with one mistake that you can name, or one careful sentence about a brain chemical."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 3.2, “Cells of the Nervous System”",
     "note": "Two updates: the book still gives about 100 billion neurons, and it speaks of chemical “imbalances” more simply than researchers do today."
    }
   ],
   "sources": [
    {
     "t": "Azevedo, F. A. C. et al. (2009), Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain, Journal of Comparative Neurology 513: 532–541",
     "url": "https://pubmed.ncbi.nlm.nih.gov/19226510/"
    },
    {
     "t": "Otto Loewi, Nobel Lecture (1936), The chemical transmission of nerve action",
     "url": "https://www.nobelprize.org/prizes/medicine/1936/loewi/lecture/"
    },
    {
     "t": "Otto Loewi, Biographical, The Nobel Prize",
     "url": "https://www.nobelprize.org/prizes/medicine/1936/loewi/biographical/"
    },
    {
     "t": "OpenStax, Psychology 2e, Section 3.2, Cells of the Nervous System",
     "url": "https://openstax.org/books/psychology-2e/pages/3-2-cells-of-the-nervous-system"
    },
    {
     "t": "Moncrieff, J. et al. (2022), The serotonin theory of depression: A systematic umbrella review of the evidence, Molecular Psychiatry 28 (2023): 3243–3256",
     "url": "https://pubmed.ncbi.nlm.nih.gov/35854107/"
    },
    {
     "t": "Jauhar, S. et al. (2023), A leaky umbrella has little value: Evidence clearly indicates the serotonin system is implicated in depression, Molecular Psychiatry 28: 3149–3152",
     "url": "https://pubmed.ncbi.nlm.nih.gov/37322065/"
    }
   ]
  },
  {
   "id": "e2u25-l5",
   "title": "A tour of the brain",
   "minutes": 85,
   "hook": {
    "q": "In 1848, an iron bar went through the head of Phineas Gage, a railway worker in Vermont. He survived. Many books say that he became rude and could never hold a job again. What did he do for about seven years, later in his life?",
    "options": [
     "He stayed in a hospital and saw no one",
     "He drove a coach with horses, in Chile",
     "He was shown at fairs until he died"
    ],
    "answer": 1,
    "reveal": "**He drove a stagecoach in Chile.** That’s hard work: horses to care for, passengers, luggage, a long route, and a new language around him. Malcolm Macmillan and Matthew Lena, who studied the records, think that he recovered far more than most books say. His behavior did change after the accident. But the famous version of the story has grown with every telling."
   },
   "goals": [
    "Find the four lobes, the cerebellum and the brainstem on your own head, and say what each helps with",
    "Explain what Henry Molaison taught researchers about memory",
    "Explain why “one area, one job” is too simple",
    "Reply to three popular brain myths"
   ],
   "learn": [
    {
     "h": "Put a hand on your forehead",
     "body": [
      {
       "lead": "No equipment is needed for this tour. You’ve brought your own brain."
      },
      {
       "ol": [
        "Lay a hand on your **forehead**. Behind it is the front of the **frontal lobe**. It helps you to plan, to wait and to change your mind.",
        "Slide the hand to the top of your head and a little back. Below it is the **parietal lobe**. It helps you to feel touch and to know where your arms are, even in the dark.",
        "Put your fingers just above your **ears**. There’s the **temporal lobe**. It’s important for hearing, for words and for faces.",
        "Now the **back** of your head. The **occipital lobe** is there, right at the back, though your eyes are at the front. It handles seeing.",
        "Move down to where the head meets the neck. Deep inside are the **cerebellum** and the **brainstem**."
       ]
      },
      {
       "fig": "<svg viewBox=\"0 0 340 300\"><path class=\"d-rose\" d=\"M170 190 L206 186 L214 268 L190 270 Z\" stroke-width=\"2\"/><ellipse class=\"d-lup\" cx=\"250\" cy=\"200\" rx=\"44\" ry=\"27\" stroke-width=\"2\"/><path class=\"d-lup\" d=\"M178 31 C105 26 46 66 42 116 C40 146 62 164 98 160 L146 143 C148 100 168 70 178 31 Z\" stroke-width=\"2\"/><path class=\"d-sage\" d=\"M178 31 C216 32 250 48 268 76 C262 96 254 112 252 130 L214 122 L146 143 C148 100 168 70 178 31 Z\" stroke-width=\"2\"/><path class=\"d-rose\" d=\"M268 76 C292 100 300 140 280 164 C268 174 256 174 246 172 C250 150 254 142 252 130 C254 112 262 96 268 76 Z\" stroke-width=\"2\"/><path class=\"d-gold\" d=\"M98 160 L146 143 L214 122 L252 130 C254 142 250 150 246 172 C220 190 180 202 140 200 C112 198 94 184 98 160 Z\" stroke-width=\"2\"/><text x=\"98\" y=\"106\" text-anchor=\"middle\">Frontal</text><text x=\"204\" y=\"88\" text-anchor=\"middle\">Parietal</text><text x=\"172\" y=\"172\" text-anchor=\"middle\">Temporal</text><text x=\"334\" y=\"52\" text-anchor=\"end\">Occipital</text><path class=\"d-soft\" d=\"M306 58 L278 112\" stroke-width=\"1.5\"/><text class=\"s\" x=\"250\" y=\"205\" text-anchor=\"middle\">Cerebellum</text><text x=\"150\" y=\"250\" text-anchor=\"end\">Brainstem</text><path class=\"d-soft\" d=\"M154 246 L190 242\" stroke-width=\"1.5\"/><text class=\"s\" x=\"10\" y=\"290\">front of the head</text><text class=\"s\" x=\"332\" y=\"290\" text-anchor=\"end\">back of the head</text></svg>",
       "alt": "The brain from the left side, with the front of the head at the left. The frontal lobe fills the front. The parietal lobe is behind it at the top. The temporal lobe is below, at the side. The occipital lobe is at the very back. Under the back part is the cerebellum. The brainstem goes down in front of it, toward the neck.",
       "cap": "The left side of the brain, simplified. The colors are only for the drawing."
      },
      "The folded surface is the **[[psych-cerebral-cortex|cerebral cortex]]**. It’s only a few millimeters thick. The folds are a packing trick, like a towel in a small bag. Flat, it would cover a large part of a small table."
     ]
    },
    {
     "h": "Who does what",
     "body": [
      {
       "table": [
        [
         "Part",
         "It helps you to…"
        ],
        [
         "Frontal lobe",
         "plan, decide, hold back, begin a movement, speak"
        ],
        [
         "Parietal lobe",
         "feel touch, know where things and your own body are"
        ],
        [
         "Temporal lobe",
         "hear, understand words, recognize faces, remember"
        ],
        [
         "Occipital lobe",
         "see"
        ],
        [
         "Cerebellum (“little brain”)",
         "move smoothly and at the right moment, keep your balance; it takes part in thinking too"
        ],
        [
         "Brainstem",
         "breathe, keep the heart beating, wake up and fall asleep"
        ]
       ]
      },
      "The brain has two halves, and the wiring crosses over. The right half moves the left hand, and the left half moves the right hand. A thick bridge of nerve fibers links the two halves, and messages cross it all the time.",
      "The small cerebellum has a surprise for you. In the brains counted in 2009, it had about 69 of the 86 billion neurons."
     ]
    },
    {
     "h": "Under the surface",
     "body": [
      "Deeper inside are smaller structures. Four names are enough for now.",
      {
       "list": [
        "The **thalamus** is a busy station. Most signals from the senses pass through it on their way to the cortex.",
        "The **hypothalamus** looks after temperature, thirst, hunger and sleep. The next lesson needs it.",
        "The **[[psych-hippocampus|hippocampus]]** is needed to form new lasting memories of facts and events. The name means “seahorse”, because of its shape.",
        "The **[[psych-amygdala|amygdala]]** (“almond”) helps to notice what matters, danger included."
       ]
      },
      "The amygdala is often called “the fear center”. That’s too simple. It also reacts to good things and to new things. And in 2013, researchers reported on three people whose amygdala no longer worked on either side. One of them was known for feeling almost no fear in daily life. But when all three breathed air with a lot of carbon dioxide, under medical care, they panicked. So fear doesn’t live in just one place."
     ]
    },
    {
     "h": "The man who met his doctors anew each day",
     "body": [
      "In 1953, Henry Molaison was 27. Severe epilepsy had taken over his life. A surgeon removed a part on the inner side of both temporal lobes, with much of the hippocampus and the tissue around it. It was an experimental operation. The seizures became fewer. But from that day on, Henry could hardly form a new lasting memory of facts or events.",
      "He could still talk, joke and solve crosswords, and he remembered much of his youth. But he had to be introduced again to people who’d worked with him for years.",
      "Then the psychologist Brenda Milner gave him a tricky task. He had to trace a star while he saw his hand only in a mirror. Over three days, he got better and better. Each time, he said that he’d never done it before. **His hand had learned something that he didn’t remember learning.**",
      "So memory isn’t one single thing. Memories of events need the hippocampus and its close neighbors. Skills depend more on other parts. For decades, this quiet, friendly man took part in research, and books called him only “H.M.” Largely because of him, nobody would do this operation today. And researchers have since asked whether he could really agree to so many studies when he couldn’t remember them."
     ]
    },
    {
     "h": "Teams, not little boxes",
     "body": [
      "In 1861 in Paris, the doctor Paul Broca described a patient who understood a lot, but could say almost nothing except “tan”. Broca found damage in the left frontal lobe. That area still has his name, and many books call it “the speech center”.",
      "In 2007, researchers scanned the brain of this patient, Louis Leborgne, which had been kept in a museum. The damage was much larger and deeper than Broca could see. Today, most experts say that language needs a network of many areas in the front, at the side and deep inside.",
      "The Soviet psychologist Alexander Luria had come to a similar view. During the Second World War, he worked with soldiers who had brain injuries, and helped them to read, write and plan again. A skill, he wrote, is the work of a **team**. If one player is missing, the team can sometimes find another way to play.",
      {
       "key": "Areas specialize, and they work in networks. “The place that this task needs” is a better thought than “the place where this skill is kept”."
      }
     ]
    },
    {
     "h": "A brain that can change",
     "body": [
      "A team can also be rebuilt. This ability is called **[[psych-plasticity|plasticity]]**. In 1996, researchers in the United States scanned people who had been blind from an early age while they read braille with a finger. The “seeing” part at the back of the brain was active. It hadn’t stood empty. It had taken on other work.",
      "After a stroke, many people win back movement or words with training, because other areas take over part of the job. Plasticity is greatest in childhood, but it doesn’t end there. *What learning is: a change that lasts* tells about London’s taxi drivers.",
      "It isn’t magic, though. Recovery takes a lot of practice, and it’s often not complete. That says nothing about how hard someone tried.",
      {
       "warn": "If somebody suddenly has weakness on one side, a drooping face or trouble speaking, it may be a stroke. Call the emergency number at once."
      }
     ]
    },
    {
     "h": "Your turn",
     "body": [
      "You’re in a kitchen, and the phone rings. You turn your head, see the phone, remember that your aunt promised to call, decide to let the soup wait, walk over without falling, and say hello. Which parts from the table help with each step?",
      "**One possible answer.** Hearing it: temporal lobe. Seeing it: occipital lobe. Remembering the promise: hippocampus and temporal lobe. Deciding: frontal lobe. Reaching for the phone in the right place: parietal lobe. Walking smoothly: frontal lobe, cerebellum and brainstem. Saying hello: a network in the frontal and temporal lobes. And all the while, the brainstem keeps you breathing. If you wrote two parts for one step, so much the better. Most steps need several."
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the truth"
        ],
        [
         "“You have an old reptile brain inside, and it takes over.”",
         "Evolution didn’t put a new brain on top of an old one. All mammals, and reptiles too, have versions of the same main parts. Feeling and thinking areas work together."
        ],
        [
         "“We only use 10 percent.”",
         "Scans show activity all over, even in sleep. Damage almost anywhere has effects."
        ],
        [
         "“Creative people are right-brained.”",
         "*Learning myths* in How Learning Works shows what’s true in that, and what isn’t."
        ],
        [
         "“Phineas Gage lost his personality.”",
         "He changed, at least for a time. Later he held a demanding job for years."
        ]
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-cerebral-cortex",
        "psych-hippocampus",
        "psych-amygdala",
        "psych-plasticity"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l5-x1",
     "after": 1,
     "type": "match",
     "q": "Match each part to something it helps with.",
     "pairs": [
      [
       "Frontal lobe",
       "Waiting before you answer an angry message",
       "You need the front of the brain to plan and to hold yourself back."
      ],
      [
       "Parietal lobe",
       "Finding your nose with your eyes closed",
       "The parietal lobe keeps track of where your body parts are, so you can find your nose without looking."
      ],
      [
       "Occipital lobe",
       "Noticing that a banana is yellow",
       "The occipital lobe handles what comes from the eyes, and that includes color."
      ],
      [
       "Cerebellum",
       "Pouring tea in one smooth movement",
       "The cerebellum helps you move smoothly and with good timing."
      ],
      [
       "Brainstem",
       "Breathing while you sleep",
       "The brainstem keeps you breathing without any help from you."
      ]
     ]
    },
    {
     "id": "e2u25-l5-x2",
     "after": 1,
     "type": "number",
     "q": "In the brains counted in 2009, about **69** billion of **86** billion neurons were in the cerebellum. What percentage is that? Round to a whole number.",
     "answer": 80,
     "tol": 1,
     "unit": "%",
     "why": "69 ÷ 86 = 0.802…, which is about **80 percent**. The cortex has far fewer neurons, so their number doesn’t tell you how “important” a part is.",
     "wrongs": [
      {
       "v": 20,
       "tol": 1,
       "why": "20 percent is the share outside the cerebellum: 17 of 86 billion."
      },
      {
       "v": 125,
       "tol": 2,
       "why": "You divided 86 by 69. The cerebellum is a part of the brain, so its share can’t be more than 100 percent."
      },
      {
       "v": 69,
       "tol": 0.5,
       "why": "69 is the number of neurons in billions. To get a percentage, divide it by 86."
      }
     ]
    },
    {
     "id": "e2u25-l5-x3",
     "after": 3,
     "type": "mcq",
     "q": "Henry Molaison had a brain operation. Afterward, he got better at tracing a star from day to day, but he didn’t remember practicing. What’s the best conclusion?",
     "options": [
      {
       "t": "Skills and memories of events depend on different parts of the brain.",
       "ok": true,
       "why": "The operation harmed his memory for events but left his memory for skills working."
      },
      {
       "t": "His hippocampus had grown back after the operation, and memory returned.",
       "why": "His hippocampus didn’t grow back, and his memory for events stayed impaired for the rest of his life."
      },
      {
       "t": "He was only pretending to forget his practice.",
       "why": "Many researchers studied him for decades, and they found the same pattern again and again."
      },
      {
       "t": "Tracing a star needs no brain at all.",
       "why": "You do need your brain to trace a star. But this skill uses other parts of the brain than remembering the day does."
      }
     ]
    },
    {
     "id": "e2u25-l5-x4",
     "after": 4,
     "type": "sort",
     "q": "Which sentences fit what researchers think today, and which are too simple?",
     "buckets": [
      "Fits",
      "Too simple"
     ],
     "items": [
      {
       "t": "Language needs a network of areas.",
       "b": 0,
       "why": "Researchers see it this way today. Broca’s area is one member of a team."
      },
      {
       "t": "Fear is made in the amygdala and nowhere else.",
       "b": 1,
       "why": "In one study, three people without a working amygdala still panicked."
      },
      {
       "t": "After a stroke, other areas can sometimes take over part of a job.",
       "b": 0,
       "why": "This ability is called plasticity. It takes practice, and it has limits."
      },
      {
       "t": "The visual area is useless in a person who was born blind.",
       "b": 1,
       "why": "In a person who was born blind, this area can take on other work, such as reading braille."
      },
      {
       "t": "The right half of the brain moves the left hand.",
       "b": 0,
       "why": "The wiring between brain and body crosses over, so each half moves the opposite side."
      },
      {
       "t": "Each skill is stored in one small spot.",
       "b": 1,
       "why": "Areas do specialize, but several of them work together for each skill."
      }
     ]
    },
    {
     "id": "e2u25-l5-x5",
     "after": 7,
     "type": "spot",
     "q": "A coach writes a text about “your inner lizard”. Tap the claims that don’t fit the evidence.",
     "ask": "doesn’t fit",
     "parts": [
      {
       "t": "When we feel strong emotion, it can be hard to think calmly.",
       "flag": false,
       "why": "Many people know this feeling, and you don’t need a lizard to explain it."
      },
      " ",
      {
       "t": "That’s because an ancient reptile brain switches off your human brain.",
       "flag": true,
       "why": "The brain isn’t built in layers from different animals. The areas work together."
      },
      " ",
      {
       "t": "Lizards have only this oldest part, and mammals later put a new brain on top.",
       "flag": true,
       "why": "Reptiles have versions of the same main parts. During evolution these parts changed, but no new brain was stacked on top."
      },
      " ",
      {
       "t": "A short pause before you answer can help.",
       "flag": false,
       "why": "This is fair advice. Only the coach’s explanation for it is wrong."
      }
     ]
    },
    {
     "id": "e2u25-l5-x6",
     "after": 4,
     "type": "explain",
     "q": "Explain to a friend why “the speech center” is a misleading name. Use the story of Broca’s patient or Luria’s idea of a team.",
     "size": "3–4 sentences",
     "model": "Broca’s patient could hardly speak, and Broca found damage in the left frontal lobe. When researchers scanned the same brain in 2007, the damage was much larger and deeper. Today we know that speaking needs a network of areas, as a team needs several players. One area can be very important for speech and still not do the work alone.",
     "points": [
      "Says that speaking needs several areas",
      "Uses Leborgne’s brain or Luria’s team",
      "Says that one area can matter a lot without working alone"
     ]
    }
   ],
   "apply": {
    "intro": "Two small tasks. The first one can be done with your eyes closed.",
    "tasks": [
     {
      "t": "Meet your parietal lobe",
      "how": [
       "Close your eyes. Touch your nose, then your left ear, then your right knee. Or think through where each part of your body is right now, without moving.",
       "Stand near a wall, or stay seated if that’s safer.",
       "Notice: how did you know where everything was, without looking?"
      ],
      "write": "What was easy… What was a bit off… How I think I knew…"
     },
     {
      "t": "One morning, six parts",
      "how": [
       "Choose five minutes of a normal morning, such as making tea.",
       "Write three things that you did.",
       "For each one, name at least two parts of the brain that helped."
      ],
      "write": "I… and these parts helped…"
     }
    ],
    "proof": "A note about finding your nose without looking, or three moments with the parts that helped."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 3.4, “The Brain and Spinal Cord”",
     "note": "The book gives short labels for areas. Remember the teams."
    }
   ],
   "sources": [
    {
     "t": "Macmillan, M. & Lena, M. L. (2010), Rehabilitating Phineas Gage, Neuropsychological Rehabilitation 20: 641–658",
     "url": "https://doi.org/10.1080/09602011003760527"
    },
    {
     "t": "Squire, L. R. (2009), The legacy of patient H.M. for neuroscience, Neuron 61: 6–9",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2649674"
    },
    {
     "t": "Dronkers, N. F. et al. (2007), Paul Broca’s historic cases: High resolution MR imaging of the brains of Leborgne and Lelong, Brain 130: 1432–1441",
     "url": "https://doi.org/10.1093/brain/awm042"
    },
    {
     "t": "Tremblay, P. & Dick, A. S. (2016), Broca and Wernicke are dead, or moving past the classic model of language neurobiology, Brain and Language 162: 60–71",
     "url": "https://doi.org/10.1016/j.bandl.2016.08.004"
    },
    {
     "t": "Feinstein, J. S. et al. (2013), Fear and panic in humans with bilateral amygdala damage, Nature Neuroscience 16: 270–272",
     "url": "https://doi.org/10.1038/nn.3323"
    },
    {
     "t": "Sadato, N. et al. (1996), Activation of the primary visual cortex by Braille reading in blind subjects, Nature 380: 526–528",
     "url": "https://doi.org/10.1038/380526a0"
    },
    {
     "t": "Cesario, J., Johnson, D. J. & Eisthen, H. L. (2020), Your brain is not an onion with a tiny reptile inside, Current Directions in Psychological Science 29: 255–260",
     "url": "https://doi.org/10.1177/0963721420917687"
    }
   ]
  },
  {
   "id": "e2u25-l6",
   "title": "Nerves and hormones: the body’s two kinds of message",
   "minutes": 85,
   "hook": {
    "q": "In a study in Zurich, women played a game about sharing money. Some had received a dose of testosterone, others a placebo, which looked the same but had none in it. Who made the **less** fair offers?",
    "options": [
     "Those who had really received testosterone",
     "Those who believed that they’d received testosterone",
     "There was no difference at all between any of the groups"
    ],
    "answer": 1,
    "reveal": "**Those who *believed* that they’d received it.** It didn’t matter whether they had. The women who really got testosterone made fairer offers on average. The study appeared in 2010, and it’s a single study of one game, so we shouldn’t treat it as a general rule. But it’s a lovely warning. The stories that we tell about a hormone can act on us too."
   },
   "goals": [
    "Explain what a reflex is, and why the hand moves before the pain arrives",
    "Describe the main branches of the nervous system",
    "Compare nerve signals and hormones: how they travel, how fast, and how long they last",
    "Judge claims such as “it’s the hormones” and “the love hormone”"
   ],
   "learn": [
    {
     "h": "The hot pan",
     "body": [
      {
       "lead": "You touch the handle of a pan. Your hand flies back. *Then* it hurts, and then you say something that children shouldn’t hear."
      },
      "Look at the order. The hand was already moving when the pain arrived. How can that be?",
      "The heat made nerve cells in the skin fire. Their signal ran up the arm to the spinal cord. There, only a few synapses further on, other neurons sent the order “pull!” back to the muscles. This is a **[[psych-reflex|reflex]]**. The brain got the news as well, but over a longer road and through more synapses. By the time you felt it, the hand was safe.",
      "A minute later the pain is weaker, but your heart may still be beating fast, and your knees feel a bit soft. That’s a second kind of message. It’s slower, and it’s in your blood.",
      "This lesson is about both kinds. Between them, they connect the brain from the last lesson with everything below the neck."
     ]
    },
    {
     "h": "A map of the nerves",
     "body": [
      "The **nervous system** has two main parts. The brain and the spinal cord are the center. All the nerves outside them, in the arms, legs, face and organs, are the outer part. That outer part has three branches.",
      {
       "list": [
        "**The branch for skin and muscles.** It brings in touch, heat and the position of your body. It carries orders to the muscles that you can move on purpose. You use it to wave.",
        "**The automatic branch.** It looks after the heart, the lungs, the pupils, sweat and digestion. You don’t have to remember to digest lunch. It has a side for action and a side for rest and repair. *Nerves: what your body is doing*, in Articulation, explains both with the example of stage nerves. See also {{stress-response-speaking}}.",
        "**The gut’s own network.** The walls of the digestive tract hold well over 100 million neurons. A count from 2022 came to about 168 million. They can run digestion mostly on their own, and they talk with the brain all day. This network doesn’t think or write poems, though some people call it “the second brain”."
       ]
      },
      "Most organs get signals from both sides of the automatic branch. It’s less like a switch and more like two hands on a steering wheel. Both are always on it, and one pulls a little more."
     ]
    },
    {
     "h": "Hormones: a message for everyone who can read it",
     "body": [
      "A nerve signal goes to one address. A **[[psych-hormone|hormone]]** goes everywhere. It’s a chemical that a gland or another organ gives to the blood. The blood carries it past almost every cell in the body. But only cells with the matching receptor react.",
      {
       "fig": "<svg viewBox=\"0 0 340 344\"><defs><marker id=\"e2u25-l6-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs><text x=\"10\" y=\"22\">A nerve signal</text><circle class=\"d-lup\" cx=\"46\" cy=\"68\" r=\"26\" stroke-width=\"2\"/><text class=\"s\" x=\"46\" y=\"72\" text-anchor=\"middle\">neuron</text><path class=\"d-ink\" d=\"M72 68 L240 68\" stroke-width=\"3\" marker-end=\"url(#e2u25-l6-a)\"/><rect class=\"d-sage\" x=\"248\" y=\"46\" width=\"82\" height=\"44\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"289\" y=\"72\" text-anchor=\"middle\">one muscle</text><text class=\"s\" x=\"156\" y=\"112\" text-anchor=\"middle\">fast, to one address, soon over</text><path class=\"d-soft\" d=\"M10 130 L330 130\" stroke-width=\"1.5\" stroke-dasharray=\"4 4\"/><text x=\"10\" y=\"156\">A hormone</text><circle class=\"d-gold\" cx=\"46\" cy=\"208\" r=\"26\" stroke-width=\"2\"/><text class=\"s\" x=\"46\" y=\"212\" text-anchor=\"middle\">gland</text><path class=\"d-rose\" d=\"M84 192 L330 192 L330 224 L84 224 Z\" stroke-width=\"2\"/><g class=\"d-inkf\"><circle cx=\"100\" cy=\"204\" r=\"3\"/><circle cx=\"122\" cy=\"214\" r=\"3\"/><circle cx=\"146\" cy=\"202\" r=\"3\"/><circle cx=\"262\" cy=\"214\" r=\"3\"/><circle cx=\"286\" cy=\"202\" r=\"3\"/><circle cx=\"312\" cy=\"212\" r=\"3\"/></g><text class=\"s\" x=\"205\" y=\"213\" text-anchor=\"middle\">the blood</text><path class=\"d-ink\" d=\"M72 208 L82 208\" stroke-width=\"3\"/><rect class=\"d-panel\" x=\"86\" y=\"250\" width=\"72\" height=\"42\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"122\" y=\"275\" text-anchor=\"middle\">no receptor</text><rect class=\"d-sage\" x=\"170\" y=\"250\" width=\"72\" height=\"42\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"206\" y=\"275\" text-anchor=\"middle\">reacts</text><path class=\"d-ink\" d=\"M206 224 L206 244\" stroke-width=\"2\" marker-end=\"url(#e2u25-l6-a)\"/><rect class=\"d-panel\" x=\"254\" y=\"250\" width=\"72\" height=\"42\" rx=\"10\" stroke-width=\"2\"/><text class=\"s\" x=\"290\" y=\"275\" text-anchor=\"middle\">no receptor</text><text class=\"s\" x=\"170\" y=\"326\" text-anchor=\"middle\">slower, to the whole body, lasts longer</text></svg>",
       "alt": "Two kinds of message. Above, a nerve signal: a neuron sends an arrow to one muscle. It’s fast, goes to one address and is soon over. Below, a hormone: a gland releases dots into the blood. The blood passes three cells. Two have no receptor and don’t react. One has a receptor and reacts. It’s slower, goes to the whole body and lasts longer.",
       "cap": "A phone call to one person, and a notice for the whole town that only some can read."
      },
      {
       "table": [
        [
         "Where",
         "For example",
         "It helps with"
        ],
        [
         "Pituitary, under the brain",
         "Growth hormone, and hormones that direct other glands",
         "Growth, and keeping other glands in step"
        ],
        [
         "Thyroid, in the neck",
         "Thyroid hormones",
         "How fast the body uses energy"
        ],
        [
         "Adrenal glands, on the kidneys",
         "Adrenaline, cortisol",
         "Getting ready for effort; the daily rhythm"
        ],
        [
         "Pancreas, behind the stomach",
         "Insulin",
         "Moving sugar from the blood into cells"
        ],
        [
         "Pineal gland, deep in the brain",
         "Melatonin",
         "Telling the body that it’s night"
        ],
        [
         "Ovaries and testes",
         "Estrogens, progesterone, testosterone",
         "Puberty, fertility and much more"
        ]
       ]
      },
      "The last row often gets split into “women’s hormones” and “men’s hormones”. In fact, everybody has all of them, in different amounts, and they act on bones, blood and brain in all of us."
     ]
    },
    {
     "h": "The conductor and the thermostat",
     "body": [
      "Who tells the glands what to do? Deep in the brain, the **hypothalamus** watches over temperature, water, energy and more. Right below it is the **pituitary gland**, small as a pea. The hypothalamus tells the pituitary, the pituitary tells other glands, and those tell the body.",
      "And how does it stop? Think of a thermostat. When a room is warm enough, the heating switches off. When there’s enough thyroid hormone in the blood, the hypothalamus and the pituitary notice it and ask for less. Doctors call this **negative feedback**. “Negative” isn’t a bad thing here. It keeps the level steady.",
      "When such a loop doesn’t work well, people can feel it in their mood, sleep or energy. That’s one reason why a doctor may ask for a blood test when somebody feels low or worn out for a long time. A feeling can have several causes, and some of them are in the neck."
     ]
    },
    {
     "h": "Two messengers, one body",
     "body": [
      {
       "table": [
        [
         "",
         "Nerve signal",
         "Hormone"
        ],
        [
         "Way",
         "Along a nerve, across a synapse",
         "Through the blood"
        ],
        [
         "Speed",
         "Thousandths of a second to a second or two",
         "Seconds to hours"
        ],
        [
         "Reach",
         "A small group of cells",
         "Every cell with the right receptor"
        ],
        [
         "How long",
         "Over at once, unless it’s repeated",
         "Minutes to days"
        ]
       ]
      },
      "The line between them isn’t sharp. Adrenaline, for example, is a hormone when it comes from the adrenal glands. Its close relative noradrenaline is used in both ways.",
      "They also start each other. A baby cries in the next room. The mother’s ears send nerve signals to her brain, the brain releases the hormone oxytocin into her blood, and milk may begin to flow before the baby is even in her arms. Sound, nerve, hormone, body.",
      {
       "key": "Hormones change what we do, and what we do and meet changes our hormones. The arrow goes both ways."
      }
     ]
    },
    {
     "h": "“It’s the hormones”",
     "body": [
      "Hormones do matter. But popular stories about them are far too tidy. Here are three.",
      {
       "ol": [
        "**“Testosterone makes people aggressive.”** In people, the link is weak and depends on the situation. In the Zurich study from the beginning, the *belief* made offers less fair, and the hormone didn’t. *Anger and aggression, and what reduces them* tells more.",
        "**“Oxytocin is the love hormone.”** In 2005, a famous study reported that a nose spray with oxytocin made people trust strangers more. In 2015, a critical review found that later studies didn’t support this well. In 2020, a large repeat, planned and registered in advance, found no general effect on trust. Oxytocin matters for birth, milk and bonds. It isn’t a love potion.",
        "**“Women can’t think clearly at certain times of the month.”** In 2025, researchers put together about a hundred studies on the menstrual cycle and tests of thinking, such as attention, memory and spatial tasks. They found no dependable change in performance. Some people do have pain or strong changes in mood, and they deserve to be taken seriously. That’s a different claim."
       ]
      },
      "Notice what these stories have in common. They take one chemical, one feeling and one group of people, and wrap them up as one neat, simple story."
     ]
    },
    {
     "h": "Your turn",
     "body": [
      "Which is it: mostly **nerve**, mostly **hormone**, or **both**?",
      {
       "ol": [
        "You blink when a fly comes close to your eye.",
        "Over some years, a child’s body becomes an adult’s body.",
        "A dog barks right behind you. You jump, and ten minutes later you’re still a little shaky.",
        "Your eyelids get heavy in a dark room in the evening."
       ]
      },
      "**Answers.** (1) Nerve: it’s a reflex, over in a moment. (2) Hormone: slow, long, and in the whole body. (3) Both: the jump is a nerve signal, and the shaking is partly adrenaline in the blood. (4) Both: nerves report the darkness, and the pineal gland gives out melatonin. The lesson *Sleep and dreams* tells more."
     ]
    },
    {
     "h": "Common misconceptions",
     "body": [
      {
       "table": [
        [
         "You may hear",
         "Closer to the truth"
        ],
        [
         "“The brain decides to pull the hand away.”",
         "The spinal cord starts that move. The brain hears about it a moment later. It can hold a reflex back, though: you may keep hold of a hot cup that you love."
        ],
        [
         "“Only teenagers and pregnant people are hormonal.”",
         "Everybody is, every minute. Without hormones, nobody could use sugar or sleep in a rhythm."
        ],
        [
         "“More of a hormone means more of a feeling.”",
         "Receptors, time and situation matter as much as the amount."
        ],
        [
         "“If it’s chemical, talking can’t help.”",
         "Talking, light, movement and sleep change the body’s chemistry too."
        ]
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-reflex",
        "psych-hormone"
       ]
      },
      "In *Genes and surroundings: what twins can and can’t tell us*, we ask where the differences between people come from."
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l6-x1",
     "after": 0,
     "type": "order",
     "q": "You step on a small toy with your bare foot. Put the events in order.",
     "items": [
      {
       "t": "Nerve cells in the skin of the foot fire",
       "why": "The nerve cells in your skin are the first to notice the pressure."
      },
      {
       "t": "The signal reaches the spinal cord",
       "why": "The signal crosses its first synapses in the spinal cord."
      },
      {
       "t": "Muscles pull the foot up",
       "why": "The spinal cord gives this order itself, so your foot moves quickly."
      },
      {
       "t": "You feel pain and see the toy",
       "why": "The way to the brain is longer and has more steps, so you feel the pain a little later."
      },
      {
       "t": "Ten minutes later, your heart has calmed down again",
       "why": "Adrenaline stays in the blood for a while, so it takes longer to fade than a nerve signal."
      }
     ]
    },
    {
     "id": "e2u25-l6-x2",
     "after": 4,
     "type": "sort",
     "q": "Which description fits a nerve signal, and which fits a hormone?",
     "buckets": [
      "Nerve signal",
      "Hormone"
     ],
     "items": [
      {
       "t": "Travels in the blood",
       "b": 1,
       "why": "Blood goes everywhere, so one message can reach the whole body."
      },
      {
       "t": "Reaches a finger muscle in a few hundredths of a second",
       "b": 0,
       "why": "A message this fast has to travel along nerves."
      },
      {
       "t": "Tells many organs over years that it’s time for puberty",
       "b": 1,
       "why": "This message is slow, lasts for years and reaches many parts of the body."
      },
      {
       "t": "Crosses one tiny gap to the next cell",
       "b": 0,
       "why": "The tiny gap between two nerve cells is a synapse."
      },
      {
       "t": "Insulin after a meal",
       "b": 1,
       "why": "The pancreas releases insulin into the blood."
      },
      {
       "t": "The order to wink",
       "b": 0,
       "why": "The order goes to one small muscle and is over at once."
      }
     ]
    },
    {
     "id": "e2u25-l6-x3",
     "after": 2,
     "type": "match",
     "q": "Match each gland to something it helps with.",
     "pairs": [
      [
       "Thyroid",
       "How fast the body uses energy",
       "The thyroid is in the neck, and its hormone affects how fast the body uses energy."
      ],
      [
       "Pancreas",
       "Moving sugar from the blood into cells",
       "The pancreas releases insulin, which helps sugar move into the cells."
      ],
      [
       "Pineal gland",
       "Telling the body that it’s night",
       "The pineal gland gives out melatonin when it’s dark."
      ],
      [
       "Adrenal glands",
       "Getting ready for sudden effort",
       "The adrenal glands give out adrenaline, which gets the body ready for effort."
      ],
      [
       "Pituitary",
       "Directing other glands",
       "The pituitary works closely with the hypothalamus and sends messages to other glands."
      ]
     ]
    },
    {
     "id": "e2u25-l6-x4",
     "after": 3,
     "type": "mcq",
     "q": "There’s a lot of thyroid hormone in the blood. The loop is working well. What happens next?",
     "options": [
      {
       "t": "The pituitary asks the thyroid for less.",
       "ok": true,
       "why": "This is negative feedback. A thermostat does the same when a room is warm enough and it turns the heat down."
      },
      {
       "t": "The pituitary asks the thyroid for more, to keep up the good work.",
       "why": "If the pituitary did that, the level would climb higher and higher. Feedback prevents that."
      },
      {
       "t": "The thyroid begins to make insulin instead.",
       "why": "The thyroid doesn’t make insulin. The pancreas does."
      },
      {
       "t": "Nothing, because glands can’t be influenced.",
       "why": "Glands get messages all the time, from the brain and from the blood."
      }
     ]
    },
    {
     "id": "e2u25-l6-x5",
     "after": 5,
     "type": "spot",
     "q": "Tap the parts of this product page that go against the evidence.",
     "ask": "goes against the evidence",
     "parts": [
      {
       "t": "Oxytocin is released during birth and when a baby drinks milk.",
       "flag": false,
       "why": "Research has established this well."
      },
      " ",
      {
       "t": "One puff of our spray, and strangers will trust you.",
       "flag": true,
       "why": "A large repeat of the study in 2020 found no general effect on trust. Here, the spray would even have to work on people who didn’t use it."
      },
      " ",
      {
       "t": "Scientists call it the love hormone because it does only one thing.",
       "flag": true,
       "why": "Oxytocin has several jobs, like other hormones, and researchers criticize this nickname."
      },
      " ",
      {
       "t": "What a hormone does can depend on the situation.",
       "flag": false,
       "why": "The evidence supports this sentence, though it doesn’t help to sell a spray."
      }
     ]
    },
    {
     "id": "e2u25-l6-x6",
     "after": 5,
     "type": "explain",
     "q": "Somebody says about an angry colleague: “That’s just testosterone.” Give a short, friendly and better answer.",
     "size": "3–4 sentences",
     "model": "Testosterone is only one of many things that can play a part, and in people its link with aggression is weak. In one study, people who believed that they’d received it acted less fairly, whether they had received it or not. So the story about the hormone can matter as well. I’d rather ask what happened before he got angry.",
     "points": [
      "Says that the link in people is weak or depends on the situation",
      "Uses evidence from the lesson",
      "Names something else that could explain the anger"
     ]
    }
   ],
   "apply": {
    "intro": "One task for the body and one for the newspaper.",
    "tasks": [
     {
      "t": "Two messages after a small effort",
      "how": [
       "Do something that gets your heart going a little, in a way that suits you: a few stairs, a song with movements, a fast tune on the table with your fingers. Skip this if your doctor has told you to take it easy, and think back to the last time instead.",
       "Notice what stops at once when you stop, and what takes some minutes.",
       "Decide which part was a nerve signal, and which part was probably a hormone in the blood."
      ],
      "write": "Over at once… Took some minutes… So I think…"
     },
     {
      "t": "Check a neat story",
      "how": [
       "Find one sentence that says “it’s the hormones” or calls something a “hormone of” a feeling.",
       "Ask: which hormone, which people, which study?",
       "Write a version that you could defend."
      ],
      "write": "The sentence… What’s missing… My version…"
     }
    ],
    "proof": "A note about what stopped at once and what took minutes, or one sentence about a hormone that you could defend."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 3.3, “Parts of the Nervous System”, and Section 3.5, “The Endocrine System”"
    }
   ],
   "sources": [
    {
     "t": "Michel, K. et al. (2022), How big is the little brain in the gut? Neuronal numbers in the enteric nervous system of mice, guinea pig, and human, Neurogastroenterology & Motility 34: e14440",
     "url": "https://doi.org/10.1111/nmo.14440"
    },
    {
     "t": "McNeilly, A. S. et al. (1983), Release of oxytocin and prolactin in response to suckling, British Medical Journal 286: 257–259",
     "url": "https://doi.org/10.1136/bmj.286.6361.257"
    },
    {
     "t": "Eisenegger, C. et al. (2010), Prejudice and truth about the effect of testosterone on human bargaining behaviour, Nature 463: 356–359",
     "url": "https://doi.org/10.1038/nature08711"
    },
    {
     "t": "Nave, G., Camerer, C. & McCullough, M. (2015), Does oxytocin increase trust in humans? A critical review of research, Perspectives on Psychological Science 10: 772–789",
     "url": "https://pubmed.ncbi.nlm.nih.gov/26581735/"
    },
    {
     "t": "Declerck, C. H. et al. (2020), A registered replication study on oxytocin and trust, Nature Human Behaviour 4: 646–655",
     "url": "https://doi.org/10.1038/s41562-020-0878-x"
    },
    {
     "t": "Jang, D., Zhang, J. & Elfenbein, H. A. (2025), Menstrual cycle effects on cognitive performance: A meta-analysis, PLOS ONE 20: e0318576",
     "url": "https://doi.org/10.1371/journal.pone.0318576"
    }
   ]
  },
  {
   "id": "e2u25-l7",
   "title": "Genes and surroundings: what twins can and can’t tell us",
   "minutes": 85,
   "hook": {
    "q": "In twin studies, most of the differences in adult height within a group, often 70 to 80%, go along with genetic differences. So how much did the average height of South Korean women change over one century?",
    "options": [
     "Hardly at all, because height is mostly genetic",
     "By about 2 centimeters",
     "By about 20 centimeters",
     "It became slightly smaller"
    ],
    "answer": 2,
    "reveal": "**By about 20 centimeters.** Researchers compared women born in 1896 with women born in 1996. Genes don’t change that much in a hundred years, but food, health care and childhood illness did. How can height be mostly “genetic” and still change so much? This lesson solves the puzzle."
   },
   "goals": [
    "Explain how a twin study compares identical and fraternal pairs",
    "Say what a heritability number means, and name two things that it can’t tell you",
    "Work out a rough heritability from two twin similarities",
    "Explain why there is no single gene for a trait like shyness or depression"
   ],
   "learn": [
    {
     "h": "Twenty centimeters",
     "body": [
      {
       "lead": "In 2016, a worldwide network of researchers put together the heights of adults born over a hundred years, from almost every country."
      },
      "One of the largest changes was in South Korea. On average, women born there in 1896 were the fifth shortest in the world. Women born in 1996 were about 20 centimeters taller, and among the tallest third. That took only about four generations.",
      "Yet height runs in families, and everyone can see it. Studies of twins in many countries agree that genes matter a lot for how tall a person becomes.",
      "Both facts are true. They seem to disagree, because we ask the wrong question: *is it genes or surroundings?* The Sociology lesson *Becoming a self* showed why researchers have left that question behind. Here we look at the tool that made it famous: **the twin study**. What does it measure? And what do people wrongly read into it?"
     ]
    },
    {
     "h": "What a gene does",
     "body": [
      "Your body is built and run with the help of DNA, a very long molecule in almost every cell. A **[[psych-gene|gene]]** is a stretch of DNA with instructions, usually for making a protein. You have about 20,000 genes of this kind. Most people’s DNA is almost the same. Small differences in the spelling are called **variants**.",
      "A gene doesn’t contain a behavior. It helps to make a protein, the protein does a job in a cell, and cells work together in a body that eats, learns and meets people. The road from gene to person is long, and the surroundings join in at every step.",
      "Look at **phenylketonuria** (PKU), a rare condition. It comes from changes in **one** gene. The body can’t break down a common building block of protein, and this can harm a baby’s brain. In many countries, a few drops of blood are taken from a newborn’s heel to test for it. With special food from the first weeks, under medical care, most of these children develop well.",
      {
       "key": "Even when a condition comes from one gene, the surroundings can change what happens. “Genetic” doesn’t mean “fixed”."
      },
      "Most things that psychologists study are different from PKU. They’re **[[psych-polygenic-trait|polygenic]]**: thousands of variants each have a tiny influence, together with everything else in a life."
     ]
    },
    {
     "h": "How a twin study works",
     "body": [
      "Nature gives researchers two kinds of twins.",
      {
       "table": [
        [
         "",
         "Identical twins",
         "Fraternal twins"
        ],
        [
         "How they begin",
         "One fertilized egg that divides",
         "Two eggs, two sperm cells"
        ],
        [
         "Shared DNA",
         "Almost all of it",
         "About half of the parts that differ between people, like other brothers and sisters"
        ],
        [
         "Usually shared",
         "Parents, home, age, time in the womb",
         "Parents, home, age, time in the womb"
        ]
       ]
      },
      "Now compare. If identical twins are **more alike** than fraternal twins in some trait, genes probably have a part in it. If both kinds are equally alike, the shared home is a better explanation.",
      "Researchers write likeness as a number from 0 (no more alike than strangers) to 1 (exactly alike). A simple method, used for a first estimate, takes the difference and doubles it. Why double? Identical twins share about twice as much of the DNA that varies, so the gap shows only half of the genetic part.",
      {
       "ex": "Imagine a study of how much people enjoy company.\n**Identical pairs:** likeness 0.50\n**Fraternal pairs:** likeness 0.30\n**Difference:** 0.50 − 0.30 = 0.20\n**Doubled:** 0.40\nSo about 40% of the differences in this group go along with genetic differences.",
       "label": "The first estimate, step by step"
      },
      "That 40% is called **[[psych-heritability|heritability]]**. Modern studies use better mathematics, but the idea is the same."
     ]
    },
    {
     "h": "What the number says, and what it doesn’t",
     "body": [
      "Heritability is about **differences between people in one group, at one time**. It’s easy to misread, so here’s a picture that the biologist Richard Lewontin made famous. Take a bag of mixed seeds. Fill two pots from the same bag. Give one pot good soil and the other one poor soil.",
      {
       "fig": "<svg viewBox=\"0 0 340 268\"><path class=\"d-gold\" d=\"M20 190 L150 190 L138 236 L32 236 Z\" stroke-width=\"2\"/><path class=\"d-panel\" d=\"M190 190 L320 190 L308 236 L202 236 Z\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M40 190 L40 92 M70 190 L70 62 M100 190 L100 112 M130 190 L130 80\" stroke-width=\"3\"/><path class=\"d-ink\" d=\"M210 190 L210 150 M240 190 L240 124 M270 190 L270 164 M300 190 L300 138\" stroke-width=\"3\"/><circle class=\"d-sage\" cx=\"40\" cy=\"86\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"70\" cy=\"56\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"100\" cy=\"106\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"130\" cy=\"74\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"210\" cy=\"144\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"240\" cy=\"118\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"270\" cy=\"158\" r=\"9\" stroke-width=\"2\"/><circle class=\"d-sage\" cx=\"300\" cy=\"132\" r=\"9\" stroke-width=\"2\"/><text x=\"85\" y=\"218\" text-anchor=\"middle\">Good soil</text><text x=\"255\" y=\"218\" text-anchor=\"middle\">Poor soil</text><text class=\"s\" x=\"170\" y=\"20\" text-anchor=\"middle\">Seeds from the same mixed bag</text><text class=\"s\" x=\"85\" y=\"256\" text-anchor=\"middle\">inside a pot: seeds differ</text><text class=\"s\" x=\"255\" y=\"256\" text-anchor=\"middle\">between pots: soil differs</text></svg>",
       "alt": "Two pots with four plants each, grown from one bag of mixed seeds. In the pot with good soil, all plants are taller. In the pot with poor soil, all are shorter. Inside each pot, plants also differ from each other, because the seeds differ.",
       "cap": "A sketch, not measured data. Inside a pot, the differences come from the seeds. Between the pots, they come from the soil."
      },
      "Inside each pot, the soil is the same, so the differences come from the seeds: heritability is high. But the difference **between** the pots comes only from the soil. High heritability inside groups tells you nothing about why two groups differ.",
      "South Korean women of 1896 and 1996 are like the two pots. That’s how the opening puzzle is solved.",
      {
       "list": [
        "**It isn’t about one person.** “Your height is 80% genes” has no meaning. Genes and surroundings aren’t two piles inside you.",
        "**It isn’t fixed.** If surroundings become more equal, heritability can go up, because fewer of the differences come from them. It doesn’t have to happen: in a study of 143,390 pairs of twins, the number for height showed no clear trend over a hundred years of births.",
        "**It isn’t a limit.** A highly heritable trait can still change, like the average height in South Korea."
       ]
      }
     ]
    },
    {
     "h": "Fifty years of twins",
     "body": [
      "In 2015, Tinca Polderman and colleagues collected almost every twin study of the past fifty years: 2,748 publications, on more than 17,000 traits, from blood pressure to social habits. On average, heritability was **49%**. It was quite different for different kinds of traits.",
      "So genes matter for a great many things, and they’re hardly ever the whole story. The other half includes something surprising. For many traits in adults, growing up in the same home explained less than people expect. Much of the rest comes from things that brothers and sisters **don’t** share: different friends, teachers, illnesses, luck and measurement errors.",
      "How solid is this? The method depends on some conditions.",
      {
       "table": [
        [
         "The method assumes…",
         "Why people question it"
        ],
        [
         "Identical and fraternal pairs have equally similar surroundings",
         "Identical twins are often treated more alike, and they often spend more time together. Studies that tested this found a small effect for most traits, but the debate goes on."
        ],
        [
         "Twins are like everyone else",
         "Mostly yes, but twins are more often born early and small."
        ],
        [
         "The people studied stand for everybody",
         "Most studies come from richer countries. Newer twin registries, for example in Nigeria, help to fill the gap."
        ]
       ]
      }
     ]
    },
    {
     "h": "Reading DNA directly",
     "body": [
      "Since the 2000s, researchers can compare DNA itself. At first, many hoped to find “the gene for” depression or intelligence. They tested a few likely genes in small groups, and hundreds of papers followed.",
      "In 2019, Richard Border’s team checked 18 of the most studied “depression genes” in very large samples. They found no clear support: these genes did no better than genes picked by chance. It was a hard lesson about small studies.",
      "The large studies tell another story: many variants, each with a tiny effect. A 2022 study of education used DNA from about three million people. All the variants together explained 12 to 16% of the differences. Inside families, the link was only about half as strong. So part of it reflects the homes and places that parents and children share. Almost everyone in that study had European ancestry, and such scores work less well for others.",
      "Even identical twins aren’t perfect copies. In Iceland, researchers found an average of about five small early DNA changes that one twin had and the other didn’t. **[[psych-epigenetics|Epigenetic]]** marks, which help to switch genes on and off, can also differ between twins, and more so with age.",
      {
       "warn": "Twin research has a dark side in its history. Francis Galton wrote about twins in 1875, and later invented the word *eugenics* for his idea of “improving” people by controlling who has children. In the Second World War, Nazi doctors did cruel experiments on twins in Auschwitz. Today, twins take part by their own choice, and ethics committees check the studies. The lesson on intelligence in the next unit says more about the misuse of genetics."
      }
     ]
    },
    {
     "h": "Your turn: fix a headline",
     "body": [
      "Imagine this headline: **“Scientists: patience is 40% genetic. Your parents gave you almost half of your bad temper!”**",
      {
       "ol": [
        "What did the study probably measure? Write one sentence with the words *differences* and *group*.",
        "What’s wrong with the second sentence of the headline?",
        "Does the study show that teaching patience is useless? Say why or why not."
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "In the group that was studied, about 40% of the differences in patience went along with genetic differences.",
        "It turns a number about a group into a number about “you”. One person’s temper can’t be cut into a genetic and a learned part.",
        "No. Heritability says where differences came from in the past, in those surroundings. A new kind of teaching is a new surrounding. Think of the pots."
       ]
      },
      "If you wrote “people” where this answer says “group”, that’s fine. The important step is from *me* to *us*."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "A better picture"
        ],
        [
         "“Genetic means that nothing can be done.”",
         "PKU comes from a gene, and care in the first weeks changes a whole life."
        ],
        [
         "“They found the gene for it.”",
         "For almost every psychological trait, there are thousands of variants, each with a tiny influence."
        ],
        [
         "“If a trait is heritable, differences between two groups are genetic.”",
         "Remember the pots. The seeds can be the same and the soil different."
        ],
        [
         "“My twin and I are different, so genes don’t matter.”",
         "One pair can’t show either thing. Researchers need hundreds of pairs."
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**In DNA test ads:** a percentage or a “risk score” compares you with a group. It isn’t a forecast of your life.",
        "**At the doctor’s:** “Does it run in the family?” is a useful question, because families share genes **and** habits.",
        "**At family parties:** “You get that from your grandmother.” Perhaps. She may also have taught it to you."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-gene",
        "psych-polygenic-trait",
        "psych-twin-study",
        "psych-heritability",
        "psych-epigenetics"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l7-x1",
     "after": 1,
     "type": "mcq",
     "q": "What does the story of PKU show?",
     "options": [
      {
       "t": "A condition that comes from one gene can’t be changed by anything in the surroundings.",
       "why": "With special food from the first weeks and medical care, most children with PKU develop well. So the surroundings can change something here."
      },
      {
       "t": "Surroundings can change the result, even when the cause is a single gene.",
       "ok": true,
       "why": "The gene stays the same, but food and medical care change what happens to the child."
      },
      {
       "t": "PKU is caused by food, and not by genes.",
       "why": "PKU is caused by a change in one gene. Food matters because the body can’t break down one part of it."
      },
      {
       "t": "Most human traits come from one gene, like PKU does.",
       "why": "PKU is unusual. Most traits that psychologists study have thousands of small genetic influences."
      }
     ]
    },
    {
     "id": "e2u25-l7-x2",
     "after": 2,
     "type": "number",
     "q": "In a study of worrying, the likeness of identical pairs is **0.45** and the likeness of fraternal pairs is **0.25**. Using the simple twin method, what is the first estimate of heritability, in percent?",
     "answer": 40,
     "tol": 0.5,
     "unit": "%",
     "why": "First find the difference: 0.45 − 0.25 = 0.20. Then double it: 0.20 × 2 = 0.40, which is **40%**. The number describes the differences in this group, not one person.",
     "wrongs": [
      {
       "v": 20,
       "tol": 0.5,
       "why": "You found the difference, 0.20, but didn’t double it. The gap shows only half of the genetic part, because fraternal twins share about half of the DNA that varies."
      },
      {
       "v": 45,
       "tol": 0.5,
       "why": "45% is the likeness of identical twins. They also share a home, so their likeness alone can’t show the part of genes. You need to compare them with fraternal twins."
      },
      {
       "v": 90,
       "tol": 0.5,
       "why": "You doubled the likeness of identical twins. Take the difference between the two kinds of twins first, and then double it."
      }
     ]
    },
    {
     "id": "e2u25-l7-x3",
     "after": 3,
     "type": "sort",
     "q": "Which statements can a heritability of 60% support?",
     "buckets": [
      "It can say this",
      "It can’t say this"
     ],
     "items": [
      {
       "t": "In this group, a bit more than half of the differences go along with genetic differences.",
       "b": 0,
       "why": "Heritability is about the differences in one group at one time, and this sentence says that."
      },
      {
       "t": "60% of Amara’s shyness comes from her genes.",
       "b": 1,
       "why": "The number describes a group. You can’t divide one person’s trait in this way."
      },
      {
       "t": "The number could be different in another country or another century.",
       "b": 0,
       "why": "When surroundings change, the share of the differences that comes from them changes too."
      },
      {
       "t": "A program that helps shy people can’t work.",
       "b": 1,
       "why": "Heritability doesn’t set a limit. A new program changes people’s surroundings, and the number says nothing about how well that works."
      },
      {
       "t": "Two countries differ in this trait because of their genes.",
       "b": 1,
       "why": "Heritability is about the differences inside one group. Even if it’s high inside each group, it says nothing about why two groups differ."
      }
     ]
    },
    {
     "id": "e2u25-l7-x4",
     "after": 4,
     "type": "match",
     "q": "Match each finding with what it suggests.",
     "pairs": [
      [
       "Identical pairs are much more alike than fraternal pairs",
       "Genes have a part in the differences",
       "A twin study looks for this gap. Both kinds of twins share a home, but identical twins share more DNA."
      ],
      [
       "Identical and fraternal pairs are equally alike, and very alike",
       "The shared home has a large part",
       "If more shared DNA makes no difference, the surroundings that both kinds share are the better explanation."
      ],
      [
       "Even identical pairs differ a lot",
       "Things that twins don’t share matter",
       "Their DNA is almost the same, and so is their home. That leaves separate experiences, luck and measurement errors."
      ]
     ]
    },
    {
     "id": "e2u25-l7-x5",
     "after": 5,
     "type": "mcq",
     "q": "In 2019, researchers tested 18 famous “depression genes” in very large samples. What did they find?",
     "options": [
      {
       "t": "The genes explained about half of all depression.",
       "why": "No single gene, and no small set of genes, explains anything close to that."
      },
      {
       "t": "Depression has nothing to do with genes.",
       "why": "Twin and DNA studies do find a genetic part. It’s spread over a very large number of variants."
      },
      {
       "t": "The genes did no better than genes picked by chance.",
       "ok": true,
       "why": "The earlier results came mostly from small studies, and they didn’t hold up in large ones."
      },
      {
       "t": "The genes worked for men, but they didn’t work for women in any of the samples.",
       "why": "The study found no clear support for these genes in general. It didn’t report a difference between men and women."
      }
     ]
    },
    {
     "id": "e2u25-l7-x6",
     "after": 6,
     "type": "spot",
     "q": "Tap the parts of this short article that go **further than a twin study can**.",
     "ask": "goes too far",
     "parts": [
      "The team compared 900 pairs of twins. ",
      {
       "t": "Identical twins were more alike in curiosity than fraternal twins. ",
       "flag": false,
       "why": "A twin study can report this, because it compares the two kinds of twins."
      },
      {
       "t": "About 45% of the differences in the group went along with genetic differences. ",
       "flag": false,
       "why": "The wording is correct, because it speaks of differences in a group."
      },
      {
       "t": "So 45% of your own curiosity was decided before you were born. ",
       "flag": true,
       "why": "This sentence jumps from a group to one person, and the number can’t tell us about one person."
      },
      {
       "t": "The twins all came from one country, so other places may give other numbers. ",
       "flag": false,
       "why": "The writer names a fair limit. Heritability can differ between places and times."
      },
      {
       "t": "Schools can stop trying to make children curious.",
       "flag": true,
       "why": "Heritability doesn’t set a limit. A good school is part of a child’s surroundings, and it may change a lot."
      }
     ]
    },
    {
     "id": "e2u25-l7-x7",
     "after": 7,
     "type": "explain",
     "q": "A friend says: “Height is 80% genetic, so better food for children can’t make people taller.” Use the two pots or South Korea to answer kindly.",
     "size": "3–4 sentences",
     "model": "The 80% is about differences inside one group, where most people have similar surroundings. It doesn’t tell us what happens when the surroundings change for everyone. Two pots from the same bag of seeds grow to different heights if the soil is different. In South Korea, women born in 1996 were about 20 centimeters taller than women born in 1896, although genes hardly changed in that time.",
     "points": [
      "Says that the number is about differences inside a group",
      "Says that changed surroundings can move the whole group",
      "Uses the pots or South Korea correctly"
     ]
    }
   ],
   "apply": {
    "intro": "These tasks need only your eyes and a notebook. Please don’t ask anyone about their health or their family history.",
    "tasks": [
     {
      "t": "Look for a percentage",
      "how": [
       "Find one news story or ad that says something is “genetic”, “in your DNA” or “inherited”.",
       "Does it speak about differences in a group, or about “you”?",
       "Rewrite its main sentence so that it says only what a study could show."
      ],
      "write": "The story said… I’d write…"
     },
     {
      "t": "Two possible causes of one habit",
      "how": [
       "Choose one harmless thing that you share with someone who raised you, such as a way of laughing or a love of spicy food.",
       "Write one way in which genes could have a part in it, and one way in which the surroundings could.",
       "Notice that you can’t decide between them. One family can’t show it."
      ],
      "write": "The habit… genes could… surroundings could…"
     }
    ],
    "proof": "One rewritten sentence about genes, and one habit with two possible causes."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 3.1, “Human Genetics”",
     "note": "It explains chromosomes and dominant and recessive genes. Two of its simple cases are out of date: a cleft chin isn’t decided by one gene, and newer studies explain more than small “candidate gene” studies did."
    }
   ],
   "sources": [
    {
     "t": "NCD Risk Factor Collaboration (2016), A century of trends in adult human height, eLife 5: e13410",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4961475"
    },
    {
     "t": "Polderman, T. J. C. et al. (2015), Meta-analysis of the heritability of human traits based on fifty years of twin studies, Nature Genetics 47: 702–709",
     "url": "https://doi.org/10.1038/ng.3285"
    },
    {
     "t": "Border, R. et al. (2019), No support for historical candidate gene or candidate gene-by-interaction hypotheses for major depression across multiple large samples, American Journal of Psychiatry 176: 376–387",
     "url": "https://pubmed.ncbi.nlm.nih.gov/30845820/"
    },
    {
     "t": "Okbay, A. et al. (2022), Polygenic prediction of educational attainment within and between families from genome-wide association analyses in 3 million individuals, Nature Genetics 54: 437–449",
     "url": "https://doi.org/10.1038/s41588-022-01016-z"
    },
    {
     "t": "Jonsson, H. et al. (2021), Differences between germline genomes of monozygotic twins, Nature Genetics 53: 27–34",
     "url": "https://doi.org/10.1038/s41588-020-00755-1"
    },
    {
     "t": "Hur, Y.-M. et al. (2019), The Nigerian Twin and Sibling Registry: an update, Twin Research and Human Genetics 22: 637–640",
     "url": "https://doi.org/10.1017/thg.2019.110"
    },
    {
     "t": "Jelenkovic, A. et al. (2016), Genetic and environmental influences on adult human height across birth cohorts from 1886 to 1994, eLife 5: e20320",
     "url": "https://doi.org/10.7554/eLife.20320"
    }
   ]
  },
  {
   "id": "e2u25-l8",
   "title": "Sleep and dreams",
   "minutes": 85,
   "hook": {
    "q": "In 2021, four sleep laboratories tried to talk with people who were in the middle of a dream. What happened?",
    "options": [
     "It can’t be done: nobody ever reacted",
     "People talked in their sleep, but it made no sense",
     "Some dreamers answered simple questions correctly, with their eyes or face",
     "Everyone woke up as soon as a question was asked"
    ],
    "answer": 2,
    "reveal": "**Some dreamers answered.** They knew that they were dreaming, and they had agreed on signals before, such as moving their eyes to the left and right. Asked for 8 minus 6, one person moved their eyes left and right twice, without waking up. Most questions got no answer, but the correct ones came too often to be luck. This lesson shows what sleep is, and why a dreaming brain can do such a thing."
   },
   "goals": [
    "Read a chart of one night’s sleep, and say where deep sleep and REM sleep are most common",
    "Explain the two processes that make you sleepy at certain times",
    "Say what researchers agree on about the purpose of sleep, and what they still discuss",
    "Tell a claim about dreams that has evidence from one that doesn’t"
   ],
   "learn": [
    {
     "h": "The boy with wires on his head",
     "body": [
      {
       "lead": "In December 1951, an eight-year-old boy named Armond went to bed in a laboratory in Chicago. His father, the student Eugene Aserinsky, had fixed wires near his eyes and on his head."
      },
      "An old machine drew the signals on paper. Most people then thought that a sleeping brain simply rests. For a while, the lines were calm, too. Then the pens began to jump. It looked as if Armond was awake and looking around. His father went in to check. The boy was fast asleep.",
      "Aserinsky and his professor, Nathaniel Kleitman, tested adults next, and published their results in 1953. During these periods the eyes moved quickly under closed eyelids. When people were woken at such a moment, they could tell a dream 20 times out of 27. At other moments, it was only a few times out of 23.",
      "The state got the name **[[psych-rem-sleep|REM sleep]]**, for *rapid eye movement*. From then on, sleep was no longer one long pause. It had parts, and an order."
     ]
    },
    {
     "h": "One night, drawn as a line",
     "body": [
      "To see sleep, researchers record brain waves, eye movements and muscles. The signals show **REM sleep** and three kinds of **non-REM sleep**, called N1, N2 and N3.",
      {
       "table": [
        [
         "Kind",
         "What’s going on"
        ],
        [
         "N1",
         "You’re drifting off. A small sound wakes you, and you may say, “I wasn’t asleep.”"
        ],
        [
         "N2",
         "Light sleep, with short bursts of fast brain waves. Adults spend about half of the night here."
        ],
        [
         "N3, **[[psych-deep-sleep|deep sleep]]**",
         "Large, slow brain waves. It’s hard to wake you, and you’re confused if someone does."
        ],
        [
         "REM",
         "A very active brain, quick eye movements and loose muscles. About a fifth to a quarter of an adult’s night."
        ]
       ]
      },
      "Together they make a round of about 90 minutes, and a night has four to six rounds. The rounds aren’t equal.",
      {
       "fig": "<svg viewBox=\"0 0 340 256\"><rect class=\"d-lup\" x=\"82\" y=\"172\" width=\"122\" height=\"24\" rx=\"4\" stroke-width=\"1\"/><path class=\"d-soft\" d=\"M82 24 L82 204 L330 204\" stroke-width=\"1.5\"/><path class=\"d-ink\" d=\"M82 40 L88.1 40 L88.1 112 L92.7 112 L92.7 148 L103.3 148 L103.3 184 L121.7 184 L121.7 148 L126.2 148 L126.2 76 L130.8 76 L130.8 148 L143 148 L143 184 L164.4 184 L164.4 148 L172 148 L172 76 L181.1 76 L181.1 148 L194.9 148 L194.9 184 L205.5 184 L205.5 148 L216.2 148 L216.2 76 L231.5 76 L231.5 148 L258.9 148 L258.9 76 L277.2 76 L277.2 148 L298.5 148 L298.5 76 L321.4 76 L321.4 40 L326 40 L326 40\" stroke-width=\"2\"/><path class=\"d-rosel\" d=\"M126.2 76 L130.8 76 M172 76 L181.1 76 M216.2 76 L231.5 76 M258.9 76 L277.2 76 M298.5 76 L321.4 76\" stroke-width=\"7\"/><text class=\"s\" x=\"76\" y=\"44\" text-anchor=\"end\">Awake</text><text class=\"s\" x=\"76\" y=\"80\" text-anchor=\"end\">REM</text><text class=\"s\" x=\"76\" y=\"116\" text-anchor=\"end\">N1 light</text><text class=\"s\" x=\"76\" y=\"152\" text-anchor=\"end\">N2 light</text><text class=\"s\" x=\"76\" y=\"188\" text-anchor=\"end\">N3 deep</text><text class=\"s\" x=\"82\" y=\"222\" text-anchor=\"middle\">0</text><text class=\"s\" x=\"143\" y=\"222\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"204\" y=\"222\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"265\" y=\"222\" text-anchor=\"middle\">6</text><text class=\"s\" x=\"326\" y=\"222\" text-anchor=\"middle\">8</text><text class=\"s\" x=\"206\" y=\"244\" text-anchor=\"middle\">hours since going to bed</text></svg>",
       "alt": "A chart of one night, from 0 to 8 hours. The line steps down from awake through N1 and N2 to deep N3 sleep, and up again to REM, about five times. Deep sleep is mostly in the first four hours, marked with a tinted band. REM periods, drawn as thick lines, get longer toward the morning. The line ends at awake.",
       "cap": "A sketch of one adult’s night, not measured data. Deep sleep comes mostly early (the tinted band). REM periods (thick lines) grow toward morning."
      },
      "Short moments of waking are part of a healthy night, too. Most people forget them.",
      "In REM sleep, signals from the brain stem keep most muscles from moving, so people mostly don’t act out their dreams. Sometimes a person wakes while this is still switched on. For a short time they can’t move, and may feel that someone is in the room. It’s called **sleep paralysis**. It’s frightening, it passes, and many cultures have their own name and story for it."
     ]
    },
    {
     "h": "Two processes that work together",
     "body": [
      "Why are you tired at eleven at night, but wide awake at eleven in the morning after a bad night? In 1982, the researcher Alexander Borbély in Zurich described two processes that work together.",
      "**Process 1: [[psych-sleep-pressure|sleep pressure]].** It’s like an hourglass. From the moment you wake up, the need for sleep grows, and sleep turns the glass over again. One of the signals is a substance called **adenosine**, which builds up in the brain while you’re awake. The last lesson of this unit comes back to it, with a cup of coffee.",
      "**Process 2: the body clock.** A tiny group of cells deep in the brain keeps a daily beat, the **[[psych-circadian-rhythm|circadian rhythm]]**. It keeps you awake in the evening, when the pressure is already high, and lets you fall asleep at night. So after a sleepless night, you may feel *better* at ten in the morning than at five. The pressure didn’t fall. The clock came to help.",
      "How exact is the clock? In 1999, Charles Czeisler’s team kept 24 people in dim rooms without clocks or sunlight, on days of 20 or 28 hours. Their inner clocks went on at their own speed: about 24 hours and 11 minutes. That small extra has to be corrected every day, and **light** does it. Bright light in the evening moves the clock later. Light in the morning moves it earlier.",
      {
       "key": "Sleepiness is pressure plus clock. Night workers and travelers feel it when the two don’t agree, and that isn’t a sign of a weak character."
      }
     ]
    },
    {
     "h": "How do people sleep where there’s no electric light?",
     "body": [
      "You may have read that people “naturally” sleep nine hours, or go to bed at sunset. In 2015, Gandhi Yetish and colleagues looked at 94 adults in three societies without electric light: the Hadza in Tanzania, the San in Namibia and the Tsimane in Bolivia. They wore small motion sensors on the wrist.",
      "On average, they slept between about 5.7 and 7.1 hours. They usually fell asleep more than three hours after sunset. They slept while the night was getting colder, so temperature may be a signal, too.",
      "Be careful with this result. It doesn’t show that six hours are enough for you. These groups aren’t windows into the Stone Age, either. They’re people of today. But the study does show that there was no golden time when everybody slept nine perfect hours. Needs also change with age, and they differ from person to person. The advice for adults is in *Sleep, breaks and movement* in How Learning Works."
     ]
    },
    {
     "h": "What is sleep for?",
     "body": [
      "Nobody has a single answer, and there may be several. Every animal with a brain that has been studied well shows some kind of sleep, although an animal that sleeps can’t eat or run away. So it must do something important.",
      {
       "table": [
        [
         "Idea",
         "How strong is it?"
        ],
        [
         "The brain needs it to think, react and stay in a balanced mood",
         "Strong. People who are kept awake make more mistakes, and become easier to upset."
        ],
        [
         "It helps to keep new memories",
         "Strong in general, with open questions about details. How Learning Works explains it."
        ],
        [
         "It supports growth, repair and defense against illness",
         "Good evidence, from hormones and from studies of colds and vaccines."
        ],
        [
         "It washes waste out of the brain",
         "Open. A famous study of mice in 2013 found it. Another study of mice in 2024 found the opposite."
        ]
       ]
      },
      "The last line is worth a second look. Many books and videos already say as a fact that sleep washes the brain. It may turn out to be right in part. For now, it’s a question that laboratories are working on.",
      "If sleep is poor for weeks and makes your days hard, or if someone notices that your breathing stops at night, talk to a doctor or nurse. For long-lasting insomnia, European guidelines from 2023 name a talking treatment, **cognitive behavioral therapy for insomnia**, as the first choice for adults. It has good evidence, and it can also be done online."
     ]
    },
    {
     "h": "Dreams: what we know",
     "body": [
      "People dream in REM sleep and in non-REM sleep. REM dreams are often longer and stranger. Someone who “never dreams” usually does remember dreams when woken in a laboratory at the right moment.",
      "What are they about? Mostly about people, places and worries from waking life, mixed in new ways. In 2023, David Samson and colleagues compared dreams of BaYaka people in the Republic of the Congo and Hadza people in Tanzania with those of groups in Europe and North America. The dreams of the BaYaka and Hadza had more danger in them. But the BaYaka dreams were also more about the community, and the Hadza dreams had few bad feelings. The authors think that dreams may help with feelings. It’s one idea among several, and nobody has settled the question.",
      "In a **[[psych-lucid-dream|lucid dream]]**, people know that they’re dreaming. That’s how the laboratories in the opening question could do their work. In the 2021 study, led by Karen Konkoly, 36 people took part in the United States, France, Germany and the Netherlands. They were asked 158 questions during lucid dreams. Almost one in five got a correct answer, and most got none. The correct answers came from only six of the people.",
      "And the hidden meaning? Sigmund Freud thought that dreams hide forbidden wishes behind symbols. His book of 1899 is important for history. But researchers haven’t found evidence for a code in which a certain picture always means a certain thing. A dream about losing your teeth isn’t a message about the future. It can still be a good way to start a talk about what’s on your mind."
     ]
    },
    {
     "h": "Your turn: read three nights",
     "body": [
      "Use the chart and the two processes. No numbers are needed.",
      {
       "ol": [
        "Ana has to get up two hours earlier than usual. Which kind of sleep does she lose most of?",
        "Tomás flies far to the east. At local bedtime he’s wide awake, although he’s been up for 20 hours. Which process is high, and which one doesn’t agree?",
        "Mei naps from six to eight in the evening. Why may it be hard for her to fall asleep at eleven?"
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "REM sleep. The last hours of the night have the longest REM periods, and little deep sleep.",
        "His sleep pressure is high. His body clock is still on home time, where it’s day.",
        "The nap used up some of her sleep pressure. At eleven, the hourglass is only partly full."
       ]
      },
      "Did you answer the second one with “jet lag”? That’s right as well. Now you know what’s behind the name."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "A better picture"
        ],
        [
         "“The brain switches off at night.”",
         "It changes its way of working. In REM sleep it’s about as active as in the daytime."
        ],
        [
         "“Everyone needs exactly eight hours.”",
         "Needs differ with age and from person to person. Eight is a round number."
        ],
        [
         "“Waking up at night means that I slept badly.”",
         "Short moments of waking are part of every night."
        ],
        [
         "“A dream dictionary can tell me what my dream means.”",
         "There’s no evidence for a fixed code of symbols."
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a watch or phone:** sleep trackers guess the kind of sleep from movement and heartbeat. They give a fair idea of the total time, but they miss many wakings, and they’re weaker on the kinds of sleep. If the number worries you, you may switch it off.",
        "**In schools:** the body clock moves later in the teenage years, and that’s one reason for the debate about starting times.",
        "**In hospitals:** many wards now turn down lights and noise at night."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-rem-sleep",
        "psych-deep-sleep",
        "psych-sleep-pressure",
        "psych-circadian-rhythm",
        "psych-lucid-dream"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l8-x1",
     "after": 1,
     "type": "match",
     "q": "Match each kind of sleep with its description.",
     "pairs": [
      [
       "N1",
       "Drifting off: a small sound is enough to wake you",
       "N1 is the step between waking and sleeping. Many people don’t notice that they were asleep."
      ],
      [
       "N3",
       "Slow, large brain waves: it’s hard to wake you",
       "N3 is deep sleep. It’s most common in the first half of the night."
      ],
      [
       "REM",
       "Quick eye movements, an active brain and loose muscles",
       "REM is named after the eye movements, and REM periods get longer toward morning."
      ],
      [
       "N2",
       "Light sleep with short bursts of fast waves: about half of an adult’s night",
       "N2 comes between drifting off and deep sleep, and adults spend more time in it than in any other kind of sleep."
      ]
     ]
    },
    {
     "id": "e2u25-l8-x2",
     "after": 1,
     "type": "mcq",
     "q": "Look at the chart of a night. When is a person most likely to be in a long REM period?",
     "options": [
      {
       "t": "In the first half hour after going to bed",
       "why": "The night usually starts with non-REM sleep. The first REM period comes later, and it’s short."
      },
      {
       "t": "In the last hours before waking up",
       "ok": true,
       "why": "REM periods get longer toward morning. That’s why many people remember a dream when the alarm rings."
      },
      {
       "t": "In the middle of the first round, together with the deepest part of deep sleep",
       "why": "Deep sleep and REM are two different states. They don’t happen together."
      },
      {
       "t": "At any time, because the rounds are all the same",
       "why": "The rounds change during the night. Early ones have more deep sleep, and late ones have more REM."
      }
     ]
    },
    {
     "id": "e2u25-l8-x3",
     "after": 2,
     "type": "sort",
     "q": "Which process is behind each situation most of all?",
     "buckets": [
      "Sleep pressure",
      "Body clock"
     ],
     "items": [
      {
       "t": "After a long nap, Priya isn’t tired at bedtime.",
       "b": 0,
       "why": "Her nap used up part of the sleep pressure that had built up."
      },
      {
       "t": "After a night without sleep, Kenji feels a bit better at ten in the morning.",
       "b": 1,
       "why": "He’s been awake even longer, so his sleep pressure is higher. He feels better because his body clock is helping him up."
      },
      {
       "t": "The longer Sione stays awake, the faster he falls asleep in the end.",
       "b": 0,
       "why": "Sleep pressure is like an hourglass that keeps filling while he’s awake."
      },
      {
       "t": "A week after flying home, Lucía is sleepy at the right time again.",
       "b": 1,
       "why": "Light has slowly moved her clock back to local time."
      },
      {
       "t": "Even with a free week, a night nurse finds it hard to sleep at noon.",
       "b": 1,
       "why": "At noon, a nurse’s body clock says “day”, whatever the plan is."
      }
     ]
    },
    {
     "id": "e2u25-l8-x4",
     "after": 3,
     "type": "mcq",
     "q": "A 2015 study measured sleep in three societies without electric light: the Hadza, the San and the Tsimane. What can it support?",
     "options": [
      {
       "t": "Six hours of sleep are enough for every healthy adult in the world.",
       "why": "The study describes three groups. It didn’t test what other people need for their health."
      },
      {
       "t": "Before electric light, people went to sleep as soon as the sun had set.",
       "why": "These groups usually fell asleep more than three hours after sunset."
      },
      {
       "t": "Electric light has no influence on sleep.",
       "why": "The study can’t show that. Light in the evening does move the body clock."
      },
      {
       "t": "People without electric light don’t always sleep eight or nine hours.",
       "ok": true,
       "why": "In the three groups, people slept between about 5.7 and 7.1 hours on average."
      }
     ]
    },
    {
     "id": "e2u25-l8-x5",
     "after": 4,
     "type": "sort",
     "q": "Which of these claims about sleep are well supported, and which are still open?",
     "buckets": [
      "Well supported",
      "Still open"
     ],
     "items": [
      {
       "t": "People who are kept awake make more mistakes.",
       "b": 0,
       "why": "Many experiments show this, both with simple reaction tests and with real tasks."
      },
      {
       "t": "Sleep washes waste out of the human brain.",
       "b": 1,
       "why": "Studies of mice disagree with each other about this, so the question is still open."
      },
      {
       "t": "Sleep helps to keep new memories.",
       "b": 0,
       "why": "The main finding is solid, although researchers are still working on the details."
      },
      {
       "t": "Dreams have one main purpose.",
       "b": 1,
       "why": "There are several ideas about this, for example that dreams help us with feelings. None of them is settled."
      }
     ]
    },
    {
     "id": "e2u25-l8-x6",
     "after": 5,
     "type": "spot",
     "q": "A friend sends you this message about dreams. Tap the parts that the evidence **doesn’t** support.",
     "ask": "has no good evidence",
     "parts": [
      "I read about dreams last night. ",
      {
       "t": "We have them in REM sleep and in other parts of the night, too. ",
       "flag": false,
       "why": "People report dreams from non-REM sleep as well as from REM sleep."
      },
      {
       "t": "A dream about water always means that you’re hiding a wish. ",
       "flag": true,
       "why": "There’s no evidence for a fixed code of dream symbols."
      },
      {
       "t": "Dreams often use people and worries from our daily life. ",
       "flag": false,
       "why": "Studies in different societies have found links between dreams and waking life."
      },
      {
       "t": "Some people know that they’re dreaming while they dream. ",
       "flag": false,
       "why": "This is called a lucid dream, and laboratories have confirmed it with eye signals."
      },
      {
       "t": "And if you dream of an exam, you’ll soon have bad luck.",
       "flag": true,
       "why": "Dreams don’t tell the future. If you dream of an exam, it may only show that something is on your mind."
      }
     ]
    },
    {
     "id": "e2u25-l8-x7",
     "after": 6,
     "type": "explain",
     "q": "Oluwaseun works nights and sleeps badly in the daytime. A cousin says: “You’re tired, so just sleep!” Explain with the two processes why it isn’t so simple.",
     "size": "3–4 sentences",
     "model": "After a night of work, Oluwaseun’s sleep pressure is high, so falling asleep may be easy. But the body clock says that it’s day, and it works against sleep. That’s why sleep in the daytime is often shorter and lighter. Bright light on the way home can make it harder still, because light sets the clock. It isn’t a question of trying.",
     "points": [
      "Says that sleep pressure is high after a long time awake",
      "Says that the body clock works against sleep in the daytime",
      "Mentions light, or says that it isn’t about effort"
     ]
    }
   ],
   "apply": {
    "intro": "Choose what’s comfortable. If thinking about your sleep makes you worry, do the second task and skip the first.",
    "tasks": [
     {
      "t": "Two processes in one ordinary day",
      "how": [
       "On one day, write down three moments: when you feel most awake, when you feel sleepy in the daytime, and when you get sleepy at night.",
       "Next to each, write *pressure*, *clock* or *both*.",
       "Don’t change anything. You’re only watching."
      ],
      "write": "Most awake at… sleepy at… I think it’s…"
     },
     {
      "t": "Check one sentence about sleep",
      "how": [
       "Find one claim about sleep or dreams in an ad, an app or a video.",
       "Is it well supported, open or without evidence? Use the tables in this lesson.",
       "Write the claim again, with the right amount of certainty."
      ],
      "write": "The claim… how sure… my version…"
     }
    ],
    "proof": "Three moments of one day with a reason for each, or one claim rewritten with care."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Sections 4.2, “Sleep and Why We Sleep”, and 4.3, “Stages of Sleep”",
     "note": "Good for the brain waves of each stage. It says that dreaming happens in REM sleep; dreams are reported from non-REM sleep as well."
    }
   ],
   "sources": [
    {
     "t": "Aserinsky, E. & Kleitman, N. (1953), Regularly occurring periods of eye motility, and concomitant phenomena, during sleep, Science 118: 273–274",
     "url": "https://pubmed.ncbi.nlm.nih.gov/13089671/"
    },
    {
     "t": "Czeisler, C. A. et al. (1999), Stability, precision, and near-24-hour period of the human circadian pacemaker, Science 284: 2177–2181",
     "url": "https://pubmed.ncbi.nlm.nih.gov/10381883/"
    },
    {
     "t": "Yetish, G. et al. (2015), Natural sleep and its seasonal variations in three pre-industrial societies, Current Biology 25: 2862–2868",
     "url": "https://pubmed.ncbi.nlm.nih.gov/26480842/"
    },
    {
     "t": "Konkoly, K. R. et al. (2021), Real-time dialogue between experimenters and dreamers during REM sleep, Current Biology 31: 1417–1427",
     "url": "https://pubmed.ncbi.nlm.nih.gov/33607035/"
    },
    {
     "t": "Samson, D. R. et al. (2023), Evidence for an emotional adaptive function of dreams: a cross-cultural study, Scientific Reports 13",
     "url": "https://pubmed.ncbi.nlm.nih.gov/37783728/"
    },
    {
     "t": "Miao, A. et al. (2024), Brain clearance is reduced during sleep and anesthesia, Nature Neuroscience 27: 1046–1050",
     "url": "https://doi.org/10.1038/s41593-024-01638-y"
    },
    {
     "t": "Riemann, D. et al. (2023), The European Insomnia Guideline: An update on the diagnosis and treatment of insomnia 2023, Journal of Sleep Research 32",
     "url": "https://doi.org/10.1111/jsr.14035"
    }
   ]
  },
  {
   "id": "e2u25-l9",
   "title": "Seeing and hearing: from light and sound to a world",
   "minutes": 90,
   "hook": {
    "q": "On a dark night, you see a very faint star out of the corner of your eye. You turn to look straight at it. What often happens?",
    "options": [
     "It disappears",
     "It becomes brighter",
     "It turns red",
     "It starts to move in a circle"
    ],
    "answer": 0,
    "reveal": "**It disappears.** The center of your view has the sharpest cells of the eye, but they need a lot of light. The cells that can catch a faint star are around the center. So people who watch the night sky look a little to the side. This lesson follows light and sound from the world to the brain."
   },
   "goals": [
    "Follow light from the front of the eye to the back of the brain",
    "Explain what rods and cones each do well",
    "Follow a sound from the air to the hearing nerve, and explain how the cochlea sorts high and low sounds",
    "Explain how two ears tell you where a sound comes from, and why loud sound can harm hearing for good"
   ],
   "learn": [
    {
     "h": "A dark room in Cairo",
     "body": [
      {
       "lead": "About a thousand years ago, the scholar Ibn al-Haytham, born in Basra, worked in Cairo on an old question: how do we see?"
      },
      "Some respected thinkers before him had taught that the eye sends out rays, like fingers that touch the world. Ibn al-Haytham looked for tests. When you stare at a very bright light, your eyes hurt, so something seems to come **in**. In a dark room with a small hole, the light of several lamps outside made several spots on the wall. When one lamp was covered, its spot went away. Light traveled in straight lines from things to the wall, and, he argued, to the eye.",
      "You may know him from *Scholarship in the Islamic world, and how knowledge traveled* and from this unit’s short history. There you also met his second idea: the eye alone doesn’t see, and a quick judgment follows.",
      "Here we follow the first part of the road, from the world to the brain. The judgment gets its own lesson: *How the brain fills in what’s missing*."
     ]
    },
    {
     "h": "One job for every sense",
     "body": [
      "Your brain has never met light. It’s in the dark, inside the skull. Everything that it knows arrives as signals in nerve cells, and *Neurons: how one cell talks to the next* explains those.",
      "So every sense has the same first job: turn something in the world into nerve signals. This step is called **[[psych-transduction|transduction]]**. A translator in the eye turns light into signals. A translator in the ear does it with movement.",
      "Two more words help. **Sensation** is the first part: cells catch something and report it. **Perception** is what you get in the end: a face, a doorbell, your own street.",
      {
       "key": "The senses translate. The brain never gets the light or the sound itself, only signals about them."
      },
      "How does the brain know if a signal means light or sound? Mostly by the road that it comes in on. Signals from the eye go to other places than signals from the ear."
     ]
    },
    {
     "h": "Into the eye",
     "body": [
      {
       "fig": "<svg viewBox=\"0 0 340 290\"><circle class=\"d-panel\" cx=\"180\" cy=\"100\" r=\"72\" stroke-width=\"1\"/><circle class=\"d-soft\" cx=\"180\" cy=\"100\" r=\"72\" stroke-width=\"2\"/><path class=\"d-lup\" d=\"M124 55 Q92 100 124 145 Q112 100 124 55 Z\" stroke-width=\"2\"/><path class=\"d-gold\" d=\"M126 58 L136 84 M126 142 L136 116\" stroke-width=\"6\"/><ellipse class=\"d-sage\" cx=\"143\" cy=\"100\" rx=\"10\" ry=\"22\" stroke-width=\"2\"/><path class=\"d-rosel\" d=\"M196 34 A68 68 0 0 1 235 60 M243 73 A68 68 0 0 1 241 131 M229 147 A68 68 0 0 1 196 166\" stroke-width=\"6\"/><path class=\"d-rosel\" d=\"M235 60 A68 68 0 0 1 243 73\" stroke-width=\"6\"/><path class=\"d-gold\" d=\"M241 131 L300 158 L290 178 L229 147 Z\" stroke-width=\"2\"/><path class=\"d-soft\" d=\"M20 84 L110 84 L143 87 L246 100 M20 116 L110 116 L143 113 L246 100\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><circle class=\"d-inkf\" cx=\"246\" cy=\"100\" r=\"4\"/><text class=\"s\" x=\"12\" y=\"104\">light</text><path class=\"d-soft\" d=\"M107 100 L84 40 M130 70 L112 24 M143 78 L150 20 M212 37 L222 18 M250 100 L288 84\" stroke-width=\"1\"/><circle class=\"d-panel\" cx=\"80\" cy=\"32\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"80\" y=\"36\" text-anchor=\"middle\">1</text><circle class=\"d-panel\" cx=\"110\" cy=\"18\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"110\" y=\"22\" text-anchor=\"middle\">2</text><circle class=\"d-panel\" cx=\"152\" cy=\"16\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"152\" y=\"20\" text-anchor=\"middle\">3</text><circle class=\"d-panel\" cx=\"228\" cy=\"14\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"228\" y=\"18\" text-anchor=\"middle\">4</text><circle class=\"d-panel\" cx=\"298\" cy=\"80\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"298\" y=\"84\" text-anchor=\"middle\">5</text><circle class=\"d-panel\" cx=\"312\" cy=\"176\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"312\" y=\"180\" text-anchor=\"middle\">6</text><circle class=\"d-panel\" cx=\"20\" cy=\"204\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"20\" y=\"208\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"37\" y=\"208\">cornea</text><circle class=\"d-panel\" cx=\"20\" cy=\"232\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"20\" y=\"236\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"37\" y=\"236\">iris, around the pupil</text><circle class=\"d-panel\" cx=\"20\" cy=\"260\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"20\" y=\"264\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"37\" y=\"264\">lens</text><circle class=\"d-panel\" cx=\"186\" cy=\"204\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"186\" y=\"208\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"203\" y=\"208\">retina</text><circle class=\"d-panel\" cx=\"186\" cy=\"232\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"186\" y=\"236\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"203\" y=\"236\">fovea: sharpest view</text><circle class=\"d-panel\" cx=\"186\" cy=\"260\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"186\" y=\"264\" text-anchor=\"middle\">6</text><text class=\"s\" x=\"203\" y=\"264\">optic nerve</text></svg>",
       "alt": "One eye, cut open and seen from above. Light comes in from the left through the cornea, passes the opening in the iris and the lens, and meets at a point on the retina at the back. This point is the fovea, with the sharpest view. The optic nerve leaves the back of the eye a little to one side.",
       "cap": "A simple drawing of one eye from above. The place where the optic nerve leaves has no light-sensitive cells."
      },
      "Light first meets the clear front window, the **cornea**, which does most of the bending. Then it goes through the **pupil**, the dark opening in the colored iris. The **lens** adjusts the focus for near and far. At the back is the **[[psych-retina|retina]]**, a thin layer of cells. The picture on it is upside down, and that’s no problem. Nobody inside your head looks at it. The brain only needs signals that fit the world.",
      {
       "table": [
        [
         "",
         "Cones",
         "Rods"
        ],
        [
         "How many",
         "About 5 million in each eye",
         "About 90 million in each eye"
        ],
        [
         "Good at",
         "Color and fine detail",
         "Dim light"
        ],
        [
         "Weak at",
         "Dim light",
         "Color and detail"
        ],
        [
         "Where",
         "Packed into the **fovea**, and fewer elsewhere",
         "Everywhere except the center of the fovea"
        ]
       ]
      },
      "[[cone-cell|Cones]] and color have their own lesson, *How we see color*, in Visual Design. The **[[psych-rod-cell|rods]]** explain the faint star. They also explain why a dark room looks gray, and why it takes many minutes until you see well in it.",
      "The fovea is tiny. Hold up your thumb at arm’s length: the sharpest part of your view is about as big as the nail. You don’t notice, because your eyes jump to a new place about three times a second."
     ]
    },
    {
     "h": "From the eye to the back of the head",
     "body": [
      "The signals leave through the **optic nerve**. Behind the eyes, half of the nerve fibers cross over. After that, everything from the **left half of your view** goes to the right side of the brain, and the other way around. It’s about halves of the view, and not about the left and right eye.",
      "After a stop in the middle of the brain, the signals reach the visual area at the very back of the head. In the late 1950s, David Hubel and Torsten Wiesel found cells there, in cats, that answered only to an edge or a line at a certain angle. One cell “likes” a standing line, another a leaning one. Later areas put such pieces together into shapes, movement and faces. The work earned a Nobel Prize in 1981.",
      "It had a price. The animals were operated on, and in some experiments one eye of a kitten was closed for weeks or months. The results changed medicine: they helped to show why eye problems in babies should be treated early. Today, a committee has to weigh the suffering of the animals before such a study, and many people would refuse it. Both things belong to the story.",
      "Two eyes give one more gift: **depth**. Hold up a finger, and close one eye and then the other. The finger seems to jump. The brain uses this small difference to work out distance. With one eye, people use other clues, such as size, shadow and what covers what."
     ]
    },
    {
     "h": "Into the ear",
     "body": [
      "A sound is a trembling of the air. *High and low, loud and soft, long and short* in Music Foundations shows what fast and strong trembling do. Here’s the road that it takes in your ear:",
      {
       "fig": "<svg viewBox=\"0 0 340 300\"><path class=\"d-gold\" d=\"M82 88 C71 84 77 70 73 52 C66 16 28 14 22 50 C18 78 34 104 40 138 C44 166 68 164 70 142 C71 132 78 128 82 122 Z\" stroke-width=\"2\"/><path class=\"d-soft\" d=\"M62 58 C58 34 38 34 35 54 C34 72 48 88 50 104\" stroke-width=\"2\"/><path class=\"d-panel\" d=\"M80 90 L166 90 L166 118 L80 120 Z\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M168 84 L160 126\" stroke-width=\"4\"/><path class=\"d-ink\" d=\"M166 102 L182 88 L196 96 L204 108\" stroke-width=\"5\" stroke-linejoin=\"round\"/><ellipse class=\"d-ink\" cx=\"207\" cy=\"110\" rx=\"3\" ry=\"9\" stroke-width=\"2.5\"/><ellipse class=\"d-panel\" cx=\"222\" cy=\"70\" rx=\"17\" ry=\"24\" stroke-width=\"4\"/><ellipse class=\"d-panel\" cx=\"246\" cy=\"78\" rx=\"22\" ry=\"13\" stroke-width=\"4\"/><path class=\"d-lup\" d=\"M211 98 C224 88 246 92 262 100 C292 110 296 156 262 164 C230 170 214 142 228 126 L211 122 Z\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M228 126 C238 112 268 116 270 136 C270 152 244 154 244 140 C244 132 256 130 257 138\" stroke-width=\"2\"/><path class=\"d-gold\" d=\"M284 134 L330 146 L328 160 L278 152 Z\" stroke-width=\"2\"/><path class=\"d-soft\" d=\"M96 100 Q102 105 96 110 M108 98 Q115 105 108 112 M120 96 Q128 105 120 114\" stroke-width=\"2\"/><path class=\"d-soft\" d=\"M44 180 L44 160 M124 180 L124 122 M160 40 L166 84 M190 40 L188 88 M256 190 L256 166 M314 118 L310 140\" stroke-width=\"1\"/><circle class=\"d-panel\" cx=\"44\" cy=\"190\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"44\" y=\"194\" text-anchor=\"middle\">1</text><circle class=\"d-panel\" cx=\"124\" cy=\"190\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"124\" y=\"194\" text-anchor=\"middle\">2</text><circle class=\"d-panel\" cx=\"158\" cy=\"30\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"158\" y=\"34\" text-anchor=\"middle\">3</text><circle class=\"d-panel\" cx=\"190\" cy=\"30\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"190\" y=\"34\" text-anchor=\"middle\">4</text><circle class=\"d-panel\" cx=\"256\" cy=\"198\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"256\" y=\"202\" text-anchor=\"middle\">5</text><circle class=\"d-panel\" cx=\"316\" cy=\"108\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"316\" y=\"112\" text-anchor=\"middle\">6</text><text class=\"s\" x=\"282\" y=\"50\" text-anchor=\"middle\">balance</text><text class=\"s\" x=\"282\" y=\"65\" text-anchor=\"middle\">canals</text><circle class=\"d-panel\" cx=\"20\" cy=\"228\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"20\" y=\"232\" text-anchor=\"middle\">1</text><text class=\"s\" x=\"37\" y=\"232\">outer ear</text><circle class=\"d-panel\" cx=\"20\" cy=\"254\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"20\" y=\"258\" text-anchor=\"middle\">2</text><text class=\"s\" x=\"37\" y=\"258\">ear canal</text><circle class=\"d-panel\" cx=\"20\" cy=\"280\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"20\" y=\"284\" text-anchor=\"middle\">3</text><text class=\"s\" x=\"37\" y=\"284\">eardrum</text><circle class=\"d-panel\" cx=\"172\" cy=\"228\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"172\" y=\"232\" text-anchor=\"middle\">4</text><text class=\"s\" x=\"189\" y=\"232\">three tiny bones</text><circle class=\"d-panel\" cx=\"172\" cy=\"254\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"172\" y=\"258\" text-anchor=\"middle\">5</text><text class=\"s\" x=\"189\" y=\"258\">cochlea</text><circle class=\"d-panel\" cx=\"172\" cy=\"280\" r=\"10\" stroke-width=\"1.5\"/><text class=\"s\" x=\"172\" y=\"284\" text-anchor=\"middle\">6</text><text class=\"s\" x=\"189\" y=\"284\">hearing nerve</text></svg>",
       "alt": "The parts of the ear from left to right: the outer ear, the ear canal with sound waves in it, the eardrum, three tiny connected bones, and the snail-shaped cochlea, with the hearing nerve leaving it. Loops for balance are above the cochlea.",
       "cap": "A simple drawing, not to scale. The cochlea is about as big as a pea. The loops above it are for balance, not for hearing."
      },
      {
       "ol": [
        "The **eardrum** trembles with the air.",
        "Three tiny **bones** pass the movement on and make it stronger. The last one is the smallest bone in your body.",
        "It pushes on the **[[psych-cochlea|cochlea]]**, a small snail shell full of fluid. A wave runs along a soft strip inside.",
        "On the strip are about 15,000 **[[psych-hair-cell|hair cells]]**. They aren’t real hairs. Their bristles bend, and that starts the nerve signal."
       ]
      },
      "How do you tell a mosquito from a truck? By **place**. High sounds move the strip most near the entrance, and low sounds near the far end. It’s like a piano, rolled up. For low sounds, the rhythm of the signals helps as well."
     ]
    },
    {
     "h": "Where is it, and how long will it last?",
     "body": [
      "Ask someone to sit behind you and click two pens, a little to the left or right. Close your eyes and point. Most people do it well. A sound from the left reaches the left ear earlier, by less than a thousandth of a second, and it’s a bit louder there. The brain compares the two ears. With one ear, it’s much harder, and turning the head helps.",
      "Hair cells are easy to harm. In people, lost ones **don’t grow back**. Very loud sound can destroy them, and so can loud sound over a long time. The World Health Organization warns that more than a billion young people are at risk because of unsafe listening. Volume, time and distance all count.",
      {
       "tip": "If you have to shout to a person an arm’s length away, the place is loud. Step away, take breaks, or wear ear protection."
      },
      "Not everybody hears or sees, and there’s more than one good way to live with that. Hearing aids make sound stronger. A cochlear implant sends signals straight to the hearing nerve. Many Deaf people use a sign language, a full language with its own grammar, and belong to its community. Some want an implant and some don’t. Many blind people see some light or shapes. Glasses, white canes, screen readers and braille are all tools for the same job: to get the world in by a road that works."
     ]
    },
    {
     "h": "Your turn: follow the doorbell",
     "body": [
      "It’s evening. You’re in a dim hall when the doorbell rings. You open the door, and a friend in a red coat is standing in the dark yard.",
      {
       "ol": [
        "Write the road of the bell’s sound, from the air to the nerve, in five short steps.",
        "The coat looks gray at first. Why?",
        "You turn on the lamp above the door. Which cells take over, and what changes?"
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "Air trembles; eardrum; three bones; fluid and strip in the cochlea; hair cells, and then the nerve. If you put “outer ear” first, that’s right too.",
        "In dim light the rods do most of the work, and they give no color.",
        "The cones. Your friend’s coat turns red, and you see the details of the face."
       ]
      },
      "One more thing happened that isn’t in this list. You knew the shape in the yard as your friend before you saw any detail. That’s perception, and it has its own lesson."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "A better picture"
        ],
        [
         "“The eye is a camera that sends pictures to the brain.”",
         "It sends signals about edges, light and color. The picture is made on the way."
        ],
        [
         "“The left eye goes to the right side of the brain.”",
         "The left half of the **view** does, from both eyes."
        ],
        [
         "“We hear with the eardrum.”",
         "The eardrum passes on movement. Hair cells turn it into nerve signals."
        ],
        [
         "“If my ears feel fine after a concert, nothing happened.”",
         "A ringing that goes away can still be a sign that it was too loud. Harm adds up over the years."
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a night walk:** wait some minutes without a phone, and the path appears. One look at a bright screen, and your eyes have to start again.",
        "**In a hearing test:** the clinic plays high and low tones separately, because each has its place in the cochlea.",
        "**On headphones:** many phones can limit the volume. It’s usually in the sound settings."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-transduction",
        "psych-retina",
        "psych-rod-cell",
        "psych-cochlea",
        "psych-hair-cell"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l9-x1",
     "after": 1,
     "type": "mcq",
     "q": "What does “transduction” mean?",
     "options": [
      {
       "t": "Sending light through the optic nerve to the brain",
       "why": "No light goes through the optic nerve. The nerve carries signals."
      },
      {
       "t": "Turning light, sound or pressure into nerve signals",
       "ok": true,
       "why": "Every sense has cells that turn what arrives from outside into nerve signals."
      },
      {
       "t": "Recognizing a face or a melody that you’ve met before",
       "why": "Recognizing a face or a melody is perception, which is the last part of the road."
      },
      {
       "t": "Turning up a weak sound with a hearing aid",
       "why": "A hearing aid only makes the sound stronger. The hair cells still have to turn it into nerve signals."
      }
     ]
    },
    {
     "id": "e2u25-l9-x2",
     "after": 2,
     "type": "sort",
     "q": "Which cells in the eye do most of the work in each situation?",
     "buckets": [
      "Rods",
      "Cones"
     ],
     "items": [
      {
       "t": "You read small print at a sunny window.",
       "b": 1,
       "why": "You use the cones in your fovea to see fine detail in good light."
      },
      {
       "t": "You find your way to the bathroom at night without a lamp.",
       "b": 0,
       "why": "Rods work in dim light. They show you shapes, but hardly any color."
      },
      {
       "t": "You choose the ripest tomato in the store.",
       "b": 1,
       "why": "You judge the tomatoes by their color, and you need cones to see color."
      },
      {
       "t": "You notice a faint star a little to the side of where you’re looking.",
       "b": 0,
       "why": "There are rods all around the fovea, and they can catch very weak light."
      }
     ]
    },
    {
     "id": "e2u25-l9-x3",
     "after": 3,
     "type": "mcq",
     "q": "A bird is in the **left half** of your view, and both of your eyes are open. Where do the signals about it go first?",
     "options": [
      {
       "t": "To the right side of the brain, from both eyes",
       "ok": true,
       "why": "After the crossing, each side of the brain gets the opposite half of the view."
      },
      {
       "t": "To the left side of the brain, from the left eye only",
       "why": "Both eyes see the bird, and the left half of the view goes to the right side."
      },
      {
       "t": "To the right side of the brain, but only from the left eye",
       "why": "The right eye sees the bird as well. The crossing sorts the signals by the half of the view they come from, not by eye."
      },
      {
       "t": "To both sides of the brain in equal parts, straight from the retina",
       "why": "Each side of the brain gets one half of the view first. The two sides exchange information later."
      }
     ]
    },
    {
     "id": "e2u25-l9-x4",
     "after": 4,
     "type": "order",
     "q": "Put the road of a sound in order.",
     "items": [
      {
       "t": "The air in the ear canal trembles",
       "why": "The outer ear catches the sound, and the ear canal leads it in."
      },
      {
       "t": "The eardrum moves",
       "why": "The eardrum is a thin skin at the end of the canal, and the trembling air pushes it."
      },
      {
       "t": "Three tiny bones pass the movement on",
       "why": "These bones connect the eardrum with the inner ear and make the push stronger."
      },
      {
       "t": "Fluid and a soft strip move in the cochlea",
       "why": "The last bone pushes on the cochlea, which is shaped like a snail shell, and a wave runs through it."
      },
      {
       "t": "Hair cells bend and start a nerve signal",
       "why": "The hair cells turn movement into nerve signals. Until this step, there was nothing that the brain could use."
      }
     ]
    },
    {
     "id": "e2u25-l9-x5",
     "after": 4,
     "type": "mcq",
     "q": "Some hair cells near the **entrance** of the cochlea are lost. Which sounds will probably be harder to hear?",
     "options": [
      {
       "t": "Low sounds, such as a distant truck",
       "why": "Low sounds move the strip most near the far end of the cochlea, not near the entrance."
      },
      {
       "t": "All sounds equally, because every hair cell answers to every sound",
       "why": "Different places on the strip respond best to different pitches."
      },
      {
       "t": "High sounds, such as birdsong",
       "ok": true,
       "why": "The cells near the entrance respond to high sounds. Many people lose these first as they get older."
      },
      {
       "t": "Only very loud sounds, because they need the most cells to be noticed",
       "why": "The place on the strip has to do with how high or low a sound is, not with how loud it is."
      }
     ]
    },
    {
     "id": "e2u25-l9-x6",
     "after": 5,
     "type": "match",
     "q": "Match each clue with what the brain gets from it.",
     "pairs": [
      [
       "A sound reaches the left ear a tiny moment earlier",
       "The sound comes from the left",
       "The brain compares when the sound arrives at each ear."
      ],
      [
       "The two eyes have slightly different views of a cup",
       "The cup is close by",
       "The nearer a thing is, the more the views of your two eyes differ."
      ],
      [
       "A tree covers part of a house",
       "The house is behind the tree",
       "Whatever covers something else must be in front of it. You can use this clue with one eye as well, and in pictures."
      ]
     ]
    },
    {
     "id": "e2u25-l9-x7",
     "after": 6,
     "type": "explain",
     "q": "A child asks: “If the picture in my eye is upside down, why don’t I see the world upside down?” Answer in simple words.",
     "size": "3–4 sentences",
     "model": "Nobody inside your head is looking at the picture. The eye turns the light into signals, and the brain uses those signals. It learned that a certain place on the back of the eye means “up there” and another one means “down here”. So you reach for a cup and your hand goes to the right place. The world looks the right way up because the signals fit the world.",
     "points": [
      "Says that nobody looks at the picture inside the head",
      "Says that the eye sends signals",
      "Says that the brain connects the signals with the world"
     ]
    }
   ],
   "apply": {
    "intro": "Choose the one that suits you. Both work by seeing, hearing or memory.",
    "tasks": [
     {
      "t": "Map the sounds around you",
      "how": [
       "Sit still for a moment, somewhere safe. If you like, close your eyes.",
       "Write down three sounds, or three things that you can feel trembling, such as a washing machine.",
       "For each: high or low? Left, right, in front or behind? How did you know?"
      ],
      "write": "Sound 1… from… I knew because…"
     },
     {
      "t": "One room, two lights",
      "how": [
       "Look at one corner of a room in good light, and again in very dim light.",
       "Write down one thing that you lost (a color, a detail) and one thing that you could still see.",
       "No sight, or little? Describe how you know a room in the dark by sound and touch. You’re the expert here."
      ],
      "write": "In dim light I lost… I still had…"
     }
    ],
    "proof": "Three sounds with a direction, or one room described in two kinds of light."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Sections 5.3, “Vision”, and 5.4, “Hearing”",
     "note": "It has more on color, depth and hearing loss."
    }
   ],
   "sources": [
    {
     "t": "El-Bizri, N. (2006), Ibn al-Haytham, or Alhazen, in Medieval Islamic Civilization: An Encyclopedia (copy at The Institute of Ismaili Studies)",
     "url": "https://iis.ac.uk/wp-content/uploads/2024/10/ibn-al-haytham-el-bizri-2006-601109220.pdf"
    },
    {
     "t": "Curcio, C. A. et al. (1990), Human photoreceptor topography, Journal of Comparative Neurology 292: 497–523",
     "url": "https://pubmed.ncbi.nlm.nih.gov/2324310/"
    },
    {
     "t": "OpenStax, Psychology 2e (2020), Sections 5.3 and 5.4",
     "url": "https://openstax.org/details/books/psychology-2e"
    },
    {
     "t": "World Health Organization, Deafness and hearing loss, fact sheet",
     "url": "https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss"
    }
   ]
  },
  {
   "id": "e2u25-l10",
   "title": "Touch, pain, taste and smell",
   "minutes": 85,
   "hook": {
    "q": "Many school books showed a “tongue map”: sweet at the tip, bitter at the back. What’s true about it?",
    "options": [
     "It’s correct for adults but not for children",
     "It’s correct, except for bitter",
     "All parts of the tongue with taste buds can taste all the basic tastes",
     "Only the tip of the tongue can taste anything"
    ],
    "answer": 2,
    "reveal": "**All of them can taste everything.** In 1901, a German researcher found very small differences in sensitivity around the edge of the tongue. Later books turned the small differences into a map with borders. You can check it with a drop of something sweet at the side of your tongue. This lesson visits the senses that people often forget."
   },
   "goals": [
    "Explain why a fingertip feels more detail than a back or an arm",
    "Tell the signal of possible harm apart from the feeling of pain",
    "Give two examples of things that turn pain up or down, and say why the pain is real in every case",
    "Say what’s known about taste and smell, and correct two popular myths"
   ],
   "learn": [
    {
     "h": "One point or two?",
     "body": [
      {
       "lead": "Bend a paper clip into a U, so that the two blunt ends are about a centimeter apart. Close your eyes, and touch your fingertip gently with both ends. Then touch your forearm."
      },
      "On the fingertip, most people feel two points. On the forearm, the same two points often feel like one. If you’d rather not use a clip, ask someone to touch you with one finger or two fingers close together, on the hand and then on the back.",
      "Ernst Heinrich Weber, a doctor in Leipzig, did this with a drawing compass in the 1830s, all over the body. The distance at which one point became two was a few millimeters at the fingertip, and several centimeters on the back. It’s one of the first measurements in the history of psychology.",
      "Your skin isn’t one sense organ with equal quality everywhere. Fingertips and lips have many sensors close together, and they also get more space in the brain. That’s why braille is read with the fingertips, and why a baby puts everything into the mouth."
     ]
    },
    {
     "h": "What the skin reports",
     "body": [
      "The skin has several kinds of sensors. Some answer to light touch, some to pressure, some to trembling, some to stretching. Others answer to warmth or cold. When you hold a full glass, all of them talk at the same time.",
      "How does a push become a nerve signal? For a long time, nobody knew. Ardem Patapoutian, born in Beirut and working in California, found with his team a protein in the outer skin of cells. It opens when the cell is pushed or stretched. It’s called **PIEZO**. David Julius found another one, which opens with heat, and also with the hot substance in chili. (The cooking lesson *Five flavor levers* explains the chili part.) They shared a Nobel Prize in 2021.",
      "A chili feels hot and mint feels cool for the same reason: the substances press the button that heat or cold normally presses. The brain gets the usual signal, and reports the usual thing.",
      "Sensors in your muscles and joints give you another sense, **[[psych-proprioception|proprioception]]**: you know where your hand is without looking. Try it. Close your eyes and touch your nose. In 2016, researchers described two young people who were born without one working kind of PIEZO. With their eyes covered, this and walking became much harder for them. With their eyes open, they had learned to do both. And the canals in your inner ear tell you about balance. So “the five senses” is a short list. There are more."
     ]
    },
    {
     "h": "Pain isn’t the same as damage",
     "body": [
      "You step on a small stone. Nerve endings in the foot send a message: *possible harm here*. This is called **[[psych-nociception|nociception]]**. The feeling “ouch!” comes later, in the brain. The two usually go together, but they can come apart.",
      {
       "fig": "<svg viewBox=\"0 0 340 262\"><defs><marker id=\"e2u25-l10-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-lup\" x=\"60\" y=\"8\" width=\"220\" height=\"68\" rx=\"12\" stroke-width=\"2\"/><text x=\"170\" y=\"29\" text-anchor=\"middle\">Brain</text><text class=\"s\" x=\"170\" y=\"48\" text-anchor=\"middle\">attention, memory, fear, safety:</text><text class=\"s\" x=\"170\" y=\"65\" text-anchor=\"middle\">here the feeling of pain is formed</text><rect class=\"d-gold\" x=\"60\" y=\"120\" width=\"220\" height=\"50\" rx=\"12\" stroke-width=\"2\"/><text x=\"170\" y=\"141\" text-anchor=\"middle\">Spinal cord</text><text class=\"s\" x=\"170\" y=\"159\" text-anchor=\"middle\">can turn the message up or down</text><rect class=\"d-rose\" x=\"60\" y=\"206\" width=\"220\" height=\"50\" rx=\"12\" stroke-width=\"2\"/><text x=\"170\" y=\"227\" text-anchor=\"middle\">Foot</text><text class=\"s\" x=\"170\" y=\"245\" text-anchor=\"middle\">nerves report possible harm</text><path class=\"d-ink\" d=\"M110 206 L110 174 M110 120 L110 80\" stroke-width=\"2\" marker-end=\"url(#e2u25-l10-a)\"/><path class=\"d-ink\" d=\"M110 206 L110 174\" stroke-width=\"2\" marker-end=\"url(#e2u25-l10-a)\"/><path class=\"d-ink\" d=\"M230 76 L230 116\" stroke-width=\"2\" stroke-dasharray=\"5 4\" marker-end=\"url(#e2u25-l10-a)\"/><text class=\"s\" x=\"102\" y=\"102\" text-anchor=\"end\">message</text><text class=\"s\" x=\"240\" y=\"102\">control</text></svg>",
       "alt": "Three boxes from bottom to top: foot, spinal cord and brain. Arrows carry the message of possible harm up from the foot to the spinal cord and to the brain. A dashed arrow leads down from the brain to the spinal cord and is labeled control. The brain box says that attention, memory, fear and safety matter, and that the feeling of pain is formed there.",
       "cap": "The message goes up, and the brain can send control down. The feeling of pain is made on the way, not in the foot."
      },
      "In 1965, Ronald Melzack and Patrick Wall suggested that the spinal cord works like a **gate**. Other signals can close it a little. That’s why rubbing a bumped elbow helps: the touch signals compete with the pain message. Details of their model were wrong, but the main idea has held: the message can be turned up or down on its way.",
      "The International Association for the Study of Pain says it clearly in its definition, last changed in 2020. Pain is an unpleasant experience, of the senses **and** the emotions. It’s linked with damage to the body, or feels like it. And a person’s report of pain should be respected.",
      {
       "key": "Pain is always real. It’s made by the nervous system, and damage is only one of the things that go into it."
      }
     ]
    },
    {
     "h": "What turns pain up or down",
     "body": [
      {
       "table": [
        [
         "What",
         "What studies have found"
        ],
        [
         "**Attention**",
         "Pain is often weaker while people are busy with something that takes their mind"
        ],
        [
         "**Expectation**",
         "A treatment that people trust can lower pain a little, even a pill without a drug. The body’s own painkillers have a part in it."
        ],
        [
         "**Fear and sleep**",
         "Worry and bad nights often make pain stronger"
        ],
        [
         "**Time**",
         "When pain lasts for months, the nervous system itself can become more sensitive"
        ]
       ]
      },
      "The last line matters to very many people. **Chronic pain** can go on after an injury has healed, or without one that anybody can find. It’s a condition of the nervous system, not an idea and not a weak will. Treatment often puts several things together: movement, medicine, and talking treatments that help people to live with less fear of pain.",
      "After an amputation, many people feel the missing arm or leg, and it may hurt. This is **phantom pain**. The limb is gone, but the parts of the nervous system that worked for it aren’t.",
      "There’s also an unfair side. In a US study from 2016, half of the white medical students and young doctors who were asked agreed with at least one false idea, for example that Black people have thicker skin. Those who did rated a Black patient’s pain lower than a white patient’s, and their advice on treatment was less accurate. So who gets help for pain also depends on what other people believe. The Sociology lesson on prejudice shows how such beliefs work."
     ]
    },
    {
     "h": "Taste: only a few basic kinds",
     "body": [
      "Your tongue, and also the roof of your mouth and your throat, have thousands of **taste buds**. Each has cells for the basic tastes: sweet, sour, salty, bitter and umami, the savory one. Whether fat is a sixth taste is still discussed. The cells are replaced every week or two, so a burned tongue recovers.",
      "Why just these? A common explanation is that each one gives useful news. Sweet means energy. Umami is a sign of protein, and salt is something the body needs. Sour can mean unripe or spoiled, and bitter can mean poison. Babies show it already: they usually like sweet and make a face at bitter.",
      "But it’s only a start. People learn to enjoy coffee, bitter melon and very sour candy. Some people taste certain bitter things much more strongly than others because of a gene, so your cousin who hates Brussels sprouts isn’t being difficult.",
      "Taste alone is simple. Most of what we call the “taste” of food is **smell**, from the back of the mouth. *Five flavor levers* has a small test for it, with a candy and a closed nose."
     ]
    },
    {
     "h": "Smell: a huge range, and few words",
     "body": [
      "High in your nose are cells with **[[psych-olfactory-receptor|smell receptors]]**. Linda Buck and Richard Axel found the genes for them in 1991, and got a Nobel Prize in 2004. People have about 400 working kinds. A smell like coffee contains hundreds of substances. Each fits several receptors, a little like a chord on a piano. How many smells can we tell apart? Nobody knows. A famous number, a trillion, didn’t survive a second look at the mathematics.",
      "Is the human nose bad? In 2017, the researcher John McGann traced this idea to a brain scientist of the 19th century, who had no tests to support it. We’re better than dogs with some substances, and much worse with others.",
      "Still, English speakers find it hard to **name** smells. We say “like lemon”. Asifa Majid and Niclas Burenhult asked speakers of Jahai, a language in the forests of the Malay Peninsula. The Jahai have words for smells as we have words for colors, and they named smells about as easily as colors. English speakers couldn’t. So part of the weakness is in our words and habits, not in our noses.",
      "And do people everywhere like the same smells? In 2022, a team asked 225 people from nine very different non-Western groups, from forest villages to cities, to put ten smells in order. The smell itself explained about 41% of the differences, personal taste 54%, and culture only 6%. Vanilla was the favorite.",
      "Losing the sense of smell, as many people did with COVID-19, is a real loss. Food becomes flat, and gas or smoke gives no warning. Working smoke alarms are important then, and a doctor can help."
     ]
    },
    {
     "h": "Your turn: what would you say?",
     "body": [
      {
       "ol": [
        "A football player notices a bruise only after the match. What does it show about nociception and pain?",
        "A colleague has had back pain for a year. The scan shows nothing new. Someone says: “Then it’s all in your head.” Write one better sentence.",
        "Your grandfather says that nothing tastes of anything since his cold. Which sense is probably affected, and why?"
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "The message of possible harm was probably there. But attention was on the game, and little or no pain was felt.",
        "For example: “The scan doesn’t measure pain. Pain is made by the nervous system, and it’s real. What helps you on a bad day?”",
        "Smell. A blocked nose stops the smells from the back of the mouth. Sweet and salty may still work."
       ]
      },
      "If your sentence for number two was kinder or shorter, keep it. It’s a sentence that people need often."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "A better picture"
        ],
        [
         "“Strong pain means bad damage.”",
         "Often it does, and it’s right to get help. But a paper cut can hurt a lot, and serious illness can start without pain."
        ],
        [
         "“If a sugar pill helped, the pain wasn’t real.”",
         "The pain was real, and so was the relief. Expectation works through the nervous system."
        ],
        [
         "“People have attraction smells, called pheromones, like some animals.”",
         "Nobody has shown it convincingly for people. Perfume ads claim more than the evidence shows."
        ],
        [
         "“There are five senses.”",
         "Add balance, body position, warmth, cold and pain."
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**At a clinic:** “From zero to ten, how strong is it?” Only you can answer that, so the question is a good one.",
        "**On an escalator that has stopped:** your legs expect it to move. For a moment, body sense and expectation don’t agree.",
        "**In a phone:** the small buzz under a screen uses the skin’s sensors for trembling to imitate a button."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-proprioception",
        "psych-nociception",
        "psych-olfactory-receptor"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l10-x1",
     "after": 0,
     "type": "mcq",
     "q": "Why do two close points feel like two on a fingertip and like one on the forearm?",
     "options": [
      {
       "t": "The skin of the forearm is always colder than the fingers.",
       "why": "Temperature isn’t the reason. What matters is how many sensors there are."
      },
      {
       "t": "The fingertip has more sensors close together, and more space in the brain.",
       "ok": true,
       "why": "With more sensors and more space in the brain, you can tell two near points apart."
      },
      {
       "t": "The forearm has no sensors for touch, so the brain has to guess everything.",
       "why": "The forearm does have touch sensors, but fewer of them in the same area."
      },
      {
       "t": "The fingertip is nearer to the brain than the forearm is.",
       "why": "The fingertip is farther from the brain than the forearm is, and the distance doesn’t decide this."
      }
     ]
    },
    {
     "id": "e2u25-l10-x2",
     "after": 1,
     "type": "match",
     "q": "Match the everyday event with the sense that does most of the work.",
     "pairs": [
      [
       "You put a cup on a shelf behind you without looking",
       "Proprioception: sensors in muscles and joints",
       "Sensors in your muscles and joints tell you where your hand is, even when you can’t see it."
      ],
      [
       "You notice that the elevator has started to move, with your eyes closed",
       "Balance: canals and sensors in the inner ear",
       "The canals and sensors in your inner ear respond to movement and to the direction of the ground."
      ],
      [
       "Mint tea feels cool in your mouth, although it’s hot",
       "Cold sensors: a substance opens them",
       "Mint opens the same sensors that cold does, so your brain gets a message of “cold”."
      ],
      [
       "You feel the letters of a braille sign",
       "Touch: many sensors close together",
       "With so many sensors, your fingertips can feel dots that are very near to each other."
      ]
     ]
    },
    {
     "id": "e2u25-l10-x3",
     "after": 2,
     "type": "sort",
     "q": "Is each one about nociception (the message) or about pain (the experience)?",
     "buckets": [
      "Nociception",
      "Pain"
     ],
     "items": [
      {
       "t": "Nerve endings in the skin answer to heat that could burn.",
       "b": 0,
       "why": "This is the first message from the nerves, before anybody feels anything."
      },
      {
       "t": "“It feels like needles, and it scares me.”",
       "b": 1,
       "why": "The person describes an experience with a feeling in it, and nobody else can report that."
      },
      {
       "t": "During a general anesthetic, nerves in the body still answer to the cut.",
       "b": 0,
       "why": "The nerves send their message, but the person feels nothing."
      },
      {
       "t": "A missing foot hurts.",
       "b": 1,
       "why": "The foot is gone, so it has no nerve endings that could send a message. The experience is still real."
      }
     ]
    },
    {
     "id": "e2u25-l10-x4",
     "after": 3,
     "type": "mcq",
     "q": "In a study, people got a pill without a drug and were told that it was a painkiller. Many reported less pain. What’s the best conclusion?",
     "options": [
      {
       "t": "These people had only imagined their pain.",
       "why": "Pain is still real when expectation relieves it. The nervous system can turn real pain down."
      },
      {
       "t": "Pills without a drug can replace all other treatment.",
       "why": "The effect of such pills is often small, and it doesn’t heal an illness."
      },
      {
       "t": "The people weren’t telling the truth, because they wanted to please the researchers.",
       "why": "Some of them may have been polite. But studies also find changes in the body, for example in its own painkillers."
      },
      {
       "t": "Expectation is one of the things that can turn pain down.",
       "ok": true,
       "why": "The people expected relief, and many felt it. Attention, fear, sleep and touch can change pain as well."
      }
     ]
    },
    {
     "id": "e2u25-l10-x5",
     "after": 5,
     "type": "spot",
     "q": "Tap the sentences in this food blog that are **wrong**.",
     "ask": "is wrong",
     "parts": [
      "Let’s talk about flavor! ",
      {
       "t": "Bitter can be tasted only at the back of the tongue. ",
       "flag": true,
       "why": "The blogger is repeating the old tongue map. All areas with taste buds can taste all the basic tastes."
      },
      {
       "t": "Smell has a large part in what we call taste. ",
       "flag": false,
       "why": "The blogger is right about this. Smells reach the nose from the back of the mouth while you eat."
      },
      {
       "t": "Umami is one of the basic tastes. ",
       "flag": false,
       "why": "Umami is the savory basic taste."
      },
      {
       "t": "Scientists have shown that humans have the weakest nose of all animals. ",
       "flag": true,
       "why": "People have believed this for a long time, but without good tests. For some substances, the human nose does very well."
      },
      {
       "t": "Taste cells are replaced again and again. ",
       "flag": false,
       "why": "Your body replaces its taste cells every week or two."
      }
     ]
    },
    {
     "id": "e2u25-l10-x6",
     "after": 5,
     "type": "mcq",
     "q": "In a study, speakers of English and of Jahai, a language of the Malay Peninsula, were asked to name smells. What does this research suggest?",
     "options": [
      {
       "t": "Language and habit shape how well people can name smells.",
       "ok": true,
       "why": "Jahai has real words for smells, and its speakers used them easily in the study."
      },
      {
       "t": "The Jahai have a different nose, with thousands of extra kinds of receptors in it.",
       "why": "The study looked at how people name smells. It didn’t find that anyone has a different nose."
      },
      {
       "t": "English speakers can’t smell the difference between lemon and smoke.",
       "why": "English speakers can smell the difference. They just find it hard to put smells into words."
      },
      {
       "t": "No language in the world has its own words for smells.",
       "why": "Jahai does have its own words for smells, and that’s why the study is so interesting."
      }
     ]
    },
    {
     "id": "e2u25-l10-x7",
     "after": 6,
     "type": "explain",
     "q": "Explain to a friend why “pain is made in the brain” does **not** mean “the pain isn’t real”.",
     "size": "3–4 sentences",
     "model": "Every feeling that we have is made by the nervous system, also the feeling of warmth or the color red. Nerve endings send a message of possible harm, and the brain puts it together with attention, memory and fear. That’s how the feeling of pain is formed, and it hurts just as much as it hurts. Long-lasting pain can go on after an injury has healed because the nervous system has become more sensitive. So a scan that shows nothing doesn’t prove that there’s no pain.",
     "points": [
      "Says that the nervous system makes all feelings",
      "Names the message and the experience as two things",
      "Says that pain without visible damage is real"
     ]
    }
   ],
   "apply": {
    "intro": "Use your own skin, nose or memory. Leave out anything that hurts, and any food that isn’t safe for you.",
    "tasks": [
     {
      "t": "Give five smells a name",
      "how": [
       "Choose five things at home with a smell, such as soap, tea, paper, a spice or rain on a jacket.",
       "Describe each one **without** saying what it smells like: sharp, round, dusty, green, warm…",
       "If you don’t smell much, do it with five textures and your fingertips."
      ],
      "write": "1… is… 2… is…"
     },
     {
      "t": "One kinder sentence",
      "how": [
       "Think of something that people say about pain, such as “Don’t make a fuss”.",
       "Write what you’d say, now that you know how pain works.",
       "Keep it for the day when somebody needs it. It may be you."
      ],
      "write": "I’d say…"
     }
    ],
    "proof": "Five smells or textures with your own words, or one sentence about pain."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 5.5, “The Other Senses”",
     "note": "Good on the sensors of the skin and on balance. Read its remarks about dogs’ noses and human pheromones with this lesson next to you."
    }
   ],
   "sources": [
    {
     "t": "The Nobel Prize in Physiology or Medicine 2021, press release",
     "url": "https://www.nobelprize.org/prizes/medicine/2021/press-release/"
    },
    {
     "t": "Chesler, A. T. et al. (2016), The role of PIEZO2 in human mechanosensation, New England Journal of Medicine 375: 1355–1364",
     "url": "https://pubmed.ncbi.nlm.nih.gov/27653382/"
    },
    {
     "t": "Raja, S. N. et al. (2020), The revised International Association for the Study of Pain definition of pain: concepts, challenges, and compromises, Pain 161: 1976–1982",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7680716"
    },
    {
     "t": "McGann, J. P. (2017), Poor human olfaction is a 19th-century myth, Science 356: eaam7263",
     "url": "https://doi.org/10.1126/science.aam7263"
    },
    {
     "t": "Majid, A. & Burenhult, N. (2014), Odors are expressible in language, as long as you speak the right language, Cognition 130: 266–270",
     "url": "https://doi.org/10.1016/j.cognition.2013.11.004"
    },
    {
     "t": "Arshamian, A. et al. (2022), The perception of odor pleasantness is shared across cultures, Current Biology 32: 2061–2066",
     "url": "https://pubmed.ncbi.nlm.nih.gov/35381183"
    },
    {
     "t": "Hoffman, K. M. et al. (2016), Racial bias in pain assessment and treatment recommendations, and false beliefs about biological differences between blacks and whites, PNAS 113: 4296–4301",
     "url": "https://doi.org/10.1073/pnas.1516047113"
    }
   ]
  },
  {
   "id": "e2u25-l11",
   "title": "How the brain fills in what’s missing",
   "minutes": 85,
   "hook": {
    "q": "In 1970, the psychologist Richard Warren cut one speech sound out of a recorded sentence and put a cough in its place. He asked 20 listeners if anything was missing. What did almost all of them say?",
    "options": [
     "Nothing was missing",
     "A whole word was missing",
     "The last sound of the sentence was missing",
     "They couldn’t understand the sentence"
    ],
    "answer": 0,
    "reveal": "**Nothing was missing.** Nineteen of the 20 heard the word complete, with a cough somewhere in the background. The brain had filled in the sound from the rest of the sentence, and it didn’t tell anyone. This lesson is about that silent helper, when it’s useful, and when it’s wrong."
   },
   "goals": [
    "Find your own blind spot, or explain how the brain fills a gap in hearing",
    "Explain perception as a best estimate from signals and expectations",
    "Use two examples to show that attention decides what we notice",
    "Say what’s known and what’s debated about culture and visual illusions"
   ],
   "learn": [
    {
     "h": "A hole that you never see",
     "body": [
      {
       "lead": "There’s a hole in what each of your eyes can see. You can find it in a minute."
      },
      {
       "fig": "<svg viewBox=\"0 0 340 120\"><rect class=\"d-panel\" x=\"4\" y=\"4\" width=\"332\" height=\"112\" rx=\"10\" stroke-width=\"1\"/><path class=\"d-ink\" d=\"M14 60 L38 60 M26 48 L26 72\" stroke-width=\"5\"/><circle class=\"d-inkf\" cx=\"316\" cy=\"60\" r=\"11\"/></svg>",
       "alt": "A test picture for the blind spot: a cross on the left side and a black dot on the right side, on an empty background.",
       "cap": "A test for your right eye. Hold the screen level, so that the cross is on the left."
      },
      {
       "ol": [
        "Read all four steps first. Then hold the picture at arm’s length, and close or cover your **left** eye.",
        "Look at the **cross** with your right eye, and keep looking at it, even if it gets blurry.",
        "Move the picture slowly toward your face. The dot is there at the side. On a phone held upright, the right place is close: about 15 centimeters from your eye. On any screen, it’s about three and a half times the distance between the cross and the dot.",
        "At some point, the dot is gone. Move a little further, and it comes back."
       ]
      },
      "Did you see a black hole? No. You saw background, as if nothing was missing. Think of the drawing in *Seeing and hearing*: the optic nerve leaves through the back of the eye. No light-sensitive cells are there. That’s the **[[psych-blind-spot|blind spot]]**. The French scientist Edme Mariotte described it in the 1660s, and people were amazed.",
      "Usually, the other eye sees what’s missing. But with one eye closed, the brain takes what’s around the hole and continues it. Nobody informs you.",
      {
       "tip": "If you can’t use this test, take the cough from the opening question. It’s the same trick for the ears. In a noisy café, you do it all the time."
      }
     ]
    },
    {
     "h": "A best estimate",
     "body": [
      "In *Seeing and hearing*, you met Ibn al-Haytham, who said that much of seeing is a quick judgment. In the 1860s, the German scientist Hermann von Helmholtz had a similar thought. He called it *unconscious inference*: a conclusion that we reach without noticing.",
      "Today many researchers describe perception in this way. Signals from the senses are weak, late and full of gaps. The brain puts them together with what it expects. What you see is its best estimate, or **[[psych-perceptual-inference|perceptual inference]]**.",
      {
       "fig": "<svg viewBox=\"0 0 340 226\"><defs><marker id=\"e2u25-l11-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 Z\"/></marker></defs><rect class=\"d-gold\" x=\"70\" y=\"8\" width=\"200\" height=\"52\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\">What you expect</text><text class=\"s\" x=\"170\" y=\"48\" text-anchor=\"middle\">from all you’ve met before</text><rect class=\"d-lup\" x=\"70\" y=\"88\" width=\"200\" height=\"52\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"110\" text-anchor=\"middle\">Best estimate</text><text class=\"s\" x=\"170\" y=\"128\" text-anchor=\"middle\">what you see, hear or feel</text><rect class=\"d-sage\" x=\"70\" y=\"168\" width=\"200\" height=\"52\" rx=\"10\" stroke-width=\"2\"/><text x=\"170\" y=\"190\" text-anchor=\"middle\">Signals from the senses</text><text class=\"s\" x=\"170\" y=\"208\" text-anchor=\"middle\">often weak or with gaps</text><path class=\"d-ink\" d=\"M170 60 L170 84\" stroke-width=\"2\" marker-end=\"url(#e2u25-l11-a)\"/><path class=\"d-ink\" d=\"M170 168 L170 144\" stroke-width=\"2\" marker-end=\"url(#e2u25-l11-a)\"/></svg>",
       "alt": "Three boxes. At the top: what you expect, from all you have met before. At the bottom: signals from the senses, often weak or with gaps. Arrows lead from both to the box in the middle: best estimate, what you see, hear or feel.",
       "cap": "Two sources, one result. When the signals are weak, expectation counts for more."
      },
      "Read this: **TH_ C_T DR_NK THE M_LK.** You didn’t count the gaps. You read a sentence. And if it had been a sentence about a *cot*, one letter would be different.",
      {
       "key": "Perception isn’t a copy of the world. It’s the best estimate that the brain can make right now."
      },
      "How far does this go? Some researchers think that nearly everything in the brain works by prediction. That’s an important idea, but as a complete theory it’s hard to test, and not everyone agrees. The simpler claim, that expectation helps to shape what we perceive, has a lot of support."
     ]
    },
    {
     "h": "When two senses disagree",
     "body": [
      "In 1976, Harry McGurk and John MacDonald showed people a video. The voice said “ba”. The lips in the picture said “ga”. Many people heard “da”, a sound that was in neither. With closed eyes, they heard “ba” again.",
      "It’s called the **McGurk effect**. People differ a lot: some hear it almost always, others never. Some small studies found it weaker in East Asia. A larger one, with 307 speakers of Mandarin or English, found about the same in both groups.",
      "The everyday side of it is friendly. In a loud room, seeing a person’s face helps you to understand the words. It helps people who hear well, and it helps people with hearing loss much more. So it’s polite to turn your face toward the light.",
      "The brain also hides its own work from you. Stand in front of a mirror and look at your left eye, then at your right eye, back and forth. You’ll never see your eyes move. Someone next to you sees it easily. During each jump of the eyes, the brain turns the picture down. Without this, the world would shake about three times a second."
     ]
    },
    {
     "h": "Not noticing what’s in plain view",
     "body": [
      "In 1999, Daniel Simons and Christopher Chabris showed a short film of people who passed a ball. The task was to count the passes of the team in white. In the middle, a person in a gorilla suit walked through the picture, stopped, and beat their chest. About **half** of the viewers didn’t notice.",
      "This is **[[psych-inattentional-blindness|inattentional blindness]]**. The eyes caught the gorilla, but attention was busy with the ball. Experts aren’t safe, either. In 2013, 24 radiologists looked for small spots on lung scans. Researchers had put a small picture of a gorilla into one of them. Twenty of the 24 didn’t see it, and most of those had looked straight at it.",
      {
       "table": [
        [
         "What happens",
         "Reason",
         "What helps"
        ],
        [
         "A driver “looked but didn’t see” a cyclist",
         "Attention was looking for cars",
         "Look twice, and look for cyclists on purpose"
        ],
        [
         "You miss your own spelling mistake",
         "You read what you meant",
         "Read it aloud, or tomorrow"
        ],
        [
         "A friend waves, and you walk past",
         "You were deep in thought",
         "Tell your friend about the gorilla"
        ]
       ]
      },
      "None of this is laziness. Attention is a lamp with a small circle of light, as *Attention and working memory* says. The surprise is that we don’t **notice** how small it is."
     ]
    },
    {
     "h": "The dress, and why people see differently",
     "body": [
      "In February 2015, a photo of a striped dress went around the world. Some people saw it as blue and black. Others saw white and gold, and nobody could change the other side’s mind. In a study with about 1,400 people, more than half saw blue and black, and just under a third saw white and gold. (In the store, it was blue and black.)",
      "Why? The photo doesn’t show clearly what kind of light was in the room. So the brain has to assume something. Whoever assumes bluish daylight takes the blue away and sees white. Whoever assumes warm lamplight sees blue. This correction for the light is [[color-constancy|color constancy]], and it usually works so well that nobody notices it.",
      "Does **culture** change what we see? In the 1960s, Marshall Segall and his colleagues tested more than a dozen societies with two lines of equal length: one with arrowheads that open outward, one with closed ones. People in the United States saw a larger difference than people in several African societies. The team thought of straight walls and corners: whoever grows up among them learns to read such lines as depth.",
      "Textbooks repeat this. But in 2025, Dorsa Amir and Chaz Firestone looked at the evidence again. Animals show the illusion, too. So do lines with round ends, and people who were born blind and could see after an operation. They conclude that a world of corners almost certainly isn’t the cause. And the old differences between groups, they say, are much less clear than later books made them. The debate goes on, and it’s a good example of how a famous result gets a second look."
     ]
    },
    {
     "h": "Seeing things that aren’t there",
     "body": [
      "If perception is an estimate, the brain can sometimes estimate without a signal. Many people hear their phone buzz when it’s silent. Some see a face in a cloud or a power socket. That’s part of an ordinary day.",
      "Some people who lose a part of their sight see patterns, small figures or whole scenes. They know that these aren’t real. It’s called **Charles Bonnet syndrome**. When less comes in from the eyes, the visual part of the brain seems to make its own pictures. It isn’t a mental illness, but many people are afraid to tell anyone. It helps to know the name. It’s also right to see a doctor soon, to check that there’s no other reason.",
      "Hearing or seeing what others don’t can have many causes, from a high fever to grief to a mental health condition. If it’s new, frightening or hard to live with, it’s a good reason to ask for help. The last unit of this primer comes back to it with care.",
      {
       "warn": "“The brain only guesses, so nothing is real” goes too far. Most estimates are very good. You catch the ball, find the door and know your sister’s voice. The estimate is checked against the world every moment, and you can check it, too: move, touch, ask, look again."
      }
     ]
    },
    {
     "h": "Your turn: be the brain",
     "body": [
      "For each one, write what the signal was, what was expected, and what the person perceived.",
      {
       "ol": [
        "Kenji is waiting for a call from the hospital. In the shower, he hears the phone. It isn’t ringing.",
        "On the way home at dusk, Ana sees a dog by the gate. It’s a trash bag.",
        "Two people hear the same unclear song line in a foreign language. After one of them reads the words, she hears them clearly."
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "Signal: rushing water, with all kinds of tones in it. Expected: the phone. Perceived: a ring.",
        "Signal: a dark shape in weak light. Expected: a dog, because one is often there. Perceived: a dog, until she came closer.",
        "Signal: the same sound for both. Expected: now she has the words. Perceived: clear words, where there was a murmur before."
       ]
      },
      "In every case the signal was weak. That’s when expectation counts for more. And in the second case, Ana did the best thing one can do: she went closer."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "A better picture"
        ],
        [
         "“I saw it with my own eyes, so it was like that.”",
         "You saw your brain’s estimate. It’s usually right, but not always."
        ],
        [
         "“An illusion shows that my brain is stupid.”",
         "It shows the rules that work well nearly all the time."
        ],
        [
         "“If I look at something, I see it.”",
         "Looking and noticing are two steps. Half of the viewers looked at the film and missed the gorilla."
        ],
        [
         "“Whoever sees another color is wrong or lying.”",
         "With an unclear photo, two honest people can see two dresses."
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a phone call with a bad line:** you understand friends more easily than strangers, because you know what they usually say.",
        "**In traffic rules:** bright vests and bike lights make the signal stronger, so that less depends on attention.",
        "**In magic shows:** the magician leads your attention, and the coin moves in plain view."
       ]
      },
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-blind-spot",
        "psych-perceptual-inference",
        "psych-inattentional-blindness"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l11-x1",
     "after": 0,
     "type": "mcq",
     "q": "Why don’t you see a dark hole at your blind spot?",
     "options": [
      {
       "t": "The blind spot is only there in the dark, when the pupil is large.",
       "why": "The blind spot is there all the time. It’s the place where the optic nerve leaves the eye."
      },
      {
       "t": "The brain continues what’s around the gap, and the other eye helps.",
       "ok": true,
       "why": "With both eyes open, each eye covers the gap of the other one. With one eye, the brain fills in the gap."
      },
      {
       "t": "The lens bends the light around the hole, so no light is ever lost.",
       "why": "Light does fall on the blind spot. There are just no cells there to catch it."
      },
      {
       "t": "Only people with an eye illness have a blind spot.",
       "why": "Every healthy eye has a blind spot."
      }
     ]
    },
    {
     "id": "e2u25-l11-x2",
     "after": 1,
     "type": "sort",
     "q": "Does the result depend more on the signal or on the expectation?",
     "buckets": [
      "Mostly the signal",
      "Mostly the expectation"
     ],
     "items": [
      {
       "t": "You read a big, clear stop sign in sunlight.",
       "b": 0,
       "why": "The signal is strong and clear, so your expectation has little to add."
      },
      {
       "t": "You understand your brother on a line full of noise.",
       "b": 1,
       "why": "Much of what he says is missing. You fill it in from what you know about him and the topic."
      },
      {
       "t": "You see a face in two windows and a door.",
       "b": 1,
       "why": "There’s no face in the signal. You see one because the brain is used to looking for faces."
      },
      {
       "t": "A loud bang makes you jump while you’re reading.",
       "b": 0,
       "why": "You weren’t expecting anything, but the signal was so strong that it came through anyway."
      }
     ]
    },
    {
     "id": "e2u25-l11-x3",
     "after": 2,
     "type": "mcq",
     "q": "In the McGurk film, the voice says “ba” and the lips say “ga”. Many people hear “da”. What does this show?",
     "options": [
      {
       "t": "People with good ears never need to look at a face.",
       "why": "The film works for people with good hearing, too. Seeing a face helps everyone when there’s noise."
      },
      {
       "t": "The recording was bad, so the sound was unclear for everyone.",
       "why": "When people close their eyes, they hear a clear “ba”, so the recording isn’t the problem."
      },
      {
       "t": "The brain joins what it sees and what it hears into one result.",
       "ok": true,
       "why": "You don’t hear two separate reports. Your brain makes one estimate that fits both the voice and the lips as well as possible."
      },
      {
       "t": "Everybody hears “da”, in every country and on every single try.",
       "why": "People differ a lot. Some hear it almost always, and others never."
      }
     ]
    },
    {
     "id": "e2u25-l11-x4",
     "after": 3,
     "type": "match",
     "q": "Match each finding with the idea that it supports.",
     "pairs": [
      [
       "Half of the viewers miss a gorilla while counting passes",
       "Attention decides what we notice",
       "The gorilla was in plain view, but the viewers’ attention was on the ball."
      ],
      [
       "A cough hides a sound, and listeners hear the word complete",
       "The brain fills gaps from the context",
       "The rest of the sentence told the brain which sound to expect."
      ],
      [
       "You can’t see your own eyes move in a mirror",
       "The brain turns the picture down during eye jumps",
       "This is why the world looks steady although your eyes jump several times a second."
      ],
      [
       "People disagree about the color of a dress in a photo",
       "The brain corrects for the light that it assumes",
       "People assume different kinds of light in the photo, so they see different colors."
      ]
     ]
    },
    {
     "id": "e2u25-l11-x5",
     "after": 4,
     "type": "mcq",
     "q": "The Müller-Lyer illusion makes two equal lines look unequal. One old idea is that people learn it from buildings with straight walls and corners. What’s a fair summary of the research on culture and this illusion?",
     "options": [
      {
       "t": "It’s certain that people in round houses can’t see the illusion.",
       "why": "The studies can’t show this. Even the explanation that blames straight walls is in doubt."
      },
      {
       "t": "It’s certain that culture has no influence on anything that people see.",
       "why": "The research is about this one illusion and one explanation for it. It can’t settle everything."
      },
      {
       "t": "The groups were never tested, so nothing can be said about them at all.",
       "why": "The groups were tested in the 1960s. The question is what the results mean."
      },
      {
       "t": "Groups differed in the 1960s, but the “corners” explanation is now in doubt.",
       "ok": true,
       "why": "Animals and people who were born blind also show the illusion, so corners in daily life probably aren’t the cause."
      }
     ]
    },
    {
     "id": "e2u25-l11-x6",
     "after": 5,
     "type": "spot",
     "q": "A neighbor talks about perception over the fence. Tap the parts that go **too far**.",
     "ask": "goes too far",
     "parts": [
      {
       "t": "Perception is the brain’s best estimate. ",
       "flag": false,
       "why": "Your neighbor has understood a main idea about perception."
      },
      {
       "t": "So we can never know anything about the world. ",
       "flag": true,
       "why": "Most of the brain’s estimates are good, and we can check them by moving, touching or asking."
      },
      {
       "t": "When signals are weak, we depend more on what we expect. ",
       "flag": false,
       "why": "This happens at dusk, for example, or on a bad phone line."
      },
      {
       "t": "People who lose sight may see pictures that aren’t there. ",
       "flag": false,
       "why": "This is known as Charles Bonnet syndrome."
      },
      {
       "t": "And that always means that they have a mental illness.",
       "flag": true,
       "why": "It doesn’t mean that. The visual part of the brain gets less from the eyes and makes its own pictures."
      }
     ]
    },
    {
     "id": "e2u25-l11-x7",
     "after": 6,
     "type": "explain",
     "q": "After an accident, a driver says: “I looked, and there was no cyclist.” The cyclist was there, in plain view. How can the driver be honest **and** wrong?",
     "size": "3–5 sentences",
     "model": "The driver’s eyes may have caught the cyclist, but looking isn’t the same as noticing. At a crossing, people often search for cars, and attention is busy with that. Something that they don’t expect can go unnoticed, like the gorilla in the film. So the driver may tell the truth about the experience. The driver is still responsible, and a second look for cyclists helps.",
     "points": [
      "Separates looking from noticing",
      "Says that attention was on something else, or that a cyclist wasn’t expected",
      "Says that an honest report can be wrong"
     ]
    }
   ],
   "apply": {
    "intro": "Try these on yourself, in a safe place, and never while you’re driving or crossing a street.",
    "tasks": [
     {
      "t": "Catch your brain filling in",
      "how": [
       "For one day, watch for a moment when you were sure, and then it was something else: a word, a face, a sound.",
       "Write down the signal, what you expected, and what you perceived.",
       "Was the signal weak? What made you look again?"
      ],
      "write": "I thought… it was… I expected…"
     },
     {
      "t": "Make one signal stronger",
      "how": [
       "Think of one place where someone has to guess because the signal is weak: a dark step, small print, a mumbled announcement.",
       "What would make it clearer? A light, a bigger font, a face toward the listener?",
       "If it’s your own place, change it."
      ],
      "write": "The weak signal… my idea…"
     }
    ],
    "proof": "One caught moment with its three parts, or one weak signal made clearer."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Sections 5.1, “Sensation versus Perception”, and 5.6, “Gestalt Principles of Perception”",
     "note": "It explains the two-lines illusion by a world of straight walls. This lesson tells you why that’s now in doubt."
    }
   ],
   "sources": [
    {
     "t": "Warren, R. M. (1970), Perceptual restoration of missing speech sounds, Science 167: 392–393",
     "url": "https://web.mit.edu/9.35/www/archives/2020/auditory/papers/Warren_PhonemicRestoration.pdf"
    },
    {
     "t": "Simons, D. J. & Chabris, C. F. (1999), Gorillas in our midst: sustained inattentional blindness for dynamic events, Perception 28: 1059–1074",
     "url": "https://doi.org/10.1068/p281059"
    },
    {
     "t": "Drew, T., Võ, M. L.-H. & Wolfe, J. M. (2013), The invisible gorilla strikes again: sustained inattentional blindness in expert observers, Psychological Science 24: 1848–1853",
     "url": "https://doi.org/10.1177/0956797613479386"
    },
    {
     "t": "Magnotti, J. F. et al. (2025), The McGurk effect is similar in native Mandarin Chinese and American English speakers, Frontiers in Psychology 16: 1531566",
     "url": "https://doi.org/10.3389/fpsyg.2025.1531566"
    },
    {
     "t": "Lafer-Sousa, R., Hermann, K. L. & Conway, B. R. (2015), Striking individual differences in color perception uncovered by “the dress” photograph, Current Biology 25: R545–R546",
     "url": "https://doi.org/10.1016/j.cub.2015.04.053"
    },
    {
     "t": "Amir, D. & Firestone, C. (2025 online, 2026 in print), Is visual perception WEIRD? The Müller-Lyer illusion and the cultural byproduct hypothesis, Psychological Review 133: 1082–1108",
     "url": "https://pubmed.ncbi.nlm.nih.gov/40388159/"
    },
    {
     "t": "National Health Service (UK), Charles Bonnet syndrome",
     "url": "https://www.nhs.uk/conditions/charles-bonnet-syndrome/"
    }
   ]
  },
  {
   "id": "e2u25-l12",
   "title": "Caffeine, alcohol and other substances",
   "minutes": 80,
   "quiet": true,
   "hook": {
    "q": "How does caffeine make people feel more awake?",
    "options": [
     "It gives the brain extra energy",
     "It blocks the places where a “you’re tired” signal arrives",
     "It uses up the need for sleep",
     "It makes the heart send more signals to the brain"
    ],
    "answer": 1,
    "reveal": "**It blocks a signal.** While you’re awake, a substance called adenosine builds up in the brain and slows nerve cells down. Caffeine fits into the same receptors without slowing anything. The tiredness is still there, and you feel less of it. This lesson looks calmly at what substances do in the nervous system, and at why stopping can be hard."
   },
   "goals": [
    "Explain how caffeine, nicotine, alcohol and opioids act on signals between nerve cells",
    "Tell tolerance, dependence and withdrawal apart",
    "Explain why some people need medical help to stop, and why it isn’t about a weak will",
    "Choose words about substance use that are correct and respectful"
   ],
   "learn": [
    {
     "h": "Bees like it, too",
     "body": [
      {
       "lead": "Caffeine is older than coffee shops. Plants make it."
      },
      "In leaves and seeds, it helps to keep insects away. But in 2013, Geraldine Wright and colleagues found a little caffeine in the sweet nectar of coffee and citrus flowers. Honeybees that got nectar with this small amount were about three times as likely to remember the flower’s smell a day later. The plant gets a loyal visitor.",
      "So a substance from a plant can change a nervous system that isn’t the plant’s own. That’s what this lesson is about. People all over the world have used such substances for thousands of years: in tea and coffee, in medicine, in religious life and at parties. Many people and many religions choose to avoid some or all of them.",
      "A substance that changes how the brain works is called **[[psych-psychoactive-substance|psychoactive]]**. Caffeine, nicotine and alcohol belong here, and so do many medicines and illegal drugs. Whether something is legal is a question for laws, and those differ from country to country. It doesn’t tell you how harmful it is.",
      "Perhaps this topic is close to your own life, or to the life of someone you love. Go at your own speed. Nobody will ask you what you use."
     ]
    },
    {
     "h": "A key that fits",
     "body": [
      "Nerve cells pass messages with chemicals, and each chemical fits certain receptors. *Neurons: how one cell talks to the next* tells the story. Psychoactive substances work because they join in. Some act like the natural messenger. Some block its place. Others change how much of it is there.",
      "Caffeine is a blocker. The natural messenger is **adenosine**, part of the sleep pressure from the lesson *Sleep and dreams*.",
      {
       "fig": "<svg viewBox=\"0 0 340 250\"><text x=\"85\" y=\"20\" text-anchor=\"middle\">Without caffeine</text><text x=\"255\" y=\"20\" text-anchor=\"middle\">With caffeine</text><rect class=\"d-panel\" x=\"10\" y=\"130\" width=\"150\" height=\"54\" rx=\"8\" stroke-width=\"2\"/><rect class=\"d-panel\" x=\"180\" y=\"130\" width=\"150\" height=\"54\" rx=\"8\" stroke-width=\"2\"/><path class=\"d-ink\" d=\"M40 130 L40 112 L52 112 M76 130 L76 112 L64 112 M94 130 L94 112 L106 112 M130 130 L130 112 L118 112\" stroke-width=\"3\"/><path class=\"d-ink\" d=\"M210 130 L210 112 L222 112 M246 130 L246 112 L234 112 M264 130 L264 112 L276 112 M300 130 L300 112 L288 112\" stroke-width=\"3\"/><circle class=\"d-lup\" cx=\"58\" cy=\"106\" r=\"11\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"112\" cy=\"106\" r=\"11\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"84\" cy=\"54\" r=\"11\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"218\" y=\"95\" width=\"20\" height=\"20\" stroke-width=\"2\"/><rect class=\"d-gold\" x=\"272\" y=\"95\" width=\"20\" height=\"20\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"214\" cy=\"54\" r=\"11\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"250\" cy=\"64\" r=\"11\" stroke-width=\"2\"/><circle class=\"d-lup\" cx=\"292\" cy=\"50\" r=\"11\" stroke-width=\"2\"/><text class=\"s\" x=\"85\" y=\"153\" text-anchor=\"middle\">nerve cell slows down</text><text class=\"s\" x=\"85\" y=\"171\" text-anchor=\"middle\">you feel tired</text><text class=\"s\" x=\"255\" y=\"153\" text-anchor=\"middle\">the signal is blocked</text><text class=\"s\" x=\"255\" y=\"171\" text-anchor=\"middle\">you feel less tired</text><circle class=\"d-lup\" cx=\"30\" cy=\"216\" r=\"9\" stroke-width=\"2\"/><text class=\"s\" x=\"46\" y=\"220\">adenosine</text><rect class=\"d-gold\" x=\"140\" y=\"207\" width=\"18\" height=\"18\" stroke-width=\"2\"/><text class=\"s\" x=\"166\" y=\"220\">caffeine</text><path class=\"d-ink\" d=\"M240 226 L240 210 L249 210 M269 226 L269 210 L260 210\" stroke-width=\"3\"/><text class=\"s\" x=\"276\" y=\"220\">receptor</text></svg>",
       "alt": "Two nerve cells, side by side. Left, without caffeine: round adenosine molecules are in the cell’s receptors. The nerve cell slows down and you feel tired. Right, with caffeine: square caffeine molecules are in the receptors and the adenosine stays outside. The signal is blocked, and you feel less tired.",
       "cap": "A simple picture. Caffeine takes the place without giving the signal. Meanwhile, adenosine goes on building up."
      },
      "The need for sleep goes on growing while the signal is blocked. When the caffeine is gone, the tiredness arrives. And because caffeine stays in the body for many hours, an afternoon coffee can still disturb the night. How long it stays differs a lot from person to person."
     ]
    },
    {
     "h": "Five substances and what they do",
     "body": [
      {
       "table": [
        [
         "Substance",
         "What it does to signals",
         "Common effects"
        ],
        [
         "**Caffeine**",
         "Blocks adenosine",
         "Less tired; some feel nervous or sleep badly"
        ],
        [
         "**Nicotine**",
         "Acts like the messenger acetylcholine at some receptors",
         "A short boost, and soon the wish for more"
        ],
        [
         "**Alcohol**",
         "Makes a calming signal (GABA) stronger and an exciting one (glutamate) weaker",
         "Relaxed at first; then slower, less careful, less steady"
        ],
        [
         "**Opioids**, such as morphine and heroin",
         "Act like the body’s own painkillers",
         "Less pain, sleepiness; breathing slows"
        ],
        [
         "**Cannabis**",
         "Acts like the body’s own cannabinoids",
         "Changed mood, time and memory; anxiety in some people"
        ]
       ]
      },
      "Two of these need an extra line. **Alcohol** can make you feel livelier because it first quiets the brain’s brakes. It can bring sleep faster, but the second half of the night gets worse. In January 2023, the World Health Organization’s office for Europe said that no level of alcohol is safe for health. Alcohol causes at least seven kinds of cancer, and nobody has found an amount below which that risk is gone. How much risk a person accepts is a personal decision.",
      "**Opioids** are important medicines, for example after an operation, and for people who are dying. The danger is that they slow breathing. If someone who may have taken something can’t be woken, or breathes slowly or strangely, it’s an emergency: call your local emergency number at once, and stay with the person. A medicine called **naloxone** can reverse the effect of opioids for a time, and in many countries, ordinary people can learn to use it."
     ]
    },
    {
     "h": "The brain adapts",
     "body": [
      "The nervous system likes balance. If a substance pushes in one direction every day, the system pushes back. After a while, the same amount does less. That’s **[[psych-tolerance|tolerance]]**.",
      "Then, if the substance is missing, the push from the other side is still there. That’s **[[psych-withdrawal|withdrawal]]**, and it’s often the opposite of the effect. Someone who drinks coffee every day and skips it may have a headache and feel tired and grumpy for some days. For most people, that isn’t dangerous.",
      {
       "warn": "With some substances, stopping suddenly **can** be dangerous. When a body has adapted to a lot of alcohol every day, or to certain sleeping pills and calming medicines, a sudden stop can cause seizures and confusion. Such a person should talk to a doctor first, and stop with medical help. If someone who has stopped drinking shakes badly, is confused or has a seizure, call your local emergency number. Never change a prescribed medicine alone."
      },
      "The word **[[psych-dependence|dependence]]** is used in two ways, and this causes many misunderstandings.",
      {
       "list": [
        "**The body has adapted.** Without the substance, there’s withdrawal. This can happen to anyone who takes certain medicines exactly as prescribed.",
        "**The person has lost control.** The substance takes over more and more of life, although it does harm. Health workers speak of a *substance use disorder* or of addiction. Trained people judge this. A list on the internet can’t."
       ]
      },
      "The two can come together, but they don’t have to."
     ]
    },
    {
     "h": "Wanting without liking",
     "body": [
      "Why does somebody go on, when it no longer feels good? *Neurons: how one cell talks to the next* told you why “pleasure chemical” is a poor name for dopamine. The psychologists Kent Berridge and Terry Robinson found something more interesting. In the brain, **wanting** and **liking** can come apart. Dopamine has more to do with wanting.",
      "Their theory says that using some substances again and again can make the wanting system very sensitive. Then a certain street, a smell or a bad day is enough to start a strong pull, even after years without the substance. The liking may be long gone. The theory has a lot of support, most of all for substances such as cocaine. It’s one part of the picture, and not the whole of it.",
      "The rest of the picture is the person’s whole life. Most people who try alcohol or cannabis don’t become dependent. Nicotine makes many more people dependent: in studies from English-speaking countries, about two in three people who ever tried a cigarette became daily smokers, at least for a time. What raises the risk?",
      {
       "table": [
        [
         "Where",
         "For instance"
        ],
        [
         "Genes",
         "For problems with alcohol, twin studies put heritability at about half. The lesson *Genes and surroundings* showed that such a number is about groups. It isn’t a fate."
        ],
        [
         "The person’s life",
         "Pain, trauma, loneliness, a mental health condition; starting very young"
        ],
        [
         "The surroundings",
         "How easy it is to get, how it’s advertised, stress, poverty, and whether help is near"
        ],
        [
         "The substance",
         "How fast it works, and how strongly"
        ]
       ]
      },
      {
       "key": "Addiction grows from a brain, a life and a place together. A weak character isn’t on the list."
      }
     ]
    },
    {
     "h": "Words, and what helps",
     "body": [
      "In 2010, John Kelly and Cassandra Westerhoff gave more than 500 mental health and addiction professionals a short text about a man. In one version he was “a substance abuser”. In the other he had “a substance use disorder”. All the rest was the same. Those who read *abuser* were more likely to think that he was to blame and should be punished. One word did that, with trained people.",
      "So say “a person with an alcohol problem”, or “she’s in recovery”. If people describe themselves with another word, such as *alcoholic*, that’s their choice.",
      "Help exists, and it works for many people. Talking treatments and support groups are part of it, and for some substances there are medicines. For opioid dependence, the World Health Organization recommends treatment with **methadone** or **buprenorphine**, and confirmed this in 2026. People have a lower risk of death while they’re in such treatment. For smoking, advice together with medicines or nicotine replacement gives better chances than trying alone. Many people need several attempts. A return to the substance isn’t the end of recovery. It’s a sign that the plan needs a change.",
      "Where to begin? A family doctor, a pharmacist or a local health service can help, and many countries have a free telephone line. Family and friends may ask for help for themselves, too. You don’t have to wait until things are “bad enough”."
     ]
    },
    {
     "h": "Your turn: answer a friend",
     "body": [
      "Imagine that you get these three messages. Write one or two sentences for each.",
      {
       "ol": [
        "“I had no coffee this weekend, and my head hurt so much. Is something wrong with me?”",
        "“My uncle drinks heavily every day. He wants to stop tomorrow, just like that.”",
        "“My mother takes morphine for cancer pain, as the doctor said. Is she an addict now?”"
       ]
      },
      {
       "h": "Check Your turn"
      },
      {
       "ol": [
        "“That’s probably caffeine withdrawal. It’s common and goes away in some days. If the headache is very strong or new for you, ask a doctor.”",
        "“It’s great that he wants to. Please let him talk to a doctor **before** he stops. A sudden stop can be dangerous after heavy drinking every day.”",
        "“No. Her body may get used to it, and that’s expected. Addiction means losing control over it. Her care team knows how to change the dose safely.”"
       ]
      },
      "Did your second answer contain a doctor and a kind word? Then it has the two most important things."
     ]
    },
    {
     "h": "Mix-ups, and where you’ll see this",
     "body": [
      {
       "table": [
        [
         "Easy to think",
         "A better picture"
        ],
        [
         "“Coffee gives me energy.”",
         "It hides tiredness for some hours. Food and sleep give energy."
        ],
        [
         "“It’s natural” or “it’s legal, so it’s harmless.”",
         "Nicotine is natural, and alcohol is legal in many countries. Both can do a lot of harm."
        ],
        [
         "“With enough willpower, anyone can stop.”",
         "Willpower matters, but it works in a brain that has adapted. Treatment and support raise the chances."
        ],
        [
         "“After one slip, it was all for nothing.”",
         "What was learned stays. Many people succeed after several attempts."
        ]
       ]
      },
      {
       "h": "Where you’ll see this"
      },
      {
       "list": [
        "**On a medicine leaflet:** “Don’t stop suddenly.” Now you know why it may say so. Your pharmacist can explain it.",
        "**In a headache pill:** some contain caffeine, because it can support the painkiller.",
        "**At a party:** someone says “No, thanks.” That’s a whole answer. Nobody owes a reason."
       ]
      },
      "This was the last lesson of the unit. You’ve met a nerve cell, a brain, two kinds of messages, a night, seven or more senses, and a brain that fills in the rest. The next unit asks what this brain does all day: it learns, thinks and feels.",
      {
       "h": "Key terms"
      },
      {
       "terms": [
        "psych-psychoactive-substance",
        "psych-tolerance",
        "psych-withdrawal",
        "psych-dependence"
       ]
      }
     ]
    }
   ],
   "try": [
    {
     "id": "e2u25-l12-x1",
     "after": 1,
     "type": "mcq",
     "q": "Hana drinks coffee late in the evening to finish her work. What happens to her need for sleep?",
     "options": [
      {
       "t": "It gets smaller, because caffeine uses up adenosine.",
       "why": "Caffeine doesn’t remove adenosine. It only takes adenosine’s place at the receptors."
      },
      {
       "t": "It stops growing until the next morning.",
       "why": "Her need for sleep grows as long as she’s awake, with or without coffee."
      },
      {
       "t": "It goes on growing, and she feels less of it for some hours.",
       "ok": true,
       "why": "The coffee only hides her tiredness for a while. When the caffeine is gone, she’ll feel it."
      },
      {
       "t": "It changes into real energy that her muscles can use the next day.",
       "why": "Caffeine isn’t food, so it can’t give her muscles energy. It blocks a signal."
      }
     ]
    },
    {
     "id": "e2u25-l12-x2",
     "after": 2,
     "type": "match",
     "q": "Match each substance with its main action.",
     "pairs": [
      [
       "Caffeine",
       "Blocks the receptors for adenosine",
       "Adenosine tells the brain that you’re tired. Caffeine keeps that signal from getting through."
      ],
      [
       "Alcohol",
       "Strengthens a calming signal and weakens an exciting one",
       "Because alcohol does both of these things, it slows thinking and movement."
      ],
      [
       "Morphine",
       "Acts like the body’s own painkillers",
       "Morphine is an important medicine, but it also slows breathing."
      ],
      [
       "Nicotine",
       "Acts like acetylcholine at some receptors",
       "Nicotine gives a short lift, and the wish for more comes soon."
      ]
     ]
    },
    {
     "id": "e2u25-l12-x3",
     "after": 3,
     "type": "sort",
     "q": "Which word fits each description?",
     "buckets": [
      "Tolerance",
      "Withdrawal"
     ],
     "items": [
      {
       "t": "The same cup of coffee wakes someone up less than it did a year ago.",
       "b": 0,
       "why": "The nervous system has adapted to the coffee, so the same amount does less."
      },
      {
       "t": "A headache comes on the first day without coffee.",
       "b": 1,
       "why": "The caffeine is missing, but the body is still pushing back against it as before."
      },
      {
       "t": "A medicine helps less after some months, and the doctor checks the plan.",
       "b": 0,
       "why": "The same amount has less effect now. The person should ask the doctor about it and never try to solve it alone."
      },
      {
       "t": "After a sudden stop, a person who drank heavily every day begins to shake.",
       "b": 1,
       "why": "The body reacts because the alcohol is suddenly missing. This can become dangerous, and the person needs medical help at once."
      }
     ]
    },
    {
     "id": "e2u25-l12-x4",
     "after": 3,
     "type": "mcq",
     "q": "Tomás has taken a strong painkiller for some weeks after an accident, exactly as prescribed. His doctor lowers it step by step. Why?",
     "options": [
      {
       "t": "Tomás has shown that he can’t control himself.",
       "why": "We don’t know anything like that about Tomás. A body can adapt even when a medicine is taken correctly."
      },
      {
       "t": "His body has adapted, and small steps make withdrawal milder.",
       "ok": true,
       "why": "His body has gotten used to the medicine. That isn’t the same as addiction."
      },
      {
       "t": "The accident will hurt again if he stops, so he has to take it forever.",
       "why": "The doctor wants Tomás to be able to stop safely. Small steps help his body to adjust."
      },
      {
       "t": "Lower amounts of a painkiller always work better than higher ones.",
       "why": "Lower amounts don’t work better. The doctor goes step by step to give the nervous system time."
      }
     ]
    },
    {
     "id": "e2u25-l12-x5",
     "after": 4,
     "type": "mcq",
     "q": "What do Berridge and Robinson mean by “wanting” and “liking”?",
     "options": [
      {
       "t": "The brain can want something strongly that the person no longer enjoys.",
       "ok": true,
       "why": "This is one reason why stopping is hard, even when a person gets no pleasure from the substance anymore."
      },
      {
       "t": "People always want the things that they like most, and nothing else.",
       "why": "Berridge and Robinson found that wanting and liking can come apart."
      },
      {
       "t": "Dopamine is the chemical for pleasure, and it makes people like a substance.",
       "why": "This is an older idea that’s still popular. Berridge and Robinson connect dopamine more with wanting."
      },
      {
       "t": "Wanting is a decision, so people could switch it off if they tried.",
       "why": "A strong pull can start by itself, for example when a person notices a smell or comes to a certain place."
      }
     ]
    },
    {
     "id": "e2u25-l12-x6",
     "after": 5,
     "type": "spot",
     "q": "A local newspaper writes about a new clinic. Tap the parts that are **disrespectful or wrong**.",
     "ask": "should be changed",
     "parts": [
      "The new clinic opens on Monday. ",
      {
       "t": "It offers talks, medicines and a support group. ",
       "flag": false,
       "why": "The newspaper says this clearly and correctly. These are common parts of treatment."
      },
      {
       "t": "Drug abusers from the whole region will come. ",
       "flag": true,
       "why": "“People with a substance use disorder” would be better. In a study, the word *abuser* made even professionals more ready to punish."
      },
      {
       "t": "Family members can get advice, too. ",
       "flag": false,
       "why": "This is useful for readers, because families often need support as well."
      },
      {
       "t": "With a bit of willpower, nobody would need the place. ",
       "flag": true,
       "why": "Willpower has to work in a brain that has adapted to the substance. Treatment raises a person’s chances."
      },
      {
       "t": "Many people need more than one attempt.",
       "flag": false,
       "why": "The evidence supports this, and reading it can take away some of the shame."
      }
     ]
    },
    {
     "id": "e2u25-l12-x7",
     "after": 6,
     "type": "explain",
     "q": "Explain to a coworker why some people have to see a doctor **before** they stop drinking alcohol.",
     "size": "3–4 sentences",
     "model": "Alcohol strengthens calming signals in the brain. If someone drinks a lot every day, the nervous system pushes back to keep its balance. When the alcohol is suddenly missing, the push from the other side is still there, and the brain is too excited. That can lead to seizures and confusion, so a doctor should plan the stop and watch over it.",
     "points": [
      "Says that the nervous system has adapted",
      "Says that the counter-push remains when alcohol is missing",
      "Says that a sudden stop can be dangerous and needs medical help"
     ]
    }
   ],
   "apply": {
    "intro": "Neither task asks about your own use. Your notes stay on your device.",
    "tasks": [
     {
      "t": "Change one sentence",
      "how": [
       "Find one sentence about alcohol, smoking or drugs in the news, a film text or an ad.",
       "Does it blame, does it advertise, or does it inform?",
       "Write it again so that it informs, with words that you’d use for a friend."
      ],
      "write": "It said… I’d write…"
     },
     {
      "t": "A meal where everyone feels welcome",
      "how": [
       "Imagine that you invite people to a meal. Some drink alcohol, and some don’t, for reasons that you don’t know.",
       "Plan the drinks so that nobody has to explain anything.",
       "Write one sentence that you could say when you offer them."
      ],
      "write": "On my table… I’d say…"
     }
    ],
    "proof": "One sentence rewritten with respect, or a plan for a table where nobody has to explain."
   },
   "read": [
    {
     "book": "psych2e",
     "where": "Section 4.5, “Substance Use and Abuse”",
     "note": "It explains the main groups of substances. Its figures are from the United States, and some of its words, such as “abuse”, are being replaced."
    }
   ],
   "sources": [
    {
     "t": "Wright, G. A. et al. (2013), Caffeine in floral nectar enhances a pollinator’s memory of reward, Science 339: 1202–1204",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4521368"
    },
    {
     "t": "Juliano, L. M. & Griffiths, R. R. (2004), A critical review of caffeine withdrawal, Psychopharmacology 176: 1–29",
     "url": "https://doi.org/10.1007/s00213-004-2000-x"
    },
    {
     "t": "World Health Organization, Regional Office for Europe (January 4, 2023), No level of alcohol consumption is safe for our health",
     "url": "https://www.who.int/europe/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health"
    },
    {
     "t": "Berridge, K. C. & Robinson, T. E. (2016), Liking, wanting, and the incentive-sensitization theory of addiction, American Psychologist 71: 670–679",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5171207"
    },
    {
     "t": "Kelly, J. F. & Westerhoff, C. M. (2010), Does it matter how we refer to individuals with substance-related conditions?, International Journal of Drug Policy 21: 202–207",
     "url": "https://pubmed.ncbi.nlm.nih.gov/20005692/"
    },
    {
     "t": "World Health Organization, Opioid overdose, fact sheet",
     "url": "https://www.who.int/news-room/fact-sheets/detail/opioid-overdose"
    },
    {
     "t": "National Health Service (UK), Alcohol use disorder",
     "url": "https://www.nhs.uk/conditions/alcohol-use-disorder/"
    }
   ]
  }
 ],
 "checkpoint": [
  "e2u25-q05",
  "e2u25-q09",
  "e2u25-q16",
  "e2u25-q21",
  "e2u25-q28",
  "e2u25-q34",
  "e2u25-q40",
  "e2u25-q45",
  "e2u25-q54",
  "e2u25-q59",
  "e2u25-q64",
  "e2u25-q68"
 ],
 "cpBank": [
  {
   "id": "e2u25-cp01",
   "lesson": "e2u25-l1",
   "level": 1,
   "q": "On a bus, Oluwaseun sees a man look at his watch five times. What has Oluwaseun observed?",
   "options": [
    {
     "t": "That the man is worried about being late for work",
     "why": "Worry is only one possible explanation. He may also like his new watch."
    },
    {
     "t": "A behavior",
     "ok": true,
     "why": "Oluwaseun can see the looks and count them. The reason for them has to be inferred."
    },
    {
     "t": "A mental process",
     "why": "Oluwaseun can’t see a mental process, such as worrying or expecting, directly."
    },
    {
     "t": "A reflex",
     "why": "Looking at a watch isn’t an automatic response through the spinal cord."
    }
   ]
  },
  {
   "id": "e2u25-cp02",
   "lesson": "e2u25-l2",
   "level": 2,
   "q": "In a course on “the history of psychology”, every person named worked in Germany, Austria or the United States. Which addition would repair the picture best?",
   "options": [
    {
     "t": "More details about the furniture in Wundt’s laboratory",
     "why": "The course already covers Wundt’s laboratory, so this only adds more about the same place."
    },
    {
     "t": "A longer part about Freud’s childhood in Vienna",
     "why": "The course already has people from Austria, so more about Vienna wouldn’t make the picture wider."
    },
    {
     "t": "The early laboratories in Buenos Aires, Tokyo and Kolkata, and Enriquez’s work in Manila",
     "ok": true,
     "why": "Psychology grew in many places, and some people built it on their own ideas and words."
    },
    {
     "t": "The claim that nobody outside Europe asked about the mind before 1879",
     "why": "This claim is false. Ibn al-Haytham and Buddhist teachers asked about the mind long before 1879."
    }
   ]
  },
  {
   "id": "e2u25-cp03",
   "lesson": "e2u25-l3",
   "level": 2,
   "q": "People press a key when they hear a tone. Then they press it only for high tones, and not for low ones. The second task takes 90 milliseconds longer. What do these 90 milliseconds show, roughly?",
   "options": [
    {
     "t": "The time to tell the tones apart and decide",
     "ok": true,
     "why": "Donders had this idea: if you subtract the time of the simple task from the longer one, you get the time of the extra step."
    },
    {
     "t": "The time that a tone needs to reach the ear",
     "why": "The tone needs the same time to reach the ear in both tasks, so this doesn’t explain the difference."
    },
    {
     "t": "The time that the blood in the brain needs to react",
     "why": "The blood would take seconds to react, and nobody used a scanner here."
    },
    {
     "t": "The time that the finger needs to press the key",
     "why": "The finger presses the key in both tasks, so this can’t explain the extra time."
    }
   ]
  },
  {
   "id": "e2u25-cp04",
   "lesson": "e2u25-l4",
   "level": 3,
   "q": "A new substance stops neurons from taking a neurotransmitter back out of the gap. What would you expect first?",
   "options": [
    {
     "t": "The axon loses its myelin.",
     "why": "Myelin is around the axon, but this substance works at the synapse."
    },
    {
     "t": "The messenger stays in the gap longer and can act longer on the next cell.",
     "ok": true,
     "why": "A message ends when the gap is cleared. If clearing the gap is slowed down, the message goes on."
    },
    {
     "t": "Each signal in the axon gets twice as tall as before.",
     "why": "A signal in the axon is all or nothing."
    },
    {
     "t": "The next cell gets no message at all, because the gap is now empty.",
     "why": "The opposite happens. If the messenger isn’t taken back, more of it stays in the gap."
    }
   ]
  },
  {
   "id": "e2u25-cp05",
   "lesson": "e2u25-l5",
   "level": 3,
   "q": "A museum scans 18 visitors. While they look at paintings, an area that’s also active in hunger reacts. The museum writes: “Art makes people hungry!” Which reply uses what you know about scans and about brain areas?",
   "options": [
    {
     "t": "The result must be right, because a scan is a direct photo of a feeling.",
     "why": "A scan shows changes in blood oxygen. It isn’t a photo of a feeling."
    },
    {
     "t": "The scan is wrong, because paintings are handled by the occipital lobe and by nothing else.",
     "why": "Seeing starts there, but many areas work together when we look at a painting."
    },
    {
     "t": "The museum should have used a reaction time, since that shows hunger directly.",
     "why": "A reaction time shows how long an answer takes. It doesn’t show hunger."
    },
    {
     "t": "One area takes part in many things, so it can’t tell us that they were hungry. Ask them.",
     "ok": true,
     "why": "The museum saw an active area and concluded that there was a feeling. It also scanned only 18 visitors, which is a small group."
    }
   ]
  },
  {
   "id": "e2u25-cp06",
   "lesson": "e2u25-l6",
   "level": 2,
   "q": "A door slams. Priya jumps at once. She notices that her hands still shake five minutes later. Which explanation fits both parts?",
   "options": [
    {
     "t": "Both are hormones, because both have to do with fear.",
     "why": "The jump is far too fast for a message in the blood."
    },
    {
     "t": "Both are reflexes, and the second one is a slow reflex.",
     "why": "A reflex is over in a moment."
    },
    {
     "t": "The jump is a fast nerve signal, and the shaking is partly adrenaline.",
     "ok": true,
     "why": "Nerve signals are quick and short, so she jumps at once. Hormones in the blood last longer, so her hands still shake."
    },
    {
     "t": "The jump comes from the pancreas, and the shaking comes from the spinal cord.",
     "why": "The pancreas helps with blood sugar. Nerves make Priya jump."
    }
   ]
  },
  {
   "id": "e2u25-cp07",
   "lesson": "e2u25-l7",
   "level": 2,
   "q": "A study of twins finds that identical pairs are no more alike in their taste for a certain sport than fraternal pairs, but both kinds are quite alike. What’s the most likely reason?",
   "options": [
    {
     "t": "The taste for this sport is decided by one gene that all twins have.",
     "why": "If genes made the difference, identical pairs would be more alike than fraternal pairs."
    },
    {
     "t": "The home and the friends that both twins share have a large part in it.",
     "ok": true,
     "why": "More shared DNA made no difference, so shared surroundings are the better explanation."
    },
    {
     "t": "The study must be wrong, because identical twins are always more alike.",
     "why": "They’re more alike in many traits, but not in all of them."
    },
    {
     "t": "Fraternal twins share all of their DNA when they grow up in one home.",
     "why": "A shared home doesn’t change anybody’s DNA. Fraternal twins share about half of the DNA that varies."
    }
   ]
  },
  {
   "id": "e2u25-cp08",
   "lesson": "e2u25-l8",
   "level": 2,
   "q": "Amara’s alarm rings at four instead of seven, and she gets up. Compared with a full night, what has she lost most of?",
   "options": [
    {
     "t": "N3, because deep sleep is saved for the end of the night",
     "why": "Deep sleep comes mostly in the first hours of the night, so she has already had most of it."
    },
    {
     "t": "Nothing important, because sleep after four o’clock has no function",
     "why": "The hours after four do matter, because they have the longest REM periods."
    },
    {
     "t": "N1, because it’s the longest part of a healthy adult’s night",
     "why": "N1 is only a short part of the night. Adults spend the most time in N2."
    },
    {
     "t": "REM sleep, because its periods are longest toward morning",
     "ok": true,
     "why": "The last rounds of the night have long REM periods and little deep sleep, and she missed those rounds."
    }
   ]
  },
  {
   "id": "e2u25-cp09",
   "lesson": "e2u25-l9",
   "level": 1,
   "q": "Where does sound become a nerve signal?",
   "options": [
    {
     "t": "In the cochlea, when the hair cells bend",
     "ok": true,
     "why": "Everything before this step is movement. The hair cells turn it into nerve signals."
    },
    {
     "t": "In the ear canal, when the air trembles",
     "why": "In the ear canal, the sound is still a movement of air."
    },
    {
     "t": "In the eardrum, which sends a signal straight to the brain",
     "why": "The eardrum doesn’t send a signal to the brain. It passes the movement on to three tiny bones."
    },
    {
     "t": "In the visual area at the back of the brain",
     "why": "The visual area works with signals from the eyes."
    }
   ]
  },
  {
   "id": "e2u25-cp10",
   "lesson": "e2u25-l10",
   "level": 3,
   "q": "A nurse removes a bandage while a child tells her about a favorite film. The child hardly complains. The day before, in silence, the same thing hurt a lot. Which two ideas explain it together?",
   "options": [
    {
     "t": "The skin has fewer sensors on the second day, and children forget pain.",
     "why": "Sensors don’t disappear overnight. And even if children forget pain later, that doesn’t explain what the child feels in the moment."
    },
    {
     "t": "The first pain was false, and the second report was true.",
     "why": "Both experiences were real. Pain can differ even when the message from the nerves is the same."
    },
    {
     "t": "The message can be the same, and attention changes the experience.",
     "ok": true,
     "why": "Nociception and pain aren’t the same. The child was busy talking about the film, so less attention was left for the bandage."
    },
    {
     "t": "Films close the nerves in the skin, and silence opens them.",
     "why": "A film doesn’t change anything in the skin. The change is in how the message is handled on its way and in the brain."
    }
   ]
  },
  {
   "id": "e2u25-cp11",
   "lesson": "e2u25-l11",
   "level": 3,
   "q": "At dusk, a birdwatcher who hopes to find a rare owl reports one. A second person, who expects nothing, sees a broken branch. What’s the best way to judge?",
   "options": [
    {
     "t": "Believe the birdwatcher, because experts always see what’s really there.",
     "why": "Experts also miss things and fill things in. The radiologists in the lesson did."
    },
    {
     "t": "The light was weak, so go closer or look again in good light.",
     "ok": true,
     "why": "When the signal is weak, expectation counts for more. If they get a stronger signal, they can settle the question."
    },
    {
     "t": "Believe the second person, because hopes make people blind to everything.",
     "why": "The second person may be wrong as well. An owl can look like a branch."
    },
    {
     "t": "Neither of them can be right, because perception is only a guess.",
     "why": "One of them probably is right. Perception is an estimate, and estimates can be checked."
    }
   ]
  },
  {
   "id": "e2u25-cp12",
   "lesson": "e2u25-l12",
   "level": 2,
   "q": "Sione has drunk a lot of cola every day for a year. On a hike without any, he’s tired and has a headache. What’s the most fitting explanation?",
   "options": [
    {
     "t": "His adenosine is finally gone, so nothing keeps him awake.",
     "why": "Adenosine makes people sleepy, so he wouldn’t be tired if it were gone. Without the caffeine, it can act again."
    },
    {
     "t": "He has a substance use disorder, because he has a headache.",
     "why": "A headache alone doesn’t show that he has a disorder, and only trained people can judge it."
    },
    {
     "t": "Fresh air is hard for the brain after a year of cola.",
     "why": "He’s tired because the caffeine is missing. The fresh air doesn’t cause this."
    },
    {
     "t": "His body had adapted to caffeine, and this is mild withdrawal.",
     "ok": true,
     "why": "Mild caffeine withdrawal is common, and it goes away after some days."
    }
   ]
  }
 ],
 "codex": [
  {
   "id": "psych-what-psychology-is",
   "title": "What psychology is",
   "aka": [
    "psychology",
    "the study of mind and behavior"
   ],
   "tags": [
    "psychology",
    "basics"
   ],
   "summary": "The scientific study of mind and behavior, from cells to societies, and how it differs from its neighbors.",
   "levels": {
    "starter": [
     "**Psychology** is the scientific study of mind and behavior. *Behavior* is what others can observe: a frown, a choice, a pause. The *mind* is what goes on inside: remembering, wanting, expecting.",
     "Nobody can see a mental process. Psychologists look for its traces in what people do and say, and in signals from the body. Then they test which explanation fits best.",
     "It isn’t only about illness. Psychologists also study seeing, learning, friendship, work and aging.",
     {
      "key": "The behavior is a fact. The mental process is an explanation, and it has to be tested."
     }
    ],
    "builder": [
     "One question can be studied from several distances.",
     {
      "table": [
       [
        "Field",
        "Asks mostly about"
       ],
       [
        "Psychology",
        "What goes on in a person who perceives, learns, decides or feels"
       ],
       [
        "Sociology",
        "Groups, institutions and patterns in society"
       ],
       [
        "Neuroscience",
        "Nerve cells and networks"
       ],
       [
        "Psychiatry",
        "Diagnosis and medical treatment of mental illness"
       ]
      ]
     },
     "**Main areas.** Biological, cognitive, developmental, social and personality psychology study general questions. Clinical, educational, work and health psychology use the answers with people.",
     "**Titles.** A psychiatrist is a medical doctor. A psychologist studied psychology. A psychotherapist is trained in talking treatments. The law on titles differs from country to country, so asking about someone’s training is fair."
    ],
    "pro": [
     "**Inference.** A mental process is a *construct*: it’s defined through several measures that should agree. One measure alone can mislead.",
     "**Design before blame.** Fitts and Jones (1947) analyzed 460 pilot errors. The most common type was taking one control for another. This way of thinking became human factors, or ergonomics.",
     "**Who was studied.** Much research has used people from a few rich countries, often students. Thalmayer, Toscanelli and Arnett (2021) looked at leading journals and found that this had changed only slowly. Claims about “people” need samples from many places.",
     "**Hindsight.** Results often feel obvious afterward. Asking for predictions *before* the result, as Fischhoff and Beyth did, shows how much memory shifts."
    ]
   },
   "related": [
    "sociology",
    "psych-history-of-psychology",
    "psych-measuring-the-mind"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 1.1, “What Is Psychology?”"
    }
   ],
   "sources": [
    {
     "t": "OpenStax, Psychology 2e, Section 1.1, What Is Psychology?",
     "url": "https://openstax.org/books/psychology-2e/pages/1-1-what-is-psychology"
    },
    {
     "t": "Fitts & Jones (1947), Analysis of factors contributing to 460 “pilot-error” experiences in operating aircraft controls",
     "url": "https://apps.dtic.mil/sti/pdfs/ADA800143.pdf"
    },
    {
     "t": "Thalmayer, Toscanelli & Arnett (2021), The neglected 95% revisited: Is American psychology becoming less American?, American Psychologist 76",
     "url": "https://doi.org/10.1037/amp0000622"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-history-of-psychology",
   "title": "History of psychology",
   "aka": [
    "Wundt",
    "behaviorism",
    "cognitive revolution",
    "Freud"
   ],
   "tags": [
    "psychology",
    "history"
   ],
   "summary": "Old questions, new laboratories on several continents from 1879 on, and the arguments that shaped the field.",
   "levels": {
    "starter": [
     "People have studied the mind for thousands of years. Buddhist teachers described states of mind in detail. In Cairo, in the early 1000s, Ibn al-Haytham argued that seeing needs judgment.",
     "In the 1800s, researchers began to **measure**. Around 1879, Wilhelm Wundt’s laboratory in Leipzig began its research with students. Laboratories followed in many countries, for example in Buenos Aires, Tokyo, Kolkata and Beijing.",
     "Later came behaviorism, which studied only what can be observed, and cognitive psychology, which brought the mind back.",
     {
      "key": "1879 is a useful date for one laboratory. It isn’t the birthday of the question."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "Approach",
        "Main idea",
        "Limit"
       ],
       [
        "Introspection",
        "Trained people report their own experience",
        "Hard to check"
       ],
       [
        "Psychoanalysis",
        "Hidden wishes and conflicts shape us",
        "Many claims can’t be tested"
       ],
       [
        "Behaviorism",
        "Study only what can be observed",
        "Leaves out thinking and language"
       ],
       [
        "Gestalt psychology",
        "We perceive wholes, and they are more than their parts",
        "Described more than it explained"
       ],
       [
        "Cognitive psychology",
        "The mind handles information; test this through behavior",
        "Can forget body, feeling and culture"
       ]
      ]
     },
     "**Freud today.** Researchers keep the broad ideas that much goes on without our noticing and that talking can help. They don’t keep fixed dream symbols or his stages of childhood desire.",
     "**Left out.** Harvard refused Mary Whiton Calkins her doctorate because she was a woman. In 1920, Francis Cecil Sumner was the first African American to earn a psychology doctorate in the United States."
    ],
    "pro": [
     "**Wundt’s other half.** Besides laboratory work, he wrote ten volumes of *Völkerpsychologie* on language, religion and custom, because he thought that experiments couldn’t reach them. The picture of Wundt as a pure introspectionist comes largely from later retellings.",
     "**The founding date** is a convention. William James had a small teaching laboratory at Harvard in 1875, and Fechner’s measurements are from 1860.",
     "**Indigenous psychologies.** In the 1970s, Virgilio Enriquez and colleagues in the Philippines developed *Sikolohiyang Pilipino*, with ideas such as *kapwa* (the self shared with others) and methods that fit local life. Similar movements exist in India, Taiwan, Mexico and elsewhere.",
     "**The cognitive turn** of the 1950s and 1960s had several roots: work on attention during and after the Second World War, information theory, linguistics and early computers. George Miller’s account from 2003 is a short first-hand source."
    ]
   },
   "related": [
    "psych-what-psychology-is",
    "gestalt-in-design",
    "psych-measuring-the-mind"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 1.2, “History of Psychology”"
    }
   ],
   "sources": [
    {
     "t": "Wilhelm Maximilian Wundt, Stanford Encyclopedia of Philosophy",
     "url": "https://plato.stanford.edu/entries/wilhelm-wundt/"
    },
    {
     "t": "Pe-Pua & Protacio-Marcelino (2000), Sikolohiyang Pilipino (Filipino psychology), Asian Journal of Social Psychology 3",
     "url": "https://doi.org/10.1111/1467-839X.00054"
    },
    {
     "t": "Miller (2003), The cognitive revolution: A historical perspective, Trends in Cognitive Sciences 7",
     "url": "https://doi.org/10.1016/S1364-6613(03)00029-9"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-measuring-the-mind",
   "title": "Measuring the mind",
   "aka": [
    "reaction time",
    "EEG",
    "fMRI",
    "brain scans"
   ],
   "tags": [
    "psychology",
    "methods",
    "brain"
   ],
   "summary": "What reaction times, EEG, fMRI and questionnaires record, and the usual traps when people read them.",
   "levels": {
    "starter": [
     "No tool shows a thought. Each one records a trace.",
     {
      "list": [
       "**Reaction time:** how long an answer takes.",
       "**EEG:** electrical activity at the head. It’s good at *when*.",
       "**fMRI:** changes in blood oxygen. It’s good at *where*, but slow.",
       "**Questionnaires:** what people say about themselves."
      ]
     },
     "The famous Stroop test uses time. People are slow to name the color of the ink when the word is the name of another color. Reading starts by itself.",
     {
      "key": "Trust a conclusion more when several different traces agree."
     }
    ],
    "builder": [
     "**Subtraction.** Donders compared a simple task with one that needs a choice. The extra time is an estimate for choosing. It assumes that the other steps stay the same, and that isn’t always so.",
     {
      "table": [
       [
        "Tool",
        "Time",
        "Place"
       ],
       [
        "EEG",
        "Thousandths of a second",
        "Rough"
       ],
       [
        "fMRI",
        "Seconds",
        "A few millimeters"
       ]
      ]
     },
     "**Three traps in brain news.**",
     {
      "ol": [
       "Testing thousands of spots without correcting for chance.",
       "Reverse inference: “this area is active, so she’s afraid.”",
       "Too few people for a claim about differences between people."
      ]
     },
     "**Questionnaires** can go wrong through vague words, the wish to look good, and different habits in using scales. A good one has been tested for {{survey-design|clear questions}}, reliability and validity."
    ],
    "pro": [
     "**Multiple comparisons.** Bennett and colleagues (2009) scanned a dead salmon. Without correction, a few spots passed the usual threshold. With correction, none did.",
     "**Reverse inference** (Poldrack 2006) is as strong as the area is *selective*. If an area is active in many tasks, its activity says little about any one of them.",
     "**Sample size.** Marek and colleagues (2022) used about 50,000 people. Links between brain measures and traits such as test scores were small, and reliable estimates needed thousands of participants. This concerns comparisons *between* people. Dense data from a few people, or comparisons within the same person, can be informative with far fewer.",
     "**Timing.** The blood response peaks roughly five seconds after the activity. EEG has the opposite problem: many arrangements of sources can produce the same pattern at the head."
    ]
   },
   "related": [
    "survey-design",
    "psych-map-of-the-brain",
    "psych-how-neurons-work"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 2.2, “Approaches to Research”"
    }
   ],
   "sources": [
    {
     "t": "Marek et al. (2022), Reproducible brain-wide association studies require thousands of individuals, Nature 603",
     "url": "https://doi.org/10.1038/s41586-022-04492-9"
    },
    {
     "t": "Poldrack (2006), Can cognitive processes be inferred from neuroimaging data?, Trends in Cognitive Sciences 10",
     "url": "https://doi.org/10.1016/j.tics.2005.12.004"
    },
    {
     "t": "MacLeod (1991), Half a century of research on the Stroop effect, Psychological Bulletin 109",
     "url": "https://pubmed.ncbi.nlm.nih.gov/2034749/"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-how-neurons-work",
   "title": "How neurons work",
   "aka": [
    "nerve cells",
    "synapse",
    "neurotransmitters",
    "dopamine",
    "serotonin"
   ],
   "tags": [
    "psychology",
    "brain",
    "biology"
   ],
   "summary": "How a nerve cell fires, how the signal crosses a synapse, and why no chemical has just one job.",
   "levels": {
    "starter": [
     "A **neuron** is a nerve cell. Its branches, the *dendrites*, receive messages. The cell body adds them up. If enough “go” comes together, the cell *fires*: an electrical signal runs along its long *axon*.",
     "At the end is a **synapse**, usually with a tiny gap. A chemical, the *neurotransmitter*, crosses the gap and fits into receptors on the next cell.",
     "A neuron fires fully or not at all. A stronger feeling means more signals, from more cells.",
     {
      "key": "Electricity inside the cell, chemistry between the cells."
     }
    ],
    "builder": [
     "**Numbers.** One careful count found about 86 billion neurons in a human brain, and about as many other cells. Older books say 100 billion.",
     {
      "table": [
       [
        "Messenger",
        "Some jobs"
       ],
       [
        "Glutamate",
        "Main “go” messenger; learning"
       ],
       [
        "GABA",
        "Main “wait” messenger"
       ],
       [
        "Acetylcholine",
        "Muscles, attention, memory"
       ],
       [
        "Dopamine",
        "Movement, wanting, learning from results"
       ],
       [
        "Serotonin",
        "Sleep, mood, digestion"
       ]
      ]
     },
     "The effect depends on the receptor and the place. So “the pleasure chemical” is a poor name for dopamine.",
     "**Myelin**, a fatty cover, makes signals much faster. In multiple sclerosis it’s damaged, and signals slow down or get lost."
    ],
    "pro": [
     "**The signal.** At rest, the inside of a neuron is at about −70 millivolts. When the start of the axon passes a threshold, sodium channels open and the voltage briefly turns positive. Potassium flows out, and the voltage falls again. In axons with myelin, the signal is renewed at the gaps between the pieces.",
     "**Clearing the gap.** The messenger is taken back into the cell (reuptake), broken down by enzymes, or drifts away. Many medicines act on one of these steps or on receptors.",
     "**Depression and serotonin.** Moncrieff and colleagues (2022) found no consistent evidence that low serotonin causes depression. Jauhar and colleagues (2023) criticized the review’s methods and argued that serotonin is involved. Both sides are far from the old “empty tank” picture. Whether a treatment helps is a separate question, answered by trials.",
     "**The count.** Azevedo and colleagues (2009) studied four men aged 50 to 71. The average may differ in other groups."
    ]
   },
   "related": [
    "psych-map-of-the-brain",
    "psych-hormones-and-behavior",
    "psych-measuring-the-mind"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 3.2, “Cells of the Nervous System”"
    }
   ],
   "sources": [
    {
     "t": "Azevedo et al. (2009), Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain, Journal of Comparative Neurology 513",
     "url": "https://pubmed.ncbi.nlm.nih.gov/19226510/"
    },
    {
     "t": "Moncrieff et al. (2022), The serotonin theory of depression, Molecular Psychiatry",
     "url": "https://pubmed.ncbi.nlm.nih.gov/35854107/"
    },
    {
     "t": "Otto Loewi, Nobel Lecture (1936)",
     "url": "https://www.nobelprize.org/prizes/medicine/1936/loewi/lecture/"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-map-of-the-brain",
   "title": "A map of the brain",
   "aka": [
    "lobes of the brain",
    "hippocampus",
    "amygdala",
    "cerebellum",
    "plasticity"
   ],
   "tags": [
    "psychology",
    "brain"
   ],
   "summary": "The main parts of the brain, what they help with, and why skills need teams of areas.",
   "levels": {
    "starter": [
     "Four lobes on each side share the work:",
     {
      "list": [
       "**Frontal** (behind the forehead): plan, wait, move, speak.",
       "**Parietal** (top, toward the back): touch, and where your body is.",
       "**Temporal** (near the ears): hearing, words, faces, memory.",
       "**Occipital** (at the back): seeing."
      ]
     },
     "Under them are the **cerebellum**, for smooth movement and balance, and the **brainstem**, for breathing and waking.",
     {
      "key": "Areas specialize, but skills need several areas together."
     }
    ],
    "builder": [
     "**Deeper parts.** The *thalamus* passes on most signals from the senses. The *hypothalamus* watches over temperature, thirst, hunger and sleep. The *hippocampus* is needed for new lasting memories of facts and events. The *amygdala* helps to notice what matters.",
     "**Two halves.** The left half moves the right side of the body, and the other way around. For most people, language depends more on the left. That doesn’t make anyone a “left-brained person”.",
     "**Two famous patients.** After an operation in 1953, Henry Molaison could hardly form new memories of events, but he could still learn skills. Phineas Gage changed after his injury in 1848, yet later worked for years as a coach driver.",
     "**Plasticity.** Experience, learning and injury change the brain throughout life, most strongly in childhood."
    ],
    "pro": [
     "**Localization and networks.** Broca (1861) linked speech loss to the left frontal lobe. A scan of the same brain in 2007 showed that the damage went far beyond the area named after him. Tremblay and Dick (2016) argue that the classic model with Broca’s and Wernicke’s areas should be retired.",
     "**Amygdala and fear.** Feinstein and colleagues (2013) reported panic in three people with damage on both sides when they breathed air rich in carbon dioxide. Fear can arise without it.",
     "**No “reptile brain”.** Cesario, Johnson and Eisthen (2020) explain that vertebrate brains share the same main regions, which changed in size and connections. New layers weren’t added on top.",
     "**Reassignment.** In people who had been blind from an early age, the primary visual area was active during braille reading (Sadato and colleagues 1996).",
     "**Teams of areas.** Alexander Luria studied soldiers with brain injuries during the Second World War. He saw complex skills as the shared work of several areas, and used this to plan their rehabilitation.",
     "**Neurons aren’t spread evenly.** In the 2009 count, the cerebellum had about 80 percent of all neurons, in about a tenth of the brain’s mass."
    ]
   },
   "related": [
    "psych-how-neurons-work",
    "psych-measuring-the-mind",
    "psych-hormones-and-behavior"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 3.4, “The Brain and Spinal Cord”"
    }
   ],
   "sources": [
    {
     "t": "Squire (2009), The legacy of patient H.M. for neuroscience, Neuron 61",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2649674"
    },
    {
     "t": "Tremblay & Dick (2016), Broca and Wernicke are dead, Brain and Language 162",
     "url": "https://doi.org/10.1016/j.bandl.2016.08.004"
    },
    {
     "t": "Mecacci (2024), Luria’s first steps in neuropsychology, Cortex 181",
     "url": "https://doi.org/10.1016/j.cortex.2024.10.003"
    },
    {
     "t": "Cesario, Johnson & Eisthen (2020), Your brain is not an onion with a tiny reptile inside, Current Directions in Psychological Science 29",
     "url": "https://doi.org/10.1177/0963721420917687"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-hormones-and-behavior",
   "title": "Hormones and behavior",
   "aka": [
    "endocrine system",
    "oxytocin",
    "testosterone",
    "reflex"
   ],
   "tags": [
    "psychology",
    "body",
    "biology"
   ],
   "summary": "How hormones differ from nerve signals, how the body keeps them in balance, and what popular stories get wrong.",
   "levels": {
    "starter": [
     "The body sends two kinds of message. A **nerve signal** is fast, goes to one address and is soon over. A **hormone** travels in the blood, reaches the whole body and lasts longer. Only cells with the right receptor react.",
     "When you touch something hot, a *reflex* through the spinal cord pulls the hand away before you feel pain. The shaky feeling some minutes later is partly the hormone adrenaline.",
     {
      "key": "Hormones change what we do, and what we do and meet changes our hormones."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "Gland",
        "Example",
        "Helps with"
       ],
       [
        "Pituitary",
        "Growth hormone",
        "Growth; directs other glands"
       ],
       [
        "Thyroid",
        "Thyroid hormones",
        "How fast the body uses energy"
       ],
       [
        "Adrenal glands",
        "Adrenaline, cortisol",
        "Effort, daily rhythm"
       ],
       [
        "Pancreas",
        "Insulin",
        "Sugar into cells"
       ],
       [
        "Ovaries, testes",
        "Estrogens, progesterone, testosterone",
        "Puberty, fertility and more"
       ]
      ]
     },
     "**Feedback.** The hypothalamus directs the pituitary, and the pituitary directs other glands. When there’s enough hormone in the blood, the chain is turned down, as with a thermostat.",
     "**“Women’s” and “men’s” hormones.** Everybody has estrogens, progesterone and testosterone, in different amounts.",
     "Stress hormones have their own entry: {{stress-response-speaking}}."
    ],
    "pro": [
     "**Testosterone.** Eisenegger and colleagues (2010) gave women testosterone or a placebo before a bargaining game. The hormone led to fairer offers. The *belief* that one had received it led to less fair ones. It’s one study of one game.",
     "**Oxytocin.** A 2005 study reported more trust after a nasal spray. Nave, Camerer and McCullough (2015) found the later evidence weak. The registered replication by Declerck and colleagues (2020) found no general effect on trust.",
     "**The menstrual cycle.** A meta-analysis by Jang, Zhang and Elfenbein (2025) found no dependable change in cognitive test performance across the cycle.",
     "**Method.** Single hormone levels go up and down during the day, and small samples are common. Look for placebo control, a planned analysis and a repeat."
    ]
   },
   "related": [
    "stress-response-speaking",
    "psych-how-neurons-work",
    "psych-map-of-the-brain"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 3.5, “The Endocrine System”"
    }
   ],
   "sources": [
    {
     "t": "Eisenegger et al. (2010), Prejudice and truth about the effect of testosterone on human bargaining behaviour, Nature 463",
     "url": "https://doi.org/10.1038/nature08711"
    },
    {
     "t": "Declerck et al. (2020), A registered replication study on oxytocin and trust, Nature Human Behaviour 4",
     "url": "https://doi.org/10.1038/s41562-020-0878-x"
    },
    {
     "t": "Jang, Zhang & Elfenbein (2025), Menstrual cycle effects on cognitive performance: A meta-analysis, PLOS ONE",
     "url": "https://doi.org/10.1371/journal.pone.0318576"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-genes-and-twins",
   "title": "Genes, twins and heritability",
   "aka": [
    "heritability",
    "twin studies",
    "behavior genetics",
    "nature and nurture",
    "polygenic"
   ],
   "tags": [
    "psychology",
    "genetics",
    "methods"
   ],
   "summary": "What twin studies measure, what a heritability number means, and what it can’t say about a person or between groups.",
   "levels": {
    "starter": [
     "Identical twins share almost all of their DNA. Fraternal twins share about half of the parts that differ between people. If identical pairs are more alike in some trait, genes probably have a part in it.",
     "**Heritability** is the share of the differences in a group that goes with genetic differences. If it’s 40% for some trait, that’s about the group. It doesn’t mean that 40% of *your* trait comes from your genes.",
     "Most psychological traits are influenced by thousands of small genetic differences, and by everything that happens in a life. There’s no single gene for shyness or depression.",
     {
      "key": "Heritability is about differences in a group. It isn’t a fate and it isn’t a limit."
     }
    ],
    "builder": [
     "The simplest estimate takes the likeness of identical pairs, subtracts the likeness of fraternal pairs, and doubles the result. With 0.50 and 0.30, that’s 0.40.",
     {
      "table": [
       [
        "The number can say",
        "The number can’t say"
       ],
       [
        "How much of the differences in this group goes with genetic differences",
        "How much of one person’s trait is genetic"
       ],
       [
        "That it holds for this place and this time",
        "That it will be the same elsewhere or later"
       ],
       [
        "That genes have some part",
        "Which genes, or how they work"
       ],
       [
        "Nothing about change",
        "That a trait can’t be changed"
       ]
      ]
     },
     "**Two groups.** High heritability inside two groups doesn’t explain a difference between them. Seeds from one bag grow taller in good soil than in poor soil.",
     "**Average result.** A 2015 summary of fifty years of twin studies found an average heritability of 49% over more than 17,000 traits. For many adult traits, the shared home explained less than people expected, and separate experiences explained more."
    ],
    "pro": [
     "The classical twin model divides variance into additive genetic (A), shared environmental (C) and non-shared environmental parts with error (E). It assumes equal environments for both kinds of pairs, random mating for the trait, and little gene–environment interaction or correlation. Each assumption can fail. If parents choose partners who are like them, fraternal twins become more alike, and heritability is underestimated.",
     "**DNA-based estimates** are usually lower than twin estimates. The gap is called *missing heritability*. Rare variants, small effects and inflated twin estimates are all discussed as reasons.",
     "**Polygenic scores** add up many small effects. A 2022 study of education with about three million people explained 12 to 16% of the variance. Within families, the effects were clearly smaller, which points to family environment, population structure and partner choice. The scores predict less well for people whose ancestry differs from the original sample. This is a scientific limit, and also a question of fairness.",
     "**Candidate genes.** In 2019, tests of 18 well-known candidates for depression in very large samples found no support for them, alone or together with stress."
    ]
   },
   "related": [
    "psych-night-of-sleep",
    "socialization"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 3.1, “Human Genetics”"
    }
   ],
   "sources": [
    {
     "t": "Polderman et al. (2015), Meta-analysis of the heritability of human traits based on fifty years of twin studies, Nature Genetics",
     "url": "https://doi.org/10.1038/ng.3285"
    },
    {
     "t": "Border et al. (2019), No support for historical candidate gene hypotheses for major depression, American Journal of Psychiatry",
     "url": "https://pubmed.ncbi.nlm.nih.gov/30845820/"
    },
    {
     "t": "Okbay et al. (2022), Polygenic prediction of educational attainment, Nature Genetics",
     "url": "https://doi.org/10.1038/s41588-022-01016-z"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-night-of-sleep",
   "title": "A night of sleep: stages, pressure and the body clock",
   "aka": [
    "sleep stages",
    "REM",
    "circadian rhythm",
    "sleep pressure",
    "dreams"
   ],
   "tags": [
    "psychology",
    "sleep",
    "brain"
   ],
   "summary": "How a night is built, the two processes that make us sleepy, and what’s known about dreams.",
   "levels": {
    "starter": [
     "Sleep isn’t a pause. During the night, the brain goes through rounds of about 90 minutes. Each has lighter sleep, deep sleep and REM sleep.",
     "**Deep sleep** comes mostly in the first half of the night. **REM sleep**, with quick eye movements and many vivid dreams, gets longer toward morning.",
     "Two processes decide when you’re sleepy. **Sleep pressure** grows while you’re awake. The **body clock** says “day” or “night”, and light sets it.",
     {
      "key": "Sleepiness is pressure plus clock. If they don’t agree, as after a long flight or a night shift, sleep is hard."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "Kind of sleep",
        "Signs",
        "Share of an adult’s night"
       ],
       [
        "N1",
        "Drifting off, easy to wake",
        "Small"
       ],
       [
        "N2",
        "Short bursts of fast waves",
        "About half"
       ],
       [
        "N3 (deep)",
        "Large, slow waves; hard to wake",
        "Falls with age"
       ],
       [
        "REM",
        "Active brain, quick eye movements, loose muscles",
        "About a fifth to a quarter"
       ]
      ]
     },
     "**The clock.** In people without time signals, it runs a little longer than 24 hours: about 24 hours and 11 minutes in a careful study from 1999. Light in the evening moves it later. Light in the morning moves it earlier.",
     "**Why we sleep.** Support is strong for thinking, mood and memory, and good for growth and defense against illness. Whether sleep washes waste out of the brain is an open question: studies of mice disagree.",
     "**Dreams** come from REM and other sleep. They often use people and worries from waking life. There’s no evidence for a fixed code of symbols."
    ],
    "pro": [
     "The two-process model (Borbély, 1982) describes a homeostatic process S and a circadian process C. Slow-wave activity in non-REM sleep is the usual marker of S: it’s high after a long time awake, and it falls during the night. The two processes also influence each other, so the simple sum is an approximation.",
     "The circadian pacemaker is the suprachiasmatic nucleus of the hypothalamus. It gets light signals from special ganglion cells in the retina that contain melanopsin. Because of these cells, some blind people without conscious light perception still adjust to the day. Others, whose eyes send no light signal at all, can drift through the day and night.",
     "**Dream research** depends on reports after waking, so memory and language are always in between. Signals from lucid dreamers offer a way around this. In 2021, four laboratories reported correct answers from people in confirmed REM sleep, in fewer than a fifth of the attempts.",
     "**Treatment.** The European guideline of 2023 names cognitive behavioral therapy for insomnia as the first choice for adults with chronic insomnia."
    ]
   },
   "related": [
    "psych-substances-and-dependence",
    "psych-genes-and-twins"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Sections 4.2, “Sleep and Why We Sleep”, and 4.3, “Stages of Sleep”"
    }
   ],
   "sources": [
    {
     "t": "Czeisler et al. (1999), Stability, precision, and near-24-hour period of the human circadian pacemaker, Science",
     "url": "https://pubmed.ncbi.nlm.nih.gov/10381883/"
    },
    {
     "t": "Konkoly et al. (2021), Real-time dialogue between experimenters and dreamers during REM sleep, Current Biology",
     "url": "https://pubmed.ncbi.nlm.nih.gov/33607035/"
    },
    {
     "t": "Miao et al. (2024), Brain clearance is reduced during sleep and anesthesia, Nature Neuroscience",
     "url": "https://doi.org/10.1038/s41593-024-01638-y"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-seeing-and-hearing",
   "title": "Seeing and hearing: from the world to the brain",
   "aka": [
    "eye",
    "ear",
    "retina",
    "rods and cones",
    "cochlea",
    "transduction"
   ],
   "tags": [
    "psychology",
    "senses",
    "anatomy"
   ],
   "summary": "How the eye and the ear turn light and sound into nerve signals, and where the signals go.",
   "levels": {
    "starter": [
     "The brain never gets light or sound itself. The senses translate them into nerve signals. This is called **transduction**.",
     "In the eye, the cornea and lens focus light on the **retina**. **Cones** give color and detail in good light. **Rods** work in dim light and give no color.",
     "In the ear, the eardrum and three tiny bones pass movement on to the **cochlea**. There, **hair cells** bend and start the nerve signal. High sounds act near its entrance, low ones near its far end.",
     {
      "key": "Lost hair cells don’t grow back in people. Volume, time and distance decide how risky loud sound is."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "Step",
        "Eye",
        "Ear"
       ],
       [
        "Collect",
        "Cornea, pupil, lens",
        "Outer ear, ear canal"
       ],
       [
        "Pass on",
        "Clear fluid inside the eye",
        "Eardrum, three bones, fluid"
       ],
       [
        "Translate",
        "Rods and cones",
        "Hair cells"
       ],
       [
        "Leave",
        "Optic nerve",
        "Hearing nerve"
       ],
       [
        "First main area",
        "Back of the brain",
        "Sides of the brain"
       ]
      ]
     },
     "**Halves of the view.** After the optic nerves partly cross, the left half of the view from both eyes goes to the right side of the brain, and the other way around.",
     "**Direction.** The brain compares the time and the loudness of a sound at the two ears. The difference in time is less than a thousandth of a second.",
     "**Distance.** Two eyes have slightly different views. The brain uses the difference, together with clues that work with one eye, such as size and what covers what."
    ],
    "pro": [
     "Counts of human eyes by Curcio and colleagues (1990) gave averages of about 4.6 million cones and 92 million rods per retina, with large differences between people. In the center of the fovea there are no rods.",
     "**Light turns rods and cones down.** In the dark they release their messenger steadily, and light reduces it. The retina then compares neighboring places, so the signal that leaves the eye is mostly about contrast.",
     "**Pitch** depends on place and timing. The strip in the cochlea is tuned from high to low, and outer hair cells sharpen this by actively moving. For lower tones, nerve cells also fire in step with the wave. For high tones, place does most of the work.",
     "**Hearing devices.** A hearing aid makes sound stronger and can help with many kinds of hearing loss, also when hair cells are damaged. A cochlear implant stimulates the hearing nerve directly. Whether to use one is a personal and cultural decision, too, and many Deaf people use a sign language as their main language."
    ]
   },
   "related": [
    "psych-perception-as-inference",
    "how-we-see-color",
    "music-pitch-loudness-length"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Sections 5.3, “Vision”, and 5.4, “Hearing”"
    }
   ],
   "sources": [
    {
     "t": "Curcio et al. (1990), Human photoreceptor topography, Journal of Comparative Neurology",
     "url": "https://pubmed.ncbi.nlm.nih.gov/2324310/"
    },
    {
     "t": "World Health Organization, Deafness and hearing loss",
     "url": "https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-pain-and-nociception",
   "title": "Pain, and the signal of possible harm",
   "aka": [
    "pain",
    "nociception",
    "chronic pain",
    "phantom pain",
    "gate control"
   ],
   "tags": [
    "psychology",
    "senses",
    "health"
   ],
   "summary": "Why pain and damage aren’t the same, what turns pain up or down, and why pain is always real.",
   "levels": {
    "starter": [
     "Nerve endings report possible harm. This message is called **nociception**. **Pain** is the unpleasant experience that the nervous system makes from this and other things.",
     "The two usually go together, but not always. A player may notice a bruise only after the match. A foot that’s gone can hurt.",
     "Attention, fear, sleep, expectation and touch can turn pain up or down. That doesn’t make it less real.",
     {
      "key": "A person’s report of pain should be respected, also when a scan shows nothing."
     }
    ],
    "builder": [
     "**The gate.** In 1965, Melzack and Wall suggested that signals in the spinal cord can weaken or strengthen the message on its way up. Touch signals are one example: rubbing helps. The brain can also send control down.",
     "**When pain lasts.** After months, the nervous system can become more sensitive. The pain then no longer tells much about damage. Treatment often puts movement, medicine and talking treatments together.",
     {
      "table": [
       [
        "Saying",
        "A fairer sentence"
       ],
       [
        "“It’s all in your head.”",
        "“Pain is made by the nervous system, and it’s real.”"
       ],
       [
        "“The scan is fine, so you’re fine.”",
        "“The scan doesn’t show pain. How is your day?”"
       ],
       [
        "“You’re not really hurting. You laughed.”",
        "“It’s good that something took your mind off it.”"
       ]
      ]
     },
     "**Fairness.** Beliefs of helpers matter. In a US study from 2016, medical trainees who agreed with false ideas about the bodies of Black people rated the pain of a Black patient lower."
    ],
    "pro": [
     "The International Association for the Study of Pain revised its definition in 2020: pain is an unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage. The notes add that pain and nociception are different phenomena, and that inability to communicate doesn’t rule out pain. This matters for babies, for people with severe disabilities and for animals.",
     "Clinicians distinguish **nociceptive** pain (from tissue), **neuropathic** pain (from damage to the nervous system itself) and, since 2017, **nociplastic** pain (from changed processing without clear damage). Many people have more than one kind.",
     "**Expectation.** Placebo pain relief can be partly blocked by naloxone, a substance that blocks opioid receptors. This suggests that the body’s own opioids are involved. The average effect in trials is modest, and bad expectations can make pain worse (*nocebo*).",
     "The details of the 1965 gate model have been revised, but control of the message in the spinal cord and from the brain is well established."
    ]
   },
   "related": [
    "psych-substances-and-dependence",
    "psych-perception-as-inference"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 5.5, “The Other Senses”"
    }
   ],
   "sources": [
    {
     "t": "Raja et al. (2020), The revised International Association for the Study of Pain definition of pain, Pain",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7680716"
    },
    {
     "t": "Hoffman et al. (2016), Racial bias in pain assessment and treatment recommendations, PNAS",
     "url": "https://doi.org/10.1073/pnas.1516047113"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-perception-as-inference",
   "title": "Perception as a best estimate",
   "aka": [
    "perceptual inference",
    "blind spot",
    "illusions",
    "filling in",
    "predictive processing",
    "inattentional blindness"
   ],
   "tags": [
    "psychology",
    "perception",
    "attention"
   ],
   "summary": "How the brain combines signals and expectations, fills gaps, and sometimes gets it wrong.",
   "levels": {
    "starter": [
     "What you see and hear isn’t a copy of the world. It’s the brain’s **best estimate**, made from signals and expectations.",
     "Each eye has a **blind spot** where the optic nerve leaves it. You don’t notice a hole, because the brain continues what’s around it.",
     "**Attention** matters, too. In a famous film, half of the viewers counted passes of a ball and didn’t notice a person in a gorilla suit.",
     {
      "key": "When signals are weak, expectation counts for more. Going closer, asking or looking again makes the signal stronger."
     }
    ],
    "builder": [
     {
      "table": [
       [
        "Finding",
        "What it shows"
       ],
       [
        "A cough hides a speech sound, and listeners hear the word complete",
        "Gaps are filled from the context"
       ],
       [
        "Voice “ba”, lips “ga”: many hear “da”",
        "The senses are joined into one result"
       ],
       [
        "You can’t see your own eyes move in a mirror",
        "The brain hides the blur of its own eye jumps"
       ],
       [
        "One photo, two colors of a dress",
        "The brain corrects for the light that it assumes"
       ]
      ]
     },
     "**Culture.** In the 1960s, groups differed in how strongly they saw an illusion with two lines and arrowheads. The usual explanation was life among straight walls. A 2025 paper argues against it: animals and people who were born blind show the illusion as well.",
     "**Seeing without a signal.** Some people who lose sight see patterns or figures and know that they aren’t real. It’s called Charles Bonnet syndrome, and it isn’t a mental illness."
    ],
    "pro": [
     "The idea has a long history: Ibn al-Haytham wrote about judgment in seeing in the 11th century, and Helmholtz about unconscious inference in the 1860s. Modern versions often use Bayes’ rule. A prior (what’s expected) and a likelihood (what the signals suggest) are combined, each weighted by its reliability.",
     "**Predictive processing** goes further. It proposes that higher areas send predictions down, and that mostly the errors travel up. There’s supporting evidence from vision and hearing, but critics say that the general theory can explain almost any result. Specific models can be tested.",
     "**How far does expectation reach?** Researchers disagree on whether beliefs change perception itself or only judgment and memory. Firestone and Scholl argued in 2016 that many reported effects of beliefs on seeing have simpler explanations.",
     "**The McGurk effect** differs a great deal between people and between recordings. A larger study found similar rates in Mandarin and English speakers, against the older claim of a cultural difference."
    ]
   },
   "related": [
    "psych-seeing-and-hearing",
    "gestalt-in-design",
    "how-we-see-color"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 5.1, “Sensation versus Perception”"
    }
   ],
   "sources": [
    {
     "t": "Warren (1970), Perceptual restoration of missing speech sounds, Science",
     "url": "https://web.mit.edu/9.35/www/archives/2020/auditory/papers/Warren_PhonemicRestoration.pdf"
    },
    {
     "t": "Simons & Chabris (1999), Gorillas in our midst, Perception",
     "url": "https://doi.org/10.1068/p281059"
    },
    {
     "t": "Amir & Firestone (2025), Is visual perception WEIRD?, Psychological Review",
     "url": "https://pubmed.ncbi.nlm.nih.gov/40388159/"
    }
   ],
   "checked": "2026-12"
  },
  {
   "id": "psych-substances-and-dependence",
   "title": "Substances, tolerance and dependence",
   "aka": [
    "addiction",
    "substance use disorder",
    "withdrawal",
    "tolerance",
    "caffeine",
    "alcohol",
    "opioids"
   ],
   "tags": [
    "psychology",
    "health",
    "brain"
   ],
   "summary": "How psychoactive substances act on nerve signals, how the brain adapts, and why stopping some of them needs medical help.",
   "levels": {
    "starter": [
     "A **psychoactive** substance changes how the brain works. Caffeine, nicotine, alcohol and many medicines are examples. They act on the signals between nerve cells.",
     "With regular use, the nervous system adapts. The same amount does less: that’s **tolerance**. If the substance is missing, the body reacts: that’s **withdrawal**.",
     {
      "warn": "After heavy drinking every day, or with certain sleeping pills and calming medicines, a sudden stop can be dangerous. Talk to a doctor first. If someone can’t be woken or breathes strangely, call your local emergency number."
     },
     "Addiction isn’t a weak character. It grows from a brain, a life and a place together, and treatment helps many people."
    ],
    "builder": [
     {
      "table": [
       [
        "Word",
        "Meaning"
       ],
       [
        "Tolerance",
        "The same amount has less effect"
       ],
       [
        "Withdrawal",
        "The body’s reaction when the substance is missing"
       ],
       [
        "Dependence of the body",
        "The body has adapted; also possible with medicines taken as prescribed"
       ],
       [
        "Substance use disorder, addiction",
        "Loss of control in spite of harm; judged by trained people"
       ]
      ]
     },
     "**Wanting and liking.** Dopamine has more to do with wanting than with pleasure. The wanting can become strong and return years later, for example at a familiar place, although the liking is gone.",
     "**Risk** comes from genes, early start, pain or trauma, stress, price, advertising and the substance itself. Most people who try alcohol or cannabis don’t become dependent, but about two in three who ever try a cigarette smoke daily for a time.",
     "**Words matter.** In a 2010 study, professionals who read about a “substance abuser” were more ready to blame and punish than those who read about a person with “a substance use disorder”."
    ],
    "pro": [
     "**Targets.** Caffeine blocks adenosine receptors, mainly A1 and A2A. Nicotine activates certain acetylcholine receptors. Alcohol has many targets, among them GABA-A receptors (stronger inhibition) and NMDA glutamate receptors (weaker excitation). Opioids activate mu receptors, which also slow breathing.",
     "**Alcohol withdrawal** follows from adaptation: less inhibition and more excitation are left when alcohol is missing. Seizures and delirium are possible, and medical care prevents most serious outcomes.",
     "**Diagnosis.** The American manual DSM-5 (2013) joined the older categories “abuse” and “dependence” into one substance use disorder with degrees. The International Classification of Diseases (ICD-11) keeps the word *dependence*. Adaptation to a medicine taken as prescribed isn’t enough for a diagnosis in the American manual.",
     "**Treatment.** For opioid dependence, people have a lower risk of death while they’re treated with methadone or buprenorphine. The WHO confirmed its recommendation of both in 2026. Naloxone reverses an opioid overdose for a limited time, so emergency care is still needed. In January 2023, the WHO Regional Office for Europe stated that no level of alcohol consumption is safe for health."
    ]
   },
   "related": [
    "psych-night-of-sleep",
    "psych-genes-and-twins",
    "psych-pain-and-nociception"
   ],
   "read": [
    {
     "book": "psych2e",
     "where": "Section 4.5, “Substance Use and Abuse”"
    }
   ],
   "sources": [
    {
     "t": "World Health Organization, Opioid overdose, fact sheet",
     "url": "https://www.who.int/news-room/fact-sheets/detail/opioid-overdose"
    },
    {
     "t": "WHO Regional Office for Europe (2023), No level of alcohol consumption is safe for our health",
     "url": "https://www.who.int/europe/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health"
    },
    {
     "t": "Berridge & Robinson (2016), Liking, wanting, and the incentive-sensitization theory of addiction, American Psychologist",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5171207"
    },
    {
     "t": "Verhulst, B., Neale, M. C. & Kendler, K. S. (2015), The heritability of alcohol use disorders: a meta-analysis of twin and adoption studies, Psychological Medicine 45: 1061–1072",
     "url": "https://doi.org/10.1017/S0033291714002165"
    },
    {
     "t": "Birge, M. et al. (2018), What proportion of people who try one cigarette become daily smokers?, Nicotine & Tobacco Research 20: 1427–1433",
     "url": "https://doi.org/10.1093/ntr/ntx243"
    },
    {
     "t": "World Health Organization (April 2, 2026), WHO updates guidelines on opioid dependence treatment and overdose prevention",
     "url": "https://www.who.int/mongolia/news/detail-global/02-04-2026-who-updates-guidelines-on-opioid-dependence-treatment-and-overdose-prevention"
    }
   ],
   "checked": "2026-12"
  }
 ],
 "terms": [
  {
   "id": "psych-psychology",
   "term": "Psychology",
   "def": "The scientific study of mind and behavior.",
   "codex": "psych-what-psychology-is"
  },
  {
   "id": "psych-mental-process",
   "term": "Mental process",
   "def": "Something that goes on in the mind, such as remembering, noticing or deciding. Others can’t see it; they infer it from what a person does or says.",
   "codex": "psych-what-psychology-is"
  },
  {
   "id": "psych-tip-of-the-tongue",
   "term": "Tip-of-the-tongue state",
   "def": "The feeling of knowing a word that won’t come. People can often tell its first letter or its length."
  },
  {
   "id": "psych-hindsight-bias",
   "term": "Hindsight bias",
   "def": "The “I knew it all along” feeling: once we know how something ended, we believe that we expected it."
  },
  {
   "id": "psych-introspection",
   "term": "Introspection",
   "def": "Observing and describing your own experience, used as a research method.",
   "codex": "psych-history-of-psychology"
  },
  {
   "id": "psych-behaviorism",
   "term": "Behaviorism",
   "def": "The view that psychology should study only behavior that can be observed, and how the surroundings shape it.",
   "codex": "psych-history-of-psychology"
  },
  {
   "id": "psych-psychoanalysis",
   "term": "Psychoanalysis",
   "def": "Sigmund Freud’s theory that hidden wishes and conflicts shape us, and the talking method that he built on it.",
   "codex": "psych-history-of-psychology"
  },
  {
   "id": "psych-cognitive-psychology",
   "term": "Cognitive psychology",
   "def": "The study of mental processes such as attention, memory, language and thinking, by careful measurement of behavior.",
   "codex": "psych-history-of-psychology"
  },
  {
   "id": "psych-indigenous-psychology",
   "term": "Indigenous psychology",
   "def": "Psychology that starts from the ideas, language and life of a particular people, instead of testing imported ideas on them.",
   "codex": "psych-history-of-psychology"
  },
  {
   "id": "psych-reaction-time",
   "term": "Reaction time",
   "def": "The time between a signal and a person’s response, often measured in milliseconds (thousandths of a second).",
   "codex": "psych-measuring-the-mind"
  },
  {
   "id": "psych-stroop-effect",
   "term": "Stroop effect",
   "def": "People need longer to name the color of the ink when the word itself is the name of another color.",
   "codex": "psych-measuring-the-mind"
  },
  {
   "id": "psych-eeg",
   "term": "EEG (electroencephalography)",
   "def": "A recording of the brain’s electrical activity through small sensors on the head. It shows well *when* something happens.",
   "codex": "psych-measuring-the-mind"
  },
  {
   "id": "psych-fmri",
   "term": "fMRI (functional magnetic resonance imaging)",
   "def": "A scan that follows changes in blood oxygen in the brain. It shows well *where* activity changes, but slowly.",
   "codex": "psych-measuring-the-mind"
  },
  {
   "id": "psych-reverse-inference",
   "term": "Reverse inference",
   "def": "Reasoning backward from an active brain area to a thought or feeling. It’s risky, because most areas take part in many tasks.",
   "codex": "psych-measuring-the-mind"
  },
  {
   "id": "psych-neuron",
   "term": "Neuron",
   "def": "A nerve cell. It receives signals, adds them up, and passes its own signal on to other cells.",
   "codex": "psych-how-neurons-work"
  },
  {
   "id": "psych-action-potential",
   "term": "Action potential",
   "def": "The short electrical signal that travels along a neuron’s axon. It either happens fully or doesn’t happen.",
   "codex": "psych-how-neurons-work"
  },
  {
   "id": "psych-myelin",
   "term": "Myelin",
   "def": "A fatty cover around many axons that makes signals travel much faster.",
   "codex": "psych-how-neurons-work"
  },
  {
   "id": "psych-synapse",
   "term": "Synapse",
   "def": "The place where one neuron passes a signal to another cell, usually with chemicals across a tiny gap.",
   "codex": "psych-how-neurons-work"
  },
  {
   "id": "psych-neurotransmitter",
   "term": "Neurotransmitter",
   "def": "A chemical that carries a signal from a neuron to the next cell across a synapse.",
   "codex": "psych-how-neurons-work"
  },
  {
   "id": "psych-cerebral-cortex",
   "term": "Cerebral cortex",
   "def": "The folded outer layer of the brain, only a few millimeters thick, which takes part in perceiving, moving, speaking and thinking.",
   "codex": "psych-map-of-the-brain"
  },
  {
   "id": "psych-hippocampus",
   "term": "Hippocampus",
   "def": "A curved structure deep in each side of the brain that’s needed to form lasting memories of facts and events.",
   "codex": "psych-map-of-the-brain"
  },
  {
   "id": "psych-amygdala",
   "term": "Amygdala",
   "def": "A small group of nerve cells deep in each side of the brain that helps to notice what matters, including danger.",
   "codex": "psych-map-of-the-brain"
  },
  {
   "id": "psych-plasticity",
   "term": "Brain plasticity",
   "def": "The brain’s ability to change with experience, learning or injury.",
   "codex": "psych-map-of-the-brain"
  },
  {
   "id": "psych-reflex",
   "term": "Reflex",
   "def": "A fast, automatic response, often handled by the spinal cord before the brain has finished processing the event.",
   "codex": "psych-hormones-and-behavior"
  },
  {
   "id": "psych-hormone",
   "term": "Hormone",
   "def": "A chemical message that a gland or another organ releases into the blood. It acts on cells that have a matching receptor.",
   "codex": "psych-hormones-and-behavior"
  },
  {
   "id": "psych-gene",
   "term": "Gene",
   "def": "A stretch of DNA with instructions for the body, usually for making a protein. People have about 20,000 genes of this kind.",
   "codex": "psych-genes-and-twins"
  },
  {
   "id": "psych-polygenic-trait",
   "term": "Polygenic trait",
   "def": "A trait that is influenced by very many genetic variants, each with a tiny effect, together with the surroundings.",
   "codex": "psych-genes-and-twins"
  },
  {
   "id": "psych-twin-study",
   "term": "Twin study",
   "def": "Research that compares how alike identical and fraternal twins are, to estimate how much of the differences in a group goes with genetic differences.",
   "codex": "psych-genes-and-twins"
  },
  {
   "id": "psych-heritability",
   "term": "Heritability",
   "def": "The share of the differences in a trait, within one group at one time, that goes with genetic differences. It says nothing about one person.",
   "codex": "psych-genes-and-twins"
  },
  {
   "id": "psych-epigenetics",
   "term": "Epigenetics",
   "def": "The study of chemical marks and other changes that help to switch genes on or off without changing the DNA letters.",
   "codex": "psych-genes-and-twins"
  },
  {
   "id": "psych-circadian-rhythm",
   "term": "Circadian rhythm",
   "def": "A daily rhythm of the body, such as sleepiness or temperature, that runs for about 24 hours and is set mainly by light.",
   "codex": "psych-night-of-sleep"
  },
  {
   "id": "psych-sleep-pressure",
   "term": "Sleep pressure",
   "def": "The need for sleep, which grows while you’re awake and falls while you sleep.",
   "codex": "psych-night-of-sleep"
  },
  {
   "id": "psych-rem-sleep",
   "term": "REM sleep",
   "def": "A part of sleep with rapid eye movements, a very active brain and relaxed muscles. Many vivid dreams come from it.",
   "codex": "psych-night-of-sleep"
  },
  {
   "id": "psych-deep-sleep",
   "term": "Deep sleep",
   "def": "The part of non-REM sleep with large, slow brain waves, also called N3 or slow-wave sleep. It’s hard to wake someone from it.",
   "codex": "psych-night-of-sleep"
  },
  {
   "id": "psych-lucid-dream",
   "term": "Lucid dream",
   "def": "A dream in which the dreamer knows that it is a dream.",
   "codex": "psych-night-of-sleep"
  },
  {
   "id": "psych-transduction",
   "term": "Transduction",
   "def": "Turning something from the world, such as light, sound or pressure, into a signal that nerve cells can use.",
   "codex": "psych-seeing-and-hearing"
  },
  {
   "id": "psych-retina",
   "term": "Retina",
   "def": "The thin layer at the back of the eye where cells catch light and turn it into nerve signals.",
   "codex": "psych-seeing-and-hearing"
  },
  {
   "id": "psych-rod-cell",
   "term": "Rod cell",
   "def": "A light-sensitive cell in the retina that works in dim light and gives no color.",
   "codex": "psych-seeing-and-hearing"
  },
  {
   "id": "psych-cochlea",
   "term": "Cochlea",
   "def": "The snail-shaped, fluid-filled part of the inner ear where sound vibrations become nerve signals.",
   "codex": "psych-seeing-and-hearing"
  },
  {
   "id": "psych-hair-cell",
   "term": "Hair cell",
   "def": "A sensory cell in the inner ear with tiny bristles. When they bend, the cell sends a signal. In people, lost ones don’t grow back.",
   "codex": "psych-seeing-and-hearing"
  },
  {
   "id": "psych-proprioception",
   "term": "Proprioception",
   "def": "The sense of where your body parts are and how they move, from sensors in muscles, tendons and joints."
  },
  {
   "id": "psych-nociception",
   "term": "Nociception",
   "def": "The work of nerve cells that detect possible harm to the body and pass on a signal. It isn’t the same as feeling pain.",
   "codex": "psych-pain-and-nociception"
  },
  {
   "id": "psych-olfactory-receptor",
   "term": "Smell receptor",
   "def": "A protein on cells high in the nose that certain smell molecules fit. People have about 400 working types."
  },
  {
   "id": "psych-blind-spot",
   "term": "Blind spot",
   "def": "The small area of each eye’s view with no light-sensitive cells, because the optic nerve leaves the eye there.",
   "codex": "psych-perception-as-inference"
  },
  {
   "id": "psych-perceptual-inference",
   "term": "Perceptual inference",
   "def": "The idea that the brain combines signals from the senses with what it expects, to reach a best estimate of the world.",
   "codex": "psych-perception-as-inference"
  },
  {
   "id": "psych-inattentional-blindness",
   "term": "Inattentional blindness",
   "def": "Not noticing something in plain view because your attention is on something else.",
   "codex": "psych-perception-as-inference"
  },
  {
   "id": "psych-psychoactive-substance",
   "term": "Psychoactive substance",
   "def": "A substance that changes how the brain works, and so mood, thinking, perception or behavior. Caffeine is one.",
   "codex": "psych-substances-and-dependence"
  },
  {
   "id": "psych-tolerance",
   "term": "Tolerance",
   "def": "When the nervous system has adapted to a substance, so that the same amount has less effect than before.",
   "codex": "psych-substances-and-dependence"
  },
  {
   "id": "psych-withdrawal",
   "term": "Withdrawal",
   "def": "What the body goes through when a substance that it has adapted to is reduced or missing.",
   "codex": "psych-substances-and-dependence"
  },
  {
   "id": "psych-dependence",
   "term": "Dependence",
   "def": "A word with two uses: the body has adapted to a substance, or, in health care, a person has lost control over using it.",
   "codex": "psych-substances-and-dependence"
  }
 ],
 "bank": [
  {
   "id": "e2u25-q01",
   "lesson": "e2u25-l1",
   "level": 1,
   "q": "What does psychology study?",
   "options": [
    {
     "t": "Mental illness and its treatment only",
     "why": "Mental illness is one part of psychology. It also studies seeing, learning, deciding, friendship and more."
    },
    {
     "t": "The mind and behavior",
     "ok": true,
     "why": "Behavior can be observed. Psychologists study the mind through the traces that it leaves in behavior."
    },
    {
     "t": "How whole societies are organized",
     "why": "A question about whole societies is closer to sociology."
    },
    {
     "t": "The cells and chemicals of the brain",
     "why": "Cells and chemicals are mostly a topic for neuroscience, which is a close neighbor of psychology."
    }
   ]
  },
  {
   "id": "e2u25-q02",
   "lesson": "e2u25-l1",
   "level": 1,
   "q": "Which of these is a mental process?",
   "options": [
    {
     "t": "Writing a shopping list",
     "why": "Other people can see you write the list, so it’s behavior."
    },
    {
     "t": "Laughing at a joke",
     "why": "Other people can see and hear you laugh. Only finding the joke funny is a mental process."
    },
    {
     "t": "Expecting bad news",
     "ok": true,
     "why": "A person expects something inside their own mind. Others can only infer it."
    },
    {
     "t": "Answering after two seconds",
     "why": "Anyone with a clock can measure the two seconds, so this is behavior."
    }
   ]
  },
  {
   "id": "e2u25-q03",
   "lesson": "e2u25-l1",
   "level": 2,
   "q": "Students with a word on the tip of their tongue often guessed its first letter correctly. What does this suggest?",
   "options": [
    {
     "t": "Memory for a word can be there in part.",
     "ok": true,
     "why": "The students had some of the word’s sound without having the whole word."
    },
    {
     "t": "The students were hiding the answer from the researchers.",
     "why": "The study gives no sign of that. The students were asked to guess, and they did."
    },
    {
     "t": "First letters can be guessed by luck most of the time.",
     "why": "There are so many letters that luck alone would rarely be right. The students did better than that."
    },
    {
     "t": "The feeling exists only in English.",
     "why": "Studies have also found the feeling in speakers of other languages and in deaf signers."
    }
   ]
  },
  {
   "id": "e2u25-q04",
   "lesson": "e2u25-l1",
   "level": 2,
   "q": "Which question about shopping belongs most clearly to **sociology**?",
   "options": [
    {
     "t": "Do people remember prices that end in 9 less well?",
     "why": "This question is about how a person remembers prices, so it’s psychology."
    },
    {
     "t": "What happens in the brain when a shopper sees a favorite snack?",
     "why": "This question looks at the brain, so it’s neuroscience."
    },
    {
     "t": "Does a hungry shopper decide faster?",
     "why": "This question is about how a person decides, so it’s psychology."
    },
    {
     "t": "Why do small shops close in some neighborhoods and not in others?",
     "ok": true,
     "why": "This question compares neighborhoods and the conditions there, not single people."
    }
   ]
  },
  {
   "id": "e2u25-q05",
   "lesson": "e2u25-l1",
   "level": 3,
   "q": "In the 1940s, Fitts and Jones studied mistakes that pilots made with cockpit controls. In a clinic, many patients take pills at the wrong time, and the two bottles look alike. What would a psychologist who thinks like them do first?",
   "options": [
    {
     "t": "Give a talk about how important it is to be careful with medicine",
     "why": "A talk treats the patients as the problem. The bottles would still look alike afterward."
    },
    {
     "t": "Test which patients have a poor memory, and watch them more closely",
     "why": "Many different people make this error, so look at what they share. They all have the same two bottles."
    },
    {
     "t": "Make the bottles easy to tell apart, and count the mistakes again",
     "ok": true,
     "why": "When many people make the same mistake, change the situation and check if it helps."
    },
    {
     "t": "Accept the mistakes, because people are different",
     "why": "People are different, but this error has a pattern that can be tested."
    }
   ]
  },
  {
   "id": "e2u25-q06",
   "lesson": "e2u25-l1",
   "level": 3,
   "q": "After an election, Dmitri says: “I knew she would win.” A week before, he told friends that it could go either way. What’s the best explanation?",
   "options": [
    {
     "t": "He’s lying to look clever.",
     "why": "He could be lying, but hindsight bias also happens to people who are completely sincere."
    },
    {
     "t": "The result changed how he remembers his own guess.",
     "ok": true,
     "why": "This is hindsight bias. In a 1970s study, people also remembered giving higher chances to what later happened."
    },
    {
     "t": "He has a word on the tip of his tongue.",
     "why": "That feeling is about a word that won’t come to you. Dmitri is remembering a prediction."
    },
    {
     "t": "His first answer was wrong, and so memory corrected it.",
     "why": "“It could go either way” may have been the right answer at the time. It isn’t wrong just because she won."
    }
   ]
  },
  {
   "id": "e2u25-q07",
   "lesson": "e2u25-l2",
   "level": 1,
   "q": "What is introspection?",
   "options": [
    {
     "t": "Observing and describing your own experience",
     "ok": true,
     "why": "Wundt’s trained observers described their own experience like this in short, controlled experiments."
    },
    {
     "t": "Looking into the brain with a scanner",
     "why": "Introspection doesn’t need a machine. Brain scans came about a century later."
    },
    {
     "t": "Studying only the behavior that other people can observe",
     "why": "This describes behaviorism, which was partly a reaction against introspection."
    },
    {
     "t": "Finding the hidden meaning of a dream",
     "why": "Looking for the hidden meaning of a dream belongs to Freud’s psychoanalysis."
    }
   ]
  },
  {
   "id": "e2u25-q08",
   "lesson": "e2u25-l2",
   "level": 1,
   "q": "What did John B. Watson argue in 1913?",
   "options": [
    {
     "t": "That dreams show the hidden wishes that nobody wants to admit",
     "why": "It was Freud who saw hidden wishes in dreams."
    },
    {
     "t": "That psychology should study behavior that can be observed",
     "ok": true,
     "why": "Watson’s approach became known as behaviorism."
    },
    {
     "t": "That the mind works by handling information",
     "why": "This idea belongs to cognitive psychology, from the 1950s."
    },
    {
     "t": "That psychology should begin with Filipino ideas",
     "why": "Virgilio Enriquez worked on this in the 1970s."
    }
   ]
  },
  {
   "id": "e2u25-q09",
   "lesson": "e2u25-l2",
   "level": 2,
   "q": "A museum sign says: “Psychology was invented in Germany in 1879.” Which change makes it more exact?",
   "options": [
    {
     "t": "“Psychology was invented in Vienna by Sigmund Freud.”",
     "why": "Freud founded psychoanalysis, and laboratories existed before he was famous."
    },
    {
     "t": "“Psychology was invented by the ancient Greeks, and Germany only copied it much later.”",
     "why": "This sign would only replace one birthplace with another. People in several traditions asked about the mind."
    },
    {
     "t": "“Around 1879, a university laboratory for psychology began its research in Leipzig.”",
     "ok": true,
     "why": "This sign says what began in Leipzig and leaves room for older work in other places."
    },
    {
     "t": "“Nobody knows when or where any psychology laboratory was opened.”",
     "why": "The dates of several laboratories are well known."
    }
   ]
  },
  {
   "id": "e2u25-q10",
   "lesson": "e2u25-l2",
   "level": 2,
   "q": "A researcher says: “People slow down when the word is unexpected. So they must have been predicting the next word.” Which approach is this?",
   "options": [
    {
     "t": "Behaviorism",
     "why": "A strict behaviorist would report the slower time and not speak of predicting."
    },
    {
     "t": "Psychoanalysis",
     "why": "The researcher doesn’t speak of a hidden wish, and the idea can be tested."
    },
    {
     "t": "Introspection in the style of Wundt",
     "why": "The people in the study didn’t describe their own experience. The researcher measured time."
    },
    {
     "t": "Cognitive psychology",
     "ok": true,
     "why": "The researcher uses behavior (the slower time) to test an idea about a mental process."
    }
   ]
  },
  {
   "id": "e2u25-q11",
   "lesson": "e2u25-l2",
   "level": 3,
   "q": "Someone explains every late arrival as a secret wish. If you come early, that’s “hiding the wish”. What’s the main problem with this theory?",
   "options": [
    {
     "t": "It was first published a long time ago.",
     "why": "A theory isn’t wrong just because it’s old."
    },
    {
     "t": "It fits every possible result, so nothing could show that it’s wrong.",
     "ok": true,
     "why": "If every result fits, no result can count against the theory. People often criticized some of Freud’s claims for this."
    },
    {
     "t": "It speaks about wishes, and wishes don’t exist.",
     "why": "People do have wishes. The problem is how this theory uses them."
    },
    {
     "t": "It was tested with too many people.",
     "why": "In this form, the theory can’t be tested at all."
    }
   ]
  },
  {
   "id": "e2u25-q12",
   "lesson": "e2u25-l2",
   "level": 3,
   "q": "A team translates a US questionnaire about “self-esteem” and uses it in a village where people describe themselves mainly through family ties. What would the Filipino psychologist Virgilio Enriquez probably say?",
   "options": [
    {
     "t": "Start by asking how people there speak about a person, and build the questions from that.",
     "ok": true,
     "why": "Indigenous psychology begins with people’s own ideas and language."
    },
    {
     "t": "The questionnaire will work, because the self is described in the same way everywhere.",
     "why": "Enriquez questioned this very assumption."
    },
    {
     "t": "Don’t do any research in villages.",
     "why": "Enriquez didn’t want less research. He wanted research that fits people’s lives."
    },
    {
     "t": "Use a brain scanner instead, because scans don’t need any words at all.",
     "why": "Even with a scanner, somebody would have to decide what to ask and what the scan means."
    }
   ]
  },
  {
   "id": "e2u25-q13",
   "lesson": "e2u25-l3",
   "level": 1,
   "q": "What does an fMRI scan record?",
   "options": [
    {
     "t": "The words that a person is thinking",
     "why": "No scan records thoughts as words."
    },
    {
     "t": "Changes in blood oxygen in the brain",
     "ok": true,
     "why": "Active areas of the brain get more fresh blood, and the scanner picks up the change."
    },
    {
     "t": "The electrical signals of single nerve cells",
     "why": "fMRI doesn’t record electrical signals. EEG does, for large groups of cells."
    },
    {
     "t": "The time between a signal and an answer",
     "why": "The time between a signal and an answer is a reaction time. You only need a clock to measure it."
    }
   ]
  },
  {
   "id": "e2u25-q14",
   "lesson": "e2u25-l3",
   "level": 1,
   "q": "What’s the Stroop effect?",
   "options": [
    {
     "t": "Naming an ink color takes longer when the word names a different color.",
     "ok": true,
     "why": "Reading starts by itself and gets in the way of naming the color."
    },
    {
     "t": "People remember colored words much better than words in black ink.",
     "why": "The Stroop effect is about speed and interference. It isn’t about memory for color."
    },
    {
     "t": "People react faster to a sound than to a light.",
     "why": "The Stroop effect doesn’t compare sounds and lights. That’s a different question about reaction times."
    },
    {
     "t": "People say that they’re faster than they are.",
     "why": "The Stroop effect was measured with a clock. Nobody had to say in a questionnaire how fast they were."
    }
   ]
  },
  {
   "id": "e2u25-q15",
   "lesson": "e2u25-l3",
   "level": 2,
   "q": "A team wants to know whether people react to a rude word within a fifth of a second. Which tool fits best?",
   "options": [
    {
     "t": "fMRI",
     "why": "The change in the blood is strongest only about five seconds later, so fMRI is too slow for this."
    },
    {
     "t": "EEG",
     "ok": true,
     "why": "EEG shows when something happens, to a few thousandths of a second."
    },
    {
     "t": "A questionnaire about rude words",
     "why": "People can’t report what happened inside them in a fifth of a second."
    },
    {
     "t": "An interview a week later",
     "why": "An interview would show opinions and memories, not a fast reaction."
    }
   ]
  },
  {
   "id": "e2u25-q16",
   "lesson": "e2u25-l3",
   "level": 2,
   "q": "A report about a man’s brain scan says: “The area was active, and it’s active in anger. So he was angry.” What’s wrong here?",
   "options": [
    {
     "t": "The scanner was probably broken.",
     "why": "The scanner may have worked well. The weak part is the conclusion that somebody drew from the signal."
    },
    {
     "t": "Anger never changes anything in the brain.",
     "why": "Anger does change things in the brain, but other things change the same areas."
    },
    {
     "t": "Brain areas can only be studied in fish.",
     "why": "Brain scans of people are common in research."
    },
    {
     "t": "The same area takes part in other things too.",
     "ok": true,
     "why": "This mistake is called reverse inference. Somebody sees an active area and concludes that the person had one certain feeling."
    }
   ]
  },
  {
   "id": "e2u25-q17",
   "lesson": "e2u25-l3",
   "level": 3,
   "q": "A study with 22 people reports a brain pattern that goes with being generous. What should you want to see before you believe it?",
   "options": [
    {
     "t": "A prettier picture with stronger colors",
     "why": "The researchers choose the colors, so a prettier picture adds no evidence."
    },
    {
     "t": "A famous university in the list of authors",
     "why": "A famous name can’t replace a test with more people."
    },
    {
     "t": "The same result in a new and much larger group",
     "ok": true,
     "why": "Links between brain differences and traits are small, so you need thousands of people to find them reliably."
    },
    {
     "t": "A second report about the same 22 people, written by the same team",
     "why": "The same 22 people can’t show whether the pattern holds for others."
    }
   ]
  },
  {
   "id": "e2u25-q18",
   "lesson": "e2u25-l3",
   "level": 3,
   "q": "A questionnaire about worry is translated. In the new country, people score much lower. What’s the best first step?",
   "options": [
    {
     "t": "Check whether the questions and the scale mean the same thing to people there.",
     "ok": true,
     "why": "The lower scores may come from the words or from answering habits. They don’t have to mean that people worry less."
    },
    {
     "t": "Conclude that people in the new country worry less than people anywhere else.",
     "why": "This may be true, but first you have to check whether the questionnaire works there."
    },
    {
     "t": "Add 10 points to every score so that the countries look equal.",
     "why": "If you added points, you’d be inventing a result."
    },
    {
     "t": "Stop asking people, because their answers are never useful, and use only scanners from now on.",
     "why": "People’s answers are useful when the questions have been tested. A scanner can’t report worry."
    }
   ]
  },
  {
   "id": "e2u25-q19",
   "lesson": "e2u25-l4",
   "level": 1,
   "q": "Which part of a neuron carries its signal away, sometimes over a long distance?",
   "options": [
    {
     "t": "The dendrites",
     "why": "Dendrites receive messages from other cells."
    },
    {
     "t": "The receptor",
     "why": "A receptor is a small part that a neurotransmitter fits into."
    },
    {
     "t": "The axon",
     "ok": true,
     "why": "Some axons reach all the way from the lower back to the toes."
    },
    {
     "t": "The synapse",
     "why": "A synapse is the meeting place between two cells."
    }
   ]
  },
  {
   "id": "e2u25-q20",
   "lesson": "e2u25-l4",
   "level": 1,
   "q": "What’s a neurotransmitter?",
   "options": [
    {
     "t": "A chemical that carries a message from one cell to the next",
     "ok": true,
     "why": "A neurotransmitter is released into the gap and fits into receptors on the next cell."
    },
    {
     "t": "A fatty cover that makes signals in the axon travel much faster",
     "why": "The fatty cover around the axon is called myelin."
    },
    {
     "t": "A machine that records signals at the head",
     "why": "An EEG device records signals at the head."
    },
    {
     "t": "A cell that feeds and protects neurons",
     "why": "The cells that feed and protect neurons are called glia."
    }
   ]
  },
  {
   "id": "e2u25-q21",
   "lesson": "e2u25-l4",
   "level": 2,
   "q": "A poison blocks the receptors on a muscle. The nerve still fires. What happens?",
   "options": [
    {
     "t": "The muscle moves more strongly than before.",
     "why": "The message can’t be received, so the muscle doesn’t get a stronger order."
    },
    {
     "t": "The muscle doesn’t get the message.",
     "ok": true,
     "why": "The nerve releases its messenger, but the messenger finds no free receptor. It’s like a key when the lock is blocked."
    },
    {
     "t": "The nerve signal turns around in the axon and runs back to the brain.",
     "why": "Signals don’t bounce back at the synapse."
    },
    {
     "t": "Nothing changes, because nerves work with electricity only.",
     "why": "Between a nerve and a muscle, a chemical carries the message."
    }
   ]
  },
  {
   "id": "e2u25-q22",
   "lesson": "e2u25-l4",
   "level": 2,
   "q": "Why does damage to myelin cause problems with moving or seeing?",
   "options": [
    {
     "t": "Neurons then produce too many new cells.",
     "why": "Myelin has nothing to do with making new neurons."
    },
    {
     "t": "The dendrites close.",
     "why": "Myelin is around the axon, not around the dendrites."
    },
    {
     "t": "The brain runs out of serotonin.",
     "why": "Serotonin is a messenger. Myelin is the cover of the axon, so damage to it doesn’t use up serotonin."
    },
    {
     "t": "Signals slow down or get lost on the way.",
     "ok": true,
     "why": "Signals can travel fast and dependably only when the myelin is healthy."
    }
   ]
  },
  {
   "id": "e2u25-q23",
   "lesson": "e2u25-l4",
   "level": 3,
   "q": "A video says: “Do this and get a dopamine hit. Dopamine is pleasure.” What’s the most careful reply?",
   "options": [
    {
     "t": "Dopamine has nothing at all to do with rewards.",
     "why": "Dopamine does take part in wanting and in learning from results."
    },
    {
     "t": "Dopamine takes part in movement, wanting and learning, so “pleasure” is far too narrow.",
     "ok": true,
     "why": "One messenger has many jobs, depending on the place and the receptor."
    },
    {
     "t": "That’s right, and people who move slowly simply haven’t had enough pleasure in their lives.",
     "why": "Dopamine does matter for movement, but that doesn’t mean that movement is a kind of pleasure."
    },
    {
     "t": "It should say serotonin instead, because serotonin is the real pleasure chemical.",
     "why": "This reply only repeats the same mistake with another chemical."
    }
   ]
  },
  {
   "id": "e2u25-q24",
   "lesson": "e2u25-l4",
   "level": 3,
   "q": "Lucía takes a medicine for depression. It helps her. She reads that “the serotonin theory was wrong” and wonders what that means for her. Which answer fits the evidence?",
   "options": [
    {
     "t": "The medicine can’t work, because the theory was wrong.",
     "why": "A treatment can help even when the first explanation was too simple. Trials test whether it helps."
    },
    {
     "t": "Her depression wasn’t real.",
     "why": "The debate is about the causes of depression. Nobody in it says that depression isn’t real."
    },
    {
     "t": "How it works and whether it helps are separate questions, and her doctor can discuss both.",
     "ok": true,
     "why": "The theory can be too simple while the medicine still helps. She shouldn’t change a medicine because of a headline."
    },
    {
     "t": "A research review proved that serotonin has no role in the body, so she can safely ignore everything about it.",
     "why": "Serotonin has many jobs in the body. The research was only about one explanation of depression."
    }
   ]
  },
  {
   "id": "e2u25-q25",
   "lesson": "e2u25-l5",
   "level": 1,
   "q": "Which lobe, at the very back of the brain, handles most of seeing?",
   "options": [
    {
     "t": "The frontal lobe",
     "why": "The frontal lobe is behind the forehead. It helps with planning, speaking and starting movements."
    },
    {
     "t": "The temporal lobe",
     "why": "The temporal lobe is at the side of the brain, near the ears."
    },
    {
     "t": "The occipital lobe",
     "ok": true,
     "why": "Your eyes are at the front, but the back of the brain handles most of what they see."
    },
    {
     "t": "The parietal lobe",
     "why": "The parietal lobe is near the top. It helps with touch and with the position of your body."
    }
   ]
  },
  {
   "id": "e2u25-q26",
   "lesson": "e2u25-l5",
   "level": 1,
   "q": "What’s the hippocampus needed for?",
   "options": [
    {
     "t": "Moving smoothly and keeping your balance",
     "why": "Smooth movement and balance are mostly work for the cerebellum."
    },
    {
     "t": "Forming new lasting memories of facts and events",
     "ok": true,
     "why": "Henry Molaison’s case showed this clearly. After his operation, he couldn’t form new lasting memories of events."
    },
    {
     "t": "Breathing and keeping the heart beating",
     "why": "The brainstem keeps you breathing and your heart beating."
    },
    {
     "t": "Moving the left hand",
     "why": "Movements of the left hand start in the right frontal lobe."
    }
   ]
  },
  {
   "id": "e2u25-q27",
   "lesson": "e2u25-l5",
   "level": 2,
   "q": "After a stroke, Tomás can’t move his right arm well. Where is the damage most likely?",
   "options": [
    {
     "t": "In the left half of the brain",
     "ok": true,
     "why": "The wiring crosses over, so the left half of the brain moves the right side of the body."
    },
    {
     "t": "In the right half of the brain, on the same side as the arm",
     "why": "The wiring to the body crosses over to the other side."
    },
    {
     "t": "In the occipital lobe",
     "why": "Damage in the occipital lobe would affect his sight, not his arm."
    },
    {
     "t": "In the amygdala",
     "why": "The amygdala helps us notice what matters. It doesn’t move arms."
    }
   ]
  },
  {
   "id": "e2u25-q28",
   "lesson": "e2u25-l5",
   "level": 2,
   "q": "A woman with a brain injury can’t say what she did yesterday. But each day she’s better at a new card trick. Which case is this like?",
   "options": [
    {
     "t": "Phineas Gage",
     "why": "Phineas Gage is known for changes in his behavior after damage at the front of the brain."
    },
    {
     "t": "Louis Leborgne",
     "why": "Louis Leborgne could hardly speak, so his case is about language."
    },
    {
     "t": "The people who read braille",
     "why": "The people who read braille showed that the visual area can take on new work."
    },
    {
     "t": "Henry Molaison",
     "ok": true,
     "why": "Henry Molaison got better at tracing a star in a mirror, although he didn’t remember practicing it."
    }
   ]
  },
  {
   "id": "e2u25-q29",
   "lesson": "e2u25-l5",
   "level": 3,
   "q": "A headline says: “Scientists find the brain’s music center.” In the study, one area was more active for music than for speech. What’s the best comment?",
   "options": [
    {
     "t": "It’s true, since every skill has exactly one center.",
     "why": "Brain areas do specialize, but each skill needs several of them."
    },
    {
     "t": "The area may be important for music, but it’s probably part of a network.",
     "ok": true,
     "why": "The study made one comparison and found a difference. It didn’t show that music has a single home in the brain."
    },
    {
     "t": "It must be false, because brain areas don’t differ in what they do at all.",
     "why": "Brain areas do differ in what they do. The lobes, for example, help with different things."
    },
    {
     "t": "The study is useless, because music can’t be studied with a scanner.",
     "why": "You can study music with a scanner. The problem is the headline, not the topic."
    }
   ]
  },
  {
   "id": "e2u25-q30",
   "lesson": "e2u25-l5",
   "level": 3,
   "q": "Phineas Gage is famous for how his behavior changed after a brain injury. What does his later life add to that story?",
   "options": [
    {
     "t": "That the accident never happened",
     "why": "The accident did happen, in 1848, and doctors wrote about it at the time."
    },
    {
     "t": "That damage to the frontal lobe has no effect on how people behave",
     "why": "Gage’s behavior did change, at least for some time."
    },
    {
     "t": "That people with brain injuries can recover more than a short version tells",
     "ok": true,
     "why": "Gage worked as a coach driver for years. That doesn’t fit the picture of a man who could never work again."
    },
    {
     "t": "That a person’s character is kept in one small spot of the brain",
     "why": "People often use Gage’s case for this claim, but his case can’t show it."
    }
   ]
  },
  {
   "id": "e2u25-q31",
   "lesson": "e2u25-l6",
   "level": 1,
   "q": "How does a hormone reach the cells that it acts on?",
   "options": [
    {
     "t": "Along the axon of one single neuron",
     "why": "A nerve signal travels along an axon. Hormones take a different way."
    },
    {
     "t": "Through the blood",
     "ok": true,
     "why": "The blood carries a hormone past almost all cells, and the ones with the right receptor react."
    },
    {
     "t": "Through the air in the lungs",
     "why": "Hormones are released inside the body, into the blood."
    },
    {
     "t": "Only through the spinal cord",
     "why": "The spinal cord carries nerve signals."
    }
   ]
  },
  {
   "id": "e2u25-q32",
   "lesson": "e2u25-l6",
   "level": 1,
   "q": "What’s a reflex?",
   "options": [
    {
     "t": "A slow change caused by a gland",
     "why": "Changes through glands use hormones. A reflex uses nerves."
    },
    {
     "t": "A movement that you plan carefully",
     "why": "A movement that you plan starts in the brain, and it isn’t automatic."
    },
    {
     "t": "A feeling that comes back each day at the same hour",
     "why": "Something that comes back at the same hour each day sounds more like a daily rhythm."
    },
    {
     "t": "A fast, automatic response",
     "ok": true,
     "why": "The spinal cord can start a reflex before you feel anything."
    }
   ]
  },
  {
   "id": "e2u25-q33",
   "lesson": "e2u25-l6",
   "level": 2,
   "q": "Why does the heart still beat fast some minutes after a fright, when the danger is long gone?",
   "options": [
    {
     "t": "Adrenaline is still in the blood.",
     "ok": true,
     "why": "Adrenaline is a hormone, and hormones fade more slowly than nerve signals."
    },
    {
     "t": "The reflex in the spinal cord goes on for several minutes.",
     "why": "A reflex is over in a moment, so it can’t explain several minutes."
    },
    {
     "t": "The pancreas needs time to calm down.",
     "why": "The pancreas mainly helps with digestion and blood sugar."
    },
    {
     "t": "The heart has no nerves, so it can’t get the news.",
     "why": "The heart does have nerves. It gets signals from both sides of the automatic branch."
    }
   ]
  },
  {
   "id": "e2u25-q34",
   "lesson": "e2u25-l6",
   "level": 2,
   "q": "Which example shows negative feedback?",
   "options": [
    {
     "t": "A person gets bad news and feels sad.",
     "why": "“Negative” doesn’t mean unpleasant here. In this example, there’s no loop that keeps a level steady."
    },
    {
     "t": "A signal crosses a synapse and makes the next neuron fire.",
     "why": "The signal goes only one way, and nothing turns it down."
    },
    {
     "t": "Enough hormone is in the blood, so the brain asks for less.",
     "ok": true,
     "why": "The result of the process turns the process down. A thermostat works in the same way."
    },
    {
     "t": "More hormone leads to more and more hormone, without any end.",
     "why": "This process would push itself up more and more. In negative feedback, the opposite happens."
    }
   ]
  },
  {
   "id": "e2u25-q35",
   "lesson": "e2u25-l6",
   "level": 3,
   "q": "In a Zurich study, women got testosterone or a placebo and then made money offers to a partner. Why was it a good idea to ask what they *believed* they had received?",
   "options": [
    {
     "t": "To find out who had told a lie about the dose",
     "why": "The researchers didn’t want to test anybody’s honesty."
    },
    {
     "t": "To see if the belief alone changes behavior",
     "ok": true,
     "why": "The belief did change behavior. People who believed that they’d gotten the hormone made less fair offers, whatever they had received."
    },
    {
     "t": "Because a belief can change the amount of testosterone in the dose",
     "why": "A belief can’t change what’s in the dose. It can change how a person acts."
    },
    {
     "t": "Because the researchers had forgotten who received which dose",
     "why": "Researchers keep an exact list in such studies. They asked about the belief on purpose."
    }
   ]
  },
  {
   "id": "e2u25-q36",
   "lesson": "e2u25-l6",
   "level": 3,
   "q": "Ana has felt tired and low for months. A website says: “It’s all in your head.” What’s a fairer answer?",
   "options": [
    {
     "t": "The website is right, because feelings have nothing to do with the body.",
     "why": "Feelings do have to do with the body. Hormones and nerves can affect mood and energy."
    },
    {
     "t": "She certainly has a thyroid problem and should treat it herself.",
     "why": "Nobody can know that from two feelings. A doctor has to check it, and she shouldn’t treat herself."
    },
    {
     "t": "She only needs more oxytocin, which any good friend can give her.",
     "why": "No single hormone explains a feeling, and time with a friend isn’t a treatment."
    },
    {
     "t": "There can be several causes, some in the body, and a doctor can check.",
     "ok": true,
     "why": "Ana has felt like this for months, which is a long time. She has a good reason to ask for help."
    }
   ]
  },
  {
   "id": "e2u25-q37",
   "lesson": "e2u25-l7",
   "level": 1,
   "q": "What makes identical twins useful for research on genes?",
   "options": [
    {
     "t": "They always grow up in different homes, so their surroundings can’t matter.",
     "why": "Most identical twins grow up together. Pairs raised apart are rare."
    },
    {
     "t": "They share almost all of their DNA, and fraternal twins share less.",
     "ok": true,
     "why": "Researchers compare the two kinds of twins, and the method works because of this difference in shared DNA."
    },
    {
     "t": "They have exactly the same experiences all through life.",
     "why": "Even twins in one home have different friends, illnesses and luck."
    },
    {
     "t": "They’re more intelligent than other people, so they follow instructions better.",
     "why": "Identical twins aren’t more intelligent than other people, and it wouldn’t help if they were. What helps researchers is their DNA."
    }
   ]
  },
  {
   "id": "e2u25-q38",
   "lesson": "e2u25-l7",
   "level": 1,
   "q": "What is heritability?",
   "options": [
    {
     "t": "The share of one person’s character that comes from the parents",
     "why": "Heritability describes a group. You can’t divide one person’s character in this way."
    },
    {
     "t": "The chance that a child will get the same illness as a parent",
     "why": "The chance of getting a parent’s illness is a question about risk in families. Heritability is about differences within a group."
    },
    {
     "t": "The number of genes that people in one family have in common",
     "why": "The number of shared genes tells you how closely people are related. Heritability is about a trait in a group."
    },
    {
     "t": "The share of the differences in a group that goes with genetic differences",
     "ok": true,
     "why": "Heritability is always about the differences in one group at one time."
    }
   ]
  },
  {
   "id": "e2u25-q39",
   "lesson": "e2u25-l7",
   "level": 2,
   "q": "Identical pairs have a likeness of 0.70 in some trait, and fraternal pairs have 0.40. What’s the first estimate of heritability with the simple twin method?",
   "options": [
    {
     "t": "30%",
     "why": "30% is the difference between the two numbers. You still have to double it."
    },
    {
     "t": "60%",
     "ok": true,
     "why": "Find the difference first: 0.70 − 0.40 = 0.30. Doubled, this is 0.60, or 60%."
    },
    {
     "t": "70%",
     "why": "70% is the likeness of identical twins. It includes the effect of their shared home, so you have to compare it with fraternal twins."
    },
    {
     "t": "110%",
     "why": "You added the two numbers. The method takes the difference and then doubles it."
    }
   ]
  },
  {
   "id": "e2u25-q40",
   "lesson": "e2u25-l7",
   "level": 2,
   "q": "In one town, children used to learn swimming in very different ways, and some never did. Now all of them get the same good lessons. If nothing else changes, what should happen to the heritability of swimming skill there?",
   "options": [
    {
     "t": "It goes up, because fewer differences now come from surroundings.",
     "ok": true,
     "why": "When surroundings become equal, the differences that remain come more from genes."
    },
    {
     "t": "It goes down to zero, because genes stop working when lessons are good.",
     "why": "Genes don’t stop working. When everyone gets equal lessons, genes explain more of the differences that remain."
    },
    {
     "t": "It can’t change, because heritability is a fixed fact about a trait.",
     "why": "Heritability depends on the group and its surroundings, so it can change."
    },
    {
     "t": "It becomes 100% for each child, because all of the children get the same lessons.",
     "why": "The number describes a group, not each child. Differences in practice, health and luck also remain."
    }
   ]
  },
  {
   "id": "e2u25-q41",
   "lesson": "e2u25-l7",
   "level": 3,
   "q": "Dmitri reads that reading skill is highly heritable. Children in School A read better than children in School B. He concludes that the children in School A have better genes. What’s the problem?",
   "options": [
    {
     "t": "Reading is learned, so genes can’t have any part in the differences between children.",
     "why": "Genes do have a part in many learned skills. The mistake is about comparing groups."
    },
    {
     "t": "He needs to test more schools. Then the conclusion would be right.",
     "why": "More schools wouldn’t fix the reasoning. The schools could still differ in teaching, books and support."
    },
    {
     "t": "Heritability within a group says nothing about why two groups differ.",
     "ok": true,
     "why": "A high figure inside each school can’t explain the gap between them. The schools may differ in teachers, books, time and support."
    },
    {
     "t": "The number should be doubled before two schools are compared.",
     "why": "You double the difference when you compare two kinds of twins. Doubling doesn’t help with two schools."
    }
   ]
  },
  {
   "id": "e2u25-q42",
   "lesson": "e2u25-l7",
   "level": 3,
   "q": "An ad offers a test for “the anxiety gene”. Which reply fits the research best?",
   "options": [
    {
     "t": "It’s useful, because one gene decides whether a person will be anxious.",
     "why": "Large studies don’t support single genes for anxiety or depression."
    },
    {
     "t": "It’s useless, because worry comes from upbringing and from nothing else.",
     "why": "Twin studies do find a genetic part. It’s spread over a very large number of variants."
    },
    {
     "t": "It’s useful for twins, because they share the gene, and useless for other people.",
     "why": "It doesn’t matter who takes the test. No single gene has a strong effect."
    },
    {
     "t": "Thousands of variants have tiny effects, so one gene tells you almost nothing.",
     "ok": true,
     "why": "In very large samples, the famous “candidate genes” did no better than chance."
    }
   ]
  },
  {
   "id": "e2u25-q43",
   "lesson": "e2u25-l8",
   "level": 1,
   "q": "What does REM stand for, and what is it named after?",
   "options": [
    {
     "t": "Rapid eye movement: the eyes move quickly under the closed eyelids",
     "ok": true,
     "why": "Aserinsky saw these quick eye movements in recordings of his sleeping son."
    },
    {
     "t": "Regular energy mode: the body saves energy and the brain switches off",
     "why": "The brain doesn’t switch off in REM sleep. It’s very active, and the name is about the eyes."
    },
    {
     "t": "Rest and early morning: it happens only in the last hour before waking up",
     "why": "REM periods come several times a night. They’re longer toward morning."
    },
    {
     "t": "Relaxed evening mood: the calm time before a person falls asleep",
     "why": "REM is a kind of sleep. It isn’t the time before sleep."
    }
   ]
  },
  {
   "id": "e2u25-q44",
   "lesson": "e2u25-l8",
   "level": 1,
   "q": "In which part of the night does an adult usually have most of the deep sleep (N3)?",
   "options": [
    {
     "t": "In the last two hours before getting up",
     "why": "The last hours of the night have more REM and light sleep."
    },
    {
     "t": "In equal amounts in every round of the night, from evening until morning",
     "why": "The rounds change during the night. Later ones have little deep sleep or none."
    },
    {
     "t": "In the first half of the night",
     "ok": true,
     "why": "The early rounds of the night have the longest deep sleep."
    },
    {
     "t": "Only during dreams, whenever they happen",
     "why": "Most vivid dreams come from REM sleep, which is a different state from deep sleep."
    }
   ]
  },
  {
   "id": "e2u25-q45",
   "lesson": "e2u25-l8",
   "level": 2,
   "q": "Hana has been awake all night. At 5 a.m. she can hardly keep her eyes open. At 10 a.m. she feels a little better, without any sleep. Why?",
   "options": [
    {
     "t": "Her sleep pressure went back to zero at sunrise.",
     "why": "Only sleep brings the pressure down. Hana hasn’t slept, so it’s higher at ten than at five."
    },
    {
     "t": "Her body no longer needs the sleep that it missed.",
     "why": "Hana still needs the sleep. Her body clock is partly hiding that need."
    },
    {
     "t": "She had REM sleep with her eyes open, so she is rested.",
     "why": "We aren’t told of any sleep. Her body clock explains the change."
    },
    {
     "t": "Her body clock now signals day, although the pressure is still high.",
     "ok": true,
     "why": "Sleep pressure and the body clock work together. The clock lifts her for some hours."
    }
   ]
  },
  {
   "id": "e2u25-q46",
   "lesson": "e2u25-l8",
   "level": 2,
   "q": "In a 2021 study, researchers asked dreaming people questions, and they answered with eye movements. Why did the researchers choose the eyes?",
   "options": [
    {
     "t": "In REM sleep, most muscles are held still, but the eyes can move.",
     "ok": true,
     "why": "The dreamers could answer with agreed eye signals because their eyes could still move."
    },
    {
     "t": "Dreamers can hear only when their eyes are moving quickly from side to side.",
     "why": "The dreamers used their eyes to send answers. They didn’t need them for hearing."
    },
    {
     "t": "Eye movements show the hidden meaning of a dream.",
     "why": "The eye movements were an agreed signal, such as left-right for a number. They don’t show what a dream means."
    },
    {
     "t": "The people were awake and kept their eyes open.",
     "why": "The dreamers’ brain waves and muscle signals showed that they were in REM sleep."
    }
   ]
  },
  {
   "id": "e2u25-q47",
   "lesson": "e2u25-l8",
   "level": 3,
   "q": "A website says: “Sleep cleans your brain. Science has proved it. Buy our pillow for a deeper wash.” What’s the most careful reply?",
   "options": [
    {
     "t": "It’s correct, because a study of mice in 2013 found it, and one study is enough for a fact.",
     "why": "A later study of mice found the opposite. One study can’t settle a question like this."
    },
    {
     "t": "The idea is nonsense, because sleep has no use for the brain at all.",
     "why": "Sleep clearly matters for thinking, mood and memory. Only the idea about cleaning is still open."
    },
    {
     "t": "The cleaning idea is still debated, and nothing here is about the pillow.",
     "ok": true,
     "why": "Studies of mice disagree with each other, and the ad doesn’t mention any test of its pillow."
    },
    {
     "t": "It’s correct for people but not for mice, because people sleep longer at night.",
     "why": "The studies so far were mostly with mice, so we know even less about people."
    }
   ]
  },
  {
   "id": "e2u25-q48",
   "lesson": "e2u25-l8",
   "level": 3,
   "q": "Fatima takes a two-hour nap at 7 p.m. and drinks nothing with caffeine. At 11 p.m. she can’t fall asleep, although her body clock is normal. What’s the best explanation?",
   "options": [
    {
     "t": "Her body clock stopped during the nap, and it needs a week to start again.",
     "why": "The body clock keeps running during sleep, so a nap doesn’t stop it."
    },
    {
     "t": "The nap lowered her sleep pressure.",
     "ok": true,
     "why": "Sleep lowers sleep pressure. Four hours after her nap, the pressure is still low."
    },
    {
     "t": "The nap was REM sleep only, and REM sleep makes people more awake afterward.",
     "why": "A nap can have any kind of sleep, and all of it lowers the pressure."
    },
    {
     "t": "She slept enough, so she’ll need no sleep until the next evening.",
     "why": "The sleep pressure goes on building, so she’ll get sleepy. It will only happen later than usual."
    }
   ]
  },
  {
   "id": "e2u25-q49",
   "lesson": "e2u25-l9",
   "level": 1,
   "q": "Which part of the eye turns light into nerve signals?",
   "options": [
    {
     "t": "The lens, right behind the pupil",
     "why": "The lens focuses the light, but it doesn’t make nerve signals."
    },
    {
     "t": "The cornea at the front of the eye",
     "why": "The cornea is a clear window that bends the light. It doesn’t make nerve signals."
    },
    {
     "t": "The iris, which gives the eye its color",
     "why": "The iris changes the size of the pupil. It doesn’t make nerve signals."
    },
    {
     "t": "The retina at the back",
     "ok": true,
     "why": "The rods and cones in the retina turn light into nerve signals."
    }
   ]
  },
  {
   "id": "e2u25-q50",
   "lesson": "e2u25-l9",
   "level": 1,
   "q": "How does the cochlea separate high sounds from low ones?",
   "options": [
    {
     "t": "Different places on its strip answer best to different pitches.",
     "ok": true,
     "why": "High sounds move the strip near the entrance, and low sounds move it near the far end."
    },
    {
     "t": "High sounds enter the left ear and low sounds enter the right ear.",
     "why": "Both ears take in high and low sounds."
    },
    {
     "t": "The three tiny bones let only one pitch through at a time.",
     "why": "The bones pass on the whole mixture of sounds. The sorting happens later, in the cochlea."
    },
    {
     "t": "It doesn’t. The brain guesses the pitch from how loud the sound is.",
     "why": "How high a sound is and how loud it is are different things, and the cochlea does sort sounds by pitch."
    }
   ]
  },
  {
   "id": "e2u25-q51",
   "lesson": "e2u25-l9",
   "level": 2,
   "q": "Lucía walks from a bright street into a dark movie theater. She sees almost nothing, and after some minutes she can see the seats. What changed?",
   "options": [
    {
     "t": "The lamps were turned up slowly, and that’s the only thing that can explain it.",
     "why": "You’d notice the same change if the lamps stayed as they are. Her eyes adjusted."
    },
    {
     "t": "Her cones learned to see color in the dark.",
     "why": "Cones need good light. The seats look gray to her because she’s seeing them with her rods."
    },
    {
     "t": "Her rods needed time to become sensitive after the bright light.",
     "ok": true,
     "why": "Bright light makes the rods less sensitive. In the dark, they recover over many minutes."
    },
    {
     "t": "Her brain got the picture from memory, because she knew the theater.",
     "why": "Memory may help, but the change also happens in a place that’s new to you."
    }
   ]
  },
  {
   "id": "e2u25-q52",
   "lesson": "e2u25-l9",
   "level": 2,
   "q": "Priya hears with one ear only. In a parking garage, a car horn sounds. What’s most likely?",
   "options": [
    {
     "t": "She hears the horn only when the car is on the side of her hearing ear.",
     "why": "One ear can pick up sounds from all sides, although some of them are softer."
    },
    {
     "t": "She hears the horn, but it’s hard to tell where it comes from.",
     "ok": true,
     "why": "Her brain can’t compare what arrives at two ears. It can help if she turns her head."
    },
    {
     "t": "She hears it as a lower tone, because half of the sound is missing.",
     "why": "The pitch depends on the place in the cochlea, and one cochlea is enough for that."
    },
    {
     "t": "She locates it faster than others, because one ear has fewer signals to compare.",
     "why": "People find the direction by comparing the two ears. Without this comparison, the task is harder."
    }
   ]
  },
  {
   "id": "e2u25-q53",
   "lesson": "e2u25-l9",
   "level": 3,
   "q": "After a loud concert, Tomás has ringing in his ears. The next morning it’s gone. He says: “The hair cells have grown back.” What’s right?",
   "options": [
    {
     "t": "He’s right, because hair cells are replaced every night during sleep.",
     "why": "In people, lost hair cells aren’t replaced, not even during sleep."
    },
    {
     "t": "He’s right, but it works only for people under the age of thirty.",
     "why": "There’s no such age limit. Young people can lose hair cells for good, too."
    },
    {
     "t": "The ringing came from his eardrum, so the hair cells can’t have been affected.",
     "why": "Loud sound mainly harms the inner ear, where the hair cells are."
    },
    {
     "t": "Lost hair cells don’t come back, so the ringing was a warning.",
     "ok": true,
     "why": "Tired hair cells can recover, but lost ones can’t. Breaks, distance and ear protection help to keep them safe."
    }
   ]
  },
  {
   "id": "e2u25-q54",
   "lesson": "e2u25-l9",
   "level": 3,
   "q": "After an illness in the brain, a person can’t see anything in the left half of the view, with either eye. Which place fits best?",
   "options": [
    {
     "t": "The visual area on the right side of the brain",
     "ok": true,
     "why": "This area gets the left half of the view from both eyes."
    },
    {
     "t": "The retina of the left eye",
     "why": "If only the left eye were damaged, the right eye would still see the left half of the view."
    },
    {
     "t": "The visual area on the left side of the brain",
     "why": "The left side of the brain gets the right half of the view."
    },
    {
     "t": "The lens of both eyes, because both of them are affected",
     "why": "A cloudy lens blurs everything. It doesn’t take away half of the view."
    }
   ]
  },
  {
   "id": "e2u25-q55",
   "lesson": "e2u25-l10",
   "level": 1,
   "q": "What’s proprioception?",
   "options": [
    {
     "t": "The feeling that a wound is getting better",
     "why": "Proprioception has nothing to do with healing. It’s about the position of the body."
    },
    {
     "t": "The ability to feel very light touch on the skin of the hand and the face",
     "why": "Feeling something on your skin is touch. Proprioception comes from muscles, tendons and joints."
    },
    {
     "t": "The sense of where your body parts are",
     "ok": true,
     "why": "Thanks to proprioception, you can touch your nose with your eyes closed."
    },
    {
     "t": "The sense of danger before something happens",
     "why": "Nobody has found a sense like that. Proprioception is about your own body."
    }
   ]
  },
  {
   "id": "e2u25-q56",
   "lesson": "e2u25-l10",
   "level": 1,
   "q": "Which statement about the tongue is correct?",
   "options": [
    {
     "t": "Every area with taste buds can taste all the basic tastes.",
     "ok": true,
     "why": "The differences between the areas are tiny, but the famous tongue map turned them into borders."
    },
    {
     "t": "The tip tastes sweet, and the back tastes bitter.",
     "why": "This comes from the old tongue map, which is wrong."
    },
    {
     "t": "There are exactly four tastes, and umami is only a word for a pleasant meal.",
     "why": "Umami is a basic taste with its own receptors."
    },
    {
     "t": "Taste buds that are damaged by hot soup never grow back.",
     "why": "Taste cells do grow back. They’re replaced every week or two."
    }
   ]
  },
  {
   "id": "e2u25-q57",
   "lesson": "e2u25-l10",
   "level": 2,
   "q": "Sione bumps his elbow and rubs it at once. It hurts less. Which idea explains this best?",
   "options": [
    {
     "t": "Rubbing repairs the damaged skin within seconds.",
     "why": "Skin can’t heal within seconds. Rubbing changes the message, not the skin."
    },
    {
     "t": "Rubbing sends all of the pain back from the brain to the elbow.",
     "why": "Pain doesn’t travel back to the elbow. The signals meet on their way to the brain."
    },
    {
     "t": "The pain wasn’t real, because a real pain can’t be changed by touch.",
     "why": "His pain was real. Real pain can be turned up or down."
    },
    {
     "t": "Touch signals can weaken the pain message in the spinal cord.",
     "ok": true,
     "why": "This idea is called the gate theory, and it was suggested in 1965."
    }
   ]
  },
  {
   "id": "e2u25-q58",
   "lesson": "e2u25-l10",
   "level": 2,
   "q": "Mei has a heavy cold. Her mango “tastes only sweet and a bit sour”. What’s missing?",
   "options": [
    {
     "t": "The sweet taste, because a cold damages the tip of the tongue",
     "why": "She can still taste that the mango is sweet, and the tip of the tongue has no special job here."
    },
    {
     "t": "The smells that go from the mouth up to the nose",
     "ok": true,
     "why": "Without these smells, a mango tastes like any other sweet, sour fruit."
    },
    {
     "t": "Umami, because it’s the only taste that needs a free nose",
     "why": "The tongue can taste all the basic tastes, umami included, without the nose."
    },
    {
     "t": "The signals of balance in her inner ear, which a cold always blocks first",
     "why": "Balance has no part in the flavor of a mango."
    }
   ]
  },
  {
   "id": "e2u25-q59",
   "lesson": "e2u25-l10",
   "level": 3,
   "q": "A doctor tells Amara: “Your knee has healed, but the pain is still there. That can happen.” What’s the best explanation?",
   "options": [
    {
     "t": "Amara is probably looking for attention.",
     "why": "It’s unkind to say this, and there’s no support for it. Pain can last for reasons in the nervous system."
    },
    {
     "t": "The knee can’t have healed, because there’s never pain without damage.",
     "why": "A person can have pain without damage. Phantom pain is an example."
    },
    {
     "t": "Her nervous system has become more sensitive.",
     "ok": true,
     "why": "When pain lasts for a long time, the nervous system itself can change. Her pain is real, and it can be treated."
    },
    {
     "t": "Her brain has forgotten how to feel the knee, so she only remembers the old pain.",
     "why": "Amara feels the pain now. She isn’t remembering an old one."
    }
   ]
  },
  {
   "id": "e2u25-q60",
   "lesson": "e2u25-l10",
   "level": 3,
   "q": "A perfume ad says: “With human pheromones. Science has shown that nobody can resist.” What’s the best reply?",
   "options": [
    {
     "t": "It’s true, because all animals work in the same way, and people are animals.",
     "why": "Some animals do use such substances, but that doesn’t show that people do."
    },
    {
     "t": "It’s true, but only for people with more than 400 kinds of smell receptors.",
     "why": "People have about 400 kinds of smell receptors, and this number has nothing to do with the claim."
    },
    {
     "t": "It’s wrong, because smells have no influence at all on how we feel.",
     "why": "Smells can bring up feelings and memories. The problem is the claim about pheromones."
    },
    {
     "t": "Human pheromones haven’t been shown convincingly.",
     "ok": true,
     "why": "Studies haven’t shown convincingly that people have pheromones. And “nobody can resist” would be a bold claim for any smell."
    }
   ]
  },
  {
   "id": "e2u25-q61",
   "lesson": "e2u25-l11",
   "level": 1,
   "q": "What causes the blind spot in each eye?",
   "options": [
    {
     "t": "The pupil closes for a moment when we look at something dark.",
     "why": "The pupil gets larger in the dark, and it isn’t the cause of the blind spot."
    },
    {
     "t": "The lens isn’t clear in one small place near its edge.",
     "why": "A healthy lens is clear. The gap is at the back of the eye."
    },
    {
     "t": "The eye gets tired at one place after looking for a long time.",
     "why": "The blind spot is always there, even in a rested eye."
    },
    {
     "t": "There are no light-sensitive cells where the optic nerve leaves the eye.",
     "ok": true,
     "why": "When light falls on this place, no cell reports it to the brain."
    }
   ]
  },
  {
   "id": "e2u25-q62",
   "lesson": "e2u25-l11",
   "level": 1,
   "q": "What does “perceptual inference” mean?",
   "options": [
    {
     "t": "The brain combines signals and expectations into a best estimate.",
     "ok": true,
     "why": "We see and hear the finished result, and we don’t notice how the brain got there."
    },
    {
     "t": "The eyes send finished pictures, and the brain stores them one by one.",
     "why": "The eyes send signals, not finished pictures. The picture is made on the way."
    },
    {
     "t": "People think carefully before they decide what they see.",
     "why": "Perceptual inference happens fast, and we don’t notice it."
    },
    {
     "t": "Some people can see what will happen in the future.",
     "why": "Our expectations come from past experience. Nobody is looking into the future."
    }
   ]
  },
  {
   "id": "e2u25-q63",
   "lesson": "e2u25-l11",
   "level": 2,
   "q": "A lifeguard is counting the children in the pool. She doesn’t notice that someone has put a red chair in front of her. What is this?",
   "options": [
    {
     "t": "A blind spot in both of her eyes",
     "why": "The blind spot is a tiny gap in each eye, and the other eye covers it."
    },
    {
     "t": "The McGurk effect",
     "why": "The McGurk effect is about a voice and lips that don’t fit together."
    },
    {
     "t": "Inattentional blindness",
     "ok": true,
     "why": "The lifeguard’s attention was on the children, so she didn’t notice the chair."
    },
    {
     "t": "Color constancy, because the chair is red and the pool is blue",
     "why": "Color constancy keeps colors steady in different light. It doesn’t hide chairs."
    }
   ]
  },
  {
   "id": "e2u25-q64",
   "lesson": "e2u25-l11",
   "level": 2,
   "q": "On which of these calls will your brain have to fill in the most?",
   "options": [
    {
     "t": "A clear call with your best friend about lunch",
     "why": "The signal is good, so there’s little to fill in."
    },
    {
     "t": "A call full of noise, in which every third word is lost",
     "ok": true,
     "why": "The weaker the signal is, the more your brain depends on what it expects."
    },
    {
     "t": "A video call with good sound, in which you can see the other person’s lips",
     "why": "You get two strong signals, the voice and the lips, and they help each other. Your brain has to guess less."
    },
    {
     "t": "A recorded message that you play three times",
     "why": "When you hear the message again, you get more signal, so there’s less to fill in."
    }
   ]
  },
  {
   "id": "e2u25-q65",
   "lesson": "e2u25-l11",
   "level": 3,
   "q": "Dmitri’s grandmother has lost much of her sight. She tells him, a bit ashamed, that she sees small people in the garden and knows that they aren’t there. What’s the best reaction?",
   "options": [
    {
     "t": "“You’re imagining it. Let’s not talk about it, or people will think something bad.”",
     "why": "This answer makes her more ashamed. Many people with sight loss have such pictures and are afraid to say so."
    },
    {
     "t": "“That’s a sure sign of a mental illness.”",
     "why": "This answer is wrong, and it would frighten her. For people with sight loss, there’s another common explanation."
    },
    {
     "t": "“I’ve read that this can come with sight loss. Shall we ask your doctor?”",
     "ok": true,
     "why": "This answer is kind and correct. A doctor can explain the pictures and check for other reasons."
    },
    {
     "t": "“If you look at them long enough, your eyes will learn to see well again.”",
     "why": "The pictures come from her brain. Her eyes won’t heal if she looks at them."
    }
   ]
  },
  {
   "id": "e2u25-q66",
   "lesson": "e2u25-l11",
   "level": 3,
   "q": "A student says: “Illusions show that we can’t trust our senses at all.” Which reply is best?",
   "options": [
    {
     "t": "“Right. Everything that we see is made up, so evidence has no value.”",
     "why": "Most of the brain’s estimates are good, and we can check them. So evidence does have value."
    },
    {
     "t": "“Wrong. The senses copy the world exactly, and illusions are only tricks on paper.”",
     "why": "The senses don’t copy the world exactly. The brain fills things in all day long, for example at the blind spot."
    },
    {
     "t": "“Illusions happen only to people who aren’t paying attention.”",
     "why": "Most illusions work even when you know them and look carefully."
    },
    {
     "t": "“They show the brain’s rules, which work well most of the time.”",
     "ok": true,
     "why": "With the same rules, we can read, catch a ball and understand a noisy call."
    }
   ]
  },
  {
   "id": "e2u25-q67",
   "lesson": "e2u25-l12",
   "level": 1,
   "q": "What’s a psychoactive substance?",
   "options": [
    {
     "t": "A substance that’s against the law in most countries",
     "why": "Laws differ from country to country. Caffeine is psychoactive, and it’s legal nearly everywhere."
    },
    {
     "t": "A substance that changes how the brain works",
     "ok": true,
     "why": "Caffeine, nicotine, alcohol and many medicines are psychoactive."
    },
    {
     "t": "A medicine that only a psychiatrist may prescribe",
     "why": "Some psychoactive substances are medicines, but you can find others in a cup of tea."
    },
    {
     "t": "A substance that makes everyone who tries it dependent",
     "why": "Many people drink tea, coffee or alcohol and don’t become dependent. The word “psychoactive” is about the effect on the brain."
    }
   ]
  },
  {
   "id": "e2u25-q68",
   "lesson": "e2u25-l12",
   "level": 1,
   "q": "What does “withdrawal” mean?",
   "options": [
    {
     "t": "Less and less effect from the same amount of a substance",
     "why": "When the same amount has less and less effect, we call it tolerance."
    },
    {
     "t": "The decision never to use a substance again",
     "why": "Deciding to stop isn’t withdrawal. Withdrawal is what the body goes through."
    },
    {
     "t": "The first effect that a person feels after taking a substance",
     "why": "A person feels withdrawal when the substance is missing, not when they’ve just taken it."
    },
    {
     "t": "The body’s reaction when a substance that it’s used to is missing",
     "ok": true,
     "why": "What people feel in withdrawal is often the opposite of the substance’s effect."
    }
   ]
  },
  {
   "id": "e2u25-q69",
   "lesson": "e2u25-l12",
   "level": 2,
   "q": "Kenji drinks a glass of wine to sleep better. He falls asleep fast, but he often wakes up at three. Which explanation fits the lesson?",
   "options": [
    {
     "t": "Alcohol can bring sleep faster and make the second half of the night worse.",
     "ok": true,
     "why": "Many people sleep like this after drinking alcohol. If Kenji’s poor sleep goes on, a doctor can help."
    },
    {
     "t": "Wine contains caffeine, which starts to work after some hours.",
     "why": "Wine isn’t a source of caffeine. The alcohol itself disturbs the later part of the night."
    },
    {
     "t": "Everyone wakes up at three, so the wine has nothing to do with it.",
     "why": "Many people wake up for a short time, but alcohol does make the later night more restless."
    },
    {
     "t": "Alcohol gives the brain so much deep sleep that it’s rested by three.",
     "why": "Kenji isn’t rested at three. The later part of his night is disturbed."
    }
   ]
  },
  {
   "id": "e2u25-q70",
   "lesson": "e2u25-l12",
   "level": 2,
   "q": "Someone who may have taken an opioid can’t be woken and is breathing very slowly. What’s the right thing to do first?",
   "options": [
    {
     "t": "Let the person sleep, and look again in the morning.",
     "why": "Very slow breathing can stop completely, so it’s dangerous to wait."
    },
    {
     "t": "Make strong coffee, because caffeine blocks the effect of opioids.",
     "why": "Caffeine blocks adenosine. It doesn’t reverse an opioid, and this person can’t drink safely."
    },
    {
     "t": "Call the local emergency number at once.",
     "ok": true,
     "why": "This is an emergency. The helpers on the telephone tell you what to do, and naloxone may be used."
    },
    {
     "t": "Search the internet for the name of the substance before you call anyone.",
     "why": "You’d lose time with a search. The emergency service can help without the name."
    }
   ]
  },
  {
   "id": "e2u25-q71",
   "lesson": "e2u25-l12",
   "level": 3,
   "q": "Fatima hasn’t smoked for two years. She walks past her old office and suddenly feels a strong pull to smoke, although she remembers that she didn’t even enjoy it in the end. What explains this best?",
   "options": [
    {
     "t": "She has nicotine withdrawal, which usually starts after two years.",
     "why": "Withdrawal comes soon after a person stops, not years later."
    },
    {
     "t": "She has secretly always liked smoking, and she isn’t honest with herself.",
     "why": "We have no reason to doubt what she says. Wanting can return without liking."
    },
    {
     "t": "Her two years without smoking were for nothing.",
     "why": "Feeling a pull doesn’t mean that she has failed. She has two years of practice."
    },
    {
     "t": "A familiar place can start the wanting without any liking.",
     "ok": true,
     "why": "The wanting system can stay sensitive to places like her old office for a long time. The pull will pass."
    }
   ]
  },
  {
   "id": "e2u25-q72",
   "lesson": "e2u25-l12",
   "level": 3,
   "q": "A politician says: “Addiction is in the genes, so treatment is a waste of money.” What’s wrong with this?",
   "options": [
    {
     "t": "Genes have no part in addiction, which is only a question of bad company.",
     "why": "Twin studies do find a genetic part. The politician’s mistake is the conclusion about treatment."
    },
    {
     "t": "Heritability isn’t a fate, and several treatments have good evidence.",
     "ok": true,
     "why": "Genes are only one part of the risk. Treatment and surroundings can change what happens to a person."
    },
    {
     "t": "Nothing. If heritability is about half, treatment can help only half of the people.",
     "why": "The number describes the differences in a group. It doesn’t say who can be helped."
    },
    {
     "t": "Treatment should be offered only to people who have no relatives with a problem.",
     "why": "Relatives with a problem can mean a higher risk, but that’s no reason to refuse help."
    }
   ]
  }
 ]
});
