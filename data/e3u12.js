/* Japanese Foundations · Unit 12 (e3u12) · Reading and listening strategies */
/* N3 furigana rule (JFOUND_BRIEF §2): furigana on kanji above N4 and on irregular readings. */
ICA.addUnit({
  id:"e3u12",
  track:"e3",
  n:12,
  title:"Reading and listening strategies",
  icon:"🎧",
  blurb:"The last unit of Japanese Foundations. Long sentences and the writer’s point; connectors and two model texts. Brochures, notices, work emails and stories. Listening for gist and detail, long talks, notes and quick replies. Fillers, soft refusals, casual speech and shadowing. Using machine translation and AI tutors well. Easy news and graded readers. Last, the JLPT N3, a plan after N3, the bridge to Academic Japanese and a goodbye.",
  goals:[
    "Find the writer’s point in N3 essays and explanations, using sentence skeletons, text shapes, view endings and connectors",
    "Find information in brochures, notices and work emails, write a short notice and reply, and infer what stories leave unsaid",
    "Listen for gist and for detail, catch the words that change a plan or reveal a reason, and take quick notes",
    "Follow real spoken Japanese with fillers, aizuchi, casual contractions and unfinished sentences, and give natural quick replies",
    "Practice with real audio by shadowing, and describe fairly what research says about it",
    "Use machine translation and AI chatbots as learning tools: check what they get wrong, protect privacy and keep doing the thinking yourself",
    "Use free easy news and graded readers for extensive reading",
    "Describe the JLPT N3 sections, item types, scoring and passing scores, and plan your study after N3, including Academic Japanese"
  ],
  read:[
    {
      book:"irodori",
      where:"Pre-Intermediate (A2/B1), Lessons 1–18",
      note:"The Japan Foundation’s free A2/B1 course, released in 2026, with reading and listening activities and 3 hours 40 minutes of audio. A good companion to this unit and the next step after it."
    },
    {
      book:"taekim",
      where:"Essential Grammar, “Casual Patterns and Slang”",
      note:"Casual speech as you will hear it: dropped particles, changed word order and common casual endings."
    }
  ],
  lessons:[
    {
      id:"e3u12-l1",
      read: [{book:"taekim", where:"Chapter 3, section 3.10 “Relative Clauses and Sentence Order”", note:"A review of the grammar that makes Japanese sentences long."}],
      title:"Long sentences and the writer’s view",
      minutes:55,
      hook:{
        q:"A Japanese column ends: 「だから、[完璧]{かんぺき}な日本語を[目指]{めざ}す[必要]{ひつよう}はないのではないだろうか。」 What does the writer think?",
        options:[
          "You don’t need to aim for perfect Japanese",
          "You need to aim for perfect Japanese",
          "The writer doesn’t know and is asking the reader",
          "Perfect Japanese is necessary for work"
        ],
        answer:0,
        reveal:"**You don’t need to aim for perfect Japanese.** 〜のではないだろうか looks like a question (“isn’t it the case that…?”), but in an essay it is a soft way of giving the writer’s own view. In Japanese the verb, the negative and the writer’s attitude all come at the end of the sentence. So the end is where you find what the writer thinks. This lesson shows where writers put their point and which words signal it."
      },
      goals:[
        "Find the skeleton of a long sentence: topic, main verb and connector",
        "Find the writer’s main point using the three shapes [頭括型]{とうかつがた}, [尾括型]{びかつがた} and [双括型]{そうかつがた}",
        "Tell the writer’s own view from views the writer only reports, and write both kinds of ending"
      ],
      learn:[
        {
          h:"From N4 texts to N3 texts",
          body:[
            {
              lead:"At N4 you read notices, short emails and simple stories. N3 adds longer texts with an opinion or an explanation in them, and the questions start to ask what the writer thinks."
            },
            "In the JLPT N3, the reading part of the Language Knowledge (Grammar)・Reading section has four item types. Their typical lengths, from the official guide, show the step up from N4, where the longest passage was about 450 characters ({{jlpt-n3-overview}}):",
            {
              table:[
                ["Item type", "Length", "Typical text"],
                ["Comprehension (short passages)", "about 150–200 characters", "Explanations and instructions on daily life and work"],
                ["Comprehension (mid-size passages)", "about 350 characters", "Commentary or an essay: key words, causes and effects"],
                ["Comprehension (long passages)", "about 550 characters", "Commentary, an essay or a letter: the summary and the line of argument"],
                ["Information retrieval", "about 600 characters", "Advertisements, brochures and other information (Lesson 3)"]
              ]
            }
          ]
        },
        {
          h:"What changes at N3",
          body:[
            "Japanese counts the length of a text in characters (字), not words: every kana, kanji and punctuation mark counts as one. Three things change at this level.",
            {
              list:[
                "**The writer has a view.** Essays and commentaries argue for something, and many questions ask about the [筆者]{ひっしゃ} (the writer): [筆者]{ひっしゃ}の言いたいことは何か, “What does the writer most want to say?”",
                "**Sentences get longer.** Clauses pile up before the main verb: {{noun-modifying-clauses|noun-modifying clauses}}, and 〜ので, 〜ながら or 〜ても inside one sentence.",
                "**More plain style.** Essays and explanations are often in the plain だ・である style ([[dearu-tai]]). Letters and emails stay in です・ます."
              ]
            }
          ]
        },
        {
          h:"Finding the skeleton of a long sentence",
          body:[
            "With a long sentence, find its skeleton first: the topic (〜は), the main verb at the very end, and any connector at the start. Everything in between is detail you can add afterwards.",
            {
              ex:"駅の近くに先月できた小さな本屋は、本を読みながらコーヒーが飲めるので、学生に人気がある。\n\nSkeleton: 本屋は … 人気がある。(The bookstore is popular.)\nWhich bookstore? 駅の近くに先月できた小さな (the small one that opened near the station last month)\nWhy? 本を読みながらコーヒーが飲めるので (because you can drink coffee while you read)",
              label:"Finding the skeleton"
            },
            {
              tip:"Read the end of a long sentence first when you get lost. The last few words tell you whether it is a fact (〜た, 〜ている), an opinion (〜と思う), a guess (〜だろう) or a negative (〜ない)."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Find the skeleton of each sentence. Write the topic or subject, and the main verb at the end. Then say in English what the sentence is mainly about.",
            {
              ol:[
                "母が[若]{わか}いころに[働]{はたら}いていた店は、今も同じ[場所]{ばしょ}にある。",
                "毎朝早く起きて[公園]{こうえん}を走っている[田中]{たなか}さんは、去年、[初]{はじ}めてマラソンに出た。",
                "日本語の勉強を始めたばかりの友だちに、私はこのアプリを教えてあげた。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Answers to Your turn 1",
          body:[
            "**Answers to Your turn 1.** 1 店は…ある (The store is still in the same place.) Which store? The one where my mother worked when she was young. 2 [田中]{たなか}さんは…出た (Tanaka-san ran a marathon.) Which Tanaka-san? The one who runs in the park early every morning. 3 私は…教えてあげた (I told my friend about this app.) Which friend? The one who has just started Japanese. In sentences 1 and 2, everything before the topic is a description of it. In sentence 3 the description comes before 友だち, not before the topic 私, so look for the noun each description ends on."
          ]
        },
        {
          h:"Where Japanese writers put the point",
          body:[
            "The writer’s main point is the [[shuchou|[主張]{しゅちょう}]]. Japanese composition teaching names three shapes for where it goes:",
            {
              table:[
                ["Shape", "Where the point is", "Often found in"],
                ["[頭括型]{とうかつがた}", "At the start", "News articles and many explanations"],
                ["[尾括型]{びかつがた}", "At the end", "Essays and columns, and many JLPT passages"],
                ["[双括型]{そうかつがた}", "At the start and again at the end", "Reports and longer essays"]
              ]
            },
            "The names are built from [頭]{とう} (head), [尾]{び} (tail) and [双]{そう} (both), plus [括]{かつ} (to tie up): where the text sums up its idea. You don’t need to use the names, but you do need the habit they describe.",
            {
              fig:"<svg viewBox=\"0 0 340 396\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">Where the point goes</text><text x=\"12\" y=\"46\">頭括型: point first</text><rect class=\"d-gold\" x=\"12\" y=\"56\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text x=\"49\" y=\"81\" text-anchor=\"middle\">Point</text><rect class=\"d-panel\" x=\"92\" y=\"56\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"81\" text-anchor=\"middle\" class=\"s\">Reason</text><rect class=\"d-panel\" x=\"172\" y=\"56\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"209\" y=\"81\" text-anchor=\"middle\" class=\"s\">Example</text><rect class=\"d-panel\" x=\"252\" y=\"56\" width=\"76\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"290\" y=\"81\" text-anchor=\"middle\" class=\"s\">Detail</text><text x=\"12\" y=\"140\">尾括型: point last</text><rect class=\"d-panel\" x=\"12\" y=\"150\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"49\" y=\"175\" text-anchor=\"middle\" class=\"s\">Topic</text><rect class=\"d-panel\" x=\"92\" y=\"150\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"175\" text-anchor=\"middle\" class=\"s\">Example</text><rect class=\"d-panel\" x=\"172\" y=\"150\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"209\" y=\"175\" text-anchor=\"middle\" class=\"s\">Reason</text><rect class=\"d-gold\" x=\"252\" y=\"150\" width=\"76\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text x=\"290\" y=\"175\" text-anchor=\"middle\">Point</text><text x=\"12\" y=\"234\">双括型: point first and last</text><rect class=\"d-gold\" x=\"12\" y=\"244\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text x=\"49\" y=\"269\" text-anchor=\"middle\">Point</text><rect class=\"d-panel\" x=\"92\" y=\"244\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"129\" y=\"269\" text-anchor=\"middle\" class=\"s\">Reason</text><rect class=\"d-panel\" x=\"172\" y=\"244\" width=\"74\" height=\"40\" rx=\"6\" stroke-width=\"1.5\"/><text x=\"209\" y=\"269\" text-anchor=\"middle\" class=\"s\">Example</text><rect class=\"d-gold\" x=\"252\" y=\"244\" width=\"76\" height=\"40\" rx=\"6\" stroke-width=\"2\"/><text x=\"290\" y=\"269\" text-anchor=\"middle\">Point</text><rect class=\"d-sage\" x=\"12\" y=\"310\" width=\"316\" height=\"74\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"24\" y=\"334\">In an essay, read the last</text><text x=\"24\" y=\"354\">paragraph most carefully,</text><text x=\"24\" y=\"374\" class=\"s\">then check the turn after しかし</text></svg>",
              alt:"Three rows of four boxes. 頭括型, point first: Point, Reason, Example, Detail. 尾括型, point last: Topic, Example, Reason, Point. 双括型, point first and last: Point, Reason, Example, Point. A note below says: in an essay, read the last paragraph most carefully, then check the turn after しかし.",
              cap:"The point boxes are highlighted. Many essays and JLPT passages are [尾括型]{びかつがた}, so the end matters most."
            },
            "An essay in the [尾括型]{びかつがた} shape often builds up like this. It starts with a common view or the writer’s experience. Then comes a doubt or a change. Then come reasons and examples. Then comes a concession (もちろん…). Finally comes the point (大切なのは…, …のではないだろうか).",
            {
              warn:"Not every text follows a shape, and the shapes are a first guess, not a rule. A sentence in the middle that starts with しかし or つまり can carry the point too, and a detail question can be about any paragraph."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Read each short text. Is it [頭括型]{とうかつがた}, [尾括型]{びかつがた} or [双括型]{そうかつがた}? Copy the sentence (or sentences) that hold the point.",
            {
              ol:[
                "朝ごはんは大切だ。朝食べると、午前中も[集中]{しゅうちゅう}できる。体も元気になる。",
                "毎日五分でも本を読む。電車の中でも読める。一年でたくさんの本が読める。少しずつでも[続]{つづ}けることが大切なのだ。",
                "旅行は[一人]{ひとり}のほうが楽しい。[好]{す}きな時間に起きて、行きたい[所]{ところ}に行ける。やはり、[一人]{ひとり}旅がいちばんだと思う。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Signals of the writer’s view",
          body:[
            "**Answers to Your turn 2.** 1 [頭括型]{とうかつがた}: 朝ごはんは大切だ comes first, and the rest gives reasons. 2 [尾括型]{びかつがた}: 少しずつでも[続]{つづ}けることが大切なのだ comes last, after the examples. 3 [双括型]{そうかつがた}: 旅行は[一人]{ひとり}のほうが楽しい at the start, and the same idea again at the end with やはり…と思う.",
            "The writer’s view is shown in the sentence endings. Academic Japanese explains the same endings for reports ({{sentence-endings-japanese}}); at N3, learn to read them as “this is what I think”.",
            {
              table:[
                ["Ending or phrase", "What the writer does", "Example"],
                ["〜と思う / 〜と考える", "Gives an opinion", "[練習]{れんしゅう}は毎日[続]{つづ}けることが大切だと思う。"],
                ["〜のではないだろうか / 〜のではないか", "Gives a view softly, as a question", "[言葉]{ことば}は、一生かけて学ぶものなのではないだろうか。"],
                ["〜べきだ", "Says what should be done (strong)", "子どもの意見も聞くべきだ。"],
                ["〜[必要]{ひつよう}がある", "Says something is necessary", "ルールを[見直]{みなお}す[必要]{ひつよう}がある。"]
              ]
            }
          ]
        },
        {
          h:"Endings that recommend, name the point or limit",
          body:[
            "Three more endings recommend, name the key point, or limit a claim:",
            {
              table:[
                ["Ending or phrase", "What the writer does", "Example"],
                ["〜ばいい / 〜ほうがいい", "Recommends", "分からなければ、聞けばいい。"],
                ["大切なのは〜だ", "Names the key point", "大切なのは、[続]{つづ}けることだ。"],
                ["〜わけではない", "Limits a claim: not always, not entirely", "高い店がいつもおいしいわけではない。"]
              ]
            }
          ]
        },
        {
          h:"A concession, then the point",
          body:[
            "Watch for a concession before the point: たしかに… しかし… or もちろん…が…. The writer accepts the first part and puts it aside. What comes after しかし is what the writer believes.",
            {
              ex:"たしかに、[辞書]{じしょ}を使えば早く分かる。しかし、すぐに[辞書]{じしょ}を[引]{ひ}くと、話の[流]{なが}れを[忘]{わす}れてしまうことも多い。まず[最後]{さいご}まで読んでみるほうがいいだろう。\n\nたしかに: the writer accepts that a dictionary is quick.\nしかし: the turn.\nThe view: read to the end first (〜ほうがいいだろう).",
              label:"A concession, then the view"
            },
            {
              warn:"Some endings report **other people’s** views: 〜と言われている (it is said), 〜という人もいる (some people say) and 〜そうだ (I hear that). The writer may disagree with them in the next sentence, so don’t choose them as the writer’s point."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write each idea three ways: (a) as your own view with 〜と思う, (b) as a soft view with 〜のではないだろうか, (c) as a view you only report, with 〜と言われている.",
            {ol:["朝ごはんは大切だ。", "日本語は毎日使うと[上手]{じょうず}になる。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Your view, or theirs?",
          body:[
            "**Answers to Your turn 3.** 1 (a) 朝ごはんは大切だと思う。 (b) 朝ごはんは大切なのではないだろうか。 (c) 朝ごはんは大切だと言われている。 2 (a) 日本語は毎日使うと[上手]{じょうず}になると思う。 (b) …[上手]{じょうず}になるのではないだろうか。 (c) …[上手]{じょうず}になると言われている。 Note the な in (b) after a な-adjective or a noun: 大切なのでは.",
            "The same idea can belong to the writer or to other people. Only the ending tells you which, so check the ending of every sentence a question asks about.",
            {
              table:[
                ["Ending", "Whose view?", "How sure?"],
                ["〜べきだ / 〜[必要]{ひつよう}がある", "The writer’s", "Strong"],
                ["〜と思う / 〜と考える", "The writer’s", "Clear"],
                ["〜のではないだろうか", "The writer’s", "Soft, polite"],
                ["〜と言われている / 〜という人もいる", "Other people’s", "Reported"],
                ["〜そうだ (after a plain form)", "Other people’s", "Reported (hearsay)"]
              ]
            }
          ]
        },
        {
          h:"Reported views: a common trap",
          body:[
            {
              warn:"A common mistake is to treat a reported view as the writer’s. Many essays start with 〜と言われている or 〜そうだ precisely so that the writer can disagree later."
            },
            {key:"Find the skeleton, find the shape, and read the ending: it tells you whose view it is."}
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l1-x1",
          after:2,
          type:"mcq",
          q:"「駅の近くに先月できた小さな本屋は、本を読みながらコーヒーが飲めるので、学生に人気がある。」 What is popular with students?",
          options:[
            {
              t:"The small bookstore near the station",
              ok:true,
              why:"The skeleton of the sentence is 本屋は…人気がある. Everything before 本屋 tells you which bookstore it is, and 〜ので gives the reason."
            },
            {t:"The station", why:"駅 only belongs to the description 駅の近くに (near the station). は marks the topic, and that’s 本屋."},
            {t:"Coffee", why:"Coffee belongs to the reason (〜ので), but it isn’t the thing that’s popular. Look for the topic with は and the verb at the end."},
            {t:"Reading books", why:"本を読みながら (while reading) is inside the reason. The sentence says that the bookstore is popular."}
          ]
        },
        {
          id:"e3u12-l1-x2",
          after:5,
          type:"match",
          q:"Match each shape to where the writer’s main point is.",
          pairs:[
            ["[頭括型]{とうかつがた}", "At the start", "[頭]{とう} means “head”. The point comes first, as in many news articles."],
            ["[尾括型]{びかつがた}", "At the end", "[尾]{び} means “tail”. The point comes last, as in many essays and JLPT passages."],
            ["[双括型]{そうかつがた}", "At the start and again at the end", "[双]{そう} means “both”. The writer gives the point first and repeats it at the end."]
          ]
        },
        {
          id:"e3u12-l1-x3",
          after:9,
          type:"sort",
          q:"In an essay, is each sentence the writer’s own view, or a view the writer reports?",
          buckets:["The writer’s own view", "A reported view"],
          items:[
            {t:"子どもの意見も聞くべきだ。", b:0, why:"With 〜べきだ, the writer says what people should do."},
            {t:"[言葉]{ことば}は、一生かけて学ぶものなのではないだろうか。", b:0, why:"〜のではないだろうか is a soft way of giving the writer’s own view."},
            {t:"大切なのは、[続]{つづ}けることだ。", b:0, why:"With 大切なのは〜だ, the writer names their key point."},
            {t:"朝ごはんを食べると集中できると言われている。", b:1, why:"〜と言われている (it is said) reports a general view. The writer may agree with it or not."},
            {t:"[一人]{ひとり}で食べるのはさびしいという人もいる。", b:1, why:"〜という人もいる reports what some people say."},
            {t:"紙の[手帳]{てちょう}を使う[若]{わか}い人が[増]{ふ}えているそうだ。", b:1, why:"〜そうだ after a plain form shows hearsay. The writer heard or read this somewhere."}
          ]
        },
        {
          id:"e3u12-l1-x4",
          after:9,
          type:"spot",
          q:"Tap the two sentences that report other people’s views. The rest is the writer’s own experience and opinion.",
          ask:"reported views",
          parts:[
            {t:"[最近]{さいきん}、家で[働]{はたら}く人が[増]{ふ}えているそうだ。", flag:true, why:"〜そうだ shows hearsay. The writer is reporting a trend and doesn’t give their own view of it."},
            " ",
            {t:"[通勤]{つうきん}がなくて楽だという人も多い。", flag:true, why:"〜という人も多い reports what many people say."},
            " ",
            {t:"私も週に[二日]{ふつか}は家で[働]{はたら}いている。", flag:false, why:"The writer talks about their own life here (〜ている), so nobody else’s view is reported."},
            " ",
            {t:"たしかに[便利]{べんり}だ。", flag:false, why:"With たしかに, the writer agrees that working at home is convenient, before turning to a problem."},
            " ",
            {
              t:"しかし、[一人]{ひとり}で[働]{はたら}いていると、[相談]{そうだん}できる[相手]{あいて}がいなくて[困]{こま}ることもある。",
              flag:false,
              why:"After しかし, the writer describes a downside that they know from their own experience."
            },
            " ",
            {t:"週に一度は会社に行くほうがいいのではないだろうか。", flag:false, why:"The writer gives their main point here, softly, with 〜のではないだろうか."}
          ]
        },
        {
          id:"e3u12-l1-x5",
          after:9,
          type:"mcq",
          q:"Choose the connector for the gap: 「たしかに、[辞書]{じしょ}を使えば早く分かる。（　）、すぐに[辞書]{じしょ}を[引]{ひ}くと、話の[流]{なが}れを[忘]{わす}れてしまうことも多い。」",
          options:[
            {t:"しかし", ok:true, why:"たしかに admits that something is true, and しかし turns to the problem. The two sentences point in opposite directions."},
            {t:"たとえば", why:"たとえば introduces an example of the same idea, but the second sentence goes against the first."},
            {t:"つまり", why:"つまり restates the same idea in other words. Here the second sentence says the opposite."},
            {t:"そのため", why:"そのため introduces a result. But you don’t forget the flow because a dictionary is quick. The two sentences contrast."}
          ]
        },
        {
          id:"e3u12-l1-x9",
          after:9,
          type:"mcq",
          say:"やはり、毎日少しずつ続けることが大切なのではないだろうか。",
          q:"Listen. What does the writer think?",
          options:[
            {
              t:"Doing a little every day is important",
              ok:true,
              why:"〜のではないだろうか sounds like a question, but in an essay it gives the writer’s own view, softly."
            },
            {
              t:"The writer isn’t sure, and asks the reader",
              why:"The sentence looks like a question, but in writing 〜のではないだろうか is a polite way of stating a view."
            },
            {
              t:"Other people say a little every day is enough",
              why:"The writer doesn’t report anybody else’s view. That would end in 〜と言われている or 〜そうだ."
            },
            {t:"Doing a little every day is not important", why:"ではない is part of the soft ending here. It doesn’t make the sentence negative."}
          ],
          why:"You heard: やはり、[毎日]{まいにち}[少]{すこ}しずつ[続]{つづ}けることが[大切]{たいせつ}なのではないだろうか。 (After all, isn’t it important to keep going a little every day?)",
          book:"In the app you hear: やはり、毎日少しずつ続けることが大切なのではないだろうか。(やはり、まいにちすこしずつつづけることがたいせつなのではないだろうか。) What does the writer think?"
        },
        {
          id:"e3u12-l1-x10",
          after:12,
          type:"type",
          q:"Type it in hiragana (romaji works too: it turns into kana). Make this a view the writer only reports, with 言う: 「日本人は時間に[厳]{きび}しい（　）。」 (It is said that Japanese people are strict about time.)",
          answer:"といわれている",
          accept:["と言われている"],
          hint:"と + the passive of 言う + ている.",
          hint2:"言う → 言われる (passive) → 言われている.",
          wrongs:[
            {v:"いわれている", why:"You need the quoting と before it: 時間に厳しいと言われている."},
            {v:"といわれてる", why:"てる is the casual spoken form of ている (Lesson 8). In a written statement, use the full と言われている."},
            {v:"といっている", why:"と言っている means that a particular person is saying it. For “it is said” (by people in general), use the passive: と言われている."},
            {v:"といわれた", why:"と言われた means that someone said it to you once. For a general view that people still hold, use と言われている."}
          ],
          why:"〜と言われている reports a common view. The writer may agree or not, and often the essay goes on to question it.",
          book:"Write the ending that reports a view, using 言う: 日本人は時間に厳（きび）しい（　）。"
        },
        {
          id:"e3u12-l1-x11",
          after:12,
          type:"type",
          q:"Type the soft ending that gives the writer’s own view, as if asking “isn’t it the case that…?”: 「もっと休む[必要]{ひつよう}があるの（　）。」",
          answer:["ではないだろうか", "ではないでしょうか"],
          accept:["では無いだろうか"],
          hint2:"The の is already printed before the gap: start after it, with では.",
          hint:"では + ない + だろう + か.",
          wrongs:[
            {v:"のではないでしょうか", why:"The ending is right, but the の is already printed before the gap. Type only what follows it: ではないでしょうか."},
            {v:"のではないだろうか", why:"The ending is right, but the の is already printed before the gap. Type only what follows it: ではないだろうか."},
            {v:"だろう", why:"のだろう is only a guess (“probably”). The soft ending for a view is のではないだろうか."},
            {v:"ではない", why:"のではない is a plain negative: “it isn’t that…”. Add だろうか to give a soft view."}
          ],
          why:"〜のではないだろうか (politely 〜のではないでしょうか) states the writer’s view gently. It looks like a question, but it gives an opinion.",
          book:"Write the soft view ending: もっと休む必要（ひつよう）があるの（　）。"
        },
        {
          id:"e3u12-l1-x12",
          after:12,
          type:"mcq",
          say:"最近は、朝ごはんにパンを食べる人が増えていると言われている。",
          q:"Listen. Whose view is this?",
          options:[
            {t:"A common view that the writer reports", ok:true, why:"〜と言われている (it is said) reports what people generally say."},
            {t:"The writer’s own strong opinion", why:"If this were the writer’s strong opinion, the sentence would end in 〜べきだ or 〜と思う."},
            {t:"A rule for the reader to follow", why:"The sentence doesn’t tell the reader to do anything."},
            {t:"Something the writer saw yesterday", why:"The writer doesn’t talk about a past experience. 〜ている describes a trend."}
          ],
          why:"You heard: [最近]{さいきん}は、[朝]{あさ}ごはんにパンを[食]{た}べる[人]{ひと}が[増]{ふ}えていると[言]{い}われている。 (These days, it is said that more people eat bread for breakfast.)",
          book:"In the app you hear: 最近は、朝ごはんにパンを食べる人が増えていると言われている。(さいきんは、あさごはんにパンをたべるひとがふえているといわれている。) Whose view is this?"
        }
      ],
      apply:{
        intro:"Use the skeleton, the shapes and the endings on a real Japanese text.",
        tasks:[
          {
            t:"Find the shape of a real text",
            how:[
              "Choose a short Japanese essay, column or blog post (300–800 characters), or a reading activity from the free IRODORI course.",
              "Read it once for the gist. Underline the sentence you think is the writer’s point.",
              "Decide whether the text is [頭括型]{とうかつがた}, [尾括型]{びかつがた} or [双括型]{そうかつがた}, and note the connector or ending that told you."
            ],
            write:"Text… the point… shape… the signal that told me…"
          }
        ],
        proof:"One real text, with its point and its shape marked, and the ending that told you."
      }
    },
    {
      id:"e3u12-l7",
      title:"Connectors, pointing words and two model texts",
      minutes:60,
      hook:{
        q:"「日本の夏は[暑]{あつ}い。（　）、[湿度]{しつど}も高い。」 Which connector fits the gap?",
        options:["また", "しかし", "たとえば", "つまり"],
        answer:0,
        reveal:"**また** adds another point of the same kind: hot, and also humid. しかし would need a contrast, たとえば an example, and つまり a restatement. Connectors tell you what the next sentence will do before you read it. This lesson uses them, with pointing words like それ and その, to read an essay and an explanation."
      },
      goals:[
        "Use connectors to predict what the next sentence will do",
        "Find what pointing words such as それ and そう refer to",
        "Follow an opinion essay and an explanation, and answer the main kinds of N3 comprehension question"
      ],
      learn:[
        {
          h:"Connectors: signposts in a text",
          body:[
            "Connectors ([[setsuzokushi|[接続詞]{せつぞくし}]]) are signposts: they tell you what the next sentence will do before you read it.",
            {
              table:[
                ["Connector", "Signal", "What to do"],
                ["しかし / でも / ところが", "A contrast (ところが: something unexpected)", "Read the next sentence carefully: it often matters more"],
                ["つまり", "Saying it again in other words", "The restatement is often the point"],
                ["たとえば", "An example follows", "Find the point the example supports"],
                ["そのため / だから / それで", "A result", "The cause comes before, the effect after"]
              ]
            }
          ]
        },
        {
          h:"More connectors: adding, the other side, summing up",
          body:[
            "Five more connectors add a point, show the other side, sum up, add a small drawback or set a limit:",
            {
              table:[
                ["Connector", "Signal", "What to do"],
                ["また / さらに", "Adding", "Another point of the same kind"],
                ["一方", "The other side", "Keep the two sides apart"],
                ["このように", "Summing up", "A summary of the whole text often follows"],
                ["ただ", "A small drawback (“but”, “only”)", "Spoken and written; softer than しかし"],
                ["ただし", "An exception or a condition", "Often the answer to a detail question"]
              ]
            }
          ]
        },
        {
          h:"Pointing words: これ, それ and そう",
          body:[
            "Pointing words ([[shiji-shi]]) such as これ, それ, そう and このような point back to something earlier, usually just before. When a question asks 「それ」とは何か (what does それ refer to?), look in the sentence before it, and test your answer by putting it in place of それ.",
            {
              ex:"[最近]{さいきん}、紙の[手帳]{てちょう}を使う[若]{わか}い人が[増]{ふ}えているそうだ。それは、手で書くと[予定]{よてい}を[覚]{おぼ}えやすいからだという。\n\nそれ = 紙の[手帳]{てちょう}を使う[若]{わか}い人が[増]{ふ}えていること (that more young people are using paper planners).\nTest: “More young people use paper planners because, they say, writing by hand makes plans easier to remember.” It makes sense, so the answer fits.",
              label:"What does それ point to?"
            },
            "Notice also that both sentences report what others say (〜そうだ, 〜という). A writer often starts like this and gives their own view later."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the connector that fits each gap. Choose from しかし, たとえば, そのため, ただし and つまり, and use each one once.",
            {
              ol:[
                "[昨日]{きのう}は大雨だった。（　）、[試合]{しあい}は中止になった。",
                "日本には、[季節]{きせつ}の行事が多い。（　）、[正月]{しょうがつ}にはおもちを食べる。",
                "この店は毎日開いている。（　）、[年末]{ねんまつ}は休みだ。",
                "この[部屋]{へや}は広い。（　）、駅から[遠]{とお}くて少し[不便]{ふべん}だ。",
                "安くて、おいしくて、早い。（　）、学生にぴったりの店だ。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Read it: an opinion essay",
          body:[
            "**Answers to Your turn 1.** 1 そのため (a result). 2 たとえば (an example). 3 ただし (an exception to “every day”). 4 しかし (a contrast: big, but far). 5 つまり (a restatement: the three points add up to one).",
            "Read once for the gist: what is the topic, and what does the writer conclude? Then read again, and mark the connectors and the sentence endings.",
            {
              ex:"[一人]{ひとり}の時間\n\n[最近]{さいきん}、昼ごはんを[一人]{ひとり}で食べる人が[増]{ふ}えているそうだ。[一人]{ひとり}で食べるのはさびしい、と考える人もいるだろう。私も以前はそう思っていた。会社に入ったばかりのころは、[同僚]{どうりょう}といっしょに食べないと、[仲間]{なかま}に入れないような気がしていたのだ。\nしかし、仕事が[忙]{いそが}しくなって、[一人]{ひとり}で食べる日が多くなると、考えが[変]{か}わった。[一人]{ひとり}なら、[好]{す}きな店に行って、[好]{す}きなものを食べられる。本を読んだり、午後の仕事について考えたりすることもできる。何より、だれにも気をつかわなくていい。\nもちろん、[同僚]{どうりょう}と食べる昼ごはんにもよさがある。仕事では聞けない話が聞けるし、[相手]{あいて}のことがよく分かるようになる。大切なのは、どちらか一つに[決]{き}めることではない。その日の気分や[予定]{よてい}に[合]{あ}わせて[選]{えら}べばいいのだ。[一人]{ひとり}の時間も、人と[過]{す}ごす時間も、どちらも[必要]{ひつよう}なのだから。",
              label:"An essay (about 350 characters, the length of an N3 mid-size passage)"
            }
          ]
        },
        {
          h:"How the essay works",
          body:[
            {
              list:[
                "**Topic:** eating lunch alone. The first sentence reports a trend (〜そうだ), not the writer’s view.",
                "**そう思っていた:** そう points back to [一人]{ひとり}で食べるのはさびしい. The writer used to think so (〜ていた), and no longer does.",
                "**The turn:** しかし opens paragraph 2. The writer’s view changed when work got busy, and the reasons follow: you can choose the store, read or think, and you don’t have to worry about anyone (気をつかう).",
                "**The concession:** もちろん opens paragraph 3. Lunch with colleagues has good points too.",
                "**The point:** 大切なのは、どちらか一つに[決]{き}めることではない。その日の気分や[予定]{よてい}に[合]{あ}わせて[選]{えら}べばいいのだ。 Choose to suit the day. The last sentence gives the reason: both kinds of time are needed.",
                "**Shape:** [尾括型]{びかつがた}. If you stopped after paragraph 2, you would think the writer prefers eating alone. The end corrects that."
              ]
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write two sentences about the essay 「[一人]{ひとり}の時間」 in Japanese.",
            {ol:["The writer’s concession: a sentence that begins with もちろん.", "The writer’s point: a sentence that begins with 大切なのは."]},
            "Check yours. The concession admits a good side of eating with colleagues. The point is about choosing, not about which is better. The endings are in the plain style (だ, のだ), like the essay.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Read it: an explanation",
          body:[
            "**A model answer for Your turn 2.** 1 もちろん、[同僚]{どうりょう}と食べる昼ごはんにもよさがある。 2 大切なのは、その日の気分や[予定]{よてい}に[合]{あ}わせて[選]{えら}ぶことだ。 Your words can differ, as long as the point is “choose to suit the day”.",
            "Explanations ([説明文]{せつめいぶん}) answer a question, often one the text asks itself: なぜ〜のだろうか (why…?). Follow the causes and effects.",
            {
              ex:"[打]{う}ち水\n\n夏の[暑]{あつ}い日に、家の前や道に水をまくことを「[打]{う}ち水」という。[昔]{むかし}から日本で行われてきた[習慣]{しゅうかん}で、今でも夏になると、店の前などで見ることがある。\n[打]{う}ち水をすると、なぜ[涼]{すず}しくなるのだろうか。水は[蒸発]{じょうはつ}するときに、まわりの[熱]{ねつ}をうばう。そのため、水をまいた[地面]{じめん}の[温度]{おんど}が下がり、その上の空気も少し[冷]{ひ}えるのである。\nただし、いつ水をまいてもいいわけではない。[日差]{ひざ}しが強い昼に水をまくと、水がすぐに[蒸発]{じょうはつ}して、かえってむし[暑]{あつ}く[感]{かん}じることがある。そのため、朝や夕方にまくのがよいとされている。\nまた、[打]{う}ち水には、お[客]{きゃく}さんを気持ちよく[迎]{むか}えるという意味もある。水をまいた店の前を通ると、きれいで[涼]{すず}しい[感]{かん}じがする。[打]{う}ち水は、[暑]{あつ}さを少しやわらげる[工夫]{くふう}であると同時に、人を[迎]{むか}える心を[表]{あらわ}す[習慣]{しゅうかん}でもあるのだ。",
              label:"An explanation (about 350 characters)"
            }
          ]
        },
        {
          h:"How the explanation works",
          body:[
            {
              list:[
                "**The question:** paragraph 2 asks it: なぜ[涼]{すず}しくなるのだろうか (why does it get cooler?).",
                "**Cause and effect:** water takes heat away as it evaporates ([蒸発]{じょうはつ}する), そのため the ground gets cooler, and so does the air above it. 〜のである marks the explanation.",
                "**The condition:** ただし opens paragraph 3. Not just any time (〜わけではない): at midday the water evaporates at once and it can feel more humid, so morning or evening is better. 〜とされている means “it is generally considered”.",
                "**The second meaning:** また adds another point: welcoming customers.",
                "**The summing-up:** the last sentence joins both ideas with 〜であると同時に〜でもある (both… and also…)."
              ]
            },
            {tip:"In an explanation, a question in the text (〜のだろうか) and the sentence after そのため are the two places detail questions love most."}
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Answer in Japanese, in one short sentence each, using the explanation 「[打]{う}ち水」.",
            {ol:["水をまくと、なぜ[涼]{すず}しくなりますか。（〜から）", "いつまくのがいいですか。", "[打]{う}ち水には、もう一つどんな意味がありますか。"]},
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Answering questions about a text",
          body:[
            "**A model answer for Your turn 3.** 1 水が[蒸発]{じょうはつ}するときに、まわりの[熱]{ねつ}をうばうからです。 2 朝か夕方です。 3 お[客]{きゃく}さんを気持ちよく[迎]{むか}えるという意味です。 Each answer comes right after a signal: なぜ…のだろうか, ただし…そのため and また.",
            "N3 reading questions come in a few kinds ([[comprehension-question]]), and each kind has its own place to look.",
            {
              table:[
                ["Question", "Asks for", "Where to look"],
                ["[筆者]{ひっしゃ}の言いたいことは何か", "The writer’s main point", "The last paragraph; sentences after しかし, つまり or 大切なのは"],
                ["「それ」とは何か", "What a pointing word refers to", "The sentence or clause just before it"],
                ["なぜ〜か / 〜のはどうしてか", "A reason", "Before から, ので or ため; after それは…からだ"],
                ["本文の[内容]{ないよう}と[合]{あ}っているものはどれか", "A detail that matches the text", "Check each option against one place in the text"]
              ]
            }
          ]
        },
        {
          h:"Two kinds of wrong option",
          body:[
            "Two kinds of wrong option come up again and again:",
            {
              list:[
                "**True, but not the point.** The option says something the text does say, but it is a detail, an example or the concession. In the essay, [同僚]{どうりょう}と食べる昼ごはんにもよさがある is true, but it is the もちろん part.",
                "**Same words, different meaning.** The option copies words from the text but changes the negative, the person or the time. [一人]{ひとり}で食べるのはさびしい is in the essay, but as the view the writer **used to** hold."
              ]
            },
            "So check each answer against a place in the text. Ask yourself: is this the writer’s view **now**, in the writer’s own words? Or is it something reported, conceded or given up?",
            {
              key:"Look for the point at the end, the turn after しかし, and the reason after から or ため, and always find the line that proves your answer."
            }
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l1-x6",
          after:2,
          type:"mcq",
          q:"「[最近]{さいきん}、紙の[手帳]{てちょう}を使う[若]{わか}い人が[増]{ふ}えているそうだ。それは、手で書くと[予定]{よてい}を[覚]{おぼ}えやすいからだという。」 What does それ refer to?",
          options:[
            {
              t:"The fact that more young people are using paper planners",
              ok:true,
              why:"それは〜からだ gives the reason for something that was just mentioned, and here that’s the increase. Put the increase in place of それ, and the sentence makes sense."
            },
            {t:"Writing by hand", why:"手で書く comes after それは, inside the reason. A word can’t refer to part of its own explanation."},
            {t:"Remembering plans", why:"[予定]{よてい}を[覚]{おぼ}えやすい is also part of the reason, so それ doesn’t point back to it."},
            {t:"Smartphones", why:"The text doesn’t mention smartphones. それ points back to something in the text, usually just before."}
          ]
        },
        {
          id:"e3u12-l1-x7",
          after:2,
          type:"order",
          q:"Put the sentences in order to make a short paragraph.",
          items:[
            {t:"日本語の新聞を読むのは、むずかしい。", why:"The topic sentence comes first. It says that reading Japanese newspapers is hard."},
            {t:"たとえば、一つの[記事]{きじ}に知らない漢字がたくさん出てくる。", why:"たとえば gives an example of the difficulty, so this sentence follows the topic."},
            {t:"しかし、毎日一つずつ読んでいると、同じ[言葉]{ことば}が何度も出てくることに気がつく。", why:"しかし turns from the difficulty to something more hopeful."},
            {t:"つまり、読めば読むほど、楽に読めるようになるのだ。", why:"つまり sums everything up: the more you read, the easier it gets. This is the main point, so it comes last."}
          ]
        },
        {
          id:"e3u12-l1-x8",
          after:5,
          type:"mcq",
          q:"In the essay 「[一人]{ひとり}の時間」, what does the writer most want to say ([筆者]{ひっしゃ}の言いたいこと)?",
          options:[
            {
              t:"You can choose to eat alone or with others to suit the day",
              ok:true,
              why:"大切なのは、どちらか一つに[決]{き}めることではない。その日の気分や[予定]{よてい}に[合]{あ}わせて[選]{えら}べばいいのだ。 The essay is [尾括型]{びかつがた}, so the writer makes this point at the end."
            },
            {
              t:"Eating alone is better than eating with colleagues",
              why:"Paragraph 2 gives the good points of eating alone, but paragraph 3 says that lunch with colleagues is good too. You get this wrong answer if you stop reading halfway."
            },
            {
              t:"If you don’t eat with colleagues, you can’t join the group",
              why:"The writer used to feel this way when they joined the company (〜ような気がしていた), but they don’t think so now."
            },
            {t:"More and more people eat lunch alone", why:"The writer reports this trend at the start (〜そうだ). It’s the topic of the essay, but not the writer’s point."}
          ]
        },
        {
          id:"e3u12-l7-x1",
          after:5,
          type:"type",
          q:"Type the connector that introduces an example: 「日本語には外来語が多い。（　）、「パン」はポルトガル語から来たことばだ。」",
          answer:"たとえば",
          accept:["例えば"],
          hint2:"It means “for example”, and starts with た.",
          hint:"The second sentence gives one case of the first.",
          wrongs:[
            {v:"つまり", why:"つまり restates the same idea in other words. The second sentence here gives one example, so use たとえば."},
            {v:"しかし", why:"しかし brings a contrast, but the second sentence doesn’t go against the first."}
          ],
          why:"たとえば introduces an example, and パン is one of the many loanwords.",
          book:"Write the connector: 日本語には外来語が多い。（　）、「パン」はポルトガル語から来たことばだ。"
        },
        {
          id:"e3u12-l7-x2",
          after:11,
          type:"type",
          q:"A park notice adds a condition. Type the written connector for a condition or exception: 「この[公園]{こうえん}ではバーベキューができます。（　）、[予約]{よやく}が[必要]{ひつよう}です。」",
          answer:"ただし",
          accept:["但し"],
          hint2:"Three kana, the written “however (only if)”: た…し.",
          hint:"Written notices use it to add a condition or an exception.",
          wrongs:[
            {v:"でも", why:"でも shows a contrast in spoken Japanese. When a notice adds a condition, it uses ただし."},
            {v:"ただ", why:"You’re close. ただ adds a small drawback (“but”). For a rule or condition on a notice, use the longer ただし."},
            {v:"そのため", why:"そのため gives a result. You don’t need a booking because barbecues are allowed. The booking is a condition."}
          ],
          why:"ただし adds a condition or an exception. You can have a barbecue, but only with a booking.",
          book:"Write the connector: この公園（こうえん）ではバーベキューができます。（　）、予約（よやく）が必要（ひつよう）です。"
        },
        {
          id:"e3u12-l7-x3",
          after:11,
          type:"mcq",
          say:"雨がたくさん降りました。そのため、電車が遅れました。",
          q:"Listen. What happened because of the rain?",
          options:[
            {t:"The trains were late", ok:true, why:"そのため introduces the result of the sentence before it."},
            {t:"It stopped raining", why:"The speaker doesn’t say that the rain stopped."},
            {t:"The trains were on time", why:"The speaker says that the trains were late: [遅]{おく}れました."},
            {t:"Nobody took the train", why:"The result is about the trains. The speaker doesn’t say anything about the passengers."}
          ],
          why:"You heard: [雨]{あめ}がたくさん[降]{ふ}りました。そのため、[電車]{でんしゃ}が[遅]{おく}れました。 (It rained a lot. Because of that, the trains were late.)",
          book:"In the app you hear: 雨がたくさん降りました。そのため、電車が遅れました。(あめがたくさんふりました。そのため、でんしゃがおくれました。) What happened because of the rain?"
        },
        {
          id:"e3u12-l7-x4",
          after:11,
          type:"mcq",
          say:"大切なのは、たくさん読むことではなく、毎日読むことだと思います。",
          q:"Listen. What does the speaker think matters?",
          options:[
            {t:"Reading every day", ok:true, why:"In 大切なのは、AではなくBだ, B is the speaker’s point."},
            {t:"Reading a lot", why:"“Reading a lot” is the A in AではなくB, so the speaker says that it’s not what matters."},
            {t:"Reading only easy books", why:"The speaker doesn’t mention how hard the books are."},
            {t:"Not reading at all", why:"ではなく only sets aside “a lot”. The speaker still wants you to read."}
          ],
          why:"You heard: [大切]{たいせつ}なのは、たくさん[読]{よ}むことではなく、[毎日]{まいにち}[読]{よ}むことだと[思]{おも}います。 (What matters is not reading a lot, but reading every day.)",
          book:"In the app you hear: 大切なのは、たくさん読むことではなく、毎日読むことだと思います。(たいせつなのは、たくさんよむことではなく、まいにちよむことだとおもいます。) What does the speaker think matters?"
        }
      ],
      apply:{
        intro:"Use the shapes, the endings and the connectors on real Japanese texts.",
        tasks:[
          {
            t:"Make a connector map",
            how:[
              "Take the text you chose for Lesson 1’s task “Find the shape of a real text”, or any short Japanese essay, and list every connector (しかし, たとえば, そのため…).",
              "Next to each, write what it signals: contrast, example, result, adding, summing up, exception.",
              "Then list every ending that shows a view (〜と思う, 〜べきだ, 〜のではないだろうか) and every reported view (〜そうだ, 〜と言われている)."
            ],
            write:"Connectors and what they signal… Writer’s views… Reported views…"
          },
          {
            t:"Write a 200-character opinion in the [尾括型]{びかつがた} shape",
            how:[
              "Choose a small topic: paper or screens, mornings or evenings, studying alone or with others.",
              "Write a common view, your experience, a concession with もちろん or たしかに, then しかし and your point with 大切なのは… or 〜のではないだろうか.",
              "Count the characters, and check that your point is in the last sentence.",
              "Model (about 200 characters): [最近]{さいきん}、紙の本を読む人が[減]{へ}っていると言われている。私も、スマホで読むことが多い。たしかに、スマホは[軽]{かる}くて[便利]{べんり}だ。いつでもどこでも読める。しかし、紙の本には、ページをめくる楽しさや、どこまで読んだかが手で分かるよさがある。大切なのは、どちらがいいかを[決]{き}めることではなく、読む時間を毎日持つことではないだろうか。",
              "Check yours. Start with a reported view (〜と言われている or 〜そうだ). Make a concession with たしかに or もちろん, and put しかし before your own turn. Give your point in the last sentence, and use the plain style (だ, である) throughout."
            ],
            write:"[最近]{さいきん}、… しかし、… もちろん、… 大切なのは、…"
          }
        ],
        proof:"A connector map of one real text, and a 200-character opinion of your own with the point in the last sentence."
      }
    },
    {
      id:"e3u12-l2",
      title:"Brochures and notices: finding what fits",
      minutes:55,
      hook:{
        q:"A flyer for a free event says 「[参加費]{さんかひ}[無料]{むりょう}・[先着]{せんちゃく}20名」. What does it mean?",
        options:[
          "Free to take part; the first 20 people to sign up get a place",
          "20 yen to take part; anyone can come",
          "Free for the first 20 minutes",
          "Free for groups of 20 or more"
        ],
        answer:0,
        reveal:"**Free, and the first 20 people get a place.** [参加費]{さんかひ} is the fee for taking part, [無料]{むりょう} means free, and [先着]{せんちゃく}20名 means “the first 20 people to arrive or apply” (名 counts people politely). Practical texts are full of short set words like these, and one of them often decides the answer. This lesson reads a brochure and a notice, and you write a notice of your own."
      },
      goals:[
        "Find the one option in a brochure that fits a list of conditions",
        "Read the short words that decide a notice (のみ, [定員]{ていいん}, [要]{よう}[予約]{よやく}, [不可]{ふか}…)",
        "Write a short notice of your own"
      ],
      learn:[
        {
          h:"Information retrieval: the question decides",
          body:[
            {lead:"In a brochure or an advertisement you never need everything. You need the one line that fits your conditions."},
            "The JLPT N3 information-retrieval item gives a text of about 600 characters, such as an advertisement or a brochure, and a question about a person with conditions. The conditions are what they want, when they are free and how much they can pay. Real life is the same: a schedule, a list of classes, a choice of plans.",
            {
              ol:[
                "**Read the question first**, and note each condition: who, when, how much, what.",
                "**Scan for the strictest condition** (often the day or the time), and cross out every option that fails it.",
                "**Check the options that are left** against the other conditions, one at a time.",
                "**Read the notes last but carefully**: lines marked ※, sentences with ただし, and small words like 〜のみ (only) or 〜以上 (or more). They often decide the answer."
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 352\"><defs><marker id=\"u12a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">Filter by conditions</text><rect class=\"d-panel\" x=\"8\" y=\"30\" width=\"324\" height=\"52\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"52\">Four classes: ① ② ③ ④</text><text class=\"s\" x=\"20\" y=\"72\">Start with every option</text><path class=\"d-ink\" d=\"M170 84 V100\" stroke-width=\"2\" marker-end=\"url(#u12a)\"/><rect class=\"d-lup\" x=\"8\" y=\"104\" width=\"324\" height=\"52\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"126\">The strictest condition first</text><text class=\"s\" x=\"20\" y=\"146\">Often the day or time: cross out what fails</text><path class=\"d-ink\" d=\"M170 158 V174\" stroke-width=\"2\" marker-end=\"url(#u12a)\"/><rect class=\"d-lup\" x=\"8\" y=\"178\" width=\"324\" height=\"52\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"200\">Read the notes: のみ, ※</text><text class=\"s\" x=\"20\" y=\"220\">A note can rule out a class that looked fine</text><path class=\"d-ink\" d=\"M170 232 V248\" stroke-width=\"2\" marker-end=\"url(#u12a)\"/><rect class=\"d-sage\" x=\"8\" y=\"252\" width=\"324\" height=\"52\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"274\">One class is left</text><text class=\"s\" x=\"20\" y=\"294\">Check it against every other condition</text><text x=\"170\" y=\"334\" text-anchor=\"middle\" class=\"s\">One condition at a time, notes included</text></svg>",
              alt:"A flow of four boxes. Start with four classes, one to four. Use the strictest condition first, often the day or the time, and cross out every class that fails it. Read the notes, のみ and ※: a note can rule out a class that looked fine. One class is left; check it against every other condition.",
              cap:"The method for Hiroyuki-san’s question below: cross out, then check what is left."
            }
          ]
        },
        {
          h:"Read it: a community center brochure",
          body:[
            "Question first: Hiroyuki-san works on weekdays until 7 p.m., so he is free only on weekends after 12 noon. He can pay up to 2,500 yen in total, and he isn’t studying Japanese. Which class can he take?",
            {
              ex:"みどり[市民]{しみん}センター　春の教室\n\n① はじめての料理教室\n　土曜日　10:00～12:00　[全]{ぜん}4[回]{かい}　3,000円（[材料費]{ざいりょうひ}）　[定員]{ていいん}16名\n② やさしいヨガ\n　水曜日　19:00～20:00　[全]{ぜん}6[回]{かい}　2,400円　[定員]{ていいん}20名\n③ 写真の[撮]{と}り方[入門]{にゅうもん}\n　日曜日　14:00～16:00　[全]{ぜん}4[回]{かい}　2,000円　[定員]{ていいん}12名\n④ 日本語で話そう\n　土曜日　14:00～15:30　[全]{ぜん}8[回]{かい}　[無料]{むりょう}　[定員]{ていいん}15名\n\n※ 料金は[全]{ぜん}[回]{かい}分です。[初回]{しょかい}に[払]{はら}ってください。\n※ [定員]{ていいん}になり[次第]{しだい}、[締]{し}め切ります。\n※ ①はエプロン、③はカメラかスマートフォンを持ってきてください。\n※ ④は日本語を勉強している方のみ[参加]{さんか}できます。",
              label:"Practice text: a brochure (about 300 characters)"
            }
          ]
        },
        {
          h:"Solving Hiroyuki-san’s question",
          body:[
            {
              list:[
                "**Strictest condition, the time:** ① is on Saturday morning and ② on a Wednesday evening, so both are out.",
                "**The notes:** ④ is on Saturday afternoon and free, but 〜のみ means only people studying Japanese can join. Hiroyuki-san isn’t, so it is out.",
                "**What is left:** ③ is on Sunday afternoon, and 2,000 yen for all four sessions (料金は[全]{ぜん}[回]{かい}分です) is under his limit. **The answer is ③.**",
                "**Other details:** you pay at the first session ([初回]{しょかい}), and a class closes as soon as it is full ([定員]{ていいん}になり[次第]{しだい}、[締]{し}め切ります), so applying early matters."
              ]
            },
            "Strategy check: Hiroyuki-san’s three conditions (time, price, who may join) each removed a class, and a note, not the table, decided the last one. This is typical of information retrieval. The table gives you the candidates, and the notes decide between them.",
            {
              tip:"The notes matter most in price questions. Here, [全]{ぜん}[回]{かい}分 tells you the price is for the whole course, not for each session. If it said 1[回]{かい} 1,000円, a four-session class would cost 4,000 yen."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Use the brochure. For each person, write the class number that fits (or “none”), and the word or detail that decided it.",
            {
              ol:[
                "Dewi is studying Japanese. She is free all day on Saturdays and can pay up to 3,000 yen in total.",
                "Toby is free only on weekday evenings. He can pay up to 2,000 yen.",
                "Aoi is free on Sundays. She has no camera, only a smartphone."
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Words that decide a notice",
          body:[
            "**Answers to Your turn 1.** 1 Both ① and ④. ① is on Saturday morning for 3,000 yen. ④ is on Saturday afternoon and free, and the note 〜のみ lets her join, because she studies Japanese. 2 None. ② is on a Wednesday evening, but it costs 2,400 yen, over his limit. 3 ③: it is on Sunday, and the note says カメラかスマートフォン, so her phone is enough.",
            "Notices and brochures use a small set of words again and again. They are short, often kanji only, and easy to miss.",
            {
              table:[
                ["Word", "Meaning", "Example"],
                ["[申]{もう}し[込]{こ}み", "application, sign-up", "[申]{もう}し[込]{こ}みは[受付]{うけつけ}で"],
                ["[締]{し}め切り", "deadline; closing", "5日[締]{し}め切り"],
                ["[定員]{ていいん}", "the number of places", "[定員]{ていいん}20名"],
                ["[先着順]{せんちゃくじゅん}", "first come, first served", "[先着順]{せんちゃくじゅん}で[受]{う}け[付]{つ}けます"],
                ["〜のみ", "only", "会員のみ"]
              ]
            }
          ]
        },
        {
          h:"More notice words: limits, rules and the weather",
          body:[
            "Five more come up just as often: when a thing is limited, needed, allowed or canceled.",
            {
              table:[
                ["Word", "Meaning", "Example"],
                ["〜に[限]{かぎ}り", "only, limited to", "[今日]{きょう}に[限]{かぎ}り[半額]{はんがく}"],
                ["[要]{よう}[予約]{よやく} / [予約]{よやく}[不要]{ふよう}", "booking needed; no booking needed", "見学は[要]{よう}[予約]{よやく}"],
                ["〜[可]{か} / 〜[不可]{ふか}", "allowed; not allowed", "写真[撮影]{さつえい}[不可]{ふか}"],
                ["[雨天]{うてん}中止", "canceled if it rains", "[雨天]{うてん}中止の[場合]{ばあい}は…"],
                ["[初回]{しょかい}", "the first session", "[初回]{しょかい}に[払]{はら}う"]
              ]
            },
            "Some also show up as grammar you know: 〜[次第]{しだい} (as soon as) in [定員]{ていいん}になり[次第]{しだい}, and 〜[場合]{ばあい} (in the case of) in [雨天]{うてん}中止の[場合]{ばあい}. Read them as conditions: “if this happens, then that”."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write each notice line in Japanese, with the short notice words from the table.",
            {ol:["Members only.", "First come, first served. 30 places.", "Canceled if it rains.", "Booking needed.", "No photos allowed."]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"A notice at the pool",
          body:[
            "**Answers to Your turn 2.** 1 会員のみ。 2 [先着順]{せんちゃくじゅん}。[定員]{ていいん}30名。 3 [雨天]{うてん}中止。 4 [要]{よう}[予約]{よやく}。 5 写真[撮影]{さつえい}[不可]{ふか}。 Notices drop verbs and particles wherever they can, so a whole rule fits in a few kanji.",
            "Here is a notice of the kind you see on a door or a website. Read the question first, then check one condition at a time.",
            {
              ex:"[市民]{しみん}プール　夏の[利用]{りよう}[案内]{あんない}\n\n[期間]{きかん}：7月20日～8月31日\n時間：9:00～17:00（[入場]{にゅうじょう}は16:30まで）\n料金：[大人]{おとな}400円　中学生以下200円\n\n※ 雨の日も[営業]{えいぎょう}します。ただし、[雷]{かみなり}のときは[一時]{いちじ}中止します。\n※ 小学3年生以下の子どもは、[大人]{おとな}といっしょに[入場]{にゅうじょう}してください。\n※ 8月の月曜日は休みです。",
              label:"A notice (about 150 characters)"
            },
            {
              list:[
                "**When:** July 20 to August 31, 9:00 to 17:00, but the last entry ([入場]{にゅうじょう}) is at 16:30.",
                "**How much:** 400 yen for adults; 200 yen for junior high school students and younger (以下 includes the level named).",
                "**The notes:** open on rainy days, ただし closed for a while in a thunderstorm; children in the third grade or younger come in with an adult; closed on Mondays in August."
              ]
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write a short notice of your own, of four or five lines, for an event you could run: a language exchange, a cleanup, a movie night.",
            "Include: the name of the event, the date and time, the fee, how many people can come, and one note with ※.",
            "Check yours. Write dates and times in the 7月20日（土）・10:00～12:00 style. Show the fee with [参加費]{さんかひ} or [無料]{むりょう}, and the number of people with [定員]{ていいん} and 名. Use one note word from this lesson (のみ, [要]{よう}[予約]{よやく}, [雨天]{うてん}中止…).",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"A model notice",
          body:[
            "**A model answer for Your turn 3.**",
            {
              ex:"[日本語]{にほんご}と[英語]{えいご}の[交流会]{こうりゅうかい}\n\n日時：6月14日（土）14:00～16:00\n[場所]{ばしょ}：みどり[市民]{しみん}センター　2[階]{かい}\n[参加費]{さんかひ}：[無料]{むりょう}\n[定員]{ていいん}：20名（[先着順]{せんちゃくじゅん}）\n※ [要]{よう}[予約]{よやく}。6月10日までに[受付]{うけつけ}で[申]{もう}し[込]{こ}んでください。",
              label:"Example: a model notice"
            },
            "Compare yours line by line: every condition a reader needs is there, and each fits in a few words.",
            {key:"Question first, conditions one by one, notes last: in a brochure or a notice, the notes usually decide."}
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l2-x1",
          after:2,
          type:"mcq",
          q:"Using the brochure, which class can Hiroyuki-san take? (Free on weekends after 12 noon; 2,500 yen or less in total; not studying Japanese.)",
          options:[
            {t:"③, the photo class", ok:true, why:"The class is on Sunday, 14:00–16:00, so it’s after noon. The whole course costs 2,000 yen, which is under 2,500 yen."},
            {t:"①, the cooking class", why:"① is on Saturday morning (10:00–12:00), before noon, and costs 3,000 yen."},
            {t:"②, the yoga class", why:"② is on Wednesday evening, but Hiroyuki-san works until 7 p.m. on weekdays."},
            {t:"④, the Japanese conversation class", why:"④ is on Saturday afternoon and free, but the note says 日本語を勉強している方のみ, so only people studying Japanese can join."}
          ]
        },
        {
          id:"e3u12-l2-x2",
          after:2,
          type:"number",
          q:"Cheska signs up for ① and ③. How much does she pay in total?",
          answer:5000,
          tol:0,
          unit:"yen",
          why:"The note says 料金は[全]{ぜん}[回]{かい}分です, so the price is for the whole course. ① is 3,000 yen and ③ is 2,000 yen: 3,000 + 2,000 = 5,000 yen.",
          wrongs:[
            {
              v:20000,
              tol:0,
              why:"You multiplied by the number of sessions (3,000 × 4 + 2,000 × 4). The note [全]{ぜん}[回]{かい}分 says that each price already covers all the sessions."
            },
            {v:3000, tol:0, why:"You’ve only counted ①. Add ③ (2,000 yen) as well."},
            {v:7400, tol:0, why:"You may have added ② (2,400 yen). Cheska only chose ① and ③."}
          ],
          hint2:"Read the first ※ note, then add the two prices."
        },
        {
          id:"e3u12-l2-x3",
          after:5,
          type:"mcq",
          q:"What does the note 「[定員]{ていいん}になり[次第]{しだい}、[締]{し}め切ります。」 mean?",
          options:[
            {
              t:"Applications close as soon as the class is full",
              ok:true,
              why:"[定員]{ていいん} is the number of places, 〜[次第]{しだい} means “as soon as”, and [締]{し}め切る means to close applications."
            },
            {t:"The class starts as soon as enough people apply", why:"[締]{し}め切ります is about closing applications. It doesn’t say when the class starts."},
            {t:"You must apply by a fixed deadline", why:"The note doesn’t give a date. With 〜[次第]{しだい}, applications close when the class becomes full."},
            {t:"Late arrivals are not allowed in", why:"[定員]{ていいん} is about the number of places. The note doesn’t mention people who arrive late."}
          ]
        },
        {
          id:"e3u12-l2-x4",
          after:5,
          type:"match",
          q:"Match each notice word to its meaning.",
          pairs:[
            ["[定員]{ていいん}", "The number of places", "[定員]{ていいん}20名 means that there are twenty places."],
            ["[締]{し}め切り", "The deadline, or closing", "5日[締]{し}め切り means that applications close on the 5th."],
            ["[先着順]{せんちゃくじゅん}", "First come, first served", "[先着順]{せんちゃくじゅん}で[受]{う}け[付]{つ}けます means that people get places in the order in which they arrive or apply."],
            ["[要]{よう}[予約]{よやく}", "Booking needed", "[要]{よう} means “needed”, and [予約]{よやく} means “booking”."],
            ["[雨天]{うてん}中止", "Canceled if it rains", "[雨天]{うてん} means “rainy weather”, and 中止 means “cancellation”."]
          ]
        },
        {
          id:"e3u12-l2-x9",
          after:7,
          type:"type",
          q:"Type the reading of 先着順 (first come, first served) in hiragana. Write it from memory: the box checks the reading.",
          answer:"せんちゃくじゅん",
          hint:"Three on-readings in a row.",
          hint2:"It starts with せん.",
          wrongs:[{v:"せんちゃくしゅん", why:"The last part is read じゅん, with the voiced じ."}, {v:"さきちゃくじゅん", why:"In this word 先 uses its on-reading, せん."}],
          why:"[先着順]{せんちゃくじゅん} means in order of arrival (or of application).",
          book:"Write the reading of 先着順 in hiragana."
        },
        {
          id:"e3u12-l2-x10",
          after:7,
          type:"type",
          q:"Type the written word for “only” that notices use: 「会員（　）」 (members only)",
          answer:"のみ",
          hint2:"Not だけ: the written word, two kana starting with の.",
          hint:"Two hiragana, used in writing.",
          wrongs:[{v:"だけ", why:"だけ also means “only”, but it belongs to everyday speech. Notices and brochures use のみ."}],
          why:"〜のみ is the written word for “only”, as in 会員のみ and 日本語を勉強している方のみ.",
          book:"Write the notice word for “only”: 会員（　）"
        },
        {
          id:"e3u12-l2-x11",
          after:7,
          type:"mcq",
          q:"A pool notice says 「[大人]{おとな}400円　中学生以下200円」. An adult comes with a child in the second grade of elementary school. How much do they pay together?",
          options:[
            {t:"600 yen", ok:true, why:"The adult pays 400 yen, and the child pays 200 yen (中学生以下): 400 + 200 = 600."},
            {t:"800 yen", why:"The child doesn’t pay the adult price. 中学生以下 costs 200 yen."},
            {t:"400 yen", why:"You’ve only counted the adult. The child pays 200 yen too."},
            {t:"200 yen", why:"You’ve only counted the child. The adult pays 400 yen as well."}
          ]
        },
        {
          id:"e3u12-l2-x12",
          after:7,
          type:"mcq",
          q:"A pool notice says 「雨の日も[営業]{えいぎょう}します。ただし、[雷]{かみなり}のときは[一時]{いちじ}中止します」. It is raining, with no thunder, on a Saturday in July. Is the pool open?",
          options:[
            {t:"Yes, it is open", ok:true, why:"雨の日も[営業]{えいぎょう}します means that the pool is open on rainy days too. It only closes for a while if there’s thunder ([雷]{かみなり})."},
            {t:"No, it is closed when it rains", why:"The first note says the opposite: 雨の日も[営業]{えいぎょう}します."},
            {t:"Only for children", why:"The notes don’t say that rainy days are only for children."},
            {t:"Only in the afternoon", why:"The pool’s hours don’t change with the weather."}
          ]
        },
        {
          id:"e3u12-l2-x13",
          after:7,
          type:"mcq",
          say:"この教室は、日本語を勉強している方のみ参加できます。",
          q:"Listen. Who can join the class?",
          options:[
            {t:"Only people who are studying Japanese", ok:true, why:"〜のみ means “only”, so 日本語を勉強している方のみ means “only people who are studying Japanese”."},
            {t:"Anyone except people studying Japanese", why:"のみ means that only these people can join. It doesn’t keep them out."},
            {t:"Japanese teachers", why:"The class is for people who study Japanese, not for people who teach it."},
            {t:"Everyone, for free", why:"The speaker says who may join, but doesn’t mention the price."}
          ],
          why:"You heard: この[教室]{きょうしつ}は、[日本語]{にほんご}を[勉強]{べんきょう}している[方]{かた}のみ[参加]{さんか}できます。 (Only people studying Japanese can join this class.)",
          book:"In the app you hear: この教室は、日本語を勉強している方のみ参加できます。(このきょうしつは、にほんごをべんきょうしているかたのみさんかできます。) Who can join the class?"
        },
        {
          id:"e3u12-l2-x14",
          after:9,
          type:"mcq",
          say:"雨の場合は、中止になります。",
          q:"Listen. What happens if it rains?",
          options:[
            {t:"The event is canceled", ok:true, why:"〜の[場合]{ばあい}は means “in the case of”, and 中止 means canceled."},
            {t:"The event moves indoors", why:"The speaker doesn’t say anything about moving the event."},
            {t:"The event starts later", why:"The speaker says that it’ll be canceled, not that it’ll be delayed."},
            {t:"Bring an umbrella", why:"The speaker doesn’t give any advice about umbrellas, only the rule."}
          ],
          why:"You heard: [雨]{あめ}の[場合]{ばあい}は、[中止]{ちゅうし}になります。 (If it rains, it will be canceled.)",
          book:"In the app you hear: 雨の場合は、中止になります。(あめのばあいは、ちゅうしになります。) What happens if it rains?"
        }
      ],
      apply:{
        intro:"Practice on a real practical text.",
        tasks:[
          {
            t:"Solve a real information question",
            how:[
              "Find a Japanese brochure, schedule, class list or price plan (a website, a flyer or a photo).",
              "Write a person with three conditions (a day, a time, a budget), like Hiroyuki-san.",
              "Find the right option by crossing out, then check the notes (※, のみ, ただし). Write which word decided it."
            ],
            write:"Conditions… crossed out… the answer… the deciding word…"
          }
        ],
        proof:"One real practical text, solved with your conditions, and the word that decided it."
      }
    },
    {
      id:"e3u12-l8",
      title:"Work emails and short stories",
      minutes:60,
      hook:{
        q:"A work email ends: 「お[手数]{てすう}ですが、10日までにご[返信]{へんしん}ください。」 Which part must you act on?",
        options:["Reply by the 10th", "Thank the writer", "Wait until the 10th", "Nothing: it is only a greeting"],
        answer:0,
        reveal:"**Reply by the 10th.** お[手数]{てすう}ですが (sorry to trouble you, but) warns that a request is coming, and までに gives the deadline. Polite emails wrap requests in set phrases, so learning the phrases tells you where to look. This lesson reads a work email, writes a reply, and then reads a short story for what it leaves unsaid."
      },
      goals:[
        "Find the request, the deadline and the changes in a polite work email, and write a short reply",
        "Infer feelings and reasons in a short story from actions, speech and the ending",
        "Read negatives that don’t mean “no”: 〜ないことはない, 〜とは[限]{かぎ}らない and 〜なくてもいい"
      ],
      learn:[
        {
          h:"Read it: an email at work",
          body:[
            "Work emails wrap their request in polite language. Here Hiroyuki-san, Mrs. Satō’s son and a manager at a logistics company in Osaka, writes to the new employees in his department. Find the request, the deadline and any change.",
            {
              ex:"[件名]{けんめい}：[研修]{けんしゅう}の[日程]{にってい}[変更]{へんこう}について\n\n新入社員の[皆様]{みなさま}\n\nお[疲]{つか}れさまです。[物流部]{ぶつりゅうぶ}の[佐藤]{さとう}です。\n来週の新人[研修]{けんしゅう}の[日程]{にってい}が、[次]{つぎ}のように[変更]{へんこう}になりました。\n\n[変更]{へんこう}前：4月8日（木）13時～17時\n[変更]{へんこう}後：4月9日（金）10時～15時（昼休みを[含]{ふく}みます）\n\n会場は[変]{か}わらず、本社[3階]{さんがい}の[会議室]{かいぎしつ}です。\nお[手数]{てすう}ですが、[参加]{さんか}できるかどうか、4月5日（月）までにこのメールにご[返信]{へんしん}いただけますでしょうか。\nなお、昼食は[各自]{かくじ}でご用意ください。\nご不明な[点]{てん}がありましたら、[佐藤]{さとう}までお知らせください。\n\nよろしくお[願]{ねが}いいたします。\n[佐藤]{さとう}",
              label:"An email from Hiroyuki-san"
            }
          ]
        },
        {
          h:"The set phrases in the email",
          body:[
            "The email wraps its request in set phrases. Their keigo forms are taught in Unit 10, Lesson 10 ({{keigo-in-practice}}).",
            {
              table:[
                ["Phrase", "What it does"],
                ["お[疲]{つか}れさまです", "A standard greeting between colleagues at the start of a work email"],
                ["〜について ([件名]{けんめい})", "The subject: “about the change to the training schedule”"],
                ["お[手数]{てすう}ですが", "“Sorry to trouble you, but…”: a request is coming"],
                ["ご[返信]{へんしん}いただけますでしょうか", "“Could you kindly reply?”: the request itself, in humble keigo ([[kenjougo]])"],
                ["なお", "“Also, please note”: adds one more piece of information"],
                ["[各自]{かくじ}でご用意ください", "Each person should arrange their own (lunch)"]
              ]
            },
            {
              list:[
                "**What changed:** the day and the times. Thursday 13:00–17:00 becomes Friday 10:00–15:00, lunch break included.",
                "**What stayed the same:** the place, the meeting room on the third floor of the head office (会場は[変]{か}わらず).",
                "**What you must do:** reply to this email by Monday, April 5, saying whether you can attend.",
                "**What else:** bring or buy your own lunch."
              ]
            }
          ]
        },
        {
          h:"The shape of a work email",
          body:[
            "Most Japanese work emails have the same shape, so you can find each part quickly. The parts are the subject ([件名]{けんめい}), the person or group it is to (〇〇[様]{さま}, [皆様]{みなさま}), a greeting (お[疲]{つか}れさまです between colleagues, お世話になっております to people outside the company), who is writing, the message, a closing such as よろしくお[願]{ねが}いいたします, and the writer’s name.",
            {tip:"In a polite email, look for お[手数]{てすう}ですが, 〜ていただけますか, 〜てください and a date with までに. That is almost always the part you must act on."}
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Copy the Japanese words from Hiroyuki-san’s email that give each of these.",
            {ol:["The request: what the new employees must do.", "The deadline.", "The one extra note, added after なお."]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Replying to a work email",
          body:[
            "**Answers to Your turn 1.** 1 [参加]{さんか}できるかどうか…ご[返信]{へんしん}いただけますでしょうか (reply saying whether you can attend). 2 4月5日（月）までに. 3 昼食は[各自]{かくじ}でご用意ください (bring or buy your own lunch).",
            "A reply follows the same shape as the email, but shorter. Answer exactly what was asked, and nothing more.",
            {
              table:[
                ["Part", "Example"],
                ["Subject", "Re: [研修]{けんしゅう}の[日程]{にってい}[変更]{へんこう}について"],
                ["To", "[佐藤]{さとう}さん"],
                ["Greeting and name", "お[疲]{つか}れさまです。[営業部]{えいぎょうぶ}のグエンです。"],
                ["Thanks", "ご[連絡]{れんらく}ありがとうございます。"],
                ["The answer", "4月9日の[研修]{けんしゅう}に[参加]{さんか}できます。"],
                ["Closing", "よろしくお[願]{ねが}いいたします。"]
              ]
            },
            "To a colleague you use さん; to someone outside the company, [様]{さま}. Keep the polite です・ます style all the way through."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "You are a new employee, and you **can’t** attend on April 9 because you have a hospital appointment. Write a short reply to Hiroyuki-san.",
            "Check yours. The subject starts with Re:. Begin with お[疲]{つか}れさまです and your name, and thank the sender for the message. Give a clear answer with an apology ([申]{もう}し[訳]{わけ}ありませんが) and a short reason. End with よろしくお[願]{ねが}いいたします.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"A model reply",
          body:[
            "**A model answer for Your turn 2.** 「[件名]{けんめい}：Re: [研修]{けんしゅう}の[日程]{にってい}[変更]{へんこう}について　[佐藤]{さとう}さん　お[疲]{つか}れさまです。新入社員のグエンです。ご[連絡]{れんらく}ありがとうございます。[申]{もう}し[訳]{わけ}ありませんが、4月9日は病院の[予約]{よやく}があるため、[研修]{けんしゅう}に[参加]{さんか}できません。よろしくお[願]{ねが}いいたします。」 〜ため gives the reason in a written, polite way."
          ]
        },
        {
          h:"Read it: a short story",
          body:[
            "N3 stories are usually in the plain style, with speech in 「」. Read once for the gist, then again for why people act as they do. This one is from Yến’s years at a software company, before Shioura.",
            {
              ex:"[傘]{かさ}\n\n朝から雨が[降]{ふ}っていた。イエンは駅の[改札]{かいさつ}を出たところで、[傘]{かさ}を電車の中に[忘]{わす}れてきたことに気がついた。\n「しまった……。」\n会社までは歩いて10分かかる。走ればなんとかなるだろうと思ったとき、後ろから[声]{こえ}がした。\n「よかったら、これ、使ってください。」\n[振]{ふ}り[向]{む}くと、高校生ぐらいの男の子が、ビニール[傘]{かさ}を[差]{さ}し出していた。\n「え、でも、あなたは？」\n「ぼくの学校、すぐそこなので。走れば[大丈夫]{だいじょうぶ}です。」\n男の子はそう言うと、イエンが何か言う前に、雨の中へ走っていってしまった。\n[返]{かえ}したくても、名前も知らない。その日から、イエンは自分の[傘]{かさ}のほかに、あのビニール[傘]{かさ}も持って家を出るようになった。\n一週間後の夕方、会社からの帰り道で、急に強い雨が[降]{ふ}ってきた。駅前のコンビニの前で、あの男の子が[困]{こま}った[顔]{かお}で空を見ていた。イエンはかばんからビニール[傘]{かさ}を出して、[笑]{わら}って言った。\n「今度は、私の[番]{ばん}ですね。」",
              label:"A short story (about 380 characters)"
            }
          ]
        },
        {
          h:"Following the story",
          body:[
            {
              list:[
                "**Gist:** Yến forgets her umbrella; a high-school boy lends her his and runs off; a week later she lends it back to him in the rain.",
                "**Why does he give it away?** His school is close, so he can run: ぼくの学校、すぐそこなので.",
                "**走っていってしまった:** [[te-shimau|〜てしまう]] shows it happened before she could do anything.",
                "**Why two umbrellas?** The text doesn’t say “to give it back”, but [返]{かえ}したくても、名前も知らない tells you why: she can’t find him, so she carries it in case they meet. 〜ようになった marks the new habit ([[you-ni-naru]]).",
                "**The last line:** 今度は、私の[番]{ばん}ですね. [番]{ばん} is a turn: now it is her turn to help. The story ends where it began, with an umbrella offered in the rain."
              ]
            }
          ]
        },
        {
          h:"Reading what a story doesn’t say",
          body:[
            "Stories leave things out on purpose. N3 questions often ask how someone feels or why they act, and the answer is in actions, speech and grammar, not in a word like “happy”.",
            {
              table:[
                ["Clue", "In the story", "What it tells you"],
                ["An action", "ビニール[傘]{かさ}も持って家を出るようになった", "She wants to return the umbrella"],
                ["Speech style", "ぼく, and です・ます to a stranger", "A boy speaking politely to an adult he doesn’t know"],
                ["Grammar", "走っていってしまった", "He left before she could answer"],
                ["The ending", "今度は、私の[番]{ばん}ですね", "Kindness passed back: the story ends the way it began"]
              ]
            },
            {
              tip:"Japanese stories often skip 「と言った」. Decide who is speaking from the style (ぼく, casual or polite), from what the person knows, and from the turn order."
            }
          ]
        },
        {
          h:"Negatives that don’t mean “no”",
          body:[
            "Practical texts and stories at N3 like partial and double negatives. Read them slowly: the answer often depends on one.",
            {
              table:[
                ["Pattern", "Meaning", "Example"],
                ["〜ないことはない", "It’s not that… not: so yes, but with doubt", "行けないことはない。(I could go.)"],
                ["〜とは[限]{かぎ}らない", "Not necessarily", "高い[薬]{くすり}がよく[効]{き}くとは[限]{かぎ}らない。"],
                ["〜わけではない", "It doesn’t mean that…; not entirely", "肉がきらいなわけではない。"],
                ["〜なくてもいい", "You don’t have to", "[予約]{よやく}しなくてもいい。"],
                ["〜ずに", "Without doing", "朝ごはんを食べずに出かけた。"]
              ]
            },
            "〜ないことはない is a yes: the speaker can, but isn’t eager or isn’t sure. 〜わけではない is taught in Unit 10, Lesson 7 ({{partial-negation}}); 〜とは[限]{かぎ}らない works the same way, saying “not always”."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Say each sentence in Japanese with the pattern in parentheses.",
            {
              ol:[
                "I could eat it (but I don’t really want to). (〜ないことはない, 食べられる)",
                "Expensive restaurants aren’t necessarily good. (〜とは[限]{かぎ}らない)",
                "You don’t have to book. (〜なくてもいい)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Answers to Your turn 3",
          body:[
            "1 食べられないことはないです。 2 高い店がおいしいとは[限]{かぎ}りません。 (or …いいとは[限]{かぎ}りません) 3 [予約]{よやく}しなくてもいいです。 In each, the negative softens or limits the idea: none of them is a plain “no”.",
            {
              table:[
                ["✗ Mistake", "✓ Correct", "Why"],
                ["たべないことはない (for “I could eat it”)", "食べられないことはない", "“Could” needs the potential form: 食べられる."],
                ["たかいみせはおいしくないとかぎらない", "高い店がおいしいとは[限]{かぎ}らない", "とは[限]{かぎ}らない follows the positive idea."],
                ["よやくしないでもいい", "[予約]{よやく}しなくてもいい", "“Don’t have to” is the なくても form."]
              ]
            },
            "The mistakes are written in hiragana so that you don’t learn a wrong form with kanji.",
            {
              key:"For emails: find the request, the deadline and the changes. For stories: actions, speech and the ending tell you what the words don’t."
            }
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l2-x5",
          after:4,
          type:"mcq",
          q:"In Hiroyuki-san’s email, what must the new employees do by April 5?",
          options:[
            {
              t:"Reply to the email, saying whether they can attend",
              ok:true,
              why:"Hiroyuki-san asks them for a reply and gives the deadline: [参加]{さんか}できるかどうか、4月5日（月）までにこのメールにご[返信]{へんしん}いただけますでしょうか."
            },
            {t:"Come to the training", why:"The training is on April 9. By April 5, they only have to reply."},
            {t:"Book the meeting room", why:"The room stays the same (会場は[変]{か}わらず), and nobody is asked to book it."},
            {t:"Order lunch from Hiroyuki-san", why:"昼食は[各自]{かくじ}でご用意ください means that each person brings or arranges their own lunch."}
          ]
        },
        {
          id:"e3u12-l2-x6",
          after:4,
          type:"sort",
          q:"In the email, which details changed and which stayed the same?",
          buckets:["Changed", "Stayed the same"],
          items:[
            {t:"The day of the training", b:0, why:"The training moved from Thursday, April 8 to Friday, April 9."},
            {t:"The start time", b:0, why:"The training now starts at 10:00 instead of 13:00."},
            {t:"The finishing time", b:0, why:"The training now ends at 15:00 instead of 17:00."},
            {t:"The meeting room", b:1, why:"会場は[変]{か}わらず means that the place hasn’t changed."},
            {t:"The building and floor (the third floor of the head office)", b:1, why:"本社[3階]{さんがい}の[会議室]{かいぎしつ} is part of the place, and the place hasn’t changed."}
          ]
        },
        {
          id:"e3u12-l8-x1",
          after:4,
          type:"type",
          q:"Type the missing word in hiragana. It warns you that a request is coming: 「お（　）ですが、…」 (Sorry to trouble you, but…)",
          answer:"てすう",
          hint2:"The kanji are 手 + 数: て + the on-reading of 数.",
          hint:"It means “trouble”.",
          wrongs:[
            {v:"てかず", why:"In this phrase the word is read てすう."},
            {v:"つかれさま", why:"お[疲]{つか}れさまです is the greeting at the start. Before a request, you say お[手数]{てすう}ですが."}
          ],
          why:"お[手数]{てすう}ですが (“sorry to trouble you, but”) comes just before the request in a polite email.",
          book:"Write the missing word in hiragana: お（　）ですが、…"
        },
        {
          id:"e3u12-l8-x2",
          after:4,
          type:"mcq",
          say:"お手数ですが、金曜日までにご返信ください。",
          q:"Listen. What are you asked to do?",
          options:[
            {t:"Reply by Friday", ok:true, why:"ご[返信]{へんしん}ください asks for a reply, and までに sets the deadline: Friday."},
            {t:"Reply on Friday, not before", why:"までに means “by”, so you can reply at any time up to Friday."},
            {t:"Come to the office on Friday", why:"The speaker doesn’t ask you to come to the office."},
            {t:"Check the email, with no reply", why:"ご[返信]{へんしん} means a reply, and the speaker asks you for one."}
          ],
          why:"You heard: お[手数]{てすう}ですが、[金曜日]{きんようび}までにご[返信]{へんしん}ください。 (Sorry to trouble you, but please reply by Friday.)",
          book:"In the app you hear: お手数ですが、金曜日までにご返信ください。(おてすうですが、きんようびまでにごへんしんください。) What are you asked to do?"
        },
        {
          id:"e3u12-l2-x7",
          after:8,
          type:"mcq",
          q:"In the story, why does Yến start leaving home with two umbrellas?",
          options:[
            {
              t:"So she can give the boy’s umbrella back if she meets him",
              ok:true,
              why:"[返]{かえ}したくても、名前も知らない tells you that she wants to return it but can’t contact him. The text doesn’t say why she carries it every day, so you have to work it out."
            },
            {
              t:"Because the weather forecast said it would rain all week",
              why:"The story doesn’t mention a forecast. She starts doing this because of the boy’s umbrella."
            },
            {
              t:"Because she keeps forgetting her own umbrella on the train",
              why:"She only forgot it once. Now she carries her own umbrella and his."
            },
            {t:"So she can lend one to a colleague", why:"The story doesn’t mention a colleague. The second umbrella is the boy’s."}
          ]
        },
        {
          id:"e3u12-l2-x8",
          after:9,
          type:"mcq",
          q:"In a story, a boy lent Yến his umbrella. A week later, she sees him caught in the rain, takes out that umbrella and says 「今度は、私の[番]{ばん}ですね。」 What does she mean?",
          options:[
            {
              t:"This time it’s my turn to help you",
              ok:true,
              why:"[番]{ばん} means a turn, and 今度は means “this time”. He lent her an umbrella, and now she lends it back to him."
            },
            {t:"This time it’s my turn to wait", why:"Nobody is waiting in line. She’s taking the umbrella out of her bag for him."},
            {
              t:"Next time I will bring my own umbrella",
              why:"今度 can mean “next time”, but here she’s doing something now, in the rain, and [番]{ばん} is about whose turn it is."
            },
            {t:"It’s my number in line", why:"[番]{ばん} can mean a number in some words ([番号]{ばんごう}), but here 私の[番]{ばん} means “my turn”."}
          ]
        },
        {
          id:"e3u12-l8-x3",
          after:12,
          type:"type",
          q:"A friend asks if you can come on Sunday. You could, but you don’t really want to. Type the ending: 「行け（　）けど……。」",
          answer:["ないことはない", "ないこともない"],
          hint2:"Can + ない + ことはない: “it’s not that I can’t”.",
          hint:"A double negative: not + it’s not that.",
          wrongs:[{v:"ないことがない", why:"This pattern takes は: ないことはない."}, {v:"ることはない", why:"行けることはない isn’t a pattern. You need the negative 行けない + ことはない."}],
          why:"行けないことはない means “it’s not that I can’t go”, which is a weak yes. 行けないこともない (with も) means almost the same and is accepted too.",
          book:"Write the ending: 行け（　）けど……。"
        },
        {
          id:"e3u12-l8-x4",
          after:12,
          type:"mcq",
          say:"高い店がおいしいとは限りません。",
          q:"Listen. What does the speaker mean?",
          options:[
            {t:"Expensive places aren’t always good", ok:true, why:"〜とは[限]{かぎ}らない limits a claim. It means “not necessarily”."},
            {t:"Expensive places are never good", why:"“Never” is too strong. とは[限]{かぎ}らない means “not always”."},
            {t:"Expensive places are always good", why:"The speaker says that this idea isn’t always true."},
            {t:"Cheap places are never good", why:"The speaker doesn’t mention cheap places."}
          ],
          why:"You heard: [高]{たか}い[店]{みせ}がおいしいとは[限]{かぎ}りません。 (Expensive restaurants aren’t necessarily good.)",
          book:"In the app you hear: 高い店がおいしいとは限りません。(たかいみせがおいしいとはかぎりません。) What does the speaker mean?"
        }
      ],
      apply:{
        intro:"Practice on real practical texts, and on stories at your level.",
        tasks:[
          {
            t:"Reply to a real work email, or write one",
            how:[
              "Find a short Japanese work email in a textbook or a course (or write the one you would send to a colleague to move a meeting).",
              "Find, or write, the request, the deadline and any change, in the order of the email shape in this lesson.",
              "Model: [件名]{けんめい}：[会議]{かいぎ}の時間について　[佐藤]{さとう}さん　お[疲]{つか}れさまです。グエンです。[明日]{あした}の[会議]{かいぎ}ですが、14時からに[変更]{へんこう}していただけますでしょうか。お[手数]{てすう}ですが、ご[確認]{かくにん}をお[願]{ねが}いいたします。",
              "Check yours. Write a subject with 〜について, a greeting and your name. Make one clear request, with a date and までに if there is a deadline. End with よろしくお[願]{ねが}いいたします."
            ],
            write:"[件名]{けんめい}：… お[疲]{つか}れさまです。… よろしくお[願]{ねが}いいたします。"
          },
          {
            t:"Read a story and note what it leaves out",
            how:[
              "Read one free graded reader at your level (for example from NPO多言語多読, described in Lesson 11), or a short story in a textbook.",
              "Write the gist in two English sentences.",
              "Write one thing the story makes you infer, and the clue: an action, a way of speaking, a grammar ending or the last line."
            ],
            write:"Gist… something I inferred… the clue…"
          }
        ],
        proof:"A short work email of your own, and notes on one story, with an inference and its clue."
      }
    },
    {
      id:"e3u12-l3",
      title:"Listening for gist and detail",
      minutes:60,
      hook:{
        q:"At work, a woman says: 「じゃあ、まず[資料]{しりょう}をコピーして……あ、やっぱり、先に[会議室]{かいぎしつ}を[予約]{よやく}してくれる？　コピーはそのあとでいいから。」 What will the man do first?",
        options:["Copy the documents", "Book the meeting room", "Go to the meeting", "Ask what to copy"],
        answer:1,
        reveal:"**Book the meeting room.** She starts with コピー, then changes her mind: やっぱり (on second thought) and 先に (first) put the room first, and そのあとで (after that) moves the copying later. Listening questions love plans that change, so the first thing you hear that matches an option is often the trap. This lesson shows how to listen for the gist and for the detail that decides the answer."
      },
      goals:[
        "Tell gist questions from detail questions, and know the five N3 listening item types",
        "Use the question to predict what to listen for",
        "Catch the words that change a plan or reveal a reason, and trust the final decision"
      ],
      learn:[
        {
          h:"Why listening feels harder than reading",
          body:[
            {
              lead:"Reading lets you stop, go back and look at the kanji. Listening doesn’t: the words come once, at the speaker’s speed, and nothing shows you where one word ends and the next begins."
            },
            {
              list:[
                "**Speed and merged sounds.** In real speech, 〜ている becomes 〜てる and では becomes じゃ (Lesson 8). Words you know on paper can sound new.",
                "**No kanji to help.** Many words share a sound. [科学]{かがく} (science) and [化学]{かがく} (chemistry) are both かがく, which is why people sometimes say ばけがく for [化学]{かがく} to make it clear. In listening, context has to do the work kanji do in reading.",
                "**Memory fills up.** The main verb comes at the end of a Japanese sentence, so you hold the whole sentence in your head before you know what it says."
              ]
            },
            "But listening also gives you something reading doesn’t: the voice. Rising and falling intonation, pauses, laughter and tone carry meaning. A long そうですね…… with a falling voice often means “I’m not sure”, before any words say so.",
            {key:"You don’t need every word. You need the words that answer your question."},
            {
              tip:"In this lesson, the ▶ Listen items play a line in Japanese without showing it, so you train your ear first; the words appear after you answer. Conversations with two speakers are printed as transcripts: read them once at normal speed without going back, as you would hear them. Lesson 8 lists free recordings with scripts for longer practice."
            }
          ]
        },
        {
          h:"Two ways to listen: gist and detail",
          body:[
            "[[listening-for-gist|Listening for gist]] means listening for the big picture: who is talking, about what, and what they think or decide. Listening for detail means catching one fact: a time, a price, a place, a reason.",
            {
              table:[
                ["Listening for…", "Questions like", "Listen for"],
                ["Gist", "何について話していますか / 話している人はどう思っていますか", "Topic words, the first and last sentences, opinion endings"],
                ["Detail", "何時に会いますか / いくらですか / どうしてですか", "Numbers, names, から and ので, and the final decision"]
              ]
            },
            "The JLPT N3 Listening section (40 minutes) mixes both kinds in five item types ({{jlpt-n3-overview}}):",
            {
              table:[
                ["Item type", "What you do"],
                [
                  "[課題]{かだい}[理解]{りかい} (task-based comprehension)",
                  "Catch the information you need to solve a task, and decide what the person will do next"
                ],
                ["ポイント[理解]{りかい} (comprehension of key points)", "Hear the question first, then listen for one point, often a reason"],
                ["[概要]{がいよう}[理解]{りかい} (comprehension of general outline)", "Understand the speaker’s idea or intention from the whole talk"],
                ["発話[表現]{ひょうげん} (verbal expressions)", "Look at a picture of a situation and choose what to say"],
                ["[即時]{そくじ}[応答]{おうとう} (quick response)", "Hear a short remark and choose the right reply"]
              ]
            },
            "[課題]{かだい}[理解]{りかい} and ポイント[理解]{りかい} are mostly detail; [概要]{がいよう}[理解]{りかい} is gist. 発話[表現]{ひょうげん} and [即時]{そくじ}[応答]{おうとう} test whether you know what people say in real situations, which Lessons 6 and 7 cover."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "For each question, write “gist” or “detail”. For a detail, say what kind: a time, a place, an action or a reason.",
            {ol:["[二人]{ふたり}は何について話していますか。", "男の人は何時に駅に着きますか。", "女の人はどうして[遅]{おく}れましたか。", "この人は旅行についてどう思っていますか。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Before you listen: use the question",
          body:[
            "**Answers to Your turn 1.** 1 Gist (the topic). 2 Detail: a time. 3 Detail: a reason (expect more than one, and listen for [実]{じつ}は). 4 Gist (the speaker’s opinion of the whole thing).",
            "When you get the question first, use it. If the question is 女の人はどうして[引]{ひ}っ[越]{こ}しますか (why is the woman moving?), you are listening for a reason, and you know the first reason you hear may not be the real one.",
            {
              ol:[
                "**Read the question** and decide: gist or detail? If detail, what kind: a time, an action, a reason?",
                "**Look at the options**, if they are printed, and predict the key words you might hear.",
                "**Listen to the end.** Don’t answer the moment you hear a word from an option.",
                "**Choose**, and check it against the last decision or the last reason you heard."
              ]
            },
            "These words change a plan or reveal the real reason. When you hear one, the answer is probably coming:",
            {
              table:[
                ["Word", "Signal"],
                ["でも / けど", "A problem with the first idea"],
                ["やっぱり", "A change of mind, often back to an earlier idea"],
                ["[実]{じつ}は", "The real reason or situation is coming"],
                ["じゃあ / それなら", "A decision or a request follows"],
                ["〜ことにする / 〜ことにしている", "A decision, or a rule someone keeps ([[koto-ni-suru]])"],
                ["まず / 先に / そのあとで", "The order of actions"]
              ]
            }
          ]
        },
        {
          h:"A plan that changes",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 380\"><defs><marker id=\"u12b\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">A plan that changes</text><path class=\"d-ink\" d=\"M24 34 V352\" stroke-width=\"2\" marker-end=\"url(#u12b)\"/><text x=\"30\" y=\"372\" class=\"s\">time</text><rect class=\"d-panel\" x=\"40\" y=\"34\" width=\"290\" height=\"58\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"52\" y=\"58\">Plan 1: the first idea</text><text class=\"s\" x=\"52\" y=\"80\">The first plan you hear</text><rect class=\"d-rose\" x=\"40\" y=\"104\" width=\"290\" height=\"58\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"52\" y=\"128\">でも: a problem</text><text class=\"s\" x=\"52\" y=\"150\">Something gets in the way</text><rect class=\"d-panel\" x=\"40\" y=\"174\" width=\"290\" height=\"58\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"52\" y=\"198\">Plan 1 moves later</text><text class=\"s\" x=\"52\" y=\"220\">〜にしよう: a new time</text><rect class=\"d-lup\" x=\"40\" y=\"244\" width=\"290\" height=\"58\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"52\" y=\"268\">じゃあ、先に…: new task</text><text class=\"s\" x=\"52\" y=\"290\">Something else comes first</text><rect class=\"d-sage\" x=\"40\" y=\"314\" width=\"290\" height=\"38\" rx=\"8\" stroke-width=\"2\"/><text x=\"52\" y=\"338\">The answer: the last decision</text></svg>",
              alt:"A timeline going down. Plan 1: the first plan you hear. Then でも, a problem: something gets in the way. Plan 1 moves later, with 〜にしよう and a new time. Then じゃあ、先に…, a new task: something else comes first. At the bottom: the answer is the last decision.",
              cap:"The usual shape of a plan that changes. Transcript 1, in the next section, follows it."
            },
            {
              warn:"In JLPT-style conversations the first plan is often changed. That is not a trick: it is how real planning sounds. Keep listening until the speakers settle on something."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Predict. For each question, write two or three words you will listen for. The table of signal words earlier in this lesson helps.",
            {ol:["女の人はどうして[引]{ひ}っ[越]{こ}しますか。", "男の人はこのあと、まず何をしますか。", "[二人]{ふたり}はどこで会いますか。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"A short conversation at work",
          body:[
            "**Answers to Your turn 2.** 1 A reason: でも, [実]{じつ}は, 〜から or 〜ので. 2 An order of actions: まず, 先に, そのあとで, and changes like やっぱり or でも. 3 A place, and the final decision: じゃあ, やっぱり, 〜にしよう. Other words are fine if they point the same way.",
            "Question first: 男の人はこのあと、まず何をしますか (What will the man do first?). Read the transcript once, without going back, then check the notes.",
            {
              ex:"男：[明日]{あした}の[会議]{かいぎ}の[準備]{じゅんび}、何か[手伝]{てつだ}えることありますか。\n女：ありがとう。じゃあ、[資料]{しりょう}を20[部]{ぶ}コピーしてもらえる？\n男：はい。\n女：あ、でも、[資料]{しりょう}はまだ[課長]{かちょう}に見てもらってないんだ。[直]{なお}すところがあるかもしれないから、コピーは午後にしよう。\n男：じゃあ、先に何をしましょうか。\n女：そうだね……。プロジェクターがちゃんと使えるか、[会議室]{かいぎしつ}で[確認]{かくにん}しておいてくれる？\n男：わかりました。すぐ行ってきます。",
              label:"Transcript 1: preparing for a meeting"
            }
          ]
        },
        {
          h:"What decided the answer",
          body:[
            {
              list:[
                "**The first plan:** copy 20 sets (20[部]{ぶ}) of the documents.",
                "**The problem:** でも, the manager ([課長]{かちょう}) hasn’t looked at them yet, and they may need changes.",
                "**The change:** コピーは午後にしよう moves the copying to the afternoon.",
                "**The new task:** じゃあ、先に何をしましょうか asks for the first task, and the answer is to check that the projector works in the meeting room. 〜ておいて asks him to do it in advance ([[te-oku]]).",
                "**Answer:** he goes to the meeting room to check the projector. Copying is the trap."
              ]
            },
            {
              tip:"Speakers mix polite and casual speech by role: the senior woman speaks casually (もらえる？, しよう), and the junior man stays polite (ありますか, しましょうか). It helps you tell who is who."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Answer in Japanese, one short sentence each, using Transcript 1.",
            {ol:["コピーはいつしますか。", "どうしてですか。", "男の人は、まず何をしますか。"]},
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Answers to Your turn 3",
          body:[
            "1 午後にします。 2 [資料]{しりょう}をまだ[課長]{かちょう}に見てもらっていないからです。 (Changes may be needed.) 3 [会議室]{かいぎしつ}でプロジェクターを[確認]{かくにん}します。",
            "Each answer comes **after** a signal: でも for the problem, じゃあ for the new request. If you answered “copy 20 sets”, you stopped at the first plan, which is the most common trap in this item type.",
            {key:"Read the question, predict, listen to the end, and trust the last decision."}
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l3-x2",
          after:1,
          type:"match",
          q:"Match each JLPT N3 listening item type to what you do in it.",
          pairs:[
            [
              "[課題]{かだい}[理解]{りかい}",
              "Decide what the person will do next to solve a task",
              "[課題]{かだい} means a task. You listen for what’s needed and what the person does next."
            ],
            [
              "ポイント[理解]{りかい}",
              "Hear the question first, then catch one point such as a reason",
              "ポイント is the key point. You hear the question before the conversation."
            ],
            ["[概要]{がいよう}[理解]{りかい}", "Understand the speaker’s idea from the whole talk", "[概要]{がいよう} means an outline, so you listen for the gist and not for one detail."],
            ["発話[表現]{ひょうげん}", "Choose what to say in the situation shown in a picture", "発話 means an utterance, so you choose what you would say."],
            ["[即時]{そくじ}[応答]{おうとう}", "Choose the right reply to a short remark", "[即時]{そくじ} means immediate. You need a quick, natural response."]
          ]
        },
        {
          id:"e3u12-l3-x1",
          after:4,
          type:"sort",
          q:"Does each question ask you to listen for the gist or for a detail?",
          buckets:["Gist", "Detail"],
          items:[
            {t:"何について話していますか。", b:0, why:"“What are they talking about?” asks for the topic of the whole conversation, so listen for the gist."},
            {t:"話している人はどう思っていますか。", b:0, why:"“What does the speaker think?” asks for the speaker’s overall view."},
            {t:"この人が[一番]{いちばん}言いたいことは何ですか。", b:0, why:"“What does this person most want to say?” is the classic [概要]{がいよう}[理解]{りかい} gist question."},
            {t:"[二人]{ふたり}は何時に会いますか。", b:1, why:"A time is a single fact, so it’s a detail."},
            {t:"女の人はいくら[払]{はら}いますか。", b:1, why:"A price is a detail. You often hear it after a change or a discount."},
            {t:"男の人はどうして[遅]{おく}れましたか。", b:1, why:"A reason is one point in the conversation. Listen for から, ので or [実]{じつ}は."}
          ]
        },
        {
          id:"e3u12-l3-x8",
          after:4,
          type:"order",
          q:"Put the steps for answering a ポイント[理解]{りかい} question in order.",
          items:[
            {
              t:"Read the question and decide what kind of detail it asks for",
              why:"In ポイント[理解]{りかい} the question comes first, so start by deciding what it asks for: a reason, a time or an action?"
            },
            {t:"Look at the options and predict key words", why:"With the question in mind, the options tell you what words to listen for."},
            {t:"Listen to the end, noting changes and ruled-out ideas", why:"The first idea that seems to match is often ruled out later with でも or [実]{じつ}は."},
            {
              t:"Choose, and check against the last reason or decision you heard",
              why:"You usually hear the real reason or the final decision near the end."
            }
          ]
        },
        {
          id:"e3u12-l3-x9",
          after:4,
          type:"mcq",
          say:"やっぱり、明日じゃなくて、あさってにしよう。",
          q:"Listen. When will they do it?",
          options:[
            {t:"The day after tomorrow", ok:true, why:"やっぱり changes the plan, and 〜にしよう gives the decision, あさって."},
            {t:"Tomorrow", why:"Tomorrow was the old plan, but [明日]{あした}じゃなくて rules it out."},
            {t:"Today", why:"The speaker doesn’t mention today."},
            {t:"They haven’t decided", why:"With 〜にしよう, the speaker has made a decision."}
          ],
          why:"You heard: やっぱり、[明日]{あした}じゃなくて、あさってにしよう。 (On second thought, let’s make it the day after tomorrow, not tomorrow.)",
          book:"In the app you hear: やっぱり、明日じゃなくて、あさってにしよう。(やっぱり、あしたじゃなくて、あさってにしよう。) When will they do it?"
        },
        {
          id:"e3u12-l3-x3",
          after:6,
          type:"mcq",
          q:"Transcript 1: 男の人はこのあと、まず何をしますか。",
          options:[
            {
              t:"He checks the projector in the meeting room",
              ok:true,
              why:"The copying moves to the afternoon. Then she asks him to check that the projector works ([確認]{かくにん}しておいてくれる？), and he goes at once."
            },
            {t:"He copies 20 sets of the documents", why:"They planned that first, but でも… コピーは午後にしよう moved it to the afternoon."},
            {t:"He shows the documents to the manager", why:"The woman says that the manager hasn’t seen them yet, but nobody asks the man to take them there."},
            {t:"He corrects the documents", why:"[直]{なお}すところがあるかもしれない is why the copying waits. Nobody asks the man to correct anything."}
          ]
        },
        {
          id:"e3u12-l3-x10",
          after:7,
          type:"mcq",
          say:"実は、昨日から風邪をひいていて、声があまり出ないんです。",
          q:"Listen. What is the speaker’s situation?",
          options:[
            {t:"They have had a cold since yesterday", ok:true, why:"[実]{じつ}は introduces the real situation, [風邪]{かぜ}をひいていて."},
            {t:"They will catch a cold tomorrow", why:"から after [昨日]{きのう} means “since”, so the cold started yesterday."},
            {t:"They talked too much yesterday", why:"The speaker doesn’t say that. They can hardly use their voice because of a cold."},
            {t:"They have lost their voice for good", why:"あまり出ない means that the voice hardly comes out for now, because of the cold."}
          ],
          why:"You heard: [実]{じつ}は、[昨日]{きのう}から[風邪]{かぜ}をひいていて、[声]{こえ}があまり[出]{で}ないんです。 (Actually, I’ve had a cold since yesterday, and I can hardly use my voice.)",
          book:"In the app you hear: 実は、昨日から風邪をひいていて、声があまり出ないんです。(じつは、きのうからかぜをひいていて、こえがあまりでないんです。) What is the speaker’s situation?"
        },
        {
          id:"e3u12-l3-x11",
          after:9,
          type:"type",
          q:"Type it in hiragana. Which word, in speech, signals a change of mind, often back to an earlier idea?",
          answer:["やっぱり", "やはり"],
          hint2:"It changes back to an earlier idea: “after all”. It has a small っ.",
          hint:"It starts with や.",
          wrongs:[
            {v:"でも", why:"でも shows a problem with the first idea. It doesn’t show a change of mind by itself."},
            {v:"じつは", why:"[実]{じつ}は introduces the real reason or situation."}
          ],
          why:"やっぱり (written やはり) shows that someone has changed their mind, as in やっぱり、カフェにしよう.",
          book:"Write the spoken word that signals a change of mind."
        },
        {
          id:"e3u12-l3-x12",
          after:9,
          type:"type",
          q:"Type the word that comes before the real reason or the real situation: 「（　）、[寝坊]{ねぼう}しちゃったんだ。」 (Actually, I overslept.)",
          answer:"じつは",
          accept:["実は"],
          hint2:"“In fact”: じつ + the topic particle.",
          hint:"Two kana plus the particle は.",
          wrongs:[
            {v:"やっぱり", why:"やっぱり shows a change of mind. For “actually”, before a confession or the real reason, use [実]{じつ}は."},
            {v:"でも", why:"でも turns against the last idea. To introduce the real reason, use [実]{じつ}は."}
          ],
          why:"[実]{じつ}は (actually, to tell the truth) introduces the real situation.",
          book:"Write the word: （　）、寝坊（ねぼう）しちゃったんだ。"
        }
      ],
      apply:{
        intro:"Practice with real recordings that come with scripts, so you can check what you heard.",
        tasks:[
          {
            t:"Gist, then detail, with a real recording",
            how:[
              "Choose one listening activity from the free IRODORI course (Pre-Intermediate if it suits you), or another recording with a script.",
              "Listen once without the script and write the gist in one sentence: who, about what, what they decide.",
              "Listen again and write three details (numbers, times, reasons). Then read the script and check."
            ],
            write:"Gist… details… what I missed…"
          }
        ],
        proof:"Notes on a real recording: the gist and three details, checked against the script."
      }
    },
    {
      id:"e3u12-l9",
      title:"Long talks, notes and quick replies",
      minutes:55,
      hook:{
        q:"On the radio: 「…以前は、休みの日も早く起きていました。でも、[最近]{さいきん}は、ゆっくり[寝]{ね}ることにしています。」 Where is the speaker’s main point?",
        options:["In the last sentence", "In the first sentence", "In both equally", "Nowhere: it is only a story"],
        answer:0,
        reveal:"**In the last sentence.** Talks often describe an old habit first (以前は…), then turn with でも and give the present view. In long talks the point usually comes near the end. This lesson listens to a reason and a long talk, takes notes with symbols, and practices the quick replies the JLPT tests."
      },
      goals:[
        "Find the speaker’s point in a long talk",
        "Take quick notes with numbers and symbols",
        "Choose and give natural quick replies to short remarks"
      ],
      learn:[
        {
          h:"A conversation with a reason",
          body:[
            "Question first: 女の人はどうして[引]{ひ}っ[越]{こ}しますか (Why is the woman moving?). You are listening for a reason, so expect more than one. Read the transcript once, without going back, and answer the two questions after it; the next part explains the answer.",
            {
              ex:"男：来月[引]{ひ}っ[越]{こ}すんだって？\n女：うん。\n男：今のアパート、駅から近くて[便利]{べんり}だって言ってたのに。\n女：そうなんだけど、となりの[部屋]{へや}の音がけっこううるさくて。でも、それはがまんできたんだよね。\n男：じゃあ、どうして？\n女：[実]{じつ}は、4月から会社がとなりの[県]{けん}に[移]{うつ}るの。今の[部屋]{へや}からだと、[片道]{かたみち}2時間近くかかっちゃうから。\n男：それは[遠]{とお}いね。",
              label:"Transcript 2: two friends"
            }
          ]
        },
        {
          h:"Why she is moving: the reasons in order",
          body:[
            {
              list:[
                "**First reason mentioned:** the noise from next door (となりの[部屋]{へや}の音).",
                "**Ruled out:** でも、それはがまんできた. She could put up with it, so it isn’t why she is moving.",
                "**The real reason:** [実]{じつ}は. Her company is moving to the next prefecture, and the trip would take nearly two hours each way ([片道]{かたみち}).",
                "**Casual speech:** [引]{ひ}っ[越]{こ}すんだって (I hear you’re moving), 言ってたのに (you said… but), かかっちゃう (it would end up taking). Lesson 8 looks at these forms."
              ]
            }
          ]
        },
        {
          h:"Long talks: listening for the speaker’s idea",
          body:[
            "In [概要]{がいよう}[理解]{りかい} you hear a talk with no question first. Then you get a question about the whole talk: what the speaker most wants to say, or what the talk is about. Listen for the topic at the start, the turn, and the conclusion.",
            "Try it now. The next item plays a short radio talk (Transcript 3) once, without the words. Listen to the end before you choose: the words appear after you answer, and the card after that explains the talk step by step."
          ]
        },
        {
          h:"How the talk is built",
          body:[
            {
              ex:"[皆]{みな}さんは、旅行のとき、[荷物]{にもつ}が多いほうですか。私は以前、何があっても[困]{こま}らないように、服も本も、たくさんかばんに入れて出かけていました。でも、重いかばんを持って歩いていると、すぐに[疲]{つか}れてしまって、旅行を楽しめませんでした。それで、[最近]{さいきん}は、[本当]{ほんとう}に[必要]{ひつよう}なものだけを持っていくことにしています。足りないものがあれば、旅行先で買えばいいんです。[荷物]{にもつ}が[軽]{かる}いと、行きたいところに[気軽]{きがる}に行けますし、新しい発見も多くなります。",
              label:"Transcript 3: a short radio talk"
            },
            {
              list:[
                "**Topic:** the question at the start ([荷物]{にもつ}が多いほうですか: do you tend to pack a lot?).",
                "**The old way:** 以前…ていました, packing for every situation (〜ように: so that…).",
                "**The turn:** でも, a heavy bag made the trips tiring.",
                "**The conclusion:** それで、[最近]{さいきん}は…ことにしています: now they take only what they really need. The reasons follow: buy what you lack, go where you like, discover more.",
                "**Gist:** pack light. That is the answer to この人が[一番]{いちばん}言いたいことは何ですか."
              ]
            },
            {
              tip:"In a monologue, the sentence after それで, だから or つまり near the end is usually the point. The first half often describes the opposite: the old habit, or a common view."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the main point of Transcript 3 in one Japanese sentence that begins with この人が[一番]{いちばん}言いたいのは.",
            "Check yours. The point is the speaker’s present view, not the old habit. It ends with 〜ことだ or 〜ということだ.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Taking notes while you listen",
          body:[
            "**A model answer for Your turn 1.** この人が[一番]{いちばん}言いたいのは、旅行には[本当]{ほんとう}に[必要]{ひつよう}なものだけを持っていけばいいということだ。",
            "In the JLPT you may write notes on the test booklet while you listen. Notes should be quick: a few words, numbers and symbols, never full sentences.",
            {
              ex:"Transcript 1:\nコピー 20[部]{ぶ} → ✗ 午後に ([課長]{かちょう} まだ)\n先に：プロジェクター[確認]{かくにん} ([会議室]{かいぎしつ}) ✓\n\nTranscript 2:\n音 うるさい → がまんできた ✗\n[実]{じつ}は：会社 [移]{うつ}る、[片道]{かたみち}2時間 ✓",
              label:"Notes for the transcripts"
            },
            {
              list:[
                "**Write numbers and names at once**: they are the first thing you forget.",
                "**Use arrows for changes** (→), a cross for what was ruled out (✗) and a check mark for the final decision (✓).",
                "**Write in whatever script is fastest**: kana, English, or your own shorthand. Notes are for you.",
                "**Don’t write while the key part is playing.** If the speaker says でも or [実]{じつ}は, stop writing and listen."
              ]
            },
            "For practice, choose a short recording with a script (Lesson 8 lists free ones). Play it once and take notes. Answer from your notes only, then check with the script."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write notes for this conversation, using only numbers, a few words and the symbols →, ✗ and ✓.",
            {ex:"女：土曜日、映画に行かない？\n男：いいね。何時？\n女：2時はどう？\n男：あ、2時はバイトがあるんだ。4時なら[大丈夫]{だいじょうぶ}だけど。\n女：じゃあ、4時にしよう。", label:"Two friends"},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Quick response and verbal expressions",
          body:[
            "**Answers to Your turn 2.** For example: 土 映画　2時 ✗（バイト） → 4時 ✓. Your symbols can differ, as long as you can see the change and the final time at a glance.",
            "Two N3 item types test whether you know what people say in a moment. In [即時]{そくじ}[応答]{おうとう} (quick response), you hear one short remark and three replies, and choose the one that fits. In 発話[表現]{ひょうげん} (verbal expressions), you see a picture of a situation and choose what the person should say.",
            {
              table:[
                ["You hear", "A reply that fits", "Why"],
                ["お先に[失礼]{しつれい}します。", "お[疲]{つか}れさまでした。", "A colleague is leaving work before you."],
                ["この[資料]{しりょう}、コピーしておきましょうか。", "あ、お[願]{ねが}いします。", "An offer: accept it, or decline with いえ、[大丈夫]{だいじょうぶ}です."],
                ["すみません、ちょっと[静]{しず}かにしてもらえますか。", "あ、すみません。", "A request about your noise: apologize."],
                ["[会議]{かいぎ}、[明日]{あした}でしたっけ？", "いえ、あさってですよ。", "〜っけ checks a memory: answer it."]
              ]
            },
            "The wrong replies usually **repeat words** from the remark, get the **direction** wrong (offering when someone is offering to you), or answer a **different time**. Decide first: is this an offer, a request, a greeting or a question?",
            "In 発話[表現]{ひょうげん}, think about who is speaking to whom. To borrow a pen from a stranger, ペンを[貸]{か}していただけますか fits; [貸]{か}してあげましょうか offers your own pen instead."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write the reply you would give to each remark.",
            {ol:["[手伝]{てつだ}いましょうか。 (You would like the help.)", "この[席]{せき}、空いていますか。 (The seat is free.)", "[遅]{おそ}くなって、すみません。 (You don’t mind.)"]},
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Answers to Your turn 3",
          body:[
            "1 ありがとうございます。お[願]{ねが}いします。 2 はい、どうぞ。 3 いえいえ、[大丈夫]{だいじょうぶ}ですよ。 Short, natural replies win in [即時]{そくじ}[応答]{おうとう}: the right one answers the **kind** of remark (offer, question, apology).",
            {key:"Long talks: the point near the end. Notes: numbers, arrows, crosses and checks. Quick replies: decide what kind of remark it is."}
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l3-x4",
          after:0,
          type:"mcq",
          q:"Transcript 2: 女の人はどうして[引]{ひ}っ[越]{こ}しますか。",
          options:[
            {
              t:"Her company is moving far away",
              ok:true,
              why:"[実]{じつ}は introduces the real reason. The company is moving to the next prefecture, and it would take her nearly two hours each way."
            },
            {t:"The neighbors are noisy", why:"She does mention the noise, but then she says でも、それはがまんできた, so she could put up with it."},
            {
              t:"Her apartment is far from the station",
              why:"The man says that it’s close to the station and convenient. That’s why he’s surprised that she’s moving."
            },
            {t:"She wants a bigger apartment", why:"They never mention the size. Only choose something that you heard."}
          ]
        },
        {
          id:"e3u12-l3-x5",
          after:0,
          type:"mcq",
          q:"In Transcript 2, which words tell you that the noise is NOT the reason?",
          options:[
            {
              t:"でも、それはがまんできたんだよね",
              ok:true,
              why:"でも turns against what she just said, and がまんできた means that she could bear it. So the noise isn’t the reason."
            },
            {t:"となりの[部屋]{へや}の音がけっこううるさくて", why:"With these words, she introduces the noise. On its own it sounds like a reason, but the next sentence rules it out."},
            {t:"今の[部屋]{へや}からだと", why:"These words are part of the real reason. They’re about the trip from her current apartment."},
            {t:"それは[遠]{とお}いね", why:"The man is reacting to the real reason. He doesn’t say anything about the noise."}
          ]
        },
        {
          id:"e3u12-l3-x6",
          after:5,
          type:"spot",
          q:"A speaker talks about packing for a trip. Tap the sentences that give the speaker’s present view. The others are about the past or set up the topic.",
          ask:"present view",
          parts:[
            {t:"[皆]{みな}さんは、旅行のとき、[荷物]{にもつ}が多いほうですか。", flag:false, why:"The speaker opens with this question to introduce the topic."},
            " ",
            {t:"私は以前、何があっても[困]{こま}らないように、服も本も、たくさんかばんに入れて出かけていました。", flag:false, why:"以前…ていました tells you that this was the speaker’s old habit."},
            " ",
            {t:"でも、重いかばんを持って歩いていると、すぐに[疲]{つか}れてしまって、旅行を楽しめませんでした。", flag:false, why:"The speaker is still talking about the past and says why the old habit didn’t work."},
            " ",
            {
              t:"それで、[最近]{さいきん}は、[本当]{ほんとう}に[必要]{ひつよう}なものだけを持っていくことにしています。",
              flag:true,
              why:"[最近]{さいきん}は…ことにしています tells you what the speaker does now. It’s also the main point."
            },
            " ",
            {t:"足りないものがあれば、旅行先で買えばいいんです。", flag:true, why:"With 〜ばいいんです, the speaker gives their present advice."},
            " ",
            {
              t:"[荷物]{にもつ}が[軽]{かる}いと、行きたいところに[気軽]{きがる}に行けますし、新しい発見も多くなります。",
              flag:true,
              why:"The speaker gives the reasons why they like traveling light now."
            }
          ]
        },
        {
          id:"e3u12-l3-x7",
          after:2,
          type:"mcq",
          say:"皆さんは、旅行のとき、荷物が多いほうですか。私は以前、何があっても困らないように、服も本も、たくさんかばんに入れて出かけていました。でも、重いかばんを持って歩いていると、すぐに疲れてしまって、旅行を楽しめませんでした。それで、最近は、本当に必要なものだけを持っていくことにしています。足りないものがあれば、旅行先で買えばいいんです。荷物が軽いと、行きたいところに気軽に行けますし、新しい発見も多くなります。",
          q:"Listen to the whole radio talk. この人が[一番]{いちばん}言いたいことは何ですか。",
          options:[
            {
              t:"It is better to travel with only what you really need",
              ok:true,
              why:"The speaker’s conclusion is それで、[最近]{さいきん}は、[本当]{ほんとう}に[必要]{ひつよう}なものだけを持っていくことにしています. The rest of the talk supports it."
            },
            {t:"You should pack for every situation so you are never stuck", why:"The speaker used to do this (以前…ていました), but they gave it up."},
            {t:"You should buy everything you need at your destination", why:"The speaker only buys what’s missing (足りないもの), not everything."},
            {t:"Heavy bags make you tired", why:"The speaker does say this, but it’s the reason for the change and not the main point."}
          ],
          why:"You heard: [皆]{みな}さんは、旅行のとき、[荷物]{にもつ}が多いほうですか。私は以前、何があっても[困]{こま}らないように、服も本も、たくさんかばんに入れて出かけていました。でも、重いかばんを持って歩いていると、すぐに[疲]{つか}れてしまって、旅行を楽しめませんでした。それで、[最近]{さいきん}は、[本当]{ほんとう}に[必要]{ひつよう}なものだけを持っていくことにしています。足りないものがあれば、旅行先で買えばいいんです。[荷物]{にもつ}が[軽]{かる}いと、行きたいところに[気軽]{きがる}に行けますし、新しい発見も多くなります。 (Do you tend to take a lot of luggage when you travel? I used to pack lots of clothes and books so I’d be ready for anything. But carrying a heavy bag tired me out, and I couldn’t enjoy the trip. So these days I take only what I really need. If something is missing, I can buy it there. With light luggage I can go wherever I like, and I discover more.)",
          book:"In the app you hear Transcript 3 of this lesson (a short radio talk), played once. この人が一番言いたいことは何ですか。"
        },
        {
          id:"e3u12-l9-x1",
          after:3,
          type:"mcq",
          say:"前は毎日コーヒーを飲んでいました。でも、今はお茶にしています。",
          q:"Listen. What does the speaker drink now?",
          options:[
            {t:"Tea", ok:true, why:"でも turns from the old habit to what the speaker does now: 今はお[茶]{ちゃ}にしています."},
            {t:"Coffee", why:"Coffee was the speaker’s old habit (前は…ていました)."},
            {t:"Both, every day", why:"でも shows a change. The speaker has stopped drinking coffee every day."},
            {t:"Nothing", why:"お[茶]{ちゃ}にしています means that the speaker chooses tea now."}
          ],
          why:"You heard: [前]{まえ}は[毎日]{まいにち}コーヒーを[飲]{の}んでいました。でも、[今]{いま}はお[茶]{ちゃ}にしています。 (I used to drink coffee every day. But now I have tea.)",
          book:"In the app you hear: 前は毎日コーヒーを飲んでいました。でも、今はお茶にしています。(まえはまいにちコーヒーをのんでいました。でも、いまはおちゃにしています。) What does the speaker drink now?"
        },
        {
          id:"e3u12-l9-x2",
          after:7,
          type:"mcq",
          say:"窓、開けてもいいですか。",
          q:"Listen. Which reply fits?",
          options:[
            {t:"ええ、どうぞ。", ok:true, why:"The speaker asks for permission, and ええ、どうぞ gives it."},
            {t:"はい、開けましょうか。", why:"With this reply, you’d offer to open it yourself. The speaker wants to open it themselves."},
            {t:"[窓]{まど}を開けてもらいました。", why:"This reply says that someone opened the window for you before. It doesn’t answer the question."},
            {t:"いいえ、開きません。", why:"This reply says that the window doesn’t open. The speaker asked for permission."}
          ],
          why:"You heard: [窓]{まど}、[開]{あ}けてもいいですか。 (May I open the window?)",
          book:"In the app you hear: 窓、開けてもいいですか。(まど、あけてもいいですか。) Which reply fits?"
        },
        {
          id:"e3u12-l9-x3",
          after:7,
          type:"type",
          q:"A colleague says 「お先に[失礼]{しつれい}します。」 as she leaves work. Type the usual reply.",
          answer:["おつかれさまでした", "おつかれさまです"],
          accept:["お疲れさまでした", "お疲れ様でした", "お疲れさまです", "お疲れ様です"],
          hint2:"The everyday work phrase for “thank you for your hard work”, in the past: おつかれさま + でした.",
          hint:"The same word as the greeting in a work email, in the past.",
          wrongs:[
            {v:"おつかれ", why:"おつかれ is casual, so you’d use it with friends. To a colleague, say おつかれさまでした."},
            {v:"おつかれさま", why:"You’re almost there. At work, add でした (or です): おつかれさまでした. Plain おつかれさま is for friends."},
            {v:"いってらっしゃい", why:"You say いってらっしゃい to someone who will come back, such as a family member leaving home."},
            {v:"ありがとうございました", why:"She’s leaving, and she hasn’t done you a favor. The usual reply is お[疲]{つか}れさまでした."}
          ],
          why:"At work, you answer お先に[失礼]{しつれい}します with お[疲]{つか}れさまでした.",
          book:"Write the usual reply to お先に失礼（しつれい）します。"
        },
        {
          id:"e3u12-l9-x4",
          after:9,
          type:"mcq",
          say:"明日の会議、何時からでしたっけ？",
          q:"Listen. Which reply fits?",
          options:[
            {t:"10時からですよ。", ok:true, why:"With 〜でしたっけ, the speaker checks something that they’ve forgotten, so tell them the time."},
            {t:"はい、そうでした。", why:"The speaker asked “what time?”, and this reply doesn’t say."},
            {t:"[会議]{かいぎ}に行きましょう。", why:"The speaker asked about the time, and this reply is an invitation."},
            {t:"[明日]{あした}は雨でしたね。", why:"This reply repeats [明日]{あした}, but it’s about the weather."}
          ],
          why:"You heard: [明日]{あした}の[会議]{かいぎ}、[何時]{なんじ}からでしたっけ？ (What time does tomorrow’s meeting start again?)",
          book:"In the app you hear: 明日の会議、何時からでしたっけ？(あしたのかいぎ、なんじからでしたっけ？) Which reply fits?"
        },
        {
          id:"e3u12-l9-x5",
          after:9,
          type:"type",
          q:"You want to borrow a pen from someone at the counter. Type the missing word: 「すみません、ペンを（　）いただけますか。」",
          answer:"かして",
          accept:["貸して"],
          hint2:"The verb for lending is 貸す (かす). Make its て-form.",
          hint:"The other person lends: 貸す.",
          wrongs:[
            {v:"かりて", why:"借りていただけますか asks the other person to borrow something. But they’re going to lend you the pen, so use [貸]{か}して."},
            {v:"かしてあげて", why:"With あげる, it would be a favor to a third person. Just say [貸]{か}していただけますか."}
          ],
          why:"〜ていただけますか asks for a favor. You want the other person to lend you a pen, so it’s [貸]{か}していただけますか.",
          book:"Write the missing word: すみません、ペンを（　）いただけますか。"
        }
      ],
      apply:{
        intro:"Practice with real recordings that come with scripts, so you can check what you heard.",
        tasks:[
          {
            t:"Take notes with symbols",
            how:[
              "Choose a short conversation with a script.",
              "While listening, write only numbers, names, arrows (→), crosses (✗) and check marks (✓).",
              "Without the script, retell the conversation from your notes. Then check."
            ],
            write:"My notes… what my notes helped with… what they missed…"
          },
          {
            t:"Turn this lesson’s transcripts into listening",
            how:[
              "Ask a friend or family member who agrees to read Transcripts 1–3 (Lessons 5 and 6) aloud, one at a time, while you don’t look.",
              "Answer each question from memory and your notes.",
              "Then read the transcript and mark the words that decided the answer."
            ],
            write:"Transcript 1… 2… 3… the deciding words…"
          }
        ],
        proof:"A page of symbol notes on a real conversation, and your answers to the three transcripts heard aloud."
      }
    },
    {
      id:"e3u12-l4",
      title:"Fillers, aizuchi and soft refusals",
      minutes:50,
      hook:{
        q:"You invite a friend to a party. She answers: 「行けないことはないんだけど……。」 What is she telling you?",
        options:["She can come, but she is hesitating", "She definitely can’t come", "She is very eager to come", "She has already decided to come"],
        answer:0,
        reveal:"**She can come, but she is hesitating.** 〜ないことはない is a double negative: “it’s not that I can’t go”, so she could. The けど…… trailing off shows a “but” she leaves unsaid, and often means she would rather not. Real speech is full of fillers, contractions and unfinished sentences like this. This lesson teaches you to hear fillers, listening signals and unfinished sentences, and to use a few yourself."
      },
      goals:[
        "Hear fillers as signals: thinking, hesitation, softening",
        "Use aizuchi to show you are following, and know they don’t mean “I agree”",
        "Understand and make soft refusals with unfinished sentences"
      ],
      learn:[
        {
          h:"Fillers: the sounds of thinking",
          body:[
            {
              lead:"Native speakers don’t speak in finished sentences. They pause, search for words and soften what they say, and they fill the gaps with small sounds."
            },
            "These [[filler-japanese|fillers]] (フィラー) carry no content, but they do carry a signal. Learn to hear them, and then to let them go past.",
            {
              table:[
                ["Filler", "What it signals", "Example"],
                ["えーと / ええと", "Thinking, searching for an answer", "えーと、駅の北口です。"],
                ["あのう", "Polite hesitation, often before a request", "あのう、すみません、ちょっといいですか。"],
                ["まあ", "Softening: “well, more or less”", "まあ、悪くはないですね。"],
                ["なんか", "Casual, vague: “kind of”, “somehow”", "なんか、急に海が見たくなって。"]
              ]
            }
          ]
        },
        {
          h:"More fillers, and what to do with them",
          body:[
            "Three more fillers you will hear often:",
            {
              table:[
                ["Filler", "What it signals", "Example"],
                ["その / あの", "Searching for a word", "その……、あの、[書類]{しょるい}のことなんですが。"],
                ["うーん", "Thinking, or mild doubt", "うーん、どうかな。"],
                ["ほら", "Pointing to something both people know: “you know”", "ほら、駅前の新しい店。"]
              ]
            },
            "Fillers are part of normal, natural Japanese, including in JLPT listening, where the recorded conversations sound like real people. When you hear one, don’t try to translate it. Notice what it tells you (the speaker is thinking, hesitating or about to ask), then wait for the content.",
            {
              tip:"あのう with a long, falling voice before a request is polite. A sharp あの! is closer to “Hey!”. Tone changes the meaning of many fillers."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Which filler fits each situation? Write one from the two filler tables.",
            {
              ol:[
                "You are asked the way and need a moment to think.",
                "You stop a stranger politely to ask something.",
                "You remind a friend of a store you both know: “you know, the new one by the station”.",
                "You soften a mild opinion: “well, it’s not bad”."
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Aizuchi: showing you are listening",
          body:[
            "**Answers to Your turn 1.** 1 えーと (or うーん). 2 あのう, with a long, soft voice. 3 ほら、駅前の新しい店. 4 まあ、悪くはないですね.",
            "Listeners in Japanese conversation give frequent small signals, called [[aizuchi|[相槌]{あいづち}]] (aizuchi): はい, ええ, うん, へえ, そうなんだ, なるほど, [本当]{ほんとう}？ The Academic Japanese unit on seminars teaches them for discussion ({{zemi-discussion}}).",
            {
              table:[
                ["Aizuchi", "Style", "Signal"],
                ["はい / ええ", "Polite", "I’m following"],
                ["うん", "Casual", "I’m following"],
                ["へえ / そうなんだ", "Casual", "That’s new to me"],
                ["なるほど", "Between equals; to a teacher or senior it can sound like you are judging them", "I see, that makes sense"],
                ["そうなんですね / そうですか", "Polite; safe with a teacher or senior", "I see; that’s new to me"],
                ["そうですね", "Polite", "Agreement, or just time to think"]
              ]
            }
          ]
        },
        {
          h:"Aizuchi don’t mean “I agree”",
          body:[
            "For listening, the key fact is that aizuchi mean “I’m following”, not “I agree”. A listener can say はい, はい many times and then disagree. In a JLPT conversation, wait for what the listener says after the aizuchi.",
            {
              warn:"そうですね…… at the start of an answer, slow and falling, is usually thinking time, not agreement. 「そうですね……。ちょっと考えさせてください。」 is a polite way of saying “not yet”."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write the aizuchi you would use in each conversation.",
            {
              ol:[
                "A colleague explains a new rule, and you show you are following. (polite)",
                "A friend tells you something surprising about her trip. (casual)",
                "Your teacher explains why a sentence is wrong, and now you understand. (polite)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Unfinished sentences and soft refusals",
          body:[
            "**Answers to Your turn 2.** 1 はい or ええ. 2 へえ or そうなんだ. 3 そうなんですね (or そうですか). Avoid なるほど here: with friends and colleagues it is fine, but to a teacher many people hear it as judging what they said. Remember that none of these says “I agree”: they say “I’m with you”.",
            "Japanese speakers often leave the end of a sentence unsaid, and let the listener complete it. The unsaid part is often a refusal or a request.",
            {
              table:[
                ["You hear", "It often means"],
                ["行けないことはないんだけど……", "I could go, but I’d rather not, or I’m not sure"],
                ["それはちょっと……", "A soft no"],
                ["ちょっと用事があって……", "A reason, which usually means no"],
                ["もう少し考えてみます", "Not yet, and sometimes a polite no"],
                ["[手伝]{てつだ}ってもらえると[助]{たす}かるんだけど……", "A request: it would help if you could"],
                ["行ってみたら？", "A suggestion: why don’t you go?"]
              ]
            }
          ]
        },
        {
          h:"Soft refusals in quick-response items",
          body:[
            "In [即時]{そくじ}[応答]{おうとう} (quick response) items, this is exactly what is tested: does the reply fit what the speaker really means? To 「それはちょっと……。」 a natural reply is 「そうですか。じゃあ、また今度。」, not a cheerful 「よかったです。」",
            {
              warn:"These are tendencies, not fixed rules. Context and tone decide. 「ちょっと……いいよ、行く！」 said with a laugh is a yes. When the meaning matters, a kind line such as 「[無理]{むり}しなくていいですよ。」 (“You don’t have to push yourself.”) makes it easy for the other person to say no clearly."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Refuse each invitation softly, without saying いいえ. Use ちょっと and leave the sentence unfinished.",
            {
              ol:[
                "A colleague invites you to karaoke on Friday, but you have plans.",
                "A friend asks you to help him move on Sunday, but you have to work.",
                "A salesclerk suggests a more expensive phone."
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Answers to Your turn 3",
          body:[
            "For example: 1 すみません、金曜日はちょっと[用事]{ようじ}があって……。 2 ごめん、日曜はちょっとバイトが……。 3 うーん、それはちょっと……。 Each one gives a reason, or only a soft ちょっと, and leaves the “no” unsaid. The listener completes it.",
            {
              table:[
                ["✗ Too direct", "✓ Softer", "Why"],
                ["いいえ、いきません。", "すみません、その日はちょっと……。", "A plain いいえ to an invitation can sound cold."],
                ["いやです。", "うーん、それはちょっと……。", "いや is a strong personal refusal."],
                ["ひまじゃないです。", "ちょっと[用事]{ようじ}があって……。", "A reason, unfinished, is the usual soft no."]
              ]
            },
            "The direct forms are written in hiragana: they are correct Japanese, just too blunt for these situations.",
            {key:"Hear fillers as thinking, aizuchi as “I’m following”, and unfinished sentences as meaning."}
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l4-x1",
          after:1,
          type:"match",
          q:"Match each filler to what it usually signals.",
          pairs:[
            ["えーと", "Thinking, searching for an answer", "People say えーと while they think, like “let me see” in English."],
            ["あのう", "Polite hesitation, often before a request", "あのう、すみません… is a polite way to start a request or a question."],
            ["まあ", "Softening a judgment: “well, more or less”", "まあ、悪くはない is a mild, careful opinion."],
            ["なんか", "Vague and casual: “kind of”", "なんか、急に… makes the words after it sound less definite."],
            ["ほら", "Pointing to something both people know", "With ほら、駅前の新しい店, the speaker reminds the listener of something they both know."]
          ]
        },
        {
          id:"e3u12-l4-x9",
          after:1,
          type:"mcq",
          say:"えーと、駅の北口を出て、まっすぐです。",
          q:"Listen. What does えーと tell you here?",
          options:[
            {
              t:"The speaker is thinking before giving directions",
              ok:true,
              why:"えーと fills a pause while the speaker thinks. The directions come after it."
            },
            {t:"The speaker doesn’t know the way", why:"The speaker does know the way, because clear directions follow."},
            {t:"The speaker is angry", why:"えーと is neutral. It only shows that the speaker is thinking."},
            {t:"The speaker is saying “no”", why:"えーと doesn’t mean yes or no."}
          ],
          why:"You heard: えーと、[駅]{えき}の[北口]{きたぐち}を[出]{で}て、まっすぐです。 (Um, go out of the north exit of the station, and go straight.)",
          book:"In the app you hear: えーと、駅の北口を出て、まっすぐです。(えーと、えきのきたぐちをでて、まっすぐです。) What does えーと tell you here?"
        },
        {
          id:"e3u12-l4-x2",
          after:9,
          type:"mcq",
          q:"You ask a colleague to help on Saturday. She says: 「土曜日ですか。うーん、それはちょっと……。」 What does she mean?",
          options:[
            {t:"A polite no", ok:true, why:"うーん shows that she’s hesitating, and an unfinished それはちょっと…… is a common soft refusal."},
            {t:"Yes, for a short time (ちょっと = a little)", why:"ちょっと does mean “a little”, but an unfinished それはちょっと…… is a set way of saying no."},
            {
              t:"She needs a moment to check her calendar, then she will say yes",
              why:"She doesn’t promise a yes. If she wanted to check first, she might say [確認]{かくにん}してみます."
            },
            {t:"She is asking which Saturday you mean", why:"With 土曜日ですか, she repeats your words to buy time. She isn’t asking you a new question."}
          ]
        },
        {
          id:"e3u12-l4-x10",
          after:9,
          type:"mcq",
          say:"すみません、土曜日はちょっと用事があって……。",
          q:"Listen. You invited this person to dinner. What is the answer?",
          options:[
            {t:"A polite no", ok:true, why:"If someone leaves a reason unfinished and adds ちょっと, it usually means no."},
            {t:"Yes, but a little late", why:"ちょっと makes the refusal softer here. It doesn’t mean “a little late”."},
            {t:"Yes, on Saturday", why:"Saturday is the day when the speaker can’t come."},
            {t:"She will answer later", why:"The speaker has already given you an answer, in a soft way."}
          ],
          why:"You heard: すみません、[土曜日]{どようび}はちょっと[用事]{ようじ}があって……。 (Sorry, on Saturday I have something to do…)",
          book:"In the app you hear: すみません、土曜日はちょっと用事があって……。(すみません、どようびはちょっとようじがあって……。) You invited this person to dinner. What is the answer?"
        },
        {
          id:"e3u12-l4-x11",
          after:9,
          type:"type",
          q:"Type the word that softens a refusal: 「それは（　）……。」 (That’s a bit…)",
          answer:"ちょっと",
          accept:["一寸"],
          hint2:"The everyday word for “a little”: four kana with a small っ, starting with ち.",
          hint:"It means “a little”.",
          wrongs:[
            {v:"だめ", why:"それはだめ is a clear, strong no. For a soft refusal, say それはちょっと……."},
            {v:"すこし", why:"すこし means “a little” in amount. In refusals, people use ちょっと."}
          ],
          why:"それはちょっと…… is a very common soft no. You leave it unfinished, and the listener understands the rest.",
          book:"Write the softening word: それは（　）……。"
        },
        {
          id:"e3u12-l4-x12",
          after:9,
          type:"type",
          q:"A teacher explains a point, and now you understand. Type the polite aizuchi for “I see” that is safe with a teacher.",
          answer:["そうなんですね", "そうですか"],
          hint:"It is polite, so it ends in です…",
          hint2:"そう + なん + ですね: “Oh, so that’s how it is.”",
          wrongs:[{v:"なるほど", why:"なるほど is fine with friends and colleagues. But if you say it to a teacher, many people feel that you’re judging what they said. Use そうなんですね."}, {v:"なるほどですね", why:"なるほどですね sounds polite, but it’s still なるほど, and many people find it odd with a teacher. Use そうなんですね."}, {v:"へえ", why:"へえ is casual and shows surprise, so it isn’t the safe choice with a teacher."}, {v:"うん", why:"うん is casual, like “yeah, I’m following”. With a teacher, use そうなんですね."}],
          why:"そうなんですね (or そうですか) politely shows that you’ve learned something new and understand it. Keep なるほど for friends and colleagues of your own level.",
          book:"Write the polite aizuchi for “I see” to use with a teacher."
        }
      ],
      apply:{
        intro:"Listen to real speech, and start a short daily shadowing habit.",
        tasks:[
          {
            t:"Hunt for fillers and aizuchi",
            how:[
              "Choose a short stretch of natural conversation with a script or Japanese subtitles (an IRODORI dialogue, a learners’ podcast, an interview).",
              "Count the fillers (えーと, あのう, まあ, なんか…) and the aizuchi (はい, うん, へえ…).",
              "For three of them, write what they signaled in that moment."
            ],
            write:"Fillers… aizuchi… three examples and their signals…"
          }
        ],
        proof:"A count of fillers and aizuchi in a real conversation, with three examples and their signals."
      }
    },
    {
      id:"e3u12-l10",
      read: [{book:"taekim", where:"Chapter 4, section 4.17 “Casual Patterns and Slang”", note:"Explains why sounds merge in casual speech. Some notes on men’s and women’s speech are dated."}],
      title:"Casual speech by ear, and shadowing",
      minutes:60,
      hook:{
        q:"A friend says: 「ごめん、もう帰んなきゃ。」 What does she mean?",
        options:["Sorry, I have to go home now", "Sorry, I don’t want to go home", "Sorry, I came home late", "Sorry, let’s go home together"],
        answer:0,
        reveal:"**I have to go home now.** 帰んなきゃ is 帰らなければ（ならない）: ら became ん, and なければ became なきゃ. In casual speech, forms you know on paper are shortened and merged. This lesson teaches you to hear them as their full forms, and then shows shadowing, a way to practice with real audio."
      },
      goals:[
        "Hear casual contractions (〜てる, 〜ちゃう, 〜とく, 〜なきゃ, 〜ん) as their full forms",
        "Switch a casual conversation into polite speech",
        "Practice with real audio by shadowing, and describe fairly what research says about it"
      ],
      learn:[
        {
          h:"Casual speech you will hear",
          body:[
            "Unit 5, Lesson 5 taught casual speech ({{casual-conversation}}). In listening, the same forms come fast, with sounds merged and particles dropped ([[particle-dropping]]). These [[contraction-casual|casual contractions]] are the ones you will hear most.",
            {
              table:[
                ["You hear", "Full form", "Example"],
                ["〜てる / 〜てた", "〜ている / 〜ていた", "土曜はずっとレポート書いてた。"],
                ["〜ちゃう / 〜ちゃった (〜じゃう)", "〜てしまう / 〜てしまった", "バイト入れちゃった。"],
                ["〜とく", "〜ておく", "電車の時間、[調]{しら}べとく。"],
                ["〜なきゃ", "〜なければ（ならない）", "もう帰らなきゃ。"]
              ]
            }
          ]
        },
        {
          h:"More contractions: って, ん, じゃん and かも",
          body:[
            "Four more change quotes, sounds and endings:",
            {
              table:[
                ["You hear", "Full form", "Example"],
                ["〜って", "と / という / と言っていた / は", "来月[引]{ひ}っ[越]{こ}すんだって？"],
                ["〜ん", "ら or る before な, の or だ", "わかんない。何してんの？"],
                ["〜じゃん", "〜じゃない (asking you to agree)", "いいじゃん。"],
                ["かも", "かもしれない", "[再来週]{さらいしゅう}なら[大丈夫]{だいじょうぶ}かも。"]
              ]
            }
          ]
        },
        {
          h:"Hearing the ん change, and 〜っけ",
          body:[
            "The 〜ん change often happens in fast casual speech when ら or る comes before な, の or だ: わからない becomes わかんない, and 何をしているの becomes 何してるの and then 何してんの. You don’t need to say these yourself, but you need to recognize them.",
            "Remember 〜っけ from Unit 10, Lesson 8 ([[kke]]): 何時だったっけ？ checks something you have forgotten. It is common in casual speech and in JLPT conversations.",
            {
              tip:"Many contractions are casual, so use the full forms in writing and in polite speech. Listening to friends’ conversations and polite conversations side by side is the fastest way to learn which is which."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the full form of each casual phrase.",
            {ol:["書いてた", "[忘]{わす}れちゃった", "[予約]{よやく}しとく", "もう[寝]{ね}なきゃ", "わかんない"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Read it: a casual conversation",
          body:[
            "**Answers to Your turn 1.** 1 書いていた. 2 [忘]{わす}れてしまった. 3 [予約]{よやく}しておく. 4 もう[寝]{ね}なければ（ならない）. 5 わからない.",
            "Questions first: あおいさんは日曜日に何をしましたか。[二人]{ふたり}はいつ行きますか。電車の時間はだれが[調]{しら}べますか。",
            {
              ex:"かいと：ねえ、[週末]{しゅうまつ}、何してた？\nあおい：土曜はずっと家でレポート書いてた。日曜は、なんか、急に山が見たくなっちゃって、[一人]{ひとり}で電車[乗]{の}って行ってきた。\nかいと：えー、いいなあ。[寒]{さむ}くなかった？\nあおい：[寒]{さむ}かったけど、人がいなくて、すっごく[静]{しず}かだったよ。今度、いっしょに行かない？\nかいと：行く行く！　あ、でも、来週はバイト入れちゃったんだよね……。[再来週]{さらいしゅう}なら[大丈夫]{だいじょうぶ}かも。\nあおい：じゃ、[再来週]{さらいしゅう}ね。電車の時間、[調]{しら}べとく。",
              label:"Transcript 4: two friends"
            }
          ]
        },
        {
          h:"What Aoi and Kaito decide",
          body:[
            {
              list:[
                "**Gist:** Aoi went to the mountains on her own on Sunday, and the two plan to go together.",
                "**Sunday:** 山が見たくなっちゃって, [一人]{ひとり}で電車[乗]{の}って行ってきた: she suddenly felt like seeing the mountains and went by train alone. に is dropped after 電車.",
                "**When:** でも changes the plan again: next week Kaito has a shift at work (バイト入れちゃった), so [再来週]{さらいしゅう}, the week after next.",
                "**Who checks the trains:** Aoi. [調]{しら}べとく is [調]{しら}べておく: I’ll look them up (in advance).",
                "**Casual forms:** 書いてた, なっちゃって, すっごく (a strong すごく), 行く行く (an eager yes), じゃ (じゃあ), かも."
              ]
            },
            {tip:"Repeating a verb (行く行く！) is an eager casual yes. Compare it with the hesitant 行けないことはないんだけど…… from Lesson 7’s warm-up."}
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Rewrite these lines from Transcript 4 in polite speech, as if Kaito were talking to a teacher.",
            {ol:["[週末]{しゅうまつ}、何してた？", "来週はバイト入れちゃったんだよね。", "電車の時間、[調]{しら}べとく。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Shadowing: practicing with real audio",
          body:[
            "**Answers to Your turn 2.** 1 [週末]{しゅうまつ}は何をしていましたか。 2 来週はアルバイトを入れてしまったんです。 3 電車の時間を[調]{しら}べておきます。 The particles come back (は, を), the contractions open up, and the endings become です・ます.",
            "[[shadowing|Shadowing]] (シャドーイング) means listening to a recording and repeating it out loud almost at the same time, a fraction of a second behind, like a shadow. You copy the sounds, rhythm and intonation, not just the words.",
            "Its roots are usually traced to psychology experiments on attention, to speech therapy and to interpreter training. Today it is widely used in language classes, including in Japan for both Japanese and English.",
            {
              fig:"<svg viewBox=\"0 0 340 396\"><defs><marker id=\"u12c\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">Shadowing, step by step</text><rect class=\"d-panel\" x=\"8\" y=\"30\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"52\">1. Listen 2–3 times</text><text class=\"s\" x=\"20\" y=\"70\">No script. Get the gist.</text><path class=\"d-ink\" d=\"M170 82 V94\" stroke-width=\"2\" marker-end=\"url(#u12c)\"/><rect class=\"d-panel\" x=\"8\" y=\"98\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"120\">2. Read the script</text><text class=\"s\" x=\"20\" y=\"138\">Check every word you missed</text><path class=\"d-ink\" d=\"M170 150 V162\" stroke-width=\"2\" marker-end=\"url(#u12c)\"/><rect class=\"d-lup\" x=\"8\" y=\"166\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"188\">3. Read along with the audio</text><text class=\"s\" x=\"20\" y=\"206\">Script in front of you, same speed</text><path class=\"d-ink\" d=\"M170 218 V230\" stroke-width=\"2\" marker-end=\"url(#u12c)\"/><rect class=\"d-gold\" x=\"8\" y=\"234\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"256\">4. Shadow</text><text class=\"s\" x=\"20\" y=\"274\">No script, a little behind the voice</text><path class=\"d-ink\" d=\"M170 286 V298\" stroke-width=\"2\" marker-end=\"url(#u12c)\"/><rect class=\"d-sage\" x=\"8\" y=\"302\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"324\">5. Record and compare</text><text class=\"s\" x=\"20\" y=\"342\">Privately. Fix one thing next time.</text><text x=\"170\" y=\"380\" text-anchor=\"middle\" class=\"s\">30–60 seconds of audio, a little every day</text></svg>",
              alt:"Five steps going down. 1, listen two or three times with no script and get the gist. 2, read the script and check every word you missed. 3, read along with the audio, script in front of you, same speed. 4, shadow: no script, a little behind the voice. 5, record and compare, privately, and fix one thing next time. Below: 30 to 60 seconds of audio, a little every day.",
              cap:"Steps 1–3 make sure you understand the text first; step 4 is the shadowing itself."
            },
            {
              ol:[
                "**Choose a short recording** of 30–60 seconds, a little easier than your level, with a script.",
                "**Listen two or three times** without the script, for the gist.",
                "**Read the script** and look up anything you missed.",
                "**Read aloud along with the recording**, looking at the script. This step is often called overlapping.",
                "**Shadow without the script**, a little behind the voice. Keep going even if you miss a word.",
                "**Record yourself (privately) and compare** with the original. Choose one thing to fix: a long vowel, a small っ, the rhythm or the rise and fall."
              ]
            },
            {h:"What the research says"},
            "Studies, many of them with Japanese learners of English, suggest that shadowing can help learners hear words in fast speech. It can also improve the rhythm, intonation and fluency of their speaking. Learners usually find it useful. The evidence has limits. A 2024 systematic review (a University of Oxford master’s research paper) looked at 44 studies on shadowing for pronunciation. It found benefits for how easy learners were to understand, and for fluency and intonation. But it called the effect on individual sounds inconclusive. It also noted that many studies used controlled tasks. A 2025 study in *JALT Journal* found that learners who repeated more got higher listening scores, but it had no control group. So treat shadowing as a useful practice with promising evidence, not a magic method ({{natural-japanese-input}}).",
            {
              warn:"Shadowing is tiring. If you can’t keep up, slow the audio down (many players have a speed setting), choose an easier text, or go back to reading along. A short, focused session does more than a long one spent mumbling."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Choose one line from the app to shadow: any example sentence in this unit with a ▶ button. Follow these steps, then write two notes.",
            {
              ol:[
                "Play it twice and read along.",
                "Play it and speak with it, just behind the voice, three times.",
                "Record yourself privately and compare."
              ]
            },
            "Notes: one sound or rhythm you got right, and one you want to fix.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"A model answer for Your turn 3",
          body:[
            "**A model answer for Your turn 3.** For example: “I kept up with the speed of the line, but I dropped the small pause (っ) in 行ってきた.” Notes like these, one good point and one to fix, are enough each time.",
            "Use free recordings that come with a script, so you can check what you heard. The app’s ▶ recordings are good for single lines; for longer listening and shadowing, try these."
          ]
        },
        {
          h:"Real audio to practice with",
          body:[
            {
              list:[
                "**IRODORI** (the Japan Foundation): free PDF textbooks and MP3 audio at every level. The new Pre-Intermediate (A2/B1) book has 18 lessons and 3 hours 40 minutes of audio, and the scripts of most dialogues are in the book. It suits listening practice and shadowing at this stage. The audio can be downloaded from the site, irodori.jpf.go.jp.",
                "**NHKやさしいことばニュース** (NEWS WEB EASY): short news in easy Japanese, with audio. Lesson 11 explains how to use it and the confirmation screen it shows first.",
                "**The JLPT’s official sample questions** on jlpt.jp: one sample for each test item type, the listening types included, so you can hear what each one sounds like. The site was closed for a while from late November 2026 (Lesson 12 explains why); if it doesn’t open, try again later.",
                "**Podcasts and videos for learners**: choose ones with a transcript or Japanese subtitles, at a level where you understand most of it."
              ]
            },
            {
              key:"Hear fillers as signals, contractions as their full forms, and unfinished sentences as meaning. Then practice with real audio, a little every day."
            }
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l4-x3",
          after:2,
          type:"match",
          q:"Match each casual form to its full form.",
          pairs:[
            ["書いてた", "書いていた", "In 〜てた, the い of 〜ていた is dropped."],
            ["入れちゃった", "入れてしまった", "〜ちゃった is the casual form of 〜てしまった."],
            ["[調]{しら}べとく", "しらべておく", "〜とく is the casual form of 〜ておく. [調]{しら}べておく means to look something up in advance."],
            ["帰らなきゃ", "帰らなければ", "〜なきゃ is the casual form of 〜なければ. People leave ならない (must) unsaid."],
            ["わかんない", "わからない", "In fast casual speech, ら becomes ん before な."]
          ]
        },
        {
          id:"e3u12-l4-x4",
          after:5,
          type:"spot",
          q:"Read what Aoi says, and tap the casual contractions (the shortened forms of longer grammar forms).",
          ask:"casual contractions",
          parts:[
            {t:"土曜は", flag:false, why:"土曜 is a normal short word for 土曜日, and は is a normal particle. Neither is a shortened grammar form."},
            {t:"ずっと", flag:false, why:"ずっと (all the time) is an ordinary adverb."},
            "家でレポート",
            {t:"書いてた", flag:true, why:"書いてた is the contraction of 書いていた."},
            "。日曜は、なんか、急に山が",
            {t:"見たくなっちゃって", flag:true, why:"〜ちゃって is the contraction of 〜てしまって."},
            "、",
            {t:"[一人]{ひとり}で", flag:false, why:"[一人]{ひとり}で (alone) is standard Japanese."},
            "電車[乗]{の}って",
            {t:"行ってきた", flag:false, why:"行ってきた is the ordinary plain past of 行ってくる, not a contraction."},
            "。……電車の時間、",
            {t:"[調]{しら}べとく", flag:true, why:"[調]{しら}べとく is the contraction of [調]{しら}べておく."},
            "。"
          ]
        },
        {
          id:"e3u12-l4-x5",
          after:4,
          type:"mcq",
          q:"Transcript 4: [二人]{ふたり}はいつ山に行きますか。",
          options:[
            {
              t:"The week after next",
              ok:true,
              why:"Kaito has a shift next week (バイト入れちゃった), so he says [再来週]{さらいしゅう}なら[大丈夫]{だいじょうぶ}かも. Aoi confirms it: じゃ、[再来週]{さらいしゅう}ね."
            },
            {t:"Next week", why:"They talk about 来週, but でも rules it out. Kaito already has a shift then."},
            {t:"This Sunday", why:"Aoi went alone on Sunday. They’re planning the trip together for later."},
            {t:"They haven’t decided", why:"They do decide: じゃ、[再来週]{さらいしゅう}ね. Aoi even offers to check the trains."}
          ]
        },
        {
          id:"e3u12-l4-x6",
          after:4,
          type:"mcq",
          q:"Transcript 4: 電車の時間はだれが[調]{しら}べますか。",
          options:[
            {t:"Aoi", ok:true, why:"Aoi says 電車の時間、[調]{しら}べとく: “I’ll look up the train times.” 〜とく is 〜ておく."},
            {t:"Kaito", why:"Kaito speaks before that. The last line, with [調]{しら}べとく, is Aoi’s."},
            {t:"Both of them together", why:"Aoi offers to do it herself. They don’t say that they’ll do it together."},
            {t:"Nobody: they will drive", why:"They talk about the train times, so they plan to go by train."}
          ]
        },
        {
          id:"e3u12-l10-x1",
          after:5,
          type:"type",
          q:"Type the casual contraction you would hear for this: 「電車の時間、[調]{しら}べておく。」 → 「電車の時間、[調]{しら}べ（　）。」",
          answer:"とく",
          hint2:"〜ておく shortens to 〜とく, so 調べておく becomes 調べ + two kana.",
          hint:"〜ておく shortens to two kana.",
          wrongs:[{v:"ちゃう", why:"ちゃう is the contraction of 〜てしまう. 〜ておく becomes 〜とく."}, {v:"てる", why:"てる is the contraction of 〜ている. 〜ておく becomes 〜とく."}],
          why:"〜ておく becomes 〜とく in casual speech. [調]{しら}べとく means “I’ll look it up (in advance)”.",
          book:"Write the contraction: 電車の時間、調（しら）べ（　）。"
        },
        {
          id:"e3u12-l10-x2",
          after:5,
          type:"mcq",
          say:"ごめん、宿題、家に忘れてきちゃった。",
          q:"Listen. What happened?",
          options:[
            {t:"The speaker left the homework at home by mistake", ok:true, why:"〜ちゃった is the casual form of 〜てしまった. It shows that something went wrong and that the speaker regrets it."},
            {t:"The speaker finished the homework at home", why:"[忘]{わす}れて means that the speaker forgot (to bring it), not that they finished it."},
            {t:"The speaker is going home to do the homework", why:"The speaker is talking about something that has already happened."},
            {t:"There is no homework today", why:"The speaker does have homework, but it’s at home."}
          ],
          why:"You heard: ごめん、[宿題]{しゅくだい}、[家]{いえ}に[忘]{わす}れてきちゃった。 (Sorry, I left my homework at home.)",
          book:"In the app you hear: ごめん、宿題、家に忘れてきちゃった。(ごめん、しゅくだい、いえにわすれてきちゃった。) What happened?"
        },
        {
          id:"e3u12-l4-x7",
          after:7,
          type:"order",
          q:"Put the steps of a shadowing session in order.",
          items:[
            {t:"Listen two or three times without the script", why:"Get the gist first, so that you know what you’ll be repeating."},
            {t:"Read the script and check the words you missed", why:"Make sure that you understand every word before you try to copy it."},
            {
              t:"Read aloud along with the recording, looking at the script",
              why:"Reading along (overlapping) helps you to link the written words to the sounds and the speed."
            },
            {t:"Shadow without the script, a little behind the voice", why:"In this step you’re really shadowing. You copy the sound as you hear it."},
            {t:"Record yourself privately and compare with the original", why:"When you compare the two, you find one thing to fix next time."}
          ]
        },
        {
          id:"e3u12-l4-x8",
          after:7,
          type:"mcq",
          q:"Which statement about the research on shadowing is fair?",
          options:[
            {
              t:"It seems to help, but the evidence has limits",
              ok:true,
              why:"Shadowing seems to help with listening and with the rhythm and fluency of speech, but there are limits. A 2024 review found the effect on individual sounds inconclusive, and the 2025 study had no control group."
            },
            {
              t:"It has been proven to fix every part of pronunciation",
              why:"“Proven” and “every part” are too strong. The 2024 review called the effect on individual sounds inconclusive."
            },
            {t:"There is no research on shadowing at all", why:"Researchers have done many studies, and a 2024 systematic review looked at 44 of them."},
            {
              t:"It only works for professional interpreters",
              why:"Shadowing came into language teaching from interpreter training, but most studies are with ordinary language learners."
            }
          ]
        },
        {
          id:"e3u12-l10-x3",
          after:10,
          type:"mcq",
          say:"え、それ、まだ聞いてないんだけど。だれが決めたの？",
          q:"Listen. What does the speaker mean?",
          options:[
            {t:"Nobody told the speaker yet", ok:true, why:"聞いてない is the casual form of 聞いていない, “I haven’t heard”."},
            {t:"The speaker isn’t listening", why:"聞いてない means “I haven’t been told” here. It doesn’t mean “I’m not listening”."},
            {t:"The speaker decided it", why:"The speaker asks who decided it, so it must have been someone else."},
            {t:"The speaker already knew", why:"まだ…ない means “not yet”, so this is news to the speaker."}
          ],
          why:"You heard: え、それ、まだ[聞]{き}いてないんだけど。だれが[決]{き}めたの？ (What? I haven’t heard about that yet. Who decided it?)",
          book:"In the app you hear: え、それ、まだ聞いてないんだけど。だれが決めたの？(え、それ、まだきいてないんだけど。だれがきめたの？) What does the speaker mean?"
        },
        {
          id:"e3u12-l10-x4",
          after:10,
          type:"type",
          q:"A friend says 「わかんない」. Type the full form.",
          answer:"わからない",
          accept:["分からない"],
          hint2:"In casual speech ん replaces ら: わか(ら)ない.",
          hint:"ん replaces one kana before な.",
          wrongs:[
            {v:"わかない", why:"わかる becomes わからない in the negative, and ん stands for the ら."},
            {v:"わかった", why:"わかった is the past, “I understood”. But わかんない is negative."}
          ],
          why:"In fast casual speech, ら often becomes ん before な: わからない → わかんない.",
          book:"Write the full form of わかんない."
        }
      ],
      apply:{
        intro:"Listen to real speech, and start a short daily shadowing habit.",
        tasks:[
          {
            t:"Shadow for one week",
            how:[
              "Choose 30–60 seconds of audio with a script, a little easy for you (for example from IRODORI).",
              "Each day, follow the six steps.",
              "Record yourself privately on day 1 and day 7, and note one thing that improved and one to fix next."
            ],
            write:"My audio… day 1… day 7… what improved… what to fix…"
          },
          {
            t:"Switch the register",
            how:[
              "Rewrite Transcript 4 as if Kaito were talking to a teacher: full forms and です・ます.",
              "Change 書いてた to 書いていました, [調]{しら}べとく to [調]{しら}べておきます, and so on.",
              "Read both versions aloud and notice how the rhythm changes."
            ],
            write:"[週末]{しゅうまつ}は何をしていましたか。…"
          }
        ],
        proof:"A week of shadowing notes, with your day 1 and day 7 comparison, and Transcript 4 rewritten in polite speech."
      }
    },
    {
      id:"e3u12-l6",
      read: [{book:"mtall", where:"Chapter 2, section 2.7 “The advantages and disadvantages of neural machine translation”", note:"Why a translation can sound good and still be wrong, for example when the subject is left out. The examples are not Japanese."}],
      title:"Machine translation: what goes wrong and how to check",
      minutes:55,
      hook:{
        q:"Mariya writes in the house group chat: 「イエンさん、[熱]{ねつ}があるんだって。[今日]{きょう}の夕ごはん、いらないって。」 Cheska puts it into a translation app, which says: “Yến apparently has a fever. I don’t need dinner today.” Who doesn’t need dinner?",
        options:["Yến", "Mariya, who wrote the message", "Cheska, who is reading it", "Everyone in the house"],
        answer:0,
        reveal:"**Yến.** The second sentence has no subject, which is normal in Japanese. The person is still Yến from the sentence before, and 〜って at the end reports what she said (“she says she doesn’t need dinner”), as in Lesson 8. English needs a subject in every sentence, so the app had to guess, and it guessed “I”. Translation tools and AI chatbots are useful, but they guess. They don’t tell you which parts were guesses. This lesson shows what they get wrong in Japanese, how to check them, and how to use a chatbot as a tutor without letting it do your learning for you."
      },
      goals:[
        "Explain where translation tools guess in Japanese: subjects, politeness, keigo, set phrases and names",
        "Check a translation with back-translation, a dictionary and a person, and know what each check misses",
        "Write simply before you translate, and fix translated-sounding Japanese"
      ],
      learn:[
        {
          h:"Two useful tools that guess",
          body:[
            {
              lead:"A translation app turns a long notice into English in seconds. An AI chatbot explains grammar at midnight and chats in Japanese for as long as you like. Used well, they speed up learning. Used badly, they do the learning for you."
            },
            "[[machine-translation|Machine translation]] ([機械]{きかい}[翻訳]{ほんやく}) means tools such as Google Translate, DeepL or the translator in your phone or browser. General AI chatbots from several companies run on [[large-language-model|large language models]], and can translate, explain and hold a conversation too. Both are built from huge amounts of text, and both produce the most likely wording. Neither knows who will read the result unless you tell it, and neither checks its own work.",
            "That works well for the gist, and badly where Japanese and English differ. Unit 8, Lesson 13 warned that translation tools get readings, names and polite meanings wrong ({{dictionary-skills}}). Now you know enough Japanese to see why, and to check.",
            {
              table:[
                ["Usually helpful", "Check it, or ask a person"],
                ["The gist of a long notice or email", "A message to a teacher, a landlord or a company"],
                ["A second opinion on a sentence you have already read", "Names, numbers, dates and deadlines"],
                ["An explanation you can then check in a textbook", "Anything you will sign, hand in or be marked on"],
                ["Example sentences and conversation practice", "Health, legal and money matters"]
              ]
            }
          ]
        },
        {
          h:"What machine translation gets wrong in Japanese",
          body:[
            "Japanese leaves out things English must say, and says things English leaves out. Those gaps are where tools guess.",
            {
              table:[
                ["Problem", "Example", "What goes wrong"],
                ["Missing subjects", "夕ごはん、いらないって。", "English needs “I”, “she” or “they”, so the tool picks one"],
                ["Politeness level", "送るよ / 送ります / お送りします", "All three become “I’ll send it”"],
                ["Keigo direction", "[拝見]{はいけん}する / ご[覧]{らん}になる", "Both become “see”, so who is raised is lost"],
                ["Set phrases", "[結構]{けっこう}です", "“That’s fine” or “no, thank you”"],
                ["Names", "[平川]{ひらかわ}さんから電話がありました。", "“Mr. Hirakawa”? さん shows no gender. The caller is Aoi Hirakawa from Kamome House ([平川]{ひらかわ} is her family name), a woman"]
              ]
            }
          ]
        },
        {
          h:"Missing subjects and politeness",
          body:[
            "**Missing subjects and “you”.** Japanese leaves out a subject that is clear from the context ([[subject-omission]]), as in the warm-up. From English into Japanese, tools often keep every “I”, “my” and “you”: 私は… 私の… あなたは… Natural Japanese leaves most of them out, and uses a person’s name instead of あなた.",
            "**Politeness level.** A translation box sees only your sentence. It doesn’t know whether you are writing to a friend, to Fumiko-san or to a company: inside or outside your group ([[uchi-soto|uchi and soto]]; {{plain-and-polite-speech|choosing a style}}). So it has to pick one level, and it may pick the wrong one. Coming back into English, the level disappears: 送るよ and お送りします are both “I’ll send it”."
          ]
        },
        {
          h:"Keigo, set phrases and names",
          body:[
            "**Keigo direction.** [拝見]{はいけん}する is humble ([[kenjougo]]): it is for your own looking. ご[覧]{らん}になる is respectful ([[sonkeigo]]): it is for the other person’s looking. English has one word, “see”, so a translation into English loses who is being raised. A tool or a learner writing Japanese can put the humble verb on the other person, and this lowers them. Unit 10, Lesson 10 practiced these forms ({{keigo-in-practice}}).",
            "**Set phrases.** [結構]{けっこう}です can mean “that’s fine” or “no, thank you”, and いいです can also be a yes or a no. At a store counter, when the clerk asks 「[袋]{ふくろ}はご[利用]{りよう}ですか」, 「[結構]{けっこう}です」 is a polite no. The situation decides, and a tool working sentence by sentence can choose the wrong meaning.",
            "**Names.** さん and 先生 don’t show gender, and a name in kanji can often be read in several ways, like many kanji words (Unit 8, Lesson 11). A tool may guess “Mr.” for a woman, give the wrong reading, or even translate a name that is also an ordinary word. Ask the person, or check how they write their own name in romaji."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "These sentences sound translated. Rewrite each one as natural Japanese, leaving out what Japanese doesn’t need.",
            {ol:["私は[昨日]{きのう}、私の母に電話しました。", "(To your colleague Tanaka-san) あなたは何時に来ますか。", "私は日本語が[好]{す}きです。私は毎日勉強しています。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Checking a translation: back-translation and the dictionary",
          body:[
            "**Answers to Your turn 1.** 1 [昨日]{きのう}、母に電話しました。 2 [田中]{たなか}さんは何時に来ますか。 (or just 何時に来ますか。) 3 日本語が[好]{す}きで、毎日勉強しています。 Clear subjects and “my” drop out, and a name replaces あなた.",
            "Two quick checks help, and each one catches different problems. ({{ai-across-languages}} has more checks, for any language.)",
            {
              list:[
                "**[[back-translation|Back-translation]]** (round-trip translation): translate the tool’s Japanese back into English, if possible with a different tool, and compare it with what you meant. If the meaning changed, something went wrong.",
                "**A dictionary**: look up the words that matter most (verbs, keigo, set phrases, names) in a dictionary such as Jisho.org ([[jisho-tool]]), and read the tags as well as the meaning. Jisho marks [拝見]{はいけん}, for example, as “Humble (kenjougo) language”."
              ]
            },
            {
              warn:"Back-translation can pass a bad translation. When free online translators were tested this way (Somers, 2005), how good the round trip looked said little about how good the first translation was. Politeness, keigo and missing subjects disappear in both directions, so they come back looking fine."
            },
            {
              ex:"Ms. Fujiwara’s email asks: 「作品を、[拝見]{はいけん}できますか」. Rodrigo writes his reply with a translation app, and reuses her word [拝見]{はいけん}:\n\n✗ メールありがとうございます。ぜひ私の[絵]{え}を[拝見]{はいけん}してください。金曜日までにお送りします。\n\nBack-translation: “Thank you for your email. Please take a look at my pictures. I’ll send them by Friday.” It looks perfect.\nDictionary: [拝見]{はいけん} is humble. It describes the writer’s own looking, so asking Ms. Fujiwara to [拝見]{はいけん}する lowers her. The respectful request is ご[覧]{らん}ください.\nA person: before he sends it, Yến reads it, and suggests ご[連絡]{れんらく}ありがとうございます, a more formal opening that is common in business emails.\n\n✓ ご[連絡]{れんらく}ありがとうございます。ぜひ私の[絵]{え}をご[覧]{らん}ください。金曜日までにお送りします。",
              label:"Example: checking Rodrigo’s reply"
            },
            {
              fig:"<svg viewBox=\"0 0 340 424\"><defs><marker id=\"u12l6a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">Checking a translation</text><rect class=\"d-panel\" x=\"8\" y=\"30\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"52\">1. Say it simply</text><text class=\"s\" x=\"20\" y=\"70\">Short sentences, one idea each</text><path class=\"d-ink\" d=\"M170 82 V94\" stroke-width=\"2\" marker-end=\"url(#u12l6a)\"/><rect class=\"d-panel\" x=\"8\" y=\"98\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"120\">2. Translate, then read it</text><text class=\"s\" x=\"20\" y=\"138\">Can you read every word yourself?</text><path class=\"d-ink\" d=\"M170 150 V162\" stroke-width=\"2\" marker-end=\"url(#u12l6a)\"/><rect class=\"d-lup\" x=\"8\" y=\"166\" width=\"324\" height=\"66\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"188\">3. Back-translate</text><text class=\"s\" x=\"20\" y=\"206\">Catches: a changed meaning</text><text class=\"s\" x=\"20\" y=\"223\">Misses: politeness, keigo, subjects</text><path class=\"d-ink\" d=\"M170 234 V246\" stroke-width=\"2\" marker-end=\"url(#u12l6a)\"/><rect class=\"d-lup\" x=\"8\" y=\"250\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"272\">4. Look it up</text><text class=\"s\" x=\"20\" y=\"290\">Keigo tags, set phrases, names</text><path class=\"d-ink\" d=\"M170 302 V314\" stroke-width=\"2\" marker-end=\"url(#u12l6a)\"/><rect class=\"d-gold\" x=\"8\" y=\"318\" width=\"324\" height=\"66\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"340\">5. Does it matter?</text><text class=\"s\" x=\"20\" y=\"358\">A teacher, a landlord, a company:</text><text class=\"s\" x=\"20\" y=\"375\">ask a person to read it</text><text x=\"170\" y=\"410\" text-anchor=\"middle\" class=\"s\">Each check catches different problems</text></svg>",
              alt:"Five steps going down. 1, say it simply: short sentences, one idea each. 2, translate, then read it: can you read every word yourself? 3, back-translate: catches a changed meaning, misses politeness, keigo and subjects. 4, look it up: keigo tags, set phrases, names. 5, does it matter? For a teacher, a landlord or a company, ask a person to read it. Below: each check catches different problems.",
              cap:"Back-translation checks the meaning; the dictionary checks the words; a person checks whether it fits the relationship."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write each sentence in polite Japanese, with the right keigo verb.",
            {
              ol:[
                "(To your teacher) Please take a look at my report. (ご[覧]{らん}ください or [拝見]{はいけん}?)",
                "(To a client) I read your email. (humble)",
                "(To a guest) Please eat. (respectful: [召]{め}し[上]{あ}がる)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Writing so that tools guess less",
          body:[
            "**Answers to Your turn 2.** 1 レポートをご[覧]{らん}ください。 2 メールを[拝見]{はいけん}しました。 3 どうぞ[召]{め}し[上]{あ}がってください。 The respectful verb goes on the other person’s action, the humble one on yours.",
            "Tools guess less when the input is simple. Before you translate a message that matters:",
            {
              list:[
                "**Short sentences, one idea each.** Split long English sentences with “and”, “which” and “if”.",
                "**Make the subject clear.** “I left my umbrella at your house” is safer than “Left it at yours.”",
                "**No idioms or slang.** “Swing by”, “stuff” and “no worries” are often translated word by word.",
                "**Tell a chatbot who the reader is.** “To my landlady, polite but warm” helps it choose the level. Most translation boxes can’t be told this; some offer only a formal or informal switch."
              ]
            },
            {
              ex:"Before: Hey, any chance I could swing by next week to grab the stuff I left?\nAfter: I left some things at your house. Can I come and get them next week?\n\n[家]{いえ}に[忘]{わす}れ物をしました。来週、[取]{と}りに行ってもいいですか。",
              label:"Writing simply first"
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Rewrite this English message so that a tool can translate it safely. Then write your own Japanese version, polite, for your landlord, Mr. Satō.",
            {ex:"So sorry, the heater’s acting up again, any chance someone could take a look sometime this week?", label:"The message"},
            "Check yours. Write two or three short sentences with a clear subject. Use no idioms (“acting up”, “any chance”). Use です・ます with a polite request (〜ていただけませんか).",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Answers to Your turn 3",
          body:[
            "**A model answer.** English: “I am sorry to trouble you. The heater is not working again. Could someone check it this week?” Japanese: お[忙]{いそが}しいところすみません。またヒーターが[動]{うご}かなくなりました。今週中に見ていただけませんか。",
            "Your Japanese may differ. Check its key words in a dictionary, and for anything that matters, ask a person to read it before you send it.",
            {key:"Use translation for the gist. Write simply, check the key words in a dictionary, and ask a person for messages that matter."}
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l6-x1",
          after:3,
          type:"match",
          q:"Match each sentence to the problem a translation tool is most likely to have with it.",
          pairs:[
            [
              "夕ごはん、いらないって。",
              "A missing subject",
              "The sentence has no subject. You only know the person from the context, so the tool has to guess “I”, “she” or “they”."
            ],
            ["[平川]{ひらかわ}さんから電話がありました。", "A name", "[平川]{ひらかわ} is Aoi’s family name. さん doesn’t show gender, so a tool may guess “Mr. Hirakawa” for her."],
            [
              "[袋]{ふくろ}は[結構]{けっこう}です。",
              "A set phrase with two meanings",
              "[結構]{けっこう}です can mean “that’s fine” or “no, thank you”. At a store counter, it’s a polite no."
            ],
            [
              "ぜひご[覧]{らん}ください。",
              "Keigo direction",
              "ご[覧]{らん}ください is respectful, because the other person does the looking. In English it’s just “please look”, so the respect disappears."
            ],
            [
              "金曜日までに送るね。",
              "Politeness level",
              "送るね is casual, so you’d say it to a friend. In English it’s just “I’ll send it by Friday”, the same as お送りします, so the politeness level is lost."
            ]
          ]
        },
        {
          id:"e3u12-l6-x8",
          after:3,
          type:"mcq",
          say:"夕ごはん、いらないって。",
          q:"Listen. Who doesn’t need dinner?",
          options:[
            {
              t:"Someone the speaker is quoting",
              ok:true,
              why:"〜って at the end reports what someone else said. You know who it is from the context, not from the sentence."
            },
            {t:"The speaker", why:"The speaker is passing on someone else’s words, and って shows it."},
            {t:"The listener", why:"The listener is only hearing the news. They aren’t refusing dinner themselves."},
            {t:"Nobody: dinner is canceled", why:"いらない only means that one person doesn’t need dinner."}
          ],
          why:"You heard: [夕]{ゆう}ごはん、いらないって。 (They say they don’t need dinner.)",
          book:"In the app you hear: 夕ごはん、いらないって。(ゆうごはん、いらないって。) Who doesn’t need dinner?"
        },
        {
          id:"e3u12-l6-x2",
          after:5,
          type:"mcq",
          q:"Rodrigo’s draft to Ms. Fujiwara says ✗ 「ぜひ私の[絵]{え}を[拝見]{はいけん}してください。」 A back-translation gives “Please take a look at my pictures.” Which check would show him the problem?",
          options:[
            {
              t:"Looking up [拝見]{はいけん} and reading its tags",
              ok:true,
              why:"Jisho marks [拝見]{はいけん} as humble (kenjougo). You use it for your own looking, so it can’t describe Ms. Fujiwara’s. The respectful request is ご[覧]{らん}ください."
            },
            {
              t:"Back-translating it again with a second translation tool",
              why:"Any tool will turn [拝見]{はいけん} back into “see” or “look”. Back-translation only checks the meaning, and the meaning is fine. The keigo is wrong."
            },
            {
              t:"Asking the same app to translate his English again",
              why:"The app will make the same kind of choice again. It doesn’t know who Ms. Fujiwara is, and it doesn’t explain keigo."
            },
            {t:"Counting the characters in the email", why:"The length doesn’t matter. The problem is who the keigo verb is for."}
          ]
        },
        {
          id:"e3u12-l6-x7",
          after:7,
          type:"type",
          q:"Type, in hiragana, the respectful word Rodrigo needs. Ms. Fujiwara is the one who will look: 「ぜひ私の[絵]{え}をご（　）ください。」",
          hint2:"The ご is already printed before the gap. Type only the second half of ご覧ください, in hiragana.",
          answer:"らん",
          wrongs:[
            {v:"ごらん", why:"You have the right word, but the ご is already printed before the gap. Type only らん."},
            {v:"はいけん", why:"[拝見]{はいけん} is humble, so it’s for your own looking, and it doesn’t take ご in front. Asking her to [拝見]{はいけん}する would lower her."},
            {v:"みて", why:"見てください is grammatical, but you can’t put ご in front of 見て. In a first business email, the respectful ご[覧]{らん}ください also fits better."}
          ],
          why:"ご[覧]{らん}になる is the respectful verb for “see”. As a request it becomes ご[覧]{らん}ください.",
          book:"Write the respectful word in hiragana: ぜひ私の絵（え）をご（　）ください。"
        },
        {
          id:"e3u12-l6-x10",
          after:7,
          type:"type",
          q:"Type the humble verb for your own looking: 「メールを（　）しました。」 (I read your email.)",
          answer:"はいけん",
          accept:["拝見"],
          hint2:"Humble “look” or “read”: four kana, starting with はい.",
          hint:"It is the verb that must never go on the other person.",
          wrongs:[
            {v:"ごらん", why:"ご[覧]{らん} is respectful, so you use it when the other person looks. For your own looking, use [拝見]{はいけん}."},
            {v:"み", why:"見ました is correct, but it’s only ordinary polite speech. The humble verb is [拝見]{はいけん}しました."}
          ],
          why:"[拝見]{はいけん}する is humble ([[kenjougo]]). With メールを[拝見]{はいけん}しました, you politely lower your own action.",
          book:"Write the humble verb: メールを（　）しました。"
        },
        {
          id:"e3u12-l6-x9",
          after:9,
          type:"mcq",
          say:"先生、このレポート、ご覧いただけますか。",
          q:"Listen. What does the student ask?",
          options:[
            {t:"That the teacher look at the report", ok:true, why:"ご[覧]{らん}いただけますか is a respectful request for the other person to look."},
            {t:"Whether the student may look at the teacher’s report", why:"To ask this, the student would use the humble verb: [拝見]{はいけん}してもいいですか."},
            {t:"That the teacher write a report", why:"ご[覧]{らん} is about looking, not writing."},
            {t:"Whether the teacher has finished reading it", why:"The student is making a request. They aren’t asking about the past."}
          ],
          why:"You heard: [先生]{せんせい}、このレポート、ご[覧]{らん}いただけますか。 (Professor, could you please look at this report?)",
          book:"In the app you hear: 先生、このレポート、ご覧いただけますか。(せんせい、このレポート、ごらんいただけますか。) What does the student ask?"
        }
      ],
      apply:{
        intro:"Test a translation tool on what you now know.",
        tasks:[
          {
            t:"Test a translation tool on five tricky sentences",
            how:[
              "Choose a free translation tool, or the translator in your phone or browser.",
              "Translate five sentences from this lesson into English: the group-chat message, 「[平川]{ひらかわ}さんから電話がありました」, 「[袋]{ふくろ}は[結構]{けっこう}です」, Rodrigo’s ✗ reply and 「金曜日までに送るね」.",
              "For each, note what the tool got right and what it guessed or lost: a subject, a gender, a meaning, a politeness level, keigo.",
              "Then write one Japanese sentence of your own. Translate it into English with one tool, and back into Japanese with another. Look up its key word in Jisho.org and read the tags."
            ],
            write:"Sentence 1… what the tool did… Sentence 5… My sentence… round trip… the dictionary showed…"
          }
        ],
        proof:"Notes on five tricky sentences and one round trip."
      }
    },
    {
      id:"e3u12-l11",
      title:"AI chatbots as tutors: using them well",
      minutes:55,
      hook:{
        q:"Rodrigo asks a chatbot to correct his diary every day and copies the corrections without trying first. After a month, what is the likely result?",
        options:[
          "His diary looks good, but he makes the same mistakes without the tool",
          "He stops making mistakes completely",
          "The chatbot refuses to help him",
          "His Japanese gets worse in every way"
        ],
        answer:0,
        reveal:"**His diary looks good, but his own Japanese changes little.** In a 2025 study (about math, not languages), students who used a plain chatbot did better during practice and worse once it was gone. A chatbot can be a fine tutor, if you try first and ask for hints. This lesson shows how to use one well, what to check, and what never to paste."
      },
      goals:[
        "Use an AI chatbot for explanations, examples, role-play and corrections, with requests that keep you doing the thinking",
        "Spot confident errors and translated-sounding Japanese, and check them",
        "Protect your own and other people’s details before you paste or upload anything"
      ],
      learn:[
        {
          h:"An AI chatbot as a tutor",
          body:[
            "A chatbot can do things a translation box can’t: explain, give more examples, play a role and react to your mistakes. Like any [[ai-prompt|prompt]], your request works better when it says your level, what you want and what to avoid ({{prompting-well}}).",
            {
              table:[
                ["Use", "What to ask for", "Then"],
                ["Explanations", "The difference between two patterns, in simple English", "Check it in the lesson or a textbook"],
                ["Graded examples", "Five sentences with one pattern, at your level", "Look up new words; ask which are casual"],
                ["Conversation", "A role-play, one short line at a time", "Note the corrections and check them"],
                ["Corrections", "Which sentences have a mistake, and what kind", "Fix them yourself first"]
              ]
            }
          ]
        },
        {
          h:"Requests that keep you working",
          body:[
            {
              ex:"“Explain the difference between 〜ために and 〜ように in simple English, with two short examples of each.”\n\n“Let’s practice at a city office. You are the clerk and I am a resident. Use です・ます, one short line at a time, and wait for my answer. Don’t correct me until I write 終わり. Then list my three most important mistakes.”\n\n“Here is my diary. Don’t rewrite it. Tell me which sentences have a mistake and what kind (particle, verb form, word choice), and let me try again.”",
              label:"Requests that keep you working"
            }
          ]
        },
        {
          h:"Levels, and a hint instead of an answer",
          body:[
            "Asking for “N3 level” helps, but the tool’s idea of N3 is a guess. The JLPT has published no official word or kanji lists since its 2010 revision, so every “N3 list” is an estimate (Unit 8, Lesson 13). Check new words in a dictionary.",
            {
              ex:"Cheska: [週末]{しゅうまつ}、海に行きました。✗ 水がつめたいでした。 Which sentence has a mistake? Give me a hint, not the answer.\nTutor: The second one. Look at the past form of the い-adjective.\nCheska: 水がつめたかったです。\nTutor: Correct. い-adjectives make the past with 〜かった; です only adds politeness.\n\nCheska found the form herself, so she is more likely to remember it. She adds ✗ つめたいでした → ✓ つめたかったです to her error list.",
              label:"A hint, not an answer"
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write a request to a chatbot, in English, for each goal. Each request should leave the thinking with you.",
            {
              ol:[
                "You wrote five sentences about your weekend and want them checked.",
                "You want to practice ordering at a café.",
                "You keep mixing up 〜ために and 〜ように."
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"The risks: confident errors, unnatural Japanese, leaning on it",
          body:[
            "**A model answer for Your turn 1.** 1 “Here are my five sentences. Don’t rewrite them. Tell me which ones have a mistake and what kind, and let me try again.” 2 “Play a café clerk. Speak polite Japanese at N3 level, one short line at a time, and wait for my answer. Correct me only at the end.” 3 “Explain the difference between 〜ために and 〜ように in simple English, with two examples each. Then give me three sentences with a gap to fill.” Then check the explanation in Unit 9, Lesson 1.",
            "**Confident errors.** Chatbots sometimes state wrong things fluently and with total confidence (a [[hallucination]]; {{ai-chatbot-accuracy}}). In Japanese this includes wrong readings, rules that are too simple (“〜てしまう always means regret”), invented explanations of pitch accent, and keigo that is slightly off. Asking “Are you sure?” is not a check. Look it up: a dictionary for words and readings, a lesson or textbook for grammar, and a pitch-accent dictionary for pitch ({{pitch-accent}})."
          ]
        },
        {
          h:"Correct is not the same as natural",
          body:[
            "**Correct is not the same as natural.** A sentence can be grammatical and still sound like a translation, because it keeps English habits:",
            {
              ex:"Sounds translated: 私は[昨日]{きのう}、私の友だちと私の[部屋]{へや}で映画を見ました。\nNatural: [昨日]{きのう}、友だちと[部屋]{へや}で映画を見ました。\n\nTo a teacher, sounds rude: あなたは[週末]{しゅうまつ}、何をしましたか。\nNatural: 先生は[週末]{しゅうまつ}、何をなさいましたか。",
              label:"Grammatical, but not natural"
            },
            "あなた sounds distant, and to a teacher or an older person it can sound rude. Japanese uses the person’s name and title, or no word at all. [彼]{かれ} and [彼女]{かのじょ} are also used much less than “he” and “she”, and in conversation they often mean “boyfriend” and “girlfriend”. Say まりやさん, not [彼女]{かのじょ}."
          ]
        },
        {
          h:"Leaning on it",
          body:[
            "**Leaning on it.** If the tool does the thinking, you practice watching, not doing. A large study with math students found that practice with a plain chatbot went very well, and the exam without it went worse. The study is in the Working with AI lesson *Keeping your skills sharp, and staying current calmly*. *Learning with AI without handing over the thinking* (How Learning Works, Unit 7) shows the same habit for any subject.",
            {
              warn:"In a voice conversation, a chatbot may understand you even when your pronunciation is off. Being understood is not proof that you said it right. Compare yourself with real recordings, as in shadowing (Lesson 8)."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "A chatbot tells you these three things. For each, write how you would check it.",
            {
              ol:[
                "“あなた is the most polite word for ‘you’.”",
                "“[拝見]{はいけん}してください is a polite way to ask your teacher to look.”",
                "“The only reading of 生物 is せいぶつ.”"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Privacy: what not to paste",
          body:[
            "**Answers to Your turn 2.** 1 Check a lesson or a textbook on addressing people (earlier in this lesson, or Tae Kim’s “Addressing People”): あなた can sound distant or rude to a teacher. 2 Check the dictionary tags: [拝見]{はいけん} is humble, so the request is ご[覧]{らん}ください. 3 Look it up: 生物 is also read なまもの (raw food). “Always”, “never” and “only” are signs of a confident error.",
            "What you type, paste or photograph goes to the company’s servers. In June 2023, Japan’s Personal Information Protection Commission ([個人情報]{こじんじょうほう}[保護]{ほご}[委員会]{いいんかい}) warned users of generative AI services that personal information they enter may be used for machine learning. It advised them to read the service’s terms and privacy policy first. Whether your chats are kept, read by staff or used for training depends on the service and your settings ({{ai-privacy-disclosure}}).",
            {
              list:[
                "**Other people’s details:** names with addresses or phone numbers, photos, and private messages or letters they sent you. A message from a friend was written for you, not for a company.",
                "**Your own ID details:** your residence card, passport or My Number, bank details and address. Before asking about a letter from the city office, cover or crop them, or type only the sentence you need.",
                "**Material that isn’t yours to share:** your workplace’s documents, other students’ work, or interview notes.",
                "**Settings:** check whether your chats are used for training and how long they are kept, and change what you don’t want."
              ]
            },
            {
              tip:"Courses have rules too. Some forbid translation tools and AI, and some allow them if you say how you used them. Academic Japanese explains this for reports ({{japanese-plagiarism-ai}})."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "You want a chatbot to explain this letter. Write the version you would paste.",
            {
              ex:"ペレス・ルイス[様]{さま}\nしおうら[市]{し}みどり町2-14-3\n[在留]{ざいりゅう}カード[番号]{ばんごう}：AB12345678CD\n\n[健康]{けんこう}[診断]{しんだん}のお知らせ\n10月15日までに、[市役所]{しやくしょ}の[窓口]{まどぐち}で[申]{もう}し[込]{こ}んでください。",
              label:"Practice text: a letter from the city office"
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"A routine that keeps you doing the thinking",
          body:[
            "**A model answer for Your turn 3.** Paste only: 「[健康]{けんこう}[診断]{しんだん}のお知らせ。10月15日までに、[市役所]{しやくしょ}の[窓口]{まどぐち}で[申]{もう}し[込]{こ}んでください。」 The name, the address and the card number are not needed to explain the sentence, so they stay with you.",
            "The rule is simple: you first, the tool second, you last.",
            {
              fig:"<svg viewBox=\"0 0 340 400\"><defs><marker id=\"u12l6b\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0 L10 5 L0 10 z\"/></marker></defs><text x=\"170\" y=\"18\" text-anchor=\"middle\">You first, the tool second, you last</text><rect class=\"d-sage\" x=\"8\" y=\"30\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"52\">1. You: try first</text><text class=\"s\" x=\"20\" y=\"70\">Write it, or guess the meaning</text><path class=\"d-ink\" d=\"M170 82 V94\" stroke-width=\"2\" marker-end=\"url(#u12l6b)\"/><rect class=\"d-lup\" x=\"8\" y=\"98\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"120\">2. Tool: a hint, not the answer</text><text class=\"s\" x=\"20\" y=\"138\">Which line? What kind of mistake?</text><path class=\"d-ink\" d=\"M170 150 V162\" stroke-width=\"2\" marker-end=\"url(#u12l6b)\"/><rect class=\"d-sage\" x=\"8\" y=\"166\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"188\">3. You: fix it, then compare</text><text class=\"s\" x=\"20\" y=\"206\">Ask why for each difference</text><path class=\"d-ink\" d=\"M170 218 V230\" stroke-width=\"2\" marker-end=\"url(#u12l6b)\"/><rect class=\"d-sage\" x=\"8\" y=\"234\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"256\">4. You: check it</text><text class=\"s\" x=\"20\" y=\"274\">Dictionary, textbook, real texts</text><path class=\"d-ink\" d=\"M170 286 V298\" stroke-width=\"2\" marker-end=\"url(#u12l6b)\"/><rect class=\"d-gold\" x=\"8\" y=\"302\" width=\"324\" height=\"50\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"324\">5. You: keep it and use it</text><text class=\"s\" x=\"20\" y=\"342\">Error list; again from memory tomorrow</text><text x=\"170\" y=\"380\" text-anchor=\"middle\" class=\"s\">The tool appears once, in the middle</text></svg>",
              alt:"Five steps going down. 1, you: try first, write it or guess the meaning. 2, tool: a hint, not the answer; which line, what kind of mistake. 3, you: fix it, then compare, and ask why for each difference. 4, you: check it in a dictionary, a textbook or real texts. 5, you: keep it and use it, with an error list and writing it again from memory tomorrow. Below: the tool appears once, in the middle.",
              cap:"Your attempt is what you learn from, so it comes first."
            }
          ]
        },
        {
          h:"The routine, step by step",
          body:[
            {
              ol:[
                "**Try first.** Write the sentence, or guess what a text means, before you open any tool.",
                "**Ask for a hint, not the answer.** “Which sentence has a particle mistake?” teaches more than “Correct this.”",
                "**Fix it yourself, then compare** your version with the tool’s. For each difference, ask why.",
                "**Check** anything you are still unsure of in a dictionary, in a lesson or in real Japanese texts.",
                "**Keep it and use it.** Add the mistake to an error list, write the sentence again from memory the next day, and use it in a real message."
              ]
            },
            "In the JLPT, or a chat with neighbors, there is no tool in your hand. Use tools in ways that leave the Japanese in your head, with the Kanji Lab and real reading at the core (Lesson 11).",
            {
              key:"Use translation for the gist and chatbots for explanations and practice. Check what matters with a dictionary and a person, never paste what isn’t yours to share, and always try first."
            }
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l6-x3",
          after:6,
          type:"spot",
          q:"A chatbot answers Cheska’s questions. Tap the three claims that are wrong.",
          ask:"wrong claims",
          parts:[
            {
              t:"「一日」 is always read いちにち.",
              flag:true,
              why:"The first day of the month is ついたち, while いちにち means “one day”. Be careful when a chatbot says “always” so confidently."
            },
            " ",
            {
              t:"〜てしまう can show that an action is finished, or that the speaker regrets it.",
              flag:false,
              why:"The chatbot is right. Both uses are standard."
            },
            " ",
            {
              t:"あなた is the polite way to say “you” to a teacher.",
              flag:true,
              why:"With a teacher, use their name and title (〜先生) or no word at all. あなた can sound distant or rude."
            },
            " ",
            {t:"In 「[熱]{ねつ}があるんだって」, って reports what someone said.", flag:false, why:"The chatbot is right. って is a casual way of quoting."},
            " ",
            {
              t:"です・ます is a safe choice with someone you have just met.",
              flag:false,
              why:"The chatbot is right. Polite speech is the safe choice with people you don’t know well."
            },
            " ",
            {
              t:"ご[覧]{らん}になる is the humble verb for “see”.",
              flag:true,
              why:"ご[覧]{らん}になる is respectful, so it’s for the other person’s looking. The humble verb is [拝見]{はいけん}する."
            }
          ]
        },
        {
          id:"e3u12-l6-x4",
          after:6,
          type:"sort",
          q:"Does each way of using a chatbot keep you doing the thinking, or let the tool think for you?",
          buckets:["Keeps you thinking", "Lets the tool think for you"],
          items:[
            {
              t:"Write your diary first, then ask which sentences have mistakes",
              b:0,
              why:"You write the Japanese yourself, and the tool only shows you where to look."
            },
            {t:"Ask what kind of mistake it is, then fix it yourself", b:0, why:"With a hint, you still fix the mistake yourself, and you learn from doing that."},
            {
              t:"Ask for an explanation of ために and ように, then check it in a textbook",
              b:0,
              why:"You use the explanation, but you also check it against a reliable source."
            },
            {
              t:"Paste an English diary and hand in the Japanese version",
              b:1,
              why:"The tool writes the Japanese, so you don’t practice anything. Many courses also forbid it."
            },
            {
              t:"Copy every correction without reading the explanations",
              b:1,
              why:"You see the right answer once but never work it out yourself, so you may not be able to produce it later."
            },
            {t:"Let it write your lines in a role-play to save time", b:1, why:"Saying your own lines is how you practice conversation, so you’d lose the practice."}
          ]
        },
        {
          id:"e3u12-l11-x1",
          after:6,
          type:"type",
          q:"A chatbot writes 「あなたは[週末]{しゅうまつ}、何をしましたか。」 for Cheska to ask Prof. Ōnishi. Type the word she should use instead of あなた.",
          answer:["せんせい", "おおにしせんせい"],
          accept:["先生", "大西先生"],
          hint:"Use the person’s title.",
          hint2:"Japanese uses a name or a title instead of “you”. For your professor, that title is 先生.",
          wrongs:[
            {v:"おおにしさん", why:"Name + さん is polite for most people, but call your own professor 先生: [大西]{おおにし}先生, or just 先生."},
            {v:"きみ", why:"きみ is casual, and you’d say it to close friends or juniors. To a teacher, use 先生."},
            {v:"あなたさま", why:"あなた[様]{さま} sounds stiff and odd in speech. In Japanese, you’d use the title: 先生."}
          ],
          why:"In Japanese, you use a name or a title instead of “you”: 先生は[週末]{しゅうまつ}、何をなさいましたか。 [大西]{おおにし}先生は… works too.",
          book:"Write the word to use instead of あなた when speaking to a teacher."
        },
        {
          id:"e3u12-l11-x2",
          after:6,
          type:"type",
          q:"Make the question respectful. Type the respectful past form of する: 「先生は[週末]{しゅうまつ}、何を（　）か。」",
          answer:["なさいました", "されました"],
          hint:"The respectful verb for する is なさる.",
          wrongs:[
            {v:"いたしました", why:"いたす is humble, so you use it for your own actions. For the teacher’s action, use なさいました."},
            {v:"しました", why:"しました is polite, but it isn’t respectful. When you talk about a teacher’s action, なさいました is better."},
            {v:"なさりました", why:"You’re close! なさる is irregular. Its ます-form is なさいます (not なさります), so the past is なさいました."}
          ],
          hint2:"なさる → なさいます (irregular: い, not り) → past.",
          why:"なさる is the respectful verb for する, so you ask 何をなさいましたか. (されましたか is also respectful.)",
          book:"Write the respectful past of する: 先生は週末（しゅうまつ）、何を（　）か。"
        },
        {
          id:"e3u12-l6-x5",
          after:8,
          type:"sort",
          q:"Before you paste or upload something into a chatbot: is it fine as it is, or should you remove or hide details first?",
          buckets:["Fine as it is", "Remove or hide details first"],
          items:[
            {
              t:"A sentence from an easy news article you are reading",
              b:0,
              why:"The sentence is public and has nobody’s personal details in it, so you can ask about it."
            },
            {t:"Your own diary sentences about a walk on the beach", b:0, why:"You wrote these sentences yourself, and there’s nothing private in them."},
            {t:"A grammar question about 〜ように", b:0, why:"You’re only asking about the language, so you don’t share anything personal."},
            {
              t:"A photo of a letter from the city office showing your address and residence card number",
              b:1,
              why:"Cover or crop your ID details, or only type the sentence that you need."
            },
            {
              t:"A message from Mariya that includes her phone number",
              b:1,
              why:"Mariya wrote the message for you. Ask her first, or remove her details and paste only the sentence you need."
            },
            {
              t:"Another student’s essay that you are helping to check",
              b:1,
              why:"The essay belongs to the other student. Ask them first, and follow the rules of the course."
            }
          ]
        },
        {
          id:"e3u12-l11-x3",
          after:8,
          type:"mcq",
          say:"スマホの写真に、住所が写っていますよ。",
          q:"Listen. What is the speaker warning you about?",
          options:[
            {t:"Your address can be seen in the photo", ok:true, why:"[住所]{じゅうしょ}が[写]{うつ}っています means that the address appears in the picture."},
            {t:"Your phone’s camera is broken", why:"The speaker doesn’t say anything about whether the camera works."},
            {t:"You took a photo of the wrong house", why:"The speaker is worried because the address is showing. They don’t say that it’s the wrong house."},
            {t:"The photo is too dark", why:"The speaker doesn’t mention the light."}
          ],
          why:"You heard: スマホの[写真]{しゃしん}に、[住所]{じゅうしょ}が[写]{うつ}っていますよ。 (Your address is showing in the photo on your phone.)",
          book:"In the app you hear: スマホの写真に、住所が写っていますよ。(スマホのしゃしんに、じゅうしょがうつっていますよ。) What is the speaker warning you about?"
        },
        {
          id:"e3u12-l6-x6",
          after:11,
          type:"order",
          q:"Put the steps of the routine in order.",
          items:[
            {t:"Try it yourself first", why:"You learn from your own attempt, so try it before you use any tool."},
            {t:"Ask the tool for a hint, not the answer", why:"The tool shows you where the problem is, and you still fix it yourself."},
            {t:"Fix it yourself, then compare with the tool’s version", why:"When you compare the two versions, you see the differences that you need to understand."},
            {
              t:"Check what you are still unsure of in a dictionary or textbook",
              why:"Tools can sound confident and still be wrong, so check the differences in a reliable source."
            },
            {t:"Add it to your error list and use it again the next day", why:"You’ll remember it better if you write it again from memory and use it."}
          ]
        },
        {
          id:"e3u12-l11-x4",
          after:11,
          type:"mcq",
          say:"まず自分で書いてから、AIに聞いてみます。",
          q:"Listen. What does the speaker do first?",
          options:[
            {t:"Writes it themselves", ok:true, why:"まず…てから tells you the order. They write first, and then they ask."},
            {t:"Asks the AI", why:"The speaker asks the AI second, because 〜てから means “after”."},
            {t:"Asks a teacher", why:"The speaker doesn’t mention a teacher."},
            {t:"Nothing: they only read", why:"The speaker does write something. まず[自分]{じぶん}で[書]{か}いて is their first step."}
          ],
          why:"You heard: まず[自分]{じぶん}で[書]{か}いてから、AIに[聞]{き}いてみます。 (First I write it myself, then I try asking the AI.)",
          book:"In the app you hear: まず自分で書いてから、AIに聞いてみます。(まずじぶんでかいてから、AIにきいてみます。) What does the speaker do first?"
        }
      ],
      apply:{
        intro:"Test the tools on what you now know, and set up habits that keep the learning yours.",
        tasks:[
          {
            t:"Run one tutoring session the you-first way",
            how:[
              "If you use a chatbot, read its privacy settings first, and decide whether your chats may be used for training. Many need an account; if you’d rather not have one, do the same steps with a dictionary and this unit’s tables.",
              "Write five sentences about your week in Japanese without any tool.",
              "Ask: “Don’t rewrite these. Tell me which sentences have a mistake and what kind, and let me try again.” Fix them yourself, then compare.",
              "Check one explanation it gave you in a dictionary or in the lesson it belongs to, and note whether it was right."
            ],
            write:"My five sentences… the hints… my fixes… one explanation I checked…"
          },
          {
            t:"Write your own tool rules",
            how:[
              "Write three rules for yourself: what you use translation for, what you use a chatbot for, and what you never paste.",
              "Add one rule for messages that matter, such as “A person reads anything I send to a teacher, a landlord or a company.”",
              "Start an error list, if you don’t have one, with the mistakes from today’s session."
            ],
            write:"I use translation for… I use a chatbot for… I never paste… A person reads… My error list…"
          }
        ],
        proof:"One tutoring session, with your sentences, hints and fixes, and your own tool rules with the start of an error list."
      }
    },
    {
      id:"e3u12-l12",
      title:"Easy news and graded readers",
      minutes:55,
      hook:{
        q:"Imagine an easy-news article that begins: 「みどり[市]{し}で、使わなくなった電車を図書館にしました。」 What does the first sentence usually give you?",
        options:["The main facts: who, what and where", "A comment from a reader", "The writer’s opinion", "An advertisement"],
        answer:0,
        reveal:"**The main facts.** News articles put who, what and where in the first sentence, then details and a comment. Easy news is real news rewritten in short sentences and easy words, which makes it ideal daily reading. This lesson reads an easy-news article, then shows how to choose graded readers and climb toward real Japanese."
      },
      goals:[
        "Read an easy-news article: headline, first sentence, then details",
        "Use the news phrases 〜によると, 〜ということです and 〜と話していました",
        "Choose graded readers at the right level, and plan a ladder toward real Japanese"
      ],
      learn:[
        {
          h:"Reading the news in easy Japanese",
          body:[
            "NHK, Japan’s public broadcaster, runs a news site in easy Japanese for foreign residents and children: [[news-easy|NHKやさしいことばニュース]] (NEWS WEB EASY). It is at [news.web.nhk/news/easy/](https://news.web.nhk/news/easy/). It is free to read, and the page does not ask you to log in ({{reading-news-japanese}}).",
            "Reviews describe furigana over the kanji (which you can switch off), audio of the articles, and short explanations of harder words. Check what the site offers when you visit, as features change.",
            {
              warn:"Since NHK’s online services became NHK ONE in October 2025, the site shows a confirmation screen. You check a box to confirm you have read a notice, and you choose a use (household, business or school) and a region. NHK says this guidance keeps appearing until its contract check is completed. The notice explains two things. Under Japan’s Broadcast Act, a household without a reception contract that uses NHK ONE needs one. Households that already have a contract pay nothing extra. Read the notice and decide for yourself. Graded readers (below) are a good alternative that has no confirmation screen."
            },
            "Easy news articles follow a pattern: a headline, a first sentence with the main facts (who, what, where), then details and someone’s comment. Imagine this one appeared today:",
            {
              ex:"古い電車を図書館にしました\n\nみどり[市]{し}で、使わなくなった電車を図書館にしました。電車の中には本が500[冊]{さつ}ぐらいあって、子どもたちが[自由]{じゆう}に読むことができます。\n[市]{し}によると、この電車は40年ぐらい町の中を走っていましたが、去年、新しい電車に[変]{か}わりました。「電車を[残]{のこ}してほしい」という[声]{こえ}がたくさんあったため、[市]{し}は図書館にすることにしました。\n図書館に来た小学生は「電車の中で本を読むのは楽しいです」と話していました。図書館は土曜日と日曜日に開いています。",
              label:"Practice text in the style of easy news"
            }
          ]
        },
        {
          h:"News phrases: who says so?",
          body:[
            {
              table:[
                ["In news", "Meaning"],
                ["〜によると", "According to… (the source of the information)"],
                ["〜ということです / 〜そうです", "It is reported that… (hearsay)"],
                ["〜と話していました", "…said (a comment)"],
                ["〜ため", "Because of… (a written reason)"]
              ]
            },
            "Read the headline and the first sentence first, because they hold the main facts. Then read for the details a question asks. Here they are why the city did it (〜という[声]{こえ}がたくさんあったため: many people wanted the train kept) and when the library is open (Saturdays and Sundays)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each fact in Japanese in the style of easy news.",
            {
              ol:[
                "According to the city, the library is open on Saturdays. (〜によると, 〜ということです)",
                "A student said, “It’s fun.” (〜と話していました)",
                "Because many people asked for it, the city kept the old train. (〜ため, [残]{のこ}す)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Graded readers and extensive reading",
          body:[
            "**Answers to Your turn 1.** 1 [市]{し}によると、図書館は土曜日に開いているということです。 2 学生は「楽しいです」と話していました。 3 多くの人が[頼]{たの}んだため、[市]{し}は古い電車を[残]{のこ}しました。 (…という[声]{こえ}が多かったため is also natural.)",
            "A [[graded-reader]] is a book written for learners at a set level (Unit 4, Lesson 12). Reading many of them quickly, for meaning and pleasure, is [[extensive-reading|extensive reading]] (多読, tadoku). It is the opposite of [[intensive-reading]], where you study a short text closely.",
            "Common advice for extensive reading:",
            {
              list:[
                "**Choose easy books**, where you know almost every word. If you stop on every line, the book is too hard.",
                "**Don’t look up every word.** Guess from the context, or skip it and keep going.",
                "**Change books freely.** If a book bores you, put it down and start another.",
                "**Read a lot.** Many easy books do more for your reading speed than one hard one."
              ]
            },
            "The non-profit NPO多言語多読 (Tadoku) offers free graded readers on its website, from the starter level upward. You can read them online, or download them as PDFs and print them, and some have audio, which is also good for shadowing. If you want to share or copy a book, check the notice in that book first.",
            "If you finished this course, start one or two levels below where you think you are, so that reading feels easy, and move up when it does. Libraries, including some city libraries and university libraries, also lend printed graded-reader series."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Is each book the right level for extensive reading? Write “go down a level”, “right level” or “go up a level”.",
            {
              ol:[
                "You look up five or six words on every page.",
                "You read without a dictionary and follow the story, with a few guesses.",
                "The last four books felt effortless, and you finished each in one sitting."
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"From learner texts to real Japanese",
          body:[
            "**Answers to Your turn 2.** 1 Go down a level: that many lookups turn reading into study. 2 Right level: this is what extensive reading should feel like. 3 Go up a level, and keep the easy books for days when you are tired.",
            "After graded readers, move toward real Japanese one step at a time ({{natural-japanese-input}}). At each step, choose topics you already care about: what you know in your own language is easier to read in Japanese.",
            {
              table:[
                ["Step", "Examples", "Tip"],
                ["1. Graded readers", "Free Tadoku books, IRODORI reading", "Read a lot, quickly"],
                ["2. Easy news", "NHKやさしいことばニュース", "Headline and first sentence first"],
                ["3. Texts with furigana", "Manga and children’s books with ルビ", "Furigana let you read above your kanji level"],
                ["4. Your own interests", "Blogs, columns, recipes, game guides", "Topics you know are easier"],
                ["5. Regular Japanese", "News sites, essays, novels", "Use a pop-up dictionary for kanji"],
                ["6. Listening", "Podcasts and videos with Japanese subtitles", "Shadow a short part"]
              ]
            },
            "On a computer, pop-up readers show the reading of a word when you point at it; Academic Japanese explains these tools ({{japanese-reading-tools}}). On a phone, copy a word into a dictionary. Use them on steps 4 and 5, not on graded readers."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Make your own reading ladder. Write one real example you could read for steps 1 to 4, on topics you like.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"A model answer for Your turn 3",
          body:[
            "For example, for someone who likes cooking: 1 a starter-level Tadoku book about food. 2 an easy-news article about a local festival. 3 a cooking manga with furigana. 4 recipes on a Japanese cooking site. Your ladder can be about any topic; what matters is that each step is a little harder and still enjoyable.",
            {tip:"Count what you read: books, pages or articles. Seeing the number grow is a good reason to keep going."},
            {key:"Read a lot of easy Japanese, and climb one step at a time toward the texts you want to read."}
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l5-x4",
          after:1,
          type:"mcq",
          q:"In the practice article, why did the city make the old train into a library?",
          options:[
            {t:"Many people asked for the train to be kept", ok:true, why:"The reason comes with 〜ため: 「電車を[残]{のこ}してほしい」という[声]{こえ}がたくさんあったため."},
            {
              t:"The city needed a new library",
              why:"The article doesn’t say that the city needed a library. It says that people wanted to keep the train."
            },
            {t:"Children asked for more books", why:"The children only comment after the library has opened: 楽しいです."},
            {
              t:"The train was too old to run",
              why:"A new train did replace it, but the article gives a different reason for the library: people’s wish."
            }
          ]
        },
        {
          id:"e3u12-l5-x5",
          after:1,
          type:"mcq",
          q:"「[市]{し}によると、この電車は40年ぐらい町の中を走っていました。」 What does 〜によると show?",
          options:[
            {t:"The source of the information", ok:true, why:"〜によると means “according to”. In the news, it names the source, and here that’s the city."},
            {t:"That the city drove the train", why:"によると tells you where information comes from. It doesn’t tell you who did something."},
            {t:"That the writer doubts the city", why:"によると just names the source. It doesn’t show any doubt."},
            {t:"A reason, like 〜ため", why:"For a reason, the writer would use 〜ため or 〜ので. 〜によると introduces a source."}
          ]
        },
        {
          id:"e3u12-l12-x1",
          after:3,
          type:"type",
          q:"Type the words that name the source of the news: 「[警察]{けいさつ}（　）、けがをした人はいないということです。」 (According to the police…)",
          answer:"によると",
          accept:["に依ると"],
          hint2:"に + よる + と: “according to”.",
          hint:"に + よる + と.",
          wrongs:[
            {v:"によれば", why:"によれば also means “according to”, but the usual phrase in a news report like this one is によると."},
            {v:"について", why:"について means “about”. To name the source, use によると."},
            {v:"によって", why:"によって means “by” or “depending on”. For “according to”, use によると."}
          ],
          why:"〜によると tells you where the information comes from, and here it’s the police.",
          book:"Write the words that name the source: 警察（けいさつ）（　）、けがをした人はいないということです。"
        },
        {
          id:"e3u12-l12-x2",
          after:3,
          type:"type",
          q:"Type the news ending that means “it is reported that”: 「けがをした人はいない（　）。」",
          answer:["ということです", "そうです"],
          hint2:"と + いう + ことです: “it is said that”.",
          hint:"とい… (the form NHK news uses most).",
          wrongs:[
            {v:"とはなしていました", why:"と話していました reports what one person said. For a reported fact, use ということです."},
            {v:"でしょう", why:"でしょう shows a guess. When the news reports a fact, it uses ということです or そうです."}
          ],
          why:"〜ということです shows that the writer is reporting information and didn’t see it themselves.",
          book:"Write the reporting ending: けがをした人はいない（　）。"
        },
        {
          id:"e3u12-l12-x3",
          after:3,
          type:"mcq",
          say:"市によると、図書館は土曜日と日曜日に開いているということです。",
          q:"Listen. Where does this information come from?",
          options:[
            {t:"The city", ok:true, why:"[市]{し}によると means “according to the city”."},
            {t:"A student", why:"You don’t hear anything from a student here."},
            {t:"The library staff", why:"The speaker names the city as the source, not the library staff."},
            {t:"The reporter saw it", why:"ということです shows that the information is reported. The reporter didn’t see it."}
          ],
          why:"You heard: [市]{し}によると、[図書館]{としょかん}は[土曜日]{どようび}と[日曜日]{にちようび}に[開]{あ}いているということです。 (According to the city, the library is open on Saturdays and Sundays.)",
          book:"In the app you hear: 市によると、図書館は土曜日と日曜日に開いているということです。(しによると、としょかんはどようびとにちようびにあいているということです。) Where does this information come from?"
        },
        {
          id:"e3u12-l5-x6",
          after:3,
          type:"mcq",
          q:"Rodrigo reads a graded reader, but stops to look up every unknown word and manages two pages an hour. What would extensive-reading advice suggest?",
          options:[
            {
              t:"Choose an easier book and read on",
              ok:true,
              why:"In extensive reading, you choose easy books and read quickly for the meaning. You guess or skip the words you don’t know."
            },
            {
              t:"Keep going with the dictionary: slow reading is how you learn",
              why:"Looking up every word is intensive reading. It’s useful sometimes, but extensive reading works differently."
            },
            {
              t:"Move up to a harder book to learn more words",
              why:"A harder book would slow him down even more. For extensive reading, he needs books where he knows almost every word."
            },
            {
              t:"Stop reading and study word lists until books are easy",
              why:"Reading itself builds vocabulary and speed, so he shouldn’t stop. He just needs an easier book."
            }
          ]
        },
        {
          id:"e3u12-l12-x4",
          after:5,
          type:"mcq",
          say:"辞書を使わないで、楽しく読める本を選びましょう。",
          q:"Listen. Which books does the speaker recommend?",
          options:[
            {t:"Books you can enjoy without a dictionary", ok:true, why:"The speaker gives the usual advice for extensive reading: choose easy books that you enjoy, and don’t use a dictionary."},
            {t:"Hard books, with a dictionary", why:"[辞書]{じしょ}を[使]{つか}わないで means without a dictionary."},
            {t:"Only textbooks", why:"The speaker doesn’t say that they have to be textbooks."},
            {t:"Books for the JLPT", why:"The speaker doesn’t mention the test."}
          ],
          why:"You heard: [辞書]{じしょ}を[使]{つか}わないで、[楽]{たの}しく[読]{よ}める[本]{ほん}を[選]{えら}びましょう。 (Choose books you can enjoy reading without a dictionary.)",
          book:"In the app you hear: 辞書を使わないで、楽しく読める本を選びましょう。(じしょをつかわないで、たのしくよめるほんをえらびましょう。) Which books does the speaker recommend?"
        },
        {
          id:"e3u12-l5-x7",
          after:5,
          type:"match",
          q:"Match each free resource to what it is best for.",
          pairs:[
            ["Tadoku free graded readers", "Extensive reading at a controlled level", "Tadoku offers short books for learners as PDFs, and some have audio."],
            ["NHKやさしいことばニュース", "Current news in easy Japanese", "This site rewrites real news in easy Japanese."],
            ["JLPT sample questions on jlpt.jp", "Seeing each test item type once", "You get one free sample question for each item type at every level."],
            ["IRODORI Pre-Intermediate", "A free A2/B1 course with audio", "This is the Japan Foundation’s new level of IRODORI, with 18 lessons and audio."],
            ["The Kanji Lab", "Daily review of kanji and words", "The Kanji Lab gives you spaced review of the N5–N3 kanji and words decks."]
          ]
        }
      ],
      apply:{
        intro:"Start a reading habit that lasts.",
        tasks:[
          {
            t:"Start an extensive-reading log",
            how:[
              "Choose free graded readers (NPO多言語多読) or easy news at a level that feels easy.",
              "Read a little every day for one week. Don’t stop for every word.",
              "Log each day: what you read, how many pages or articles, and one sentence about it in Japanese."
            ],
            write:"Day 1… Day 2… Day 3…"
          }
        ],
        proof:"A week of reading log, with one Japanese sentence a day about what you read."
      }
    },
    {
      id:"e3u12-l5",
      title:"The JLPT N3, a plan after N3, and a goodbye",
      minutes:60,
      hook:{
        q:"In the JLPT N3, Cheska scores 45 in Language Knowledge, 42 in Reading and 17 in Listening: 104 out of 180, above the passing score of 95. Does she pass?",
        options:[
          "No, because Listening is below 19",
          "Yes, because 104 is above 95",
          "Yes, but only with a CEFR level of A2",
          "No, because Reading is below 45"
        ],
        answer:0,
        reveal:"**No.** To pass the N3 you need a total of at least 95 **and** at least 19 in each of the three scoring sections. A high total cannot make up for one low section, so 17 in Listening means a fail. It is the most common surprise about JLPT results. This lesson goes through the N3 as it is in 2026, then a plan for after N3, the step into Academic Japanese, and a goodbye."
      },
      goals:[
        "Describe the JLPT N3 sections, item types, scoring and passing scores",
        "Plan your study after N3, and know how to continue into Academic Japanese",
        "Say in Japanese what you can do now"
      ],
      learn:[
        {
          h:"The JLPT N3 at a glance",
          body:[
            {
              lead:"The [[jlpt-n3|N3]] is the middle level of the JLPT: “the ability to understand Japanese used in everyday situations to a certain degree”, in the official words. The table shows the sections and times of the December 2026 test, as published by the JLPT and by JEES, the body that runs the test in Japan. Times can change, so check them before you apply."
            },
            {
              warn:"In late November 2026, the Japan Foundation took the official JLPT website, jlpt.jp, offline after it found signs of unauthorized access, and said the site would stay closed until its security was confirmed. It said the December 6, 2026, test would go ahead as planned. The site was still closed in mid-December 2026. If jlpt.jp doesn’t open when you try it, try again later. For the test in Japan, the JEES JLPT site (info.jees-jlpt.jp) has dates and test-day times."
            },
            {
              table:[
                ["Section", "Time", "Item types"],
                ["Language Knowledge (Vocabulary)", "30 min", "Kanji reading · Orthography · Contextually-defined expressions · Paraphrases · Usage"],
                [
                  "Language Knowledge (Grammar)・Reading",
                  "70 min",
                  "Sentential grammar 1 and 2 · Text grammar · Comprehension (short, mid-size and long passages) · Information retrieval"
                ],
                [
                  "Listening",
                  "40 min",
                  "Task-based comprehension · Comprehension of key points · Comprehension of general outline · Verbal expressions · Quick response"
                ]
              ]
            },
            "Notice that the second section holds both grammar and reading in 70 minutes. Reading takes most of that time, so practice reading at speed, and don’t spend too long on any one grammar item."
          ]
        },
        {
          h:"How the N3 is scored and passed",
          body:[
            {
              list:[
                "**Scoring.** There are three scoring sections, each scored 0–60: Language Knowledge (Vocabulary/Grammar), Reading and Listening. The total is 0–180.",
                "**Passing scores.** The JLPT’s published passing scores for N3 are at least 95 in total **and** at least 19 in each scoring section. A high total cannot make up for one section below 19.",
                "**Missing a section** means you fail, and the score report then shows no scores at all, even for the sections you took.",
                "**CEFR for reference.** Since the December 2025 test, score reports of people who pass show a CEFR level as reference information. At N3, a total of 95–103 is shown as A2 and 104 or more as B1. It covers reading and listening only, the skills the test measures.",
                "**Dates.** The JLPT is held in July and December, though some places hold only one of them. Apply through the host institution for your city, which [jlpt.jp](https://www.jlpt.jp/e/) lists, and check its dates and deadlines there."
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 300\"><text x=\"170\" y=\"18\" text-anchor=\"middle\">N3 pass: 95 in total and 19 in each</text><text x=\"12\" y=\"52\">Vocabulary/Grammar</text><rect class=\"d-panel\" x=\"12\" y=\"60\" width=\"300\" height=\"24\" rx=\"4\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"12\" y=\"60\" width=\"225\" height=\"24\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"246\" y=\"77\" class=\"s\">45</text><text x=\"12\" y=\"116\">Reading</text><rect class=\"d-panel\" x=\"12\" y=\"124\" width=\"300\" height=\"24\" rx=\"4\" stroke-width=\"1.5\"/><rect class=\"d-sage\" x=\"12\" y=\"124\" width=\"210\" height=\"24\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"231\" y=\"141\" class=\"s\">42</text><text x=\"12\" y=\"180\">Listening</text><rect class=\"d-panel\" x=\"12\" y=\"188\" width=\"300\" height=\"24\" rx=\"4\" stroke-width=\"1.5\"/><rect class=\"d-rose\" x=\"12\" y=\"188\" width=\"85\" height=\"24\" rx=\"4\" stroke-width=\"1.5\"/><text x=\"106\" y=\"205\" class=\"s\">17</text><path class=\"d-ink\" d=\"M107 44 V220\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"112\" y=\"236\" class=\"s\">19: the minimum</text><text x=\"12\" y=\"266\">Total 104 (over 95), but</text><text x=\"12\" y=\"286\">Listening is under 19: fail</text></svg>",
              alt:"Three bars out of 60. Vocabulary and grammar 45, Reading 42, Listening 17. A dashed line marks 19, the minimum for each section; the Listening bar stops before it. The total is 104, over 95, but Listening is under 19, so the result is a fail.",
              cap:"Cheska’s scores from the warm-up. Each bar is out of 60; the dashed line is the minimum of 19."
            },
            {
              tip:"On jlpt.jp, “Let’s Try Sample Questions!” has one free sample question for each item type at every level. Try the N3 set once to learn the formats, a few weeks before your test."
            }
          ]
        },
        {
          h:"Preparing without losing the real goal",
          body:[
            "The JLPT is a useful goal: it gives you a date, a level and a certificate that schools and employers recognize. But it measures only reading and listening, with multiple-choice answers. It does not test speaking or writing.",
            {
              list:[
                "**Keep speaking and writing alive.** Write a few sentences a day, and talk with someone, or shadow (Lesson 8), even if the test doesn’t ask for it.",
                "**Practice the formats once, then read real things.** Too many practice tests make you good at practice tests. Real reading and listening build the skills the test measures.",
                "**Use this unit’s strategies on every text**: question first, the point at the end, the turn after しかし, the last decision in a conversation."
              ]
            },
            "If you don’t pass the first time, the score report shows exactly which section was weak. That is useful information, not a judgment. Many people take a level more than once."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Pass or fail? For each N3 result, write the answer and the reason.",
            {
              ol:[
                "Language Knowledge 30, Reading 35, Listening 30",
                "Language Knowledge 50, Reading 40, Listening 15",
                "Language Knowledge 20, Reading 19, Listening 50"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"A study plan after N3",
          body:[
            "**Answers to Your turn 1.** 1 Pass: the total is 95, and every section is 19 or more. 2 Fail: the total is 105, but Listening is below 19. 3 Fail: every section reaches 19, but the total is only 89.",
            "After N3, the habits stay the same: a little review every day, real reading and listening, and some writing and speaking.",
            {
              table:[
                ["When", "What", "How much"],
                ["Every day", "Kanji Lab: keep the N3 kanji and N3 words decks going", "Today’s cards"],
                ["Every day", "Extensive reading: a graded reader or easy news", "A few pages or one article"],
                ["Every day", "Listening or shadowing, with a script", "One short recording"],
                ["Twice a week", "Writing: a diary, an opinion, a summary", "About 200 characters"],
                ["Once a week", "One longer text read in two passes, with notes on its point", "One text"]
              ]
            }
          ]
        },
        {
          h:"Tools, N2 and daily review",
          body:[
            "If translation apps or AI chatbots are part of your plan, Lessons 9 and 10 showed how to use them without letting them do the learning for you ({{ai-tutor-japanese}}).",
            "The Kanji Lab’s decks go up to N3. If you aim for N2, the next JLPT level, expect a few hundred more kanji and many more words from lists that, like all JLPT lists, are estimates. In the December 2026 test, N2 had two sections: Language Knowledge (Vocabulary/Grammar)・Reading in 105 minutes and Listening in 50 minutes, and its pass mark was 90 in total with 19 in each scoring section. Check the current figures before you plan.",
            {key:"Forgetting is part of learning. Keep reviewing what you have, and the new will build on it."},
            {lab:"kl-n3", t:"Practice: today’s N3 kanji review"},
            {lab:"kl-n3-vocab", t:"Practice: today’s N3 words review"}
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write your own plan in Japanese, in three or four sentences: what you will do every day, and what twice or once a week.",
            "Check yours. Use 毎日, 週に二[回]{かい} and 週に一[回]{かい} for frequency, and 〜ようにする for a habit you will keep (Unit 9, Lesson 2). Use plain or です・ます style, but keep the same style all through.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Next: Academic Japanese",
          body:[
            "**A model answer for Your turn 2.** 毎日、[漢字]{かんじ}ラボで[復習]{ふくしゅう}をします。毎日、やさしいニュースを一つ読むようにします。週に二[回]{かい}、[日記]{にっき}を書きます。週に一[回]{かい}、長い[文章]{ぶんしょう}をていねいに読みます。",
            "If you want to study or research in Japanese, the Academic Japanese units of the Academic Language elective (Units 5–8) are your next step ([[bridge-to-academic]]). They assume roughly N3–N2, which is where you are now: you can start them alongside N2 study."
          ]
        },
        {
          h:"What each Academic Japanese unit builds on",
          body:[
            {
              table:[
                ["Academic Japanese unit", "What it teaches", "What you bring from this track"],
                [
                  "5 Styles and words",
                  "です・ます and である, written and spoken words, [漢語]{かんご} and [和語]{わご}, sentence endings and connectors",
                  "Plain style (Unit 5, Lessons 1–2), the endings and connectors of Lessons 1–2"
                ],
                [
                  "6 Reading academic Japanese",
                  "Kinds of text, inside a research paper, signposts, kanji-heavy text, summarizing",
                  "Finding the point and the turn (Lessons 1–2), kanji families (Unit 11, Lesson 1)"
                ],
                [
                  "7 Writing reports",
                  "Structure, paragraphs, quoting sources, references, punctuation",
                  "The [尾括型]{びかつがた} and [双括型]{そうかつがた} shapes, writing 200-character opinions"
                ],
                [
                  "8 Presentations, seminars and keigo",
                  "[発表]{はっぴょう}, discussion, the five categories of keigo, emailing professors",
                  "Keigo in practice (Unit 10, Lesson 10), aizuchi and fillers (Lesson 7)"
                ]
              ]
            },
            "Academic Japanese feels hard at first for everyone. This includes Japanese first-year students, who also have to learn that でも becomes しかし in a report. Start with Unit 5, Lesson 1, and go slowly ({{academic-japanese}})."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write five sentences in Japanese about things you can do now that you couldn’t do when you started, with 〜ようになった or 〜ことができる.",
            "Check yours. Use the potential form or the dictionary form before ようになった (読めるようになった, 話すようになった), and the dictionary form before ことができる. The past or present matches your meaning.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"A goodbye",
          body:[
            "**A model answer for Your turn 3.** ひらがなとカタカナが読めるようになった。[簡単]{かんたん}なメールが書けるようになった。日本語のニュースが少しわかるようになった。友だちと日本語で話すことができる。店で[敬語]{けいご}を聞いても、あまり[困]{こま}らなくなった。 Keep yours, and read them again in six months.",
            "You started this track with あ, い, う. You have now met the kana, more than 600 kanji, the grammar of three JLPT levels, plain and polite speech, and keigo. You have also learned strategies to read and listen to real Japanese.",
            "Some of it you will forget, and that is normal. Spaced review brings it back, which is why the Kanji Lab keeps your cards waiting for you. Come back to any lesson, any time; the Codex keeps a reference entry for every topic.",
            "Most of all, use your Japanese: read something you enjoy, talk with someone, write a few lines. Every real use makes the next one easier.",
            {ex:"ここまで、[本当]{ほんとう}によくがんばりました。\nこれからも、少しずつ、楽しんで日本語を使ってください。", label:"From all of us"}
          ]
        }
      ],
      try:[
        {
          id:"e3u12-l5-x1",
          after:1,
          type:"sort",
          q:"In which section of the JLPT N3 is each item type?",
          buckets:["Vocabulary (30 min)", "Grammar・Reading (70 min)", "Listening (40 min)"],
          items:[
            {t:"Kanji reading", b:0, why:"Kanji reading is the first item type in Language Knowledge (Vocabulary)."},
            {t:"Paraphrases", b:0, why:"In a paraphrase item, you choose a word with a similar meaning, so it’s in Vocabulary."},
            {t:"Usage", b:0, why:"Usage items ask how a word is used in sentences. They come last in Vocabulary."},
            {t:"Sentential grammar", b:1, why:"At N3, the grammar items are in the 70-minute Grammar・Reading section."},
            {t:"Information retrieval", b:1, why:"You look for information in a brochure or an advertisement, so it’s part of Reading."},
            {t:"Comprehension (long passages)", b:1, why:"You read a passage of about 550 characters, so it’s in Reading."},
            {t:"Comprehension of general outline", b:2, why:"You listen to a whole talk and understand the speaker’s idea, so it’s in Listening."},
            {t:"Quick response", b:2, why:"You hear a short remark and choose a reply, so it’s in Listening."}
          ]
        },
        {
          id:"e3u12-l5-x2",
          after:1,
          type:"mcq",
          q:"Rodrigo scores 30 in Language Knowledge, 33 in Reading and 32 in Listening. Does he pass the N3?",
          options:[
            {
              t:"Yes: he reaches every passing score",
              ok:true,
              why:"30 + 33 + 32 = 95, so he reaches the passing score, and he has 19 or more in all three sections."
            },
            {t:"No: the total must be more than 95", why:"He doesn’t need more than 95. A total of 95 is enough to pass, as long as every section reaches 19."},
            {t:"No: each section needs at least 32", why:"Each section needs at least 19, not 32."},
            {
              t:"It depends on the CEFR level",
              why:"The report only gives the CEFR level as extra information. To pass, you need the total and the section minimums."
            }
          ]
        },
        {
          id:"e3u12-l5-x9",
          after:1,
          type:"mcq",
          say:"合格するには、全部で九十五点と、それぞれ十九点以上が必要です。",
          q:"Listen. What do you need to pass?",
          options:[
            {t:"95 in total and at least 19 in each section", ok:true, why:"You need both: [全部]{ぜんぶ}で95[点]{てん} and それぞれ19[点]{てん}以上."},
            {t:"95 in total, whatever the sections", why:"The sections matter too. それぞれ19[点]{てん}以上 gives a minimum for each one."},
            {t:"19 in total", why:"19 is the minimum for each section, and the total has to be higher."},
            {t:"At least 95 in each section", why:"Each section only has 60 points. 95 is the total that you need."}
          ],
          why:"You heard: [合格]{ごうかく}するには、[全部]{ぜんぶ}で[九十五点]{きゅうじゅうごてん}と、それぞれ[十九点]{じゅうきゅうてん}[以上]{いじょう}が[必要]{ひつよう}です。 (To pass, you need 95 points in total and at least 19 in each.)",
          book:"In the app you hear: 合格するには、全部で九十五点と、それぞれ十九点以上が必要です。(ごうかくするには、ぜんぶできゅうじゅうごてんと、それぞれじゅうきゅうてんいじょうがひつようです。) What do you need to pass?"
        },
        {
          id:"e3u12-l5-x3",
          after:2,
          type:"number",
          q:"Dewi scores 40 in Language Knowledge and 20 in Listening. What is the lowest Reading score that lets her pass the N3?",
          answer:35,
          tol:0,
          unit:"points",
          why:"She needs 95 in total: 95 − 40 − 20 = 35. She also needs at least 19 in Reading, and 35 is above that.",
          wrongs:[
            {v:19, tol:0, why:"19 is the minimum for a section, but with 19 her total would only be 79, and she needs 95. The lowest score that works is 35."},
            {v:55, tol:0, why:"95 − 40 = 55 leaves out her 20 points in Listening. Subtract both: 95 − 40 − 20 = 35."},
            {v:75, tol:0, why:"95 − 20 = 75 leaves out her 40 points in Language Knowledge. Subtract both scores."}
          ],
          hint2:"Subtract her two scores from 95, then check the section minimum."
        },
        {
          id:"e3u12-l5-x10",
          after:5,
          type:"type",
          q:"The Listening section has a two-kanji name on Japanese pages: 聴解. Type its reading in hiragana from memory.",
          answer:"ちょうかい",
          hint2:"The first part is ちょう, with a long vowel; the second is the かい of [理解]{りかい}.",
          hint:"Two on-readings: listen + understand.",
          wrongs:[{v:"ちょかい", why:"The first part has a long vowel: ちょう."}, {v:"ちょうげ", why:"You read the second kanji as かい here, as in [理解]{りかい}."}],
          why:"[聴解]{ちょうかい} means listening comprehension. The word for reading comprehension is [読解]{どっかい}.",
          book:"Write the reading of 聴解 (listening) in hiragana."
        },
        {
          id:"e3u12-l5-x8",
          after:8,
          type:"mcq",
          q:"Which Academic Japanese unit teaches the difference between です・ます体 and である体?",
          options:[
            {
              t:"Unit 5, Styles and words",
              ok:true,
              why:"Unit 5 covers the two sentence styles, written and spoken words, [漢語]{かんご} and [和語]{わご}, and endings and connectors. It’s the place to start."
            },
            {
              t:"Unit 6, Reading academic Japanese",
              why:"Unit 6 is about reading research papers, signposts and summarizing. It uses である but doesn’t teach you when to choose it."
            },
            {t:"Unit 7, Writing reports", why:"Unit 7 is about structure, sources and references. You learn the two styles before that, in Unit 5."},
            {t:"Unit 8, Presentations, seminars and keigo", why:"Unit 8 is about speaking, with presentations, discussion and keigo."}
          ]
        },
        {
          id:"e3u12-l5-x11",
          after:10,
          type:"type",
          q:"Type the ending for “I have become able to”: 「日本語のニュースが読める（　）。」",
          answer:["ようになった", "ようになりました"],
          hint2:"The potential form, then ように + なる, in the past.",
          hint:"Unit 9, Lesson 2: a change that has happened.",
          wrongs:[
            {v:"ことになった", why:"ことになった reports a decision, often one that others made. For a change in ability, use ようになった."},
            {v:"ようにした", why:"ようにした means that you made an effort to do something. For “have become able to”, use ようになった."}
          ],
          why:"The potential form + ようになった describes something that you can do now but couldn’t do before.",
          book:"Write the ending: 日本語のニュースが読める（　）。"
        },
        {
          id:"e3u12-l5-x12",
          after:10,
          type:"mcq",
          say:"わからないことがあったら、いつでもこのレッスンに戻ってきてください。",
          q:"Listen. What does the speaker invite you to do?",
          options:[
            {t:"Come back to the lessons any time", ok:true, why:"With いつでも…[戻]{もど}ってきてください, the speaker invites you to come back whenever you need to."},
            {t:"Never look at the lessons again", why:"The speaker says the opposite and invites you to come back."},
            {t:"Take the test again", why:"The speaker doesn’t mention the test."},
            {t:"Ask a teacher every question", why:"The speaker doesn’t mention a teacher. They invite you to come back to the lessons."}
          ],
          why:"You heard: わからないことがあったら、いつでもこのレッスンに[戻]{もど}ってきてください。 (If there is anything you don’t understand, come back to these lessons any time.)",
          book:"In the app you hear: わからないことがあったら、いつでもこのレッスンに戻ってきてください。(わからないことがあったら、いつでもこのレッスンにもどってきてください。) What does the speaker invite you to do?"
        }
      ],
      apply:{
        intro:"Set up the habits that carry you past N3.",
        tasks:[
          {
            t:"Try the official N3 sample questions",
            how:[
              "On jlpt.jp, open “Let’s Try Sample Questions!” and choose N3. (If the site doesn’t open, do this step later.)",
              "Do the reading and listening items, timing yourself.",
              "Note which item types felt easy or hard, and which lesson of this unit helps with each."
            ],
            write:"Easy… hard… the lesson that helps…"
          },
          {
            t:"Write your plan after N3",
            how:[
              "Decide your next goal: N2, Academic Japanese, work, travel, or reading for pleasure.",
              "Fill in a weekly plan like the one in this lesson, with times you can really keep.",
              "If you choose Academic Japanese, open Unit 5, Lesson 1 of the Academic Language elective and do its warm-up."
            ],
            write:"My goal… daily… weekly… first step…"
          }
        ],
        proof:"Notes on the N3 sample questions, and a written plan for after N3."
      }
    }
  ],
  checkpoint:[
    "e3u12-q02",
    "e3u12-q06",
    "e3u12-q08",
    "e3u12-q11",
    "e3u12-q15",
    "e3u12-q20",
    "e3u12-q23",
    "e3u12-q27",
    "e3u12-q31",
    "e3u12-q35",
    "e3u12-q39",
    "e3u12-q43"
  ],
  cpBank:[
    {
      id:"e3u12-cp01",
      lesson:"e3u12-l7",
      level:1,
      q:"In an explanation, a new sentence starts with ただし. What does it usually bring?",
      options:[
        {t:"The same idea again, in other words", why:"If a sentence says the same idea again, it usually starts with つまり."},
        {t:"An example of what was just said", why:"If a sentence gives an example, it usually starts with たとえば."},
        {
          t:"A condition or exception to what was said",
          ok:true,
          why:"ただし adds a condition or an exception, like “however, only if…”. In notes and explanations, important limits often come after it."
        },
        {t:"The result of what was just said", why:"If a sentence gives a result, it usually starts with そのため or だから."}
      ]
    },
    {
      id:"e3u12-cp02",
      lesson:"e3u12-l1",
      level:2,
      q:"「日曜日にトビーさんが[市民]{しみん}センターで開いた英語の会には、子どもからお[年寄]{としよ}りまで、五十人ぐらいが来た。」 What is the main point of this sentence?",
      options:[
        {t:"Toby held fifty English events at the center", why:"五十人 counts people (人), not events. These are the people who came (来た)."},
        {
          t:"About fifty people came to Toby’s English event",
          ok:true,
          why:"Look for the skeleton of the sentence: the topic (英語の会には), the subject (五十人ぐらいが) and the main verb at the end (来た)."
        },
        {
          t:"Fifty children held an English event for Toby",
          why:"Toby held the event (トビーさんが開いた). 子どもからお[年寄]{としよ}りまで tells you who came, and it was people of all ages."
        },
        {
          t:"Toby came to the center with about fifty people",
          why:"The main verb 来た belongs to 五十人ぐらいが. トビーさんが goes with 開いた, inside the description of the event."
        }
      ]
    },
    {
      id:"e3u12-cp03",
      lesson:"e3u12-l1",
      level:3,
      q:"「電車の中で本を読む人が[減]{へ}ったと言われている。たしかに、スマホを見ている人は多い。しかし、スマホで[小説]{しょうせつ}を読んでいる人も少なくない。大切なのは、何で読むかではなく、読む時間があるかどうかではないだろうか。」 What does the writer most want to say?",
      options:[
        {t:"Fewer people read books on trains than before", why:"〜と言われている reports what people say. The writer mentions this view first and then questions it."},
        {t:"Many people on trains are looking at their phones", why:"The writer agrees with this in the たしかに part, but then turns with しかし."},
        {
          t:"Reading on a phone is better than reading books",
          why:"The writer doesn’t say that one is better. In their view, it doesn’t matter what you read on."
        },
        {
          t:"What matters is time to read, not what you read on",
          ok:true,
          why:"The writer gives their own view at the end ([尾括型]{びかつがた}): 大切なのは… ではないだろうか."
        }
      ]
    },
    {
      id:"e3u12-cp04",
      lesson:"e3u12-l2",
      level:1,
      q:"An ad for an apartment says 「ペット[不可]{ふか}」. What does it tell you?",
      options:[
        {t:"Pets are welcome in the apartment", why:"For this, the ad would say ペット[可]{か}. 不 makes the opposite, so [不可]{ふか} means “not allowed”."},
        {t:"Pets need a booking first", why:"If you needed a booking, the ad would say [要予約]{ようよやく}. [不可]{ふか} means that something isn’t allowed."},
        {t:"Only people with pets may apply", why:"“Only” would be 〜のみ, as in [会員]{かいいん}のみ. [不可]{ふか} means that something isn’t allowed."},
        {t:"Pets are not allowed", ok:true, why:"[可]{か} means “allowed”, and [不可]{ふか} means “not allowed”, so you can’t have pets in this apartment."}
      ]
    },
    {
      id:"e3u12-cp05",
      lesson:"e3u12-l2",
      level:2,
      q:"A ferry sign says 「[潮島]{しおじま}行き　[片道]{かたみち}800円　※[平日]{へいじつ}に[限]{かぎ}り、学生は[半額]{はんがく}」. Rodrigo, a student, goes on Saturday and comes back the same day. How much does he pay?",
      options:[
        {t:"800円", why:"You’ve counted half price both ways, or the full fare for one way. There’s no discount on a Saturday, and he pays each way."},
        {
          t:"1,600円",
          ok:true,
          why:"With 〜に[限]{かぎ}り, students only get the lower price on weekdays ([平日]{へいじつ}). On a Saturday, he pays the full 800 yen each way: 800 × 2."
        },
        {t:"400円", why:"You’ve found the half-price fare for one way. The discount is only for weekdays, and he also has to come back."},
        {t:"1,200円", why:"You’ve used the discount for one of the two trips. On a Saturday, he gets no discount on either trip: 800 × 2."}
      ]
    },
    {
      id:"e3u12-cp06",
      lesson:"e3u12-l8",
      level:2,
      q:"「イエンは、もう一度[時計]{とけい}を見た。[約束]{やくそく}の時間から三十分たっていた。電話をかけたが、だれも出ない。テーブルの上のケーキの[箱]{はこ}を見て、イエンは小さくため[息]{いき}をついた。」 How does Yến most likely feel?",
      options:[
        {
          t:"Disappointed and worried: her friend hasn’t come",
          ok:true,
          why:"The story doesn’t name the feeling, but you can see it in what she does. She checks the time again, nobody answers her call, and she sighs."
        },
        {
          t:"Pleased, because the cake looks so good",
          why:"The story does mention a cake box, but a sigh (ため[息]{いき}) and an unanswered call don’t fit a happy moment."
        },
        {t:"Angry with the store because of the cake", why:"The story doesn’t say anything about the store. The problem is that someone hasn’t come."},
        {t:"Relieved, because her friend has just called", why:"Yến makes the call, and nobody answers (だれも出ない). Nobody has called her."}
      ]
    },
    {
      id:"e3u12-cp07",
      lesson:"e3u12-l10",
      level:1,
      q:"At midnight, Kaito says 「もう[寝]{ね}なきゃ。」 What does he mean?",
      options:[
        {t:"“I don’t want to go to bed yet.”", why:"なきゃ doesn’t mean “don’t want to”. It’s the casual form of なければ (ならない), “must”."},
        {t:"“I have to go to bed now.”", ok:true, why:"〜なきゃ is casual for 〜なければならない, so [寝]{ね}なきゃ means [寝]{ね}なければならない, “I must go to bed”."},
        {t:"“I can’t get to sleep.”", why:"“I can’t sleep” would be [眠]{ねむ}れない. With [寝]{ね}なきゃ, he says that he has to go to bed."},
        {t:"“Let’s go to bed now.”", why:"For “let’s”, he’d use the volitional [寝]{ね}よう. なきゃ is about something that you must do."}
      ]
    },
    {
      id:"e3u12-cp08",
      lesson:"e3u12-l3",
      level:2,
      q:"A friend arrives and says 「ごめん、[遅]{おく}れちゃった。電車が[遅]{おく}れて…って言いたいとこだけど、[実]{じつ}は[寝坊]{ねぼう}しちゃったんだ。」 Why is he late?",
      options:[
        {t:"His train was late", why:"He only says that he’d like to give this reason (〜って言いたいとこだけど). After [実]{じつ}は, he tells you the real one."},
        {t:"He overslept", ok:true, why:"[実]{じつ}は (actually) introduces the real reason: [寝坊]{ねぼう}しちゃった, “I overslept”. ちゃった is casual for てしまった."},
        {t:"He had to finish some work", why:"He doesn’t mention any work. Listen for what comes after [実]{じつ}は."},
        {t:"He forgot what time they were meeting", why:"He doesn’t say that he forgot the time. [寝坊]{ねぼう} means sleeping too long."}
      ]
    },
    {
      id:"e3u12-cp09",
      lesson:"e3u12-l9",
      level:3,
      q:"On the radio: 「子どものころは、料理が大きらいでした。母に[手伝]{てつだ}いを[頼]{たの}まれても、いつも[逃]{に}げていました。でも、[一人]{ひとり}[暮]{ぐ}らしを始めて、毎日コンビニのお[弁当]{べんとう}を食べていたら、体の[調子]{ちょうし}が悪くなったんです。それで、[簡単]{かんたん}なものから作るようにしました。今は、料理は自分を大切にすることだと思っています。」 この人が[一番]{いちばん}言いたいことは何ですか。",
      options:[
        {
          t:"As a child, the speaker hated cooking",
          why:"The speaker starts with this past feeling. Then でも turns the story, and their present view comes at the end."
        },
        {
          t:"Cooking is a way of taking care of yourself",
          ok:true,
          why:"In a long talk, the main point often comes at the end, as the speaker’s present view: 今は… と思っています."
        },
        {
          t:"Meals from convenience stores are bad for you",
          why:"In the story, this is why the speaker changed. It isn’t the idea that they most want to share."
        },
        {t:"Beginners should start with simple dishes", why:"The speaker did this (〜ようにしました), but it’s only a detail on the way to the main point."}
      ]
    },
    {
      id:"e3u12-cp10",
      lesson:"e3u12-l4",
      level:3,
      q:"A client listens to Yến’s plan, saying 「ええ」「なるほど」 again and again. At the end she says 「なるほど。……ただ、[予算]{よさん}のほうが、ちょっと……。」 What is her answer so far?",
      options:[
        {
          t:"Yes: she said なるほど, so she agrees with the plan",
          why:"Aizuchi such as ええ and なるほど mean “I’m following”, not “I agree”. Listen to what comes after them."
        },
        {t:"Yes: ちょっと means she wants only a small change", why:"An unfinished ちょっと…… usually shows a problem or a soft no. It doesn’t mean “a little” here."},
        {
          t:"Not yet: she followed it, but the budget worries her",
          ok:true,
          why:"She showed that she was listening. Then ただ and an unfinished ちょっと…… point to a problem with the budget."
        },
        {t:"No answer: she wasn’t listening to Yến", why:"Her aizuchi show that she was following Yến’s plan closely."}
      ]
    },
    {
      id:"e3u12-cp11",
      lesson:"e3u12-l5",
      level:2,
      q:"Cheska’s friend will take the N3 in December. Her plan: a full practice test every day for six months, and nothing else. What is the best advice from this unit?",
      options:[
        {
          t:"Learn the formats, then read real texts and keep speaking",
          ok:true,
          why:"She should practice the formats once and then build her real skills. She should also keep speaking and writing, for example by shadowing."
        },
        {
          t:"Good plan: more practice tests always mean a higher score",
          why:"If she only does practice tests, she gets good at practice tests. The JLPT measures reading and listening skills, and she builds those with real texts and real speech."
        },
        {
          t:"Skip the listening practice, because the test is mainly reading",
          why:"Listening is one of the three scoring sections, and she needs at least 19 in each of them."
        },
        {
          t:"Stop all speaking practice until after the test",
          why:"The JLPT doesn’t test speaking, but this unit says that you should keep speaking and writing anyway."
        }
      ]
    },
    {
      id:"e3u12-cp12",
      lesson:"e3u12-l5",
      level:3,
      q:"On test day, Rodrigo has a fever and goes home before the Listening section. His other two sections went well. What happens?",
      options:[
        {
          t:"He fails, but his report shows the two scores he got",
          why:"If you miss a section, the score report doesn’t show any scores, even for the sections you took."
        },
        {
          t:"He passes if his two sections add up to 95 or more",
          why:"You need a total of 95 **and** at least 19 in every section, so you fail if you miss one."
        },
        {
          t:"He fails, and his score report shows no scores at all",
          ok:true,
          why:"If you miss a section, you fail. The report then shows no scores, even for the sections you took."
        },
        {
          t:"He can take only the Listening section at the next test",
          why:"The rules don’t let you take one section on its own. He’d have to register for the whole test again."
        }
      ]
    }
  ],
  codex:[
    {
      id:"reading-strategies-japanese",
      title:"Reading strategies for Japanese (N3)",
      aka:["N3 reading", "Finding the writer’s point", "筆者の主張", "JLPT N3 reading strategies"],
      tags:["japanese", "reading", "jlpt", "n3"],
      summary:"How to read longer Japanese texts: the skeleton of a long sentence, where writers put their point, view endings, connectors, practical texts and stories.",
      levels:{
        starter:[
          "At N3 you read longer texts with a view in them: essays, explanations, brochures, work emails and short stories. Many questions now ask what the writer thinks.",
          "Japanese puts the verb, the negative and the writer’s attitude at the end of a sentence, so the end is where the meaning is. With a long sentence, find the topic (〜は) and the main verb first, then add the details.",
          "Many essays put their main point at the end. So read the last paragraph carefully, and look for the turn after しかし. The part before しかし is often something the writer accepts and puts aside.",
          "For brochures and notices, read the question first and check one condition at a time. For stories, notice actions and the last line: they tell you what the words don’t.",
          {key:"Question first, point at the end, the turn after しかし, and always find the line that proves your answer."}
        ],
        builder:[
          {
            table:[
              ["Text", "Strategy", "Watch for"],
              ["Essay or column", "Gist first; the point is often at the end ([尾括型]{びかつがた})", "たしかに…しかし, 大切なのは, 〜のではないだろうか"],
              ["Explanation", "Follow the question the text asks and its causes", "なぜ〜のだろうか, そのため, ただし"],
              ["Brochure or advertisement", "Conditions one by one, notes last", "〜のみ, [全]{ぜん}[回]{かい}分, ※, 〜[次第]{しだい}"],
              ["Work email", "Find the request, the deadline and the changes", "お[手数]{てすう}ですが, 〜ていただけますか, までに, なお"],
              ["Story", "Who speaks, what changes, the ending", "Actions, speech style, 〜てしまった, 〜ようになった"]
            ]
          },
          "**View endings:** 〜と思う, 〜べきだ, 〜[必要]{ひつよう}がある, 〜ばいい, 大切なのは〜だ and the soft 〜のではないだろうか give the writer’s view. 〜と言われている, 〜という人もいる and 〜そうだ report other people’s views, which the writer may then disagree with.",
          "**Two passes.** Read once for the gist (title, first and last sentences, the connectors), without stopping for unknown words. Then go back for what the question needs, and find the exact line that proves your answer. Most wrong answers come from choosing after the first pass.",
          "**Connectors** tell you what comes next: しかし and ところが (contrast), つまり (restating), たとえば (example), そのため (result), また (adding), 一方 (the other side), このように (summary), ただ (a small drawback), ただし (an exception). **Pointing words** (それ, この, そう) usually refer to the sentence just before."
        ],
        pro:[
          "**The JLPT N3 reading items** are comprehension of short passages (about 150–200 characters: explanations and instructions on daily life and work), mid-size passages (about 350 characters: commentary or essays, with key words and causes and effects), long passages (about 550 characters: commentary, essays or letters, for the summary and the line of argument) and information retrieval (about 600 characters: advertisements and brochures). All four are in the 70-minute Language Knowledge (Grammar)・Reading section, with the grammar items.",
          "**Two classic wrong options.** “True but not the point” repeats a detail, an example or the concession. “Same words, different meaning” copies words from the text but changes the negative, the person or the time, such as a view the writer used to hold.",
          "**Negatives.** 〜ないことはない is a hesitant yes; 〜とは[限]{かぎ}らない and 〜わけではない limit a claim (“not necessarily”, “not entirely”); 〜なくてもいい means “don’t have to”. Read them slowly.",
          "**Shapes are tendencies.** [頭括型]{とうかつがた}, [尾括型]{びかつがた} and [双括型]{そうかつがた} come from Japanese composition teaching. They are a useful first guess, but real texts can put a key sentence anywhere, especially after つまり or しかし."
        ]
      },
      related:["reading-n4-texts", "jlpt-n3-overview", "listening-strategies-japanese", "japanese-signposts"],
      sources:[
        {t:"JLPT: N3 test item types and what they measure (PDF)", url:"https://jlpt.jp/e/guideline/pdf/n3_e.pdf"},
        {t:"JLPT: Test Sections and Test Times", url:"https://jlpt.jp/sp/e/guideline/testsections.html"}
      ],
      checked:"2026-11"
    },
    {
      id:"listening-strategies-japanese",
      title:"Listening strategies for Japanese (N3)",
      aka:["N3 listening", "Listening for gist and detail", "聴解", "JLPT N3 listening"],
      tags:["japanese", "listening", "jlpt", "n3"],
      summary:"How to listen for gist and detail, catch the words that change a plan, take quick notes, and hear fillers, aizuchi and casual speech.",
      levels:{
        starter:[
          "Listening is harder than reading because the words come once, fast, and without kanji. The good news: you don’t need every word, only the ones that answer your question.",
          "[[listening-for-gist|Listening for gist]] is listening for the big picture: who, about what, what they decide or think. Listening for detail is catching one fact: a time, a price, a reason.",
          "When you know the question, use it: decide what you are listening for, and listen to the end. Plans change in conversations (でも, やっぱり), and the real reason often comes after [実]{じつ}は.",
          {key:"Know what you are listening for, listen to the end, and trust the last decision."}
        ],
        builder:[
          {
            table:[
              ["Word", "Signal"],
              ["でも / けど", "A problem with the first idea"],
              ["やっぱり", "A change of mind"],
              ["[実]{じつ}は", "The real reason or situation"],
              ["じゃあ / それなら", "A decision or request follows"],
              ["〜ことにする", "A decision"],
              ["まず / 先に / そのあとで", "The order of actions"]
            ]
          },
          "**Predict.** Before a conversation, read the question and any printed options, and decide what you are listening for: a time, an action, a reason, an opinion. Then you know which words matter and which you can let go past.",
          "**Notes.** Write numbers and names at once. Use arrows for changes (→), crosses for what was ruled out (✗) and check marks for the final decision (✓). Stop writing when you hear でも or [実]{じつ}は.",
          "**Real speech** is full of fillers (えーと, あのう, まあ, なんか), aizuchi (はい, うん, へえ: “I’m following”, not “I agree”), casual contractions (〜てる, 〜ちゃう, 〜とく, 〜って, わかんない) and unfinished sentences (それはちょっと……: a soft no).",
          "**Practice:** use recordings with scripts, such as the free IRODORI audio. Listen for the gist, then for details, then check with the script; then shadow a short part."
        ],
        pro:[
          "**The JLPT N3 Listening section** (40 minutes) has five item types, in this order: [課題]{かだい}[理解]{りかい} (task-based comprehension: what will the person do next), ポイント[理解]{りかい} (comprehension of key points: the question is given first), [概要]{がいよう}[理解]{りかい} (comprehension of general outline: the speaker’s idea from the whole talk), 発話[表現]{ひょうげん} (verbal expressions: what to say in a situation shown in a picture) and [即時]{そくじ}[応答]{おうとう} (quick response: the right reply to a short remark). The section time can vary slightly with the length of the recordings.",
          "**Why plans change in test conversations.** [課題]{かだい}[理解]{りかい} measures whether you can extract what is needed to solve a task and identify the next action, so conversations include options that are raised and dropped. Real planning sounds like this too.",
          "**Register as a clue.** Who speaks casually and who stays polite often tells you who is senior; men’s and women’s speech, and ぼく or 私, can also help you tell speakers apart.",
          "**Intonation.** A rising voice turns a casual sentence into a question (行く？); a long, falling そうですね…… is usually thinking time. Listen to the rise and fall of the voice as well as the words."
        ]
      },
      related:["reading-strategies-japanese", "jlpt-n3-overview", "casual-conversation", "natural-japanese-input"],
      sources:[
        {t:"JLPT: N3 test item types and what they measure (PDF)", url:"https://jlpt.jp/e/guideline/pdf/n3_e.pdf"},
        {t:"JLPT: Test Sections and Test Times", url:"https://jlpt.jp/sp/e/guideline/testsections.html"},
        {
          t:"IRODORI Pre-Intermediate: how to use this book (PDF)",
          url:"https://www.irodori.jpf.go.jp/assets/data/pre-intermediate/pdf/ZZ_howto_en.pdf"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"reading-news-japanese",
      title:"Reading news in Japanese",
      aka:["NHKやさしいことばニュース", "NEWS WEB EASY", "NHK News Web Easy", "Easy Japanese news"],
      tags:["japanese", "reading", "news", "n3"],
      summary:"NHK’s free easy-Japanese news site, the confirmation screen it shows since NHK ONE, how news articles are built, and the step to regular news.",
      levels:{
        starter:[
          "[[news-easy|NHKやさしいことばニュース]] (NEWS WEB EASY) is a free news site in easy Japanese from NHK, Japan’s public broadcaster, for foreign residents and children. It is at news.web.nhk/news/easy/, and the page does not ask you to log in.",
          "Reviews describe furigana over the kanji (which you can switch off), audio of each article, and short explanations of harder words.",
          "News articles follow a pattern: a headline, a first sentence with the main facts, then details and a comment. Read the headline and the first sentence first.",
          "Easy news is good practice because it is real: the events are current, and the same story often appears in regular news too. One short article a day, read twice, builds both reading speed and vocabulary.",
          {key:"Headline, first sentence, then details: and notice where each fact comes from."}
        ],
        builder:[
          "**The confirmation screen.** Since NHK’s online services became NHK ONE on October 1, 2025, the site shows a notice. You check a box to confirm you have read it and choose a use (household, business or school) and a region; NHK says this guidance keeps appearing until its contract check is completed. The notice says that NHK ONE is open to everyone, that households with a reception contract pay nothing extra, and that under Japan’s Broadcast Act a household without one that uses the service needs a contract.",
          {
            table:[
              ["In news", "Meaning"],
              ["〜によると", "According to… (the source)"],
              ["〜ということです / 〜そうです", "It is reported that… (hearsay)"],
              ["〜と話していました / 〜と話しています", "…said (a comment)"],
              ["〜ため", "Because of… (a written reason)"],
              ["〜[予定]{よてい}です / 〜[方針]{ほうしん}です", "…is planned; …is the policy"]
            ]
          },
          "**How to use it:** read an article once for the gist, then again more slowly (without furigana, if the site lets you hide them); if the article has audio, listen and read along; note three new words. One article a day is plenty."
        ],
        pro:[
          "**From easy news to regular news.** Easy-news articles are rewritten versions of regular news, with shorter sentences and easier words. Reading the same story in both is a strong exercise: the regular version uses more kango and the written style (〜した, 〜とみられる).",
          "**Reading regular news.** On a computer, pop-up reading tools help with kanji ({{japanese-reading-tools}}). Expect the hearsay and source forms above everywhere: news separates what is known from who said it.",
          "**Alternatives without the confirmation screen.** If you prefer not to use NHK ONE, free graded readers (NPO多言語多読) and the reading activities in IRODORI give similar practice. Access conditions can change: check the site itself.",
          "**News words worth learning early:** [政府]{せいふ} (government), [発表]{はっぴょう}する (announce), [調査]{ちょうさ} (survey), 〜によると (according to), 〜ということです (it is reported), 〜とみられる (it is thought that). They come back in almost every article.",
          "**Things we could not confirm.** This entry reports the confirmation screen and the reception-contract notice from NHK’s own pages in November 2026; what a visitor outside Japan sees, and which features each article has, may differ."
        ]
      },
      related:["reading-strategies-japanese", "natural-japanese-input", "japanese-reading-tools"],
      sources:[
        {t:"NHKやさしいことばニュースについて (NHK)", url:"https://news.web.nhk/news/easy/about/"},
        {t:"NHK ONE (Wikipedia)", url:"https://en.wikipedia.org/wiki/NHK_ONE"},
        {t:"NHK News Web Easy review (Tofugu)", url:"https://www.tofugu.com/japanese-learning-resources-database/nhk-news-web-easy/"}
      ],
      checked:"2026-11"
    },
    {
      id:"jlpt-n3-overview",
      title:"The JLPT N3",
      aka:["JLPT N3", "N3 test", "日本語能力試験 N3", "N3 passing score"],
      tags:["japanese", "jlpt", "n3", "tests"],
      summary:"The N3 test sections and times, its item types, three scoring sections, the passing score of 95 with 19 in each, and the CEFR reference level.",
      levels:{
        starter:[
          "The [[jlpt-n3|N3]] is the middle of the JLPT’s five levels: “the ability to understand Japanese used in everyday situations to a certain degree”. It bridges the basic levels (N5, N4) and the advanced ones (N2, N1).",
          "It has three test sections: Vocabulary (30 minutes), Grammar・Reading (70 minutes) and Listening (40 minutes). All answers are multiple choice; there is no speaking or writing.",
          "To pass you need at least 95 out of 180 **and** at least 19 in each of three scoring sections. It is held in July and December; some places hold only one of them.",
          {key:"Three sections, three scores out of 60, and 95 in total with 19 in each."}
        ],
        builder:[
          {
            table:[
              ["Section", "Time", "Item types"],
              ["Language Knowledge (Vocabulary)", "30 min", "Kanji reading, orthography, contextually-defined expressions, paraphrases, usage"],
              [
                "Language Knowledge (Grammar)・Reading",
                "70 min",
                "Sentential grammar 1 (grammar form) and 2 (sentence composition), text grammar, comprehension of short (150–200 characters), mid-size (350) and long (550) passages, information retrieval (600)"
              ],
              [
                "Listening",
                "40 min",
                "Task-based comprehension, comprehension of key points, comprehension of general outline, verbal expressions, quick response"
              ]
            ]
          },
          {
            table:[
              ["Scoring section", "Range", "Minimum"],
              ["Language Knowledge (Vocabulary/Grammar)", "0–60", "19"],
              ["Reading", "0–60", "19"],
              ["Listening", "0–60", "19"],
              ["Total", "0–180", "95"]
            ]
          },
          "Note the difference from N4 and N5, where Language Knowledge and Reading form one scoring section of 0–120. At N3, Reading is scored on its own, so a strong vocabulary score cannot carry weak reading, and every section needs its 19.",
          "**What each section needs.** Vocabulary: kanji readings, the right kanji for a word, and words in context, which daily Kanji Lab review builds. Grammar・Reading: the N3 grammar of Units 9 and 10 and reading at speed, since four reading item types share the 70 minutes with the grammar. Listening: catching plans, reasons and the speaker’s idea in natural speech with fillers and casual forms (Lessons 5–8 of Unit 12)."
        ],
        pro:[
          "**Missing a section** is a fail, and the Score Report then shows asterisks instead of scores for every section, even the ones you took. Everyone who takes the test gets a Score Report; those who pass also get a Certificate of Proficiency.",
          "**CEFR reference.** From the December 2025 test, score reports of people who pass show a CEFR level as reference information. For N3, a total of 95–103 is shown as A2 and 104 or above as B1; people who do not pass see an asterisk. The level covers only reading and listening (CEFR reception and linguistic competence), not speaking, writing or interaction.",
          "**Times can change.** The section times on jlpt.jp may change, and the Listening time can vary slightly with the recordings. Times have changed before at other levels (N4 and N5 from December 2020), so check them before you plan. The times above match the JEES test-day schedule for December 6, 2026. In late November 2026 the official site, jlpt.jp, was taken offline after signs of unauthorized access, and it was still closed in mid-December 2026; in Japan, the JEES JLPT site has test information whenever jlpt.jp is closed.",
          "**Practice.** “Let’s Try Sample Questions!” on jlpt.jp gives one free sample for each item type; the official practice workbooks give full tests. The JLPT publishes no official vocabulary, kanji or grammar lists, so all N3 lists are estimates ({{jlpt-overview}})."
        ]
      },
      related:["jlpt-overview", "reading-strategies-japanese", "listening-strategies-japanese", "from-n3-onward"],
      sources:[
        {t:"JLPT: Test Sections and Test Times", url:"https://jlpt.jp/sp/e/guideline/testsections.html"},
        {t:"JLPT: Scoring Sections, Pass or Fail, Score Report", url:"https://jlpt.jp/e/guideline/results.html"},
        {
          t:"Japan Foundation: CEFR level to be added for reference to JLPT score reports",
          url:"https://www.jpf.go.jp/e/project/japanese/teach/tsushin/news/202601.html"
        },
        {t:"JEES: 2026年第2回 日本語能力試験 実施案内 (test-day times, 6 December 2026)", url:"https://info.jees-jlpt.jp/info/2026-2jisshiannnai.html"},
        {t:"Japan Foundation: Temporary Suspension of the JLPT Official Website", url:"https://www.jpf.go.jp/e/information/2026/notice_jlpt20261127.html"}
      ],
      checked:"2026-12"
    },
    {
      id:"from-n3-onward",
      title:"After N3: a study plan and the bridge to Academic Japanese",
      aka:["After N3", "Studying toward N2", "From Japanese Foundations to Academic Japanese"],
      tags:["japanese", "study", "n3", "n2", "academic"],
      summary:"A daily and weekly plan after N3, what N2 adds, and how this track leads into the Academic Japanese units.",
      levels:{
        starter:[
          "After N3, keep the habits that got you here: a little review every day in the Kanji Lab, some easy reading and listening every day, and a few lines of writing or speaking.",
          "Then choose a direction: N2, study or research in Japanese, work, or reading for pleasure. The habits are the same; the texts change.",
          "If you want to study in Japanese, the Academic Japanese units (Units 5–8 of the Academic Language elective) are the next step. They assume roughly N3–N2, so you can begin now ([[bridge-to-academic]]).",
          {key:"Keep reviewing, keep reading, and choose your next texts by your goal."}
        ],
        builder:[
          {
            table:[
              ["When", "What", "How much"],
              ["Every day", "Kanji Lab: N3 kanji and N3 words", "Today’s cards"],
              ["Every day", "A graded reader or easy news", "A few pages or one article"],
              ["Every day", "Listening or shadowing with a script", "One short recording"],
              ["Twice a week", "Write 200 characters", "One short text"],
              ["Once a week", "A longer text, read in two passes, with notes", "One text"]
            ]
          },
          "**Choosing a direction.** For work, read emails, notices and documents from your field, and practice polite speech (keigo in Unit 10, Lesson 10). For travel and daily life, listen to conversations and read signs and news. For study, go on to Academic Japanese. For pleasure, read what you enjoy, with graded readers as a bridge. The daily habits stay the same whichever you choose.",
          "**Toward N2.** In the December 2026 test, N2 had two sections: Language Knowledge (Vocabulary/Grammar)・Reading (105 minutes) and Listening (50 minutes), with a pass mark of 90 in total and 19 in each scoring section; check the current figures before you plan. N2 lists add a few hundred kanji and many more words; like all JLPT lists, they are estimates. The Kanji Lab’s decks stop at N3."
        ],
        pro:[
          {
            table:[
              ["Academic Japanese unit", "Builds on"],
              ["5 Styles and words (です・ます and である, written and spoken words, [漢語]{かんご} and [和語]{わご})", "Plain style, view endings and connectors"],
              [
                "6 Reading academic Japanese (papers, signposts, kanji-heavy text, summaries)",
                "Finding the point; kanji families and word formation"
              ],
              ["7 Writing reports", "Text shapes; writing short opinions"],
              ["8 Presentations, seminars and keigo", "Keigo in practice; aizuchi and fillers"]
            ]
          },
          "**Doing both.** Academic Japanese is a different register, not a higher JLPT level. Many learners study it alongside N2: the academic units sharpen reading and writing, and N2 study widens grammar and vocabulary. Begin with Unit 5, Lesson 1 ({{academic-japanese}}).",
          "**Why daily review still matters.** A large review of spacing research (Cepeda and colleagues, 2006) found that spreading study over time helps long-term memory; the Kanji Lab’s growing intervals follow that idea ([[spaced-review]])."
        ]
      },
      related:["jlpt-n3-overview", "natural-japanese-input", "academic-japanese", "n4-study-plan"],
      sources:[
        {t:"JLPT: Test Sections and Test Times", url:"https://jlpt.jp/sp/e/guideline/testsections.html"},
        {t:"JEES: 2026年第2回 日本語能力試験 実施案内 (test-day times, 6 December 2026)", url:"https://info.jees-jlpt.jp/info/2026-2jisshiannnai.html"},
        {
          t:"Cepeda et al. (2006), “Distributed practice in verbal recall tasks”, Psychological Bulletin (PubMed)",
          url:"https://pubmed.ncbi.nlm.nih.gov/16719566/"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"natural-japanese-input",
      title:"Extensive reading, shadowing and real Japanese",
      aka:["多読", "Tadoku", "Extensive reading", "Shadowing", "シャドーイング", "Graded readers"],
      tags:["japanese", "reading", "listening", "study"],
      summary:"Extensive reading with free graded readers, shadowing (and what research says), and a ladder from learner texts to real Japanese.",
      levels:{
        starter:[
          "[[extensive-reading|Extensive reading]] (多読, tadoku) means reading many easy texts quickly, for meaning and pleasure. Choose books where you know almost every word, don’t look up everything, and change books when you are bored.",
          "[[shadowing|Shadowing]] means repeating a recording out loud almost at the same time, a little behind, copying its sounds and rhythm.",
          "Both work best with material a little easier than your level, a few minutes every day.",
          "After graded readers, climb a ladder toward real Japanese: easy news, then texts with furigana such as manga, then your own interests, then regular news and books. Choose topics you already enjoy: they are easier to read and easier to keep reading.",
          {key:"Read a lot of easy Japanese, and shadow a little real Japanese, every day."}
        ],
        builder:[
          "**Free graded readers.** The non-profit NPO多言語多読 (Tadoku) offers free [[graded-reader|graded readers]] online, from the starter level upward, to read on the web or download as PDFs; some have audio. Before you share or copy one, check the notice in that book.",
          {
            table:[
              ["Step", "Examples"],
              ["1. Graded readers", "Free Tadoku books, IRODORI reading activities"],
              ["2. Easy news", "NHKやさしいことばニュース"],
              ["3. Texts with furigana", "Manga and children’s books with ルビ"],
              ["4. Your interests", "Blogs, columns, recipes, game guides"],
              ["5. Regular Japanese", "News sites, essays, novels"],
              ["6. Listening", "Podcasts and videos with Japanese subtitles"]
            ]
          },
          "**Choosing the level.** In extensive reading, a book is at the right level when you can read it without a dictionary and still follow the story. If you look up more than a word or two on a page, go down a level; if it feels effortless for several books, go up one.",
          "**A shadowing session:** listen without the script; read the script; read along with the audio (overlapping); shadow without the script; record yourself privately and compare."
        ],
        pro:[
          "**Evidence on shadowing.** Shadowing is usually traced to psychology experiments on attention, speech therapy and interpreter training; it then spread into language teaching, notably in Japan. A 2024 systematic review of 44 studies on shadowing for pronunciation (a University of Oxford master’s research paper) found benefits for comprehensibility, intelligibility, accentedness, fluency and prosody, but called the evidence on individual sounds inconclusive, and noted a reliance on controlled speaking tasks. A 2025 quasi-experimental study of 30 learners in *JALT Journal* found that more repetitions went with higher listening and multiword-expression scores, without a control group. Promising, with limits.",
          "**Extensive and intensive reading** complement each other: intensive reading of short texts teaches structure and words, extensive reading builds speed and automatic recognition. This unit’s Lessons 1–4 are mostly intensive; graded readers are extensive.",
          "**IRODORI Pre-Intermediate (A2/B1)**, released free by the Japan Foundation in 2026, has 18 lessons in nine topics and 3 hours 40 minutes of audio, with listening scripts for most dialogues. It suits the step after this track."
        ]
      },
      related:["reading-news-japanese", "listening-strategies-japanese", "from-n3-onward", "reading-n5-texts"],
      sources:[
        {
          t:"Whitworth (2024), Shadowing for pronunciation: a systematic review (University of Oxford)",
          url:"https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2"
        },
        {
          t:"Hashizaki et al. (2025), Exploring the optimal number of repetitions for shadowing, JALT Journal 47(1) (PDF)",
          url:"https://jalt-publications.org/sites/default/files/pdf-article/jj47.1-art1.pdf"
        },
        {
          t:"Japan Foundation: “Irodori” adds a new Pre-Intermediate (A2/B1) level",
          url:"https://www.jpf.go.jp/e/project/japanese/teach/tsushin/news/202606.html"
        }
      ],
      checked:"2026-12"
    },
    {
      id:"machine-translation-japanese",
      title:"Machine translation and Japanese: what to check",
      aka:["機械翻訳", "MT", "translation apps", "back-translation", "round-trip translation", "逆翻訳"],
      tags:["japanese", "tools", "AI", "translation"],
      summary:"What translation tools get wrong in Japanese (subjects, politeness, keigo, set phrases, names), and how to check them with back-translation, a dictionary and a person.",
      levels:{
        starter:[
          "[[machine-translation|Machine translation]] ([機械]{きかい}[翻訳]{ほんやく}) tools, such as Google Translate, DeepL and the translators built into phones and browsers, turn Japanese into English, or the other way round, in seconds. They are good for the gist of a long notice or email.",
          "They are weakest exactly where Japanese and English differ. Japanese leaves out subjects, so a tool has to guess “I”, “she” or “they”. Japanese marks politeness and keigo, which English mostly doesn’t, so the level is lost or chosen wrongly. Set phrases such as [結構]{けっこう}です depend on the situation, and さん doesn’t show whether someone is a man or a woman.",
          "A translation box sees only your sentence. It doesn’t know who will read it.",
          {key:"Use translation for the gist. For anything that matters, check the key words in a dictionary, and ask a person to read it."}
        ],
        builder:[
          {
            table:[
              ["Problem", "Example", "Check"],
              ["Missing subject", "夕ごはん、いらないって。", "Who is it about? Read the sentence before"],
              ["Politeness level", "送るよ / お送りします", "Who is the reader? Choose the level yourself"],
              ["Keigo direction", "[拝見]{はいけん}する / ご[覧]{らん}になる", "Dictionary tags: humble or respectful?"],
              ["Set phrase", "[結構]{けっこう}です", "What is the situation?"],
              ["Name", "[平川]{ひらかわ}さん", "Gender and reading: ask, or check their romaji"]
            ]
          },
          "**Back-translation** ([[back-translation]]) means translating the result back into the first language, ideally with a different tool, and comparing. It catches a changed meaning. It misses politeness, keigo and subjects, because those disappear on the way back: お送りします and 送るよ both return as “I’ll send it”.",
          "**A dictionary** catches what back-translation misses. Look up the verbs, set phrases and names, and read the tags: Jisho.org ([[jisho-tool]]) marks [拝見]{はいけん} as humble (kenjougo) language, so it can’t describe the other person’s looking. Asking someone to [拝見]{はいけん}してください lowers them; the respectful request is ご[覧]{らん}ください.",
          "**A person** is the last check for messages that matter: to a teacher, a landlord, an employer or an office. They know the relationship, which no tool can see.",
          "Write simply before you translate: short sentences, one idea each, with the subject clear. Simple input gives fewer wrong guesses."
        ],
        pro:[
          "**Why round trips mislead.** In a comparison of free online translators, Somers (2005) found that the quality of a round-trip translation was a poor guide to the quality of the forward translation. A bad translation can come back looking good, and when the round trip does go wrong, you can’t tell which direction caused it. Use it as a rough check of meaning, never as proof.",
          "**English habits in Japanese.** Going from English into Japanese, tools tend to keep every pronoun: 私は, 私の, あなた, [彼女]{かのじょ}. The result is grammatical but sounds translated. Japanese normally leaves out a clear subject ([[subject-omission]]), refers to people by name, and avoids あなた with people it knows, where it can sound distant or rude. In conversation, [彼]{かれ} and [彼女]{かのじょ} often mean “boyfriend” and “girlfriend”.",
          "**Chatbots translate too.** A chatbot can be told the context (“to my landlady, polite but warm”), which helps with politeness, and it can explain its choices. It can still make confident errors, so the same checks apply ({{ai-tutor-japanese}}).",
          "**Privacy and rules.** Online translation sends your text to a server, so leave out other people’s personal details and anything confidential. For coursework, follow the course’s rules on translation tools, and never hand in a translation as your own Japanese writing ({{japanese-plagiarism-ai}})."
        ]
      },
      related:["ai-tutor-japanese", "japanese-reading-tools", "dictionary-skills", "keigo-in-practice", "lang-translation-history"],
      read:[{book:"taekim", where:"Essential Grammar, “Addressing People”"}],
      sources:[
        {t:"Wikipedia: Round-trip translation (with Somers 2005 and later studies)", url:"https://en.wikipedia.org/wiki/Round-trip_translation"},
        {t:"Jisho.org: 拝見 (tagged “Humble (kenjougo) language”)", url:"https://jisho.org/word/%E6%8B%9D%E8%A6%8B"},
        {t:"Tae Kim’s Guide: Addressing People", url:"https://guidetojapanese.org/learn/grammar/people"}
      ],
      checked:"2026-11"
    },
    {
      id:"ai-tutor-japanese",
      title:"Using an AI chatbot as a Japanese tutor",
      aka:["AI tutor", "chatbot", "生成AI", "learning Japanese with AI", "ChatGPT for Japanese"],
      tags:["japanese", "AI", "study skills", "privacy"],
      summary:"How to use an AI chatbot for explanations, graded examples, conversation practice and corrections, and how to avoid confident errors, unnatural Japanese, over-reliance and privacy problems.",
      levels:{
        starter:[
          "An AI chatbot can be a patient practice partner: it explains grammar, gives example sentences, plays a role in a conversation and points out mistakes, at any hour. Used this way, it is an [[ai-tutor]].",
          "It also has three weak points. It can be wrong while sounding sure (a [[hallucination]]). It can write Japanese that is grammatical but unnatural. And if it does the thinking, you learn less, even though practice feels easier.",
          "So try first, ask for hints rather than answers, and check what it tells you in a dictionary or a textbook. Don’t paste other people’s personal details, or your own ID details, into it.",
          {key:"You first, the tool second, you last."}
        ],
        builder:[
          {
            table:[
              ["Use", "Ask for", "Then"],
              ["Explanations", "The difference between two patterns, simply", "Check it in a lesson or textbook"],
              ["Graded examples", "Five sentences with one pattern, at your level", "Look up new words; ask which are casual"],
              ["Conversation", "A role-play, one short line at a time", "Check the corrections it gives at the end"],
              ["Corrections", "Which sentences have a mistake, and what kind", "Fix them yourself, then compare"]
            ]
          },
          {
            ex:"“Here is my diary. Don’t rewrite it. Tell me which sentences have a mistake and what kind (particle, verb form, word choice), and let me try again.”",
            label:"A request that keeps you working"
          },
          "Tell it your level and what to avoid, as with any [[ai-prompt|prompt]] ({{prompting-well}}). “N3 level” is only the tool’s guess, because the JLPT has published no official word or kanji lists since its 2010 revision.",
          "**Signs of a confident error** include “always” and “never” rules, a reading you can’t find in a dictionary, an explanation that contradicts your textbook, and keigo on the wrong person. Asking “Are you sure?” is not a check.",
          "**Signs of translated-sounding Japanese** include 私は or 私の in every sentence, あなた for someone you know, and [彼]{かれ} and [彼女]{かのじょ} for people you would call by name."
        ],
        pro:[
          "**Over-reliance.** If the tool does the thinking, you practice watching it, and a test without the tool can go badly. Asking for hints instead of answers helps. The research is in the Working with AI track.",
          "**Privacy.** Japan’s Personal Information Protection Commission warned in June 2023 that personal information entered into generative AI services may be used for machine learning, that answers can contain inaccurate information, and that users should check the provider’s terms and privacy policy. What is kept, reviewed or used for training depends on the service and your settings ({{ai-privacy-disclosure}}).",
          "**Speaking practice.** In voice mode, speech recognition may understand you even when your pronunciation is off. Being understood is useful, but it isn’t feedback: compare yourself with real recordings and shadow them.",
          "**Rules and honesty.** Tests, many courses and job applications assess your own Japanese. Follow each one’s rules on AI, and say how you used it when asked ({{japanese-plagiarism-ai}}, {{ai-chatbot-accuracy}})."
        ]
      },
      related:["machine-translation-japanese", "prompting-well", "ai-chatbot-accuracy", "ai-privacy-disclosure"],
      sources:[
        {
          t:"Bastani et al. (2025), Generative AI without guardrails can harm learning: Evidence from high school mathematics, PNAS 122(26), e2422633122",
          url:"https://doi.org/10.1073/pnas.2422633122"
        },
        {
          t:"Personal Information Protection Commission (Japan), 生成AIサービスの利用に関する注意喚起等 (2 June 2023, PDF)",
          url:"https://www.ppc.go.jp/files/pdf/230602_alert_generative_AI_service.pdf"
        }
      ],
      checked:"2026-12"
    }
  ],
  terms:[
    {
      id:"extensive-reading",
      term:"Extensive reading (多読, tadoku)",
      def:"Reading many easy texts quickly, for meaning and pleasure, without stopping for every unknown word. Compare [[intensive-reading]], studying a short text closely.",
      codex:"natural-japanese-input"
    },
    {
      id:"shadowing",
      term:"Shadowing (シャドーイング)",
      def:"Listening to a recording and repeating it out loud almost at the same time, a little behind, copying its sounds, rhythm and intonation. Studies suggest it helps listening and fluency; the evidence has limits.",
      codex:"natural-japanese-input"
    },
    {
      id:"listening-for-gist",
      term:"Listening for gist",
      def:"Listening for the big picture (who is talking, about what, and what they think or decide) rather than for one detail. Compare [[reading-for-gist]].",
      codex:"listening-strategies-japanese"
    },
    {
      id:"news-easy",
      term:"NHKやさしいことばニュース (NEWS WEB EASY)",
      def:"NHK’s free news site in easy Japanese for foreign residents and children, at news.web.nhk/news/easy/. It asks for no login, but since NHK ONE began in 2025 it shows a confirmation screen about NHK’s reception contract.",
      codex:"reading-news-japanese"
    },
    {
      id:"comprehension-question",
      term:"Comprehension question ([内容]{ないよう}[理解]{りかい})",
      def:"A question about what a text or talk says: the writer’s point ([筆者]{ひっしゃ}の言いたいこと), what a word like それ refers to, a reason (なぜ), or a matching detail. Each kind has its own place to look.",
      codex:"reading-strategies-japanese"
    },
    {
      id:"bridge-to-academic",
      term:"From N3 to Academic Japanese",
      def:"The step from everyday Japanese at about N3 into the Academic Japanese units (Units 5–8 of the Academic Language elective): である style, academic words, papers, reports and keigo with professors.",
      codex:"from-n3-onward"
    },
    {
      id:"filler-japanese",
      term:"Filler (フィラー)",
      def:"A small sound with no content that fills a pause while a speaker thinks or hesitates, such as えーと, あのう, まあ or なんか. It signals thinking, politeness or vagueness.",
      codex:"listening-strategies-japanese"
    },
    {
      id:"machine-translation",
      term:"Machine translation ([機械]{きかい}[翻訳]{ほんやく})",
      def:"Software that translates text automatically, such as Google Translate, DeepL or a phone’s built-in translator. Good for the gist; check names, politeness, keigo and anything that matters.",
      codex:"machine-translation-japanese"
    },
    {
      id:"back-translation",
      term:"Back-translation (round-trip translation)",
      def:"Translating a translation back into the first language to see whether the meaning survived. It catches a changed meaning, but it misses politeness and keigo, and a bad translation can come back looking fine.",
      codex:"machine-translation-japanese"
    },
    {
      id:"subject-omission",
      term:"Leaving out the subject ([主語]{しゅご}の[省略]{しょうりゃく})",
      def:"In Japanese, a subject that is clear from the context, such as 私 or the person just mentioned, is normally left out. English needs one, so translation tools have to guess it.",
      codex:"machine-translation-japanese"
    },
    {
      id:"ai-tutor",
      term:"AI tutor",
      def:"An AI chatbot used for explanations, example sentences, conversation practice and corrections. It helps most when you try first, ask for hints and check what it says.",
      codex:"ai-tutor-japanese"
    }
  ],
  bank:[
    {
      id:"e3u12-q01",
      lesson:"e3u12-l1",
      level:1,
      q:"About how long is the long passage in the JLPT N3 reading section?",
      options:[
        {t:"About 550 characters", ok:true, why:"The official guide gives about 550 characters for comprehension of long passages."},
        {t:"About 150–200 characters", why:"The short passages have about 150–200 characters."},
        {t:"About 350 characters", why:"The mid-size passages have about 350 characters."},
        {t:"About 2,000 characters", why:"2,000 characters is far too long for N3. The longest N3 text, the one for information retrieval, has about 600."}
      ]
    },
    {
      id:"e3u12-q02",
      lesson:"e3u12-l1",
      level:1,
      q:"In a [尾括型]{びかつがた} essay, where is the writer’s main point?",
      options:[
        {t:"At the end", ok:true, why:"[尾]{び} means “tail”. The point comes last, as in many essays and JLPT passages."},
        {t:"At the start", why:"An essay with the point at the start is [頭括型]{とうかつがた} ([頭]{とう} means “head”)."},
        {t:"At the start and again at the end", why:"An essay with the point in both places is [双括型]{そうかつがた} ([双]{そう} means “both”)."},
        {t:"In the title only", why:"The names of these shapes don’t say anything about the title. In [尾括型]{びかつがた}, the point is in the last part of the text."}
      ]
    },
    {
      id:"e3u12-q03",
      lesson:"e3u12-l7",
      level:2,
      q:"An essay says: 「たしかに、オンラインの[授業]{じゅぎょう}は[便利]{べんり}だ。しかし、友だちと話す時間が少なくなってしまう。」 What does the writer mainly want to stress?",
      options:[
        {
          t:"That students talk less with friends",
          ok:true,
          why:"With たしかに, the writer agrees that online classes are convenient. After しかし comes what they want to stress: students have less time to talk with friends."
        },
        {t:"That online classes are very convenient", why:"The writer agrees with this in the たしかに part, but then moves on."},
        {t:"That friends prefer online classes", why:"The text doesn’t say what friends prefer."},
        {t:"That classes should be shorter", why:"The writer doesn’t mention how long classes should be."}
      ]
    },
    {
      id:"e3u12-q04",
      lesson:"e3u12-l1",
      level:2,
      q:"Which sentence reports someone else’s view rather than giving the writer’s own?",
      options:[
        {t:"毎日歩くと、よく[眠]{ねむ}れると言われている。", ok:true, why:"〜と言われている (it is said) reports a common view. The writer may not share it."},
        {t:"毎日少しずつ歩くべきだ。", why:"With 〜べきだ, the writer gives their own view of what people should do."},
        {t:"大切なのは、[無理]{むり}をしないことだ。", why:"With 大切なのは〜だ, the writer names their key point."},
        {t:"歩くことは、だれにでもできる運動なのではないだろうか。", why:"With 〜のではないだろうか, the writer gives their own view softly."}
      ]
    },
    {
      id:"e3u12-q05",
      lesson:"e3u12-l7",
      level:1,
      q:"Which connector usually introduces a restatement, which is often the writer’s point?",
      options:[
        {t:"つまり", ok:true, why:"つまり says the same thing again in other words, and that’s often where you find the writer’s point."},
        {t:"たとえば", why:"たとえば introduces an example."},
        {t:"また", why:"また adds another point of the same kind."},
        {t:"ただし", why:"ただし adds an exception or a condition."}
      ]
    },
    {
      id:"e3u12-q06",
      lesson:"e3u12-l7",
      level:2,
      q:"「[最近]{さいきん}、駅の近くに新しい[公園]{こうえん}ができた。そこは、夜でも明るくて[安全]{あんぜん}だ。」 What does そこ refer to?",
      options:[
        {
          t:"The new park",
          ok:true,
          why:"Pointing words usually refer to something just before them. そこ (there) points to 新しい[公園]{こうえん}."
        },
        {t:"The station", why:"駅 is only part of the description 駅の近くに. The park is the place that’s bright at night."},
        {t:"The night", why:"そこ points to a place, and the night is a time."},
        {t:"The writer’s home", why:"The text doesn’t mention the writer’s home."}
      ]
    },
    {
      id:"e3u12-q07",
      lesson:"e3u12-l7",
      level:3,
      q:"In the essay 「[一人]{ひとり}の時間」, Cheska chooses “Eating alone is better than eating with colleagues” as the writer’s point. What went wrong?",
      options:[
        {
          t:"She stopped before the real point in paragraph 3",
          ok:true,
          why:"Paragraph 3 says that both have good points and you can choose. The essay is [尾括型]{びかつがた}. With もちろん, the writer admits the good side of eating with colleagues, and 大切なのは… gives the real point."
        },
        {
          t:"Nothing: paragraph 2 lists only good points of eating alone",
          why:"Paragraph 2 does only list good points of eating alone. But the essay’s point comes at the end and includes both sides."
        },
        {t:"She misread 〜そうだ as the writer’s view", why:"〜そうだ is in the first sentence, which is about a trend. Cheska’s answer comes from paragraph 2."},
        {
          t:"She confused [一人]{ひとり} with [二人]{ふたり}",
          why:"Cheska understood that it’s about eating alone, and the essay does discuss that. The problem is which paragraph she relied on."
        }
      ]
    },
    {
      id:"e3u12-q08",
      lesson:"e3u12-l7",
      level:2,
      q:"A text about [打]{う}ち水 (sprinkling water to cool the street) says not to do it at midday. Why is that?",
      options:[
        {
          t:"The water evaporates fast, and it feels more humid",
          ok:true,
          why:"The sun is strong at midday, so the water evaporates right away, and the air can feel even more humid (かえってむし[暑]{あつ}く[感]{かん}じる)."
        },
        {t:"The water gets too hot in the midday sun", why:"The reason has nothing to do with how warm the water gets."},
        {t:"Stores are busy, and the water gets in the way", why:"Stores aren’t the problem. At midday, the water evaporates too fast."},
        {t:"It wastes too much water on a hot day", why:"The reason is different. It’s about evaporation and humidity, not about wasting water."}
      ]
    },
    {
      id:"e3u12-q09",
      lesson:"e3u12-l1",
      level:3,
      q:"A question asks for the writer’s point. One option copies a sentence from the text exactly, but it is the view the writer says they **used to** hold. Why is it wrong?",
      options:[
        {
          t:"It is a view the writer has given up",
          ok:true,
          why:"The words are the same, but the writer’s point is their view now. When an option copies the text, check whose view it is and when they held it."
        },
        {t:"Options that copy the text are always wrong", why:"A correct option can repeat the text too. Check whose view it is, and when they held it."},
        {t:"It is too long", why:"The length of an option doesn’t matter. Look at what it means."},
        {t:"Old views are never mentioned in essays", why:"Essays often mention an old view. The writer starts from it and then moves away from it."}
      ]
    },
    {
      id:"e3u12-q10",
      lesson:"e3u12-l2",
      level:1,
      q:"What does 〜のみ mean in 「会員のみ」?",
      options:[
        {t:"Members only", ok:true, why:"〜のみ is a written word for “only”, so 会員のみ means “members only”."},
        {t:"Members first", why:"“First” would be [優先]{ゆうせん} or 先着. のみ limits who can join."},
        {t:"Members free", why:"For “free”, the notice would say [無料]{むりょう}."},
        {t:"No members", why:"のみ means “only”, so members are the ones who can join."}
      ]
    },
    {
      id:"e3u12-q11",
      lesson:"e3u12-l2",
      level:2,
      q:"Dewi is studying Japanese and wants a free class on a Saturday afternoon. Using the community center brochure, which one?",
      options:[
        {t:"④ 日本語で話そう", ok:true, why:"The class is on Saturday, 14:00–15:30, and it’s [無料]{むりょう}. The のみ note says that it’s only for people studying Japanese, and Dewi is."},
        {t:"① はじめての料理教室", why:"① is on Saturday morning and costs 3,000 yen."},
        {t:"③ 写真の[撮]{と}り方[入門]{にゅうもん}", why:"③ is on Sunday and costs 2,000 yen."},
        {t:"② やさしいヨガ", why:"② is on Wednesday and costs 2,400 yen."}
      ]
    },
    {
      id:"e3u12-q12",
      lesson:"e3u12-l2",
      level:2,
      q:"A brochure says 「1[回]{かい} 800円・[全]{ぜん}5[回]{かい}」. You join all five sessions. How much do you pay?",
      options:[
        {t:"4,000 yen", ok:true, why:"1[回]{かい} means “per session”, so it’s 800 × 5 = 4,000 yen."},
        {t:"800 yen", why:"800 yen is the price of one session (1[回]{かい}). You’re joining five ([全]{ぜん}5[回]{かい})."},
        {t:"160 yen", why:"You divided, but you need to multiply. 1[回]{かい} 800円 is the price of each session."},
        {t:"3,200 yen", why:"You’ve counted four sessions. [全]{ぜん}5[回]{かい} means five sessions in all: 800 × 5."}
      ]
    },
    {
      id:"e3u12-q13",
      lesson:"e3u12-l8",
      level:1,
      q:"In a work email, what does 「お[手数]{てすう}ですが」 usually signal?",
      options:[
        {t:"A request is coming", ok:true, why:"With お[手数]{てすう}ですが, the writer apologizes for the trouble before asking for something: “Sorry to trouble you, but…”"},
        {t:"Thanks for something already done", why:"To say thanks, the writer would use ありがとうございました or お世話になりました."},
        {t:"The end of the email", why:"At the end of an email, you usually see よろしくお[願]{ねが}いいたします."},
        {t:"An apology for a mistake", why:"To apologize for a mistake, the writer would use [申]{もう}し[訳]{わけ}ありません. お[手数]{てすう}ですが prepares a request."}
      ]
    },
    {
      id:"e3u12-q14",
      lesson:"e3u12-l8",
      level:2,
      q:"In Hiroyuki-san’s email, what does 「なお、昼食は[各自]{かくじ}でご用意ください。」 tell the new employees?",
      options:[
        {
          t:"Each person should arrange their own lunch",
          ok:true,
          why:"なお adds a piece of information, [各自]{かくじ}で means “each person”, and ご用意ください asks them to prepare it."
        },
        {t:"Lunch will be provided for everyone", why:"The email says the opposite. Each person ([各自]{かくじ}) arranges their own lunch."},
        {t:"There is no lunch break", why:"There’s a lunch break, because the new times include it (昼休みを[含]{ふく}みます)."},
        {t:"They must tell Hiroyuki-san what they want for lunch", why:"The email doesn’t ask for lunch orders. Everyone prepares their own."}
      ]
    },
    {
      id:"e3u12-q15",
      lesson:"e3u12-l8",
      level:3,
      q:"Rodrigo reads an email that ends: 「ご[確認]{かくにん}のうえ、10日までにご[返信]{へんしん}いただけますでしょうか。」 What should he do?",
      options:[
        {
          t:"Check the content, then reply by the 10th",
          ok:true,
          why:"ご[確認]{かくにん}のうえ means “after checking”. With ご[返信]{へんしん}いただけますでしょうか, the writer politely asks for a reply by the 10th (までに)."
        },
        {t:"Wait until the 10th, then reply", why:"までに means “by”, so the 10th is a deadline. He can reply any time before it."},
        {t:"Only check it; no reply is needed", why:"ご[返信]{へんしん} means a reply, and the writer asks him for one."},
        {t:"Come to the office on the 10th", why:"The email doesn’t ask him to come in. It only asks for a reply."}
      ]
    },
    {
      id:"e3u12-q16",
      lesson:"e3u12-l8",
      level:2,
      q:"In a story, a boy gives Yến his umbrella in the rain and says 「ぼくの学校、すぐそこなので。走れば[大丈夫]{だいじょうぶ}です」. Why is it OK for him to go on without it?",
      options:[
        {t:"His school is very close", ok:true, why:"He says ぼくの学校、すぐそこなので. His school is so close that he can run there without an umbrella."},
        {t:"He has another umbrella at school", why:"The boy doesn’t say that. He says that the school is close."},
        {t:"The rain is about to stop", why:"It’s been raining since the morning, and the story doesn’t say that it’ll stop."},
        {t:"He is late for a train", why:"He’s going to school on foot, so he doesn’t have to catch a train."}
      ]
    },
    {
      id:"e3u12-q17",
      lesson:"e3u12-l8",
      level:2,
      q:"「行けないことはない。」 What does the speaker mean?",
      options:[
        {
          t:"I could go, but I don’t really want to",
          ok:true,
          why:"〜ないことはない is a double negative. It’s not that the speaker can’t go, so they can, but they have some doubts."
        },
        {t:"I can’t go, however much I want to", why:"The two negatives cancel each other out. 行けない + ことはない means that it’s possible to go."},
        {t:"I must go, whether I want to or not", why:"“Must” would be 行かなければならない."},
        {t:"I have already been, so I won’t go", why:"The sentence isn’t about the past. 行けない is a present potential form."}
      ]
    },
    {
      id:"e3u12-q18",
      lesson:"e3u12-l8",
      level:3,
      q:"A notice says 「高い[薬]{くすり}がよく[効]{き}くとは[限]{かぎ}りません。」 Which reading is right?",
      options:[
        {
          t:"Expensive medicine doesn’t always work better",
          ok:true,
          why:"〜とは[限]{かぎ}らない means “not necessarily”. It limits the claim, but it doesn’t turn it into the opposite."
        },
        {t:"Expensive medicine never works", why:"“Never” is too strong. 〜とは[限]{かぎ}らない means “not always”."},
        {t:"Expensive medicine always works better than cheap medicine", why:"The notice says that this idea isn’t always true."},
        {t:"You must not buy expensive medicine", why:"The notice doesn’t forbid anything. It’s about whether a higher price means better medicine."}
      ]
    },
    {
      id:"e3u12-q19",
      lesson:"e3u12-l3",
      level:1,
      q:"What does listening for gist mean?",
      options:[
        {
          t:"Listening for the big picture",
          ok:true,
          why:"The gist is the overall idea (who, about what, and what they think or decide), not one detail."
        },
        {t:"Catching every word", why:"Nobody catches every word, even in their first language. The gist is the main idea."},
        {t:"Listening only for numbers and dates", why:"Numbers and dates are details. The gist is the overall picture."},
        {t:"Repeating what you hear", why:"Repeating what you hear is called shadowing."}
      ]
    },
    {
      id:"e3u12-q20",
      lesson:"e3u12-l3",
      level:1,
      q:"In the JLPT N3, which listening item type gives you the question before the conversation, for one key point such as a reason?",
      options:[
        {t:"ポイント[理解]{りかい} (comprehension of key points)", ok:true, why:"You hear the question first, so you can listen for the one point that it asks about."},
        {
          t:"[概要]{がいよう}[理解]{りかい} (comprehension of general outline)",
          why:"[概要]{がいよう}[理解]{りかい} asks about the speaker’s idea from the whole talk, not one point."
        },
        {t:"[即時]{そくじ}[応答]{おうとう} (quick response)", why:"[即時]{そくじ}[応答]{おうとう} asks for a reply to a short remark."},
        {t:"発話[表現]{ひょうげん} (verbal expressions)", why:"発話[表現]{ひょうげん} asks what to say in a situation shown in a picture."}
      ]
    },
    {
      id:"e3u12-q21",
      lesson:"e3u12-l3",
      level:2,
      q:"In a conversation you hear: 「[実]{じつ}は、来月から[大阪]{おおさか}で[働]{はたら}くことになったんです。」 What does [実]{じつ}は signal?",
      options:[
        {
          t:"The real situation or reason is coming",
          ok:true,
          why:"[実]{じつ}は (actually, in fact) introduces something new and true, often the real reason."
        },
        {t:"A joke", why:"[実]{じつ}は doesn’t tell you that a joke is coming. It introduces a fact."},
        {t:"A change back to an earlier idea", why:"For a change back to an earlier idea, the speaker would say やっぱり."},
        {t:"An example", why:"To give an example, the speaker would say たとえば."}
      ]
    },
    {
      id:"e3u12-q22",
      lesson:"e3u12-l3",
      level:3,
      q:"「じゃあ、3時に駅で。……あ、やっぱり、雨が[降]{ふ}りそうだから、駅の中のカフェにしよう。」 Where will they meet?",
      options:[
        {t:"At the café inside the station", ok:true, why:"やっぱり changes the plan. It looks like rain, so they’ll meet in the station café."},
        {t:"At the station entrance", why:"They first planned to meet at the station (3時に駅で), but やっぱり changed that."},
        {t:"At a café outside the station", why:"駅の中の means “inside the station”."},
        {t:"They don’t decide", why:"With 〜にしよう, the speaker does decide: let’s make it the café."}
      ]
    },
    {
      id:"e3u12-q23",
      lesson:"e3u12-l3",
      level:2,
      q:"Why do JLPT-style conversations often mention a plan that is later dropped?",
      options:[
        {
          t:"To test whether you catch the final plan",
          ok:true,
          why:"In real life, plans change. These items test whether you can catch what’s needed and what the person will do next."
        },
        {t:"To make the recordings longer", why:"The changes are there to test your understanding, not to fill time."},
        {t:"Because the speakers made mistakes", why:"The speakers didn’t make mistakes. The changes are a planned part of the conversation."},
        {t:"So that the first option is always the answer", why:"The first idea is often changed, so be careful with the first option that you hear."}
      ]
    },
    {
      id:"e3u12-q24",
      lesson:"e3u12-l9",
      level:2,
      q:"A man hears that a woman is moving out of her apartment and says: 「今のアパート、駅から近くて[便利]{べんり}だって言ってたのに。」 Why is he surprised?",
      options:[
        {t:"She had said her apartment was convenient", ok:true, why:"He says 駅から近くて[便利]{べんり}だって言ってたのに. She told him that it was convenient, so he wonders why she’s moving."},
        {t:"She had just bought her apartment", why:"They don’t mention buying an apartment."},
        {t:"She had said she would never leave the town", why:"She didn’t say anything like that in the conversation."},
        {t:"Her company had told her to stay", why:"His words say nothing about her company. They are about what she had told him about her apartment."}
      ]
    },
    {
      id:"e3u12-q25",
      lesson:"e3u12-l9",
      level:2,
      q:"In a monologue, where is the speaker’s main point most often found?",
      options:[
        {t:"Near the end, after それで, だから or つまり", ok:true, why:"Many speakers first describe an old habit or a common view. Then they turn away from it and give their conclusion."},
        {t:"In the first sentence", why:"The first sentence often only introduces the topic, sometimes as a question."},
        {t:"In the fillers", why:"Fillers don’t carry any content."},
        {t:"In the middle, in the example", why:"An example supports the main point, but it’s rarely the point itself."}
      ]
    },
    {
      id:"e3u12-q26",
      lesson:"e3u12-l9",
      level:3,
      q:"Cheska takes these notes: 「金曜 → ✗ 土曜 10時 ✓」. What did the speakers decide?",
      options:[
        {
          t:"Saturday at 10, not Friday",
          ok:true,
          why:"The arrow shows a change, the cross rules out Friday, and the check mark shows the final decision."
        },
        {t:"Friday at 10", why:"Cheska put a ✗ next to the arrow, so Friday was ruled out."},
        {t:"Either Friday or Saturday", why:"The ✓ marks only one final choice, Saturday."},
        {t:"Saturday, time not decided", why:"Cheska wrote 10時 next to Saturday, with the check mark."}
      ]
    },
    {
      id:"e3u12-q27",
      lesson:"e3u12-l9",
      level:1,
      q:"How long is the JLPT N3 Listening section?",
      options:[
        {t:"40 minutes", ok:true, why:"The section takes 40 minutes, but the time can vary slightly with the length of the recordings."},
        {t:"30 minutes", why:"The N3 Vocabulary section takes 30 minutes."},
        {t:"35 minutes", why:"The N4 Listening section takes 35 minutes."},
        {t:"50 minutes", why:"The N2 Listening section takes 50 minutes."}
      ]
    },
    {
      id:"e3u12-q28",
      lesson:"e3u12-l4",
      level:1,
      q:"What is a filler such as えーと or あのう?",
      options:[
        {
          t:"A sound that fills a pause",
          ok:true,
          why:"A filler has no content. It fills a pause while the speaker thinks or hesitates, and it can also sound polite. The content comes after it."
        },
        {t:"A polite word that means “yes”", why:"For “yes”, people say はい or ええ. えーと doesn’t mean anything on its own."},
        {t:"A casual contraction", why:"A contraction shortens a real grammar form, such as 〜ている → 〜てる. A filler only fills a pause."},
        {t:"A rude word to avoid", why:"People use fillers in all kinds of speech, and in polite speech too."}
      ]
    },
    {
      id:"e3u12-q29",
      lesson:"e3u12-l4",
      level:2,
      q:"A customer says 「はい、はい」 many times while a salesclerk explains a plan. What does that show?",
      options:[
        {
          t:"That the customer is following, not necessarily agreeing",
          ok:true,
          why:"With はい、はい, the customer shows that they’re listening. This is called aizuchi. You’ll only know if they agree from what they say next."
        },
        {t:"That the customer agrees to buy the plan", why:"Aizuchi don’t mean “yes, I’ll buy it”. Wait for the customer’s real answer."},
        {t:"That the customer is angry", why:"As aizuchi, はい is neutral and polite."},
        {t:"That the customer wants the salesclerk to stop", why:"To stop the salesclerk, the customer would need words like もう[結構]{けっこう}です."}
      ]
    },
    {
      id:"e3u12-q30",
      lesson:"e3u12-l10",
      level:1,
      q:"What is the full form of 「[調]{しら}べとく」?",
      options:[
        {t:"[調]{しら}べておく", ok:true, why:"〜とく is the casual form of 〜ておく, which means to do something in advance."},
        {t:"[調]{しら}べてしまう", why:"〜てしまう becomes 〜ちゃう: [調]{しら}べちゃう."},
        {t:"[調]{しら}べている", why:"〜ている becomes 〜てる: [調]{しら}べてる."},
        {t:"[調]{しら}べなければ", why:"〜なければ becomes 〜なきゃ: [調]{しら}べなきゃ."}
      ]
    },
    {
      id:"e3u12-q31",
      lesson:"e3u12-l10",
      level:2,
      q:"A friend says 「[明日]{あした}、何時だったっけ？」 What is she doing?",
      options:[
        {t:"Checking something she forgot", ok:true, why:"With 〜っけ, you ask someone to confirm something that you knew but can’t remember."},
        {t:"Telling you what time it is", why:"The sentence ends in っけ and ？, so she’s asking you something."},
        {t:"Complaining that it is late", why:"〜っけ doesn’t show a complaint. She’s checking something that she can’t remember."},
        {t:"Asking what time it is now", why:"だった refers to something that you’ve already arranged, not to the time now."}
      ]
    },
    {
      id:"e3u12-q32",
      lesson:"e3u12-l4",
      level:2,
      q:"You invite a colleague to dinner. She says 「すみません、その日はちょっと用事があって……。」 What is the best reply?",
      options:[
        {t:"「そうですか。じゃあ、また今度。」", ok:true, why:"If someone leaves a reason unfinished, it usually means no. This reply accepts it kindly."},
        {t:"「よかったです。何時にしましょうか。」", why:"With this reply, you’d treat her answer as a yes. But ちょっと用事があって…… is a polite refusal."},
        {t:"「どんな用事ですか。」", why:"If you ask for details, you put her on the spot. The unfinished reason is enough."},
        {t:"「ちょっとなら[大丈夫]{だいじょうぶ}ですね。」", why:"ちょっと makes the refusal softer here. It doesn’t mean that she has a little time."}
      ]
    },
    {
      id:"e3u12-q33",
      lesson:"e3u12-l10",
      level:1,
      q:"What is shadowing?",
      options:[
        {t:"Repeating a recording aloud, just behind it", ok:true, why:"You follow the voice like a shadow, copying its sounds and rhythm."},
        {t:"Reading a text silently many times", why:"Reading a text again and again is rereading. In shadowing, you speak along with a recording."},
        {t:"Writing down everything you hear in a recording", why:"Writing down what you hear is called dictation."},
        {t:"Listening while asleep", why:"You have to pay attention and speak when you shadow, so you can’t do it asleep."}
      ]
    },
    {
      id:"e3u12-q34",
      lesson:"e3u12-l10",
      level:3,
      q:"Rodrigo tries to shadow a fast news clip with no script and can’t keep up. What is the best advice?",
      options:[
        {
          t:"Use an easier clip with a script",
          ok:true,
          why:"Shadowing works best if the material is a little easy for you and you already understand it. It also helps to read along first."
        },
        {t:"Keep trying the same clip for an hour", why:"Mumbling along for a long time doesn’t help. Rodrigo should make the task easier instead."},
        {t:"Give up: shadowing doesn’t work", why:"Shadowing needs suitable material. The clip is the problem here, not the method."},
        {t:"Shadow it at double speed", why:"A faster clip would be even harder. He could slow it down or choose easier audio."}
      ]
    },
    {
      id:"e3u12-q35",
      lesson:"e3u12-l10",
      level:2,
      q:"Which claim about the research on shadowing is fair?",
      options:[
        {
          t:"It is promising, but the evidence has limits",
          ok:true,
          why:"Studies are promising for listening and fluency, but the effect on individual sounds is unclear. The 2024 review and the 2025 study both describe it this way."
        },
        {t:"It is proven to give native-like pronunciation", why:"No study shows that, and the evidence on individual sounds is inconclusive."},
        {t:"It works only for children", why:"Some studies are with adults, such as the university students in the 2025 study."},
        {t:"Research shows it harms listening", why:"The studies suggest that shadowing helps listening, with some limits."}
      ]
    },
    {
      id:"e3u12-q36",
      lesson:"e3u12-l10",
      level:2,
      q:"「わかんない」 is a casual form of which phrase?",
      options:[
        {t:"わからない", ok:true, why:"In fast casual speech, ら becomes ん before な: わからない → わかんない."},
        {t:"わかった", why:"わかった is the plain past, “I understood”. But わかんない is negative."},
        {t:"わかります", why:"わかります is polite and means “I understand”. But わかんない is negative."},
        {t:"わけない", why:"わけない is a different expression. わかんない comes from わからない."}
      ]
    },
    {
      id:"e3u12-q37",
      lesson:"e3u12-l5",
      level:1,
      q:"What is the total passing score for the JLPT N3?",
      options:[
        {t:"95 out of 180", ok:true, why:"A total of 95 is enough, but you also need at least 19 in each scoring section."},
        {t:"90 out of 180", why:"For N4, the passing score is 90."},
        {t:"80 out of 180", why:"For N5, the passing score is 80."},
        {t:"100 out of 180", why:"You don’t need 100. The N3 passing score is 95."}
      ]
    },
    {
      id:"e3u12-q38",
      lesson:"e3u12-l5",
      level:1,
      q:"How many scoring sections does the N3 have?",
      options:[
        {t:"Three, each 0–60: Language Knowledge, Reading, Listening", ok:true, why:"At N3, Reading has its own score, so there are three sections."},
        {t:"Two: Language Knowledge・Reading (0–120) and Listening (0–60)", why:"N4 and N5 are scored in this way."},
        {t:"Four: Vocabulary, Grammar, Reading and Listening", why:"At N3, Vocabulary and Grammar are scored together."},
        {t:"One: the total score only, with no sections", why:"Each section has a minimum score, so the sections are scored separately."}
      ]
    },
    {
      id:"e3u12-q39",
      lesson:"e3u12-l5",
      level:3,
      q:"Cheska passes the N3 with a total of 106. What CEFR level does her score report show for reference?",
      options:[
        {t:"B1", ok:true, why:"For N3, the report shows B1 if the total is 104 or more."},
        {t:"A2", why:"For N3, the report shows A2 for totals of 95–103."},
        {t:"B2", why:"The report never shows B2 for N3. If you pass N3, it shows A2 or B1."},
        {
          t:"No CEFR level: it is only for N1 and N2",
          why:"Since the December 2025 test, score reports for passes at every level show a CEFR level for reference."
        }
      ]
    },
    {
      id:"e3u12-q40",
      lesson:"e3u12-l12",
      level:2,
      q:"What does NHKやさしいことばニュース (NEWS WEB EASY) offer?",
      options:[
        {
          t:"Free news in easy Japanese",
          ok:true,
          why:"The site is for foreign residents and children, and it doesn’t ask you to log in. Since NHK ONE began in 2025, it also shows a confirmation screen."
        },
        {t:"A paid course for the JLPT", why:"This is a free news site. It isn’t a course for a test."},
        {t:"Regular news with no furigana", why:"You’d find that on a regular news site. This one rewrites the news in easy Japanese."},
        {t:"Only video, with no text", why:"The site has news texts, and reviews say that it also has audio and furigana."}
      ]
    },
    {
      id:"e3u12-q41",
      lesson:"e3u12-l12",
      level:2,
      q:"A news sentence reads 「[警察]{けいさつ}によると、けがをした人はいないということです。」 Which part shows the source?",
      options:[
        {t:"[警察]{けいさつ}によると", ok:true, why:"〜によると tells you where the information comes from, and here it’s the police."},
        {t:"けがをした人は", why:"けがをした人は is the topic of the report. It doesn’t tell you the source."},
        {t:"いない", why:"いない gives the fact itself: nobody was hurt."},
        {t:"ということです", why:"ということです shows that the information is reported, but 〜によると names the source."}
      ]
    },
    {
      id:"e3u12-q42",
      lesson:"e3u12-l12",
      level:1,
      q:"What is extensive reading (多読)?",
      options:[
        {t:"Reading many easy texts, for meaning and pleasure", ok:true, why:"In extensive reading, you read a lot of easy books and don’t stop for every word."},
        {t:"Reading one hard text slowly, word by word", why:"Reading slowly, word by word, is intensive reading."},
        {t:"Reading aloud along with a recording", why:"If you read aloud with a recording, you’re reading along or almost shadowing."},
        {t:"Reading only the official JLPT sample questions", why:"Sample questions show you the formats. For extensive reading, you need to read a lot."}
      ]
    },
    {
      id:"e3u12-q43",
      lesson:"e3u12-l12",
      level:2,
      q:"Which is true of the free graded readers from NPO多言語多読 (Tadoku)?",
      options:[
        {
          t:"You can read them online or as PDFs",
          ok:true,
          why:"You can read them online or download them, and some have audio. Before you share or copy one, check the notice in that book."
        },
        {t:"You must buy a membership to read them", why:"The free books don’t cost anything, so you don’t have to buy a membership."},
        {t:"They exist only at N1 level", why:"The books begin at the starter level, and many of them are easy."},
        {t:"They are only sold as printed books in stores", why:"You can find the free books on the website and read them online or download them as PDFs."}
      ]
    },
    {
      id:"e3u12-q44",
      lesson:"e3u12-l5",
      level:3,
      q:"Dewi passed N3 and wants to study at a Japanese university and write reports there next year. What is a sensible next step?",
      options:[
        {
          t:"Start studying academic Japanese, such as report style, and keep reviewing",
          ok:true,
          why:"Academic Japanese suits people at about N3–N2, and it includes the styles used in reports. With daily review and reading, she’ll also keep what she’s learned."
        },
        {
          t:"Wait until she passes N1 before any academic Japanese",
          why:"She doesn’t need N1 for this. Academic Japanese suits people at roughly N3–N2, and it’s a register, not a JLPT level."
        },
        {t:"Stop reviewing kanji, since she passed N3", why:"Spaced review helps her to keep what she’s learned. If she stops, she’ll slowly forget it."},
        {t:"Only take practice tests", why:"Practice tests show her the formats, but they don’t teach her to write reports."}
      ]
    },
    {
      id:"e3u12-q45",
      lesson:"e3u12-l5",
      level:2,
      q:"How long is the N3 Language Knowledge (Grammar)・Reading section?",
      options:[
        {t:"70 minutes", ok:true, why:"The section has the grammar items and all four types of reading items."},
        {t:"30 minutes", why:"The Vocabulary section takes 30 minutes."},
        {t:"55 minutes", why:"The N4 Grammar・Reading section takes 55 minutes."},
        {t:"105 minutes", why:"At N2, Language Knowledge and Reading are one section, and it takes 105 minutes."}
      ]
    },
    {
      id:"e3u12-q46",
      lesson:"e3u12-l6",
      level:2,
      q:"Ms. Fujiwara will look at Rodrigo’s drawings. Which request should his email use?",
      options:[
        {t:"ぜひご[覧]{らん}ください。", ok:true, why:"ご[覧]{らん}になる is respectful, so it’s for the other person’s looking. To make a request, use ご[覧]{らん}ください."},
        {
          t:"ぜひ[拝見]{はいけん}してください。",
          why:"[拝見]{はいけん}する is humble, so it’s for your own looking. Asking her to [拝見]{はいけん}する lowers her, though a back-translation would look fine."
        },
        {
          t:"ぜひ[拝見]{はいけん}になってください。",
          why:"This form doesn’t exist. 〜になる is a respectful pattern, but you can’t add it to the humble [拝見]{はいけん}. The respectful verb is ご[覧]{らん}になる."
        },
        {t:"ぜひ見てくれ。", why:"見てくれ is a blunt, casual command. You’d only say it to close friends or juniors, never in a business email."}
      ]
    },
    {
      id:"e3u12-q47",
      lesson:"e3u12-l6",
      level:2,
      q:"A translation app turns 「[平川]{ひらかわ}さんから電話がありました。」 into “Mr. Hirakawa called.” The caller was Aoi Hirakawa (平川 is her family name). What went wrong?",
      options:[
        {
          t:"さん shows no gender, so the app guessed “Mr.”",
          ok:true,
          why:"People use さん for men and women. English needs “Mr.” or “Ms.”, so the app had to guess."
        },
        {
          t:"The app read the name [平川]{ひらかわ} with the wrong sounds",
          why:"“Hirakawa” is the right reading here. The app’s mistake is the gender that it added."
        },
        {t:"から means “to”, so Aoi was the one called", why:"から tells you who the call came from. Hirakawa-san was the one who called."},
        {t:"電話がありました means “there is a phone”", why:"電話がありました means that a call came, so someone called."}
      ]
    },
    {
      id:"e3u12-q48",
      lesson:"e3u12-l6",
      level:2,
      q:"At a convenience store, the clerk asks 「[袋]{ふくろ}はご[利用]{りよう}ですか。」 Cheska answers 「[結構]{けっこう}です。」 What has she said?",
      options:[
        {t:"No, thank you", ok:true, why:"When someone offers you something, [結構]{けっこう}です is a polite no. She doesn’t want a bag."},
        {
          t:"Yes, that would be fine",
          why:"[結構]{けっこう}です can mean “that’s fine”, but as an answer to an offer, it’s a polite no. The meaning depends on the situation, so tools often get it wrong."
        },
        {t:"A large one, please", why:"Cheska doesn’t say anything about the size. With [結構]{けっこう}です, she says that she doesn’t want a bag."},
        {t:"She will decide after paying", why:"Cheska has already decided. [結構]{けっこう}です is a clear answer, and it means no bag."}
      ]
    },
    {
      id:"e3u12-q49",
      lesson:"e3u12-l6",
      level:1,
      q:"What can back-translation catch, and what can it miss?",
      options:[
        {
          t:"It catches a changed meaning, but misses politeness and keigo",
          ok:true,
          why:"Politeness and keigo disappear on the way back into English, so the level can be wrong and still come back looking fine."
        },
        {
          t:"It catches every error, as long as you use two different tools",
          why:"Even with two tools, a bad translation can come back looking good (Somers, 2005). You can only use it as a rough check of the meaning."
        },
        {
          t:"It catches keigo errors, but it can’t catch changes in meaning",
          why:"Back-translation can show you that the meaning has changed. But keigo gets lost in English, so you won’t see keigo errors."
        },
        {
          t:"It catches spelling mistakes only, not grammar or meaning",
          why:"Back-translation lets you compare meanings. You need a different check for spelling."
        }
      ]
    },
    {
      id:"e3u12-q50",
      lesson:"e3u12-l11",
      level:3,
      q:"Rodrigo asks a chatbot to correct his diary every day. He copies each correction and never reads the explanations. What’s the main risk?",
      options:[
        {
          t:"He may do well with the tool and worse without it",
          ok:true,
          why:"Rodrigo practices accepting corrections, but he doesn’t practice writing. It would help him to get hints and then fix the mistakes himself."
        },
        {
          t:"The chatbot may stop helping once it notices the copying",
          why:"Chatbots don’t stop helping because of that. Rodrigo should think about his own learning."
        },
        {
          t:"His diary entries will become too short to be useful",
          why:"The length of his diary isn’t the problem. If he copies, he never works out the corrections himself."
        },
        {
          t:"None, since corrected sentences are learned by reading them",
          why:"If you see a right answer once, you can’t always produce it yourself. So the routine starts with trying first."
        }
      ]
    },
    {
      id:"e3u12-q51",
      lesson:"e3u12-l11",
      level:2,
      q:"Which request to a chatbot keeps the thinking with the learner?",
      options:[
        {
          t:"“Tell me which sentences have mistakes, but don’t fix them.”",
          ok:true,
          why:"The tool points to the problems, and the learner fixes them. Fixing the mistakes yourself is the part you learn from."
        },
        {
          t:"“Rewrite my paragraph in natural, polite Japanese for me.”",
          why:"The tool does all the writing. The learner sees a good version but doesn’t practice anything."
        },
        {
          t:"“Translate my English email into polite business Japanese.”",
          why:"The tool writes the Japanese. That can help with the gist, but the learner hasn’t produced anything."
        },
        {
          t:"“Write five sentences about my weekend for me to learn by heart.”",
          why:"If learners memorize someone else’s sentences about their weekend, they never get to make their own."
        }
      ]
    },
    {
      id:"e3u12-q52",
      lesson:"e3u12-l11",
      level:3,
      q:"Cheska wants a chatbot to explain a letter from the city office. Her photo of it shows her name, address and residence card number. What should she do?",
      options:[
        {
          t:"Cover or crop her details, or type only the sentences she needs",
          ok:true,
          why:"Cheska gets her explanation, and the company doesn’t get her ID details."
        },
        {
          t:"Send the photo as it is, because chatbots delete images at once",
          why:"The service and its settings decide whether uploads are kept, reviewed or used for training. Don’t assume that they disappear."
        },
        {
          t:"Send it as it is, because the letter is about her and nobody else",
          why:"Cheska should protect her own ID details too. Japan’s privacy commission advised users to weigh the risk before they enter personal information."
        },
        {t:"Translate it into English first, then paste the whole letter", why:"The translation would still contain her name, address and card number."}
      ]
    },
    {
      id:"e3u12-q53",
      lesson:"e3u12-l11",
      level:2,
      q:"Cheska wants to ask Prof. Ōnishi what the professor did on the weekend. A chatbot suggests 「あなたは[週末]{しゅうまつ}、何をしましたか。」 What is the problem?",
      options:[
        {
          t:"あなた can sound rude to a teacher; use 先生 or no word",
          ok:true,
          why:"In Japanese, you use the person’s name and title, or you leave “you” out. For example: 先生は[週末]{しゅうまつ}、何をなさいましたか。"
        },
        {t:"[週末]{しゅうまつ} is too formal a word to use with a teacher", why:"[週末]{しゅうまつ} is an ordinary word that you can use with anyone. The problem is あなた."},
        {t:"The verb must be in plain form when you ask a teacher", why:"With a teacher, you need polite or respectful forms, so the plain form would be wrong."},
        {
          t:"Nothing: あなた is the most polite word for “you”",
          why:"あなた sounds distant, and it can sound rude to a teacher. You often see this mistake in translated sentences."
        }
      ]
    },
    {
      id:"e3u12-q54",
      lesson:"e3u12-l6",
      level:1,
      q:"Why can’t a translation box reliably choose the right politeness level?",
      options:[
        {
          t:"It sees only the sentence, not who will read it",
          ok:true,
          why:"The right level depends on who will read it (a friend, a landlord, a company), and the tool can’t see that."
        },
        {
          t:"Japanese has only one polite level for all readers",
          why:"Japanese has several levels: casual, です・ます and keigo. The tool’s problem is choosing between them."
        },
        {
          t:"Polite Japanese can’t be translated into English",
          why:"You can translate it, but most of the politeness disappears in English. That’s a different problem."
        },
        {
          t:"Translation tools only ever produce casual Japanese",
          why:"Tools can produce different levels, but they can’t know which one fits."
        }
      ]
    },
    {
      id:"e3u12-q55",
      lesson:"e3u12-l11",
      level:3,
      q:"Rodrigo practices ordering in a restaurant with a chatbot in voice mode. It understands everything he says. What can he conclude?",
      options:[
        {
          t:"Only that it understood him, not that his pronunciation was right",
          ok:true,
          why:"Speech recognition can understand you even if you make mistakes. Rodrigo can get better feedback by comparing himself with real recordings."
        },
        {
          t:"His pronunciation is now good enough for any Japanese listener",
          why:"A machine can understand him even if he doesn’t sound natural to people."
        },
        {
          t:"He no longer needs to compare himself with real recordings",
          why:"Rodrigo still gets the best feedback when he compares himself with real recordings, as in shadowing."
        },
        {
          t:"Voice mode corrects pronunciation, so any mistakes were fixed",
          why:"The chatbot understood him, but it didn’t correct him. Unless he asks, it may not mention his pronunciation at all."
        }
      ]
    },
    {
      id:"e3u12-q56",
      lesson:"e3u12-l1",
      level:1,
      q:"Which ending gives the writer’s own view in the softest way?",
      options:[
        {t:"〜のではないだろうか", ok:true, why:"〜のではないだろうか looks like a question, but in an essay it states the writer’s view gently."},
        {t:"〜と言われている", why:"〜と言われている reports what people in general say, not the writer’s own view."},
        {t:"〜べきだ", why:"〜べきだ does give the writer’s view, but it’s a strong one: “should”."},
        {t:"〜という人もいる", why:"〜という人もいる reports what some people say."}
      ]
    },
    {
      id:"e3u12-q57",
      lesson:"e3u12-l1",
      level:2,
      q:"「[祖母]{そぼ}が毎朝[通]{かよ}っている[近所]{きんじょ}のパン屋は、来月で店を[閉]{し}めるそうだ。」 What is the skeleton of this sentence?",
      options:[
        {
          t:"パン屋は…[閉]{し}めるそうだ (The bakery will close, I hear.)",
          ok:true,
          why:"The topic is パン屋は, and the main verb is at the end. Everything before パン屋 tells you which bakery it is."
        },
        {t:"[祖母]{そぼ}が…[通]{かよ}っている (My grandmother goes there.)", why:"These words only describe the bakery. They aren’t the main statement."},
        {t:"[祖母]{そぼ}は…[閉]{し}める (My grandmother will close it.)", why:"The grandmother isn’t closing the store. Her が goes with [通]{かよ}っている."},
        {t:"[近所]{きんじょ}の…パン屋 (A bakery nearby.)", why:"You’ve found only the topic. The skeleton needs the main verb too."}
      ]
    },
    {
      id:"e3u12-q58",
      lesson:"e3u12-l7",
      level:2,
      q:"「この[辞書]{じしょ}は[便利]{べんり}だ。（　）、少し重い。」 Which connector fits?",
      options:[
        {t:"ただ", ok:true, why:"ただ (but, only) adds a small drawback. The dictionary is handy, but a little heavy. ただし would add a rule or a condition instead."},
        {t:"たとえば", why:"たとえば introduces an example, but “heavy” isn’t an example of “handy”."},
        {t:"そのため", why:"そのため gives a result, but the dictionary isn’t heavy because it’s handy."},
        {t:"つまり", why:"つまり restates the same idea, but “heavy” is a different point."}
      ]
    },
    {
      id:"e3u12-q59",
      lesson:"e3u12-l2",
      level:1,
      q:"What does 「[要]{よう}[予約]{よやく}」 on a notice mean?",
      options:[
        {t:"You need to book", ok:true, why:"[要]{よう} means “needed”, so you need a booking."},
        {t:"No booking needed", why:"If you didn’t need a booking, the notice would say [予約]{よやく}[不要]{ふよう}."},
        {t:"Bookings are full", why:"If it were full, the notice would say [満員]{まんいん} or [定員]{ていいん}に[達]{たっ}しました."},
        {t:"Booking by phone only", why:"The notice doesn’t tell you how to book. It only says that you must."}
      ]
    },
    {
      id:"e3u12-q60",
      lesson:"e3u12-l2",
      level:2,
      q:"A notice says 「料金：[大人]{おとな}500円　中学生以下300円」. A father comes with his son, who is in junior high school. How much do they pay?",
      options:[
        {t:"800 yen", ok:true, why:"以下 includes the level that it names, so junior high school students pay 300 yen: 500 + 300 = 800."},
        {t:"1,000 yen", why:"The son pays the 中学生以下 price, not the adult price."},
        {t:"500 yen", why:"You’ve only counted the father. The son pays 300 yen too."},
        {t:"600 yen", why:"You’ve counted two children. The father pays 500 yen."}
      ]
    },
    {
      id:"e3u12-q61",
      lesson:"e3u12-l2",
      level:2,
      q:"In a brochure, where does the deciding information usually hide?",
      options:[
        {t:"In the notes marked ※", ok:true, why:"The table shows you which options are possible, and the notes (※, のみ, ただし) often decide between them."},
        {t:"In the title at the top", why:"The title names the brochure. It doesn’t give the conditions."},
        {t:"In the first line of text", why:"The first line usually tells you how to sign up. The conditions that decide are somewhere else."},
        {t:"In the pictures and photos", why:"Pictures rarely show the conditions that a question asks about."}
      ]
    },
    {
      id:"e3u12-q62",
      lesson:"e3u12-l3",
      level:2,
      q:"Before a listening item, you read the question 「男の人はどうして[遅]{おく}れましたか」. What are you listening for?",
      options:[
        {t:"A reason, which may come after [実]{じつ}は", ok:true, why:"どうして asks for a reason, and you often hear the real one after [実]{じつ}は or でも."},
        {t:"A time", why:"For a time, the question would use 何時."},
        {t:"A place", why:"For a place, the question would use どこ."},
        {t:"The man’s opinion of the meeting", why:"A question about the man’s opinion would be a gist question. This one asks どうして."}
      ]
    },
    {
      id:"e3u12-q63",
      lesson:"e3u12-l9",
      level:2,
      q:"A colleague says 「お先に[失礼]{しつれい}します。」 as she leaves. Which reply fits?",
      options:[
        {t:"お[疲]{つか}れさまでした。", ok:true, why:"You usually say this when a colleague leaves work before you."},
        {t:"いただきます。", why:"You say いただきます before you eat."},
        {t:"いらっしゃいませ。", why:"Store staff say いらっしゃいませ to welcome customers."},
        {t:"はい、[失礼]{しつれい}しました。", why:"With this reply, you’d repeat her words, and it would sound like an apology."}
      ]
    },
    {
      id:"e3u12-q64",
      lesson:"e3u12-l9",
      level:3,
      q:"In a quick-response item you hear 「この[資料]{しりょう}、コピーしておきましょうか。」 Which reply fits?",
      options:[
        {t:"あ、お[願]{ねが}いします。", ok:true, why:"The speaker offers to copy the documents, and this reply accepts the offer."},
        {t:"はい、コピーしておきました。", why:"This reply says that you’ve already copied them. But the speaker is offering to do it."},
        {t:"コピーしておいてあげます。", why:"With this reply, you’d offer to do it yourself. But the speaker is the one who’s offering."},
        {t:"コピーは[資料]{しりょう}です。", why:"This reply repeats words from the remark, but it doesn’t make sense here."}
      ]
    },
    {
      id:"e3u12-q65",
      lesson:"e3u12-l4",
      level:1,
      q:"Which filler points to something the speaker and listener both know (“you know”)?",
      options:[
        {t:"ほら", ok:true, why:"ほら、駅前の新しい店 means “you know, the new store by the station”."},
        {t:"えーと", why:"えーと shows that the speaker is thinking."},
        {t:"あのう", why:"あのう shows polite hesitation, often before a request."},
        {t:"まあ", why:"まあ makes an opinion softer, like “well, more or less”."}
      ]
    },
    {
      id:"e3u12-q66",
      lesson:"e3u12-l4",
      level:2,
      q:"A friend tells you a long story, and you say 「うん、うん」 many times. What do you show?",
      options:[
        {t:"That you are following", ok:true, why:"うん as aizuchi means “I’m listening”, not “I agree”."},
        {t:"That you agree with everything", why:"Aizuchi show that you’re paying attention. What you say next shows whether you agree."},
        {t:"That you want her to stop", why:"To stop her, you’d need different words, or silence."},
        {t:"That you didn’t understand", why:"If you didn’t understand, you’d say ん？ or え？ with a rising voice."}
      ]
    },
    {
      id:"e3u12-q67",
      lesson:"e3u12-l4",
      level:2,
      q:"A colleague asks you to work on Sunday. Which answer is the softest refusal?",
      options:[
        {t:"すみません、日曜日はちょっと……。", ok:true, why:"ちょっと in an unfinished sentence is the usual soft no."},
        {t:"日曜日は、いやです。", why:"With いや, you’d refuse in a strong, personal way."},
        {t:"いいえ、日曜日は[働]{はたら}きません。", why:"A plain いいえ to a request can sound cold."},
        {t:"はい、日曜日は[大丈夫]{だいじょうぶ}です。", why:"This answer says yes, so you’d have to work on Sunday."}
      ]
    },
    {
      id:"e3u12-q68",
      lesson:"e3u12-l6",
      level:2,
      q:"Why is it safer to write short, simple English before you use a translation tool?",
      options:[
        {t:"The tool has to guess less", ok:true, why:"If your sentences are short, with clear subjects and no idioms, the tool doesn’t have to guess so much."},
        {t:"Tools can’t translate long sentences at all", why:"Tools can translate long sentences, but they make more wrong guesses."},
        {t:"Japanese has no long sentences", why:"Japanese has long sentences too."},
        {t:"Short sentences are always more polite", why:"Short sentences aren’t always more polite. The length doesn’t decide that."}
      ]
    },
    {
      id:"e3u12-q69",
      lesson:"e3u12-l11",
      level:2,
      q:"A chatbot says: “The only reading of 生物 is せいぶつ.” What is the best next step?",
      options:[
        {t:"Look it up in a dictionary", ok:true, why:"A dictionary shows both せいぶつ and なまもの. When a chatbot says “only”, it’s a good idea to check."},
        {t:"Ask the chatbot “Are you sure?”", why:"Asking again doesn’t check anything. The chatbot may just repeat its answer or change it."},
        {t:"Accept it, because chatbots are trained on a lot of text", why:"Chatbots can make mistakes and still sound confident, so you have to check."},
        {t:"Ask a second chatbot and take the majority", why:"Two tools can make the same mistake. You need a dictionary to be sure."}
      ]
    },
    {
      id:"e3u12-q70",
      lesson:"e3u12-l12",
      level:1,
      q:"In an easy-news article, where are the main facts (who, what, where) usually found?",
      options:[
        {t:"In the headline and first sentence", ok:true, why:"News articles put the main facts first. Details and a comment come after that."},
        {t:"In the last sentence or two", why:"At the end, you usually find a comment or an extra detail."},
        {t:"Only in the photo caption under it", why:"You don’t need the photo caption for this, because the text itself gives the facts first."},
        {t:"In a comment from someone interviewed", why:"The comment comes later, after the facts."}
      ]
    },
    {
      id:"e3u12-q71",
      lesson:"e3u12-l12",
      level:2,
      q:"「図書館に来た小学生は「楽しいです」と話していました。」 What does this sentence give?",
      options:[
        {t:"A comment from a person", ok:true, why:"〜と話していました reports what someone said."},
        {t:"The source of the facts", why:"To name a source, the news uses 〜によると."},
        {t:"The writer’s opinion", why:"The news reports what other people say. It doesn’t give the writer’s own view."},
        {t:"A rule for readers", why:"The sentence doesn’t tell readers to do anything."}
      ]
    },
    {
      id:"e3u12-q72",
      lesson:"e3u12-l5",
      level:2,
      q:"Toby passes the N3 with a total of 98. What CEFR level does his score report show for reference?",
      options:[
        {t:"A2", ok:true, why:"For N3, the report shows A2 if the total is 95–103."},
        {t:"B1", why:"For B1 at N3, Toby would need 104 or more."},
        {t:"B2", why:"The report never shows B2 for N3."},
        {t:"None: he passed only just", why:"Even with a low passing score, the N3 report shows a CEFR level for reference."}
      ]
    }
  ]
});
