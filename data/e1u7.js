/* Academic Language · Academic Japanese Unit 7 (e1u7) · Writing reports and theses in Japanese */
ICA.addUnit({
  id:"e1u7", track:"e1", n:7, title:"Writing reports and theses in Japanese", icon:"✍️",
  blurb:"From the task to the finished file. The unit covers kinds of レポート, questions and claims, structure and outlines, paragraphs, quoting and reporting sources, reference lists, punctuation, full-width and half-width characters, and 原稿用紙 rules. It also covers how to write honestly when plagiarism rules and AI tools are involved.",
  goals:[
    "Tell a レポート from a 感想文, recognize explanatory, argumentative and reporting tasks, and turn a topic into a question (問い) and a claim (主張)",
    "Plan a report in 序論・本論・結論 with an outline, and write paragraphs with a 中心文, supporting sentences and a one-character indent",
    "Quote directly with 「」 and report indirectly with ～によると or ～と指摘している, choose reporting verbs and avoid 孫引き",
    "Write reference entries in a common Japanese pattern, order them by 五十音順 when asked, and use punctuation, numbers and full-width or half-width characters in a consistent way",
    "Follow the main 原稿用紙 rules, recognize 剽窃 in its Japanese forms, use AI and translation tools only as your course allows, and check a draft with a checklist"
  ],
  read:[
    {book:"koyobun", where:"Part Ⅰ「表記の原則」, item 4「数字の使い方」 and item 5「符号の使い方」(1)「句読点や括弧の使い方」", note:"The Japanese government’s 2022 guidance on official writing. It is not a rulebook for university reports, but it is the clearest official statement on 「、」 vs 「，」, brackets and full-width/half-width numbers. In Japanese."},
    {book:"owg", where:"Section 10.6 “Editing Focus: Paragraphs and Transitions” and Section 12.6 “Editing Focus: Integrating Sources and Quotations”", note:"Background reading in English on paragraphs and on fitting quotations into your writing. The ideas carry over; the Japanese forms are in the lessons."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e1u7-l1", title:"Reports, questions and claims", minutes:50,
   hook:{q:"A teacher at a Japanese university sets a 「[期末]{きまつ}レポート」 (end-of-term report). Which of these is the teacher most likely **not** looking for?", options:["A clear question, and an answer to it","Evidence from sources, with citations","Your impressions of the class (「[感想]{かんそう}」)","Writing in である style"], answer:2, reveal:"**Your impressions.** Japanese university writing guides repeat one sentence again and again: 「レポートは[感想文]{かんそうぶん}ではない」 (a report is not an impressions essay). At school, many students write [読書]{どくしょ}[感想文]{かんそうぶん} about books they read, so the first university report often slips into “I learned a lot and was moved”. A report instead answers a question with evidence and reasoning. That surprises Japanese first-year students too, so you are not the only one. This lesson shows what a report is, the main kinds, and how to turn a topic into a question and a claim."},
   goals:[
     "Explain how a レポート differs from a 感想文 and from a reflection sheet",
     "Recognize 説明型, 論証型 and 報告型 tasks from the wording of the assignment",
     "Read the conditions in a task: 字数, format, deadline and how to submit",
     "Turn a broad topic (テーマ) into a question (問い) you can answer in the length you have",
     "State a claim (主張) and plan the evidence (根拠) that supports it"
   ],
   learn:[
    {h:"A report is not an impressions essay", body:[
      {lead:"Imagine two people back from the same trip. One says “It was wonderful, I’ll never forget it.” The other says “The new train line cut the journey by forty minutes, and here are the schedules.” Both are honest; only the second is a report."},
      "In Japanese universities, a **[[repooto|レポート]]** (*repōto*) is a written assignment that answers a question using evidence and logical reasoning. It is the most common kind of writing you will do. Examples are weekly short reports, a [期末]{きまつ}レポート at the end of a course, and later perhaps a [卒業]{そつぎょう}[論文]{ろんぶん} (*sotsugyō ronbun*, or 卒論 *sotsuron*). This is the graduation thesis that many, but not all, departments require in the final year. After that comes the [修士]{しゅうし}[論文]{ろんぶん} for a master’s degree.",
      "In a first report, it’s easy to write something closer to a **[感想文]{かんそうぶん}**: a piece about personal impressions and feelings, the kind Japanese students write at school about books they read. Nothing is wrong with a 感想文. It answers a different question (“How did you feel?”).",
      {table:[["","感想文 (impressions essay)","レポート (report)"],["Answers…","How did I feel? What did I learn?","A question about the topic"],["Based on…","Personal experience and feelings","Sources, data and reasoning"],["Typical ending","～と思いました。～したいです。","～といえる。～と考えられる。"],["Style","Often です・ます","Usually [[dearu-tai|である体]]"]]},
      {ex:"✗ この授業を受けて、とても勉強になったと思いました。\n✓ 本レポートでは、大学生のアルバイト時間と学業成績の関係を検討する。", label:"The same course, two kinds of writing"},
      "The first sentence reports a feeling. The second announces what the report will examine ([検討]{けんとう}する, “examine”). Notice also the style: です・ます and ～と思いました in the first; である-style plain forms in the second. Unit 5 covers the styles themselves ({{desu-masu-and-dearu}}).",
      {tip:"Some courses do ask for feelings: a リアクションペーパー or コメントシート (a short reaction sheet after a lecture), or a 振り返り (reflection). Those are not reports, and the teacher’s instructions decide what they should contain. When the task says レポート, assume a question, evidence and reasoning unless told otherwise."}
    ]},
    {h:"Three kinds of report", body:[
      "Japanese writing guides often sort reports into three kinds. The names vary a little between guides, but the ideas are stable, and the task wording usually tells you which kind you have.",
      {table:[["Kind","What you do","Typical task wording"],["**説明型** (explanatory)","Explain or summarize something accurately and clearly","～について説明しなさい。～をまとめなさい。"],["**論証型** (argumentative)","Take a position on a question and support it with evidence","～について論じなさい。～の[是非]{ぜひ}を論じよ。"],["**報告型** (reporting)","Report what you did and found: an experiment, a survey, fieldwork, a visit","実験の方法と結果を報告しなさい。"]]},
      "**説明型** reports test understanding. Can you explain a theory, a system or a debate in your own words, with sources? **論証型** reports test thinking. Can you reach an answer you can defend, and show why? **報告型** reports test method and accuracy. What exactly did you do, what did you observe, and what does it mean? Science lab reports (実験レポート) follow a fixed pattern close to the structure of a paper (目的・方法・結果・[[kousatsu|考察]]). Unit 6 describes that structure in {{japanese-paper-structure}}.",
      "Many real tasks mix kinds. 「AとBを比較し、あなたの考えを述べなさい」 asks you to explain both, then argue. When the wording is unclear, ask the teacher. Japanese students ask this too; it is not a sign of weakness.",
      {tip:"The ending 「～せよ」 (as in 論じよ, 説明せよ) is a formal written imperative used in exam and task wording. It is not rude; it simply means “do ～”."}
    ]},
    {h:"Reading the task: verbs and conditions", body:[
      "Before writing, read the task ([課題]{かだい}, *kadai*) twice: once for **what to do**, once for **the conditions**. The verb is the key.",
      {table:[["Task verb","What it asks for"],["説明する","Explain how or why something is, accurately"],["要約する","Summarize a text in fewer words, keeping its main points ([[youyaku|要約]])"],["比較する","Compare: show similarities and differences, and what they mean"],["論じる","Argue: take a position and support it"],["考察する","Examine and interpret: think through what results or facts mean"],["述べる","State or set out (often your view: 「あなたの考えを述べなさい」)"]]},
      "Then the conditions. Japanese tasks are usually precise about them, and teachers do check.",
      {list:["**字数** (*jisū*, length in characters): 「2000字程度」 (about 2,000), 「2000字以内」 (no more than 2,000), 「2000字以上」 (at least 2,000). Japanese length is counted in characters, not words. Teachers differ on how far “about” stretches, so stay close to the number.","**Format** ([書式]{しょしき}): for example A4, 横書き (horizontal), 40字×30行, a 表紙 (cover page) or a header with your name and [学籍]{がくせき}[番号]{ばんごう} (student number).","**Deadline** ([提出]{ていしゅつ}[期限]{きげん} or [締]{し}め[切]{き}り) and **how to submit** (提出方法): on paper, by email, or on the university’s learning system.","**Sources**: 「参考文献を3点以上挙げること」 means “list at least three references”."]},
      {warn:"Character counts in Word or Google Docs may count spaces, line breaks or half-width letters differently from what your teacher expects. If the limit is tight, ask whether the title, headings and reference list count."}
    ]},
    {h:"From topic to question: 問い", body:[
      "A topic (テーマ) is an area: 「SNSと大学生」. A report needs something narrower: a **question** (問い, *toi*) that your report can answer in the space you have. Research Skills calls this a [[research-question|research question]]; the same thinking applies.",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="u7a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><text x="170" y="20" text-anchor="middle">From topic to claim</text><rect class="d-soft" x="40" y="34" width="260" height="56" rx="8" stroke-width="2"/><text x="170" y="56" text-anchor="middle">テーマ (topic)</text><text class="s" x="170" y="77" text-anchor="middle">SNSと大学生</text><path class="d-ink" d="M170 92 V112" stroke-width="2" marker-end="url(#u7a1)"/><rect class="d-lup" x="20" y="116" width="300" height="70" rx="8" stroke-width="2"/><text x="170" y="138" text-anchor="middle">問い (question)</text><text class="s" x="170" y="158" text-anchor="middle">SNSの利用時間が長い大学生ほど</text><text class="s" x="170" y="175" text-anchor="middle">学習時間は短いのか。</text><path class="d-ink" d="M170 188 V208" stroke-width="2" marker-end="url(#u7a1)"/><rect class="d-sage" x="20" y="212" width="300" height="70" rx="8" stroke-width="2"/><text x="170" y="234" text-anchor="middle">主張 (claim: the answer)</text><text class="s" x="170" y="254" text-anchor="middle">関係はあるが、利用の目的に</text><text class="s" x="170" y="271" text-anchor="middle">よって異なると考えられる。</text><text class="s" x="170" y="306" text-anchor="middle">Evidence (根拠) supports the claim:</text><text class="s" x="170" y="322" text-anchor="middle">surveys, studies, data, reasoning</text></svg>', alt:"Three boxes linked by arrows. Topic: SNSと大学生. Question: SNSの利用時間が長い大学生ほど学習時間は短いのか。 Claim: 関係はあるが、利用の目的によって異なると考えられる。 Below: evidence such as surveys, studies, data and reasoning supports the claim.", cap:"A topic is an area; a question is something you can answer; the claim is your answer, backed by evidence."},
      "Useful question patterns:",
      {list:["「なぜ～のか」 (why…?): なぜ地方の大学では留学生が増えているのか。","「～は…といえるか」 (can ～ be called…?): オンライン授業は対面授業と同じ効果があるといえるか。","「～はどのように…か」 (how…?): 自治体は外国人住民にどのように情報を伝えているか。","「～すべきか」 (should…?): 大学の授業は録画して公開すべきか。"]},
      "A good 問い has three qualities. It is **answerable** with evidence you can find. It is **narrow** enough for the length (a 2,000-character report cannot cover the history of the world). It is **open** enough to need thinking. 「SNSは便利か」 is too vague. A question with a one-word factual answer leaves nothing to argue.",
      {tip:"Write your 問い as one sentence ending in 「か」, and keep it on a sticky note while you write. If a paragraph doesn’t help answer it, it probably doesn’t belong."}
    ]},
    {h:"Claim and evidence: 主張 and 根拠", body:[
      "Your **[主張]{しゅちょう}** (*shuchō*, claim) is your answer to the 問い. Your **[根拠]{こんきょ}** (*konkyo*, grounds or evidence) is what makes a reader accept it: data, findings from studies, documents, and the reasoning that connects them. Unit 6 shows how to find the [[shuchou|主張]] and [[konkyo|根拠]] when you read; here you build them yourself.",
      "In a report, state the claim early, usually in the introduction, then support it. Common ways to announce it:",
      {list:["本レポートでは、～と主張する。 (I argue that ～.)","本レポートの目的は、～を明らかにすることである。 (The aim is to make clear ～.)","結論から述べると、～。 (To give the conclusion first, ～.)"]},
      "Japanese reports rarely use 私 (I). Writers say 本レポートでは (in this report), [本稿]{ほんこう}では (*honkō*, in this paper) or [筆者]{ひっしゃ} (*hissha*, the writer). Some teachers accept 私, so check; 本レポートでは is safe in almost any report. Avoid ending claims with 「～と思う」, which sounds like a private feeling; use 「～と考えられる」 or 「～といえる」 instead (more in {{hedging-japanese}}).",
      "Evidence needs care. One friend’s story or your own experience is an example, not proof. A claim like 「若者は本を読まなくなった」 needs a source such as a published survey, and the source needs a citation (Lesson 3)."
    ]},
    {h:"Common slips, and how to avoid them", body:[
      {list:["**The report is a list of quotations.** Sources should support *your* answer, not replace it. After each source, say what it shows for your question.","**No question, just a topic.** 「SNSについて」 is a title, not a 問い. Without a question, the report has no direction.","**The claim appears only at the end, as a surprise.** In reports, say where you are going in the introduction.","**Personal feelings as evidence.** 「私も疲れている」 does not show that students in general are tired.","**Ignoring the conditions.** A brilliant report at twice the 字数 or in the wrong format can lose points."]},
      {key:"A レポート answers a question (問い) with a claim (主張) supported by evidence (根拠), in the format the task asks for."}
    ]}
   ],
   try:[
    {id:"e1u7-l1-x1", type:"sort", q:"Each sentence comes from a student’s writing about a course. Does it belong to a **感想文** (impressions essay) or a **レポート** (report)?", buckets:["感想文","レポート"], items:[
      {t:"この本を読んで、とても感動しました。", b:0, why:"The writer says the book moved them (感動しました), in です・ます style. A personal feeling like this is typical of an impressions essay."},
      {t:"本レポートでは、大学生の睡眠時間と成績の関係を検討する。", b:1, why:"本レポートでは announces what the report will examine, and the sentence is in である style. Both are typical of a report."},
      {t:"私もこれから気をつけたいと思う。", b:0, why:"The writer makes a personal resolution with ～たいと思う. We learn about the writer’s plans, but nothing about the topic."},
      {t:"調査の結果、回答者の約6割が朝食をとっていなかった。", b:1, why:"The sentence reports a finding with a number (約6割). That’s evidence, which you’d expect in a 報告型 report."},
      {t:"以上の点から、この制度には改善の余地があるといえる。", b:1, why:"以上の点から draws a conclusion from the points already made, and ～といえる is a typical report ending."},
      {t:"先生の話がおもしろくて、あっという間の90分でした。", b:0, why:"The writer gives an impression of the class in conversational です・ます style. That’s fine on a reaction sheet, but not in a report."}
    ]},
    {id:"e1u7-l1-x2", type:"match", q:"Match each task verb to what it asks you to do.", pairs:[
      ["説明する","Explain accurately how or why something is","説明する asks you to help the reader understand. Explain clearly and accurately, using sources, and leave out your opinion."],
      ["論じる","Take a position and argue for it","論じる means building an argument. If a report only lists facts, it doesn’t answer “論じなさい”."],
      ["要約する","Shorten a text, keeping its main points","When you write a 要約, you keep the author’s main points in fewer words. You usually don’t add your own opinion."],
      ["比較する","Show similarities and differences","比較 means comparing. The best comparisons also say what the differences mean."],
      ["考察する","Examine and interpret what facts or results mean","In the 考察, you interpret your results: why they came out this way, what they suggest and what their limits are."]
    ]},
    {id:"e1u7-l1-x3", type:"sort", q:"Which kind of report does each task most likely ask for?", buckets:["説明型","論証型","報告型"], items:[
      {t:"「ジェンダー」という概念について、教科書の内容をもとに説明しなさい。", b:0, why:"説明しなさい asks you to explain the concept accurately, and the task tells you to base it on the textbook."},
      {t:"大学の授業をすべてオンラインにすることの是非を論じなさい。", b:1, why:"是非を論じなさい asks whether something is right or not. You have to take a position and support it."},
      {t:"実験の目的、方法、結果を報告し、結果について考察しなさい。", b:2, why:"This is a lab report. You report what you did and found, and then you interpret it."},
      {t:"博物館を見学し、展示の内容と気づいた点を報告しなさい。", b:2, why:"The task asks for a report on a visit (見学), so you present what you saw and noticed in order."},
      {t:"少子化の主な原因を三つ挙げ、それぞれ説明しなさい。", b:0, why:"You list three causes and explain each one, so this is an explanatory task. You may still compare them, but the main job is explaining."},
      {t:"地方の公共交通を維持すべきかについて、あなたの考えを論じなさい。", b:1, why:"Both ～すべきか and あなたの考えを論じなさい ask for your position, so this is clearly an argumentative task."}
    ]},
    {id:"e1u7-l1-x4", type:"mcq", q:"Kaito, a first-year student in information engineering, has chosen 「大学生とアルバイト」 as the topic for a 2,000-character report. Which is the best **問い**?", options:[
      {t:"アルバイトについて", why:"アルバイトについて is a topic or a title, not a question. It doesn’t tell the reader (or Kaito) what he will find out."},
      {t:"アルバイトは楽しいか", why:"The answer to “Is part-time work fun?” depends on personal feelings, so a report can’t answer it with evidence."},
      {t:"週20時間を超えるアルバイトは、大学生の学業成績と関係があるのか", ok:true, why:"The question is narrow, and Kaito can answer it with published surveys or studies. It’s also open enough that he has to think about what the evidence shows."},
      {t:"世界の若者の労働はどのように変化してきたか", why:"This is a real question, but it’s far too broad for 2,000 characters. Kaito would need a whole book to answer it."}
    ]},
    {id:"e1u7-l1-x5", type:"mcq", q:"Which sentence states a **主張** (claim) clearly, in a form suitable for a report?", options:[
      {t:"本レポートでは、大学の授業開始時刻を遅らせるべきだと主張する。", ok:true, why:"The writer takes a clear position and announces it with 本レポートでは and the plain form 主張する. The reader knows what the report will argue."},
      {t:"授業開始時刻については、いろいろな意見があると思う。", why:"The sentence takes no position, and ～と思う sounds like a private feeling. The reader still doesn’t know what the report argues."},
      {t:"私は朝が苦手なので、授業はもっと遅く始まってほしい。", why:"～てほしい expresses a personal wish, and it’s based on the writer’s own habits. Evidence couldn’t support it the way it supports a claim."},
      {t:"授業開始時刻について調べてみた。", why:"The writer describes an activity here instead of making a claim, and ～てみた is conversational. What did the writer find, and what do they argue?"}
    ]},
    {id:"e1u7-l1-x6", type:"spot", q:"Kim wrote the opening of a report. Tap each sentence that **doesn’t belong in a report** as written. Some sentences are fine.", ask:"doesn’t belong", parts:[
      "　",
      {t:"近年、大学生の生活費に占めるアルバイト収入の割合が高まっているといわれる。", flag:false, why:"This sentence gives neutral background in である style, so it can stay. (In the final report it would need a source.)"},
      {t:"私も週に4日バイトをしていて、正直かなり疲れる。", flag:true, why:"Kim describes personal experience and feelings (正直, かなり疲れる) and uses バイト, the short spoken form of アルバイト. One person’s tiredness isn’t evidence about students in general."},
      {t:"そこで本レポートでは、アルバイトの時間と学業成績の関係を検討する。", flag:false, why:"An introduction needs a clear aim, and Kim states it here with 本レポートでは and 検討する."},
      {t:"アルバイトはやっぱり良くないと思う。", flag:true, why:"やっぱり is spoken language and ～と思う is personal. Kim also gives a verdict before showing any evidence."},
      {t:"まず先行研究を整理し、次に公開されている調査結果を分析する。", flag:false, why:"With まず…次に…, Kim tells the reader how the report is organized. Many report introductions do this."}
    ]},
    {id:"e1u7-l1-x7", type:"mcq", q:"A task says 「2000字以内」. Which draft is a problem?", options:[
      {t:"A draft of 2,150 characters", ok:true, why:"以内 means “within”, so 2,000 is the maximum and 2,150 characters is too long. The draft has to be cut before it’s submitted."},
      {t:"A draft of 1,950 characters", why:"1,950 characters is within the limit and close to it, so this length is safe."},
      {t:"A draft of exactly 2,000 characters", why:"以内 includes the number itself, so a draft of 2,000 characters is still allowed."},
      {t:"A draft of 1,880 characters", why:"1,880 characters is within the limit. Teachers expect you to use most of the space, and this draft does."}
    ]}
   ],
   apply:{
    intro:"Use a real or realistic task: from your own course, a university’s published sample tasks, or one you invent on a topic you care about. Keep your notes; you will build on them in Lesson 2.",
    tasks:[
     {t:"Decode a report task", how:[
       "Find or write a report task in Japanese (for example 「〇〇について、あなたの考えを2000字程度で論じなさい」).",
       "Circle the task verb and decide the kind: 説明型, 論証型 or 報告型 (or a mix).",
       "List the conditions: 字数, format, deadline, submission method, number of sources."
     ], write:"Task… verb… kind… 字数… format… deadline… sources…"},
     {t:"From テーマ to 問い", how:[
       "Choose a topic you know something about (your field, your town, a hobby).",
       "Write three possible questions using different patterns: なぜ～のか, ～といえるか, ～すべきか.",
       "Pick the one you could answer with evidence in about 2,000 characters, and write why."
     ], write:"テーマ… 問い1… 問い2… 問い3… chosen… because…"},
     {t:"Draft a claim and plan its evidence", how:[
       "Write a one-sentence 主張 that answers your chosen 問い, starting 本レポートでは….",
       "List two or three kinds of evidence you would need (a survey, a study, official statistics, a document).",
       "Note where you could look: Unit 6 lists CiNii Research and J-STAGE for Japanese research ({{finding-japanese-research}})."
     ], write:"主張… evidence 1… evidence 2… where to look…"}
    ],
    proof:"Notes with one decoded task, three candidate questions and your choice, and a one-sentence claim with a plan for its evidence."
   },
   read:[
    {book:"owg", where:"Section 10.3 “Glance at Genre: Thesis, Reasoning, and Evidence”", note:"Background reading in English: how a thesis (claim), reasons and evidence fit together. The same logic underlies 問い・主張・根拠."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e1u7-l2", title:"Structure, outlines and paragraphs", minutes:55,
   hook:{q:"In a Japanese report, how do you usually show that a new [段落]{だんらく} (paragraph) begins?", options:["Leave a blank line, and nothing else","Start the first line one character in ([一字下]{いちじさ}げ)","Put a number in front of it","Write its first sentence in bold"], answer:1, reveal:"**One character in.** In Japanese reports, theses and handwritten essays, a new paragraph starts on a new line, one full character in from the left: [一字下]{いちじさ}げ (*ichiji sage*). Blogs and web pages often use blank lines instead, so it’s easy to be unsure. Some report templates use both a blank line and the indent; a blank line alone is less usual. This lesson covers the three-part structure of a report, outlines, and how a Japanese paragraph is built."},
   goals:[
     "Plan a report in three parts, 序論・本論・結論 (or はじめに・本論・おわりに), and give each part its job",
     "Use standard phrases for stating the aim, previewing the structure and concluding",
     "Make an outline with numbered headings before writing",
     "Build a paragraph from a 中心文 and supporting sentences, on one topic",
     "Lay out paragraphs correctly: 一字下げ, and a line break only at the end of a paragraph"
   ],
   learn:[
    {h:"Three parts, two sets of names", body:[
      {lead:"A report is like a guided walk: tell people where you’re going, take them there, then remind them where they’ve been."},
      "Almost every Japanese report has three parts. Formal names are **[序論]{じょろん}** (*joron*, introduction), **[本論]{ほんろん}** (*honron*, main body) and **[結論]{けつろん}** (*ketsuron*, conclusion). Many reports and papers use friendlier headings for the first and last: **[[hajimeni|はじめに]]** (introduction) and **[[owarini|おわりに]]** (closing). The job is the same either way.",
      {fig:'<svg viewBox="0 0 340 360"><text x="170" y="20" text-anchor="middle">The three parts and their jobs</text><rect class="d-lup" x="70" y="34" width="200" height="78" rx="8" stroke-width="2"/><text x="170" y="56" text-anchor="middle">序論 / はじめに</text><text class="s" x="170" y="76" text-anchor="middle">背景 → 問い → 目的</text><text class="s" x="170" y="94" text-anchor="middle">→ 構成の予告</text><rect class="d-sage" x="14" y="124" width="312" height="140" rx="8" stroke-width="2"/><text x="170" y="146" text-anchor="middle">本論</text><text class="s" x="170" y="164" text-anchor="middle">evidence and reasoning, one point per section</text><rect class="d-panel" x="30" y="176" width="88" height="72" rx="4"/><text class="s" x="74" y="208" text-anchor="middle">段落</text><text class="s" x="74" y="226" text-anchor="middle">point 1</text><rect class="d-panel" x="126" y="176" width="88" height="72" rx="4"/><text class="s" x="170" y="208" text-anchor="middle">段落</text><text class="s" x="170" y="226" text-anchor="middle">point 2</text><rect class="d-panel" x="222" y="176" width="88" height="72" rx="4"/><text class="s" x="266" y="208" text-anchor="middle">段落</text><text class="s" x="266" y="226" text-anchor="middle">point 3</text><rect class="d-gold" x="70" y="276" width="200" height="78" rx="8" stroke-width="2"/><text x="170" y="298" text-anchor="middle">結論 / おわりに</text><text class="s" x="170" y="318" text-anchor="middle">まとめ → 主張の再提示</text><text class="s" x="170" y="336" text-anchor="middle">→ 今後の課題</text></svg>', alt:"Three stacked boxes. The narrow top box, 序論 or はじめに, holds background, question, aim and a preview of the structure. The wide middle box, 本論, holds evidence and reasoning in several paragraphs, one point each. The narrow bottom box, 結論 or おわりに, holds a summary, the restated claim and remaining issues.", cap:"The body is the widest part: most of the length goes there."},
      "How long should each part be? A rough guide many teachers use: the 本論 takes most of the space. The introduction and conclusion are short, often around a tenth each in a short report. It helps you plan, but it isn’t a fixed rule.",
      "Longer theses add sections: a review of earlier research ([先行研究]{せんこうけんきゅう}), method, results and 考察. Unit 6 shows that fuller structure in {{japanese-paper-structure}}; a short report is a small version of it."
    ]},
    {h:"Phrases that do the jobs", body:[
      "Japanese reports use a small set of standard phrases for each job. Using them is not copying; it is what readers expect, and it makes your structure visible.",
      {table:[["Job","Typical phrase"],["Background (背景)","近年、～が注目されている。"],["Question (問い)","では、～はなぜ～のだろうか。"],["Aim (目的)","本レポートの目的は、～を明らかにすることである。"],["Preview (構成の予告)","以下、まず～を整理し、次に～を検討する。"],["Point in the body","第一に、～。第二に、～。"],["Summary (まとめ)","以上、本レポートでは～について検討した。"],["Remaining issues (今後の課題)","今後の課題として、～が挙げられる。"]]},
      "A question in the introduction can end in 「～のだろうか」. It is a rhetorical question that sets up what the report will answer, and it is normal in Japanese academic writing. The answer must come later, in the body and conclusion.",
      {ex:"　近年、大学生のアルバイト時間が長くなっているといわれる。では、長時間のアルバイトは学業にどのような影響を与えるのだろうか。本レポートの目的は、アルバイト時間と学業成績の関係を明らかにすることである。以下、第2節で先行研究を整理し、第3節で公開されている調査データを分析する。", label:"A short はじめに: background, question, aim, preview"},
      {warn:"The conclusion summarizes and answers; it does not open a new topic. A sentence like 「また、留学生の問題も重要である」 at the end raises something the report never discussed. If it matters, it belongs in the body, or under 今後の課題 as a clearly labeled limitation."}
    ]},
    {h:"Outlines: plan before you write", body:[
      "An **アウトライン** (outline) is the skeleton of your report: numbered headings, each with a note of its point. Writing guides in Japan recommend it for the same reason everywhere: it is much easier to move a heading than to move five paragraphs.",
      {ex:"大学生のアルバイト時間と学業成績の関係\n1. はじめに（背景・問い・目的・構成）\n2. 先行研究\n3. 公開データの分析\n　3.1 アルバイト時間の分布\n　3.2 学業成績との関係\n4. 考察\n5. おわりに（まとめ・今後の課題）\n参考文献", label:"An outline for a 4,000-character report"},
      "Common numbering in reports uses **1.**, **1.1** and **(1)**. Theses often use **第1章** (chapter 1) and **第1節** (section 1). Follow your department’s template if there is one. Headings (見出し) are short noun phrases, not sentences, and they are not indented.",
      "A useful next step is a **sentence outline**: under each heading, write the one sentence that the section must prove. If you can’t write that sentence, you are not ready to write the section.",
      {tip:"A title of 「～について」 alone is vague. A title that names the relationship or question is clearer, and a subtitle can narrow it: 「大学生のアルバイト時間と学業成績 ― 公開調査データの分析から ―」. Subtitles between dashes like this are common in Japanese titles."}
    ]},
    {h:"The Japanese paragraph: 中心文 and 支持文", body:[
      "A **[[danraku|段落]]** (*danraku*, paragraph) is a unit of meaning: **one paragraph, one topic** (一つの段落に一つの話題). Academic writing guides describe its parts like this:",
      {list:["**[[chuushinbun|中心文]]** (*chūshinbun*): the sentence that states the paragraph’s point, like the [[topic-sentence|topic sentence]] in English. In academic writing it usually comes first.","**[支持文]{しじぶん}** (*shijibun*): supporting sentences, giving evidence, examples, explanation or citations.","Often a closing sentence that sums up or links to the next paragraph."]},
      {table:[["Part","Sentence"],["中心文","アルバイトの長時間化は、学習時間の減少につながる可能性がある。"],["支持文 1","佐藤（2021）の調査では、週20時間以上働く学生は、そうでない学生に比べて授業外の学習時間が短かった。"],["支持文 2","また、深夜のアルバイトは睡眠不足を招き、授業への集中を妨げると指摘されている（田中 2019）。"],["まとめ","したがって、アルバイトの時間だけでなく、時間帯にも注目する必要がある。"]]},
      "(These are practice sources.) Read only the first sentence and you know what the paragraph argues. The rest supports it. The paragraph’s closing 「したがって」 links the evidence to a conclusion, and 「また」 adds a second piece of evidence. These 接続詞 are the signposts from Unit 6 ({{japanese-signposts}}).",
      "Some Japanese writing, especially essays and newspaper columns, builds up to its point at the end of a paragraph. That is a real style, not an error. But in reports and theses, guides recommend the point first, because readers skim: they read the first sentence of each paragraph to follow the argument."
    ]},
    {h:"Paragraphs on the page", body:[
      "Two layout rules matter, and both are widely agreed:",
      {ol:["**Indent one character (一字下げ)** at the start of each paragraph. In Word or Google Docs, type one full-width space (全角スペース) or set a first-line indent of one character in the paragraph settings. Headings are not indented.","**Start a new line only at the end of a paragraph.** Inside a paragraph, sentences follow each other on the same line, with no spaces between them after 「。」."]},
      "The second rule catches many people who write mostly in chat apps, where every sentence goes on its own line. In a report, a new line tells the reader “new topic”. If every sentence starts a new line, the reader can’t see the topics at all.",
      {ex:"✗\n睡眠不足は成績に影響する可能性がある。\n中村（2020）は、睡眠時間が短い学生ほど得点が低い傾向を報告している。\nしたがって、睡眠時間の確保が重要である。\n\n✓\n　睡眠不足は成績に影響する可能性がある。中村（2020）は、睡眠時間が短い学生ほど得点が低い傾向を報告している。したがって、睡眠時間の確保が重要である。", label:"Chat-style lines, then one paragraph (practice source)"},
      "In the first version, each sentence looks like a separate topic and there is no indent. In the second, the indent shows where the paragraph starts, and the three sentences form one unit: point, evidence, conclusion.",
      "How long is a paragraph? Guides avoid exact numbers. But a one-sentence paragraph is usually too short to make and support a point. A paragraph that fills a whole page usually holds more than one topic. If you can’t state a paragraph’s point in one sentence, split it.",
      {tip:"To check structure, make a reverse outline ([[reverse-outline]]): copy only the first sentence of each paragraph into a list. If the list reads like a summary of your argument, your paragraphs work. If two items say the same thing, or one says nothing, revise."}
    ]},
    {h:"Linking paragraphs", body:[
      "Paragraphs link through [[setsuzokushi|接続詞]] (conjunctions) and through repeated key words. At the start of a paragraph you will often see:",
      {table:[["Function","Paragraph opener"],["Ordering points","まず、／次に、／最後に、"],["Numbered points","第一に、／第二に、／第三に、"],["Adding","さらに、／また、"],["Contrasting","一方、／しかし、"],["Concluding","以上のように、／このように、"]]},
      "Avoid spoken openers such as でも, だから and sentence-initial なので in a report. Unit 5 covers why ({{written-vs-spoken-japanese}}). Also avoid stacking connectors. One per sentence is plenty.",
      {key:"Plan in three parts with an outline; write one topic per paragraph, point first, indented one character, with a new line only when the topic changes."}
    ]}
   ],
   try:[
    {id:"e1u7-l2-x1", type:"order", q:"Put these sentences into the usual order for a report’s はじめに.", items:[
      {t:"近年、大学生のアルバイト時間が長くなっているといわれる。", why:"The background (背景) comes first, because it shows the reader why the topic matters now."},
      {t:"では、長時間のアルバイトは学業にどのような影響を与えるのだろうか。", why:"The question (問い) follows from the background. The word では signals that the writer is turning to the question."},
      {t:"本レポートの目的は、アルバイト時間と学業成績の関係を明らかにすることである。", why:"After the question comes the aim (目的), which says what the report will do about it."},
      {t:"以下、第2節で先行研究を整理し、第3節で調査データを分析する。", why:"The preview of the structure (構成の予告) usually ends the introduction and leads into section 2."}
    ]},
    {id:"e1u7-l2-x2", type:"match", q:"Match each standard phrase to the job it does in a report.", pairs:[
      ["近年、～が注目されている。","Gives the background","近年 means “in recent years”. Together with 注目されている, it shows the reader why the topic matters now."],
      ["本レポートの目的は、～を明らかにすることである。","States the aim","When you state the aim of a report, 目的は…ことである is the standard sentence frame."],
      ["以下、まず～を整理し、次に～を検討する。","Previews the structure","以下 means “below”, and まず…次に… tells the reader the order of what follows."],
      ["以上、本レポートでは～について検討した。","Sums up at the end","以上 means “the above”, so the sentence looks back over the whole report. It’s a typical first sentence of おわりに."],
      ["今後の課題として、～が挙げられる。","Names what remains to be done","今後の課題 means “future issues”. Writers use it, usually near the end, to admit limits and point to further work."]
    ]},
    {id:"e1u7-l2-x3", type:"mcq", q:"These are the supporting sentences of a paragraph: 「図書館の利用者数は、開館時間を延長してからの2年間で約1.5倍に増えた。また、夜間の利用者の多くは、日中に授業やアルバイトがある学生であった。」 Which is the best **中心文** to start the paragraph?", options:[
      {t:"開館時間の延長は、図書館の利用を促したと考えられる。", ok:true, why:"Both supporting sentences prove this point: there are more users, and many evening users couldn’t come by day. The cautious ending (と考えられる) also suits a report."},
      {t:"図書館は大学にとって大切な場所である。", why:"It’s true that a library is important to a university, but that’s far too general. The reader can’t tell what this paragraph will show."},
      {t:"夜の図書館は静かで、とても勉強しやすい。", why:"This is a personal impression, and it’s off the point. The evidence is about the number of users, not about how quiet the library is."},
      {t:"次に、図書館の歴史について述べる。", why:"This sentence announces the history of the library, but the supporting sentences aren’t about history."}
    ]},
    {id:"e1u7-l2-x4", type:"spot", q:"Fatima’s paragraph should be about one topic: sleep and academic results. Tap each sentence that **breaks the paragraph’s unity or doesn’t belong in a report**. Some sentences are fine. (These are practice sources.)", ask:"doesn’t belong", parts:[
      "　",
      {t:"睡眠不足は、学業成績の低下と関係している可能性がある。", flag:false, why:"This is a clear 中心文. It states the point of the paragraph and ends cautiously with 可能性がある."},
      {t:"中村（2020）は、平均睡眠時間が6時間未満の学生は試験の得点が低い傾向にあると報告している。", flag:false, why:"Fatima gives evidence with a citation here, and it directly supports her point about sleep and results."},
      {t:"また、学食のメニューが少ないことも学生の不満となっている。", flag:true, why:"The cafeteria menu is a different topic. It belongs in another paragraph, or in another report."},
      {t:"私も徹夜した次の日は全然集中できなかった。", flag:true, why:"Fatima describes her own experience and uses the spoken word 全然. Her one bad day doesn’t show anything about students in general."},
      {t:"これらの結果から、睡眠時間の確保が学習を支える一つの条件であるといえる。", flag:false, why:"This closing sentence draws the evidence together and returns to the point of the paragraph."}
    ]},
    {id:"e1u7-l2-x5", type:"sort", q:"Which part of a report does each sentence most likely come from?", buckets:["序論","本論","結論"], items:[
      {t:"本レポートの目的は、地方の公共交通の課題を整理することである。", b:0, why:"The sentence states the aim of the report, and that belongs in the introduction."},
      {t:"第一に、利用者数の減少により、運賃収入が減っている。", b:1, why:"第一に introduces a numbered point, and the sentence backs it up with evidence. You find points like this in the body."},
      {t:"以上、本レポートでは地方の公共交通の課題について検討した。", b:2, why:"以上 and 検討した look back over the whole report, so this sentence comes from the conclusion."},
      {t:"以下、まず現状を確認し、次に二つの自治体の事例を比較する。", b:0, why:"The writer previews the structure with 以下, まず and 次に, which usually happens in the introduction."},
      {t:"A市の資料によると、市内を走る路線バスの本数は10年前より減っている。", b:1, why:"Evidence from a source that supports a point belongs in the body. (A real report would give the exact document and year.)"},
      {t:"今後の課題として、利用者への聞き取り調査が挙げられる。", b:2, why:"The writer names an issue that remains for later (今後の課題). This comes at the end, in the conclusion."}
    ]},
    {id:"e1u7-l2-x6", type:"mcq", q:"Hasan types his report the way he writes messages: he presses Enter after every sentence. What should he do instead?", options:[
      {t:"Press Enter only to end a paragraph, and indent new paragraphs by one character", ok:true, why:"In Japanese reports, a new line means a new paragraph about a new topic. Paragraphs start with 一字下げ."},
      {t:"Keep the line breaks after every sentence, but add a blank line after each one too", why:"Then every sentence would look like its own paragraph, and the reader could no longer see where topics begin and end."},
      {t:"Remove all line breaks so the report is one block", why:"Then the report would have no paragraphs at all. Each topic needs its own paragraph."},
      {t:"Put one half-width space after each 「。」 instead", why:"Japanese text doesn’t use spaces after 「。」. Hasan’s problem is with paragraphs, not with spacing."}
    ]},
    {id:"e1u7-l2-x7", type:"order", q:"Put the headings of this short report outline in the usual order.", items:[
      {t:"1. はじめに", why:"The introduction always comes first. It gives the background, the question, the aim and a preview."},
      {t:"2. 先行研究", why:"Earlier studies come before your own analysis, so that the reader sees which gap you want to fill."},
      {t:"3. 調査の方法と結果", why:"Once the reader knows the earlier studies, you describe what you did and what you found."},
      {t:"4. 考察", why:"You can only interpret results after you’ve shown them. In the 考察, you say what they mean for your question."},
      {t:"5. おわりに", why:"おわりに closes the report. It sums up and names the issues that remain."},
      {t:"参考文献", why:"The reference list comes last, after the text. It usually has no section number."}
    ]}
   ],
   apply:{
    intro:"Build on your Lesson 1 notes: your 問い and 主張.",
    tasks:[
     {t:"Write an outline", how:[
       "Write a title that names your question or relationship (add a subtitle if it helps).",
       "Write numbered headings: 1. はじめに … おわりに, 参考文献.",
       "Under each body heading, write the one sentence that section must show."
     ], write:"Title… 1. はじめに… 2.… 3.… 4.… 5. おわりに… 参考文献"},
     {t:"Draft a はじめに with four parts", how:[
       "Write one sentence each for 背景, 問い, 目的 and 構成の予告, using the phrases in this lesson as frames.",
       "Join them into one paragraph with a one-character indent and no line breaks inside it.",
       "Check: does the reader know your question and where the report is going after these four sentences?"
     ], write:"背景… 問い… 目的… 構成の予告…"},
     {t:"Build one paragraph and test it", how:[
       "Write one body paragraph: a 中心文, two 支持文 (use real sources if you have them, or mark where a citation will go), and a closing sentence.",
       "Read only the first sentence. Does it state the point?",
       "Underline every sentence that is not about that point, and move or delete it."
     ], write:"中心文… 支持文1… 支持文2… まとめ…"}
    ],
    proof:"An outline with a title and headings, a four-sentence はじめに, and one checked body paragraph."
   },
   read:[
    {book:"owg", where:"Section 10.6 “Editing Focus: Paragraphs and Transitions”", note:"Background reading in English on paragraph unity and transitions. The 中心文 and 支持文 model matches the topic sentence and support described there."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e1u7-l3", title:"Quoting and reporting sources", minutes:55,
   hook:{q:"You mention a book in a Japanese report. Which marks usually go around the book’s title?", options:["「」","『』","“ ”","《》"], answer:1, reveal:"**『』.** In Japanese writing, 『』 marks the titles of books (and, in many fields, of journals and newspapers), while 「」 marks quotations and the titles of articles and chapters. So you write 『[大学]{だいがく}で[学]{まな}ぶということ』 for a book, but 「[大学生]{だいがくせい}の[学習]{がくしゅう}[時間]{じかん}」 for an article in a journal. Reference lists in some fields, especially sciences, drop these marks altogether. This lesson covers how to quote and report what sources say."},
   goals:[
     "Quote a source word for word with 「」, page number and citation, following the main conventions",
     "Change 「」 inside a quotation to 『』, and show omissions with （中略）",
     "Set out a long quotation as a block quotation",
     "Report a source in your own words with ～によると, ～と述べている or ～と指摘している, and choose a reporting verb that fits",
     "Recognize 孫引き and know what to do instead"
   ],
   learn:[
    {h:"Why reports quote, and the ground rules", body:[
      {lead:"A report is a conversation with other writers. Quoting is how you let them speak; citing is how you tell the reader who said what."},
      "In Japanese, **[引用]{いんよう}** (*in’yō*) means using someone else’s words or ideas in your writing with the source shown. It covers both quoting word for word and reporting an idea in your own words. Research Skills explains why and when to quote, paraphrase or summarize in any language: {{quote-paraphrase-summary}}. This lesson is about the Japanese forms.",
      "Japan’s Copyright Act ([著作権法]{ちょさくけんほう}) allows quotation in Article 32, as long as it fits fair practice and stays within what the purpose justifies. The Agency for Cultural Affairs’ explanation of the law, and many Japanese writing guides, sum up the conditions like this:",
      {list:["**The quotation is necessary** for your point.","**The quoted part is clearly marked** (with 「」 or as a block), so readers can tell it from your words.","**Your text is the main part**, and the quotation supports it, not the other way around.","**The source is shown** ([出所]{しゅっしょ}の[明示]{めいじ}, required by Article 48)."]},
      "Universities add their own rule on top: anything you take from a source, words or ideas, must be cited, or it counts as [[hyousetsu|剽窃]] (plagiarism; Lesson 5).",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="u7a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="d-inkf" d="M0 0L10 5L0 10z"/></marker></defs><rect class="d-soft" x="40" y="10" width="260" height="72" rx="8" stroke-width="2"/><text x="170" y="32" text-anchor="middle">Source: 山田（2020）p. 15</text><text class="s" x="170" y="54" text-anchor="middle">大学の学びは、問いを持つ</text><text class="s" x="170" y="72" text-anchor="middle">ことから始まる。</text><path class="d-ink" d="M110 84 L80 118" stroke-width="2" marker-end="url(#u7a3)"/><path class="d-ink" d="M230 84 L260 118" stroke-width="2" marker-end="url(#u7a3)"/><rect class="d-lup" x="6" y="122" width="160" height="196" rx="8" stroke-width="2"/><text x="86" y="144" text-anchor="middle">直接引用</text><text class="s" x="86" y="164" text-anchor="middle">exact words in 「」</text><text class="s" x="14" y="196">山田（2020）は、</text><text class="s" x="14" y="216">「大学の学びは、問いを</text><text class="s" x="14" y="236">持つことから始まる」</text><text class="s" x="14" y="256">（p. 15）と述べている。</text><rect class="d-sage" x="174" y="122" width="160" height="196" rx="8" stroke-width="2"/><text x="254" y="144" text-anchor="middle">間接引用</text><text class="s" x="254" y="164" text-anchor="middle">your words, no 「」</text><text class="s" x="182" y="196">山田（2020）による</text><text class="s" x="182" y="216">と、大学での学習の</text><text class="s" x="182" y="236">出発点は、自ら問いを</text><text class="s" x="182" y="256">立てることだという。</text><text class="s" x="86" y="296" text-anchor="middle">source shown</text><text class="s" x="254" y="296" text-anchor="middle">source shown</text></svg>', alt:"A source sentence by 山田 (2020), page 15: 大学の学びは、問いを持つことから始まる。 Arrows lead to two boxes. Left, direct quotation: the exact words inside 「」 with the page number, ending と述べている. Right, indirect quotation: the idea restated in different words with ～によると…という, and no 「」. Both show the source.", cap:"Both kinds of 引用 show the source. Only a direct quotation uses 「」 and the exact words."}
    ]},
    {h:"Direct quotation with 「」", body:[
      "A **[[chokusetsu-inyou|直接引用]]** (*chokusetsu in’yō*, direct quotation; Research Skills calls it a [[direct-quotation|direct quotation]]) copies the source’s words exactly and puts them in 「」. For practice, imagine a book about university study by a writer called 山田 (Yamada).",
      {ex:"山田（2020）は、「大学の学びは、問いを持つことから始まる」（p. 15）と述べている。", label:"Example: a short direct quotation (practice source)"},
      "The conventions most Japanese guides agree on:",
      {list:["**Copy exactly**: the same kanji, kana, punctuation and even mistakes. If the original has an error, keep it and add （ママ） (“as in the original”) after it.","**Drop the final 「。」 of the original** when the quotation is inside your sentence before と: 「～始まる」と述べている, not 「～始まる。」と述べている.","**「」 inside a quotation becomes 『』.** If the original says 学生は「正解」を探しすぎている, you write 「学生は『正解』を探しすぎている」.","**Show omissions** with （中略） or with 「……」. Don’t change the meaning by what you leave out.","**Give the page** for a direct quotation. Common forms are （p. 15）, （15頁） or, inside the citation, （山田 2020: 15）. Your field’s style decides which."]},
      "If you add emphasis that isn’t in the original, say so, for example （[傍点]{ぼうてん}は[引用者]{いんようしゃ}による） (“dots for emphasis added by the quoter”). 引用者 means you, the person quoting.",
      {tip:"Quote only when the exact words matter: a definition, a striking phrase, words you will analyze. Otherwise report the idea in your own words. A report that is mostly quotations has no room for your argument."}
    ]},
    {h:"Long quotations: the block", body:[
      "When a quotation is long, guides recommend setting it apart as a **block quotation** ([[block-quotation]]; ブロック引用 or 独立引用). Guides differ on the exact threshold (often “more than two or three lines”) and on the indent, but the usual shape is:",
      {list:["a blank line before and after the block","the whole block indented, often by two characters","no 「」 around it (the layout already shows it is quoted)","the source and page after it, or in the sentence that introduces it"]},
      {ex:"山田（2020）は、大学での学び方について次のように述べている。\n\n　　高校までの学習では、多くの場合、答えはあらかじめ用意されている。しかし大学では、答えのない問いに取り組むことが求められる。そのためにはまず、自分で問いを立てる力が必要である。（山田 2020: 15）\n\nこの指摘は、本レポートの問いにも関わる。", label:"Example: a block quotation (practice source), introduced and followed by the writer’s own sentences"},
      "Notice the writer’s sentence before the block (次のように述べている, “states as follows”) and after it (この指摘は…). A block never stands alone: you introduce it and then say what it shows."
    ]},
    {h:"Indirect quotation: in your own words", body:[
      "A **[[kansetsu-inyou|間接引用]]** (*kansetsu in’yō*, indirect quotation) reports an idea in your own words, without 「」 but with the source. Most citing in reports is indirect. These patterns are standard:",
      {table:[["Pattern","Example"],["～によると、…という。","山田（2020）によると、大学での学習の出発点は、自ら問いを立てることだという。"],["～は、…と述べている。","山田（2020）は、大学では答えのない問いに取り組む力が求められると述べている。"],["…と指摘されている（～）。","大学での学びには、自ら問いを立てる力が必要であると指摘されている（山田 2020）。"],["～が指摘するように、…","山田（2020）が指摘するように、問いを立てる力は大学での学習の基礎である。"]]},
      "Two cautions. First, the content must still be accurate: you may change the words, not the meaning. Second, changing a few endings of the original is not your own words; that is [[patchwriting]], and most universities treat it as a form of plagiarism. Read, close the source, write, then check against it ({{summarising-in-japanese}} in Unit 6 shows the method).",
      {warn:"Avoid the spoken hearsay forms ～らしい and ～とのことだ in reports. They sound like passing on gossip. Use ～という or ～とされる, with the source."}
    ]},
    {h:"Reporting verbs and their tense", body:[
      "Like English [[reporting-verb|reporting verbs]], Japanese ones carry meaning. Choosing one tells the reader what the source did and, sometimes, what you think of it.",
      {table:[["Verb","Meaning","Typical use"],["[述]{の}べる","state","Neutral: the safest default"],["[指摘]{してき}する","point out","A problem or a fact others missed; you treat it as important to note"],["[主張]{しゅちょう}する","argue, claim","A position others might dispute"],["[論]{ろん}じる","discuss, argue at length","A developed argument"],["[報告]{ほうこく}する","report","Findings of a study or survey"],["[示]{しめ}す","show","Data or results: 調査の結果は～ことを示している"],["[明]{あき}らかにする","make clear, establish","A finding you accept as shown"],["[提唱]{ていしょう}する","propose","A new theory, concept or term"],["[批判]{ひはん}する","criticize","An objection to someone else’s view"]]},
      "Choose carefully. 「山田は～と主張している」 presents a position that could be debated; 「山田は～を明らかにした」 tells the reader you accept the finding. Don’t use 明らかにする for a claim you are about to reject.",
      "**Tense.** The ている form (述べている, 指摘している) is the most common choice for published work: the view is in the text and still stands. The past form (述べた, 明らかにした) is also correct. Writers use it for something done at a particular time. Examples are a statement in a speech, a finding of a past study, or an earlier view that has since changed. Both forms are grammatical; ている is the safe default for citing literature.",
      {tip:"Never use 言っている or 言った for written sources in a report. 言う sounds like speech; 述べる is the written equivalent."}
    ]},
    {h:"孫引き: quoting what you only saw quoted", body:[
      "**[[magobiki|孫引き]]** (*magobiki*, literally “grandchild citing”) means quoting a source that you only saw quoted in another source, and citing the original as if you had read it. Research Skills calls this a [[secondary-citation|secondary citation]].",
      "It is risky: the second writer may have shortened, mistranslated or misread the original, and you pass the mistake on. Japanese teachers dislike it, so:",
      {ol:["**Find and read the original** if you can. Libraries, CiNii Research or NDL Search (Unit 6, {{finding-japanese-research}}) may have it.","If you can’t, **show both sources**. Formats vary; one common way, with an imaginary book by 鈴木, is: 鈴木（1985）は「読書は思考の土台である」と述べている（山田 2020: 34 より[再引用]{さいいんよう}）。","List the source you actually read (山田 2020) in your references. Follow your teacher’s style for whether the original is listed too."]},
      "The same logic applies to Wikipedia and AI answers: they can point you to sources, but cite the source you checked, not the summary. AI tools also invent references that look real ([[hallucinated-citation]]).",
      {key:"Mark quoted words with 「」 and give the page; report ideas in your own words with the source; choose the reporting verb deliberately; read the original instead of 孫引き."}
    ]},
    {h:"Keep your own voice next to the source", body:[
      "After citing, say what the source means for your question. That is where your thinking shows, and it is what makes a report different from a collection of quotations.",
      {table:[["Move","Phrase"],["Agree and build","この指摘は、～という点で重要である。"],["Limit","ただし、この調査は～に限られている。"],["Connect two sources","山田（2020）と佐藤（2021）の結果は、～という点で一致している。"],["Disagree politely","しかし、～を考えると、この主張には検討の余地がある。"]]},
      "Readers should always know who is speaking: the source (～によると, ～と述べている) or you (～と考えられる, ～といえる). Unit 5’s sentence endings ({{sentence-endings-japanese}}) are how you show it."
    ]}
   ],
   try:[
    {id:"e1u7-l3-x1", type:"mcq", q:"The original sentence in 山田（2020, p. 8） is: 学生は「正解」を探しすぎている。 Layla wants to quote it word for word inside her sentence. Which version follows the usual conventions?", options:[
      {t:"山田（2020）は、「学生は『正解』を探しすぎている」（p. 8）と述べている。", ok:true, why:"Layla puts the quotation in 「」 and changes the inner 「」 to 『』. She also drops the final 「。」 before と and gives the page."},
      {t:"山田（2020）は、「学生は「正解」を探しすぎている」（p. 8）と述べている。", why:"When the inner and outer brackets are the same, it’s hard to see where the quotation ends. The inner pair becomes 『』."},
      {t:"山田（2020）は、『学生は「正解」を探しすぎている』（p. 8）と述べている。", why:"『』 is for titles and for quotations inside quotations. The outer marks of a quotation are different."},
      {t:"山田（2020）は、学生は正解を探しすぎていると述べている。", why:"These are the author’s exact words, but they have no quotation marks. If Layla copies wording without 「」, she hides that the words aren’t hers, even with the citation."}
    ]},
    {id:"e1u7-l3-x2", type:"sort", q:"Is each sentence a **直接引用** (direct) or a **間接引用** (indirect)?", buckets:["直接引用","間接引用"], items:[
      {t:"佐藤（2019）は、「地域の図書館は、情報の入り口である」（p. 42）と述べている。", b:0, why:"The writer copies the exact words in 「」 and gives the page number, so this is a direct quotation."},
      {t:"佐藤（2019）によると、地域の図書館は住民が情報に出会う場所だという。", b:1, why:"The writer reports the idea in their own words with ～によると…という, and there’s no 「」."},
      {t:"地域の図書館の役割は、近年広がっていると指摘されている（佐藤 2019）。", b:1, why:"The idea is reported with 指摘されている and a citation in parentheses. No exact words are copied."},
      {t:"佐藤（2019）が指摘するように、図書館は住民の学習を支えている。", b:1, why:"～が指摘するように introduces an idea from the source, and the writer puts it in their own words."},
      {t:"佐藤（2019）は図書館を「まちの居間」（p. 45）と呼んでいる。", b:0, why:"「まちの居間」 is only a short phrase, but it’s copied exactly and has its page number. That still makes it a direct quotation."}
    ]},
    {id:"e1u7-l3-x3", type:"match", q:"Match each reporting verb to what it usually tells the reader.", pairs:[
      ["述べる","The source states something (neutral)","述べる is the neutral choice you can use by default. It reports what the source says without judging it."],
      ["指摘する","The source points out a problem or overlooked fact","指摘 suggests that something is worth noticing, and often that it’s a problem. The writer treats the point as valid."],
      ["主張する","The source argues for a position others may dispute","With 主張, you show that the claim is the author’s position, and you keep some distance from it."],
      ["明らかにする","The source has shown something the writer accepts","明らかにした presents a finding as established. Don’t use it for claims that you’ll reject later."],
      ["提唱する","The source proposed a new theory or concept","You use 提唱 when somebody introduces a new idea, term or model."]
    ]},
    {id:"e1u7-l3-x4", type:"mcq", q:"Lucía reads a study that noticed a problem other researchers had missed: survey questions were only in Japanese, so many international residents could not answer. Which sentence reports this best?", options:[
      {t:"李（2022）は、調査票が日本語のみで作成されていたため、多くの外国人住民が回答できなかったと指摘している。", ok:true, why:"指摘している fits here, because the study noticed a problem that others had overlooked. The sentence is also in written style."},
      {t:"李（2022）は、調査票が日本語のみで作成されていたため、多くの外国人住民が回答できなかったと言っている。", why:"言っている sounds like speech. When you cite a written source, use 述べている or a more precise verb."},
      {t:"李（2022）は、調査票が日本語のみで作成されていたため、多くの外国人住民が回答できなかったと感じている。", why:"感じている reports a feeling, but the study identified a problem. It didn’t describe an emotion."},
      {t:"李（2022）は、調査票が日本語のみで作成されていたため、多くの外国人住民が回答できなかったと提唱している。", why:"提唱する is for proposing a theory or concept. This study pointed out a problem in a survey."}
    ]},
    {id:"e1u7-l3-x5", type:"spot", q:"Aya has read only 田中（2018）. She found the 鈴木（1975） quotation inside 田中’s book. Tap each sentence with a **citing problem**. Some sentences are fine. (These are practice sources.)", ask:"citing problem", parts:[
      "　",
      {t:"田中（2018）によると、大学生の読書時間は減少傾向にあるという。", flag:false, why:"Aya quotes indirectly with ～によると…という and names the source, so this sentence is fine."},
      {t:"また、本を読まない学生は文章力が低いらしい。", flag:true, why:"らしい is spoken hearsay, and Aya gives no source. She should either cite where this comes from, with ～という or ～とされる, or leave it out."},
      {t:"鈴木（1975）も「読書は思考の土台である」と述べている。", flag:true, why:"This is 孫引き, because Aya never read 鈴木（1975）. She should read the original, or show that she found it in 田中（2018）, e.g. （田中 2018: 34 より再引用）."},
      {t:"一方、佐藤（2021）は、電子書籍やウェブ記事を含めると、学生の読む量はむしろ増えていると指摘している。", flag:false, why:"This indirect quotation has a suitable verb (指摘している) and names its source, so it’s fine."},
      {t:"この違いは、「読書」の定義の違いによると考えられる。", flag:false, why:"Aya gives her own interpretation and marks it clearly with ～と考えられる. She puts 「読書」 in 「」 to show that she’s discussing the word itself, so this is fine."}
    ]},
    {id:"e1u7-l3-x6", type:"mcq", q:"Grace wants to quote six lines from a book. What do most Japanese writing guides recommend?", options:[
      {t:"Set it apart as an indented block, without 「」, with the source", ok:true, why:"A long quotation is easier to read as a block with blank lines before and after. The layout itself shows that it’s quoted."},
      {t:"Keep it in the paragraph inside 「」, just like a short quotation", why:"Six lines in running text make the paragraph hard to read, and it’s unclear where the quotation ends. Guides recommend a block for long quotations."},
      {t:"Put it in 『』 so it stands out", why:"『』 marks titles and quotations inside quotations. It isn’t used for long quotations."},
      {t:"Rewrite it in your own words but keep it in 「」", why:"「」 tells the reader “these are the exact words”, so you can’t put your own wording in it."}
    ]},
    {id:"e1u7-l3-x7", type:"mcq", q:"Which statement about 「山田（2020）は～と述べている」 and 「山田（2020）は～と述べた」 is correct?", options:[
      {t:"Both are grammatical; the ている form is the usual default", ok:true, why:"ている presents the view as something that stands in the text, and it’s the most common default for citing published work. The past form is also correct, often for a statement at a particular time."},
      {t:"述べた is always wrong in reports and should never be used for a citation", why:"The past form does appear in reports, for example for a past statement or an earlier view."},
      {t:"述べている means 山田 is speaking right now", why:"Here ている describes a state: the statement exists in the text. It doesn’t mean that 山田 is speaking at this moment."},
      {t:"Reports must use 述べています", why:"Reports are written in である style, so you use the plain form 述べている instead of です・ます."}
    ]}
   ],
   apply:{
    intro:"Use one real academic text in Japanese. It can be a 新書, a textbook chapter, or an article from J-STAGE or a university 紀要 (Unit 6 shows where to find them).",
    tasks:[
     {t:"Quote it three ways", how:[
       "Choose one sentence that says something important.",
       "Write a short direct quotation of it with 「」, the page and the citation.",
       "Write an indirect version with ～によると…という, then another with ～と指摘している or ～と述べている. Check that the meaning is unchanged and the wording is really yours."
     ], write:"Original… 直接引用… 間接引用 1… 間接引用 2…"},
     {t:"Collect reporting verbs", how:[
       "Skim the same text, or another article, for sentences that report other writers.",
       "Copy five reporting verbs with their sentences (述べている, 指摘している, 示している, 明らかにした…).",
       "For each, note what the verb tells you about the writer’s attitude to the source."
     ], write:"Verb… sentence… what it signals…"},
     {t:"Check for 孫引き", how:[
       "Find a place in your text where the author quotes another writer.",
       "Note the original source from the reference list, and check (in your library, CiNii Research or NDL Search) whether you could get the original.",
       "Write how you would cite it if you could not read the original."
     ], write:"Quoted writer… original source… available?… my citation…"}
    ],
    proof:"You have three things. One sentence quoted directly and reported indirectly twice. Five reporting verbs with notes. A plan for one secondary citation."
   },
   read:[
    {book:"owg", where:"Section 12.6 “Editing Focus: Integrating Sources and Quotations”", note:"Background reading in English on introducing, fitting and commenting on quotations. The Japanese forms differ; the reasons are the same."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e1u7-l4", title:"References, punctuation and notation", minutes:55,
   hook:{q:"Which pair of punctuation marks might you find in a science paper written in Japanese?", options:["、 and 。","， and ．","， and 。","Any of these, depending on the field and the journal"], answer:3, reveal:"**Any of these.** 、。 is the most common pair in general Japanese writing. Many science and engineering journals use ，． in horizontal text, and some textbooks and offices use ，。. Japan’s 2022 official guidance on writing keeps 「、」 as the main comma but allows 「，」 in horizontal writing, as long as a document doesn’t mix them. That is the theme of this lesson. Japanese referencing and notation vary. So you learn the common patterns, keep one consistently, and let your teacher’s or journal’s rules decide."},
   goals:[
     "Explain why there is no single Japanese referencing standard, and find the rules that apply to you",
     "Write in-text citations and reference entries in a common Japanese author–year pattern, with 『』 and 「」",
     "Order Japanese references by 五十音順 using the reading of the names",
     "Choose a punctuation pair (、。 or ，． or ，。) and use it consistently",
     "Use full-width (全角) and half-width (半角) characters consistently, and know what changes in 縦書き"
   ],
   learn:[
    {h:"No single standard, so find yours", body:[
      {lead:"English-language writers often name a style: APA, MLA, Chicago. Ask Japanese writers which style they use and many will say “the journal’s” or “my department’s”."},
      "There is no single national standard for references in Japanese academic writing. Each journal publishes its own [執筆要領]{しっぴつようりょう} or 投稿規定 (author guidelines). Many departments have their own rules. Many fields follow an international style such as APA ([[citation-style|citation styles]] are explained in {{citation-styles}}).",
      "One national guideline that libraries still mention is **SIST 02** (参照文献の書き方), part of the Japan Science and Technology Agency’s SIST standards for science and technology information. Its last edition is from 2007, and the SIST project **ended in fiscal year 2011**; JST says the documents will no longer be updated. Some university libraries still use it as a model, but it is not an active standard.",
      {key:"For a course report, the instructor’s format decides. For a thesis, your department’s rules decide. For a journal, its 執筆要領 decides. Find the rules first, then follow one format consistently."},
      "Japanese reports usually end with a list headed **[[sankou-bunken|参考文献]]**（さんこうぶんけん, *sankō bunken*）. Some teachers distinguish **[[inyou-bunken|引用文献]]**（いんようぶんけん; works you cited in the text) from 参考文献 (works you consulted). Others use 参考文献 for everything. Whatever the heading, every source you cite in the text must be in the list, and the details must match."
    ]},
    {h:"Citing in the text", body:[
      "Most Japanese reports in the humanities and social sciences use an **author–year** system ([[author-date]]), with the author’s family name only:",
      {table:[["Situation","Common forms"],["Author in your sentence","山田（2020）は、～と述べている。"],["Author in parentheses","～と指摘されている（山田 2020）。"],["With a page","（山田 2020: 45） or （山田 2020, p. 45）"],["Two authors","山田・佐藤（2019）"],["Three or more (in many styles)","山田ほか（2018）"],["Non-Japanese author","Smith（2019） or スミス（2019）, as the list has it"]]},
      "In Japanese, parentheses around the year are usually full-width （）, and ほか replaces the English “et al.” ([[et-al]]). Sciences and engineering often use **numbered** citations instead: a number in brackets or superscript after the sentence, and a list in order of first citation.",
      {ex:"…と報告されている[3]。\n…と報告されている3)。", label:"Two numbered forms you may see in science papers"}
    ]},
    {h:"Reference entries: one common pattern", body:[
      "Here is one common pattern in Japanese humanities and social sciences. Its key marks: 『』 for books and journal names, 「」 for articles and chapters. (These are practice sources.)",
      {table:[["Type","Example entry"],["Book","山田花子（2020）『大学で学ぶということ』〇〇出版。"],["Journal article","佐藤健（2021）「大学生の学習時間とアルバイト」『〇〇大学教育研究紀要』第12号、45–60頁。"],["Chapter in an edited book","田中一郎（2019）「地域の図書館の役割」鈴木明編『学びの場を考える』〇〇書房、23–41頁。"],["Web page","〇〇市（2024）「外国人住民のための生活ガイド」https://www.example.jp/guide（2026年10月1日閲覧）"]]},
      "Look at what is fixed and what varies. Fixed in almost every Japanese style: author, year, title, where it appeared (publisher, or journal with volume, issue and pages). For web pages, add the URL with the date you viewed it ([閲覧日]{えつらんび} or 参照日). What varies: whether the year goes in parentheses or at the end, commas or periods between parts, 頁 or pp., and whether 『』「」 are used at all.",
      "For comparison, entries in the style of SIST 02 put the parts in a fixed order, separated by periods and commas. They look roughly like this (check the guide itself before using it):",
      {ex:"山田花子. 大学で学ぶということ. 〇〇出版, 2020, 210p.\n佐藤健. 大学生の学習時間とアルバイト. 〇〇大学教育研究紀要. 2021, no.12, p.45-60.", label:"SIST 02-style entries (approximate)", mono:true},
      "Sources in other languages are usually listed in their own conventions. For example, list an English book in APA form, with half-width punctuation. List Japanese books in Japanese conventions.",
      {tip:"A reference manager such as Zotero can produce Japanese-style references with the right citation style file. But check every entry, because names, readings and 『』 often come out wrong. Research Skills covers reference managers in {{reference-managers}}."}
    ]},
    {h:"Ordering the list: 五十音順 or alphabetical", body:[
      "How are the entries ordered? Three systems are common, and your guidelines say which:",
      {list:["**Japanese works in [五十音]{ごじゅうおん}[順]{じゅん}** (the あいうえお order of the authors’ names, by *reading*), followed by works in other languages in alphabetical order. Common in the humanities and social sciences.","**Everything in alphabetical order**, with Japanese names placed by their romanized spelling.","**In order of citation**, numbered, in many science and engineering fields."]},
      "五十音順 goes by how a name is **read**, not how it is written: [伊藤]{いとう} (い) comes before [小川]{おがわ} (お), and [長谷川]{はせがわ} (は) comes after [中村]{なかむら} (な). This is true even though 長 can also be read ちょう. Names with the same kanji can be read differently (角田, for example, is read かくた by some families and つのだ by others). So check the reading in the book’s colophon ([奥付]{おくづけ}, the page with publication details), on the journal’s site, or in a library catalog such as NDL Search ({{finding-japanese-research}}).",
      {fig:'<svg viewBox="0 0 340 300"><text x="170" y="20" text-anchor="middle">五十音順 sorts by reading</text><rect class="d-panel" x="20" y="34" width="300" height="250" rx="8"/><text class="s" x="40" y="58">あ い う え お</text><text class="s" x="40" y="76">か き く け こ ……</text><rect class="d-lup" x="36" y="92" width="268" height="30" rx="4"/><text x="50" y="112">伊藤（いとう）</text><text class="s" x="290" y="112" text-anchor="end">い</text><rect class="d-lup" x="36" y="128" width="268" height="30" rx="4"/><text x="50" y="148">小川（おがわ）</text><text class="s" x="290" y="148" text-anchor="end">お</text><rect class="d-lup" x="36" y="164" width="268" height="30" rx="4"/><text x="50" y="184">中村（なかむら）</text><text class="s" x="290" y="184" text-anchor="end">な</text><rect class="d-gold" x="36" y="200" width="268" height="30" rx="4" stroke-width="2"/><text x="50" y="220">長谷川（はせがわ）</text><text class="s" x="290" y="220" text-anchor="end">は</text><rect class="d-lup" x="36" y="236" width="268" height="30" rx="4"/><text x="50" y="256">渡辺（わたなべ）</text><text class="s" x="290" y="256" text-anchor="end">わ</text></svg>', alt:"A list sorted in 五十音順: 伊藤 (いとう), 小川 (おがわ), 中村 (なかむら), 長谷川 (はせがわ), 渡辺 (わたなべ), with the first kana of each reading shown on the right. 長谷川 is highlighted: it sorts under は by its reading.", cap:"Sort by the kana reading of the family name, then the given name."}
    ]},
    {h:"Punctuation: 、。 ，． and ，。", body:[
      "Japanese has two main punctuation marks: the **[[kuten|句点]]**（くてん, *kuten*） 「。」, which ends a sentence, and the **[[touten|読点]]**（とうてん, *tōten*） 「、」, which marks a pause inside it. Together they are 句読点 (*kutōten*). In horizontal writing, some writers replace them with the comma 「，」 and period 「．」.",
      {table:[["Pair","Where you often see it"],["、。","Most general writing, newspapers, humanities and social sciences"],["，．","Many science and engineering papers and journals"],["，。","Some textbooks and official documents (the older official guideline, 公用文作成の要領 of 1952, said to use 「，」 as the comma in horizontal writing)"]]},
      "Japan’s current official guidance, **公用文作成の考え方** (Council for Cultural Affairs, 2022), says to use 「。」 and 「、」 as the rule. In horizontal writing, 「，」 may be used for the comma, but **a document should not mix the two**. It adds that 「．」 is not used as a period except where academic or specialist needs call for it, and that text in Western languages uses 「,」 and 「.」. This is guidance for government writing, but it reflects wider practice.",
      {key:"Pick one pair (the one your teacher, department or journal uses) and use it everywhere in the document, including captions and notes."},
      "Other marks ([[kakko|括弧]] and more) you will use. 「」 is for quotations and article titles. 『』 is for book and journal titles and for quotations inside quotations. Full-width （） is for parentheses in Japanese text. 「・」 (中黒, *nakaguro*) separates parallel nouns or the parts of a foreign name (ジョン・スミス). 「～」 is for ranges (10～20人). Japanese text has no spaces between words, and none after 「、」 or 「。」.",
      {tip:"Most Japanese input methods let you choose which punctuation pair your keyboard types. Look for a setting named 句読点 in your keyboard or IME settings, and set it once instead of fixing every mark by hand."}
    ]},
    {h:"Full-width and half-width: 全角 and 半角", body:[
      "Computers draw Japanese characters in squares of equal width: **[[zenkaku-hankaku|全角]]**（ぜんかく, *zenkaku*, full-width）. Latin letters and digits normally take half that width: **[半角]{はんかく}** (*hankaku*, half-width). Many characters exist in both forms: ２０２６ and 2026, ＡＩ and AI.",
      {fig:'<svg viewBox="0 0 340 210"><text x="170" y="20" text-anchor="middle">全角 vs 半角</text><text class="s" x="20" y="50">全角 (each in a full square)</text><rect class="d-lup" x="20" y="58" width="30" height="30" stroke-width="1.5"/><rect class="d-lup" x="50" y="58" width="30" height="30" stroke-width="1.5"/><rect class="d-lup" x="80" y="58" width="30" height="30" stroke-width="1.5"/><rect class="d-lup" x="110" y="58" width="30" height="30" stroke-width="1.5"/><rect class="d-lup" x="140" y="58" width="30" height="30" stroke-width="1.5"/><text x="35" y="78" text-anchor="middle">２</text><text x="65" y="78" text-anchor="middle">０</text><text x="95" y="78" text-anchor="middle">２</text><text x="125" y="78" text-anchor="middle">６</text><text x="155" y="78" text-anchor="middle">年</text><text class="s" x="20" y="120">半角 digits (half a square each)</text><rect class="d-sage" x="20" y="128" width="15" height="30" stroke-width="1.5"/><rect class="d-sage" x="35" y="128" width="15" height="30" stroke-width="1.5"/><rect class="d-sage" x="50" y="128" width="15" height="30" stroke-width="1.5"/><rect class="d-sage" x="65" y="128" width="15" height="30" stroke-width="1.5"/><rect class="d-lup" x="80" y="128" width="30" height="30" stroke-width="1.5"/><text x="27.5" y="148" text-anchor="middle">2</text><text x="42.5" y="148" text-anchor="middle">0</text><text x="57.5" y="148" text-anchor="middle">2</text><text x="72.5" y="148" text-anchor="middle">6</text><text x="95" y="148" text-anchor="middle">年</text><text class="s" x="20" y="186">Choose one for digits and keep it.</text><text class="s" x="20" y="202">Kanji, kana and 、。 are always 全角.</text></svg>', alt:"Two rows of boxes. Top: 2026年 written with full-width digits, each digit in a full square. Bottom: the same with half-width digits, each digit in half a square, and 年 in a full square. Notes: choose one width for digits and keep it; kanji, kana and 、。 are always full-width.", cap:"Full-width digits look like kanji-sized blocks; half-width digits are narrow."},
      "The rules most guides agree on:",
      {list:["**Kanji, kana and Japanese punctuation** are always full-width.","**Katakana** is always full-width. Half-width katakana (ﾚﾎﾟｰﾄ) is for old systems, not reports.","**Digits and Latin letters**: many guides and journals prefer half-width (2026年, 45%, SNS), and some prefer full-width, especially for single digits. Either way, **be consistent**.","**Parentheses** in Japanese text are usually full-width （）."]},
      "公用文作成の考え方 (2022) sets no fixed rule for full-width or half-width digits. It asks writers to be consistent within a document, and it notes that mixing them can look uneven. It recommends half-width digits for data and amounts, partly because computers may not read full-width digits as numbers.",
      {ex:"✗ ２０２６年の調査では、45％の学生が…\n✓ 2026年の調査では、45%の学生が…", label:"Mixed widths, then consistent half-width"}
    ]},
    {h:"縦書き and 横書き", body:[
      "Japanese can be written horizontally (**[横書]{よこが}き**, *yokogaki*, left to right) or vertically (**[縦書]{たてが}き**, *tategaki*, top to bottom, columns right to left). Most university reports today are typed 横書き on A4. 縦書き is still used in some humanities fields. It is also used for some handwritten essays and exams, and in many books and newspapers.",
      {table:[["","横書き","縦書き"],["Numbers","Arabic digits: 2026年、45%","Usually kanji numerals: 二〇二六年、四五パーセント or 四十五パーセント"],["Comma and period","、。 or ，． or ，。","Always 、。"],["Brackets","「」 （）","Rotated forms, drawn by the font: ﹁﹂ ︵︶"]]},
      "When you choose vertical layout in a word processor, brackets and punctuation are shown in their vertical forms for you. Digits are not converted, so in 縦書き, type kanji numerals yourself.",
      {key:"References and notation vary by field, journal and teacher. Learn the common patterns, find your rules, and above all be consistent: one citation format, one punctuation pair, one width for digits."}
    ]}
   ],
   try:[
    {id:"e1u7-l4-x1", type:"order", q:"Put these authors into **五十音順** for a reference list. (Readings are shown above the names.)", items:[
      {t:"[伊藤]{いとう}", why:"伊藤 starts with い. In the order あ、い、う、え、お, that’s the earliest sound among these names."},
      {t:"[小川]{おがわ}", why:"小川 starts with お, which comes after い."},
      {t:"[木村]{きむら}", why:"木村 starts with き. That’s in the か row, which follows the あ row."},
      {t:"[中村]{なかむら}", why:"中村 starts with な, which comes after the か, さ and た rows."},
      {t:"[長谷川]{はせがわ}", why:"長谷川 is sorted by its reading, はせがわ, and は comes after な. If you sorted by the kanji 長 (ちょう), it would wrongly end up in the た row."},
      {t:"[渡辺]{わたなべ}", why:"渡辺 starts with わ, and わ is in the last row of the 五十音."}
    ]},
    {id:"e1u7-l4-x2", type:"mcq", q:"In the common Japanese humanities and social-science pattern, which reference entry uses the brackets correctly? (These are practice sources.)", options:[
      {t:"佐藤健（2021）「大学生の学習時間とアルバイト」『〇〇大学教育研究紀要』第12号、45–60頁。", ok:true, why:"Titles of articles go in 「」, and titles of books and journals go in 『』. This entry does both correctly."},
      {t:"佐藤健（2021）『大学生の学習時間とアルバイト』「〇〇大学教育研究紀要」第12号、45–60頁。", why:"The marks are swapped. The journal is the larger publication and takes 『』, and the article inside it takes 「」."},
      {t:"佐藤健（2021）『大学生の学習時間とアルバイト』『〇〇大学教育研究紀要』第12号、45–60頁。", why:"An article isn’t a book. When both titles are in 『』, the reader can’t tell the article from the journal."},
      {t:"佐藤健（2021）“大学生の学習時間とアルバイト”〇〇大学教育研究紀要 第12号、45–60頁。", why:"Japanese titles don’t use English quotation marks. The journal name isn’t marked at all."}
    ]},
    {id:"e1u7-l4-x3", type:"sort", q:"Hana is checking her report. Is each choice **fine** (consistent with common rules) or a **problem**?", buckets:["Fine","Problem"], items:[
      {t:"「、」and「。」 throughout the report", b:0, why:"「、」 and 「。」 are the most common pair, and Hana uses them consistently."},
      {t:"「，」and「．」 throughout the report, as her science department asks", b:0, why:"「，」 and 「．」 are common in science fields. They’re fine when the department asks for them and you use them consistently."},
      {t:"「、」in chapter 1 and「，」in chapter 2", b:1, why:"Guides warn against mixing two kinds of comma in one document. Hana should pick one."},
      {t:"Half-width digits throughout: 2026年, 45%", b:0, why:"Hana uses half-width digits consistently, and many guides and journals prefer them."},
      {t:"２０２６年 in the text but 2026 in the tables", b:1, why:"The digits are full-width in the text but half-width in the tables. Hana should use one width everywhere, including tables and captions."},
      {t:"Half-width katakana in a heading: ｱﾝｹｰﾄ調査", b:1, why:"Half-width katakana isn’t used in reports. Hana should write アンケート in full-width katakana."}
    ]},
    {id:"e1u7-l4-x4", type:"mcq", q:"What does 公用文作成の考え方 (2022) say about 「，」?", options:[
      {t:"「、」 is the rule, but 「，」 may be used in horizontal writing, without mixing the two in one document", ok:true, why:"The 2022 guidance makes 「、」 the rule and allows 「，」 in horizontal writing. You mustn’t mix the two within one document."},
      {t:"「，」 must be used in all horizontal writing", why:"This is closer to the older guideline, 公用文作成の要領 (1952), which said to use 「，」 in horizontal writing. The 2022 guidance makes 「、」 the rule and 「，」 an option."},
      {t:"「，」 is no longer allowed in any official writing", why:"The 2022 guidance explicitly allows 「，」 in horizontal writing."},
      {t:"「，」 is for vertical writing only", why:"It’s the other way around. Vertical writing uses 「、」, and the option of 「，」 is for horizontal writing."}
    ]},
    {id:"e1u7-l4-x5", type:"match", q:"Match each mark to its main use in Japanese academic writing.", pairs:[
      ["「」","Quotations, and titles of articles or chapters","「」 is the basic quotation mark. It’s also used for the titles of shorter works, such as articles."],
      ["『』","Book and journal titles, and quotations inside quotations","『』 marks the titles of whole publications. It also replaces 「」 inside a quotation."],
      ["（）","Notes and in-text citations such as （山田 2020）","Full-width parentheses hold extra information and citations."],
      ["・","Separating parallel nouns or parts of a foreign name","The dot ・ is called 中黒. It separates items (日本・韓国・中国) and the parts of a name (ジョン・スミス)."]
    ]},
    {id:"e1u7-l4-x6", type:"mcq", q:"Raúl is writing a 横書き report and has to give a statistic. Which sentence follows the common advice for numbers?", options:[
      {t:"2023年の調査では、回答者の38%がオンライン授業を希望した。", ok:true, why:"For data in horizontal writing, half-width Arabic digits are the usual choice, and this sentence uses them consistently."},
      {t:"２０２３年の調査では、回答者の38%がオンライン授業を希望した。", why:"The year is full-width and the percentage is half-width. Mixed widths in one sentence look uneven and inconsistent."},
      {t:"二〇二三年の調査では、回答者の三十八パーセントがオンライン授業を希望した。", why:"Kanji numerals are the usual choice in 縦書き. In horizontal writing, statistics are normally in Arabic digits."},
      {t:"2023年の調査では、回答者の三十八%がオンライン授業を希望した。", why:"This sentence mixes kanji numerals with Arabic digits and a % sign, so it’s inconsistent and hard to read."}
    ]},
    {id:"e1u7-l4-x7", type:"spot", q:"Kofi’s teacher asked for the common humanities pattern with 、。 throughout. Tap each part of his reference list that **breaks the pattern or is inconsistent**. Some parts are fine. (These are practice sources.)", ask:"problem", parts:[
      {t:"山田花子（2020）『大学で学ぶということ』〇〇出版。", flag:false, why:"This entry has the author, the year in parentheses, the book title in 『』, the publisher and a final 。, so it’s fine."},
      "\n",
      {t:"佐藤健（2021）「大学生の学習時間とアルバイト」『〇〇大学教育研究紀要』第12号，45–60頁．", flag:true, why:"This entry uses ，． while the rest of the list uses 、。. Kofi should use one pair throughout, here 、。."},
      "\n",
      {t:"田中一郎『地域の図書館とまちづくり』〇〇書房。", flag:true, why:"The year is missing. Every entry needs one, or the reader can’t match it to the citation in the text."},
      "\n",
      {t:"〇〇市（2024）「外国人住民のための生活ガイド」https://www.example.jp/guide（2026年10月1日閲覧）", flag:false, why:"For a web page, Kofi needs the author, year, title, URL and the date he viewed it. They’re all here, so this is fine."}
    ]}
   ],
   apply:{
    intro:"Find the rules that apply to you, then practice them on real sources.",
    tasks:[
     {t:"Find your rules", how:[
       "Look for your course’s or department’s guidelines on reports or theses. They are often in a 履修の手引き, a writing guide on the university site, or a thesis template.",
       "If you are writing for a journal, find its 執筆要領 or 投稿規定.",
       "Note down the citation format, the reference-list order, the punctuation pair, and anything said about digits."
     ], write:"Where I found the rules… citation format… order… punctuation… digits…"},
     {t:"Write five reference entries", how:[
       "Choose five real sources you might use: at least one book, one journal article and one web page in Japanese.",
       "Write each one in your rules’ format (or the common pattern in this lesson).",
       "Check each author’s reading in the 奥付 or a library catalog, then put the list in 五十音順."
     ], write:"Entry 1… Entry 2… Entry 3… Entry 4… Entry 5… order…"},
     {t:"Set up your keyboard and check a draft", how:[
       "In your Japanese input settings, find the 句読点 option and set the pair you need.",
       "In a draft (yours or the sample from Lesson 2), search for 「，」 and 「、」 to find any mixing.",
       "Search for full-width digits (０ to ９) and make the digits consistent."
     ], write:"Setting changed… marks found… digits fixed…"}
    ],
    proof:"A note of the rules that apply to you, five reference entries in one consistent format and 五十音順, and a checked draft."
   },
   read:[
    {book:"koyobun", where:"Part Ⅰ「表記の原則」, item 4「数字の使い方」 and item 5「符号の使い方」(1)「句読点や括弧の使い方」", note:"The official guidance on 「、」 and 「，」, brackets, and full-width and half-width digits, with explanations. In Japanese."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e1u7-l5", title:"原稿用紙, honesty and the final check", minutes:55,
   hook:{q:"You are writing on Japanese [原稿用紙]{げんこうようし} (squared manuscript paper). A 「。」 would fall in the first square of a new line. What do you do?", options:["Write it in the first square anyway","Put it in the last square of the line above, with the last character (or just outside the grid)","Leave that line empty and start the next one","Leave the 「。」 out"], answer:1, reveal:"**Put it with the last character of the line above.** On [原稿用紙]{げんこうようし}, 「、」 and 「。」 never start a line. When one would, it shares the last square with the final character, or goes just outside the grid at the end of that line. Japanese students learn this in primary school, and it still matters in handwritten exams and essays in college. This lesson gives the main [原稿用紙]{げんこうようし} rules, then turns to writing honestly: plagiarism in its Japanese forms, AI and translation tools, and a checklist for the final read."},
   goals:[
     "Follow the main 原稿用紙 rules: indents, one character per square, small kana, punctuation at line ends",
     "Count how many squares a sentence takes",
     "Recognize 剽窃 in its common forms, including translating a source without citing it",
     "Use AI and translation tools only as your course allows, disclose them when required, and keep your own voice",
     "Check a draft against a final checklist before submitting"
   ],
   learn:[
    {h:"Where 原稿用紙 still matters", body:[
      {lead:"Typed reports have replaced most handwriting, but squared paper hasn’t disappeared. It is still the page for many exams."},
      "**[[genkou-youshi-term|原稿用紙]]**（げんこうようし, *genkō yōshi*） is paper printed with a grid of squares, one character per square. The usual sheet is **400字詰め**: 20 squares × 20 lines. You may meet it in:",
      {list:["**[小論文]{しょうろんぶん}** (*shōronbun*, short essays) in entrance exams, including some for international students and graduate schools","**[[ronbun-shiken|論文試験]]** (essay exams), for example in some course exams or public-service exams","handwritten essays and assignments in some classes","exam answer sheets that are printed as grids, even when they don’t say 原稿用紙"]},
      "Because each square holds one character, a 400-character limit on 原稿用紙 is easy to see at a glance, and markers notice layout mistakes at once. The rules below are the ones standard guides agree on. Some details (where to write the title and name, how to number) depend on the sheet’s own instructions, which always come first."
    ]},
    {h:"The main rules", body:[
      {ol:["**One character, one square.** This includes kana, kanji, and the long-vowel mark 「ー」.","**Small kana take a full square**: っ, ゃ, ゅ, ょ and small katakana such as ァ. In 横書き they go in the lower left of the square; in 縦書き, in the upper right.","**Punctuation and brackets take a square each**: the marks 、 and 。, and each opening or closing bracket such as 「 and 」.","**Never start a line with 「、」 or 「。」** (or a closing bracket). Put it in the last square together with the final character, or just outside the grid at the end of the line.","**Indent one square** at the very start of the text and at the start of every paragraph (一字下げ).","**When a quotation ends a sentence**, many guides write the 。 and the closing bracket together in one square: 。」","**「……」 and 「――」 take two squares** each.","**Numbers**: in 縦書き, use kanji numerals (二〇二六年). In 横書き, Arabic digits are used, and many guides put two digits in one square."]},
      "Title and name: a common layout puts the title on the first line, starting a few squares in. The name goes on the second line, ending one square from the bottom. But exam sheets often have separate boxes for names, and essays for a class may need no title at all. Follow the sheet.",
      {fig:'<svg viewBox="0 0 340 200"><text x="170" y="18" text-anchor="middle">Two lines of 原稿用紙 (横書き, 20 squares)</text><rect class="d-lup" x="20" y="34" width="15" height="15"/><g class="d-ink" stroke-width="1"><rect x="20" y="34" width="300" height="15"/><rect x="20" y="64" width="300" height="15"/></g><path class="d-ink" stroke-width="0.6" d="M35 34V49M50 34V49M65 34V49M80 34V49M95 34V49M110 34V49M125 34V49M140 34V49M155 34V49M170 34V49M185 34V49M200 34V49M215 34V49M230 34V49M245 34V49M260 34V49M275 34V49M290 34V49M305 34V49M35 64V79M50 64V79M65 64V79M80 64V79M95 64V79M110 64V79M125 64V79M140 64V79M155 64V79M170 64V79M185 64V79M200 64V79M215 64V79M230 64V79M245 64V79M260 64V79M275 64V79M290 64V79M305 64V79"/><text class="s" x="42.5" y="46" text-anchor="middle">近</text><text class="s" x="57.5" y="46" text-anchor="middle">年</text><text class="s" x="72.5" y="46" text-anchor="middle">、</text><text class="s" x="87.5" y="46" text-anchor="middle">オ</text><text class="s" x="102.5" y="46" text-anchor="middle">ン</text><text class="s" x="117.5" y="46" text-anchor="middle">ラ</text><text class="s" x="132.5" y="46" text-anchor="middle">イ</text><text class="s" x="147.5" y="46" text-anchor="middle">ン</text><text class="s" x="162.5" y="46" text-anchor="middle">授</text><text class="s" x="177.5" y="46" text-anchor="middle">業</text><text class="s" x="192.5" y="46" text-anchor="middle">を</text><text class="s" x="207.5" y="46" text-anchor="middle">受</text><text class="s" x="222.5" y="46" text-anchor="middle">け</text><text class="s" x="237.5" y="46" text-anchor="middle">る</text><text class="s" x="252.5" y="46" text-anchor="middle">人</text><text class="s" x="267.5" y="46" text-anchor="middle">が</text><text class="s" x="282.5" y="46" text-anchor="middle">増</text><text class="s" x="297.5" y="46" text-anchor="middle">え</text><text class="s" x="312.5" y="46" text-anchor="middle">た</text><text class="s" x="327" y="48" text-anchor="middle">。</text><text class="s" x="27.5" y="76" text-anchor="middle">そ</text><text class="s" x="42.5" y="76" text-anchor="middle">の</text><text class="s" x="57.5" y="76" text-anchor="middle">多</text><text class="s" x="72.5" y="76" text-anchor="middle">く</text><text class="s" x="87.5" y="76" text-anchor="middle">は</text><text class="s" x="102.5" y="76" text-anchor="middle">、</text><text class="s" x="117.5" y="76" text-anchor="middle">通</text><text class="s" x="132.5" y="76" text-anchor="middle">学</text><text class="s" x="147.5" y="76" text-anchor="middle">の</text><text class="s" x="162.5" y="76" text-anchor="middle">時</text><text class="s" x="177.5" y="76" text-anchor="middle">間</text><text class="s" x="192.5" y="76" text-anchor="middle">を</text><text class="s" x="207.5" y="76" text-anchor="middle">減</text><text class="s" x="222.5" y="76" text-anchor="middle">ら</text><text class="s" x="237.5" y="76" text-anchor="middle">し</text><text class="s" x="252.5" y="76" text-anchor="middle">た</text><text class="s" x="267.5" y="76" text-anchor="middle">い</text><text class="s" x="282.5" y="76" text-anchor="middle">と</text><text class="s" x="297.5" y="76" text-anchor="middle">答</text><text class="s" x="312.5" y="76" text-anchor="middle">え</text><path class="d-ink" d="M27 104 V52" stroke-width="1.5"/><text class="s" x="20" y="120">① first square blank: paragraph indent</text><path class="d-ink" d="M327 140 V54" stroke-width="1.5"/><text class="s" x="320" y="156" text-anchor="end">② 「。」 would start line 2, so it</text><text class="s" x="320" y="172" text-anchor="end">goes at the end of line 1 instead</text><text class="s" x="20" y="194">Line 2 continues the paragraph: no indent.</text></svg>', alt:"Two rows of 20 squares. Row 1: a blank first square (the paragraph indent), then 近年、オンライン授業を受ける人が増えた, with 「。」 written just outside the last square because it would otherwise start row 2. Row 2 continues the same paragraph without an indent: その多くは、通学の時間を減らしたいと答え. Labels: the blank first square is the paragraph indent; the 「。」 that would start a line goes at the end of the previous line.", cap:"The 「。」 after 増えた would fall in the first square of line 2, so it goes at the end of line 1."}
    ]},
    {h:"Counting squares", body:[
      "Because everything takes a square, you can count exactly. Take this paragraph opening:",
      {ex:"　調査では、留学生の約半数が「日本語の授業が役に立った」と答えた。", label:"How many squares?"},
      "Count: 1 for the indent, then every character, including the comma 、, both brackets 「 and 」, the small っ and the final 。. The total is 33 squares: the whole first line of 20, and 13 squares of the second. (Line 2 starts with 業, so no punctuation needs to move.)",
      "In exams, the limit usually means the squares you use, including punctuation and indents. Many guides advise filling at least about eight tenths of the space when a limit is given as 「～字以内」, but follow your teacher’s advice. Never go past the last square of the limit."
    ]},
    {h:"剽窃: plagiarism in its Japanese forms", body:[
      "**[[hyousetsu|剽窃]]**（ひょうせつ, *hyōsetsu*） and **[盗用]{とうよう}** (*tōyō*) mean presenting other people’s words or ideas as your own. Research Skills explains plagiarism in general: {{plagiarism}} and [[plagiarism-term]]. In Japanese universities you will meet it in these forms:",
      {table:[["Form","What it looks like"],["コピペ (copy-paste)","Pasting sentences from websites or papers without 「」 and a source"],["Translation without citing","Translating a passage from an English (or any) source into Japanese and presenting it as your own"],["Changing only the endings","Swapping です for である or a few words, keeping the original structure ([[patchwriting]])"],["Reusing your own work","Submitting a report you wrote for another course without permission ([[self-plagiarism]], 自己剽窃)"],["Someone else writes it","A friend, paid service or AI writes the report and you submit it as yours"]]},
      "Translation needs a warning because it feels like your own work: you chose the words. But the ideas, structure and evidence belong to someone else. So a translated passage needs a citation, just like a quotation or paraphrase. Universities in Japan treat plagiarism as misconduct ([不正行為]{ふせいこうい}). The consequences depend on the university. They range from failing the assignment to suspension (停学) or, at some universities, losing the credits for every course taken that term.",
      "Facts that are general knowledge (日本の首都は東京である) need no citation ([[common-knowledge]]). Specific figures, findings, arguments and wording do."
    ]},
    {h:"AI and translation tools, honestly", body:[
      "Generative AI ([生成]{せいせい}AI) and machine translation ([機械]{きかい}[翻訳]{ほんやく}) are everywhere. Universities’ rules differ. Some courses forbid them for assignments. Some allow certain uses if you say so. Some encourage them for specific tasks. Many universities now publish a policy, and individual teachers may set stricter rules. Research Skills covers research policies in {{ai-research-policies}}, and Academic English covers language tools in {{ai-language-tools}}.",
      "Whatever the rules, four principles hold:",
      {ol:["**Follow your course’s rules**, and ask if they are unclear. Not knowing the rule is rarely accepted as an excuse.","**Never submit machine-translated or AI-generated text as your own writing.** Writing in your first language and translating it with a tool is still not your Japanese writing. In most courses it is treated as dishonest unless the course clearly allows it.","**Check everything a tool tells you.** AI tools invent sources ([[hallucinated-citation]]) and make errors of register: a translation may mix です・ます and である, or use 話し言葉 in a report.","**Keep your own voice.** Simple, correct Japanese that is yours is better than polished Japanese that isn’t. Teachers know learners’ writing; they expect, and value, your own words."]},
      "If your course allows a tool and asks you to say how you used it ([[ai-disclosure]]), a short note at the end is common. For example:",
      {ex:"本レポートの作成にあたり、表現の確認に生成AI（ツール名）を使用した。内容および最終的な文章は、すべて筆者が確認し、修正した。", label:"A disclosure note (use only if your course allows the tool and asks for disclosure)"},
      {tip:"Some uses are allowed in many courses, if any are allowed. Examples are looking up a word, checking whether a phrase is 話し言葉, or asking for example sentences that you then check in a dictionary. Some uses are almost never allowed. An example is having the tool write or rewrite paragraphs you submit."}
    ]},
    {h:"The final check: 提出前チェックリスト", body:[
      "Before you submit, read the whole report once more, ideally the next day and aloud. Japanese first-year students are taught to do this too, and everyone finds something to fix. Check one thing at a time:",
      {table:[["Area","Check"],["Question and claim","Is the 問い clear in the はじめに? Does the conclusion answer it?"],["Paragraphs","Does each paragraph have one topic, with the 中心文 first? Is it indented one character (一字下げ)? Do new lines come only between paragraphs?"],["Style","Is the report in である style throughout ([[dearu-tai|である体]])? Is it free of 話し言葉 ([[hanashikotoba|話し言葉]])? Are there few or no ～と思う endings?"],["Sources","Is every quotation in 「」 with a page? Is every idea cited? Have you avoided 孫引き?"],["References","Does every citation appear in the list, and every entry in the text? Is there one format, in the right order?"],["Notation","Is there one punctuation pair? Are 全角・半角 consistent? Have you fixed typos and kanji conversion errors?"],["Conditions","字数, format, cover or header (授業名, 学籍番号, 氏名), page numbers, file name, deadline"],["Tools","Did you use tools only as allowed, and disclose them if required?"]]},
      "Conversion errors deserve their own check: Japanese input converts kana to kanji, and the wrong kanji (変換ミス, such as 以外 for 意外, or 機会 for 機械) passes every spell-checker. Reading aloud slowly catches many of them. Research Skills and Academic English give general [[proofreading]] advice in {{editing-proofreading}}.",
      {key:"Write by the rules the sheet or course sets, cite everything you take, use tools only as allowed and say so, keep your own voice, and check one thing at a time before you submit."}
    ]}
   ],
   try:[
    {id:"e1u7-l5-x1", type:"match", q:"Match each item on 原稿用紙 to the rule for it.", pairs:[
      ["The first line of a paragraph","Leave the first square blank","You use 一字下げ on 原稿用紙 just as you do in typed reports."],
      ["A small 「っ」","Give it a square of its own","Small kana take a full square, and you write them in one corner of it."],
      ["A 「。」 that would start a new line","Put it at the end of the line above","Punctuation never starts a line. It goes with the last character of the line before, or just outside the grid."],
      ["「……」","Use two squares","You write the ellipsis across two squares, and the dash 「――」 too."]
    ]},
    {id:"e1u7-l5-x2", type:"number", q:"On 400字詰め原稿用紙 (20 squares per line), how many squares does this paragraph opening use, including the one-square indent at the start?\n\n　調査では、留学生の約半数が「日本語の授業が役に立った」と答えた。", answer:33, tol:0, unit:"squares", why:"The indent takes 1 square, and each of the 32 characters takes its own: 調・査・で・は・、・留・学・生・の・約・半・数・が・「・日・本・語・の・授・業・が・役・に・立・っ・た・」・と・答・え・た・。. That makes 33. Line 2 starts with 業, so no punctuation has to move.", wrongs:[
      {v:32, tol:0, why:"You’re one short. You left out either the indent or the small 「っ」, and both take a full square."},
      {v:31, tol:0, why:"You’re two short. You probably didn’t count the brackets 「 and 」 (or you missed both the indent and the small 「っ」). Each bracket, the indent and small kana all take a full square."},
      {v:29, tol:0, why:"You’re four short, because you didn’t count the punctuation and brackets (、「」。). On 原稿用紙, every mark takes a square."}
    ]},
    {id:"e1u7-l5-x3", type:"sort", q:"Is each action **honest practice** or **plagiarism or dishonest**, in a course that has not allowed AI writing?", buckets:["Honest practice","Plagiarism or dishonest"], items:[
      {t:"Quoting one sentence in 「」 with the author, year and page", b:0, why:"The sentence is marked as a direct quotation and cited correctly, so the reader knows whose words these are."},
      {t:"Translating three sentences from an English article into Japanese with no citation", b:1, why:"The ideas and evidence are someone else’s. A translation needs a citation, just like a paraphrase."},
      {t:"Summarizing an article in your own words, with its source", b:0, why:"This is an indirect quotation with its source, which is the normal way to use sources."},
      {t:"Taking a classmate’s report and changing the sentence endings", b:1, why:"With new sentence endings, the words and structure are still someone else’s. That’s plagiarism, and possibly collusion."},
      {t:"Stating 「日本の首都は東京である」 without a source", b:0, why:"It’s general knowledge that Tokyo is the capital of Japan. Any reader can check it, so it needs no citation."},
      {t:"Asking an AI tool to write the 考察 section and submitting it as written", b:1, why:"It’s dishonest to submit generated text as your own writing, especially when the course hasn’t allowed it."}
    ]},
    {id:"e1u7-l5-x4", type:"mcq", q:"Sione’s course policy says: “AI tools may be used to check language, not to write content. Say how you used them.” Which plan fits the policy?", options:[
      {t:"Write the report himself, ask AI to flag 話し言葉, check each one, and disclose it", ok:true, why:"Sione uses AI only to check his language, and he judges each suggestion himself, with a dictionary. He also adds a short note about how he used it, as the policy asks."},
      {t:"Ask the tool to write the report in English, then translate it into Japanese himself", why:"The tool wrote the content. Translating it doesn’t make it Sione’s work, and the policy forbids AI-written content."},
      {t:"Use the tool to check language, but leave out the note because the changes were small", why:"The policy asks students to say how they used AI. Sione should state it even if the changes were small."},
      {t:"Ask the tool for a reference list on his topic and copy it into his report", why:"A reference list is content, so this goes beyond checking language. AI tools also often invent references that don’t exist. Sione should find and read real sources."}
    ]},
    {id:"e1u7-l5-x5", type:"spot", q:"Maria’s teacher asked for 、。 and である style. Tap each sentence that **needs fixing** before she submits. Some sentences are fine. (中村 2022 is a practice source.)", ask:"needs fixing", parts:[
      "　",
      {t:"本レポートでは、大学図書館の夜間開館について検討する。", flag:false, why:"The aim is clear, and Maria uses である style and 、。, so this sentence is fine."},
      {t:"結論から言うと、夜間開館は必要だと思います。", flag:true, why:"Maria uses です・ます (思います) in a report in である style, and ～と思う is personal. She could write: 結論から述べると、夜間開館は必要であると考えられる。"},
      {t:"第一に、開館時間を延長した後、夜間の利用者数は増加した（中村 2022）。", flag:false, why:"Maria makes a point and supports it with evidence and a citation, so this sentence is fine."},
      {t:"第二に、アルバイトをする学生にとって、夜は貴重な学習時間である．", flag:true, why:"The sentence ends with 「．」 while the rest of the report uses 「。」. Maria needs to use the same punctuation throughout."},
      {t:"でも、人件費の問題もある。", flag:true, why:"でも is spoken language. In a report, Maria should use しかし or 一方, and she should say what the cost problem is."},
      {t:"以上のことから、夜間開館には一定の意義があると考えられる。", flag:false, why:"This is a cautious conclusion that follows from Maria’s points, so it’s fine."}
    ]},
    {id:"e1u7-l5-x6", type:"mcq", q:"Dmitri writes his report in Russian, puts it through a translation tool, corrects a few words and submits the Japanese version. His course hasn’t said anything about translation tools. What is the best advice?", options:[
      {t:"Ask the teacher before submitting anything like this", ok:true, why:"When the rules are unclear, ask. In most courses, you can’t submit machine-translated text as your own Japanese writing. Students are usually expected to write a Japanese report in Japanese."},
      {t:"It’s fine, because the ideas are his own", why:"The ideas are Dmitri’s, but the Japanese text is the tool’s. Courses that assess Japanese writing want to see the student’s own Japanese."},
      {t:"It’s fine if he corrects enough words to change the style", why:"If Dmitri edits a machine translation, it still isn’t his writing. The number of changes doesn’t matter."},
      {t:"It’s fine as long as he uses である style", why:"である style doesn’t make a report honest. What matters is who wrote the text and what the course allows."}
    ]},
    {id:"e1u7-l5-x7", type:"mcq", q:"Which final-check habit catches **kanji conversion errors** (such as 以外 typed for 意外) best?", options:[
      {t:"Reading the report aloud slowly, ideally the next day", ok:true, why:"A spell-checker accepts a wrong kanji that has the right reading. When you read slowly for the meaning, it stands out, especially after a break."},
      {t:"Running the spell-checker once over the whole final report", why:"以外 and 意外 are both real words, so a spell-checker usually won’t flag them."},
      {t:"Checking the character count", why:"The character count stays the same whichever kanji you chose."},
      {t:"Looking only at the headings", why:"Conversion errors can appear anywhere in the text. If you only look at the headings, you’ll miss most of them."}
    ]}
   ],
   apply:{
    intro:"Finish the unit by producing and checking a short piece of your own.",
    tasks:[
     {t:"Write 400 characters on 原稿用紙", how:[
       "Print a 400字詰め sheet (free templates are easy to find) or draw a 20 × 20 grid.",
       "Write a 400-character opinion piece by hand on a question you choose, in である style, following the rules in this lesson.",
       "Check: indents, small kana, punctuation never at the start of a line, and the total within 400 squares."
     ], write:"Question… rules I almost broke… final count…"},
     {t:"Read your course’s AI and plagiarism rules", how:[
       "Find your university’s or course’s policy on generative AI and on plagiarism. It is often on the university website or in the syllabus.",
       "Write down what is allowed, what must be disclosed, and how.",
       "If something is unclear, write the question you would ask your teacher (Unit 8 shows how to email a teacher politely)."
     ], write:"Allowed… not allowed… disclosure… my question…"},
     {t:"Run the checklist on a full draft", how:[
       "Take your report draft from Lessons 1–4 (or any Japanese text you wrote).",
       "Go through the checklist in this lesson one row at a time, ideally after a break.",
       "Read it aloud slowly once, marking any conversion errors and spoken words."
     ], write:"Problems found in each area… fixes…"}
    ],
    proof:"A handwritten 400-character piece checked against the 原稿用紙 rules, notes on your course’s AI and plagiarism rules, and a checked draft."
   },
   read:[
    {book:"owg", where:"Section 12.5 “Writing Process: Integrating Research”", note:"Background reading in English on integrating sources honestly; the same principles apply to Japanese reports."}
   ]
  }
  ],
  checkpoint:["e1u7-q02","e1u7-q05","e1u7-q11","e1u7-q14","e1u7-q19","e1u7-q22","e1u7-q25","e1u7-q29","e1u7-q32","e1u7-q37","e1u7-q40","e1u7-q44"],
  cpBank:[
   {id:"e1u7-cp01", lesson:"e1u7-l1", level:2, q:"Aya’s task says 「次の文章を要約しなさい。」 She plans to summarize the text and then add a paragraph giving her own opinion. What is the best advice?", options:[
     {t:"Keep to a summary: 要約する asks for the main points in fewer words, not her view", ok:true, why:"The verb in the task tells Aya what to do. If the teacher also wanted an opinion, the task would ask for it (for example あなたの考えを述べなさい)."},
     {t:"Add the opinion, because every レポート must contain the writer’s 主張", why:"Many reports do argue, but the verb in this task asks only for a summary. Aya should follow the task."},
     {t:"Write mainly her opinion, with a short summary at the end", why:"With mostly opinion, Aya would be answering a different task. 要約する asks for the main points of the text."},
     {t:"Add her impressions (感想) instead, since impressions sound more polite than opinions", why:"A 要約 contains neither impressions nor opinions. It restates the text’s main points."}]},
   {id:"e1u7-cp02", lesson:"e1u7-l1", level:3, q:"A task says: 「A4・横書き、2000字程度。参考文献を3点以上挙げること。」 Which draft meets all the conditions?", options:[
     {t:"A4, 横書き, 1,980 characters, two references", why:"The length and format are fine, but 3点以上 means at least three references."},
     {t:"A4, 縦書き, 2,010 characters, four references", why:"The task asks for 横書き (horizontal writing), but this draft is in 縦書き."},
     {t:"A4, 横書き, 1,950 characters, three references", ok:true, why:"1,950 characters is close to “about 2,000” (程度). The format is right, and the draft has the three references it needs."},
     {t:"A4, 横書き, 3,100 characters, eleven references", why:"程度 means “about”, so the draft should have about 2,000 characters. Going far past that can lose points, however good the content is."}]},
   {id:"e1u7-cp03", lesson:"e1u7-l2", level:1, q:"Hasan’s はじめに contains 「では、なぜ地方の大学で留学生が増えているのだろうか。」 A friend says questions are not allowed in a report. Who is right?", options:[
     {t:"The friend: a report must never contain a question", why:"A rhetorical question in the introduction is normal in Japanese academic writing."},
     {t:"Hasan: a ～のだろうか question can set up what the report answers later", ok:true, why:"Hasan’s question presents the 問い. He has to answer it later, in the 本論 and the conclusion."},
     {t:"The friend: the question must be rewritten in です・ます", why:"The style isn’t a problem here. ～のだろうか is plain style, which fits a である report."},
     {t:"Hasan: questions are fine anywhere, even as the final sentence with no answer", why:"Hasan has to answer the question. If a report ends on an unanswered question, it has no claim."}]},
   {id:"e1u7-cp04", lesson:"e1u7-l2", level:2, q:"Kim’s 問い is 「大学生のアルバイト時間は学業成績と関係があるか」. Her reverse outline (the first sentence of each paragraph) reads: ① 近年、大学生のアルバイト時間が長くなっている。② 先行研究では、長時間のアルバイトが学習時間の減少につながると指摘されている。③ 大学の学生食堂は、周辺の飲食店より価格が安い。④ 公開データでは、週20時間以上働く学生の成績が低い傾向が見られる。 What does it show?", options:[
     {t:"Paragraph ① is unnecessary, because background never belongs in a report", why:"Background does belong in a report. It goes in はじめに, where it sets up the question."},
     {t:"The paragraphs are fine, because any true fact about students can go in", why:"Being true isn’t enough. Each paragraph should have one topic, and it must help answer the 問い."},
     {t:"Paragraph ④ should come first, because data always opens a report", why:"Reports usually open with the background, question and aim. Data supports the claim later, in the 本論."},
     {t:"Paragraph ③ doesn’t help answer the 問い, so it should be cut or rewritten", ok:true, why:"A reverse outline shows you the point of each paragraph. Canteen prices have nothing to do with work hours and grades."}]},
   {id:"e1u7-cp05", lesson:"e1u7-l3", level:2, q:"The original sentence in 小林（2019, p. 21） has a typing error (課 for 果): 「調査の結課、多くの学生が朝食をとっていなかった。」 Which direct quotation follows the usual conventions?", options:[
     {t:"小林（2019）は、「調査の結果、多くの学生が朝食をとっていなかった」（p. 21）と述べている。", why:"A direct quotation copies the source exactly. If you correct it without saying so, you change the source’s words. Keep the error and add （ママ）."},
     {t:"小林（2019）は、「調査の結課（ママ）、多くの学生が朝食をとっていなかった」（p. 21）と述べている。", ok:true, why:"This quotation copies the original exactly and marks the error with （ママ）. It also drops the final 。 before と and gives the page."},
     {t:"小林（2019）は、「調査の結課（ママ）、多くの学生が朝食をとっていなかった。」（p. 21）と述べている。", why:"When the quotation is inside your own sentence, before と, you drop the original’s final 。."},
     {t:"小林（2019）は、「調査の結課（ママ）、多くの学生が朝食をとっていなかった」と述べている。", why:"The page number is missing, and a direct quotation needs one."}]},
   {id:"e1u7-cp06", lesson:"e1u7-l3", level:3, q:"Lucía wants to introduce the view of 山田（2020） and then argue against it. Which pair of sentences does this best?", options:[
     {t:"山田（2020）は、留学生の孤立は語学力の問題であることを明らかにした。しかし、大学の支援体制を考えると、この主張には検討の余地がある。", why:"明らかにした tells the reader that Lucía accepts the finding, but her next sentence disagrees with it. Don’t use 明らかにする for a claim that you’ll reject."},
     {t:"山田（2020）は、留学生の孤立は語学力の問題だと言っている。しかし、大学の支援体制を考えると、この主張には検討の余地がある。", why:"言う sounds like speech. For a written source, use 述べる or a more precise verb."},
     {t:"山田（2020）は、留学生の孤立は語学力の問題であると主張している。しかし、大学の支援体制を考えると、この主張には検討の余地がある。", ok:true, why:"主張する presents a position that others might dispute. That lets Lucía disagree politely in the next sentence and give a reason."},
     {t:"山田（2020）によると、留学生の孤立は語学力の問題らしい。しかし、大学の支援体制を考えると、この主張には検討の余地がある。", why:"らしい is a spoken form for hearsay, and it sounds like gossip. Use という or a reporting verb."}]},
   {id:"e1u7-cp07", lesson:"e1u7-l5", level:2, q:"Ravi read an English article and translated its main argument into Japanese for his report. He gave no citation, because he chose all the Japanese words himself. What is the problem?", options:[
     {t:"None: translating into Japanese makes the text his own work", why:"Translating may feel like doing your own work, but the ideas, structure and evidence are still the author’s."},
     {t:"It is fine as long as the Japanese is in である style", why:"The style of the Japanese doesn’t change whose ideas they are. The argument and its structure are still the author’s, so Ravi needs a citation."},
     {t:"He only needs a citation if he quotes the words in 「」", why:"Indirect quotations, in your own words, need a source too. You have to cite anything that you take from a source."},
     {t:"It is plagiarism: a translated passage needs a citation too", ok:true, why:"Translating without citing is one of the forms of 剽窃. Ravi should report the idea with its source, as an indirect quotation."}]},
   {id:"e1u7-cp08", lesson:"e1u7-l4", level:1, q:"Hana cites a paper by three authors, 山田・佐藤・中村 (2018). In many Japanese author–year styles, how is it cited in the text?", options:[
     {t:"山田ほか（2018）", ok:true, why:"In many styles, you cite three or more authors with the first author’s family name and ほか, the Japanese equivalent of et al."},
     {t:"山田 et al.（2018）", why:"In Japanese text, ほか replaces the English et al."},
     {t:"中村ほか（2018）", why:"A citation starts with the first author’s name, in the order in which the paper lists them. Here that isn’t 中村."},
     {t:"山田・佐藤（2018）", why:"This leaves out the third author without telling the reader. You name both authors when there are two, but for three or more you use ほか."}]},
   {id:"e1u7-cp09", lesson:"e1u7-l4", level:2, q:"Ravi must place 角田（2017） in a reference list ordered by 五十音順. He knows that 角田 can be read かくた or つのだ. What should he do?", options:[
     {t:"Choose the more common reading, since either one is accepted", why:"五十音順 follows how this author’s name is actually read, and different families read 角田 differently."},
     {t:"Order it by the number of strokes in the kanji instead", why:"五十音順 goes by the reading (あいうえお order), not by how the name is written."},
     {t:"Check its reading in the 奥付 or a library catalog", ok:true, why:"The order goes by the reading, and names with the same kanji can be read differently. That’s why Ravi should check a reliable source."},
     {t:"Put it at the end of the list, after all the English sources", why:"Japanese works come first, in 五十音順, and then works in other languages. A Japanese author belongs in the Japanese part, sorted by the reading."}]},
   {id:"e1u7-cp10", lesson:"e1u7-l4", level:3, q:"Sun-hee is handwriting an exam essay on 縦書き 原稿用紙. She plans to write 「2025年の調査では、45%の学生が回答した。」 What should she change?", options:[
     {t:"Nothing: Arabic digits turn vertical by themselves in 縦書き", why:"Even word processors don’t convert digits, and on handwritten 原稿用紙 nobody does it for you. In 縦書き, Sun-hee should write kanji numerals."},
     {t:"Write two Arabic digits in each square, as in 横書き", why:"Two digits per square is common advice for 横書き. In 縦書き, you use kanji numerals."},
     {t:"Change 、 and 。 to ， and ． because the essay is academic", why:"In 縦書き, the punctuation pair is always 、。, even in an academic essay."},
     {t:"Use kanji numerals: 二〇二五年 and 四五パーセント (or 四十五パーセント)", ok:true, why:"In 縦書き, you usually write numbers as kanji numerals. The punctuation 、。 stays as it is."}]},
   {id:"e1u7-cp11", lesson:"e1u7-l5", level:1, q:"On 原稿用紙, Sione’s sentence ends in the 20th square of a line, so its 。 would fall in the first square of the next line. What should he do?", options:[
     {t:"Write 。 in the first square of the next line", why:"A line must never start with 、 or 。."},
     {t:"Write 。 in the last square with the final character", ok:true, why:"This is the standard rule, so that no line starts with 、 or 。. (Some guides write it just outside the grid instead.)"},
     {t:"Leave out the 。 at the end of that sentence", why:"Every sentence still needs its 。. Sione only has to change where he puts it."},
     {t:"Rewrite the whole paragraph so that it ends earlier", why:"Sione doesn’t need to rewrite anything. There’s a simple rule for where the 。 goes."}]},
   {id:"e1u7-cp12", lesson:"e1u7-l5", level:3, q:"Kenji asks a chatbot for sources on his topic. It lists three Japanese papers with authors, years and journal names. He cites all three without opening them. What is the main problem?", options:[
     {t:"AI tools can invent references; he should cite only what he has read", ok:true, why:"This is like 孫引き: if you cite what you haven’t checked, you pass on errors. With AI, the paper may not exist at all."},
     {t:"Nothing: chatbots only list papers that exist in real databases", why:"AI tools can invent references that look completely real."},
     {t:"He only needs to add the chatbot itself to his reference list as well", why:"If Kenji lists the chatbot, he’s still citing papers that he hasn’t read. The papers may not even exist."},
     {t:"Nothing, as long as the papers are in Japanese", why:"The language doesn’t matter. Kenji has to check that each source exists and says what he reports."}]}
  ],
  codex:[
   {id:"japanese-report-structure", title:"Japanese reports: kinds, questions and structure", aka:["レポートの書き方","序論・本論・結論","はじめに・おわりに","期末レポート","卒業論文"], tags:["academic Japanese","writing","reports"], summary:"What a レポート is (and how it differs from a 感想文), the three common kinds, reading the task, building a 問い and 主張, and the three-part structure with its standard phrases.",
    levels:{
     starter:[
      "A **レポート** is the most common writing assignment at Japanese universities. It answers a question with evidence and reasoning. It is not a 感想文 (an essay about your impressions), which is what many students write at school, and what many first reports accidentally become.",
      "Reports come in three common kinds: **説明型** (explain something accurately), **論証型** (argue a position) and **報告型** (report an experiment, survey or visit). The task verb tells you which: 説明しなさい, 論じなさい, 報告しなさい.",
      "Every report has three parts: **序論** (or はじめに), **本論** and **結論** (or おわりに). The introduction gives the background, the question and the aim; the body gives evidence; the conclusion sums up and answers the question.",
      {key:"A report answers a question (問い) with a claim (主張) backed by evidence (根拠), in three parts."}
     ],
     builder:[
      {table:[["Part","Jobs","Typical phrases"],["序論 / はじめに","背景, 問い, 目的, 構成の予告","近年、～が注目されている。本レポートの目的は、～を明らかにすることである。以下、まず～、次に～。"],["本論","Evidence and reasoning, one point per section or paragraph","第一に、～。～によると、～。この結果から、～ことがわかる。"],["結論 / おわりに","まとめ, answer to the question, 今後の課題","以上、本レポートでは～について検討した。今後の課題として、～が挙げられる。"]]},
      "Read the task twice: once for the verb (説明する, 論じる, 考察する, 比較する, 要約する), once for the conditions: 字数 (程度, 以内, 以上), format (A4, 横書き, a cover or header with 学籍番号 and name), deadline and submission method, number of sources.",
      "Turn the topic (テーマ) into a question (問い) that evidence can answer in the length you have: なぜ～のか, ～といえるか, ～すべきか. Then decide your answer, the 主張, and state it early: 本レポートでは、～と主張する.",
      "Japanese reports rarely use 私; 本レポートでは, 本稿では and 筆者は are the usual ways to refer to the report and the writer. Plan with an outline (1., 1.1 and (1), or 第1章・第1節 in theses) before writing paragraphs.",
      "Common slips: a list of quotations with no argument of your own; a topic but no question; a claim that appears only at the end; personal feelings used as evidence; a conclusion that opens a new topic; ignoring the 字数 or format. Each is easy to catch if you reread with the 問い in front of you."
     ],
     pro:[
      "The 説明型・論証型・報告型 classification is a teaching tool used in many Japanese writing guides and first-year writing courses; the names vary (for example 調査報告型 or 意見論述型), and real tasks often combine types. Lab reports (実験レポート) follow a fixed order close to a paper: 目的・方法・結果・考察, sometimes with 原理 or 結論. Longer theses (卒業論文, 修士論文) add a literature review (先行研究) and a methods section, and are usually organized into chapters (章) and sections (節); see {{japanese-paper-structure}}.",
      "Proportions are a matter of judgment. A common rough guide gives the introduction and conclusion about a tenth each in a short report, with the rest in the body; it is not a fixed rule. What is consistently taught is that the conclusion introduces nothing new except clearly labeled limitations (今後の課題).",
      "Japanese essays and columns sometimes delay the main point (起承転結 is often cited as a traditional pattern for essays and stories). Academic writing guides in Japan generally advise against it for reports: state the question and the aim in the introduction, and the answer clearly in the conclusion. Learners from writing traditions that build slowly toward a point, and learners from English-medium traditions that state a thesis early, will both find parts of this familiar.",
      "Length rules use characters (字), not words. 「～字以内」 is a maximum; 「～字程度」 is approximate, and teachers differ on how much variation they accept; 「～字以上」 is a minimum. Word processors count spaces and half-width characters in their own ways, so ask what counts if the limit is tight."
     ]},
    related:["japanese-paragraphs","quoting-in-japanese","japanese-paper-structure","academic-writing"],
    read:[{book:"owg", where:"Section 10.3 “Glance at Genre: Thesis, Reasoning, and Evidence”"}],
    sources:[{t:"大阪大学 全学教育推進機構『阪大生のためのアカデミック・ライティング入門』(3rd ed., 2018 printing)", url:"https://ir.library.osaka-u.ac.jp/repo/ouka/all/54607/2018_academicwriting_large_bwrev.pdf"}], checked:"2026-11"},

   {id:"japanese-paragraphs", title:"Paragraphs in Japanese academic writing", aka:["段落","パラグラフ","中心文","支持文","一字下げ"], tags:["academic Japanese","writing","paragraphs"], summary:"How a Japanese academic paragraph is built (中心文, 支持文, closing sentence), one topic per paragraph, the one-character indent, and linking paragraphs with 接続詞.",
    levels:{
     starter:[
      "A **段落** (*danraku*, paragraph) holds one topic. In academic Japanese it usually starts with a **中心文** (the sentence that states the point, like an English topic sentence), followed by **支持文** (supporting sentences: evidence, examples, explanation), and sometimes a closing sentence.",
      "On the page, each paragraph starts on a new line, **one character in** (一字下げ). Inside a paragraph, sentences run on without line breaks and without spaces after 「。」. A new line means a new topic.",
      "Why it matters: readers of academic Japanese, like readers of English, often skim the first sentence of each paragraph to follow the argument. If each paragraph has one clear point at its start, a reader can follow your whole report quickly.",
      {key:"One topic per paragraph, point first, indented one character, new line only when the topic changes."}
     ],
     builder:[
      {table:[["Part","Example"],["中心文","アルバイトの長時間化は、学習時間の減少につながる可能性がある。"],["支持文","佐藤（2021）の調査では、週20時間以上働く学生は、授業外の学習時間が短かった。"],["支持文","また、深夜のアルバイトは睡眠不足を招くと指摘されている（田中 2019）。"],["Closing","したがって、アルバイトの時間帯にも注目する必要がある。"]]},
      "(These are practice sources.) Test a paragraph by reading only its first sentence: does it say what the paragraph shows? Then check that every other sentence supports that point. A sentence on a different topic goes to another paragraph.",
      "In a word processor, indent by typing one full-width space or by setting a one-character first-line indent. Headings are not indented. Avoid pressing Enter after every sentence, a habit from chat apps that hides the structure.",
      "Link paragraphs with 接続詞 at their start: まず・次に・最後に, 第一に・第二に, さらに・また, 一方・しかし, 以上のように. Avoid spoken openers (でも, だから, sentence-initial なので). A reverse outline (the first sentence of every paragraph, listed) shows whether the argument flows.",
      "Length: no fixed number, but a one-sentence paragraph rarely makes and supports a point, and a paragraph that fills a page usually holds two topics. If you can’t state a paragraph’s point in one sentence, split it."
     ],
     pro:[
      "Japanese university writing guides teach the paragraph (パラグラフ) explicitly, often using both the Japanese terms 中心文・支持文 and the English-derived トピック・センテンス・サポート・センテンス. The closing sentence (結びの文 or コンクルーディング・センテンス) is usually presented as optional. This is partly an import from English composition teaching; traditional Japanese prose divides 段落 more loosely and may place the main point late.",
      "Guides avoid fixed lengths, but a one-sentence paragraph rarely makes and supports a point, and a paragraph that fills a page usually holds two topics. In handwritten 原稿用紙 essays, very short paragraphs also waste squares, since each new paragraph leaves the rest of the line blank.",
      "Some templates and web texts separate paragraphs with a blank line instead of an indent. In reports and theses, the indent is standard; a blank line on its own is less usual, though some templates use both. Follow the template if there is one.",
      "Cohesion inside a paragraph comes from [[shiji-shi|指示語]] (この, その, こうした) and repeated key terms as much as from [[setsuzokushi|接続詞]]; Unit 5 introduces both."
     ]},
    related:["japanese-report-structure","japanese-signposts","paragraph-structure"],
    read:[{book:"owg", where:"Section 10.6 “Editing Focus: Paragraphs and Transitions”"}],
    sources:[{t:"大阪大学 全学教育推進機構『阪大生のためのアカデミック・ライティング入門』(paragraph section)", url:"https://ir.library.osaka-u.ac.jp/repo/ouka/all/54607/2018_academicwriting_large_bwrev.pdf"},{t:"OpenStax Writing Guide with Handbook, 10.6 Editing Focus: Paragraphs and Transitions", url:"https://openstax.org/books/writing-guide/pages/10-6-editing-focus-paragraphs-and-transitions"}], checked:"2026-11"},

   {id:"quoting-in-japanese", title:"Quoting and reporting sources in Japanese", aka:["引用","直接引用","間接引用","孫引き","ブロック引用"], tags:["academic Japanese","writing","sources"], summary:"Direct quotation with 「」, 『』 inside quotations, block quotations, indirect quotation with ～によると and ～と述べている, reporting verbs and their tense, 孫引き, and the conditions for quotation in Japanese copyright law.",
    levels:{
     starter:[
      "**引用** (*in’yō*) means using someone else’s words or ideas with the source shown. A **直接引用** copies the exact words inside 「」. With a practice source: 山田（2020）は、「大学の学びは、問いを持つことから始まる」（p. 15）と述べている。 A **間接引用** reports the idea in your own words, without 「」 but with the source: 山田（2020）によると、～という。",
      "Most citing in reports is indirect. Quote word for word only when the exact words matter. Either way, the source must be shown, or it is plagiarism.",
      "Reporting verbs such as 述べる (state), 指摘する (point out) and 主張する (argue) tell the reader what the source did. Quoting what you only saw quoted in another book (孫引き) is avoided: read the original, or show both sources.",
      {key:"Exact words go in 「」 with a page; ideas in your own words still need the source."}
     ],
     builder:[
      {list:["Copy direct quotations exactly; mark an error in the original with （ママ）.","Drop the original’s final 「。」 before と: 「～始まる」と述べている.","Change 「」 inside a quotation to 『』.","Show omissions with （中略） or 「……」.","Set a long quotation (often more than two or three lines) as a block. Leave a blank line before and after it, indent it, leave out 「」, and give the source after it."]},
      {table:[["Verb","Signals"],["述べる","neutral statement"],["指摘する","a problem or overlooked fact, treated as valid"],["主張する","a position others may dispute"],["示す","what data or results show"],["明らかにする","a finding the writer accepts"],["提唱する","a new theory or concept"]]},
      "The ている form (述べている) is the usual default for published work; the past (述べた) is also correct, often for a statement at a particular time. Avoid 言っている and the hearsay forms ～らしい and ～とのことだ in reports.",
      "**孫引き** (quoting what you only saw quoted elsewhere) passes on others’ mistakes. Read the original; if you can’t, show both, for example （山田 2020: 34 より再引用）.",
      "After a source, add your own comment so readers can tell who is speaking: この指摘は～という点で重要である (agree and build), ただし、この調査は～に限られている (limit), しかし、～を考えると、この主張には検討の余地がある (disagree politely)."
     ],
     pro:[
      "Japan’s Copyright Act (著作権法) permits quotation of published works in Article 32 when it conforms to fair practice and stays within a scope justified by the purpose, such as reporting, criticism or research. The Agency for Cultural Affairs’ explanation lists practical points: the quotation must be necessary; the quoted part must be clearly distinguished from your own text (for example with 「」); your own text must be the main part and the quotation subordinate (主従関係); and the source must be indicated (出所の明示), as required by Article 48. University rules on plagiarism go further: they require citation of ideas and data too, not only quoted words.",
      "Formats for page numbers and secondary citations vary by field: （p. 15）, （15頁）, （山田 2020: 15）, （山田, 2020, p. 15）; and for 孫引き, 「…より再引用」, 「…による」 or the patterns of an international style such as APA’s “as cited in”. Some styles list only the source you read; others list both. Follow your style guide.",
      "Emphasis that you add must be marked (傍点は引用者による, 強調は引用者); translations you make from a foreign-language source should be marked as yours (引用者訳 or 筆者訳) in many styles.",
      "Choosing reporting verbs is part of your stance. 明らかにした commits you to the finding; 主張している keeps distance; 指摘している accepts that the point deserves attention. Unit 6 shows how to read these signals in others’ writing."
     ]},
    related:["japanese-references","quote-paraphrase-summary","using-sources-in-language","japanese-plagiarism-ai"],
    read:[{book:"owg", where:"Section 12.6 “Editing Focus: Integrating Sources and Quotations”"}],
    sources:[{t:"文化庁「著作物が自由に使える場合」(explanation of Copyright Act Article 32 on quotation)", url:"https://www.bunka.go.jp/seisaku/chosakuken/seidokaisetsu/gaiyo/chosakubutsu_jiyu.html"},{t:"大阪大学 全学教育推進機構『阪大生のためのアカデミック・ライティング入門』(quotation section)", url:"https://ir.library.osaka-u.ac.jp/repo/ouka/all/54607/2018_academicwriting_large_bwrev.pdf"}], checked:"2026-11"},

   {id:"japanese-references", title:"Reference lists in Japanese", aka:["参考文献","引用文献","文献リスト","SIST 02","五十音順"], tags:["academic Japanese","writing","citation"], summary:"Why there is no single Japanese referencing standard, a common author–year pattern with 『』 and 「」, numbered systems, SIST 02 and its status, and ordering by 五十音順.",
    levels:{
     starter:[
      "Japanese reports end with a list of sources, usually headed **参考文献**. There is no single national style: your teacher, department or journal decides the format.",
      "A common pattern in the humanities and social sciences: author, year in parentheses, then the title, with **『』 for books and journals** and **「」 for articles and chapters**: 山田花子（2020）『大学で学ぶということ』〇〇出版。 In the text you cite 山田（2020） or （山田 2020）.",
      "Japanese entries are often listed in **五十音順**, the あいうえお order of the authors’ names by their reading, followed by other-language works in alphabetical order.",
      {key:"Find your rules, follow one format consistently, and make the list match the citations in the text."}
     ],
     builder:[
      {table:[["Type","Example (practice sources)"],["Book","山田花子（2020）『大学で学ぶということ』〇〇出版。"],["Article","佐藤健（2021）「大学生の学習時間とアルバイト」『〇〇大学教育研究紀要』第12号、45–60頁。"],["Chapter","田中一郎（2019）「地域の図書館の役割」鈴木明編『学びの場を考える』〇〇書房、23–41頁。"],["Web page","〇〇市（2024）「外国人住民のための生活ガイド」URL（2026年10月1日閲覧）"]]},
      "In the text, write 山田（2020）は… or （山田 2020）, and add a page as （山田 2020: 45）. For two authors, write 山田・佐藤（2019）. For three or more, many styles use 山田ほか（2018）. Sciences often use numbers instead: …と報告されている[3]。 with a list in citation order.",
      "Some teachers separate **引用文献** (works cited) from **参考文献** (works consulted); others use one list. Either way, every citation must appear in the list with matching author and year.",
      "五十音順 goes by reading, so check readings you are unsure of (the book’s 奥付, the journal’s site, or NDL Search). Sorting by another reading of the first kanji puts names such as 長谷川 (はせがわ) in the wrong place.",
      "Elements that almost every Japanese style requires: author, year, title, and where the work appeared (publisher; or journal with volume or issue and pages); for web pages, the URL and the date viewed. Elements that vary: where the year goes, the separators between parts, 頁 or pp., and whether 『』 and 「」 are used."
     ],
     pro:[
      "**SIST 02** (参照文献の書き方), one of the SIST standards issued by the Japan Science and Technology Agency (JST) for science and technology information, was last revised in 2007. JST states that the SIST project ended at the end of fiscal year 2011 and that the documents will not be updated. Many university libraries still cite it in guides, and some journals’ rules derive from it, but it is no longer maintained; refer to it only when your rules point to it.",
      "Japanese journals publish their own 執筆要領 or 投稿規定, which often differ in small details: year in parentheses after the author or at the end; commas, periods or 、。 between elements; 頁 or pp.; whether 『』 and 「」 are used. Many fields use an international style (APA in psychology, for example), sometimes with a Japanese adaptation. A reference manager with the right citation style file (CSL) helps, but Japanese metadata often comes out with errors: missing readings, wrong name order, wrong brackets.",
      "Mixed-language lists: one common practice lists Japanese works first in 五十音順 and then other-language works alphabetically; another sorts everything alphabetically by romanized name. Romanization itself varies (Hepburn and other systems; long vowels marked or not), which is one reason guides prefer 五十音順 for Japanese works.",
      "Web sources need a date of access (閲覧日 or 参照日) in most Japanese styles, because pages change. Where a DOI exists (J-STAGE articles often have one), many styles prefer it to a URL."
     ]},
    related:["quoting-in-japanese","japanese-punctuation-numbers","citation-styles","finding-japanese-research"],
    sources:[{t:"JST SIST (科学技術情報流通技術基準): SIST 02 参照文献の書き方 (SIST project ended FY2011)", url:"https://jipsti.jst.go.jp/sist/pdf/SIST02.pdf"},{t:"新潟大学附属図書館「参考文献の書き方」(SIST 02 examples, based on the 2007 edition; PDF)", url:"https://www.lib.niigata-u.ac.jp/learning_support/doc/20210709-3.pdf"}], checked:"2026-11"},

   {id:"japanese-punctuation-numbers", title:"Japanese punctuation, numbers and character widths", aka:["句読点","句点","読点","全角・半角","縦書き・横書き","公用文作成の考え方"], tags:["academic Japanese","writing","notation"], summary:"The punctuation pairs 、。 ，． and ，。, what the 2022 official guidance says, brackets and other marks, full-width and half-width characters, and what changes in vertical writing.",
    levels:{
     starter:[
      "Japanese ends sentences with the **句点** 「。」 and marks pauses with the **読点** 「、」. In horizontal writing, some fields use 「，」 and 「．」 instead, and some use 「，」 with 「。」. All three pairs are in real use; **mixing them in one document is the mistake**.",
      "Japanese characters are **全角** (full-width, a square each). Digits and Latin letters are normally **半角** (half-width) but also exist in full-width forms. Choose one width for digits and keep it.",
      "Japanese also uses its own brackets: 「」 for quotations and article titles, 『』 for book titles and quotations inside quotations. And it can be written horizontally (横書き, most reports) or vertically (縦書き, some humanities work and many exams), which changes how numbers are written.",
      {key:"One punctuation pair, one width for digits, everywhere in the document."}
     ],
     builder:[
      {table:[["Pair","Common in"],["、。","most writing, humanities, social sciences"],["，．","many science and engineering papers"],["，。","some textbooks and official documents"]]},
      "Japan’s current guidance for official writing, 公用文作成の考え方 (2022), uses 「。」 and 「、」 as the rule, allows 「，」 in horizontal writing, and asks that a document not mix them. It also says 「．」 is not used as a period except where academic or specialist needs require it.",
      "Other marks: 「」 is for quotations and article titles; 『』 is for book and journal titles and for quotations inside quotations; （） are full-width parentheses; ・ (中黒) goes between parallel nouns and between parts of foreign names; ～ marks ranges. Japanese has no spaces between words or after 、。.",
      "Widths: kanji, kana and Japanese punctuation are full-width; never use half-width katakana (ｱｲｳ) in reports. For digits and Latin letters, many guides prefer half-width (2026年, 45%), some full-width; be consistent. In 縦書き, use kanji numerals (二〇二六年) and always 、。."
     ],
     pro:[
      "公用文作成の考え方 (文化審議会建議, January 7, 2022) replaced 公用文作成の要領 (a 1951 recommendation, sent to ministries by the Cabinet Secretariat in 1952) as the government’s reference for official documents; a Cabinet notice of January 11, 2022, abolished the old guideline. Part Ⅰ, 5 (1) of the 建議 states: 句点には「。」（マル）読点には「、」（テン）を用いることを原則とする。横書きでは、読点に「，」（コンマ）を用いてもよい。ただし、一つの文書内でどちらかに統一する。 Its explanation adds that 「，」 may be used in horizontal writing depending on circumstances, that the two should not be mixed, that 「．」 is not used as a period except where academic or specialist needs require it, and that Western-language text uses 「,」 and 「.」. The old 要領 had said that horizontal official writing uses 「，」 as the comma (with 「。」), which is one reason the ，。 combination is still seen in official documents and some textbooks.",
      "On digits (item 4「数字の使い方」), the guidance uses Arabic numerals in horizontal writing, sets no fixed rule for full-width or half-width, asks for consistency within a document, notes that mixing can produce uneven spacing depending on the font, and recommends half-width digits for data and amounts, partly because full-width digits may not be processed as numbers.",
      "These are rules for government writing, not for universities or journals, but they show the current official view and are widely referenced. Science and engineering journals often specify ，． in their 投稿規定; humanities journals more often specify 、。. Japanese input methods have a setting for the punctuation pair (look for 句読点 in the IME settings), which prevents accidental mixing.",
      "In 縦書き, fonts draw rotated forms of brackets and dashes, numbers are written in kanji (either 二〇二六 digit by digit or 二千二十六 with place values; styles differ), and short Latin sequences may be set upright with 縦中横. Word processors do not convert digits to kanji automatically."
     ]},
    related:["japanese-references","genkou-youshi","written-vs-spoken-japanese"],
    read:[{book:"koyobun", where:"Part Ⅰ, item 4「数字の使い方」 and item 5「符号の使い方」"}],
    sources:[{t:"文化審議会「公用文作成の考え方（建議）」2022 (PDF)", url:"https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93651301_01.pdf"},{t:"文化庁「公用文作成の考え方」 (建議 and 解説, PDF)", url:"https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/hokoku/pdf/93731901_01.pdf"}], checked:"2026-11"},

   {id:"genkou-youshi", title:"原稿用紙 (Japanese manuscript paper)", aka:["genkō yōshi","400字詰め原稿用紙","manuscript paper rules","小論文"], tags:["academic Japanese","writing","exams"], summary:"The squared paper used for handwritten essays and exams, and the rules standard guides agree on: one character per square, indents, small kana, punctuation never at the start of a line, and more.",
    levels:{
     starter:[
      "**原稿用紙** is paper with a grid of squares, one character per square. The usual sheet is **400字詰め** (20 × 20). It is still used for 小論文 in entrance exams, essay exams and some handwritten assignments.",
      {list:["Leave the first square blank at the start of the text and of each paragraph.","Every character takes a square, including small kana (っ, ゃ), 「ー」, and punctuation and brackets.","Never start a line with 「、」 or 「。」: put it with the last character of the line above, or just outside the grid."]},
      {key:"One character per square, indent each paragraph, and keep punctuation off the start of a line."}
     ],
     builder:[
      {table:[["Item","Rule"],["Paragraph start","Leave one square blank"],["Small kana (っ ゃ ゅ ょ)","One square; lower left in 横書き, upper right in 縦書き"],["、。 and closing brackets","One square; never the first square of a line"],["。 before 」","Many guides write them together in one square (。」)"],["…… and ――","Two squares each"],["Numbers","Kanji numerals in 縦書き; Arabic digits in 横書き, often two per square"]]},
      "Counting is exact: a sentence of 32 characters, plus an indent, uses 33 squares, whatever the characters are. Exam limits such as 「400字以内」 usually mean the squares used, including punctuation and indents.",
      "A new paragraph leaves the rest of the previous line empty. Because many exams read the limit straight off the grid, those empty squares often count toward the space you have used, so very short paragraphs cost space in a tight limit.",
      "Title and name: a common layout puts the title on line 1 a few squares in and the name on line 2 ending one square from the bottom, but exam sheets often provide separate boxes. The sheet’s instructions come first."
     ],
     pro:[
      "Japanese students learn 原稿用紙 conventions in elementary school 国語, so markers at every level notice errors quickly. The rules above are those standard guides agree on. Details vary: where exactly the title starts, whether a 「。」 at the end of a line is written inside the last square with the character or just outside the grid (ぶら下げ), how digits and Latin letters are fitted in 横書き, and how dialogue is laid out in creative writing.",
      "Rules about opening brackets at the end of a line, about 「ー」 orientation in vertical writing (it is drawn vertically), and about correcting mistakes in exams (erase cleanly; insertion marks vary) are taught differently in different guides; follow your teacher or the exam’s instructions.",
      "Word processors can emulate 原稿用紙 (for example a manuscript-paper layout in Japanese versions of Word), which helps practice counting, but typed reports follow typed conventions: no rule against punctuation at line starts is needed, because the software handles line-breaking rules (禁則処理) automatically.",
      "For exam practice: many guides advise filling most of the allowed space (often at least about eight tenths) and never exceeding the last square. Teachers vary, so check their advice."
     ]},
    related:["japanese-punctuation-numbers","japanese-paragraphs"],
    sources:[{t:"York University, “How to use genkooyooshi” (Japanese language homework sheet, PDF)", url:"https://buna.yorku.ca/japanese/ejlt/homework/hw22_how_genkooyooshi.pdf"},{t:"さいたま市 国語ワークシート「原稿用紙の使い方」(primary school, PDF)", url:"https://www.city.saitama.lg.jp/003/002/008/006/p031346_d/fil/13-shou34-gennkoyoshi.pdf"}], checked:"2026-11"},

   {id:"japanese-plagiarism-ai", title:"Plagiarism, AI and translation tools in Japanese writing", aka:["剽窃","盗用","コピペ","自己剽窃","生成AI","機械翻訳"], tags:["academic Japanese","writing","integrity"], summary:"Plagiarism in the forms Japanese universities name (コピペ, translation without citation, changing endings, self-plagiarism, ghost-writing), and honest use of generative AI and machine translation.",
    levels:{
     starter:[
      "**剽窃** (*hyōsetsu*) or **盗用** means presenting others’ words or ideas as your own. In Japanese universities it includes copy-paste (コピペ) without citation, translating a source without citing it, changing a few endings of someone else’s text, reusing your own earlier report without permission, and having someone (or something) else write your work.",
      "Generative AI (生成AI) and machine translation (機械翻訳) are allowed in some courses and forbidden in others. Follow your course’s rules, say how you used a tool if asked, and never submit a tool’s text as your own writing.",
      {key:"Cite everything you take, use tools only as allowed and disclose them, and keep your own voice."}
     ],
     builder:[
      {table:[["Form","Why it counts"],["コピペ without 「」 and source","Someone else’s words presented as yours"],["Translation without citation","Someone else’s ideas, structure and evidence"],["Changing only endings","The original’s wording and structure remain (patchwriting)"],["自己剽窃","Earlier work presented as new, without permission"],["代筆 (ghost-writing), including AI-written text","The writing is not yours"]]},
      "Honest uses of tools, where a course allows them, usually involve your judgment at every step: looking up a word, checking whether a phrase is 話し言葉, asking for example sentences and confirming them in a dictionary. Check every output: AI tools invent references and mix registers.",
      "When disclosure is required, a short note is common: 本レポートの作成にあたり、表現の確認に生成AI（ツール名）を使用した。 Follow the exact form your course asks for.",
      "Translation needs special care. A passage translated from an English source needs a citation like any paraphrase, and a report written in another language and machine-translated is not your Japanese writing. When the rules are unclear, ask before you submit, not after."
     ],
     pro:[
      "Universities in Japan treat plagiarism in assignments and exams as 不正行為 (misconduct); sanctions vary between institutions and range from a failed assignment to loss of the credits for all courses taken that term or suspension (停学) at some universities, and in research to formal misconduct findings (捏造・改ざん・盗用 are the three named forms of research misconduct; see [[fabrication]]). Many universities also use similarity-checking software, especially for theses.",
      "Since 2023 many Japanese universities have issued statements or guidelines on generative AI. They differ: some leave decisions to each course, some require disclosure, some forbid AI in assessed writing unless allowed. Language courses often have stricter rules than content courses because the writing itself is being assessed. Ask when unclear; Unit 8 shows how to write to a teacher.",
      "Machine translation raises a specific problem for learners. Writing in your first language and translating it means the Japanese is not yours, even if the ideas are. Most courses that assess Japanese writing do not accept this unless they say so. Translation tools also choose register poorly, mixing です・ます and である, and render technical terms inconsistently.",
      "Research Skills covers plagiarism and AI policies in research in more depth: {{plagiarism}}, {{ai-research-policies}}; Academic English covers language tools in {{ai-language-tools}}."
     ]},
    related:["quoting-in-japanese","plagiarism","ai-research-policies","ai-language-tools"],
    sources:[{t:"文化庁「著作物が自由に使える場合」(quotation and source attribution)", url:"https://www.bunka.go.jp/seisaku/chosakuken/seidokaisetsu/gaiyo/chosakubutsu_jiyu.html"},{t:"OpenStax Writing Guide with Handbook, 12.5 Writing Process: Integrating Research", url:"https://openstax.org/books/writing-guide/pages/12-5-writing-process-integrating-research"}], checked:"2026-11"}
  ],
  terms:[
   {id:"repooto", term:"レポート (repōto)", def:"A written university assignment that answers a question with evidence and reasoning, usually in である style. Not the same as a 感想文 (an essay about personal impressions).", codex:"japanese-report-structure"},
   {id:"ronbun-shiken", term:"論文試験 and 小論文 (ronbun shiken, shōronbun)", def:"An essay exam, and the short essay written in one. Common in entrance and some course or public-service exams, often handwritten on 原稿用紙 within a character limit.", codex:"genkou-youshi"},
   {id:"hajimeni", term:"はじめに (hajimeni)", def:"“Introduction”: a common heading for the first part of a report or paper, used instead of 序論. It gives the background, question, aim and structure.", codex:"japanese-report-structure"},
   {id:"owarini", term:"おわりに (owarini)", def:"“Closing”: a common heading for the last part of a report or paper, used instead of 結論. It sums up, answers the question and names remaining issues (今後の課題).", codex:"japanese-report-structure"},
   {id:"danraku", term:"段落 (danraku)", def:"A paragraph: a group of sentences on one topic, starting on a new line with a one-character indent (一字下げ).", codex:"japanese-paragraphs"},
   {id:"chuushinbun", term:"中心文 (chūshinbun)", def:"The sentence that states a paragraph’s main point, like an English topic sentence. In academic Japanese it usually comes first, followed by supporting sentences (支持文).", codex:"japanese-paragraphs"},
   {id:"chokusetsu-inyou", term:"直接引用 (chokusetsu in’yō)", def:"Direct quotation: copying a source’s exact words, inside 「」 (or as an indented block if long), with the source and page.", codex:"quoting-in-japanese"},
   {id:"kansetsu-inyou", term:"間接引用 (kansetsu in’yō)", def:"Indirect quotation: reporting a source’s idea in your own words, without 「」 but with the source, often with ～によると or ～と述べている.", codex:"quoting-in-japanese"},
   {id:"magobiki", term:"孫引き (magobiki)", def:"Quoting a source you only saw quoted in another source, as if you had read the original. Avoid it; read the original, or show both sources.", codex:"quoting-in-japanese"},
   {id:"sankou-bunken", term:"参考文献 (sankō bunken)", def:"The list of sources at the end of a Japanese report or paper. Its format and order depend on the teacher, department or journal.", codex:"japanese-references"},
   {id:"inyou-bunken", term:"引用文献 (in’yō bunken)", def:"Works cited in the text. Some teachers want them listed separately from 参考文献 (works consulted); others use one list for everything.", codex:"japanese-references"},
   {id:"genkou-youshi-term", term:"原稿用紙 (genkō yōshi)", def:"Japanese manuscript paper with a grid of squares, one character per square; the usual sheet has 400 squares (20 × 20).", codex:"genkou-youshi"},
   {id:"kuten", term:"句点 (kuten)", def:"The Japanese period 「。」, which ends a sentence. Some science fields use 「．」 instead in horizontal writing.", codex:"japanese-punctuation-numbers"},
   {id:"touten", term:"読点 (tōten)", def:"The Japanese comma 「、」, which marks a pause inside a sentence. In horizontal writing 「，」 is also used; a document should use only one.", codex:"japanese-punctuation-numbers"},
   {id:"kakko", term:"括弧 (kakko)", def:"Brackets. In academic Japanese, 「」 marks quotations and article titles, 『』 book and journal titles and quotations inside quotations, and （） notes and citations.", codex:"japanese-punctuation-numbers"},
   {id:"zenkaku-hankaku", term:"全角・半角 (zenkaku, hankaku)", def:"Full-width characters take a square the size of a kanji; half-width ones take half of it. Digits and Latin letters exist in both; use one width consistently.", codex:"japanese-punctuation-numbers"},
   {id:"hyousetsu", term:"剽窃 (hyōsetsu)", def:"Plagiarism: presenting someone else’s words or ideas as your own, including by copy-paste, translation without citation or only changing sentence endings.", codex:"japanese-plagiarism-ai"}
  ],
  bank:[
   /* ---- Lesson 1 ---- */
   {id:"e1u7-q01", lesson:"e1u7-l1", level:1, q:"What is the main difference between a レポート and a 感想文?", options:[
     {t:"A レポート argues from evidence; a 感想文 describes personal impressions", ok:true, why:"A レポート answers a question with evidence and reasoning. Japanese writing guides stress this core difference: 「レポートは感想文ではない」."},
     {t:"A レポート is longer and more formal; otherwise the two are exactly the same", why:"A report is usually more formal, but length and style aren’t the main difference. Even a short report needs a question, evidence and reasoning."},
     {t:"A 感想文 uses sources; a レポート doesn’t", why:"It’s the other way around. Reports rely on sources, and impressions essays rely on personal experience."},
     {t:"A レポート is always about a book", why:"Reports can be about any topic. Writing about a book you’ve read is typical of the 読書感想文 at school."}
   ]},
   {id:"e1u7-q02", lesson:"e1u7-l1", level:2, q:"A task says: 「地方自治体は外国人住民向けの情報をやさしい日本語で発信すべきか。あなたの考えを論じなさい。」 What kind of report is this?", options:[
     {t:"論証型: take a position and support it", ok:true, why:"～すべきか and あなたの考えを論じなさい show that the task wants you to argue for a position."},
     {t:"説明型: explain what やさしい日本語 is", why:"You may explain the term briefly, but the task asks whether something should be done. For that you need an argument."},
     {t:"報告型: report on a visit or experiment", why:"The task doesn’t ask you to report on something you did."},
     {t:"感想文: say how you feel about the topic", why:"論じなさい asks for reasoning and evidence, not for feelings."}
   ]},
   {id:"e1u7-q03", lesson:"e1u7-l1", level:1, q:"What does 考察する ask you to do in a task or report?", options:[
     {t:"Examine and interpret what results or facts mean", ok:true, why:"In a 考察, you interpret your results. You say why they came out this way, what they suggest and what their limits are."},
     {t:"Copy the results into a table", why:"Presenting results is 報告. The 考察 comes after that, when you interpret them."},
     {t:"Summarize a text in fewer words", why:"Summarizing a text in fewer words is 要約する."},
     {t:"Describe your own feelings about the topic in detail", why:"A 考察 is an analysis. Your feelings about the topic don’t belong in it."}
   ]},
   {id:"e1u7-q04", lesson:"e1u7-l1", level:1, q:"A task says 「1600字以上」. What does this mean?", options:[
     {t:"At least 1,600 characters", ok:true, why:"以上 means “or more”, so 1,600 characters is the minimum."},
     {t:"No more than 1,600 characters", why:"“No more than 1,600” would be 1600字以内."},
     {t:"About 1,600 characters, a little over or under", why:"“About 1,600” would be 1600字程度."},
     {t:"At least 1,600 words", why:"The length of a Japanese text is counted in characters (字), not in words."}
   ]},
   {id:"e1u7-q05", lesson:"e1u7-l1", level:3, q:"Tomás’s topic is 「日本の大学と留学生」. He has a 3,000-character report to write. Which is the strongest 問い?", options:[
     {t:"地方の大学における留学生向けの日本語サポートは、留学生の学業継続にどう関わっているか", ok:true, why:"The question is narrow (support in regional universities), and Tomás can answer it with studies and reports. It’s also open enough to need analysis."},
     {t:"日本の大学と留学生について", why:"This is a topic, not a question. It doesn’t tell Tomás what to look for or what to argue."},
     {t:"留学生は日本が好きか", why:"The question is vague and about feelings, so a report can’t answer it with evidence."},
     {t:"世界の留学の歴史はどのように変化してきたか", why:"The history of studying abroad worldwide is far too broad for 3,000 characters. It also drifts away from Japanese universities."}
   ]},
   {id:"e1u7-q06", lesson:"e1u7-l1", level:2, q:"Which way of referring to the report and the writer is safest in a Japanese report?", options:[
     {t:"本レポートでは、～を検討する。", ok:true, why:"本レポートでは is standard and widely accepted, and it keeps the focus on the report."},
     {t:"僕は、～を検討します。", why:"僕 is casual, and です・ます doesn’t fit a report in である style."},
     {t:"自分的には、～を検討する。", why:"自分的には is very colloquial, so it doesn’t fit in a report."},
     {t:"私は～を検討したいと思います。", why:"With polite style and ～たいと思います, this sounds like a speech or a plan instead of a report."}
   ]},
   {id:"e1u7-q07", lesson:"e1u7-l1", level:3, q:"Mei’s report argues that her university should extend library hours. Her only evidence is that she herself finds the library closes too early. What is the main problem?", options:[
     {t:"One person’s experience isn’t evidence about all students", ok:true, why:"Mei’s own experience is only one example. The 根拠 in a report must support a general claim, so she needs data or sources, such as usage figures, a survey or studies from other universities."},
     {t:"She should write in です・ます style", why:"Mei’s problem isn’t the style, and reports are usually in である style anyway."},
     {t:"Her claim is too clear", why:"A clear claim is a strength. Mei’s weak point is the evidence."},
     {t:"She should not mention the library or its opening hours at all", why:"The topic is fine, but Mei needs better evidence for it."}
   ]},
   {id:"e1u7-q08", lesson:"e1u7-l1", level:2, q:"Which sentence best states a claim (主張) in a report?", options:[
     {t:"本レポートでは、授業の録画公開は学生の復習を支える有効な手段であると主張する。", ok:true, why:"The writer takes a clear position that others could argue with, and introduces it with 本レポートでは and 主張する."},
     {t:"授業の録画については、賛成の人も反対の人もいると思う。", why:"The writer doesn’t take a position here, and ～と思う is personal."},
     {t:"録画があると、正直とても助かります。", why:"This is a personal feeling in conversational style (正直, です・ます)."},
     {t:"授業の録画について、いろいろ調べてみた。", why:"The writer describes an activity and doesn’t make a claim. ～てみた is also conversational."}
   ]},
   {id:"e1u7-q09", lesson:"e1u7-l1", level:3, q:"Oluwaseun has to write a short reaction sheet (リアクションペーパー) after a lecture, and the teacher asks “What did you find interesting?” Which is true?", options:[
     {t:"Personal reactions are appropriate, because the teacher asked for them", ok:true, why:"Reaction sheets and reflections aren’t reports. The teacher’s instructions decide what goes into them, and this teacher asked what Oluwaseun found interesting."},
     {t:"He must write a full 論証型 report with references", why:"The task doesn’t ask for a 論証型 report. Oluwaseun should answer the question that he was given."},
     {t:"Personal reactions are never acceptable in writing at a Japanese university", why:"Personal reactions are fine when the task asks for them, and this one does."},
     {t:"He must write in 原稿用紙 format", why:"The task doesn’t mention 原稿用紙. The format follows the teacher’s instructions."}
   ]},
   /* ---- Lesson 2 ---- */
   {id:"e1u7-q10", lesson:"e1u7-l2", level:1, q:"What are the usual jobs of a report’s 序論 (はじめに)?", options:[
     {t:"Background, question, aim and a preview of the structure", ok:true, why:"After these four parts, the reader knows why the topic matters, what you’re asking and how the report will proceed."},
     {t:"All the evidence and data", why:"Evidence and data belong in the 本論."},
     {t:"A summary and remaining issues", why:"You sum up and name the remaining issues in the 結論 (おわりに)."},
     {t:"Only the title, the writer’s name and their student number", why:"The title, name and student number go on the cover or in the header, not in the introduction."}
   ]},
   {id:"e1u7-q11", lesson:"e1u7-l2", level:2, q:"Which sentence would most likely open a report’s おわりに?", options:[
     {t:"以上、本レポートでは地方の公共交通の課題について検討した。", ok:true, why:"以上 and the past form 検討した look back over the whole report. Many conclusions open this way."},
     {t:"近年、地方の公共交通が注目されている。", why:"This sentence sets out the background, so you’d expect it in the introduction."},
     {t:"第一に、利用者数が減少している。", why:"第一に introduces a numbered point with evidence, and that belongs in the body."},
     {t:"以下、まず現状を確認し、次に事例を比較する。", why:"This sentence previews what follows, so it belongs in the introduction."}
   ]},
   {id:"e1u7-q12", lesson:"e1u7-l2", level:1, q:"How do you mark the start of a new paragraph in a Japanese report?", options:[
     {t:"Start a new line and indent it by one character", ok:true, why:"In Japanese reports, a new line with 一字下げ is the standard way to mark a paragraph."},
     {t:"Leave a blank line between paragraphs, with no indent", why:"Blank lines are common online, but in reports the one-character indent is standard."},
     {t:"Underline the first word", why:"Underlining a word doesn’t mark a new paragraph."},
     {t:"Continue on the same line after 「。」", why:"If you continue on the same line, there’s no paragraph break at all."}
   ]},
   {id:"e1u7-q13", lesson:"e1u7-l2", level:2, q:"Where does the 中心文 usually go in a paragraph in a Japanese report?", options:[
     {t:"At the start, so the reader knows the point first", ok:true, why:"Guides recommend giving the point first in academic writing. Readers often skim the first sentences to follow the argument."},
     {t:"Always at the very end, like a surprise", why:"Some essays build up to the point, but guides for reports advise you to give it first."},
     {t:"In the middle, between two examples", why:"Readers can easily miss a point that’s hidden in the middle."},
     {t:"In a footnote", why:"The main point belongs in the paragraph itself, where every reader will see it."}
   ]},
   {id:"e1u7-q14", lesson:"e1u7-l2", level:3, q:"Ahmed’s paragraph starts 「オンライン授業には、通学時間を節約できるという利点がある。」 Which sentence does **not** belong in this paragraph?", options:[
     {t:"また、大学の学食は値段が安い。", ok:true, why:"Cafeteria prices are a different topic, so this sentence breaks the rule of one topic per paragraph."},
     {t:"調査では、回答者の多くが片道1時間以上かけて通学していた。", why:"This sentence supports the point, because it shows how much time commuting takes."},
     {t:"オンライン授業では、その時間を学習や休息に充てることができる。", why:"This sentence supports the point by explaining how students can use the time they save."},
     {t:"このように、通学時間の節約は学生にとって大きな利点といえる。", why:"This closing sentence returns to the point of the paragraph, so it belongs there."}
   ]},
   {id:"e1u7-q15", lesson:"e1u7-l2", level:2, q:"Which connector is most suitable for opening a contrasting paragraph in a report?", options:[
     {t:"一方、", ok:true, why:"一方 introduces the other side or a contrast, and it’s written style."},
     {t:"でも、", why:"でも is spoken language. In a report, use しかし or 一方."},
     {t:"なので、", why:"なので shows a cause, not a contrast. Formal reports also avoid it at the start of a sentence."},
     {t:"あと、", why:"あと is a spoken way to add a point, and it doesn’t show contrast."}
   ]},
   {id:"e1u7-q16", lesson:"e1u7-l2", level:1, q:"In a thesis, what does 「第2章 第3節」 mean?", options:[
     {t:"Chapter 2, section 3", ok:true, why:"章 is a chapter, and 節 is a section within a chapter."},
     {t:"Page 2, line 3", why:"A page would be 頁 or ページ, and a line would be 行."},
     {t:"Section 2, paragraph 3", why:"章 means chapter, not section, and a paragraph would be 段落."},
     {t:"Version 2, draft 3", why:"章 and 節 are parts of the text. They don’t refer to versions or drafts."}
   ]},
   {id:"e1u7-q17", lesson:"e1u7-l2", level:3, q:"Kenji’s conclusion ends: 「また、留学生の就職問題も重要である。」 His report never discussed employment. What is the best advice?", options:[
     {t:"Remove it, move it to the body, or label it as a remaining issue", ok:true, why:"A conclusion shouldn’t open a new topic. If employment matters, Kenji can discuss it in the body or clearly present it as a remaining issue (今後の課題)."},
     {t:"Keep it: conclusions should end with a new idea", why:"A new topic in the conclusion confuses the reader and makes the report seem unfinished."},
     {t:"Expand it into three more paragraphs at the end of the conclusion", why:"Then the conclusion would turn into a second body on a new topic."},
     {t:"Move it to the title", why:"The title should reflect what the report discusses, and this report doesn’t discuss employment."}
   ]},
   {id:"e1u7-q18", lesson:"e1u7-l2", level:2, q:"What is a reverse outline used for?", options:[
     {t:"Listing each paragraph’s first sentence to check the argument", ok:true, why:"If the list reads like a summary of your argument, the paragraphs are in good order. You’ll also notice gaps and repeats right away."},
     {t:"Writing the conclusion first", why:"Some people do write the conclusion first, but that’s a way of drafting. It isn’t a reverse outline."},
     {t:"Reversing the order of all paragraphs to see if it reads better", why:"A reverse outline helps you check the order of the paragraphs. You don’t actually reverse them."},
     {t:"Translating the outline into English", why:"A reverse outline has nothing to do with translation."}
   ]},
   /* ---- Lesson 3 ---- */
   {id:"e1u7-q19", lesson:"e1u7-l3", level:1, q:"In a direct quotation, the original contains 「」. What happens to them inside your quotation?", options:[
     {t:"They become 『』", ok:true, why:"Quotations inside quotations use 『』, so the reader can see where your quotation ends."},
     {t:"They stay as 「」", why:"If you put 「」 inside 「」, it’s unclear where the quotation ends."},
     {t:"They are removed", why:"A direct quotation copies the original exactly. The inner marks change their form, but they stay."},
     {t:"They become English quotation marks", why:"Japanese text doesn’t use English quotation marks for this."}
   ]},
   {id:"e1u7-q20", lesson:"e1u7-l3", level:2, q:"Which is a correct **indirect** quotation?", options:[
     {t:"佐藤（2019）によると、地域の図書館は住民が情報に出会う場所だという。", ok:true, why:"The writer puts the idea in their own words, uses ～によると…という and names the source. There’s no 「」, because no exact words are copied."},
     {t:"佐藤（2019）によると、「地域の図書館は、情報の入り口である」。", why:"The exact words in 「」 make this a direct quotation. The sentence also has no reporting ending."},
     {t:"地域の図書館は住民が情報に出会う場所らしい。", why:"The sentence names no source, and らしい is spoken hearsay."},
     {t:"佐藤さんが言うには、図書館は情報の入り口っぽい。", why:"言うには and っぽい are spoken language, and the year is missing. You also don’t use さん for authors you cite."}
   ]},
   {id:"e1u7-q21", lesson:"e1u7-l3", level:1, q:"What is 孫引き?", options:[
     {t:"Citing a second-hand quotation as if you had read the original", ok:true, why:"孫 means “grandchild”. The word refers to a second-hand quotation, one that you only saw quoted in another source."},
     {t:"Quoting your own earlier work in a new report without saying so", why:"If you reuse your own work without saying so, that’s self-plagiarism, which is a different issue."},
     {t:"Quoting more than three lines", why:"A quotation of more than three lines is a long quotation, and you set it as a block."},
     {t:"Citing a source by its page number instead of the author’s name", why:"Page numbers are a normal part of citing."}
   ]},
   {id:"e1u7-q22", lesson:"e1u7-l3", level:3, q:"Ana found a quotation from 鈴木（1985） in 山田（2020）, page 34. Her library doesn’t have 鈴木’s book. What should she do?", options:[
     {t:"Show that she took it from 山田, for example （山田 2020: 34 より再引用）, and list 山田 2020 in her references", ok:true, why:"If you can’t read the original, it’s honest to show both sources. Readers can then check them."},
     {t:"Cite only 鈴木（1985） as if she had read it", why:"This would be 孫引き. It hides that Ana relies on 山田’s reading of 鈴木."},
     {t:"Cite nothing, since the quotation is famous", why:"A quotation always needs a source, even a famous one."},
     {t:"Change a few words so it doesn’t need a citation", why:"Changing a few words is called patchwriting, and it’s still plagiarism."}
   ]},
   {id:"e1u7-q23", lesson:"e1u7-l3", level:2, q:"A study showed, with clear data, that a policy reduced waiting times, and you accept its finding. Which verb fits best?", options:[
     {t:"明らかにした", ok:true, why:"明らかにする presents a finding as established, so it tells the reader that you accept it."},
     {t:"主張している", why:"主張 presents the result as a position that others might dispute. That’s too weak for a finding you accept."},
     {t:"感じている", why:"Studies don’t “feel” anything, and 感じる reports an emotion."},
     {t:"言っている", why:"言っている is spoken style. Reports don’t use it for written sources."}
   ]},
   {id:"e1u7-q24", lesson:"e1u7-l3", level:1, q:"How do Japanese guides usually recommend presenting a long quotation?", options:[
     {t:"As a separate block, indented, without 「」, with the source", ok:true, why:"The layout shows that the text is quoted, and your paragraph stays easy to read."},
     {t:"Inside 「」 in the middle of a paragraph, however long the quotation is", why:"Long quotations are hard to read in running text, so guides recommend a block."},
     {t:"In 『』", why:"『』 is for titles and for quotations inside quotations."},
     {t:"In bold type", why:"Bold type doesn’t mark a quotation."}
   ]},
   {id:"e1u7-q25", lesson:"e1u7-l3", level:3, q:"Which sentence quotes a source correctly in **direct** form? (Original in 田中 2018, p. 12: 「大学は、学び方を学ぶ場所である。」)", options:[
     {t:"田中（2018）は、「大学は、学び方を学ぶ場所である」（p. 12）と述べている。", ok:true, why:"The exact words are in 「」, and the final 「。」 is dropped before と. The author, year and page are all given."},
     {t:"田中（2018）は、「大学は、学び方を学ぶ場所である。」と述べている。", why:"You usually drop the original’s final 「。」 before と. The page number is also missing."},
     {t:"田中（2018）は、「大学は学ぶ場所だ」（p. 12）と述べている。", why:"The wording has been changed. A direct quotation must copy the original exactly."},
     {t:"田中は、大学は学び方を学ぶ場所であると言っている。", why:"The sentence uses the author’s exact words without 「」 and gives no year. 言っている is also spoken style."}
   ]},
   {id:"e1u7-q26", lesson:"e1u7-l3", level:2, q:"Which statement about 述べている and 述べた is correct?", options:[
     {t:"Both are correct; 述べている is the usual default for citing published work", ok:true, why:"ている presents the view as something that stands in the text. The past form is also used, for example for a past statement."},
     {t:"Only 述べた is correct in academic Japanese, because citations are in the past", why:"述べている is very common when you cite published work."},
     {t:"述べている is spoken style", why:"述べている is fully written style."},
     {t:"Reports must use 述べています", why:"Reports in である style don’t use です・ます."}
   ]},
   {id:"e1u7-q27", lesson:"e1u7-l3", level:2, q:"Which ending is best for reporting a cited idea in a report?", options:[
     {t:"～とされる", ok:true, why:"～とされる is a neutral, written way to report a view. You use it together with a source."},
     {t:"～らしい", why:"～らしい is spoken hearsay, so it sounds as if you’re passing on rumors."},
     {t:"～とのことだ", why:"～とのことだ is conversational. You’d typically use it to pass on a message."},
     {t:"～って言われてる", why:"って and the shortened ている (てる) make this very colloquial."}
   ]},
   /* ---- Lesson 4 ---- */
   {id:"e1u7-q28", lesson:"e1u7-l4", level:1, q:"Who usually decides the reference format for a course report in Japan?", options:[
     {t:"The instructor (or the department’s rules)", ok:true, why:"Japan has no single national standard, so you follow the format of your instructor or department."},
     {t:"A single national standard that every university must follow", why:"There’s no national standard for university reports."},
     {t:"Whatever the student prefers, changing between entries", why:"Your format has to be consistent, so it can’t change from entry to entry."},
     {t:"SIST 02, which is updated every year", why:"SIST 02 was last revised in 2007, and the SIST project ended in fiscal year 2011."}
   ]},
   {id:"e1u7-q29", lesson:"e1u7-l4", level:2, q:"In the common humanities pattern, which marks go around a journal name and around an article title?", options:[
     {t:"Journal 『』, article 「」", ok:true, why:"The larger publication (a book or journal) takes 『』, and the item inside it takes 「」."},
     {t:"Journal 「」, article 『』", why:"The marks are swapped. The journal is the larger publication, so it takes 『』."},
     {t:"Both 「」", why:"If both are in 「」, readers can’t tell the article from the journal."},
     {t:"Both in English quotation marks", why:"Japanese titles don’t use English quotation marks."}
   ]},
   {id:"e1u7-q30", lesson:"e1u7-l4", level:2, q:"Which list is in correct 五十音順?", options:[
     {t:"[石井]{いしい}、[加藤]{かとう}、[高橋]{たかはし}、[松本]{まつもと}", ok:true, why:"The readings start with い, か, た and ま, and that’s their order in the 五十音."},
     {t:"[加藤]{かとう}、[石井]{いしい}、[松本]{まつもと}、[高橋]{たかはし}", why:"In 五十音順, か comes after い, and ま comes after た."},
     {t:"[高橋]{たかはし}、[松本]{まつもと}、[石井]{いしい}、[加藤]{かとう}", why:"This list doesn’t follow the あいうえお order of the readings."},
     {t:"[松本]{まつもと}、[高橋]{たかはし}、[加藤]{かとう}、[石井]{いしい}", why:"This list is in reverse order."}
   ]},
   {id:"e1u7-q31", lesson:"e1u7-l4", level:1, q:"What does 公用文作成の考え方 (2022) say about using 「，」 as a comma?", options:[
     {t:"It may be used in horizontal writing, but a document should not mix it with 「、」", ok:true, why:"「、」 is the rule, but 「，」 is allowed in horizontal writing as long as you don’t mix the two."},
     {t:"It is required in all horizontal writing", why:"The 2022 guidance makes 「、」 the rule and 「，」 an option."},
     {t:"It is banned", why:"The guidance explicitly allows 「，」 in horizontal writing."},
     {t:"It should be mixed with 「、」 for variety", why:"The guidance warns against mixing the two."}
   ]},
   {id:"e1u7-q32", lesson:"e1u7-l4", level:3, q:"Sun-hee’s draft uses 「、」 in the text but 「，」 in the figure captions. Her department doesn’t specify a pair. What should she do?", options:[
     {t:"Choose one pair and use it everywhere, including captions", ok:true, why:"Every guide agrees that punctuation should be consistent across the whole document."},
     {t:"Leave it: captions don’t count", why:"Captions are part of the document, and readers notice mixed punctuation there too."},
     {t:"Use 「，」 in odd-numbered pages only", why:"Then the punctuation would change for no reason, and that’s what Sun-hee should avoid."},
     {t:"Remove all commas from the captions so that nothing is mixed", why:"Captions without commas can be hard to read. Sun-hee needs to make the punctuation consistent, not remove it."}
   ]},
   {id:"e1u7-q33", lesson:"e1u7-l4", level:2, q:"Which is never appropriate in a Japanese report?", options:[
     {t:"Half-width katakana such as ﾚﾎﾟｰﾄ", ok:true, why:"Half-width katakana is left over from old systems. Reports use full-width katakana."},
     {t:"Half-width digits such as 2026年", why:"Half-width digits are fine, and many guides and journals prefer them."},
     {t:"Full-width parentheses （） around a citation", why:"Full-width parentheses are normal in Japanese text."},
     {t:"「」 around a short quotation", why:"「」 is the standard quotation mark in Japanese."}
   ]},
   {id:"e1u7-q34", lesson:"e1u7-l4", level:1, q:"In 縦書き (vertical writing), how are numbers usually written?", options:[
     {t:"In kanji numerals, such as 二〇二六年", ok:true, why:"Vertical text normally uses kanji numerals."},
     {t:"In half-width Arabic digits only", why:"Arabic digits are the norm in horizontal writing, but vertical text usually uses kanji."},
     {t:"In Roman numerals", why:"Japanese text doesn’t use Roman numerals for ordinary numbers."},
     {t:"Spelled out in katakana", why:"Japanese numbers aren’t written out in katakana."}
   ]},
   {id:"e1u7-q35", lesson:"e1u7-l4", level:3, q:"Ravi cites 「長谷川（2019）」 in his text. Where does 長谷川 go in a reference list ordered by 五十音順?", options:[
     {t:"Under は, by its reading はせがわ", ok:true, why:"五十音順 follows the reading, and 長谷川 is read はせがわ."},
     {t:"Under ち, because 長 can be read ちょう", why:"You sort by how the name is actually read. It doesn’t matter that its first kanji has another reading."},
     {t:"At the end, because it has three kanji", why:"The number of kanji doesn’t affect the order."},
     {t:"Under な, because 長 can be read なが", why:"The family name is read はせがわ, so it goes under は."}
   ]},
   {id:"e1u7-q36", lesson:"e1u7-l4", level:2, q:"What should a reference to a web page include in most Japanese styles?", options:[
     {t:"Author or organization, year, page title, URL and the date you viewed it", ok:true, why:"Web pages change, so the date you viewed it (閲覧日) matters. The reader also needs to know who published the page and where."},
     {t:"Only the URL", why:"With only a URL, the reader doesn’t know who wrote the page or when you saw it."},
     {t:"Only the search words you used", why:"Search words don’t identify a source."},
     {t:"The name of your browser", why:"It doesn’t matter to the reader which browser you used, so it isn’t part of a citation."}
   ]},
   /* ---- Lesson 5 ---- */
   {id:"e1u7-q37", lesson:"e1u7-l5", level:1, q:"How many squares does a small 「ゃ」 take on 原稿用紙?", options:[
     {t:"One full square", ok:true, why:"Small kana take a full square, and you write them in one corner of it."},
     {t:"Half a square", why:"Small kana are smaller characters, but they still take a full square."},
     {t:"None: it shares a square with the kana before it", why:"Small kana never share a square. Only punctuation can: a 「、」 or 「。」 that would start a line, or a 。 written together with a closing 」."},
     {t:"Two squares", why:"Two squares are for 「……」 and 「――」."}
   ]},
   {id:"e1u7-q38", lesson:"e1u7-l5", level:2, q:"On 400字詰め原稿用紙, how many lines and squares per line does one sheet have?", options:[
     {t:"20 lines of 20 squares", ok:true, why:"20 lines × 20 squares = 400 squares."},
     {t:"40 lines of 10 squares", why:"40 × 10 is also 400, but it isn’t the standard layout."},
     {t:"10 lines of 40 squares", why:"10 × 40 is also 400, but the sheets aren’t laid out this way."},
     {t:"25 lines of 16 squares", why:"25 × 16 also makes 400, but standard sheets have a different layout."}
   ]},
   {id:"e1u7-q39", lesson:"e1u7-l5", level:2, q:"Which is plagiarism in a Japanese report?", options:[
     {t:"Translating a paragraph from an English article into Japanese without citing it", ok:true, why:"The ideas and evidence belong to the original author, so a translation needs a citation."},
     {t:"Quoting one sentence in 「」 with author, year and page", why:"The quotation is marked and cited correctly, so this isn’t plagiarism."},
     {t:"Summarizing an article in your own words with its source", why:"Summarizing in your own words and naming the source is a normal, honest way to use an article."},
     {t:"Stating that Tokyo is Japan’s capital without a source", why:"It’s general knowledge that Tokyo is the capital, so you don’t need a citation."}
   ]},
   {id:"e1u7-q40", lesson:"e1u7-l5", level:3, q:"Priya’s course allows AI for checking language if students disclose it. She used an AI tool to flag spoken expressions in her own draft. What should she do?", options:[
     {t:"Check each suggestion herself and say how she used the tool", ok:true, why:"This follows the policy. Priya uses the tool only to check her language, judges each suggestion herself and adds a short note about how she used it."},
     {t:"Nothing: small language checks never need disclosure", why:"This course asks students to disclose how they used AI, so Priya should do that."},
     {t:"Let the tool rewrite every paragraph, since language checking is allowed", why:"If the tool rewrites whole paragraphs, that goes beyond checking. The text would no longer be Priya’s."},
     {t:"Delete her draft and start again without any tools", why:"Priya doesn’t have to start again, because the course allowed what she did. She only needs to check the suggestions and disclose the use."}
   ]},
   {id:"e1u7-q41", lesson:"e1u7-l5", level:1, q:"On 原稿用紙, what do you do at the start of each paragraph?", options:[
     {t:"Leave the first square blank", ok:true, why:"A one-square indent (一字下げ) marks every new paragraph, and also the start of the text."},
     {t:"Leave the first line blank", why:"A blank line doesn’t mark a paragraph on 原稿用紙, and it wastes squares."},
     {t:"Write a number in the first square", why:"Paragraphs aren’t numbered on 原稿用紙."},
     {t:"Start in the first square with a 「、」", why:"Punctuation never starts a line."}
   ]},
   {id:"e1u7-q42", lesson:"e1u7-l5", level:3, q:"Luis writes his report in Spanish, translates it with a tool, edits a few words and submits it. The course is a Japanese writing course and says nothing about tools. What is the main problem?", options:[
     {t:"The Japanese isn’t his own writing, and that is what is assessed", ok:true, why:"A Japanese writing course assesses the student’s own Japanese, and a machine translation isn’t that. Luis should ask the teacher before he uses a tool like this."},
     {t:"There is no problem, because the ideas and the arguments are his own", why:"The ideas are Luis’s own, but the tool wrote the Japanese."},
     {t:"The problem is only that he didn’t use である style", why:"The style isn’t the main problem here. What matters is who wrote the text."},
     {t:"The problem is that he edited a few words", why:"Luis may edit his text. The problem is that he submits machine-translated text as his own."}
   ]},
   {id:"e1u7-q43", lesson:"e1u7-l5", level:2, q:"Why do kanji conversion errors (変換ミス) such as 機会 for 機械 survive spell-checking?", options:[
     {t:"Both are real words, so the checker sees nothing wrong", ok:true, why:"The checker only sees that 機会 is a real word. It doesn’t notice that the meaning is wrong, but you will if you read slowly."},
     {t:"Spell-checkers don’t work on Japanese at all", why:"Spell-checkers can flag some errors in Japanese, but not a real word in the wrong place."},
     {t:"Because they are always in katakana", why:"機会 and 機械 are written in kanji, not in katakana."},
     {t:"Because they only appear in headings", why:"Conversion errors can appear anywhere in a text."}
   ]},
   {id:"e1u7-q44", lesson:"e1u7-l5", level:3, q:"Grace is checking her report before submitting. Which of these is **not** on a sensible final checklist?", options:[
     {t:"Replacing every である with です to sound more polite", ok:true, why:"Reports are usually in である style throughout. If Grace switched to です, she’d end up with a mixed or wrong style."},
     {t:"Checking that every in-text citation appears in the reference list", why:"This check belongs on the list, because every citation in the text needs its entry in the references."},
     {t:"Checking that one punctuation pair is used throughout", why:"Grace should check this. A report uses either 、。 or ，． all the way through."},
     {t:"Reading the report aloud slowly to catch conversion errors", why:"Reading aloud is a good habit. It helps Grace find wrong kanji and spoken expressions."}
   ]},
   {id:"e1u7-q45", lesson:"e1u7-l5", level:1, q:"What does 自己剽窃 mean?", options:[
     {t:"Reusing your own earlier work as new, without acknowledgment", ok:true, why:"For example, you hand in a report for one course that you already wrote for another, without asking or saying so. That counts as self-plagiarism."},
     {t:"Quoting yourself in a presentation", why:"You may refer openly to your earlier work if you cite it."},
     {t:"Writing about yourself in a report", why:"Whether you write about yourself is a question of style. It has nothing to do with plagiarism."},
     {t:"Checking your own report for plagiarism with a detection tool before submitting", why:"Checking your own report before you submit it is responsible, and it isn’t misconduct."}
   ]}
  ]
});
