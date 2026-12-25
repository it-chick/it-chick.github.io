/* Academic Language · Academic Japanese Unit 6 (e1u6) · Reading academic Japanese */
ICA.addUnit({
  id:"e1u6", track:"e1", n:6, title:"Reading academic Japanese", icon:"📖",
  blurb:"The kinds of text Japanese students and researchers read, and the free databases where you find them. How a Japanese research paper (論文) is built. Connectives (接続詞) as signposts for following an argument and finding its claim (主張) and evidence (根拠). Strategies and tools for kanji-heavy text. Writing a clear summary (要約) in である style.",
  goals:[
    "Tell apart the main kinds of Japanese academic text (論文, レポート, 新書, 白書, 学術雑誌, 紀要) and know which have been peer-reviewed (査読)",
    "Find Japanese research with CiNii Research, J-STAGE, IRDB and NDL Search, and know what each one is for",
    "Recognize the parts of a Japanese research paper (要旨, はじめに, 先行研究, 方法, 結果, 考察, おわりに, 参考文献) and read them in a useful order",
    "Use 接続詞 as signposts to predict what comes next, and pick out a writer’s 主張 and 根拠",
    "Work out the meaning of unfamiliar kanji compounds from their parts, read long noun phrases from the head noun, and use dictionaries and pop-up readers well",
    "Write a short, accurate 要約 in である style that keeps the author’s claim and reasons and leaves out your own opinion"
  ],
  read:[
    {book:"omu", where:"Section 2 “アカデミック･ライティングとは” and Section 4.3.1 “序論→本論→結論の構成”", note:"A short guide from a Japanese university’s learning support center, in Japanese. It is written for students writing reports, but it shows what Japanese teachers expect an academic text to do, which makes the texts you read easier to follow."}
  ],
  lessons:[
  /* ===================== LESSON 1 ===================== */
  {id:"e1u6-l1", title:"Kinds of academic text, and where to find them", minutes:50,
   hook:{q:"A first-year student wants a short, readable introduction to a new topic, written by an expert for general readers. Which kind of Japanese book is a common first step?", options:["[新書]{しんしょ}","[白書]{はくしょ}","[紀要]{きよう}","[博士論文]{はくしろんぶん}"], answer:0, reveal:"**新書 (shinsho).** 新書 are small paperback books published in series, usually written by specialists for general readers. So they are a common first step into a new topic. 白書 are government reports full of statistics. 紀要 are university bulletins with specialized papers. A doctoral thesis (博士論文) is the most specialized of all. This lesson maps the kinds of text you will meet and the free databases where Japanese research is kept."},
   goals:[
     "Describe 論文, レポート, 新書, 白書, 学術雑誌 and 紀要, and say what each is good for",
     "Explain 査読 (peer review) and why it matters for how much weight a text can carry",
     "Know what CiNii Research, J-STAGE, IRDB and NDL Search each search, and what is free",
     "Plan Japanese search words, including synonyms and different spellings"
   ],
   learn:[
    {h:"Academic Japanese is hard for everyone", body:[
      {lead:"If academic Japanese feels slow and heavy to read, you are not the only one. Japanese first-year students find it hard too, and many universities run first-year courses on how to read and write it."},
      "In Unit 5 you met the styles and words of academic Japanese ({{academic-japanese}}). These are である style, written words (書き言葉, [[kakikotoba]]) and the many Sino-Japanese words ([[kango|漢語]]) that make texts look dense. This unit is about **reading**. You learn to see what kind of text you have, find the parts you need, follow the argument and put it in your own words.",
      "Much of what you already know about reading in other languages still works. Reading the abstract and conclusion first ([[skimming]]), searching for one fact ([[scanning]]) and reading slowly and closely ([[intensive-reading]]) are the same skills in Japanese. What changes is the vocabulary, the signposts and some habits of structure, and that is what this unit teaches.",
      {key:"You do not need to understand every word. You need to know what kind of text it is, where its main point is, and which words actually block your understanding."}
    ]},
    {h:"A map of the texts you will meet", body:[
      "Japanese academic life uses a handful of text types again and again. Learn their names: you will see them in reading lists, library catalogs and database results.",
      {table:[
        ["Name","What it is","Good for"],
        ["[論文]{ろんぶん} (*ronbun*)","A research paper: in a journal, a bulletin or a book, or a thesis (卒業論文, 修士論文, [博士論文]{はくしろんぶん})","Original findings and arguments; what you cite most"],
        ["レポート","A student’s written assignment, usually shorter than a 論文","Model answers; you will write them in Unit 7"],
        ["[新書]{しんしょ}","A small paperback in a publisher’s series, written by a specialist for general readers","A first, readable overview of a topic"],
        ["[白書]{はくしょ}","A government report on a policy area, often yearly, with statistics","Official data and the government’s view of an issue"],
        ["[学術雑誌]{がくじゅつざっし}","An academic journal. It is often published by an academic society ([学会]{がっかい}), so it is also called a 学会誌","Peer-reviewed research papers"],
        ["[紀要]{きよう}","A bulletin published by a university, faculty or research institute","Papers by that institution’s researchers; quality and review vary"]
      ]},
      "Two of these need a little more explanation. **[[hakusho|白書]]** (white papers) are published by government ministries and agencies. For example, the Ministry of Health, Labor and Welfare publishes the 厚生労働白書, and the Ministry of Internal Affairs and Communications publishes the 情報通信白書. They are excellent for official statistics, but remember they present the government’s own view of its policies.",
      "**[[kiyou|紀要]]** are a very Japanese kind of publication. Many universities and departments publish a bulletin of papers by their own staff and graduate students. Some 紀要 papers are excellent; others are early drafts of ideas. Many are free to read online through university repositories (see below).",
      {tip:"[[shinsho|新書]] series are published by several large publishers. They are cheap, short and written to be read, which makes them good practice for academic Japanese as well as good introductions. A teacher may still ask you to cite 論文 rather than 新書 in a report, so ask."}
    ]},
    {h:"Peer-reviewed or not: 査読", body:[
      "[査読]{さどく} (*sadoku*) means peer review: before a paper is published, other researchers in the field read it and recommend changes, acceptance or rejection (see [[peer-review]]). A paper that passed this check is called a 査読付き論文 (refereed paper; see [[sadoku]]). Below, [[ronbun|論文]] means any research paper. Journals published by academic societies usually use 査読.",
      "Peer review is one sign of how much weight a text can carry, not a guarantee of truth, and an unreviewed text is not automatically bad. It tells you what kind of checking the text has had:",
      {table:[
        ["Text","Usual checking","How to use it"],
        ["Journal 論文 (査読付き)","Reviewed by other researchers","Main evidence in your own writing"],
        ["紀要 paper","Varies: some bulletins review papers, many only edit them","Check the bulletin’s policy; read critically"],
        ["新書","Edited by the publisher, not peer-reviewed","Background and ideas; follow its sources"],
        ["白書","Official report, prepared by the government","Official data; note whose view it is"],
        ["Student レポート or 卒業論文","Marked by teachers, not peer-reviewed","Examples of how to write, rarely as evidence"]
      ]},
      "Reports from governments and institutions, and many bulletins, belong to what researchers call {{grey-literature|gray literature}}. This is material published outside the usual commercial and journal channels. It is often very useful, especially for data, but it needs a careful reader.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="e1u6a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="18" text-anchor="middle">From overview to specialized research</text><rect class="d-sage" x="20" y="32" width="300" height="56" rx="6" stroke-width="2"/><text x="170" y="54" text-anchor="middle">新書 (shinsho)</text><text class="s" x="170" y="74" text-anchor="middle">For general readers · no peer review</text><path class="d-ink" d="M170,88 L170,106" stroke-width="2" marker-end="url(#e1u6a1)"/><rect class="d-gold" x="20" y="108" width="300" height="56" rx="6" stroke-width="2"/><text x="170" y="130" text-anchor="middle">白書 (hakusho)</text><text class="s" x="170" y="150" text-anchor="middle">Official data and policy · no peer review</text><path class="d-ink" d="M170,164 L170,182" stroke-width="2" marker-end="url(#e1u6a1)"/><rect class="d-soft" x="20" y="184" width="300" height="56" rx="6" stroke-width="2" stroke-dasharray="5 4"/><text x="170" y="206" text-anchor="middle">紀要 (kiyō)</text><text class="s" x="170" y="226" text-anchor="middle">University bulletins · review varies</text><path class="d-ink" d="M170,240 L170,258" stroke-width="2" marker-end="url(#e1u6a1)"/><rect class="d-lup" x="20" y="260" width="300" height="56" rx="6" stroke-width="2"/><text x="170" y="282" text-anchor="middle">学術雑誌の論文</text><text class="s" x="170" y="302" text-anchor="middle">Journal papers · usually peer-reviewed</text><text class="s" x="170" y="340" text-anchor="middle">Read down the ladder as your topic narrows</text></svg>', alt:"A ladder of four boxes from top to bottom. The top box is 新書 (for general readers, no peer review). Next is 白書 (official data and policy, no peer review). Next is 紀要 (university bulletins, review varies, drawn with a dashed border). The last box is journal papers (usually peer-reviewed). Arrows point down the ladder, with the note: read down the ladder as your topic gets narrower.", cap:"A common reading path. Start with a 新書 for a broad view, use 白書 for official data, then move to bulletin and journal papers as your question becomes more specific."}
    ]},
    {h:"Where to find Japanese research", body:[
      "You find Japanese research the same way as research in any language: through databases and library catalogs (see {{academic-databases}} and {{search-strategy}} in Research Skills). Four free Japanese services do most of the work:",
      {table:[
        ["Service","Run by","What it finds"],
        ["CiNii Research","National Institute of Informatics (NII)","Papers, books, theses, research data and funded research projects from across Japan, in one search, plus which university libraries hold a book. Free; no account needed to search."],
        ["[[j-stage|J-STAGE]]","Japan Science and Technology Agency (JST)","Journals published by Japanese academic societies. Most articles are free to read; some are limited to members or subscribers."],
        ["[[irg-ndl|IRDB]]","National Institute of Informatics (NII)","Material in Japanese university [[institutional-repository|repositories]]. It includes bulletin (紀要) papers and theses, usually with free full text."],
        ["NDL Search (国立国会図書館サーチ)","National Diet Library (NDL)","Books, journals and digital material at the NDL and many other Japanese libraries."]
      ]},
      "[[cinii|CiNii Research]] is the best first stop for most topics. It absorbed the older article search service, CiNii Articles, in April 2022. It links each record to the full text where one exists, often on J-STAGE or a university repository. It also shows which Japanese university libraries hold a book. The older CiNii Books service was merged into it in 2026, and CiNii Books itself is due to close around March 2027.",
      "[[ndl-search|NDL Search]] was renewed in January 2024, when it was combined with the library’s own catalog, NDL Online. It is especially useful for books and older material. Many old books and journals have been digitized in the NDL Digital Collections (国立国会図書館デジタルコレクション). Some items there can be read by anyone online. Some can be read through the NDL’s transmission service, either online by fully registered NDL users living in Japan or at a participating library. Some can only be read inside the NDL itself. The search results tell you which.",
      {warn:"Services and their rules change. Before relying on one, check its own help or “about” pages, and ask your university library: it may give you access to paid Japanese databases as well."}
    ]},
    {h:"Searching in Japanese", body:[
      "Japanese search words need the same planning as English ones ({{boolean-search}}), plus a few extra checks:",
      {list:[
        "**Synonyms and related terms.** Writers use different words for the same idea: 留学生 and 外国人学生, 若者 and [若年層]{じゃくねんそう}, 就職 and 就労. Search for several.",
        "**Spelling variants.** Katakana words can be written with or without a final long-vowel mark: コンピューター and コンピュータ are both common. Some words appear in kanji or kana: 子ども, 子供 and こども.",
        "**Wider and narrower words.** If 就職活動 (job hunting) finds too little, try 就職 or キャリア支援; if it finds too much, add a group such as 留学生.",
        "**English too.** Many Japanese papers have an English title and abstract, so English words can find them as well."
      ]},
      {ex:"Topic: international students looking for jobs in Japan\n\nCore words:   留学生 / 外国人留学生\nTopic words:  就職 / 就職活動 / 就労 / キャリア支援\nFirst search: 留学生 就職\nThen:         外国人留学生 就職活動\n              留学生 キャリア支援", label:"Example: planning a CiNii Research search", mono:true},
      "In most Japanese databases a space between words means both words must appear (AND). How to write OR and NOT varies, so check each service’s search help."
    ]},
    {h:"What to read first", body:[
      "With a list of results, don’t start reading the first paper from page one. A good order:",
      {ol:[
        "A 新書 or a textbook chapter, for the big picture and the key terms.",
        "A review article ([総説]{そうせつ} or レビュー論文), if one exists: it summarizes a whole area of research.",
        "The [要旨]{ようし} (abstract) of each paper that looks relevant. Most papers can be judged from their abstract and conclusion (lesson 2).",
        "The full text of the few papers that matter most."
      ]},
      "Keep a list of Japanese key terms as you go, with their readings and English meanings. The same twenty or thirty words will appear in almost every paper on your topic, and learning them early makes everything after easier.",
      {key:"Know the type of text, know how it was checked, and read general texts before specialized ones."}
    ]}
   ],
   try:[
    {id:"e1u6-l1-x1", type:"match", q:"Match each kind of text to its description.", pairs:[
      ["新書","A short paperback by a specialist for general readers","Publishers bring out 新書 in series, and they’re written to be easy to read. That makes them a good first step into a topic."],
      ["白書","A government report on a policy area, with statistics","Ministries and agencies publish 白書 as official reports. One example is the 厚生労働白書."],
      ["紀要","A bulletin of papers published by a university or institute","A 紀要 collects papers by an institution’s own researchers. Review practices vary from one to another."],
      ["学会誌","A journal published by an academic society","Academic societies usually have papers peer-reviewed (査読) before they publish them in their journals."],
      ["レポート","A student’s written assignment","Students write レポート as coursework, often to show what they’ve read and what they think about it."]
    ]},
    {id:"e1u6-l1-x2", type:"mcq", q:"Aoi, a master’s student in regional disaster and community studies, is writing a report on Japan’s policies for older workers. She needs official national statistics and the government’s own account of its policy. Which kind of text should she look for first?", options:[
      {t:"A 白書 from the relevant ministry", ok:true, why:"白書 are government reports on a policy area, with official data. Aoi will find both the statistics and the government’s view there, and she should present that view as the government’s."},
      {t:"A 新書 on aging in Japan", why:"A 新書 gives a good overview, but it’s one author’s account. For official statistics, she should go to the source, which is often a 白書."},
      {t:"A 紀要 paper by a graduate student", why:"A bulletin paper may discuss the policy, but official national statistics aren’t published there."},
      {t:"A model レポート from last year", why:"Another student’s report isn’t a source of official data, and people rarely cite one as evidence."}
    ]},
    {id:"e1u6-l1-x3", type:"sort", q:"Sort these texts: are they **usually peer-reviewed (査読あり)** or **not peer-reviewed**?", buckets:["Usually peer-reviewed","Not peer-reviewed"], items:[
      {t:"A 査読付き論文 in a society journal", b:0, why:"The word 査読付き literally means “with peer review”."},
      {t:"A 新書", b:1, why:"The publisher edits a 新書, but other researchers don’t peer-review it."},
      {t:"A 白書", b:1, why:"The government prepares its 白書. They’re official, but they aren’t peer-reviewed."},
      {t:"A student’s 卒業論文", b:1, why:"Teachers mark a graduation thesis. That’s not the same as peer review before publication."},
      {t:"An original research paper (原著論文) in a journal that uses 査読", b:0, why:"This journal uses 査読, so its papers have passed peer review before they’re published."},
      {t:"A newspaper article about a new study", b:1, why:"The newspaper edits its articles, but researchers don’t review them. Look for the study itself."}
    ]},
    {id:"e1u6-l1-x4", type:"match", q:"Match each service to the job it does best.", pairs:[
      ["CiNii Research","One search across Japanese papers, books, theses and research projects","NII runs CiNii Research. It brings many kinds of research record together and links to the full text where there is one."],
      ["J-STAGE","Reading journals published by Japanese academic societies","J-STAGE is run by JST. Many Japanese societies use it to publish their journals online."],
      ["IRDB","Finding material in Japanese university repositories, such as 紀要 papers","IRDB searches the repositories of universities and other institutions, where many bulletins and theses are free to read."],
      ["NDL Search","Finding books and digitized material at the National Diet Library and other libraries","With NDL Search, you can search the NDL’s own holdings and many other Japanese libraries."]
    ]},
    {id:"e1u6-l1-x5", type:"mcq", q:"Kenji searched CiNii Research for 留学生 就職活動 and found only a few results. What is the most useful next step?", options:[
      {t:"Try related and wider words, such as 外国人留学生, 就職, 就労 or キャリア支援", ok:true, why:"Japanese writers use different words for the same idea, so people usually find more by trying synonyms and wider terms."},
      {t:"Give up: there is no research on the topic", why:"Kenji has only tried one pair of words, so a few results don’t tell him much. He’ll usually find much more with different wording."},
      {t:"Add more words, such as 留学生 就職活動 日本 大学 問題", why:"Each extra word after a space must also appear in the results. Adding words usually gives you fewer results, not more."},
      {t:"Search in English only", why:"An English search can find papers with English titles and abstracts, but many Japanese papers only turn up when you search with Japanese words."}
    ]},
    {id:"e1u6-l1-x6", type:"mcq", q:"In NDL Search, a digitized book is marked 「送信サービスで閲覧可能」. What does this mean?", options:[
      {t:"It can be read through the NDL’s transmission service: online after logging in as a registered user, or at a participating library", ok:true, why:"The NDL’s transmission services (送信サービス) send digitized material to participating libraries and to fully registered users. At present, only people living in Japan can be fully registered. If anyone can read an item, it’s marked as readable without login (ログインなしで閲覧可能)."},
      {t:"Anyone can read it online without logging in", why:"If anyone can read an item, it’s marked ログインなしで閲覧可能 (readable without login). For 送信サービス items, you need a login or a participating library."},
      {t:"It can only be read inside the National Diet Library", why:"Items that you can only read in the NDL buildings are marked 国立国会図書館内限定."},
      {t:"It must be bought from a bookstore", why:"The note tells you how you can read the book through the NDL’s digital services. It says nothing about buying it."}
    ]}
   ],
   apply:{intro:"You need a phone or computer with internet access. Everything here is free.", tasks:[
    {t:"Map one topic in CiNii Research", how:["Choose a topic from your studies or one that interests you.","Write three to five Japanese search words, with synonyms and spelling variants.","Search CiNii Research with two or three combinations.","For five results, note the kind of text (journal paper, 紀要 paper, book, thesis) and whether full text is linked."], write:"Topic… Search words and variants… Five results: title (kind of text, full text yes/no)…"},
    {t:"Open one free article on J-STAGE", how:["Search J-STAGE for your topic, or open a J-STAGE link from CiNii Research.","Choose an article you can read for free.","Read only the title, the 要旨 (abstract) and the keywords. Look up at most five words.","Note whether the journal says it uses 査読."], write:"Article title… Journal… What the 要旨 says in one English sentence… Words I looked up… 査読?"},
    {t:"Find a first book", how:["Search NDL Search or CiNii Research for a 新書 on your topic (adding 新書 to the search can help).","Note the title, author, publisher series and year.","If your library has it, borrow it; otherwise note where it is held."], write:"Title, author, series, year… Where I can read it…"}
   ], proof:"A short list of Japanese search words for one topic, five sorted search results, one J-STAGE abstract summarized in a sentence, and one 新書 to read first."},
   read:[
     {book:"omu", where:"Section 4.2 “疑い深く調べる” (including 4.2.1 “図書館の書物の利用”)", note:"Background reading in Japanese on searching carefully and using library books before you write."}
   ]
  },
  /* ===================== LESSON 2 ===================== */
  {id:"e1u6-l2", title:"Inside a Japanese research paper", minutes:50,
   hook:{q:"In a Japanese research paper, which section explains what the findings mean, compares them with earlier studies and admits their limits?", options:["[結果]{けっか}","[考察]{こうさつ}","[要旨]{ようし}","[参考文献]{さんこうぶんけん}"], answer:1, reveal:"**考察 (kōsatsu), the discussion.** 結果 (results) reports what was found; 考察 says what it means. They are easy to mix up, because both talk about the findings. The difference is between reporting and interpreting, and it matters: the writer’s main claims are usually in 考察 and the conclusion, not in 結果. This lesson walks through every part of a typical 論文 and shows a faster order for reading one."},
   goals:[
     "Name the usual parts of a Japanese research paper and say what each contains",
     "Connect the Japanese structure to IMRaD, and recognize the chapter-based form that is common in the humanities",
     "Recognize the stock phrases that mark each section, including 本稿, 本研究 and 筆者",
     "Read a paper in an efficient order, starting from the 要旨"
   ],
   learn:[
    {h:"The parts of a 論文", body:[
      {lead:"Most Japanese research papers in the sciences and social sciences follow a shape you can learn once and use for years."},
      "Headings vary a little between fields and journals, but these are the usual parts, in order:",
      {table:[
        ["Part","Reading","What you find there"],
        ["要旨 (also 抄録, アブストラクト)","[要旨]{ようし} (*yōshi*)","A short summary of the whole paper: purpose, method, main results, conclusion"],
        ["キーワード","","Three to five key terms: useful search words"],
        ["はじめに or 序論","[序論]{じょろん} (*joron*)","Background, the gap in research, the purpose (目的) and the question"],
        ["先行研究","[先行研究]{せんこうけんきゅう}","What earlier studies found; sometimes inside はじめに"],
        ["方法 (研究方法)","[方法]{ほうほう}","Who or what was studied, and how"],
        ["結果","[結果]{けっか}","What was found, often with tables (表) and figures (図)"],
        ["考察","[考察]{こうさつ} (*kōsatsu*)","What the results mean, comparison with earlier studies, limits"],
        ["おわりに or 結論","[結論]{けつろん} (*ketsuron*)","The main conclusions and future tasks (今後の課題)"],
        ["注 and 参考文献 (or 引用文献)","[参考文献]{さんこうぶんけん}","Notes, and the list of works cited"]
      ]},
      "A paper can use either the plain headings (はじめに, おわりに) or the more formal ones ([[josetsu|序論]], [[ketsuron|結論]]); they do the same job. Two parts deserve special attention: the [[youshi|要旨]], which summarizes everything, and the [[kousatsu|考察]], where the author says what the findings mean. [[senkou-kenkyuu|先行研究]] tells you whose work this paper builds on. Sections are usually numbered: 1., 2., 2.1, 2.2 and so on, and some papers number はじめに as section 1.",
      "Theses (卒業論文, 修士論文, 博士論文) add a contents page (目次) and often acknowledgments ([謝辞]{しゃじ}), and divide the body into chapters (第1章, 第2章…)."
    ]},
    {h:"IMRaD in Japanese", body:[
      "If you have read research in English, you may know the [[imrad]] pattern: Introduction, Methods, Results and Discussion (see {{paper-structure}}). The Japanese empirical paper follows the same logic: 序論 (I), 方法 (M), 結果 (R) and 考察 (D), often followed by a short conclusion.",
      {fig:'<svg viewBox="0 0 340 380"><text x="170" y="18" text-anchor="middle">The hourglass shape of a 論文</text><path class="d-lup" d="M20,34 L320,34 L260,104 L80,104 Z" stroke-width="2"/><text x="170" y="62" text-anchor="middle">はじめに・序論</text><text class="s" x="170" y="82" text-anchor="middle">broad background → the gap</text><text class="s" x="170" y="97" text-anchor="middle">→ 目的 (purpose)</text><rect class="d-soft" x="80" y="112" width="180" height="48" rx="4" stroke-width="2"/><text x="170" y="134" text-anchor="middle">方法</text><text class="s" x="170" y="151" text-anchor="middle">how it was studied</text><rect class="d-soft" x="80" y="168" width="180" height="48" rx="4" stroke-width="2"/><text x="170" y="190" text-anchor="middle">結果</text><text class="s" x="170" y="207" text-anchor="middle">what was found</text><path class="d-sage" d="M80,224 L260,224 L320,294 L20,294 Z" stroke-width="2"/><text x="170" y="250" text-anchor="middle">考察</text><text class="s" x="170" y="270" text-anchor="middle">what it means · earlier studies</text><text class="s" x="170" y="285" text-anchor="middle">· limits</text><rect class="d-gold" x="20" y="302" width="300" height="48" rx="4" stroke-width="2"/><text x="170" y="324" text-anchor="middle">おわりに・結論</text><text class="s" x="170" y="341" text-anchor="middle">main conclusions · 今後の課題</text></svg>', alt:"An hourglass diagram. At the top a wide shape narrowing downwards: はじめに・序論, from broad background to the gap to the purpose. In the narrow middle, two boxes: 方法 (how it was studied) and 結果 (what was found). Below, a shape widening downwards: 考察 (what it means, earlier studies, limits). At the bottom a wide box: おわりに・結論 (main conclusions and future tasks).", cap:"Like IMRaD in English: the paper narrows from a broad background to one precise study, then widens again to say what the findings mean."},
      "Not every field uses this shape. Papers in literature, history, philosophy and law are often built around an argument rather than an experiment. They have はじめに and おわりに, but the body is a series of numbered sections or chapters with titles about content, many notes (注), and no 方法 or 結果 headings. The skills in this lesson still work: find the purpose in はじめに and the conclusion in おわりに.",
      "Student reports use a simpler shape still: 序論・本論・結論. The middle part, [本論]{ほんろん} (*honron*, see [[honron]]), is the main body. Unit 7 teaches you to write it ({{japanese-report-structure}})."
    ]},
    {h:"Words that tell you where you are", body:[
      "Each section has its own stock phrases. Once you know them, you can tell which section you are reading from a single sentence:",
      {table:[
        ["Section","Typical phrases","Meaning"],
        ["はじめに","近年、～が注目されている。","Recently, ～ has attracted attention."],
        ["はじめに","しかし、～については十分に[検討]{けんとう}されていない。","However, ～ has not been fully examined."],
        ["はじめに","そこで[本稿]{ほんこう}では、～を明らかにすることを目的とする。","This paper therefore aims to clarify ～."],
        ["先行研究","山田（2018）は、～と[指摘]{してき}している。","Yamada (2018) points out that ～."],
        ["方法","～を[対象]{たいしょう}に、[質問紙]{しつもんし}調査を[実施]{じっし}した。","We carried out a questionnaire survey of ～."],
        ["結果","表1に示すように、～。","As Table 1 shows, ～."],
        ["考察","～と考えられる。この結果は、山田（2018）の指摘と一致する。","It can be thought that ～. This agrees with Yamada (2018)."],
        ["おわりに","今後の[課題]{かだい}としたい。","We leave this as a task for future work."]
      ]},
      "Three words appear in almost every paper:",
      {list:[
        "**本稿** ([本稿]{ほんこう}, *honkō*): “this paper”, the text you are reading. 本論文 means the same.",
        "**本研究** ([本研究]{ほんけんきゅう}): “this study”, the research the paper reports.",
        "**筆者** ([筆者]{ひっしゃ}, *hissha*): “the author”, the writer of the paper referring to themselves. Japanese papers rarely use 私."
      ]},
      {tip:"「はじめに」 has a typical three-step movement: background (近年…), a gap (しかし…されていない) and the purpose (そこで本稿では…). The purpose sentence is the single most useful sentence in the paper. Look for 目的."}
    ]},
    {h:"Reading the 要旨 first", body:[
      "The [[abstract-paper|abstract]], or 要旨, is the whole paper in miniature. Here is a practice text of the kind you will see:",
      {ex:"本研究の目的は、地方都市に住む外国人住民が生活に必要な情報をどのように入手しているかを明らかにすることである。A市の外国人住民120名を対象に質問紙調査を実施した。その結果、行政からの情報よりも、SNSや知人を通じて情報を得る人が多いことが明らかになった。以上から、多言語による情報発信に加え、地域のネットワークを活用した支援が必要であると考えられる。", label:"Example: 要旨 (practice study)"},
      "Each sentence does one job. Their signals let you find each job quickly:",
      {table:[
        ["Signal","Job","In English"],
        ["本研究の目的は、～ことである。","Purpose","This study aims to find out how foreign residents get the information they need."],
        ["～を対象に…[実施]{じっし}した。","Method","A questionnaire survey of 120 residents of City A."],
        ["その結果、～ことが明らかになった。","Result","More people get information through social media and acquaintances than from the local government."],
        ["以上から、～と考えられる。","Conclusion","Support that uses local networks is needed, as well as multilingual information."]
      ]},
      "Notice that the conclusion is hedged: 「～と考えられる」 (“it can be thought that…”). Unit 5 explained these careful sentence endings ({{hedging-japanese}}). When you report a paper’s conclusion, keep its hedge."
    ]},
    {h:"Don’t start at page one", body:[
      "Few researchers read a paper from beginning to end the first time. A faster order:",
      {ol:[
        "**Title and 要旨**: is this paper relevant? If not, stop here.",
        "**The end of はじめに**: the purpose sentence (目的) and the research question.",
        "**おわりに or 結論**: what the author concludes.",
        "**Tables and figures (表・図)** in 結果: often easier to read than the text around them.",
        "**考察**: how the author interprets the results and what limits they admit.",
        "**方法**, in detail, only if you need to judge or use the study."
      ]},
      "This order is the Japanese version of [[skimming]] (see {{reading-strategies}} in Research Skills). It lets you decide quickly which papers deserve a slow, close reading.",
      {h:"Common misunderstandings"},
      {list:[
        "**“はじめに is just an introduction I can skip.”** It holds the purpose and the question: read at least its last paragraph.",
        "**“結果 and 結論 mean the same.”** 結果 is the results of one study; 結論 is what the author concludes from the whole paper.",
        "**“参考文献 is only for checking.”** It is also a list of further reading. Following references is one of the best ways to find more sources ({{citation-chasing}})."
      ]},
      {key:"Read in this order: 要旨, 目的, 結論, 図表, then 考察. Slow down only for the papers that matter."}
    ]}
   ],
   try:[
    {id:"e1u6-l2-x1", type:"order", q:"Put the parts of a typical empirical social-science 論文 in order, from first to last.", items:[
      {t:"要旨 (abstract)", why:"The abstract comes first, before the main text, so readers can decide whether to read on."},
      {t:"はじめに (introduction)", why:"The introduction opens the main text. It gives the background, the gap in the research and the purpose."},
      {t:"先行研究 (earlier studies)", why:"Writers review earlier research after the introduction, or inside it, before they describe their own study."},
      {t:"方法 (method)", why:"Readers need to know how the study was done before they see its results, so the method comes first."},
      {t:"結果 (results)", why:"The results section reports what the researchers found."},
      {t:"考察 (discussion)", why:"The discussion interprets the results, so it has to come after them."},
      {t:"おわりに (conclusion)", why:"The conclusion closes the main text, so it comes after the discussion."},
      {t:"参考文献 (references)", why:"The list of works cited goes at the end of the paper."}
    ]},
    {id:"e1u6-l2-x2", type:"match", q:"Match each sentence to the section of a 論文 where you would most expect it.", pairs:[
      ["近年、オンライン授業が注目されている。","はじめに","Many papers open their background with a sentence like “Recently, ～ has attracted attention”."],
      ["大学生200名を対象に、質問紙調査を実施した。","方法","This sentence says who was studied (対象) and how (質問紙調査), and you’d expect both in the method."],
      ["表2に示すように、回答者の約6割が～と答えた。","結果","The sentence reports figures from a table, so you’d expect it in the results section."],
      ["この結果は、先行研究の指摘と一致すると考えられる。","考察","The writer compares the results with earlier studies and uses a hedge (と考えられる). That’s interpretation, so it belongs in the discussion."],
      ["今後の課題としたい。","おわりに","Authors often end the conclusion by leaving something for future work."]
    ]},
    {id:"e1u6-l2-x3", type:"spot", q:"This is a practice 要旨. Tap every sentence that reports **a result** (not the purpose, method or conclusion).", ask:"reports a result", parts:[
      {t:"本研究の目的は、大学生の睡眠時間と学業成績の関係を明らかにすることである。", flag:false, why:"The words 本研究の目的は… tell you that this sentence states the purpose."},
      {t:"B大学の学生300名を対象に、オンラインで質問紙調査を行った。", flag:false, why:"The pattern …を対象に…調査を行った describes the method."},
      {t:"その結果、平日の睡眠時間が6時間未満の学生は、成績が低い傾向にあった。", flag:true, why:"The words その結果 introduce a finding. Here, students who slept less tended to have lower grades."},
      {t:"また、睡眠時間と授業の欠席回数には関連が見られた。", flag:true, why:"The word また adds a second finding: a relationship was observed (関連が見られた)."},
      {t:"以上から、学生の睡眠に関する支援が必要であると考えられる。", flag:false, why:"With 以上から…と考えられる, the writer draws a careful conclusion from the results. The sentence isn’t a result itself."}
    ]},
    {id:"e1u6-l2-x4", type:"mcq", q:"Which sentence belongs in 考察 (discussion) rather than 結果 (results)?", options:[
      {t:"この差は、調査時期が試験期間と重なったためだと考えられる。", ok:true, why:"The sentence explains *why* there was a difference, and it’s hedged with だと考えられる. Writers explain and interpret in the 考察."},
      {t:"回答者の45%が「毎日利用する」と答えた。", why:"This sentence just reports a percentage of respondents, so it belongs in the 結果."},
      {t:"表3は、学年別の利用時間を示したものである。", why:"The sentence describes what a table shows, so it belongs with the results."},
      {t:"男女間で有意な差は見られなかった。", why:"“We found no significant difference” is still a result, so it’s reported in the 結果."}
    ]},
    {id:"e1u6-l2-x5", type:"mcq", q:"In a paper, you read 「本稿では、～について検討する」. What does 本稿 refer to?", options:[
      {t:"The paper you are reading", ok:true, why:"Writers use 本稿 (“this paper”) for their own text. 本論文 means the same."},
      {t:"The author of the paper", why:"The author is called 筆者. 本稿 means the text, not the person who wrote it."},
      {t:"A book the author is quoting", why:"Writers name other people’s works by author and year. They don’t call them 本稿."},
      {t:"The main body, as opposed to the introduction", why:"The main body of a report is called 本論. 本稿 means the whole paper."}
    ]},
    {id:"e1u6-l2-x6", type:"mcq", q:"Toby, a master’s student in Japanese linguistics, has 20 minutes to decide which of six papers to read closely for his report. What should he read in each paper?", options:[
      {t:"The title and 要旨, then the purpose at the end of はじめに and the conclusion", ok:true, why:"These parts tell Toby what each paper asks and what it concludes, and that’s enough to choose. He can read the details later."},
      {t:"The first two pages of each paper", why:"The first pages are mostly background. Toby may never get to the purpose or the conclusion."},
      {t:"The 方法 section of each paper", why:"Toby needs the method when he judges a study he has already chosen. It won’t help him much with choosing."},
      {t:"The 参考文献 of each paper", why:"The references can lead Toby to more sources, but they don’t show him what each paper argues."}
    ]},
    {id:"e1u6-l2-x7", type:"sort", q:"Sort these sentences from a practice paper: **結果 (reporting a finding)** or **考察 (interpreting it)**?", buckets:["結果","考察"], items:[
      {t:"図1に示すように、利用者数は2年間で約2倍に増加した。", b:0, why:"The sentence gives a number from a figure and only reports what happened."},
      {t:"増加の背景には、手続きの簡素化があると考えられる。", b:1, why:"The writer suggests a reason (背景には…がある) and hedges it, so this is interpretation."},
      {t:"自由記述では、「使いやすい」という回答が最も多かった。", b:0, why:"The sentence reports what respondents wrote most often, and that’s a finding."},
      {t:"この点は、先行研究の結果とは異なっている。", b:1, why:"Here the writer compares the finding with earlier studies, which is typical of the 考察."},
      {t:"ただし、本調査の対象は一つの大学に限られている。", b:1, why:"The writer admits a limit of the study (限界), and limits belong in the discussion."},
      {t:"4年生の利用時間は、1年生の約半分であった。", b:0, why:"The sentence compares the figures of two groups but doesn’t explain them, so it’s reporting a result."}
    ]}
   ],
   apply:{intro:"Use the J-STAGE article you found in lesson 1, or any free Japanese research paper in your field.", tasks:[
    {t:"Label a paper’s parts", how:["Open the paper and list its headings in order.","Next to each heading, write which part it is (要旨, はじめに, 先行研究, 方法, 結果, 考察, おわりに, 参考文献) or “other”.","Note any part that is missing or combined with another."], write:"Heading → part (×6–10)… Missing or combined parts…"},
    {t:"Find the four sentences that matter most", how:["In the 要旨, mark the purpose, method, result and conclusion sentences.","At the end of はじめに, copy the purpose sentence (look for 目的).","In おわりに, copy the sentence that states the main conclusion.","Translate the purpose and conclusion into English in your own words."], write:"Purpose sentence… My English… Conclusion sentence… My English…"},
    {t:"Start a stock-phrase list", how:["Collect ten phrases from the paper that signal a section, such as 本研究の目的は or 今後の課題.","Write each with its reading, meaning and section."], write:"Phrase (reading) — meaning — section (×10)…"}
   ], proof:"One paper’s headings labeled by part, its purpose and conclusion sentences with your own English versions, and a list of ten section phrases."},
   read:[
     {book:"omu", where:"Section 4.3.1 “序論→本論→結論の構成”", note:"Background reading in Japanese: the guide explains the introduction–body–conclusion shape that student reports and many papers follow."}
   ]
  },
  /* ===================== LESSON 3 ===================== */
  {id:"e1u6-l3", title:"Signposts, claims and evidence", minutes:55,
   hook:{q:"A paragraph in a Japanese paper begins: 「[確]{たし}かに、～。しかし、～。」 Where is the writer’s own view most likely to be?", options:["In the sentence after 確かに","In the sentence after しかし","Equally in both sentences","In neither: this pattern only summarizes other people’s views"], answer:1, reveal:"**After しかし.** 確かに (also written たしかに, “certainly, it’s true that…”) admits a point the writer accepts but doesn’t rest on; しかし (“however”) turns to what the writer really wants to say. This concede-then-turn pattern is one of the most common in Japanese argument. Connectives like these are signposts: they tell you what the next sentence will do before you read it. This lesson sorts them by function and uses them to find a writer’s claim and evidence."},
   goals:[
     "Sort common 接続詞 by function: adding, contrast, cause and result, restating, example, comparison, change of topic",
     "Tell apart pairs that are easy to confuse, such as しかし and 一方, or そのため and ところが",
     "Find a writer’s 主張 (claim) using signposts, sentence endings and position",
     "Find the 根拠 (reasons and evidence) behind a claim, and tell them apart from examples"
   ],
   learn:[
    {h:"Connectives are road signs", body:[
      {lead:"A road sign doesn’t move the car, but it tells you what is coming. 接続詞 (connectives such as しかし and したがって) do the same for a reader."},
      "Unit 5 introduced [[setsuzokushi|接続詞]] and their written forms (しかし rather than でも, したがって rather than だから). Here we use them for reading. They are the Japanese version of [[signposting]]: each one tells you how the next sentence relates to the last.",
      "That makes them powerful for a learner. Even if you don’t understand every word in a sentence, the connective at its start tells you whether it adds to, contradicts, explains or concludes what came before. Strong readers glance at connectives first to see the shape of a paragraph.",
      {ex:"日本の人口は減少している。（　）、65歳以上の人口は増加している。\n\nBefore reading the second sentence, ask: what kind of word fits the gap? The two facts point in opposite directions, so a word of contrast or comparison (しかし or 一方) fits.", label:"Predicting from a gap"}
    ]},
    {h:"Signposts by function", body:[
      "Textbooks group connectives in slightly different ways and with different names, but these groups are common:",
      {table:[
        ["Function","Signposts","What comes next"],
        ["[添加]{てんか} adding","また、さらに、加えて、しかも","More in the same direction"],
        ["[逆接]{ぎゃくせつ} contrast","しかし、ところが、だが","Something against what you would expect, often the main point"],
        ["[因果]{いんが} cause and result","そのため、したがって、よって","A result or a conclusion"],
        ["[言い換え]{いいかえ} restating","つまり、すなわち、言い換えれば","The same idea, more clearly or more exactly"],
        ["[例示]{れいじ} example","たとえば（例えば）","A concrete case"],
        ["[対比]{たいひ} comparison","一方、それに対して、他方","A second thing set against the first"],
        ["[転換]{てんかん} change of topic","では、さて、ところで","A new question or topic"]
      ]},
      "Two more groups are very common in academic writing:",
      {list:[
        "**[補足]{ほそく} (adding a note):** なお (“note that…”) adds a side detail; ただし (“however, only…”) adds an exception or condition. 「なお、本稿では～を…と呼ぶ。」 is a typical use.",
        "**Summing up:** このように and 以上のように (“as shown above”) gather what came before, and are often followed by the writer’s conclusion."
      ]},
      "Some textbooks call the cause-and-result group [順接]{じゅんせつ} (a name that can also cover simple sequence), and restating may be called 同列 or 換言. Don’t worry about the names; learn what each signpost tells you to expect.",
      {fig:'<svg viewBox="0 0 340 360"><defs><marker id="e1u6a2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="18" text-anchor="middle">Where each signpost sends you</text><rect class="d-panel" x="20" y="32" width="90" height="34" rx="4" stroke-width="2"/><text x="65" y="54" text-anchor="middle">A</text><path class="d-ink" d="M110,49 L220,49" stroke-width="2" marker-end="url(#e1u6a2)"/><text x="265" y="47" text-anchor="middle">また・さらに</text><text class="s" x="265" y="63" text-anchor="middle">more of A</text><rect class="d-panel" x="20" y="82" width="90" height="34" rx="4" stroke-width="2"/><text x="65" y="104" text-anchor="middle">A</text><path class="d-ink" d="M110,92 C160,80 160,120 120,108" stroke-width="2" marker-end="url(#e1u6a2)"/><text x="265" y="97" text-anchor="middle">しかし・ところが</text><text class="s" x="265" y="113" text-anchor="middle">against A</text><rect class="d-panel" x="20" y="132" width="90" height="34" rx="4" stroke-width="2"/><text x="65" y="154" text-anchor="middle">A</text><path class="d-ink" d="M110,149 L220,149" stroke-width="3" marker-end="url(#e1u6a2)"/><text x="265" y="147" text-anchor="middle">したがって</text><text class="s" x="265" y="163" text-anchor="middle">result of A</text><rect class="d-panel" x="20" y="182" width="90" height="34" rx="4" stroke-width="2"/><text x="65" y="204" text-anchor="middle">A</text><path class="d-ink" d="M110,199 L220,199" stroke-width="2" stroke-dasharray="4 4" marker-end="url(#e1u6a2)"/><text x="265" y="197" text-anchor="middle">つまり</text><text class="s" x="265" y="213" text-anchor="middle">A again, clearer</text><rect class="d-panel" x="20" y="232" width="90" height="34" rx="4" stroke-width="2"/><text x="65" y="254" text-anchor="middle">A</text><path class="d-ink" d="M65,266 L65,286 L220,286" stroke-width="2" marker-end="url(#e1u6a2)"/><text x="265" y="268" text-anchor="middle">たとえば</text><text class="s" x="265" y="284" text-anchor="middle">a case of A</text><rect class="d-panel" x="20" y="302" width="90" height="34" rx="4" stroke-width="2"/><text x="65" y="324" text-anchor="middle">A</text><rect class="d-panel" x="220" y="302" width="90" height="34" rx="4" stroke-width="2"/><text x="265" y="324" text-anchor="middle">B</text><text x="165" y="314" text-anchor="middle">一方</text><text class="s" x="165" y="330" text-anchor="middle">A beside B</text></svg>', alt:"Six small diagrams. For また・さらに, an arrow continues straight on from A (more of A). For しかし・ところが, an arrow curls back against A. For したがって, a thick arrow leaves A (the result of A). For つまり, a dashed arrow (A again, clearer). For たとえば, an arrow drops down from A (a case of A). For 一方, box A is beside box B (A compared with B).", cap:"Each connective tells you the direction of the next sentence before you read it."}
    ]},
    {h:"Pairs that learners mix up", body:[
      "**しかし or 一方?** しかし goes against an expectation or claim. 一方 sets two things side by side for comparison, without one canceling the other.",
      {table:[
        ["Connective","Example","What it does"],
        ["一方","都市部では人口が増加している。一方、農村部では減少が続いている。","Compares two areas side by side"],
        ["しかし","支援制度は整えられた。しかし、利用者は増えていない。","Turns against the expectation that support would bring users"]
      ]},
      "**ところが.** ところが introduces a fact that turned out against expectation: 「予算は増えた。ところが、利用者は減少した。」 Because it reports what happened, it isn’t used to introduce the writer’s own intention or request. ✗「先行研究の多くは都市部を対象としてきた。ところが、本稿では農村部を対象としたい。」 Here しかし is the natural choice.",
      "**そのため or したがって?** Both lead to a result and often overlap. そのため (“for that reason”) is closer to a factual cause and effect. したがって (“therefore”) is closer to a logical conclusion and often introduces the writer’s claim.",
      "**つまり or すなわち?** Both restate. すなわち is more formal and common in definitions: 「第二言語、すなわち母語の後に習得する言語」. つまり is common in papers too, especially to sum up a point in simpler words.",
      "**では in papers.** As a change of topic, では usually opens the next question: 「では、なぜ利用者は増えないのだろうか。」 This is the writer telling you a new step in the argument is starting. さて and ところで are rarer in papers, because a paper doesn’t usually change topic suddenly.",
      {warn:"A connective tells you what the writer intends the link to be. Careful reading also checks whether the link is justified: a したがって does not by itself make a conclusion follow."}
    ]},
    {h:"Finding the 主張 (claim)", body:[
      "The [主張]{しゅちょう} (*shuchō*) is the writer’s main point: what they want the reader to accept ([[shuchou]]). The [根拠]{こんきょ} (*konkyo*) are the reasons and evidence offered for it ([[konkyo]]). Research Skills calls this pattern claim, evidence and reasoning ([[claim-evidence-reasoning]]).",
      "Claims tend to appear in predictable places:",
      {list:[
        "**After a turn:** after しかし, especially following 確かに…, as in the warm-up.",
        "**After a conclusion signpost:** したがって, よって, このように, 以上のように.",
        "**With claim-like sentence endings** (Unit 5, [[bunmatsu-hyougen|文末表現]]): ～べきである, ～必要がある, ～といえる, ～と考えられる, ～のではないだろうか.",
        "**At the start or end of the paper:** the purpose in はじめに and the conclusion in おわりに."
      ]},
      "Note that ～のではないだろうか (“isn’t it the case that…?”) is not a real question: it is a softened claim. And ～と考えられる is a hedged claim, not a weak one: the writer is committing to it, with care ({{hedging-japanese}}).",
      "Where is the claim in a paragraph? Japanese school teaching names three patterns: [頭括型]{とうかつがた} (main point first), [尾括型]{びかつがた} (main point last) and [双括型]{そうかつがた} (first and again at the end). Writing guides usually advise putting the main point first, but many texts, especially 新書 and essays, build up to it at the end. So don’t assume the first sentence is the claim: check the last sentence too."
    ]},
    {h:"Finding the 根拠 (reasons and evidence)", body:[
      "根拠 also have their signals:",
      {list:[
        "**Reasons:** なぜなら～からである, というのも～, ～ためである (“this is because…”).",
        "**Data:** 表1によると, 調査の結果, 実際 (“in fact”), followed by numbers or findings.",
        "**Other researchers:** 山田（2018）によれば, ～と指摘されている."
      ]},
      "Keep 根拠 apart from **examples**. An example after たとえば illustrates a point, so the reader can picture it; a 根拠 gives a reason to believe it. Both are useful, but in a summary (lesson 5) you keep the 根拠 and usually drop the examples.",
      {ex:"近年、大学の授業でオンライン教材の利用が広がっている。たしかに、オンライン教材には、時間や場所を選ばずに学習できるという利点がある。しかし、教材を配布するだけでは、学習の継続につながらない可能性がある。なぜなら、オンライン学習では、学習者が一人で計画を立てて進めなければならないからである。実際、B大学の調査では、オンライン講座の修了率は対面講座より低かった。したがって、オンライン教材を導入する際には、学習の進み具合を確認する仕組みも併せて整える必要がある。", label:"Practice text: one paragraph"},
      {table:[
        ["Sentence starts with","Job"],
        ["近年","Background"],
        ["たしかに","Concession ([譲歩]{じょうほ}): a point the writer accepts"],
        ["しかし","The problem the writer wants to raise"],
        ["なぜなら","根拠: a reason"],
        ["実際","根拠: evidence from data"],
        ["したがって","主張: ～必要がある"]
      ]},
      {fig:'<svg viewBox="0 0 340 300"><defs><marker id="e1u6a3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="18" text-anchor="middle">The skeleton of the paragraph</text><rect class="d-rose" x="40" y="32" width="260" height="62" rx="6" stroke-width="2"/><text x="170" y="56" text-anchor="middle">主張 (したがって…)</text><text class="s" x="170" y="78" text-anchor="middle">a system to check progress is needed</text><rect class="d-sage" x="20" y="170" width="140" height="70" rx="6" stroke-width="2"/><text x="90" y="194" text-anchor="middle">根拠 1</text><text class="s" x="90" y="212" text-anchor="middle">なぜなら: learners</text><text class="s" x="90" y="228" text-anchor="middle">must plan alone</text><rect class="d-sage" x="180" y="170" width="140" height="70" rx="6" stroke-width="2"/><text x="250" y="194" text-anchor="middle">根拠 2</text><text class="s" x="250" y="212" text-anchor="middle">実際: lower</text><text class="s" x="250" y="228" text-anchor="middle">completion rate</text><path class="d-ink" d="M90,170 L130,98" stroke-width="2" marker-end="url(#e1u6a3)"/><path class="d-ink" d="M250,170 L210,98" stroke-width="2" marker-end="url(#e1u6a3)"/><rect class="d-soft" x="60" y="256" width="220" height="34" rx="6" stroke-width="2" stroke-dasharray="5 4"/><text x="170" y="278" text-anchor="middle">譲歩 (たしかに…): set aside</text></svg>', alt:"A claim box at the top: 主張 (したがって…), a system to check progress is needed. Two evidence boxes below send arrows up to it: 根拠 1 (なぜなら: learners must plan alone) and 根拠 2 (実際: lower completion rate). At the bottom, a dashed box: 譲歩 (たしかに…), set aside.", cap:"Two 根拠 hold up the 主張. The concession (譲歩) is acknowledged and set aside."},
      {key:"Read the connectives first: they show you which sentences are background, which are 根拠 and which is the 主張."}
    ]}
   ],
   try:[
    {id:"e1u6-l3-x1", type:"sort", q:"Sort each connective by what it signals.", buckets:["Adds more (添加)","Goes against (逆接)","Leads to a result (因果)"], items:[
      {t:"また", b:0, why:"With また, you add another point that goes in the same direction."},
      {t:"さらに", b:0, why:"Writers use さらに (“furthermore”) to add a further point, often a stronger one."},
      {t:"加えて", b:0, why:"加えて means “in addition”, so it adds a point."},
      {t:"しかし", b:1, why:"しかし is the standard word for “however” in writing."},
      {t:"ところが", b:1, why:"After ところが comes a fact that turned out differently from what people expected."},
      {t:"そのため", b:2, why:"そのため means “for that reason”, so a result comes next."},
      {t:"したがって", b:2, why:"したがって means “therefore”, so a conclusion comes next."},
      {t:"よって", b:2, why:"よって (“thus”) is a formal way to draw a conclusion."}
    ]},
    {id:"e1u6-l3-x2", type:"match", q:"Match each connective to what usually comes after it.", pairs:[
      ["たとえば","A concrete case","After たとえば, you can expect an example (例示)."],
      ["つまり","The same idea, put more simply","Writers use つまり to say something again in other words or to sum it up (言い換え)."],
      ["一方","A second thing compared with the first","一方 puts two things side by side so that you can compare them (対比)."],
      ["では","The next question in the argument","In papers, では often opens a new question, as in 「では、なぜ…のだろうか。」"],
      ["なお","A side note or extra detail","Writers use なお to add an extra note (補足)."]
    ]},
    {id:"e1u6-l3-x3", type:"mcq", q:"Choose the best connective for the gap: 「都市部では人口が増加している。（　）、農村部では減少が続いている。」", options:[
      {t:"一方", ok:true, why:"The two sentences compare cities and rural areas side by side. You use 一方 for a comparison like this (対比)."},
      {t:"したがって", why:"With したがって, the rural decline would be a result of urban growth. The sentences only compare the two and don’t claim that one causes the other."},
      {t:"つまり", why:"You use つまり to say the same idea again. The rural decline is a different fact, so it doesn’t repeat the point about urban growth."},
      {t:"たとえば", why:"After たとえば, you’d expect an example of the point before it. Rural decline isn’t an example of urban growth."}
    ]},
    {id:"e1u6-l3-x4", type:"mcq", q:"In which sentence is ところが used naturally?", options:[
      {t:"予算は増えた。ところが、利用者は減少した。", ok:true, why:"You’d expect more users when there’s more money, but there were fewer. ところが is typically used to introduce a surprising fact like this."},
      {t:"先行研究の多くは都市部を対象としてきた。ところが、本稿では農村部を対象としたい。", why:"ところが reports a fact that turned out against expectation. You can’t use it to introduce what the writer wants to do (対象としたい). しかし would be natural here."},
      {t:"大雨が降った。ところが、試合は中止になった。", why:"You’d expect a match to be canceled after heavy rain, so there’s no surprise for ところが to mark. そのため fits here."},
      {t:"調査の方法を説明した。ところが、次に結果を述べる。", why:"The writer is only moving on to the next section, and that isn’t a surprise. 次に or では would be natural here."}
    ]},
    {id:"e1u6-l3-x5", type:"spot", q:"Read this practice paragraph. Tap every sentence that gives **根拠** (a reason or evidence) for the writer’s claim.", ask:"gives 根拠", parts:[
      {t:"地方では、高齢者の移動手段の確保が課題となっている。", flag:false, why:"This sentence gives the background. It introduces the problem but doesn’t give a reason for the claim."},
      " ",
      {t:"こうした地域では、路線バスだけでなく、予約制の乗り合いタクシーなどを組み合わせる必要がある。", flag:false, why:"The ending ～必要がある shows that this is the claim itself, not a reason for it."},
      " ",
      {t:"なぜなら、利用者の少ない地域では、決まった時刻に走る路線バスを維持する費用が大きいからである。", flag:true, why:"The pattern なぜなら～からである gives a reason, so this sentence is a 根拠."},
      " ",
      {t:"実際、C県の調査では、予約制の交通を導入した地域で高齢者の外出回数が増えたと報告されている。", flag:true, why:"The word 実際 introduces evidence from a survey, so this sentence is a 根拠."},
      " ",
      {t:"したがって、地域の実情に合わせて交通手段を組み合わせるべきである。", flag:false, why:"With したがって…べきである, the writer states the claim again as a conclusion."}
    ]},
    {id:"e1u6-l3-x6", type:"mcq", q:"「大学の授業で、学生の発言を成績に含める教員は多い。たしかに、発言を評価すれば、授業への参加を促すことができる。しかし、発言の回数だけで評価すると、考えてから話したい学生が不利になるおそれがある。したがって、発言を評価する場合には、回数ではなく内容を重視すべきである。」 Which sentence states the writer’s main claim?", options:[
      {t:"したがって、発言を評価する場合には、回数ではなく内容を重視すべきである。", ok:true, why:"したがって and ～べきである together show you the writer’s conclusion, the point that readers are supposed to accept."},
      {t:"たしかに、発言を評価すれば、授業への参加を促すことができる。", why:"たしかに marks a concession. The writer accepts this point, then sets it aside."},
      {t:"大学の授業で、学生の発言を成績に含める教員は多い。", why:"This sentence is background. It describes the situation and doesn’t give the writer’s view."},
      {t:"しかし、発言の回数だけで評価すると、考えてから話したい学生が不利になるおそれがある。", why:"This sentence raises the problem that supports the claim. The claim itself is the solution, and it comes after したがって."}
    ]},
    {id:"e1u6-l3-x7", type:"order", q:"The connectives in this practice paragraph show you the order. Put its sentences in order.", items:[
      {t:"近年、多くの大学でレポートの提出が電子化されている。", why:"近年 sets the background, so this sentence opens the paragraph."},
      {t:"たしかに、電子提出には紙を節約できるという利点がある。", why:"With たしかに, the writer admits a good point about the situation. The situation has to be described first."},
      {t:"しかし、画面上だけで読み直すと、誤字を見落としやすいという指摘もある。", why:"しかし turns against the point that the writer has just admitted, so it has to come right after it."},
      {t:"したがって、提出前に一度は印刷して読み直すことが望ましい。", why:"したがって draws the conclusion from the problem, so this sentence comes last."}
    ]}
   ],
   apply:{intro:"Use a Japanese paper or a chapter of a 新書. Any field works.", tasks:[
    {t:"Signpost hunt", how:["Choose two pages of your text.","Circle every connective at the start of a sentence.","Sort them by function: adding, contrast, cause and result, restating, example, comparison, change of topic, side note, summing up.","Note which functions the writer uses most."], write:"Connective → function (all you found)… Most common functions…"},
    {t:"Map one argument", how:["Choose one paragraph that argues something.","Write its 主張 in one Japanese sentence and in English.","List each 根拠 and the signal that marks it (なぜなら, 実際, 表1によると…).","Mark any concession (たしかに) and any example (たとえば)."], write:"主張… 根拠 1 (signal)… 根拠 2 (signal)… Concession… Examples…"},
    {t:"Read connectives first", how:["Take a new paragraph. Before reading it fully, read only the connectives.","Predict in one sentence what the paragraph argues.","Now read it properly and check your prediction."], write:"Connectives only… My prediction… What it actually said…"}
   ], proof:"A list of connectives sorted by function, one argument mapped as 主張 and 根拠 with their signals, and a prediction checked against the text."},
   read:[
     {book:"omu", where:"Section 4.4 “パラグラフ･ライティングで書く” (4.4.1 “パラグラフとトピック･センテンス”)", note:"Background reading in Japanese on paragraphs and topic sentences: knowing what writers aim for helps you find the main sentence when you read."}
   ]
  },
  /* ===================== LESSON 4 ===================== */
  {id:"e1u6-l4", title:"Reading kanji-heavy text", minutes:55,
   hook:{q:"You meet the word [再資源化]{さいしげんか} for the first time. You know [再]{さい} means “again”, [資源]{しげん} means “resources” and [化]{か} means “becoming” or “making into”. What is the best guess?", options:["Turning used materials back into resources (recycling)","A shortage of resources","Resources owned by a city","Searching for new resources"], answer:0, reveal:"**Recycling: turning used materials back into resources.** 再資源化 appears in environmental writing, for example in figures for how much waste is recycled. You didn’t need a dictionary: the meaning was in the parts. Many academic words are built from a small set of kanji pieces like 再〜 and 〜化. This lesson teaches the most useful ones, shows how to read long noun phrases, and introduces free tools for the words the parts can’t explain."},
   goals:[
     "Guess the meaning of unfamiliar compounds from common prefixes and suffixes such as 〜化, 〜性, 〜的, 〜率, 〜者, 非〜, 未〜 and 再〜, and know the limits of guessing",
     "Recognize 漢語 + する verbs in both their noun and verb forms",
     "Read long noun phrases and titles by finding the head noun and the compound particles (に関する, における…)",
     "Use online dictionaries, pop-up readers and Word’s furigana tool, and check what they get wrong"
   ],
   learn:[
    {h:"Why academic Japanese looks so dense", body:[
      {lead:"Open a Japanese paper and you may see whole lines with hardly any hiragana. That density has a reason, and once you see it, it becomes manageable."},
      "Academic Japanese uses many Sino-Japanese words ([[kango|漢語]]; see {{kango-and-wago}} in Unit 5). Each kanji carries meaning, so a two- or three-kanji word holds a lot of meaning. Writers also join words into long noun phrases, much as English academic writing uses [[nominalisation]].",
      {ex:"地方都市における外国人住民の情報入手に関する調査", label:"A typical paper title"},
      "That title has no verbs at all. Word by word it is: 地方都市 (regional cities) における (in) 外国人住民 (foreign residents) の 情報入手 (obtaining information) に関する (concerning) 調査 (survey): “A survey on how foreign residents in regional cities obtain information.” By the end of this lesson you will be able to take titles like this apart.",
      "Japanese university students learn much of this vocabulary by reading, not from lists, and they look words up too. Strategy matters more than knowing every kanji."
    ]},
    {h:"Build-a-word: pieces that repeat", body:[
      "A small set of prefixes and suffixes ([[kango-affix|kanji affixes]]) appears again and again. Learn them and many new words explain themselves:",
      {table:[
        ["Piece","Meaning","Examples"],
        ["〜[化]{か}","becoming, making into (-ization)","[都市化]{としか} urbanization, [高齢化]{こうれいか} population aging, [可視化]{かしか} visualization"],
        ["〜[性]{せい}","quality, nature (-ity, -ness)","[可能性]{かのうせい} possibility, [重要性]{じゅうようせい} importance, [信頼性]{しんらいせい} reliability"],
        ["〜[的]{てき}","-ic, -al: relating to","[経済的]{けいざいてき} economic, [社会的]{しゃかいてき} social, [具体的]{ぐたいてき} concrete"],
        ["〜[率]{りつ}","rate, ratio","[失業率]{しつぎょうりつ} unemployment rate, [進学率]{しんがくりつ} rate of going on to higher education, [回答率]{かいとうりつ} response rate"],
        ["〜[者]{しゃ}","person who…","[研究者]{けんきゅうしゃ} researcher, [回答者]{かいとうしゃ} respondent, [高齢者]{こうれいしゃ} older person"],
        ["[非]{ひ}〜","non-","[非正規]{ひせいき} non-regular (employment), [非言語]{ひげんご} non-verbal, [非営利]{ひえいり} non-profit"],
        ["[未]{み}〜","not yet","[未解決]{みかいけつ} unsolved, [未発表]{みはっぴょう} unpublished, [未成年]{みせいねん} under age"],
        ["[再]{さい}〜","again, re-","[再検討]{さいけんとう} re-examination, [再評価]{さいひょうか} reassessment, [再分析]{さいぶんせき} reanalysis"]
      ]},
      "A few more to know: [不]{ふ}〜 (not: [不十分]{ふじゅうぶん} insufficient, [不安定]{ふあんてい} unstable), [無]{む}〜 (without: [無関係]{むかんけい} unrelated, [無作為]{むさくい} random, as in random sampling), 〜[論]{ろん} (theory of…), and 〜[観]{かん} (view of…, as in [価値観]{かちかん} values).",
      "The pieces also tell you how a word behaves in a sentence. 〜的 words work like な-adjectives: 経済的な影響 (an economic effect), 経済的に (economically). 〜性, 〜率 and 〜者 make nouns. Many 〜化 words can take する or 〜が進む: 高齢化が進む (aging advances)."
    ]},
    {h:"The limits of guessing", body:[
      "Guessing from parts is a strong strategy for **understanding**, but a risky one for **writing**, for two reasons.",
      "First, which negative prefix a word takes is fixed by usage, not by logic. It is 不正確 (inaccurate) but 非公式 (unofficial), 無関係 (unrelated) and 未完成 (unfinished). You can’t swap them. When you write, use words you have seen, and check new ones in a dictionary.",
      "Second, a word is not always the sum of its parts. 非常勤 is 非 + 常勤 (“not full-time”: a part-time post, as in 非常勤講師). But 非常口 is 非常 (emergency) + 口 (exit): an emergency exit. And 非常に simply means “very”. Read the whole word, and if a guess doesn’t fit the sentence, look it up.",
      "Readings can surprise you too. 率 is read りつ when it means “rate” (失業率), but そつ in words such as 引率 (leading a group) and 軽率 (careless). A few words have two accepted readings: 出生率 (birth rate) is read both しゅっしょうりつ and しゅっせいりつ.",
      {warn:"Use part-by-part guessing to keep reading, then confirm the words that matter (those in the claim, the title, or repeated often) in a dictionary."}
    ]},
    {h:"漢語 + する: verbs hiding in nouns", body:[
      "Many 漢語 are nouns that become verbs by adding する. Grammars call them [漢語]{かんご}サ[変]{へん}[動詞]{どうし} (*kango sahen dōshi*, “Sino-Japanese suru verbs”). Academic writing switches freely between the noun and the verb ([[sahen-doushi]]), so learn both shapes:",
      {table:[
        ["Noun use","Verb use","Meaning"],
        ["調査を行う","[調査]{ちょうさ}する","investigate, survey"],
        ["分析を行う","[分析]{ぶんせき}する","analyze"],
        ["検討を加える","[検討]{けんとう}する","examine, consider"],
        ["～の増加が見られる","[増加]{ぞうか}する","increase"],
        ["～との指摘がある","[指摘]{してき}する","point out"],
        ["～という示唆が得られた","[示唆]{しさ}する","suggest, imply"]
      ]},
      "So 「調査を行った」 and 「調査した」 report the same action; the noun form simply sounds more formal. Watch for these verbs in the passive, which is very common in papers: 指摘されている (“it has been pointed out”), 示唆される (“it is suggested”), 実施された (“was carried out”).",
      "Not every 漢語 can take する. Nouns for things and people (問題, 研究者) and words ending in 〜性 or 〜的 can’t: you can say 増加する but not ✗可能性する or ✗経済的する."
    ]},
    {h:"Long noun phrases: find the head first", body:[
      "In Japanese, everything that describes a noun comes **before** it. So in a long phrase, the main noun (the head) is at the **end**. Find it first, then read the description backwards from it.",
      {ex:"地方の大学に進学した留学生が卒業後に直面する問題\n\nHead noun: 問題 (problems)\nWhich problems? → 卒業後に直面する (faced after graduating)\nFaced by whom? → 留学生 (international students)\nWhich students? → 地方の大学に進学した (who entered regional universities)\n\n“The problems that international students who entered regional universities face after graduating”", label:"Example", mono:true},
      "Titles add **compound particles** ([複合助詞]{ふくごうじょし}), which work like English prepositions ([[fukugou-joshi]]):",
      {table:[
        ["Particle","Meaning","Example"],
        ["に関する","about, concerning","敬語使用に関する研究 (a study on keigo use)"],
        ["における","in, at (a place, time or field)","日本語学習者における… (among learners of Japanese)"],
        ["による","by, through, caused by","SNSによる情報発信 (sending information via social media)"],
        ["に対する","toward, regarding","留学生に対する支援 (support for international students)"],
        ["としての","as","第二言語としての日本語 (Japanese as a second language)"],
        ["をめぐる","surrounding, over (a debate)","移民政策をめぐる議論 (debate over immigration policy)"]
      ]},
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e1u6a4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="18" text-anchor="middle">Read a title from the end</text><rect class="d-rose" x="110" y="34" width="120" height="40" rx="6" stroke-width="2"/><text x="170" y="59" text-anchor="middle">研究 (head)</text><path class="d-ink" d="M170,100 L170,78" stroke-width="2" marker-end="url(#e1u6a4)"/><rect class="d-gold" x="70" y="102" width="200" height="40" rx="6" stroke-width="2"/><text x="170" y="127" text-anchor="middle">敬語使用に関する</text><path class="d-ink" d="M170,168 L170,146" stroke-width="2" marker-end="url(#e1u6a4)"/><rect class="d-sage" x="50" y="170" width="240" height="40" rx="6" stroke-width="2"/><text x="170" y="195" text-anchor="middle">日本語学習者における</text><text class="s" x="170" y="236" text-anchor="middle">Order in Japanese: bottom → top</text><text class="s" x="170" y="254" text-anchor="middle">Order in English: top → bottom</text><rect class="d-panel" x="20" y="268" width="300" height="50" rx="6" stroke-width="2"/><text x="170" y="289" text-anchor="middle">A study on the use of keigo</text><text x="170" y="307" text-anchor="middle">among learners of Japanese</text></svg>', alt:"The title 日本語学習者における敬語使用に関する研究 broken into three stacked boxes. Top: 研究 (the head noun). Middle: 敬語使用に関する, with an arrow pointing up to 研究. Bottom: 日本語学習者における, with an arrow pointing up to the middle box. Notes: the Japanese order runs bottom to top, the English order top to bottom. The translation: A study on the use of keigo among learners of Japanese.", cap:"日本語学習者における敬語使用に関する研究: start at the head noun, 研究, and work backwards."}
    ]},
    {h:"Tools that help (and their limits)", body:[
      "Free tools can make kanji-heavy reading much easier ({{japanese-reading-tools}}):",
      {list:[
        "**Online dictionaries.** [[jisho-tool|Jisho.org]] is a free Japanese–English dictionary. You can look up a kanji you can’t type by drawing it or by choosing its parts (radicals). Weblio is free with advertising. It offers Japanese–Japanese (国語辞典) and Japanese–English dictionaries. A Japanese–Japanese definition is good practice once you are ready.",
        "**Pop-up dictionaries for the browser.** Extensions such as 10ten Japanese Reader (formerly Rikaichamp) and Yomitan (the successor to Yomichan) show the reading and meaning of a word when you point at it. Both are free and open source. 10ten works in several browsers, including Firefox, Chrome, Edge and Safari. Yomitan works in Chrome, Firefox and Edge. After installing Yomitan, you add dictionaries to it.",
        "**[[furigana|Furigana]] in Word.** Microsoft Word’s Phonetic Guide (ルビ in Japanese versions) adds readings above kanji: select the text, then **Home → Font group → Phonetic Guide** (menus can differ between versions). It needs Japanese language features turned on. For Japanese it usually fills in suggested readings, which you can edit.",
        "**Machine translation.** It is useful for checking your understanding of a hard sentence. But it often loses hedges (と考えられる may come out as a flat statement). It also guesses missing subjects and mistranslates technical terms. Use it as a second opinion, never instead of reading ({{ai-language-tools}}). Japanese Foundations Unit 12, Lesson 9 shows how to check it step by step ({{machine-translation-japanese}})."
      ]},
      {warn:"Automatic readings can be wrong, especially for names of people and places and for technical terms. A pop-up or Word may give a common reading where the field uses another. Check important readings in a dictionary or in the paper itself: many papers give the author’s name in romaji or kana."},
      {h:"A routine for a dense page"},
      {ol:[
        "Read the title and headings; find each head noun.",
        "Read the page once without a dictionary, underlining words you don’t know.",
        "Look up only the words that block understanding: those in the main claim, in headings, or repeated several times.",
        "Add them to a word list with reading, meaning and an example sentence, and review it regularly ([[spaced-review]])."
      ]},
      {key:"Guess from parts to keep going, find the head noun to untangle long phrases, and use tools for the words that matter."}
    ]}
   ],
   try:[
    {id:"e1u6-l4-x1", type:"match", q:"Match each piece to its meaning.", pairs:[
      ["〜化 (都市化, 高齢化)","becoming, making into","Adding 化 turns a word into a process. 都市化 is “becoming urban”, or urbanization."],
      ["〜性 (可能性, 重要性)","quality, nature","Adding 性 makes an abstract noun for a quality, such as possibility or importance."],
      ["〜率 (失業率, 回答率)","rate, ratio","率 (りつ) means rate, as in the unemployment rate or the response rate."],
      ["〜者 (研究者, 回答者)","person who…","者 (しゃ) stands for a person, such as a researcher or a respondent."],
      ["未〜 (未解決, 未発表)","not yet","未 means that something hasn’t happened yet, as in unsolved or unpublished."],
      ["再〜 (再検討, 再評価)","again","再 means doing something again, as in re-examining or reassessing."]
    ]},
    {id:"e1u6-l4-x2", type:"mcq", q:"In a method section you read: 「未回答の項目は分析から除外した。」 What were removed from the analysis?", options:[
      {t:"Questions the respondents left unanswered", ok:true, why:"未 (not yet) + 回答 (answer) means that these items weren’t answered. 除外した says they were left out of the analysis."},
      {t:"Questions with wrong answers", why:"未 means “not yet”. It doesn’t mean “wrong”. Wrong answers would be called something like 誤答."},
      {t:"Respondents who refused to take part in the survey", why:"項目 are items or questions, not people. People who answered are called 回答者."},
      {t:"Answers that have not been analyzed yet", why:"The sentence says that the items were *excluded from* the analysis (分析から除外). It doesn’t say that the analysis is still to come."}
    ]},
    {id:"e1u6-l4-x3", type:"mcq", q:"How is 回答率 (response rate) read?", options:[
      {t:"かいとうりつ", ok:true, why:"When 率 means “rate”, you read it りつ, as in 回答率, 失業率 and 進学率."},
      {t:"かいとうそつ", why:"率 is read そつ in words about leading or haste, such as 引率 and 軽率, but not in words for a rate."},
      {t:"かいとうりち", why:"The kanji 率 is never read りち."},
      {t:"かいとうらつ", why:"The kanji 率 is never read らつ."}
    ]},
    {id:"e1u6-l4-x4", type:"sort", q:"Which of these words can become a verb by adding **する** directly?", buckets:["Can take する","Cannot take する"], items:[
      {t:"調査", b:0, why:"調査 is a 漢語 that takes する, so 調査する means “investigate”."},
      {t:"分析", b:0, why:"You can say 分析する (analyze), because 分析 is a 漢語 that works with する."},
      {t:"比較", b:0, why:"比較 is a 漢語, and with する it becomes the verb 比較する (compare)."},
      {t:"減少", b:0, why:"The 漢語 減少 becomes a verb with する: 減少する means “decrease”."},
      {t:"可能性", b:1, why:"Words with 〜性 are nouns for a quality. You say 可能性がある, not ✗可能性する."},
      {t:"経済的", b:1, why:"Words with 〜的 work like な-adjectives, as in 経済的な and 経済的に. They don’t take する."},
      {t:"回答者", b:1, why:"Words with 〜者 name people, and you can’t turn a person into a verb with する. The action is 回答する."},
      {t:"失業率", b:1, why:"Words with 〜率 name a rate. A rate is a quantity, not an action, so する doesn’t fit."}
    ]},
    {id:"e1u6-l4-x5", type:"mcq", q:"Which is the best English translation of the paper title 「日本語学習者における敬語使用に関する研究」?", options:[
      {t:"A study on the use of keigo among learners of Japanese", ok:true, why:"The head noun is 研究 (study). に関する (on, concerning) links it to 敬語使用 (keigo use), and における (among, in) links that to 日本語学習者 (learners of Japanese)."},
      {t:"Learners of Japanese study keigo", why:"The title has no verb. 研究 at the end is a noun and the head of the phrase, so the title names a study. It doesn’t say what learners do."},
      {t:"Research on learners of Japanese as users of keigo", why:"における means “among, in” and links the learners to 敬語使用. It doesn’t mean “as users of”. The study is about keigo use."},
      {t:"Keigo research carried out in Japanese language schools", why:"日本語学習者 are learners of Japanese. The title doesn’t mention any schools."}
    ]},
    {id:"e1u6-l4-x6", type:"mcq", q:"What is the head noun of 「地方の大学に進学した留学生が卒業後に直面する問題」?", options:[
      {t:"問題", ok:true, why:"In Japanese, the words that describe a noun come before it, so the head is at the end. Here it’s 問題 (problems), and everything before it says which problems."},
      {t:"留学生", why:"留学生 is the subject inside the description, because the students are the ones who face the problems. It isn’t the head of the whole phrase."},
      {t:"大学", why:"大学 belongs to the description of the students, who entered regional universities."},
      {t:"卒業後", why:"卒業後 (after graduating) tells you when the students face the problems. It’s part of the description, not the head."}
    ]},
    {id:"e1u6-l4-x7", type:"mcq", q:"Cheska, a master’s student in regional disaster and community studies, uses a pop-up dictionary while reading. It shows しゅっせいりつ for 出生率, but her lecturer said しゅっしょうりつ. What should she conclude?", options:[
      {t:"Both readings are accepted; she can follow her lecturer’s usage", ok:true, why:"Dictionaries list both readings for 出生率. When a word has two accepted readings, use the one that your teacher and your field use."},
      {t:"The pop-up dictionary is broken and shouldn’t be used for reading", why:"The dictionary isn’t wrong here, because it shows one of two accepted readings. These tools are still very useful. Just check the readings that matter."},
      {t:"Her lecturer made a mistake", why:"しゅっしょうりつ is an accepted reading, and it’s widely used in population statistics."},
      {t:"出生率 must mean two different things", why:"Both readings mean the same thing, the birth rate."}
    ]}
   ],
   apply:{intro:"You need a Japanese text in your field (a paper from lesson 1 works well) and a phone or computer.", tasks:[
    {t:"Collect ten 漢語 and take them apart", how:["From a 新書 or a J-STAGE article, collect ten 漢語 you didn’t know.","For each, write its reading and split it into parts.","Guess the meaning from the parts, then check it in Jisho.org or Weblio.","Mark which guesses were right and which parts misled you."], write:"漢語 (reading) — parts — my guess — dictionary meaning — right? (×10)…"},
    {t:"Take apart three titles", how:["Find three paper titles in CiNii Research or J-STAGE that use compound particles (に関する, における, による…).","For each, find the head noun first.","Write a natural English translation."], write:"Title → head noun → English (×3)…"},
    {t:"Set up a reading tool", how:["On a computer: open your browser’s extension store (Chrome Web Store, Firefox Add-ons or Edge Add-ons) and install 10ten Japanese Reader or Yomitan. Follow the extension’s own setup page (Yomitan asks you to add dictionaries).","On a phone: bookmark Jisho.org, or install a dictionary app you trust; copy and paste words into it as you read.","In Word (optional): paste a sentence, select it and use Home → Phonetic Guide to add furigana. Check every reading it suggests.","Use the tool on one page of your text and note anything it got wrong."], write:"Tool I set up… One reading or meaning it got wrong or couldn’t find…"}
   ], proof:"Ten 漢語 split into parts with guesses checked, three titles translated from the head noun, and one reading tool set up and tested."},
   read:[
     {book:"omu", where:"Section 4.5 “文章を読みやすくする” (4.5.1 “文の長さ”, 4.5.2 “語句と表記の統一”)", note:"Background reading in Japanese: advice to writers on sentence length and consistent wording, which explains why some texts are easier to read than others."}
   ]
  },
  /* ===================== LESSON 5 ===================== */
  {id:"e1u6-l5", title:"Summarizing in である style", minutes:55,
   hook:{q:"Your teacher asks for a 400-[字]{じ} [要約]{ようやく} (summary) of a 4,000-[字]{じ} article. Which of these belongs in it?", options:["Your own opinion of the article","The author’s main claim and key reasons","Every example the author gives","Long quotations from the article"], answer:1, reveal:"**The author’s main claim and key reasons.** A 要約 (yōyaku) restates the core of a text, shorter and in your own words. Your opinion belongs in a separate part, if the task asks for one; examples are usually cut; and long quotations use up the limit without showing you understood. This lesson shows what to keep and what to cut, how to write a summary in である style, and how to check it."},
   goals:[
     "Explain what a 要約 is and how it differs from 感想 (impressions) and 意見 (opinion)",
     "Decide what to keep (主張, main 根拠, conclusion) and what to cut (examples, repetition, detail)",
     "Write a summary in consistent である style with suitable reporting verbs",
     "Check a summary for accuracy, own wording, style and 字数"
   ],
   learn:[
    {h:"What a 要約 is, and what it isn’t", body:[
      {lead:"Summarizing is one of the most common tasks in Japanese university classes. It is also one of the best ways to check that you understood a text."},
      "A [要約]{ようやく} (*yōyaku*) restates the main points of a text in fewer words and in your own words. It answers one question: **what does this text say?** It is the Japanese form of [[summary-writing]] ([[youyaku]]) (see {{quote-paraphrase-summary}} in Research Skills).",
      "A 要約 is not:",
      {list:[
        "**感想** ([感想]{かんそう}, impressions): what you felt while reading.",
        "**意見** (opinion) or **批評** ([批評]{ひひょう}, critique): whether you agree and why.",
        "**A list of quotations:** copied sentences joined together do not show that you understood the text."
      ]},
      "Many tasks ask for both: 「本文を要約したうえで、あなたの意見を述べよ。」 (“Summarize the text, and then give your opinion.”) In that case, keep them in separate paragraphs, with the summary first. Then your reader can always tell the author’s view from yours.",
      {tip:"Summarizing in Japanese is hard because you must understand the argument and rephrase it in a second language at the same time. Japanese students find 要約 hard too. Short, regular practice helps more than one long attempt."}
    ]},
    {h:"What to keep and what to cut", body:[
      "Lesson 3 gave you the tools: find the 主張 and its 根拠, and use connectives to see what each sentence does.",
      {table:[
        ["Usually keep","Usually cut"],
        ["The 主張 (the author’s main point)","Examples after たとえば"],
        ["The main 根拠 (reasons and key evidence)","Repetitions and restatements after つまり, if the point is already clear"],
        ["The question or problem the text answers","Anecdotes and personal stories used to illustrate"],
        ["The conclusion (after したがって, このように…)","Detailed numbers, unless a figure is the point"],
        ["Important hedges and limits (～可能性がある)","Side notes after なお"]
      ]},
      "Keep the author’s level of certainty. If the text says 「～可能性がある」 (“may”), your summary must not turn it into a fact. If it says 「～という声もある」 (“some people say”), don’t make it sound like everyone says it. Changing a hedge is one of the most common summary errors, in any language ({{hedging-japanese}}).",
      {fig:'<svg viewBox="0 0 340 330"><defs><marker id="e1u6a5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="d-inkf" d="M0,0 L10,5 L0,10 z"/></marker></defs><text x="170" y="18" text-anchor="middle">From article to 要約</text><path class="d-soft" d="M20,32 L320,32 L250,122 L90,122 Z" stroke-width="2"/><text x="170" y="56" text-anchor="middle">Article · 4,000字</text><text class="s" x="170" y="76" text-anchor="middle">background · examples · data</text><text class="s" x="170" y="92" text-anchor="middle">· repetition · 主張 · 根拠</text><text class="s" x="170" y="108" text-anchor="middle">cut: 例・繰り返し・細部</text><path class="d-ink" d="M170,124 L170,146" stroke-width="2" marker-end="url(#e1u6a5)"/><rect class="d-gold" x="60" y="148" width="220" height="62" rx="6" stroke-width="2"/><text x="170" y="172" text-anchor="middle">Main points</text><text class="s" x="170" y="192" text-anchor="middle">one per paragraph or section</text><path class="d-ink" d="M170,210 L170,232" stroke-width="2" marker-end="url(#e1u6a5)"/><rect class="d-sage" x="90" y="234" width="160" height="62" rx="6" stroke-width="2"/><text x="170" y="258" text-anchor="middle">要約 · 400字</text><text class="s" x="170" y="278" text-anchor="middle">主張 + 根拠, である</text><text class="s" x="170" y="318" text-anchor="middle">Your own words, the author’s view</text></svg>', alt:"A funnel. At the top, a wide shape: the article, 4,000 characters, containing background, examples, data, repetition, claim and evidence; examples, repetition and detail are cut. An arrow leads to a box: main points, one per paragraph or section. Another arrow leads to a small box: the 要約, 400 characters, claim plus evidence, in である style. Note: your own words, the author’s view.", cap:"A 要約 keeps the author’s argument and drops what only illustrates or repeats it."}
    ]},
    {h:"Five steps to a summary", body:[
      {ol:[
        "**Read the whole text first.** Find the question it answers (問い) and its 主張. In a paper, start with the 要旨, はじめに and おわりに (lesson 2).",
        "**Mark the main sentence of each paragraph or section.** Look for the signposts from lesson 3.",
        "**Decide what to keep and what to cut,** using the table above.",
        "**Write without looking at the text.** Put each main point into your own words, in である style, and join the points with connectives (また, しかし, そのため, したがって).",
        "**Check** against the original: accuracy, hedges, style and length."
      ]},
      "Writing without looking (step 4) is the key to using your own words. If you write with the original open, it is very easy to copy its sentences with a few words changed, which Research Skills calls [[patchwriting]]. You may keep the author’s key technical terms; you can’t keep their sentences (see [[paraphrase]], and Unit 7 for quoting in Japanese, {{quoting-in-japanese}})."
    ]},
    {h:"Writing it in である style", body:[
      "Summaries in reports are written in [[dearu-tai|である style]] (Unit 5: {{desu-masu-and-dearu}}). Keep the whole summary in one style: never mix です・ます sentences in.",
      "These frames are common:",
      {table:[
        ["Frame","Use"],
        ["この論文は、～について論じたものである。","Opening: what the text is about"],
        ["筆者は、～と主張している。","The main claim"],
        ["筆者によれば、～。","Reporting the author’s view"],
        ["その根拠として、～が挙げられている。","Introducing the reasons"],
        ["さらに、～と指摘している。","Adding another point"],
        ["以上から、筆者は～と結論づけている。","The conclusion"]
      ]},
      "Choose the reporting verb that matches what the author does:",
      {table:[
        ["Verb","Meaning"],
        ["[述]{の}べている","states, says (neutral)"],
        ["[主張]{しゅちょう}している","argues, claims (the main point)"],
        ["[指摘]{してき}している","points out (a problem or fact)"],
        ["[論]{ろん}じている","discusses, argues at length"],
        ["[結論]{けつろん}づけている","concludes"]
      ]},
      "The ～ている form is normal for reporting what a text says, because the text goes on saying it. In a report that summarizes a named source, name the author and year once at the start: 「田中（2021）は、～と述べている。」 After that, また and さらに are often enough. You don’t need the author’s name in every sentence. In a 要約 exercise, 筆者 means the author of the text you are summarizing. In a longer report, 筆者 can also mean you, the report’s writer (lesson 2). There, use the author’s name (田中は…) instead to avoid confusion. Likewise, don’t call the source 本稿: in your own writing 本稿 means your own report."
    ]},
    {h:"An example", body:[
      "Here is a practice source text of about 250 characters:",
      {ex:"近年、多くの大学図書館が、静かに本を読む場所から、学生が話し合いながら学ぶ場所へと変わりつつある。たとえば、可動式の机やホワイトボードを備えた「ラーニング・コモンズ」を設ける大学が増えている。こうした空間では、学生が互いに説明し合うことで理解が深まると期待されている。しかし、話し声が気になり、一人で集中したい学生が図書館を利用しにくくなったという声もある。つまり、一つの空間ですべての学び方に対応することは難しい。したがって、大学図書館は、話し合う場と静かに学ぶ場を明確に分けて設計する必要がある。", label:"Source text (for practice)"},
      "And a summary of about 140 characters:",
      {ex:"筆者によれば、多くの大学図書館は、学生が話し合いながら学ぶ場へと変わりつつある。しかし、静かに集中したい学生が利用しにくくなったという声もあり、一つの空間ですべての学び方に対応することは難しい。そのため筆者は、話し合う場と静かに学ぶ場を分けて設計する必要があると主張している。", label:"要約 (about half the length)"},
      "What happened:",
      {list:[
        "**Cut:** the example (ラーニング・コモンズ, the movable desks), and the expected benefit, which only supports the background.",
        "**Kept:** the change (still “many” libraries, 多くの, not all of them), the problem, and the claim (～必要がある).",
        "**Kept the hedge:** 「という声もある」 stays, because the text reports some students’ views, not a proven fact.",
        "**Reworded:** sentences were combined and connectives chosen to show the logic (しかし, そのため)."
      ]},
      "Compare a weak attempt:",
      {ex:"✗ 大学図書館は変わりつつあります。たとえば、可動式の机やホワイトボードを備えた「ラーニング・コモンズ」を設ける大学が増えている。私も、静かに勉強できる場所は必要だと思う。", label:"A weak summary"},
      "It mixes です・ます (変わりつつあります) with である, keeps an example copied word for word, adds the writer’s own opinion (私も…と思う), and loses the author’s claim entirely."
    ]},
    {h:"Checking your summary", body:[
      {list:[
        "Is the author’s **主張** there, clearly?",
        "Are the main **根拠** there, and are examples and side notes gone?",
        "Are the author’s **hedges** kept (可能性がある, という声もある)?",
        "Is there **none of your own opinion**, and none of your own extra facts?",
        "Is it in **your own words**, apart from key terms?",
        "Is it all in **である style**, with written words rather than spoken ones ({{written-vs-spoken-japanese}})?",
        "Is it within the **字数** (character count)?"
      ]},
      "Japanese length limits are counted in characters (字). Punctuation marks such as 、 and 。 and brackets such as 「」 usually count as one character each. Word processors count characters for you; check which count your teacher means. Many teachers expect you to use most of the limit, so a 400字以内 summary of 150 characters may lose points. If you are not sure, ask.",
      {warn:"AI summarizing tools can drop hedges, add claims the text doesn’t make, and miss the main point of a long argument. Follow your course’s rules on AI. Check any tool’s output against the original. Never hand in a machine-made summary as your own ({{japanese-plagiarism-ai}})."},
      {key:"A good 要約 is the author’s argument, shorter, in your own words and in である style, with the author’s hedges intact and your opinion left out."}
    ]}
   ],
   try:[
    {id:"e1u6-l5-x1", type:"sort", q:"You are summarizing a paper. Sort each element: **usually keep** or **usually cut**?", buckets:["Usually keep","Usually cut"], items:[
      {t:"The author’s main claim", b:0, why:"A summary has to tell readers what the author claims, so keep the 主張."},
      {t:"The main reasons given for the claim", b:0, why:"The 根拠 show why the author believes the claim. Keep the main ones."},
      {t:"The author’s conclusion", b:0, why:"The author’s conclusion belongs in the summary. You’ll often find it after したがって or 以上から."},
      {t:"An example introduced with たとえば", b:1, why:"An example helps readers of the original text to picture the point. In a summary, you keep the point and leave the example out."},
      {t:"A personal story used to illustrate a point", b:1, why:"A personal story is a kind of example. Cut it unless it’s the evidence itself."},
      {t:"A sentence that restates an earlier point", b:1, why:"Readers of a summary only need each point once, so you can cut the repetition."},
      {t:"Your own view of the author’s argument", b:1, why:"A 要約 reports the author’s view. If the task asks for your opinion, write it separately."}
    ]},
    {id:"e1u6-l5-x2", type:"mcq", q:"The source says: 「この結果から、睡眠時間の短さが成績の低下につながっている可能性が考えられる。」 Which summary sentence is the most accurate?", options:[
      {t:"筆者は、睡眠時間の短さが成績の低下につながっている可能性を指摘している。", ok:true, why:"This sentence keeps the hedge (可能性), reports it with a suitable verb (指摘している) and stays in である style."},
      {t:"筆者は、睡眠不足が成績低下の原因であることを証明した。", why:"The source only suggests a possibility. “Proved that sleep loss is the cause” is far stronger than what the author said."},
      {t:"睡眠時間が短いと成績が下がるので、学生はもっと寝るべきだと思う。", why:"This version drops the hedge and adds advice that the author didn’t give. It also ends with the summarizer’s own opinion (と思う)."},
      {t:"この結果から、睡眠時間の短さが成績の低下につながっている可能性が考えられます。", why:"This version copies the source and only switches to です・ます, which doesn’t fit the style of a summary. It also doesn’t show that the writer understood the text."}
    ]},
    {id:"e1u6-l5-x3", type:"spot", q:"A student’s 要約 of the library text in this lesson. Tap every part that is a **problem** in a である-style summary.", ask:"is a problem", parts:[
      {t:"筆者によれば、多くの大学図書館は話し合いながら学ぶ場へと変わりつつあります。", flag:true, why:"変わりつつあります is in です・ます style. In a である-style summary, you’d write 変わりつつある."},
      " ",
      {t:"たとえば、可動式の机やホワイトボードを備えた「ラーニング・コモンズ」を設ける大学が増えている。", flag:true, why:"This is an example, and the student copied it word for word. Leave examples out of a summary, and don’t copy sentences."},
      " ",
      {t:"しかし、静かに集中したい学生が利用しにくくなったという声もある。", flag:false, why:"The author raises this problem, and the student kept the hedge (という声もある). It belongs in the summary."},
      " ",
      {t:"私も、静かに勉強できる場所は必要だと思う。", flag:true, why:"The student is giving their own opinion here. It doesn’t belong in the 要約 itself."},
      " ",
      {t:"そのため筆者は、話し合う場と静かに学ぶ場を分けて設計する必要があると主張している。", flag:false, why:"The student reports the author’s claim with 主張している and stays in である style. A summary needs this sentence."}
    ]},
    {id:"e1u6-l5-x4", type:"mcq", q:"Which is the correct である-style version of 「筆者は、制度の見直しが必要だと述べています。」?", options:[
      {t:"筆者は、制度の見直しが必要だと述べている。", ok:true, why:"In である style, ている stays in its plain form, so 述べています becomes 述べている."},
      {t:"筆者は、制度の見直しが必要だと述べてる。", why:"述べてる drops the い of ている. People shorten it like this when they speak (話し言葉), but it doesn’t belong in a written report."},
      {t:"筆者は、制度の見直しが必要だと述べているである。", why:"である goes after nouns and な-adjectives (or after の, as in ～のである), not directly after a verb. The plain verb 述べている is already a complete ending."},
      {t:"筆者は、制度の見直しが必要だと述べております。", why:"述べております uses おる, a courteous form (丁重語, also called 謙譲語Ⅱ), plus ます. It’s still です・ます style. It suits formal speech and letters, but not a である summary."}
    ]},
    {id:"e1u6-l5-x5", type:"order", q:"Put the steps for writing a 要約 in order.", items:[
      {t:"Read the whole text and find its question and 主張", why:"Until you know the main point, you can’t choose what to keep."},
      {t:"Mark the main sentence of each paragraph or section", why:"Marking the main sentences turns a long text into a short list of points."},
      {t:"Decide what to keep (主張, 根拠) and what to cut (examples, repetition)", why:"Choose what to keep before you start to write."},
      {t:"Write in your own words in である style, without looking at the text", why:"If you write from your notes and don’t look at the original, the wording will be your own."},
      {t:"Check accuracy, hedges, style and 字数 against the original", why:"Check at the end, when you have a full draft to compare with the original."}
    ]},
    {id:"e1u6-l5-x6", type:"match", q:"Match each reporting verb to its meaning.", pairs:[
      ["述べている","states, says (neutral)","述べる is a neutral verb for what a text says."],
      ["主張している","argues, claims","Use 主張する to report the author’s main point."],
      ["指摘している","points out","Use 指摘する when the author draws attention to a problem or a fact."],
      ["論じている","discusses at length","論じる means that the author discusses or argues a topic in depth."],
      ["結論づけている","concludes","Use 結論づける to report the conclusion that the author reaches."]
    ]},
    {id:"e1u6-l5-x7", type:"number", q:"Your teacher asks for a summary of 400字以内 (400 characters or fewer) and says it must be at least 90% of the limit. What is the smallest number of characters your summary can have?", answer:360, tol:0, unit:"字", why:"90% of 400 is 0.9 × 400 = 360. So the summary must have between 360 and 400 characters, and punctuation such as 、 and 。 counts too.", wrongs:[
      {v:40, tol:0, why:"You worked out 10% of 400. Those 40 characters are the part you’re allowed to leave unused, not the minimum length."},
      {v:400, tol:0, why:"400 is the maximum, because 以内 means “within”. The question asks for the minimum."},
      {v:440, tol:0, why:"440 is 110% of 400. 以内 means that the summary must not go over 400."}
    ]}
   ],
   apply:{intro:"Use any Japanese text of 1,500–4,000 characters: a section of a paper, a chapter of a 新書, or an article from your course.", tasks:[
    {t:"Write a 400-字 summary", how:["Read the text and write its 主張 in one sentence.","List the main 根拠 and mark what you will cut.","Close the text and write a summary of 360–400 characters in である style.","Count the characters with a word processor."], write:"主張 in one sentence… 根拠… What I cut… My summary (360–400字)…"},
    {t:"Check it against the list", how:["Go through the checklist in this lesson, one point at a time.","Compare every hedge in the original with your summary.","Underline any phrase longer than a technical term that you copied, and reword it."], write:"Problems I found and how I fixed them…"},
    {t:"Summarize, then respond", how:["Take the same text. Write a second short paragraph with your own opinion, starting 「この主張に対して、私は…」 or 「筆者の主張には…」.","Make sure a reader can tell exactly where the summary ends and your opinion begins."], write:"My opinion paragraph…"}
   ], proof:"A 360–400-character summary in である style, checked against the checklist, and a separate paragraph giving your own view."},
   read:[
     {book:"omu", where:"Section 2 “アカデミック･ライティングとは” (2.1 “論理的にわかりやすい客観的な文章をめざす”, 2.2 “作文・感想文とは異なる”)", note:"In Japanese: why academic writing is not a 感想文 (a piece of impressions), which is the same line a 要約 must keep."}
   ]
  }
  ],
  checkpoint:["e1u6-q02","e1u6-q05","e1u6-q11","e1u6-q14","e1u6-q20","e1u6-q23","e1u6-q29","e1u6-q32","e1u6-q35","e1u6-q38","e1u6-q42","e1u6-q44"],
  cpBank:[
   {id:"e1u6-cp01", lesson:"e1u6-l1", level:1, q:"Dmitri searches CiNii Research for コンピューター教育 and finds fewer papers than he expected. Which extra search is most likely to help?", options:[
     {t:"コンピュータ教育, without the final long-vowel mark", ok:true, why:"Katakana words are often written with or without a final ー. Many papers use コンピュータ, so Dmitri should search for both spellings."},
     {t:"コンピューター教育 again, later in the day", why:"The same search will give Dmitri the same results. He should try spelling variants, synonyms or wider words instead."},
     {t:"コンピューター教育の歴史と未来, as a longer phrase", why:"Extra words narrow a search. When you get too few results, try variants or wider words."},
     {t:"English words only, because Japanese titles can’t be searched", why:"English words can help, since many papers have English titles. But you can search Japanese titles too, so try the spelling variant first."}]},
   {id:"e1u6-cp02", lesson:"e1u6-l1", level:2, q:"Priya finds a useful paper in a university faculty’s 紀要. Before using it as her main evidence, what should she do?", options:[
     {t:"Nothing: every 紀要 paper is peer-reviewed, like a society journal", why:"Review practices vary. Some bulletins review their papers, but many only edit them."},
     {t:"Reject it: 紀要 papers are always unreliable", why:"Some 紀要 papers are excellent. A text isn’t automatically bad because nobody peer-reviewed it."},
     {t:"Check the bulletin’s review policy, then read it critically", ok:true, why:"How papers are checked varies between 紀要, so Priya should look at the policy and read critically. Peer review gives a paper more weight, but it doesn’t guarantee that the paper is true."},
     {t:"Look for a 新書 on the topic instead, because 新書 are peer-reviewed", why:"The publisher edits a 新書, but nobody peer-reviews it. Priya can use one for background, but not as her main evidence."}]},
   {id:"e1u6-cp03", lesson:"e1u6-l2", level:1, q:"In which section of a 論文 would you most expect this sentence? 「本研究の[限界]{げんかい}として、[対象者]{たいしょうしゃ}が一つの大学の学生に限られていた点が挙げられる。」 (“One limitation of this study is that the participants were all students at one university.”)", options:[
     {t:"方法", why:"方法 says who was studied and how. When authors admit that this is a weakness, they do it where they interpret the results."},
     {t:"結果", why:"結果 reports what was found. This sentence judges the study and doesn’t report a finding."},
     {t:"キーワード", why:"キーワード lists three to five search terms. You won’t find full sentences there."},
     {t:"考察", ok:true, why:"In the 考察, authors interpret the results and compare them with earlier studies. They also admit limits, such as a narrow group of participants."}]},
   {id:"e1u6-cp04", lesson:"e1u6-l2", level:2, q:"These four sentences come from the はじめに of a practice paper. Which one states the paper’s purpose?", options:[
     {t:"近年、高齢者のSNS利用が増えている。", why:"The word 近年 shows that this is background, the first step of はじめに."},
     {t:"しかし、地方に住む高齢者の利用の[実態]{じったい}は、十分に明らかにされていない。", why:"With しかし…されていない, the author shows a gap in the research. The purpose comes next."},
     {t:"佐藤（2020）は、高齢者の利用が都市部に[偏]{かたよ}っていると指摘している。", why:"This sentence reports an earlier study, so it’s 先行研究."},
     {t:"そこで本稿では、B県の高齢者がSNSを何に利用しているかを明らかにすることを目的とする。", ok:true, why:"The pattern そこで本稿では…目的とする states the purpose. No other sentence in a paper is as useful to you as this one."}]},
   {id:"e1u6-cp05", lesson:"e1u6-l2", level:3, q:"A paper’s 結果 says 「A群の得点はB群より高かった。」 Its 考察 says 「この差は、A群の練習時間が長かったためである可能性がある。」 Lucía’s report says 「この研究は、練習時間が長いと得点が上がることを示した。」 What is the main problem?", options:[
     {t:"There is no problem, because 結果 and 考察 say the same thing here", why:"結果 reports what was found, and 考察 interprets it. In this paper, the 考察 only offers a possible explanation."},
     {t:"She reports a possible explanation (可能性がある) as a proven fact", ok:true, why:"The study found a difference, but the author only suggested the cause. When you report a paper, sound as certain as the author does, and no more."},
     {t:"She should have written her sentence in です・ます style instead", why:"Reports are normally written in である style, so her style is fine. The problem is what she claims."},
     {t:"She should have reported the 方法 section, not the 考察", why:"方法 describes how the study was done, so it wouldn’t help here. The problem is that Lucía turned a careful interpretation into a fact."}]},
   {id:"e1u6-cp06", lesson:"e1u6-l3", level:1, q:"Which connective fits best? 「調査は2023年5月に実施した。（　）、回答者の[氏名]{しめい}は記録していない。」 (“The survey was carried out in May 2023. ( ), respondents’ names were not recorded.”)", options:[
     {t:"したがって", why:"After したがって, you’d expect a result or a conclusion. The date of the survey isn’t a reason for not recording names."},
     {t:"たとえば", why:"After たとえば, you’d expect an example, but the second sentence isn’t an example of the first."},
     {t:"なお", ok:true, why:"The second sentence adds a detail on the side, and that’s how writers use なお (“note that…”)."},
     {t:"つまり", why:"With つまり, the second sentence would repeat the same idea, but it gives new information."}]},
   {id:"e1u6-cp07", lesson:"e1u6-l3", level:2, q:"Hana is summarizing this paragraph: 「A市では、駅前の[駐輪場]{ちゅうりんじょう}が毎朝[満車]{まんしゃ}になる。たとえば、平日の8時には空きがほとんどない。市の調査によると、利用者の約6割が通学の高校生である。したがって、市は高校と協力して駐輪場を増やす必要がある。」 Which sentence would she usually cut?", options:[
     {t:"「A市では、駅前の駐輪場が毎朝満車になる。」", why:"The whole paragraph is an answer to this problem, so a summary usually keeps it."},
     {t:"「たとえば、平日の8時には空きがほとんどない。」", ok:true, why:"After たとえば comes an example that illustrates the point. In a summary, you usually cut the examples and keep the 根拠."},
     {t:"「市の調査によると、利用者の約6割が通学の高校生である。」", why:"調査によると shows that this is 根拠 from data. It’s the evidence for working with high schools, so Hana should keep it."},
     {t:"「したがって、市は高校と協力して駐輪場を増やす必要がある。」", why:"The pattern したがって…必要がある shows that this is the 主張, the most important thing to keep."}]},
   {id:"e1u6-cp08", lesson:"e1u6-l3", level:3, q:"Suppose a paper surveyed one class of 30 students. It ends: 「したがって、すべての大学で授業を[録画]{ろくが}すべきではないだろうか。」 How should a careful reader take this sentence?", options:[
     {t:"As a softened claim, and ask whether one class of 30 supports it", ok:true, why:"The writer is making a claim in a soft way. A careful reader also asks whether the evidence is good enough for the link that したがって announces."},
     {t:"As a real question: the author doesn’t know the answer and is asking readers", why:"The author isn’t really asking with ～のではないだろうか. It’s a softened claim."},
     {t:"As a proven conclusion, because したがって shows that the conclusion follows", why:"A connective shows you the link that the writer has in mind. It doesn’t prove that the conclusion really follows."},
     {t:"As background information that a summary can cut", why:"A claim after したがって is the main point, so a summary keeps it."}]},
   {id:"e1u6-cp09", lesson:"e1u6-l4", level:2, q:"Which sentence is correct?", options:[
     {t:"経済的な理由で、進学をあきらめる学生もいる。", ok:true, why:"Words with 〜的 work like な-adjectives, so you say 経済的な before a noun."},
     {t:"経済的の理由で、進学をあきらめる学生もいる。", why:"Words with 〜的 work like な-adjectives. Before a noun they take な, not の."},
     {t:"経済的する理由で、進学をあきらめる学生もいる。", why:"You can’t turn words that end in 〜的 into verbs with する."},
     {t:"経済性な理由で、進学をあきらめる学生もいる。", why:"Adding 〜性 makes a noun for a quality or nature, and it can’t take な. The adjective form is 経済的な."}]},
   {id:"e1u6-cp10", lesson:"e1u6-l4", level:3, q:"Mei reads in a 方法 section: 「本研究では、無作為に選んだ300名を対象とした。」 She splits 無作為 into 無 (without) + 作為 and guesses that the 300 people “did nothing”. What is the best response?", options:[
     {t:"Her guess is right: a word always means the sum of its parts", why:"You can’t always add up the parts of a word to get its meaning. For example, 非常口 is an emergency exit. If your guess doesn’t fit, look the word up."},
     {t:"無作為 means “random”; she should check key method words like this", ok:true, why:"無作為 is the “random” in random sampling. Mei can guess so that she can keep reading, but she should check the words that matter, such as those that describe the method."},
     {t:"無作為 means “carefully selected”, the opposite of random", why:"無作為 means random. The researcher didn’t pick particular people."},
     {t:"She can skip it, because words in the 方法 section never affect the meaning", why:"When you judge a study, it matters how the participants were chosen. Mei should check important words like this one."}]},
   {id:"e1u6-cp11", lesson:"e1u6-l5", level:2, q:"Tomás is writing a long report. In one section he summarizes a paper by 田中 (2021); elsewhere he writes about his own research. How should he refer to Tanaka and Tanaka’s paper?", options:[
     {t:"As 筆者 and 本稿, as in a 要約 exercise", why:"In a longer report, 筆者 can mean Tomás himself, and 本稿 means his own report. Readers would get confused."},
     {t:"By name: 「田中（2021）は、～と述べている」, then 田中は…", ok:true, why:"When Tomás names the author, nobody gets confused. In his own writing, 筆者 and 本稿 refer to him and his report."},
     {t:"As 私 and 本研究", why:"Japanese papers rarely use 私, and 本研究 would mean Tomás’s own study, not Tanaka’s."},
     {t:"He shouldn’t name Tanaka at all, to keep the summary short", why:"When you summarize a named source, give the author and year at least once, at the start."}]},
   {id:"e1u6-cp12", lesson:"e1u6-l5", level:3, q:"Source text: 「近年、自転車で通学する大学生が増えている。たとえば、B大学では[駐輪場]{ちゅうりんじょう}を2倍に広げた。自転車通学は、[運動不足]{うんどうぶそく}の[解消]{かいしょう}につながる可能性がある。しかし、事故も増えているため、大学は安全教育を行う必要がある。」 Which 要約 is best?", options:[
     {t:"近年、自転車で通学する大学生が増えている。たとえば、B大学では駐輪場を2倍に広げた。", why:"This version copies the source’s sentences. It keeps the example but loses the author’s claim."},
     {t:"自転車通学は運動不足を解消する。しかし、事故が増えているため、大学は安全教育を行う必要があると筆者は主張しています。私も賛成です。", why:"This version turns 可能性がある into a fact and mixes in です・ます. It also adds the writer’s own opinion."},
     {t:"筆者によれば、B大学は駐輪場を2倍に広げた。そのため筆者は、すべての大学が駐輪場を広げるべきだと主張している。", why:"This version keeps only the example. It also invents a claim that the text doesn’t make."},
     {t:"筆者によれば、自転車で通学する大学生が増えており、運動不足の解消につながる可能性がある一方、事故も増えている。そのため筆者は、大学が安全教育を行う必要があると主張している。", ok:true, why:"This version has the trend, the possible benefit with its hedge, the problem and the claim. The example is gone, and the sentences are new and in である style."}]}
  ],
  codex:[
   {id:"reading-japanese-papers", title:"Japanese academic texts and how to read them", aka:["論文","新書","白書","紀要","学術雑誌","査読","reading academic Japanese"], tags:["academic Japanese","reading"],
    summary:"The main kinds of Japanese academic text (論文, レポート, 新書, 白書, 学術雑誌, 紀要), how each is checked, and a reading order that saves time.",
    levels:{
     starter:[
      "Japanese academic reading lists mix several kinds of text. Knowing which kind you hold tells you how to read it and how much weight it can carry, like knowing whether a map is a tourist brochure or a survey map.",
      {list:[
        "**論文** (*ronbun*): a research paper, in a journal or bulletin, or a thesis.",
        "**新書** (*shinsho*): a short paperback by a specialist for general readers: a good first read.",
        "**白書** (*hakusho*): a government report on a policy area, with official statistics.",
        "**学術雑誌** and **学会誌**: academic journals, often published by academic societies.",
        "**紀要** (*kiyō*): a bulletin of papers from a university, faculty or institute.",
        "**レポート**: a student assignment."
      ]},
      "Academic Japanese is hard for everyone at first, including Japanese first-year students. Start broad (a 新書), then move to papers, and read each paper’s abstract (要旨) before deciding to read the whole thing.",
      {key:"Know the kind of text before you start reading it."}
     ],
     builder:[
      {h:"How each kind is checked"},
      "[[sadoku|査読]] (peer review) is the main dividing line. Papers in society journals are usually peer-reviewed (査読付き論文). 紀要 vary: some review papers, many only edit them, so check the bulletin’s policy. 新書 are edited by publishers but not peer-reviewed. 白書 are official government publications: authoritative for data, but they present the government’s own view. Student レポート and 卒業論文 are marked, not peer-reviewed.",
      {h:"Which to use for what"},
      {table:[
        ["Need","Go to"],
        ["A readable overview and key terms","新書, textbook chapters"],
        ["A map of a research area","A review article (総説, レビュー論文)"],
        ["Official statistics","白書 and government statistics"],
        ["Original findings to cite","Peer-reviewed journal papers"],
        ["Local or institutional studies","紀要, theses in repositories"]
      ]},
      {h:"A reading order"},
      "Overview first, then abstracts, then full texts for the few papers that matter. Within a paper, read the 要旨, then the purpose at the end of はじめに, then おわりに, then the figures and tables, then 考察, and 方法 only if needed ({{japanese-paper-structure}}). Keep a growing list of key terms with readings."
     ],
     pro:[
      "**Peer review is a useful sign, not a final judgment.** A peer-reviewed paper can be weak, and a well-argued 紀要 paper can be valuable. Judge the method and evidence ({{critical-appraisal}}), and note what kind of checking the text has had when you decide how much to rely on it.",
      "**Gray literature.** 白書, institutional reports and many 紀要 are {{grey-literature|gray literature}}. They are often the best source for local data and practice, and in some fields (education, social welfare, regional studies) much Japanese research appears first in 紀要. Many fields also publish in English; check whether key Japanese studies have English versions or English abstracts.",
      "**Theses.** 卒業論文 are rarely published. 修士論文 may be held only by the university; 博士論文 are now commonly made available online through university repositories, so search IRDB and CiNii Research for them.",
      "**新書 as sources.** Teachers differ on whether 新書 may be cited in reports. A common approach is to use them for orientation and follow their references back to the original studies. When you do cite one, treat it as one author’s interpretation.",
      "**Genre differences.** Humanities papers are built around an argument with many notes (注), while empirical papers follow 序論・方法・結果・考察. Reading strategy should follow the genre: in an argument-based paper, the claims are spread through the sections, not concentrated in 考察."
     ]
    },
    related:["japanese-paper-structure","finding-japanese-research","japanese-signposts","academic-japanese","peer-review","grey-literature"],
    read:[{book:"omu", where:"Section 4.2 “疑い深く調べる”"}],
    sources:[{t:"Osaka Metropolitan University: アカデミック・ライティング入門 レポートの書き方, section 2 and contents (PDF)", url:"https://www.omu.ac.jp/las/tlc/assets/2whatisacademicwriting.pdf"},{t:"J-STAGE Overview", url:"https://www.jstage.jst.go.jp/static/pages/JstageOverview/-char/en"}],
    checked:"2026-11"
   },
   {id:"japanese-paper-structure", title:"Structure of a Japanese research paper (論文の構成)", aka:["要旨","はじめに","序論","先行研究","方法","結果","考察","おわりに","結論","参考文献","IMRaD in Japanese"], tags:["academic Japanese","reading","research papers"],
    summary:"The usual parts of a Japanese 論文, the stock phrases that mark each part, how it maps to IMRaD, and the humanities variant.",
    levels:{
     starter:[
      "Most Japanese research papers in the sciences and social sciences follow one shape. Learn it once and you can find your way around almost any paper, like knowing where the kitchen and bathroom usually are in a house.",
      {ol:[
        "**要旨** (*yōshi*): the abstract.",
        "**はじめに / 序論**: background, the gap, the purpose (目的).",
        "**先行研究**: earlier studies.",
        "**方法**: how the study was done.",
        "**結果**: what was found.",
        "**考察** (*kōsatsu*): what the findings mean.",
        "**おわりに / 結論**: conclusions and future tasks.",
        "**参考文献**: works cited."
      ]},
      "The writer calls the paper 本稿 (“this paper”), the study 本研究 (“this study”) and themselves 筆者 (“the author”).",
      {key:"Read the 要旨, the purpose and the conclusion first. Slow down only for papers that matter."}
     ],
     builder:[
      {h:"Phrases that mark each part"},
      {table:[
        ["Part","Typical phrase"],
        ["要旨","本研究の目的は、～ことである。"],
        ["はじめに","近年、～が注目されている。しかし、～は十分に検討されていない。そこで本稿では…"],
        ["先行研究","山田（2018）は、～と指摘している。"],
        ["方法","～を対象に、～調査を実施した。"],
        ["結果","表1に示すように、～。～ことが明らかになった。"],
        ["考察","～と考えられる。～と一致する。"],
        ["おわりに","本稿では、～を検討した。今後の課題としたい。"]
      ]},
      {h:"IMRaD in Japanese"},
      "序論 (Introduction), 方法 (Methods), 結果 (Results) and 考察 (Discussion) follow the same logic as [[imrad]] in English ({{paper-structure}}): broad background narrowing to one study, then widening to its meaning. Many papers end with a short おわりに or 結論 and list 注 (notes) and 参考文献 or 引用文献.",
      "結果 reports; 考察 interprets. Explanations (～ためだと考えられる), comparisons with earlier studies and admitted limits belong in 考察.",
      {h:"A reading order"},
      "Read the 要旨 first. If the paper is relevant, read the end of はじめに for the purpose (look for 目的 and そこで本稿では), then おわりに for the conclusions, then the figures and tables (図・表), then 考察. Read 方法 closely only when you need to judge or use the study. The author refers to the paper as 本稿 or 本論文, to the study as 本研究 and to themselves as 筆者; Japanese papers rarely use 私."
     ],
     pro:[
      "**Variation.** Headings vary by field and journal: 序論 or はじめに, 結論 or おわりに, 研究方法 or 調査の概要, 結果と考察 combined. Some papers put 先行研究 inside はじめに; others give it a full section. Numbering (1., 1.1, 1.2) is the norm, and some papers number はじめに as 1.",
      "**Humanities.** Papers in literature, history, philosophy and law are usually organized around an argument: はじめに, then numbered sections with content titles, おわりに, and extensive notes (注), often footnotes or endnotes holding sources and side arguments. There is no 方法 or 結果; the purpose is still stated in はじめに.",
      "**Theses.** 卒業論文, 修士論文 and 博士論文 add a title page, 目次 (contents), chapters (第1章…), 謝辞 (acknowledgments) and often appendices (付録).",
      "**Abstracts.** 要旨 may be called 抄録, 概要 or アブストラクト. Many Japanese journals also print an English abstract, which can help you check your understanding, though it is sometimes shorter or less precise than the Japanese one.",
      "**Using the references.** 参考文献 lists are usually in author–year form, often with Japanese works first in 50音順 and other-language works after, though practice varies ({{japanese-references}}). Follow them to find related work ({{citation-chasing}})."
     ]
    },
    related:["reading-japanese-papers","paper-structure","japanese-signposts","summarising-in-japanese","japanese-report-structure"],
    read:[{book:"omu", where:"Section 4.3.1 “序論→本論→結論の構成”"}],
    sources:[{t:"Osaka Metropolitan University: アカデミック・ライティング入門 レポートの書き方, section 2 and contents (PDF)", url:"https://www.omu.ac.jp/las/tlc/assets/2whatisacademicwriting.pdf"}],
    checked:"2026-11"
   },
   {id:"japanese-signposts", title:"接続詞 as signposts: following a Japanese argument", aka:["接続詞","connectives","添加","逆接","因果","言い換え","例示","対比","転換","主張","根拠"], tags:["academic Japanese","reading","argument"],
    summary:"Japanese connectives grouped by function, pairs that are easy to confuse, and how to use them to find a writer’s 主張 (claim) and 根拠 (evidence).",
    levels:{
     starter:[
      "Connectives (接続詞) at the start of a sentence are road signs. They tell you what the next sentence will do before you read it:",
      {list:[
        "また, さらに: more of the same.",
        "しかし, ところが: something against expectation, often the main point.",
        "そのため, したがって: a result or conclusion.",
        "つまり, すなわち: the same idea said again.",
        "たとえば: an example.",
        "一方: a second thing compared with the first.",
        "では: a new question."
      ]},
      "Use them to find the argument. The writer’s **主張** (*shuchō*, claim) often comes after しかし or したがって; the **根拠** (*konkyo*, reasons and evidence) after なぜなら or 実際.",
      {key:"Read the connectives first to see the shape of a paragraph."}
     ],
     builder:[
      {h:"By function"},
      {table:[
        ["Function","Signposts"],
        ["添加 (adding)","また、さらに、加えて、しかも"],
        ["逆接 (contrast)","しかし、ところが、だが"],
        ["因果 / 順接 (result)","そのため、したがって、よって"],
        ["言い換え (restating)","つまり、すなわち、言い換えれば"],
        ["例示 (example)","たとえば"],
        ["対比 (comparison)","一方、それに対して、他方"],
        ["転換 (new topic)","では、さて、ところで"],
        ["補足 (note)","なお、ただし"],
        ["Summing up","このように、以上のように"]
      ]},
      {h:"Easily confused"},
      {list:[
        "**しかし vs 一方**: しかし goes against an expectation; 一方 compares two things side by side.",
        "**ところが**: a fact that turned out against expectation; not used before the writer’s own intention or request.",
        "**そのため vs したがって**: both lead to a result; したがって leans toward a logical conclusion and often introduces the claim.",
        "**つまり vs すなわち**: すなわち is more formal, common in definitions."
      ]},
      {h:"Claims and evidence"},
      "Claims: after しかし (especially after 確かに), after したがって or このように, and with endings such as ～べきである, ～必要がある, ～といえる, ～と考えられる, ～のではないだろうか ({{sentence-endings-japanese}}). Evidence: なぜなら～からである, ～ためである, 実際, 表1によると, citations. Examples (たとえば) illustrate; they are not 根拠.",
      {h:"Using them while reading"},
      "Before reading a hard paragraph closely, read only its connectives and predict its shape: background, concession, turn, reasons, conclusion. Then read it properly and check. Connectives also help with sentences you only partly understand: a sentence that starts with たとえば can be skimmed on a first reading without losing the argument, while one that starts with したがって deserves your full attention."
     ],
     pro:[
      "**Names vary.** Japanese grammars and textbooks group connectives differently: 順接 may include both cause–result and simple sequence; restating may be called 同列 or 換言; some lists separate 並列 (および, ならびに) and 選択 (または, あるいは, もしくは). The function matters more than the label.",
      "**Paragraph patterns.** Japanese school teaching distinguishes 頭括型 (main point first), 尾括型 (main point last) and 双括型 (both). Academic writing guides usually recommend putting the main point first, but 新書, essays and some humanities writing build toward it, so check the last sentence as well as the first.",
      "**Concession structures.** 確かに～。しかし、～。 and ～ものの、～ / ～とはいえ、～ grant a point before limiting it. The material after the turn usually carries the writer’s position.",
      "**Implicit links.** Not every link is marked. Japanese writing often leaves the connective out when the relation is clear, and sentence-final forms (～のである, ～からである, ～ためである) can do the work instead: ～のである often presents an explanation or the writer’s conclusion, and ～からである gives a reason.",
      "**Critical reading.** A connective states the link the writer intends. Check it: does the evidence before したがって really support what follows? Does 一方 hide a contrast that needs explaining?"
     ]
    },
    related:["japanese-paper-structure","summarising-in-japanese","sentence-endings-japanese","hedging-japanese","argument-structure"],
    read:[{book:"omu", where:"Section 4.4.1 “パラグラフとトピック･センテンス”"}],
    sources:[{t:"Osaka Metropolitan University: アカデミック・ライティング入門 レポートの書き方, section 2 and contents (PDF)", url:"https://www.omu.ac.jp/las/tlc/assets/2whatisacademicwriting.pdf"}],
    checked:"2026-11"
   },
   {id:"reading-kanji-compounds", title:"Reading kanji compounds and long noun phrases", aka:["漢語","kanji compounds","〜化","〜性","〜的","〜率","非","未","再","漢語サ変動詞","複合助詞"], tags:["academic Japanese","reading","vocabulary"],
    summary:"Guessing the meaning of unfamiliar 漢語 from common prefixes and suffixes, recognizing 漢語 + する verbs, and reading long noun phrases from the head noun.",
    levels:{
     starter:[
      "Academic Japanese is full of [[kanji-compound|kanji compounds]] ([[kango|漢語]]). Many are built from a small set of repeating pieces, like Lego bricks:",
      {list:[
        "〜化: becoming (都市化 urbanization)",
        "〜性: quality (可能性 possibility)",
        "〜的: -ic, -al (経済的 economic)",
        "〜率: rate (失業率 unemployment rate)",
        "〜者: person (研究者 researcher)",
        "非〜: non- (非正規 non-regular)",
        "未〜: not yet (未解決 unsolved)",
        "再〜: again (再検討 re-examination)"
      ]},
      "Long noun phrases put all the description **before** the noun. Find the last noun (the head) and read backwards: 「日本語学習者における敬語使用に関する研究」 is a 研究 (study) on keigo use among learners of Japanese.",
      {key:"Guess from the parts to keep reading; check the words that matter."}
     ],
     builder:[
      {h:"How the pieces behave"},
      "〜的 words work like な-adjectives (経済的な影響, 経済的に). 〜性, 〜率 and 〜者 make nouns. Many 〜化 words take する or が進む (高齢化が進む).",
      {h:"漢語 + する"},
      "Many 漢語 nouns become verbs with する (漢語サ変動詞): 調査する, 分析する, 検討する, 増加する, 指摘する, 示唆する. Papers switch between noun and verb: 調査を行った means the same as 調査した, and ～の増加が見られる is close to ～が増加している. Watch for passives: 指摘されている (“has been pointed out”), 示唆される (“is suggested”). Words for things and people, and 〜性 and 〜的 words, don’t take する.",
      {h:"Compound particles"},
      {table:[
        ["Particle","Meaning"],
        ["に関する","about, concerning"],
        ["における","in, at, among"],
        ["による","by, through, caused by"],
        ["に対する","toward, regarding"],
        ["としての","as"],
        ["をめぐる","surrounding, over"]
      ]},
      "In a title, find the head noun at the end, then attach each 〜に関する or 〜における phrase to what follows it.",
      {h:"Limits"},
      "Guess to keep reading, but confirm the words that matter (in the claim, the title, or repeated often) in a dictionary. Which negative prefix a word takes is fixed by usage (不正確, 非公式, 無関係, 未完成), and some words split differently from how they look: 非常口 is 非常 + 口, an emergency exit, not 非 + 常口."
     ],
     pro:[
      "**Lexical, not logical.** Which negative prefix a word takes is fixed: 不正確 but 非公式, 無関係, 未完成. Guessing is for comprehension; for writing, use attested words and check a dictionary or corpus.",
      "**Misleading splits.** 非常勤 (part-time post) is 非 + 常勤, but 非常口 (emergency exit) is 非常 + 口, and 非常に means “very”. If a guess doesn’t fit the context, the split is probably wrong.",
      "**Readings.** Suffix readings are usually stable (率 is read りつ when it means “rate”), but the same kanji may read differently in other words (引率 いんそつ, 軽率 けいそつ), and some words have two accepted readings (出生率: しゅっしょうりつ, しゅっせいりつ). Follow your field’s usage.",
      "**Nominal style.** Academic Japanese often turns verbs into nouns (～の増加, ～の検討) and chains them with の and compound particles. Long chains are harder to read; Japanese writing guides themselves advise keeping sentences short. When a phrase is hard to understand, rewrite it as a sentence with a verb: 外国人住民の情報入手 → 外国人住民が情報を入手する.",
      "**Kanji density as a signal.** Sections dense with 漢語 (方法, 結果) often contain fixed technical terms; sections with more kana (はじめに, 考察) often carry the argument. Plan your dictionary time with this in mind."
     ]
    },
    related:["japanese-reading-tools","kango-and-wago","reading-japanese-papers","noun-phrases-nominalisation"],
    sources:[{t:"Osaka Metropolitan University: アカデミック・ライティング入門 レポートの書き方 , section 2 and contents (PDF; section 4.5 on sentence length is in the full guide)", url:"https://www.omu.ac.jp/las/tlc/assets/2whatisacademicwriting.pdf"}],
    checked:"2026-11"
   },
   {id:"japanese-reading-tools", title:"Tools for reading Japanese", aka:["Jisho.org","Weblio","10ten Japanese Reader","Yomitan","pop-up dictionary","Phonetic Guide","ルビ","furigana tools"], tags:["academic Japanese","reading","tools"],
    summary:"Free online dictionaries, browser pop-up readers, Word’s furigana tool and machine translation: what each does well and what to check.",
    levels:{
     starter:[
      "Nobody reads academic Japanese without looking words up, Japanese students included. A few free tools make it much faster:",
      {list:[
        "**[[jisho-tool|Jisho.org]]**: a free Japanese–English dictionary. You can find a kanji you can’t type by drawing it or picking its parts.",
        "**Weblio**: free online dictionaries (with advertising), including Japanese–Japanese and Japanese–English.",
        "**Pop-up dictionaries**: browser extensions such as 10ten Japanese Reader and Yomitan show a word’s reading and meaning when you point at it.",
        "**Furigana in Word**: the Phonetic Guide adds readings above kanji."
      ]},
      "Tools save time, but they make mistakes, especially with names and technical terms. Check the words that matter.",
      {key:"Look up the words that block your understanding, not every word."}
     ],
     builder:[
      {h:"Pop-up readers"},
      "**10ten Japanese Reader** (formerly Rikaichamp) is free and open source, for Firefox, Chrome, Edge and Safari, and switches between word, kanji and name dictionaries. **Yomitan**, the successor to Yomichan (which its developer stopped maintaining in 2023), is free and open source for Chrome, Firefox and Edge; you add dictionaries to it after installing, and it can also create flashcards. Install either from your browser’s official extension store.",
      {h:"Furigana in Microsoft Word"},
      "Select the text, then **Home → Font group → Phonetic Guide** (ルビ in Japanese versions; menus can differ by version). Japanese language features must be turned on. For Japanese, Word usually fills in suggested readings; check them.",
      {h:"Machine translation"},
      "Good as a second opinion on a hard sentence. Watch for lost hedges (と考えられる turned into a flat statement), invented subjects (Japanese often leaves them out) and wrong technical terms. Never use it instead of reading, and follow your course’s rules ({{ai-language-tools}}).",
      {h:"On phones"},
      "Browser extensions are mostly a computer feature. On a phone, Jisho.org in the browser or a trusted dictionary app works everywhere: copy a word and paste it in."
     ],
     pro:[
      "**Where the data comes from.** Many free Japanese–English tools draw on the JMdict/EDICT and KANJIDIC projects. That means they share strengths (broad, regularly updated coverage) and gaps (specialized academic terms, newer coinages). For technical vocabulary, check a subject glossary or how the term is used in papers in your field.",
      "**Japanese–Japanese dictionaries.** Moving to 国語辞典 definitions builds vocabulary faster, because definitions themselves use academic words, and they show usage notes that bilingual dictionaries skip.",
      "**Readings and names.** Automatic readings are guesses from dictionaries. Personal and place names are the most error-prone; papers often give authors’ names in romaji or kana as well.",
      "**Corpora.** To check whether a combination is natural (e.g. which verb goes with 調査), corpus tools help more than dictionaries; see {{dictionaries-corpora}} for the idea.",
      "**Privacy.** Pasting unpublished data or someone else’s draft into an online translator may send it to a third party. Check your institution’s guidance before using online tools on confidential text."
     ]
    },
    related:["reading-kanji-compounds","dictionaries-corpora","ai-language-tools","finding-japanese-research"],
    sources:[{t:"Microsoft Support: Add phonetic guides to East Asian text", url:"https://support.microsoft.com/office/add-phonetic-guides-to-east-asian-text-c03ad8e4-799b-499e-89a2-c749fc5397e8"},{t:"10ten Japanese Reader (GitHub)", url:"https://github.com/birchill/10ten-ja-reader"},{t:"Yomitan (GitHub)", url:"https://github.com/yomidevs/yomitan"}],
    checked:"2026-11"
   },
   {id:"finding-japanese-research", title:"Finding Japanese research: CiNii Research, J-STAGE, IRDB, NDL Search", aka:["CiNii Research","CiNii Books","J-STAGE","IRDB","NDL Search","国立国会図書館サーチ","国立国会図書館デジタルコレクション"], tags:["academic Japanese","research","databases"],
    summary:"The four main free services for finding Japanese research, what each covers and what is free, plus search tips for Japanese keywords.",
    levels:{
     starter:[
      "Japanese research is found through a few free services, the way English research is found through databases and library catalogs ({{academic-databases}}):",
      {list:[
        "**[[cinii|CiNii Research]]**: one search across Japanese papers, books, theses and research projects. The best first stop.",
        "**[[j-stage|J-STAGE]]**: where many Japanese academic societies publish their journals online; most articles are free.",
        "**[[irg-ndl|IRDB]]**: searches Japanese university repositories, where many bulletin papers (紀要) and theses are free to read.",
        "**[[ndl-search|NDL Search]]**: the National Diet Library’s search, covering its own collection and many other libraries."
      ]},
      "Plan Japanese search words like English ones: try synonyms (留学生, 外国人学生), spelling variants (コンピューター, コンピュータ) and wider or narrower terms.",
      {key:"Start in CiNii Research, then follow its links to the full text."}
     ],
     builder:[
      {h:"What each covers"},
      {table:[
        ["Service","Run by","Notes"],
        ["CiNii Research","NII","Papers, books, theses, research data, projects. Absorbed CiNii Articles in April 2022. Free search."],
        ["CiNii Books","NII","Which Japanese university libraries hold a book. Merged into CiNii Research in 2026; the old service is due to close around March 2027."],
        ["J-STAGE","JST","Society journals; operating since 1999. Most articles free; some limited to members or subscribers."],
        ["IRDB","NII","Institutional repositories: 紀要, theses, reports; usually free full text."],
        ["NDL Search","NDL","Renewed January 2024, combined with NDL Online. Searches NDL and many other libraries."]
      ]},
      {h:"NDL Digital Collections"},
      "Digitized items are labeled by access: readable online without login; readable through the NDL’s transmission service, online after logging in as a fully registered user living in Japan, or at a participating library; or readable only inside the NDL’s own buildings.",
      {h:"Search tips"},
      "A space between words usually means AND. Try English too: many papers have English titles and abstracts. Use the 要旨 and キーワード of a good paper to find better search words, and follow its 参考文献 ({{citation-chasing}}). See {{search-strategy}} for planning searches in any language."
     ],
     pro:[
      "**Linked records.** CiNii Research brings together records from many sources (including J-STAGE, institutional repositories and NDL data) and links them to citation information and research project records, so one search can lead from a paper to its author’s funded projects and related outputs.",
      "**Access is not always free.** Search is free everywhere, but full text depends on the publisher: some J-STAGE journals restrict recent issues to members or subscribers, and links from CiNii may go to paid platforms. Your university library may subscribe to Japanese commercial databases (for example newspaper archives and specialized article databases); ask it.",
      "**Registration rules.** The NDL’s personal transmission service (個人向けデジタル化資料送信サービス) is open to fully registered users (本登録) who live in Japan. As of December 2026, people living outside Japan cannot use it. Rules change; check the NDL’s own help pages before you plan around a service.",
      "**Coverage gaps.** No single service covers everything. Older material, small society journals and some 紀要 may appear only in NDL Search or the NDL Digital Collections; and any index can take time to pick up new papers. Search more than one service for a thorough review, and record where and how you searched ({{search-strategy}}).",
      "**Google Scholar** also indexes many Japanese papers ({{google-scholar}}), and is useful for checking who cites a paper."
     ]
    },
    related:["academic-databases","search-strategy","reading-japanese-papers","google-scholar","full-text-access"],
    read:[{book:"omu", where:"Section 4.2 “疑い深く調べる”"}],
    sources:[{t:"NII Support: Integration of CiNii Articles into CiNii Research (2022)", url:"https://support.nii.ac.jp/en/news/cinii/20220418"},{t:"カレントアウェアネス・ポータル (NDL): 新しい国立国会図書館サーチの公開 (2024)", url:"https://current.ndl.go.jp/car/208422"},{t:"NII Support: Integration of CiNii Books into CiNii Research", url:"https://support.nii.ac.jp/en/cir/cib_integration"}],
    checked:"2026-11"
   },
   {id:"summarising-in-japanese", title:"Summarizing in Japanese (要約)", aka:["要約","summary in Japanese","である style summary","字数"], tags:["academic Japanese","reading","writing"],
    summary:"What a 要約 keeps and cuts, five steps to write one, である-style frames and reporting verbs, and how to check accuracy, hedges and 字数.",
    levels:{
     starter:[
      "A **要約** (*yōyaku*) restates the main points of a text, shorter and in your own words. It answers “what does this text say?”, not “what do I think?”. It is like telling a friend the plot of a film without saying whether you liked it.",
      {list:[
        "**Keep:** the author’s 主張 (claim), the main 根拠 (reasons), the conclusion and important hedges.",
        "**Cut:** examples, repetitions, anecdotes, side notes and most detailed numbers.",
        "**Leave out:** your own opinion. If the task asks for it, write it in a separate paragraph."
      ]},
      "In reports, write the summary in である style, and never mix in です・ます sentences.",
      {key:"The author’s argument, shorter, in your own words."}
     ],
     builder:[
      {h:"Five steps"},
      {ol:[
        "Read the whole text; find its question and 主張.",
        "Mark the main sentence of each paragraph or section.",
        "Decide what to keep and cut.",
        "Close the text and write in your own words, in である style, joining points with connectives.",
        "Check accuracy, hedges, style and 字数 against the original."
      ]},
      {h:"Frames and verbs"},
      "この論文は、～について論じたものである。 / 筆者は、～と主張している。 / 筆者によれば、～。 / その根拠として、～が挙げられている。 / 以上から、筆者は～と結論づけている。 Reporting verbs: 述べている (states), 主張している (argues), 指摘している (points out), 論じている (discusses), 結論づけている (concludes). Name a source once at the start (田中（2021）は…); don’t repeat the author’s name in every sentence. In a longer report, prefer the author’s name to 筆者, which can also mean you, and never call the source 本稿 (that means your own report).",
      {h:"字数"},
      "Length is counted in characters; punctuation and brackets usually count as one each. 400字以内 means 400 or fewer. Many teachers expect most of the limit to be used; ask if unsure.",
      {h:"Common problems"},
      "Mixing です・ます sentences into a である summary; copying examples word for word; adding your own opinion (～と思う); turning hedges into facts; and losing the author’s claim among details. Check for each one before you hand a summary in."
     ],
     pro:[
      "**Hedges are part of the meaning.** Changing ～可能性がある into a statement of fact, or ～という声もある into a general truth, misrepresents the author. Accurate summaries keep the author’s level of certainty ({{hedging-japanese}}).",
      "**Own words vs key terms.** You may keep technical terms and names; recombining the author’s sentences with small changes is [[patchwriting]]. Writing with the source closed is the most reliable fix. When exact wording matters, quote it with 「」 and cite ({{quoting-in-japanese}}).",
      "**Order.** A summary usually follows the logic of the original, but you may reorder to put the claim first, especially for a 尾括型 text whose main point comes last.",
      "**Summary plus opinion.** Tasks like 「要約したうえで、意見を述べよ」 are common in Japanese entrance exams and classes. Keep the parts separate, and make the boundary clear: 「以上が筆者の主張である。これに対して、私は…」.",
      "**AI summaries.** Automatic summaries may drop hedges, invent claims or lose track of a long argument. Follow your course’s rules; never submit one as your own ({{japanese-plagiarism-ai}})."
     ]
    },
    related:["japanese-signposts","quote-paraphrase-summary","desu-masu-and-dearu","hedging-japanese","quoting-in-japanese"],
    read:[{book:"omu", where:"Section 2 “アカデミック･ライティングとは”"}],
    sources:[{t:"Osaka Metropolitan University: アカデミック・ライティング入門 レポートの書き方, section 2 and contents (PDF)", url:"https://www.omu.ac.jp/las/tlc/assets/2whatisacademicwriting.pdf"}],
    checked:"2026-11"
   }
  ],
  terms:[
   {id:"ronbun", term:"Ronbun (論文)", def:"A research paper: an article in a journal or bulletin, or a thesis such as a 卒業論文 (graduation thesis) or 博士論文 (doctoral thesis).", codex:"reading-japanese-papers"},
   {id:"shinsho", term:"Shinsho (新書)", def:"A small paperback book in a publisher’s series, usually written by a specialist for general readers. A common first read on a new topic.", codex:"reading-japanese-papers"},
   {id:"hakusho", term:"Hakusho (白書)", def:"A white paper: a government report on a policy area, often yearly, with official statistics and the government’s account of its policy.", codex:"reading-japanese-papers"},
   {id:"kiyou", term:"Kiyō (紀要)", def:"A bulletin of papers published by a university, faculty or research institute. Whether papers are peer-reviewed varies between bulletins.", codex:"reading-japanese-papers"},
   {id:"sadoku", term:"Sadoku (査読)", def:"Peer review: checking of a paper by other researchers before publication. A paper that passed it is a 査読付き論文.", codex:"reading-japanese-papers"},
   {id:"youshi", term:"Yōshi (要旨)", def:"The abstract of a paper: a short summary of its purpose, method, main results and conclusion. Also called 抄録 or アブストラクト.", codex:"japanese-paper-structure"},
   {id:"josetsu", term:"Joron (序論) and はじめに", def:"The introduction of a paper or report: background, the gap in research, and the purpose (目的). はじめに is the plainer heading for the same part.", codex:"japanese-paper-structure"},
   {id:"senkou-kenkyuu", term:"Senkō kenkyū (先行研究)", def:"Earlier research on a topic, and the part of a paper that reviews it.", codex:"japanese-paper-structure"},
   {id:"kousatsu", term:"Kōsatsu (考察)", def:"The discussion section of a paper, where the author interprets the results, compares them with earlier studies and notes limits. Different from 結果 (results), which only reports findings.", codex:"japanese-paper-structure"},
   {id:"ketsuron", term:"Ketsuron (結論) and おわりに", def:"The conclusion of a paper or report: the main conclusions and often future tasks (今後の課題). おわりに is the plainer heading.", codex:"japanese-paper-structure"},
   {id:"honron", term:"Honron (本論)", def:"The main body of a report or paper, between the introduction (序論) and the conclusion (結論).", codex:"japanese-paper-structure"},
   {id:"shuchou", term:"Shuchō (主張)", def:"A writer’s claim: the main point they want readers to accept. Often found after しかし or したがって, or with endings like ～べきである.", codex:"japanese-signposts"},
   {id:"konkyo", term:"Konkyo (根拠)", def:"The reasons and evidence a writer gives for a claim, often marked by なぜなら～からである, 実際 or data and citations.", codex:"japanese-signposts"},
   {id:"kango-affix", term:"Kanji prefixes and suffixes", def:"Kanji that attach to many words with a stable meaning, such as 〜化 (becoming), 〜性 (quality), 〜的 (-ic, -al), 〜率 (rate), 〜者 (person), 非〜 (non-), 未〜 (not yet) and 再〜 (again).", codex:"reading-kanji-compounds"},
   {id:"sahen-doushi", term:"Kango + suru verb (漢語サ変動詞)", def:"A Sino-Japanese noun that becomes a verb with する, such as 調査する or 分析する. Papers use both the noun and the verb forms.", codex:"reading-kanji-compounds"},
   {id:"fukugou-joshi", term:"Compound particle (複合助詞)", def:"A particle made of several words that works like an English preposition, such as に関する (about), における (in, among) and に対する (toward).", codex:"reading-kanji-compounds"},
   {id:"jisho-tool", term:"Jisho.org", def:"A free online Japanese–English dictionary. You can search by typing, by drawing a kanji or by choosing its parts.", codex:"japanese-reading-tools"},
   {id:"youyaku", term:"Yōyaku (要約)", def:"A summary: the main points of a text restated more briefly in your own words, without your own opinion.", codex:"summarising-in-japanese"},
   {id:"cinii", term:"CiNii Research", def:"A free search service from Japan’s National Institute of Informatics (NII) covering Japanese papers, books, theses, research data and projects. It also shows which university libraries hold a book, a job it took over from CiNii Books in 2026.", codex:"finding-japanese-research"},
   {id:"j-stage", term:"J-STAGE", def:"The Japan Science and Technology Agency’s platform where many Japanese academic societies publish their journals online. Most articles are free to read.", codex:"finding-japanese-research"},
   {id:"irg-ndl", term:"IRDB", def:"A free database from the National Institute of Informatics (NII) that searches Japanese institutional repositories, where many bulletin papers and theses can be read in full.", codex:"finding-japanese-research"},
   {id:"ndl-search", term:"NDL Search", def:"国立国会図書館サーチ: the National Diet Library’s free search service, covering the NDL’s own collection and digital material and many other Japanese libraries.", codex:"finding-japanese-research"}
  ],
  bank:[
   /* ---------- Lesson 1 ---------- */
   {id:"e1u6-q01", lesson:"e1u6-l1", level:1, q:"What is a 紀要 (kiyō)?", options:[
     {t:"A bulletin of papers published by a university or institute", ok:true, why:"A 紀要 collects papers by the researchers of a university, faculty or institute. Review practices vary between bulletins."},
     {t:"A government report on a policy area", why:"A government report on a policy area is called a 白書 (white paper)."},
     {t:"A short paperback book that explains a topic for general readers", why:"A short paperback for general readers is called a 新書."},
     {t:"A student’s graduation thesis", why:"A graduation thesis is called a 卒業論文."}
   ]},
   {id:"e1u6-q02", lesson:"e1u6-l1", level:2, q:"Sione is starting a report on a topic he knows nothing about. He wants a readable overview, written by an expert, before tackling papers. What should he look for?", options:[
     {t:"A 新書 on the topic", ok:true, why:"Specialists write 新書 as short books for general readers. Many people start with one, and it’s often recommended as a first step."},
     {t:"A 博士論文 on the topic", why:"A doctoral thesis is the most specialized kind of text, so it would be very hard for Sione as a first read."},
     {t:"The 参考文献 list of a journal paper", why:"A reference list helps you find more sources, but it doesn’t give you an overview."},
     {t:"A 白書, whatever the topic", why:"白書 cover government policy areas. They’re useful for data, but you won’t find a general overview of any topic you like."}
   ]},
   {id:"e1u6-q03", lesson:"e1u6-l1", level:1, q:"What does 査読 (sadoku) mean?", options:[
     {t:"Peer review: checking by other researchers before publication", ok:true, why:"A paper that has passed 査読 is called a 査読付き論文 (refereed paper)."},
     {t:"Reading a text quickly for its main points", why:"Reading quickly for the main points is called skimming. 査読 is a review process before publication."},
     {t:"Checking the reading of kanji", why:"The readings of kanji are called 読み方. 査読 means peer review."},
     {t:"A teacher reading and marking a student’s report before giving it back", why:"When a teacher marks a report, that’s assessment. Peer review happens before a text is published."}
   ]},
   {id:"e1u6-q04", lesson:"e1u6-l1", level:3, q:"Lucía finds two papers with different findings: one in a 紀要, one a 査読付き論文 in a society journal. What is the most sensible approach?", options:[
     {t:"Compare their methods and evidence, noting that only one was peer-reviewed", ok:true, why:"Peer review is a useful signal, but it doesn’t settle the question. When studies conflict, researchers judge the methods and the evidence and keep the review status in mind."},
     {t:"Ignore the 紀要 paper, because bulletins are never reliable", why:"Some 紀要 papers are excellent, and some bulletins do review their papers. It’s too simple to dismiss them all."},
     {t:"Trust whichever paper is newer", why:"A newer paper isn’t automatically better. The quality of the evidence matters."},
     {t:"Leave both out of her report", why:"It’s worth discussing findings that conflict. If Lucía leaves both out, she hides something important from her readers."}
   ]},
   {id:"e1u6-q05", lesson:"e1u6-l1", level:2, q:"Which service is the best first stop for one search across Japanese papers, books and theses?", options:[
     {t:"CiNii Research", ok:true, why:"NII’s CiNii Research brings many kinds of Japanese research record together and links to the full text where there is one."},
     {t:"Jisho.org", why:"Jisho.org is a dictionary. You can’t search for research there."},
     {t:"Word’s Phonetic Guide", why:"Word’s Phonetic Guide adds furigana to a text in Word. It doesn’t search for research."},
     {t:"J-STAGE", why:"J-STAGE has journals published by academic societies. You can’t search for books there, or for theses in university repositories."}
   ]},
   {id:"e1u6-q06", lesson:"e1u6-l1", level:1, q:"What is J-STAGE?", options:[
     {t:"A platform where many Japanese academic societies publish journals", ok:true, why:"The Japan Science and Technology Agency runs J-STAGE, which hosts society journals online. Most articles are free to read."},
     {t:"The National Diet Library’s catalog", why:"The National Diet Library’s catalog is called NDL Search."},
     {t:"A free pop-up dictionary for reading Japanese web pages in a browser", why:"Pop-up dictionaries are tools such as 10ten Japanese Reader or Yomitan."},
     {t:"A list of approved textbooks", why:"J-STAGE publishes journals. It doesn’t list textbooks."}
   ]},
   {id:"e1u6-q07", lesson:"e1u6-l1", level:2, q:"Dmitri needs the full text of a paper from a university’s 紀要. Where is he most likely to find it free?", options:[
     {t:"In that university’s institutional repository", ok:true, why:"Many bulletin papers are stored in university repositories. You can search these with IRDB, and CiNii Research links to them too."},
     {t:"In a 白書", why:"白書 are government reports, and they don’t reprint bulletin papers."},
     {t:"In a 新書 series", why:"Commercial publishers sell 新書 as books. They aren’t archives for bulletins."},
     {t:"Nowhere: bulletin papers are never put online for free", why:"Many bulletin papers are online in repositories, and you can often read them for free."}
   ]},
   {id:"e1u6-q08", lesson:"e1u6-l1", level:3, q:"Hana searches CiNii Research for 子育て支援 and gets fewer results than she expected. Which next step is most likely to help?", options:[
     {t:"Add searches with related words and variants, such as 育児支援, 子ども, 子供", ok:true, why:"Japanese writers use different words and spellings for the same idea. When you get too few results, searching for synonyms and variants usually helps."},
     {t:"Add more words to the same search, such as 子育て支援 日本 問題 研究", why:"When you separate words with spaces, they usually must all appear. So more words usually means fewer results."},
     {t:"Conclude that the topic has not been studied", why:"With only one search term, Hana can miss much of the research. She should try other wording first."},
     {t:"Switch to a dictionary site", why:"A dictionary may suggest synonyms, but it won’t find any research for Hana."}
   ]},
   {id:"e1u6-q09", lesson:"e1u6-l1", level:2, q:"Kenji cites a 白書 in his report. What should he keep in mind?", options:[
     {t:"It has official data, but it presents the government’s own view", ok:true, why:"白書 are official and full of data, but they present the government’s view of its own policy. When Kenji reports their interpretations, he should say that this is the government’s view."},
     {t:"It has been peer-reviewed by independent researchers before publication", why:"Government bodies prepare the 白書, and they aren’t peer-reviewed."},
     {t:"It can’t be cited in academic writing", why:"People cite 白書 widely in academic writing, especially for statistics."},
     {t:"It is a student report and carries little weight", why:"The government publishes 白書. Students don’t write them."}
   ]},
   /* ---------- Lesson 2 ---------- */
   {id:"e1u6-q10", lesson:"e1u6-l2", level:1, q:"Which section of a 論文 interprets the results and compares them with earlier studies?", options:[
     {t:"考察", ok:true, why:"In the 考察 (discussion), the author says what the findings mean."},
     {t:"結果", why:"結果 reports the findings but doesn’t interpret them."},
     {t:"方法", why:"方法 explains how the study was done."},
     {t:"要旨", why:"要旨 is a short summary of the whole paper."}
   ]},
   {id:"e1u6-q11", lesson:"e1u6-l2", level:2, q:"In which section would you most expect 「大学院生15名を対象に、半構造化インタビューを実施した。」?", options:[
     {t:"方法", ok:true, why:"The sentence says who was studied (対象) and how (with an interview), and that’s the method."},
     {t:"考察", why:"考察 interprets the results, but this sentence describes how the data was collected."},
     {t:"おわりに", why:"The conclusion sums up the findings and names future tasks. It doesn’t describe how the data was collected."},
     {t:"参考文献", why:"参考文献 is a list of sources. It doesn’t have sentences about the study."}
   ]},
   {id:"e1u6-q12", lesson:"e1u6-l2", level:1, q:"In a Japanese paper, who is 筆者?", options:[
     {t:"The author of the paper", ok:true, why:"In Japanese papers, authors usually call themselves 筆者."},
     {t:"The editor of the journal", why:"An editor is called 編集者. 筆者 is the person who wrote the text."},
     {t:"An earlier researcher being cited", why:"When a paper cites other researchers, it gives their name and the year."},
     {t:"The paper itself", why:"The paper itself is called 本稿 or 本論文."}
   ]},
   {id:"e1u6-q13", lesson:"e1u6-l2", level:2, q:"Priya has ten minutes to decide whether a paper is relevant. What should she read first?", options:[
     {t:"The title and the 要旨", ok:true, why:"In a few sentences, the abstract gives Priya the purpose, method, results and conclusion. It’s the fastest way to see whether the paper is relevant."},
     {t:"The 方法 section", why:"The details of the method matter later, once Priya knows that the paper is relevant."},
     {t:"The first page of はじめに", why:"Papers usually open with broad background. The purpose comes at the end of はじめに."},
     {t:"The 注 (notes)", why:"Notes give sources and side points. Priya won’t find the main point there."}
   ]},
   {id:"e1u6-q14", lesson:"e1u6-l2", level:3, q:"Amara is reading a history paper with はじめに, four numbered sections with content titles, おわりに and many notes, but no 方法 or 結果. What is the best conclusion?", options:[
     {t:"This is normal for argument-based humanities papers", ok:true, why:"Many humanities papers are organized around an argument, not an experiment, so they have no 方法 or 結果 headings. Amara should find the purpose in はじめに and the conclusion in おわりに."},
     {t:"The paper is badly organized and shouldn’t be cited at all", why:"This structure is standard in the paper’s field. Judge the paper by its argument and its sources."},
     {t:"The 方法 and 結果 must be hidden in the notes", why:"Notes hold sources and side discussions. This paper just has a different structure."},
     {t:"It must be a 新書, not a paper", why:"A 新書 is a book. A paper with numbered sections and notes is still a 論文."}
   ]},
   {id:"e1u6-q15", lesson:"e1u6-l2", level:1, q:"What does 先行研究 refer to?", options:[
     {t:"Earlier research on the topic", ok:true, why:"先行 means “going before”, so 先行研究 are previous studies. Authors review them early in the paper."},
     {t:"Research planned for the future", why:"Research for the future is called 今後の課題."},
     {t:"The author’s pilot study", why:"A pilot study is called 予備調査. 先行研究 is earlier published work on the topic, usually by other researchers."},
     {t:"The most advanced research in the world", why:"In this word, 先行 means “earlier”. It doesn’t mean “leading”."}
   ]},
   {id:"e1u6-q16", lesson:"e1u6-l2", level:2, q:"A paper ends: 「この点については、今後の課題としたい。」 What is the author doing?", options:[
     {t:"Leaving the point as a task for future research", ok:true, why:"今後の課題 means “future tasks”. Authors often close the おわりに with a sentence like this."},
     {t:"Admitting the study failed", why:"It’s normal to name a task for the future. It doesn’t mean that the study failed."},
     {t:"Setting homework for readers", why:"In class, 課題 can mean homework, but here it means a research task."},
     {t:"Summarizing the results", why:"The results are summarized earlier in the paper. This sentence looks ahead."}
   ]},
   {id:"e1u6-q17", lesson:"e1u6-l2", level:3, q:"Fatima’s notes say “結果 = 結論”. Which correction is accurate?", options:[
     {t:"結果 reports what one study found; 結論 states what the author concludes from the whole paper", ok:true, why:"The results are data. The conclusion is the author’s overall answer, and it builds on the results and the discussion."},
     {t:"They are the same, but 結論 is the formal word", why:"結果 and 結論 are different parts of a paper, and each has its own purpose. One isn’t a formal name for the other."},
     {t:"結論 comes before 結果 in Japanese papers", why:"The conclusion comes last, after the results and the discussion."},
     {t:"結果 is only used in the sciences and 結論 only in the humanities", why:"Papers in all kinds of fields use both words."}
   ]},
   {id:"e1u6-q18", lesson:"e1u6-l2", level:2, q:"In IMRaD terms, which Japanese section is the D (Discussion)?", options:[
     {t:"考察", ok:true, why:"The four letters stand for 序論 (I), 方法 (M), 結果 (R) and 考察 (D)."},
     {t:"結論", why:"結論 is a separate conclusion, and it’s usually short."},
     {t:"要旨", why:"要旨 is the abstract, and IMRaD doesn’t include the abstract."},
     {t:"先行研究", why:"先行研究 belongs to the introduction, which is the I in IMRaD."}
   ]},
   /* ---------- Lesson 3 ---------- */
   {id:"e1u6-q19", lesson:"e1u6-l3", level:1, q:"Which function does しかし signal?", options:[
     {t:"逆接: something against what came before or what you would expect", ok:true, why:"しかし is the standard word for “however” in writing."},
     {t:"添加: adding more of the same", why:"To add something, you’d use また or さらに."},
     {t:"例示: giving an example", why:"To give an example, you’d use たとえば."},
     {t:"言い換え: restating", why:"To say something again in other words, you’d use つまり or すなわち."}
   ]},
   {id:"e1u6-q20", lesson:"e1u6-l3", level:2, q:"Choose the connective for the gap: 「この制度には多くの利点がある。（　）、費用が高いという問題もある。」", options:[
     {t:"しかし", ok:true, why:"First you read about benefits, then about a problem. The second sentence goes against the first, and that’s 逆接."},
     {t:"したがって", why:"The benefits don’t cause the high cost, so you can’t present it as a result."},
     {t:"たとえば", why:"The high cost is a problem, so it can’t be an example of the benefits."},
     {t:"つまり", why:"The second sentence brings up a problem. It doesn’t say the benefits again in other words."}
   ]},
   {id:"e1u6-q21", lesson:"e1u6-l3", level:1, q:"What usually comes after たとえば?", options:[
     {t:"A concrete example", ok:true, why:"An example (例示) comes after たとえば, which can also be written 例えば."},
     {t:"The writer’s conclusion", why:"Conclusions come after したがって or このように."},
     {t:"A change of topic", why:"When the topic changes, writers use では or さて."},
     {t:"An exception", why:"Exceptions come after ただし."}
   ]},
   {id:"e1u6-q22", lesson:"e1u6-l3", level:2, q:"Ana reads 「なぜなら、～からである。」 What is this sentence doing?", options:[
     {t:"Giving a reason: a 根拠 for the previous claim", ok:true, why:"Writers often use the pattern なぜなら～からである to give a reason."},
     {t:"Stating the main claim of the whole paragraph", why:"With this pattern, the claim usually comes first. Ana’s sentence supports it."},
     {t:"Giving an example", why:"Examples come after たとえば."},
     {t:"Asking a question", why:"なぜなら means “because”. It doesn’t ask “why?”."}
   ]},
   {id:"e1u6-q23", lesson:"e1u6-l3", level:3, q:"「確かに、留学には費用がかかる。しかし、短期の留学でも、学生の進路に大きな影響を与えることがある。したがって、大学は短期留学への支援を広げるべきである。」 Which sentence is the writer’s main claim?", options:[
     {t:"したがって、大学は短期留学への支援を広げるべきである。", ok:true, why:"したがって and ～べきである show you the conclusion that the writer wants readers to accept."},
     {t:"確かに、留学には費用がかかる。", why:"確かに marks a concession. The writer admits this point, then sets it aside."},
     {t:"しかし、短期の留学でも、学生の進路に大きな影響を与えることがある。", why:"This sentence gives the reason for the claim. It isn’t the claim itself."},
     {t:"There is no claim: the paragraph only describes", why:"The ending ～べきである shows that the writer makes a clear claim."}
   ]},
   {id:"e1u6-q24", lesson:"e1u6-l3", level:2, q:"A paper says 「この方法には改善の余地があるのではないだろうか。」 How should you read it?", options:[
     {t:"As a softened claim that the method can be improved", ok:true, why:"With ～のではないだろうか, the writer gives an opinion politely. It isn’t a real question."},
     {t:"As a genuine question that the writer wants readers to answer", why:"In papers, writers use this ending to make a claim softly. They aren’t asking the reader."},
     {t:"As a sign the writer has no opinion", why:"The writer does have a view and is just presenting it cautiously."},
     {t:"As a quotation from another study", why:"The sentence doesn’t have anything that marks it as a quotation."}
   ]},
   {id:"e1u6-q25", lesson:"e1u6-l3", level:3, q:"Which sentence uses its connective unnaturally?", options:[
     {t:"先行研究は少ない。ところが、本稿ではこの問題を取り上げたい。", ok:true, why:"ところが reports a fact that turned out against expectation. You don’t use it before the writer’s own intention (取り上げたい). そこで would be natural here."},
     {t:"新制度に期待が集まった。ところが、利用者はほとんど増えなかった。", why:"This sentence is natural. People expected a lot, but the result was different."},
     {t:"都市部では人口が増えている。一方、農村部では減っている。", why:"This sentence is natural, because 一方 compares two areas."},
     {t:"調査は二回行った。なお、二回目は対象者を変更した。", why:"This sentence is natural, because なお adds a detail on the side."}
   ]},
   {id:"e1u6-q26", lesson:"e1u6-l3", level:1, q:"What is a 主張 (shuchō)?", options:[
     {t:"The writer’s claim: the main point they want readers to accept", ok:true, why:"The writer supports the 主張 with 根拠 (reasons and evidence)."},
     {t:"A reason or a piece of evidence that the writer gives for a point", why:"A reason or a piece of evidence is called a 根拠."},
     {t:"An example", why:"Examples are called 例, and they illustrate a point."},
     {t:"A section heading", why:"A heading names a section. The 主張 is part of the argument itself."}
   ]},
   {id:"e1u6-q27", lesson:"e1u6-l3", level:2, q:"How is 一方 usually different from しかし?", options:[
     {t:"一方 sets two things side by side; しかし goes against an expectation", ok:true, why:"Use 一方 to compare two things (対比). しかし goes against what came before (逆接)."},
     {t:"一方 is spoken and しかし is written", why:"Both words are normal in academic Japanese writing."},
     {t:"一方 introduces an example", why:"Examples come after たとえば."},
     {t:"They are always interchangeable", why:"Sometimes you can use either word, but 一方 doesn’t suggest that one thing cancels the other."}
   ]},
   /* ---------- Lesson 4 ---------- */
   {id:"e1u6-q28", lesson:"e1u6-l4", level:1, q:"What does the suffix 〜化 usually mean, as in 都市化 and 高齢化?", options:[
     {t:"Becoming or making into", ok:true, why:"都市化 is urbanization (becoming urban), and 高齢化 is population aging."},
     {t:"A person who does something", why:"For a person, you’d use 〜者, as in 研究者."},
     {t:"A rate or ratio", why:"For a rate, you’d use 〜率, as in 失業率."},
     {t:"Not yet", why:"For “not yet”, you’d use the prefix 未〜, as in 未解決."}
   ]},
   {id:"e1u6-q29", lesson:"e1u6-l4", level:2, q:"Using the parts, what does 非営利団体 most likely mean? (営利 = making profit, 団体 = organization)", options:[
     {t:"A non-profit organization", ok:true, why:"Put the parts together: 非 (non-) + 営利 (profit-making) + 団体 (organization)."},
     {t:"An organization that has not yet made a profit", why:"For “not yet”, the word would start with 未. 非 means “non-”."},
     {t:"An organization that makes profit again", why:"For “again”, the word would start with 再."},
     {t:"A very profitable organization", why:"非 is a negative prefix. It doesn’t make the meaning stronger."}
   ]},
   {id:"e1u6-q30", lesson:"e1u6-l4", level:2, q:"A paper says 「この理論は再検討する必要がある」. What does 再検討 mean?", options:[
     {t:"Re-examination: considering again", ok:true, why:"Put the parts together: 再 (again) + 検討 (examination, consideration)."},
     {t:"Rejection", why:"再 means “again”. It has nothing to do with refusing something."},
     {t:"First examination", why:"再 shows that something is repeated, so it can’t be the first time."},
     {t:"Examination not yet done", why:"For “not yet”, the word would start with 未."}
   ]},
   {id:"e1u6-q31", lesson:"e1u6-l4", level:1, q:"In a long Japanese noun phrase, where is the head noun?", options:[
     {t:"At the end", ok:true, why:"In Japanese, everything that describes a noun comes before it, so the head comes last."},
     {t:"At the start", why:"Japanese puts the describing words before the noun, so a long phrase starts with description."},
     {t:"Right after the first の", why:"の links parts of the description. The head is the last noun."},
     {t:"Wherever there is a kanji compound", why:"The description can have many kanji compounds too. The head is the last one."}
   ]},
   {id:"e1u6-q32", lesson:"e1u6-l4", level:2, q:"What does 「留学生に対する支援」 mean?", options:[
     {t:"Support for international students", ok:true, why:"に対する means “toward, for”, and the head noun is 支援 (support)."},
     {t:"Support from international students", why:"Support “from” the students would be 留学生による支援 or 留学生からの支援."},
     {t:"International students opposed to support", why:"Here に対する shows who the support is for. It doesn’t mean opposition, and the head noun is 支援."},
     {t:"Research on international students", why:"支援 means support. It doesn’t mean research."}
   ]},
   {id:"e1u6-q33", lesson:"e1u6-l4", level:3, q:"Tomás splits 非常口 into 非 (non-) + 常口 and guesses “an unusual exit”, but it doesn’t fit the sentence about a fire drill. What is the best lesson?", options:[
     {t:"The split was wrong: it is 非常 (emergency) + 口 (exit). When a guess doesn’t fit, check a dictionary", ok:true, why:"A word doesn’t always split where you seem to see a prefix. 非常口 means “emergency exit”."},
     {t:"Guessing from parts never works", why:"Guessing from the parts often works. You just need to check when the result doesn’t fit."},
     {t:"非 always means “emergency”", why:"非 usually means “non-”. Only the whole word 非常 means “emergency”."},
     {t:"The sentence must contain a mistake", why:"The sentence is fine. The mistake was in Tomás’s guess."}
   ]},
   {id:"e1u6-q34", lesson:"e1u6-l4", level:2, q:"Which word can become a verb by adding する?", options:[
     {t:"検討", ok:true, why:"検討 is a 漢語 that takes する, and 検討する means “to examine, consider”."},
     {t:"重要性", why:"Words with 〜性 are nouns for a quality. You say 重要性が高い, not ✗重要性する."},
     {t:"社会的", why:"Words with 〜的 work like な-adjectives (社会的な), so they don’t become verbs."},
     {t:"高齢者", why:"Words with 〜者 name people, and a person isn’t an action."}
   ]},
   {id:"e1u6-q35", lesson:"e1u6-l4", level:3, q:"Mei puts 「この方法は学習の継続につながらない可能性がある。」 into a machine translator and gets “This method does not lead to continued learning.” What has gone wrong?", options:[
     {t:"The hedge (可能性がある, “may”) has been lost, so the claim sounds certain", ok:true, why:"Machine translation often loses hedges. The original says that the method *may not* lead to continued learning."},
     {t:"Nothing: the translation is accurate", why:"可能性がある means “there is a possibility”. If you drop it, you change how strong the claim is."},
     {t:"The subject is wrong", why:"The translator got この方法 (this method) right."},
     {t:"継続 has been mistranslated", why:"The translation of 継続 (continuation) is acceptable. The problem is the missing hedge."}
   ]},
   {id:"e1u6-q36", lesson:"e1u6-l4", level:1, q:"What do 10ten Japanese Reader and Yomitan do?", options:[
     {t:"Show a Japanese word’s reading and meaning when you point at it", ok:true, why:"Both are free, open-source extensions for web browsers. They work as pop-up dictionaries."},
     {t:"Search for Japanese research papers", why:"To search for research papers, you’d use CiNii Research or J-STAGE."},
     {t:"Translate whole documents or web pages into English automatically", why:"Both tools are dictionaries for single words and phrases. They don’t translate whole documents."},
     {t:"Add furigana to Word documents", why:"To add furigana in Word, you’d use Word’s Phonetic Guide."}
   ]},
   /* ---------- Lesson 5 ---------- */
   {id:"e1u6-q37", lesson:"e1u6-l5", level:1, q:"What is a 要約 (yōyaku)?", options:[
     {t:"The main points of a text, restated briefly in your own words", ok:true, why:"A summary reports what the text says and leaves out your own opinion."},
     {t:"Your impressions of a text", why:"Your impressions of a text are called 感想."},
     {t:"Your critique of a text", why:"A critique is called 批評 or 意見. You write it separately if the task asks for it."},
     {t:"A collection of the best quotations, copied exactly from the text", why:"You write a summary in your own words. A set of quotations uses the author’s words."}
   ]},
   {id:"e1u6-q38", lesson:"e1u6-l5", level:2, q:"Which of these belongs in a 要約?", options:[
     {t:"The main reasons the author gives for the claim", ok:true, why:"The 根拠 show why the author holds the claim, so they belong in a summary."},
     {t:"An example introduced with たとえば", why:"Examples only illustrate a point, so summaries usually leave them out."},
     {t:"Your own opinion of whether the author’s argument works", why:"If the task asks for your opinion, write it in a separate part."},
     {t:"A side note introduced with なお", why:"A side note isn’t a main point, so you’d usually cut it."}
   ]},
   {id:"e1u6-q39", lesson:"e1u6-l5", level:2, q:"What is the である-style form of 「～ことが明らかになりました。」?", options:[
     {t:"～ことが明らかになった。", ok:true, why:"なりました becomes なった, the plain past form."},
     {t:"～ことが明らかになったです。", why:"In standard written Japanese, you don’t put です after a plain past verb. It isn’t である style either."},
     {t:"～ことが明らかになったである。", why:"である goes after nouns and な-adjectives, not directly after a verb."},
     {t:"～ことが明らかになっちゃった。", why:"People say ～ちゃった in casual conversation. It’s a contraction that doesn’t fit である style."}
   ]},
   {id:"e1u6-q40", lesson:"e1u6-l5", level:3, q:"The source says 「～が原因である可能性がある」. Fatima’s summary says 「筆者は、～が原因であることを示した」. What is the problem?", options:[
     {t:"She has turned a possibility into a fact, misrepresenting the author", ok:true, why:"可能性がある (“may be”) is a hedge. A summary has to stay as certain, or as careful, as the author was."},
     {t:"示した is too informal", why:"示した is fine in である style. The problem is what the sentence claims."},
     {t:"She should have used です・ます style", why:"である style is right for a summary in a report."},
     {t:"There is no problem", why:"Fatima’s summary claims much more than the source does."}
   ]},
   {id:"e1u6-q41", lesson:"e1u6-l5", level:1, q:"Which English verb best matches 指摘している in a summary?", options:[
     {t:"points out", ok:true, why:"Use 指摘する when the author draws attention to a problem or a fact."},
     {t:"concludes", why:"For “concludes”, you’d write 結論づけている."},
     {t:"denies", why:"For “denies”, you’d write 否定している."},
     {t:"quotes", why:"For “quotes”, you’d write 引用している."}
   ]},
   {id:"e1u6-q42", lesson:"e1u6-l5", level:3, q:"An exam task says 「本文を要約したうえで、あなたの意見を述べよ。」 How should Oluwaseun structure his answer?", options:[
     {t:"A summary first, then a separate paragraph with his opinion", ok:true, why:"したうえで means “after doing”. Oluwaseun should summarize first, then give his view and keep the two clearly apart."},
     {t:"Mix his opinion into each summary sentence", why:"If he mixes them, nobody can tell which view is the author’s and which is his."},
     {t:"Only give his opinion; the summary is optional", why:"The task asks for both the summary and his opinion."},
     {t:"Copy the main sentences of the text, then add one opinion sentence", why:"Oluwaseun must write the summary in his own words. If he copies sentences, he doesn’t show that he understood the text."}
   ]},
   {id:"e1u6-q43", lesson:"e1u6-l5", level:2, q:"In a 400字以内 summary, how are 、 and 。 usually counted?", options:[
     {t:"As one character each", ok:true, why:"Japanese character counts usually include punctuation and brackets. Check whether your teacher says otherwise."},
     {t:"They are not counted", why:"They usually do count. If you leave them out of your count, you can go over the limit."},
     {t:"As half a character each", why:"In Japanese, a punctuation mark normally counts as a full character."},
     {t:"As two characters each", why:"Normally, each mark counts as one character."}
   ]},
   {id:"e1u6-q44", lesson:"e1u6-l5", level:2, q:"What is the most reliable way to keep a summary in your own words?", options:[
     {t:"Plan from notes, then write with the source closed", ok:true, why:"If you can’t see the source, you can’t copy its sentences and make small changes (patchwriting)."},
     {t:"Copy sentences and change a few words", why:"Changing a few words in a copied sentence is called patchwriting. The words still aren’t your own."},
     {t:"Replace every kanji word with a synonym", why:"If you swap the words one by one, you still have the original’s sentences. Key terms should usually stay as they are anyway."},
     {t:"Translate the text into English and then back into Japanese", why:"Translating back often gives you odd Japanese, and the result isn’t your own writing."}
   ]},
   {id:"e1u6-q45", lesson:"e1u6-l5", level:3, q:"Ana is short of time and considers using an AI tool to summarize a Japanese article for her assignment. What is the best approach?", options:[
     {t:"Follow her course’s rules and hand in only a summary she wrote", ok:true, why:"AI summaries can drop hedges and invent claims, so Ana must check any output against the original. If she hands in an AI summary as her own, she breaks academic integrity rules."},
     {t:"Submit the AI summary, since the content is the article’s anyway", why:"The wording would be the tool’s, not Ana’s. It’s dishonest to present it as her own."},
     {t:"Use the AI summary without checking, because AI is reliable for Japanese", why:"AI tools make mistakes with hedges and long arguments in any language."},
     {t:"Translate the AI summary into English and back to change the wording", why:"If Ana disguises a machine’s text, it still isn’t her own writing."}
   ]}
  ]
});
