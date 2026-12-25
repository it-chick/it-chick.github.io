/* Japanese Foundations · Unit 3 (e3u3) · N5 grammar II */
ICA.addUnit({
  id:"e3u3",
  track:"e3",
  n:3,
  title:"N5 grammar II",
  icon:"🧩",
  blurb:"The て-form and everything built on it: joining actions, requests, permission, rules and ～ています. The plain ない and た forms. ～たい, ほしい, ～ないでください and reasons with から. Numbers, prices and counters, with their sound changes. Comparisons. Time, dates, how long and how often.",
  goals:[
    "Build the て-form of any verb, including the exception [行]{い}く → [行]{い}って, and join actions and descriptions with it",
    "Make requests, ask for and give permission, and state rules with ～てください, ～てもいいです and ～てはいけません",
    "Use ～ています for actions in progress, habits and continuing states",
    "Build the plain ない-form and た-form, and use ～たい, ～ないでください and から",
    "Count people, things, animals, floors, times and minutes with the right counter and its sound changes",
    "Compare things with より, のほう and いちばん",
    "Tell the time, say days, months and dates (with their special readings), and talk about how long and how often"
  ],
  lessons:[
    {
      id:"e3u3-l1",
      title:"Building the て-form",
      minutes:60,
      hook:{
        q:"The verb [書]{か}く (write) becomes [書]{か}いて in its て-form. What is the て-form of [行]{い}く (go)?",
        options:["[行]{い}いて", "[行]{い}って", "[行]{い}きて", "[行]{い}くて"],
        answer:1,
        reveal:"**[行]{い}って.** Almost every verb that ends in く follows [書]{か}く → [書]{か}いて, so [行]{い}いて is a very sensible guess. But [行]{い}く is the one common exception: its て-form is [行]{い}って, and its past form is [行]{い}った. This lesson gives you the whole system, exception included, so that you can build the て-form of any verb you meet."
      },
      goals:[
        "Explain what the て-form is and name the jobs it does in this unit",
        "Build the て-form of ichidan verbs and of the irregular verbs する and [来]{く}る",
        "Build the て-form of any godan verb from its last kana, including the exception [行]{い}く → [行]{い}って",
        "Tell godan verbs that end in -iru or -eru (such as [帰]{かえ}る) from ichidan verbs by looking at the ます-form"
      ],
      learn:[
        {
          h:"One form, many jobs",
          body:[
            {
              lead:"Japanese verbs change their endings to do different jobs. One of the most useful endings is the て-form: the form that ends in て or で, such as [食]{た}べて, [書]{か}いて and [飲]{の}んで."
            },
            "On its own, the [[te-form]] has no tense and no politeness. It is a connecting piece, like the joint on a building toy: you snap something onto it. Snap on ください and you have a polite request. Snap on います and you have an action in progress. Put it between two verbs and it means “and then”.",
            {
              table:[
                ["Pattern", "Example"],
                ["～て、～\nand (then)", "[朝]{あさ}ごはんを[食]{た}べて、[学校]{がっこう}へ[行]{い}きます。\nI eat breakfast and then go to school."],
                ["～てください\nplease do", "ちょっと[待]{ま}ってください。\nPlease wait a moment."],
                ["～てもいいです\nyou may", "ここに[座]{すわ}ってもいいですよ。\nYou can sit here."],
                ["～てはいけません\nyou must not", "ここで[写真]{しゃしん}をとってはいけません。\nYou must not take photos here."],
                ["～ています\nis doing; is (in a state)", "[今]{いま}、[本]{ほん}を[読]{よ}んでいます。\nI’m reading a book now."]
              ]
            },
            "This lesson teaches how to build the て-form. The next lesson joins actions and descriptions with it. The lessons after that use it for requests, permission, rules and ～ています. The rules take a little practice, but there are only a handful of them, and they work for every verb you will meet.",
            "Before you start, make sure you know the three [[verb-group|verb groups]] and the [[dictionary-form]] from Unit 2 ({{verb-groups}}). Everything below depends on them."
          ]
        },
        {
          h:"Ichidan verbs and the two irregular verbs",
          body:[
            "[[ichidan-verb|Ichidan verbs]] are the easy group. Their dictionary form ends in -iru or -eru, and the final る simply drops off before ます. The て-form works the same way: drop る, add て.",
            {
              table:[
                ["Dictionary form", "ます-form → て-form"],
                ["[食]{た}べる (eat)", "[食]{た}べます → [食]{た}べて"],
                ["[見]{み}る (see, watch)", "[見]{み}ます → [見]{み}て"],
                ["[起]{お}きる (get up)", "[起]{お}きます → [起]{お}きて"],
                ["[寝]{ね}る (go to bed, sleep)", "[寝]{ね}ます → [寝]{ね}て"],
                ["[着]{き}る (put on, wear)", "[着]{き}ます → [着]{き}て"]
              ]
            },
            "A shortcut for this group: take the ます-form, remove ます and add て. [食]{た}べます → [食]{た}べ → [食]{た}べて.",
            "The two [[irregular-verb|irregular verbs]] must be learned by heart. Luckily they are short:",
            {table:[["Dictionary form", "ます-form → て-form"], ["する (do)", "します → して"], ["[来]{く}る (come)", "[来]{き}ます → [来]{き}て"]]},
            "Watch the reading of [来]{く}る. The kanji stays the same, but its reading changes: く in the dictionary form, き in [来]{き}ます and [来]{き}て. Reading it as くて is a common beginner’s slip.",
            "する also makes many compound verbs from nouns, and they all follow it: [勉強]{べんきょう}する → [勉強]{べんきょう}して, [電話]{でんわ}する → [電話]{でんわ}して, [料理]{りょうり}する → [料理]{りょうり}して."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "In your notes, write the て-form of each verb in hiragana. The ます-form is given to help you decide the group.",
            {
              ol:[
                "[見]{み}る ([見]{み}ます, see)",
                "[起]{お}きる ([起]{お}きます, get up)",
                "[教]{おし}える ([教]{おし}えます, teach)",
                "[来]{く}る ([来]{き}ます, come)",
                "[勉強]{べんきょう}する ([勉強]{べんきょう}します, study)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Godan verbs: the last kana decides",
          body:[
            "**Answer to Your turn 1.** 1 みて ([見]{み}て), 2 おきて ([起]{お}きて), 3 おしえて ([教]{おし}えて), 4 きて ([来]{き}て, with the reading き), 5 べんきょうして ([勉強]{べんきょう}して). The first three are ichidan verbs: drop る, add て.",
            "[[godan-verb|Godan verbs]] are the large group, and here the て-form changes shape. Long ago these verbs simply added て to the ます stem: [書]{か}き + て. Over the centuries speakers smoothed the sounds, and [書]{か}きて became [書]{か}いて. This kind of sound smoothing is called [[onbin|おんびん]], written [音便]{おんびん}. You don’t need the history. You only need to know that the result depends on the verb’s **last kana**.",
            {
              table:[
                ["Last kana and its ending", "Examples"],
                ["う・つ・る → って", "[会]{あ}う → [会]{あ}って (meet)\n[待]{ま}つ → [待]{ま}って (wait)\n[帰]{かえ}る → [帰]{かえ}って (go home)"],
                ["む・ぶ・ぬ → んで", "[飲]{の}む → [飲]{の}んで (drink)\n[遊]{あそ}ぶ → [遊]{あそ}んで (play, hang out)\n[死]{し}ぬ → [死]{し}んで (die)"],
                ["く → いて", "[書]{か}く → [書]{か}いて (write)\n[聞]{き}く → [聞]{き}いて (listen, ask)"],
                ["ぐ → いで", "[泳]{およ}ぐ → [泳]{およ}いで (swim)\n[急]{いそ}ぐ → [急]{いそ}いで (hurry)"],
                ["す → して", "[話]{はな}す → [話]{はな}して (speak)\n[貸]{か}す → [貸]{か}して (lend)"]
              ]
            }
          ]
        },
        {
          h:"て or で?",
          body:[
            "Notice which rows end in で: verbs ending in む, ぶ, ぬ and ぐ all give で. The others give て.",
            "[死]{し}ぬ is the only common verb that ends in ぬ, so the ぬ row is short. It still matters, because it follows the same pattern as む and ぶ."
          ]
        },
        {
          h:"The whole system on one card",
          body:[
            {
              fig:"<svg viewBox=\"0 0 340 432\"><defs><marker id=\"e3u3a1\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path class=\"d-inkf\" d=\"M0 0L10 5L0 10z\"/></marker></defs><text x=\"170\" y=\"20\" text-anchor=\"middle\">Godan verbs: the last kana decides</text><rect class=\"d-lup\" x=\"8\" y=\"34\" width=\"100\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"58\" y=\"62\" text-anchor=\"middle\">う・つ・る</text><path class=\"d-ink\" d=\"M112 57H134\" stroke-width=\"2\" marker-end=\"url(#e3u3a1)\"/><rect class=\"d-sage\" x=\"140\" y=\"34\" width=\"72\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"176\" y=\"62\" text-anchor=\"middle\">って</text><text class=\"s\" x=\"222\" y=\"53\">かう → かって</text><text class=\"s\" x=\"222\" y=\"71\">まつ → まって</text><rect class=\"d-lup\" x=\"8\" y=\"88\" width=\"100\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"58\" y=\"116\" text-anchor=\"middle\">む・ぶ・ぬ</text><path class=\"d-ink\" d=\"M112 111H134\" stroke-width=\"2\" marker-end=\"url(#e3u3a1)\"/><rect class=\"d-sage\" x=\"140\" y=\"88\" width=\"72\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"176\" y=\"116\" text-anchor=\"middle\">んで</text><text class=\"s\" x=\"222\" y=\"107\">のむ → のんで</text><text class=\"s\" x=\"222\" y=\"125\">よぶ → よんで</text><rect class=\"d-lup\" x=\"8\" y=\"142\" width=\"100\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"58\" y=\"170\" text-anchor=\"middle\">く</text><path class=\"d-ink\" d=\"M112 165H134\" stroke-width=\"2\" marker-end=\"url(#e3u3a1)\"/><rect class=\"d-sage\" x=\"140\" y=\"142\" width=\"72\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"176\" y=\"170\" text-anchor=\"middle\">いて</text><text class=\"s\" x=\"222\" y=\"161\">かく → かいて</text><text class=\"s\" x=\"222\" y=\"179\">きく → きいて</text><rect class=\"d-lup\" x=\"8\" y=\"196\" width=\"100\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"58\" y=\"224\" text-anchor=\"middle\">ぐ</text><path class=\"d-ink\" d=\"M112 219H134\" stroke-width=\"2\" marker-end=\"url(#e3u3a1)\"/><rect class=\"d-sage\" x=\"140\" y=\"196\" width=\"72\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"176\" y=\"224\" text-anchor=\"middle\">いで</text><text class=\"s\" x=\"222\" y=\"215\">およぐ → およいで</text><text class=\"s\" x=\"222\" y=\"233\">いそぐ → いそいで</text><rect class=\"d-lup\" x=\"8\" y=\"250\" width=\"100\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"58\" y=\"278\" text-anchor=\"middle\">す</text><path class=\"d-ink\" d=\"M112 273H134\" stroke-width=\"2\" marker-end=\"url(#e3u3a1)\"/><rect class=\"d-sage\" x=\"140\" y=\"250\" width=\"72\" height=\"46\" rx=\"8\" stroke-width=\"2\"/><text x=\"176\" y=\"278\" text-anchor=\"middle\">して</text><text class=\"s\" x=\"222\" y=\"269\">はなす → はなして</text><text class=\"s\" x=\"222\" y=\"287\">かす → かして</text><rect class=\"d-rose\" x=\"8\" y=\"308\" width=\"324\" height=\"44\" rx=\"8\" stroke-width=\"2\"/><text x=\"170\" y=\"335\" text-anchor=\"middle\">Exception: いく → いって (not いいて)</text><rect class=\"d-panel\" x=\"8\" y=\"362\" width=\"324\" height=\"62\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"386\">Ichidan: たべる → たべて (drop る)</text><text x=\"20\" y=\"410\">Irregular: する → して, くる → きて</text></svg>",
              alt:"A chart of godan verb endings and their て-forms: う, つ and る give って (かう, かって; まつ, まって); む, ぶ and ぬ give んで (のむ, のんで; よぶ, よんで); く gives いて (かく, かいて; きく, きいて); ぐ gives いで (およぐ, およいで; いそぐ, いそいで); す gives して (はなす, はなして; かす, かして). The exception いく gives いって. Ichidan verbs drop る and add て; する becomes して and くる becomes きて.",
              cap:"The whole て-form system on one card: five godan rows, one exception, and the two other groups."
            },
            {
              tip:"Many learners memorize the table as a little chant: “う・つ・る → って, む・ぶ・ぬ → んで, く → いて, ぐ → いで, す → して”, and then “[行]{い}く → [行]{い}って”. Say it aloud a few times a day for a week, and you’ll remember it."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "All of these are godan verbs. Find the last kana, then write the て-form in hiragana:",
            {
              ol:[
                "[使]{つか}う (use)",
                "[立]{た}つ (stand up)",
                "[休]{やす}む (rest)",
                "[呼]{よ}ぶ (call)",
                "[歩]{ある}く (walk)",
                "[脱]{ぬ}ぐ (take off clothes or shoes)",
                "[出]{だ}す (take out; send)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"The exceptions (there are very few)",
          body:[
            "**Answer to Your turn 2.** 1 つかって (う → って), 2 たって (つ → って), 3 やすんで (む → んで), 4 よんで (ぶ → んで), 5 あるいて (く → いて), 6 ぬいで (ぐ → いで), 7 だして (す → して).",
            "**[行]{い}く (go)** is the only common verb ending in く that does not follow the く → いて rule. Its て-form is [行]{い}って, and its past form is [行]{い}った. Every other common く verb is regular: [書]{か}いて, [聞]{き}いて, [歩]{ある}いて (walk), [働]{はたら}いて (work).",
            "**ある (there is; to have)** is regular in the て-form: あって. Its only irregular form is its plain negative, which you meet later in this unit with the other plain forms."
          ]
        },
        {
          h:"Godan verbs in disguise",
          body:[
            "**Godan verbs in disguise.** Some godan verbs end in -iru or -eru, so they look like ichidan verbs. Their て-form ends in って, not just て:",
            {
              table:[
                ["Verb", "ます-form → て-form"],
                ["[帰]{かえ}る (go home)", "[帰]{かえ}ります → [帰]{かえ}って"],
                ["[入]{はい}る (enter)", "[入]{はい}ります → [入]{はい}って"],
                ["[走]{はし}る (run)", "[走]{はし}ります → [走]{はし}って"],
                ["[知]{し}る (come to know)", "[知]{し}ります → [知]{し}って"],
                ["[切]{き}る (cut)", "[切]{き}ります → [切]{き}って"]
              ]
            }
          ]
        },
        {
          h:"The ます-form tells you the group",
          body:[
            {
              key:"The ます-form tells you the group. Put the dictionary form and the ます-form side by side. If る has simply been swapped for ます (たべる → たべます), the verb is ichidan and the て-form ends in て. If る has turned into り (かえる → かえります), the verb is godan and the て-form ends in って."
            },
            "Pairs such as [着]{き}る (wear: [着]{き}ます, [着]{き}て) and [切]{き}る (cut: [切]{き}ります, [切]{き}って) are both read きる in the dictionary form, but they belong to different groups. The ます-form tells them apart.",
            {
              warn:"You can’t always tell the group from the dictionary form alone. When you learn a new verb that ends in -iru or -eru, learn its ます-form with it. A dictionary such as [Jisho.org](https://jisho.org/word/%E8%A1%8C%E3%81%8F) labels each verb’s group. For [行]{い}く it says “Godan verb - Iku/Yuku special class”. It also has a “Show inflections” button that lists the forms."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Look at each ます-form and decide the group. Then write the て-form in hiragana:",
            {
              ol:[
                "[借]{か}りる ([借]{か}ります, borrow)",
                "しゃべる (しゃべります, chat)",
                "[降]{お}りる ([降]{お}ります, get off a bus or train)",
                "[行]{い}く ([行]{い}きます, go)",
                "[始]{はじ}める ([始]{はじ}めます, begin)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answer to Your turn 3.** 1 かりて: [借]{か}りる → [借]{か}ります. る is simply swapped for ます, so it is ichidan. 2 しゃべって: る has turned into り, so it is godan, and る → って. 3 おりて: ichidan, like [借]{か}りる. 4 いって: the exception. 5 はじめて: ichidan. If you mixed up 1 and 2, compare their ます-forms again. That is the check that tells them apart."
          ]
        },
        {
          h:"The mistakes to watch for",
          body:[
            {
              table:[
                ["Mistake and fix", "Why"],
                ["✗ [書]{か}って\n✓ [書]{か}いて", "く → いて. Only [行]{い}く is an exception."],
                ["✗ [行]{い}いて\n✓ [行]{い}って", "[行]{い}く is the exception: [行]{い}って."],
                ["✗ [帰]{かえ}て\n✓ [帰]{かえ}って", "[帰]{かえ}る is godan ([帰]{かえ}ります), so る → って."],
                ["✗ [泳]{およ}いて\n✓ [泳]{およ}いで", "ぐ → いで: the voiced ぐ gives で."],
                ["✗ [飲]{の}んて\n✓ [飲]{の}んで", "む・ぶ・ぬ always give で."],
                ["✗ [話]{はな}いて\n✓ [話]{はな}して", "す → して."],
                ["✗ [来]{き}て read as くて\n✓ [来]{き}て read as きて", "The reading of [来]{く}る changes to き."]
              ]
            },
            "Most mistakes come from using a real rule on the wrong verb. When you are unsure, ask two questions in order: which group is this verb in (check the ます-form), and what is its last kana?"
          ]
        },
        {
          h:"Practice little and often",
          body:[
            "The て-form is the first big challenge in Japanese grammar, and almost everyone mixes up the rows at first. That is normal. Forgetting and relearning is how memory works; short, spaced review fixes it far better than one long session."
          ]
        },
        {
          h:"Four ways to practice",
          body:[
            {
              list:[
                "Say the chant once a day for a week.",
                "Each time you learn a new verb, say its dictionary form, ます-form and て-form together: [買]{か}う, [買]{か}います, [買]{か}って.",
                "Check forms in a dictionary that lists them. Jisho.org has a “Show inflections” button on verb entries, and the [Online Japanese Accent Dictionary (OJAD)](https://www.gavo.t.u-tokyo.ac.jp/ojad/eng/pages/home), hosted by the University of Tokyo, lists 12 conjugated forms of each verb and adjective (about 3,500 words), with recorded audio for each form. You can use both without an account.",
                "When you read Japanese, notice the て-forms. Work backwards to the dictionary form: [読]{よ}んで could come from a verb ending in む, ぶ or ぬ, and with the kanji [読]{よ}, only [読]{よ}む exists. (Written in kana, よんで could also be [呼]{よ}んで, from [呼]{よ}ぶ, call: the kanji or the context tells you which.)"
              ]
            },
            "The full reference, with notes for later levels, is in {{te-form}}."
          ]
        },
        {h:"Key terms", body:[{terms:["te-form", "onbin"]}]}
      ],
      try:[
        {
          id:"e3u3-l1-x1",
          after:7,
          type:"mcq",
          q:"[飲]{の}む (drink) is a godan verb. What is its て-form?",
          options:[
            {t:"[飲]{の}んで", ok:true, why:"[飲]{の}む ends in む. Godan verbs that end in む, ぶ or ぬ always change to んで."},
            {t:"[飲]{の}みて", why:"You added て to the ます stem ([飲]{の}み). Godan verbs don’t do that anymore, because the sound has changed to んで."},
            {t:"[飲]{の}って", why:"Verbs that end in う, つ or る take って. [飲]{の}む ends in む, so it takes んで."},
            {t:"[飲]{の}んて", why:"After ん you need a voiced で, not て. Verbs in む, ぶ and ぬ all take んで."}
          ]
        },
        {
          id:"e3u3-l1-x10",
          after:7,
          type:"type",
          q:"Type the て-form of [泳]{およ}ぐ (swim), in hiragana.",
          answer:"およいで",
          wrongs:[
            {v:"およいて", why:"ぐ is a voiced sound, so the ending is voiced too: ぐ → いで."},
            {v:"およんで", why:"Verbs that end in む, ぶ and ぬ take んで. Verbs that end in ぐ take いで."}
          ],
          why:"[泳]{およ}ぐ ends in ぐ, and verbs like that change to いで: およいで.",
          accept:["泳いで"],
          hint2:"Look at the last kana: ぐ. Which て-form ending goes with it?",
          book:"Write the て-form of 泳ぐ (およぐ, swim) in hiragana."
        },
        {
          id:"e3u3-l1-x8",
          after:7,
          type:"type",
          q:"Type the て-form of [書]{か}く (write). Type it in hiragana (romaji works too: it turns into kana as you type).",
          answer:"かいて",
          wrongs:[
            {v:"かって", why:"Verbs ending in く change to いて. Only [行]{い}く has って."},
            {v:"かきて", why:"You added て to the ます stem, which is the old form. In godan verbs the sound has become smoother: く → いて."}
          ],
          why:"[書]{か}く ends in く, so its ending changes to いて: かいて.",
          accept:["書いて"],
          hint2:"The last kana is く. Which ending does the く row give?",
          book:"Write the て-form of 書く (かく, write) in hiragana."
        },
        {
          id:"e3u3-l1-x11",
          after:7,
          type:"mcq",
          say:"かいて",
          q:"Listen to a verb in its て-form. Which verb does it come from?",
          options:[
            {t:"[書]{か}く (write)", ok:true, why:"You heard かいて ([書]{か}いて). Verbs ending in く give いて, so かいて comes from [書]{か}く."},
            {t:"[買]{か}う (buy)", why:"[買]{か}う ends in う, so its て-form is かって, with a small っ. You heard かいて."},
            {t:"[聞]{き}く (listen)", why:"[聞]{き}く does end in く, but its て-form starts with き: きいて. You heard かいて."},
            {t:"[来]{く}る (come)", why:"[来]{く}る is irregular, and its て-form is きて. You heard かいて."}
          ],
          book:"In the app you hear a て-form: かいて. Which verb does it come from: 書く, 買う, 聞く or 来る?"
        },
        {
          id:"e3u3-l1-x2",
          after:11,
          type:"sort",
          q:"Sort these godan verbs by the ending of their て-form.",
          buckets:["～って", "～んで", "～いて / ～いで", "～して"],
          items:[
            {t:"[待]{ま}つ (wait)", b:0, why:"[待]{ま}つ ends in つ, which changes to って: [待]{ま}って."},
            {t:"[帰]{かえ}る (go home)", b:0, why:"The ます-form [帰]{かえ}ります shows that this is a godan verb, so る changes to って: [帰]{かえ}って."},
            {t:"[行]{い}く (go)", b:0, why:"[行]{い}く is the exception among く verbs. You say [行]{い}って, not [行]{い}いて."},
            {t:"[読]{よ}む (read)", b:1, why:"[読]{よ}む ends in む, which changes to んで: [読]{よ}んで."},
            {t:"[遊]{あそ}ぶ (play)", b:1, why:"[遊]{あそ}ぶ ends in ぶ, and that changes to んで: [遊]{あそ}んで."},
            {t:"[書]{か}く (write)", b:2, why:"The く in [書]{か}く changes to いて: [書]{か}いて."},
            {t:"[泳]{およ}ぐ (swim)", b:2, why:"The ぐ in [泳]{およ}ぐ changes to いで, with a voiced で: [泳]{およ}いで."},
            {t:"[話]{はな}す (speak)", b:3, why:"Verbs that end in す change to して, so you say [話]{はな}して."}
          ]
        },
        {
          id:"e3u3-l1-x3",
          after:11,
          type:"match",
          q:"Match each verb to its て-form, written in hiragana.",
          pairs:[
            ["[着]{き}る (wear)", "きて", "[着]{き}る is an ichidan verb ([着]{き}ます), so you drop る and add て."],
            ["[切]{き}る (cut)", "きって", "[切]{き}る is a godan verb ([切]{き}ります), so る changes to って. Its dictionary form sounds like [着]{き}る, but the two verbs are in different groups."],
            ["[聞]{き}く (listen)", "きいて", "[聞]{き}く ends in く, which changes to いて."],
            ["[行]{い}く (go)", "いって", "[行]{い}く is the one exception among the く verbs: it takes って."],
            ["[死]{し}ぬ (die)", "しんで", "[死]{し}ぬ ends in ぬ, which changes to んで, just like む and ぶ."]
          ]
        },
        {
          id:"e3u3-l1-x9",
          after:11,
          type:"type",
          q:"Type the て-form of [行]{い}く (go).",
          answer:"いって",
          wrongs:[
            {v:"いいて", why:"[行]{い}く is the one exception to the く → いて rule. Its て-form is いって."},
            {v:"いきて", why:"You added て to the ます stem, but godan verbs change their sound. [行]{い}く is also the exception among く verbs: いって."}
          ],
          why:"[行]{い}く is the only common く verb that doesn’t follow く → いて. Its て-form is いって, and its past is いった.",
          accept:["行って"],
          hint2:"[行]{い}く is the one common exception among verbs that end in く.",
          book:"Write the て-form of 行く (いく, go) in hiragana."
        },
        {
          id:"e3u3-l1-x5",
          after:11,
          type:"order",
          q:"Put the steps for finding the て-form of [帰]{かえ}る (go home) in order.",
          items:[
            {t:"Find the ます-form: [帰]{かえ}ります.", why:"Start with the ます-form, because it tells you the group."},
            {t:"る has turned into り, so [帰]{かえ}る is a godan verb, not an ichidan verb.", why:"Once you have the ます-form, you can use it to decide the group."},
            {
              t:"Because it is godan, apply the godan rule for its last kana, る.",
              why:"These ending rules are only for godan verbs, so you need to know the group from the step before."
            },
            {t:"The う・つ・る row gives って: [帰]{かえ}って.", why:"When you’ve found the right row, you can apply its rule. That’s the last step."}
          ]
        },
        {
          id:"e3u3-l1-x12",
          after:11,
          type:"type",
          say:"待つ",
          q:"Listen to a verb in its dictionary form. Type its て-form.",
          answer:"まって",
          accept:["待って"],
          hint2:"The verb ends in つ. Which row of the godan table has つ?",
          wrongs:[
            {v:"まちて", why:"You added て to the ます stem ([待]{ま}ち). Godan verbs change their sound: つ → って."},
            {v:"まつて", why:"You can’t just add て to the dictionary form. The つ changes to って: まって."},
            {v:"まんで", why:"Verbs that end in む, ぶ and ぬ take んで. You heard まつ, which ends in つ: まって."}
          ],
          why:"You heard [待]{ま}つ (wait). It ends in つ, and verbs in う, つ and る take って: [待]{ま}って.",
          book:"In the app you hear a verb: まつ (待つ, wait). Write its て-form in hiragana."
        },
        {
          id:"e3u3-l1-x4",
          after:12,
          type:"spot",
          q:"Rodrigo wrote these て-forms in his notebook. Tap each one that is **wrong**.",
          ask:"is wrong",
          parts:[
            {t:"[会]{あ}う → [会]{あ}って", flag:false, why:"Rodrigo got this one right, because う changes to って."},
            "\n",
            {t:"[書]{か}く → [書]{か}って", flag:true, why:"The く should change to いて: [書]{か}いて. [行]{い}く is the only く verb here that takes って."},
            "\n",
            {t:"[起]{お}きる → [起]{お}きて", flag:false, why:"This form is right. [起]{お}きる is an ichidan verb ([起]{お}きます), so you drop る and add て."},
            "\n",
            {t:"[入]{はい}る → [入]{はい}て", flag:true, why:"[入]{はい}る is a godan verb ([入]{はい}ります), so る changes to って: [入]{はい}って."},
            "\n",
            {t:"[呼]{よ}ぶ → [呼]{よ}んで", flag:false, why:"This one is fine, because ぶ changes to んで. ([呼]{よ}ぶ means “call”.)"},
            "\n",
            {t:"[急]{いそ}ぐ → [急]{いそ}いて", flag:true, why:"The ぐ changes to いで, with a voiced で: [急]{いそ}いで."},
            "\n",
            {t:"[来]{く}る → [来]{き}て", flag:false, why:"There’s no mistake here. [来]{く}る is irregular and becomes [来]{き}て, which you read きて."},
            "\n",
            {t:"[貸]{か}す → [貸]{か}して", flag:false, why:"Rodrigo is right here too: す changes to して."}
          ]
        }
      ],
      apply:{
        intro:"Short, regular practice beats one long session. Keep these notes for yourself.",
        tasks:[
          {
            t:"Make a て-form card set of 15 verbs",
            how:[
              "List 15 verbs you know or want to know: at least one from each godan row, three ichidan verbs, する, [来]{く}る and [行]{い}く.",
              "For each, write the dictionary form, the ます-form and the て-form. A model card: [買]{か}う・[買]{か}います・[買]{か}って (buy).",
              "Check each card: Is the group right (look at the ます-form)? Does the ending match the row of the last kana? Did you write [行]{い}って, not [行]{い}いて?",
              "Then check the forms in a dictionary that lists them (for example Jisho.org’s “Show inflections” or OJAD), and correct any mistakes.",
              "Review the cards for a short time each day this week. Look first at the ones you got wrong last time."
            ],
            write:"[買]{か}う・[買]{か}います・[買]{か}って …"
          },
          {
            t:"Write the table from memory",
            how:[
              "Say the chant aloud three times: “う・つ・る → って, む・ぶ・ぬ → んで, く → いて, ぐ → いで, す → して”, then “[行]{い}く → [行]{い}って”.",
              "Cover the godan table in this lesson and write it from memory, with one example verb per row.",
              "Check it against the table, and note which rows you mixed up. Try again in two days."
            ],
            write:"What I got wrong from memory…"
          }
        ],
        proof:"A set of 15 verbs with their ます- and て-forms checked in a dictionary, and the godan table written from memory."
      },
      read:[
        {
          book:"taekim",
          where:"Basic Grammar, “Past Tense” (rules by verb ending, and the 行く exception: the て-form follows the same pattern)",
          note:"Tae Kim teaches the past tense first; swap た for て and you have the て-form rules."
        }
      ]
    },
    {
      id:"e3u3-l6",
      title:"Joining with the て-form: and, then, after",
      minutes:50,
      hook:{
        q:"You want to say “I got up and ate breakfast.” Which sentence is correct?",
        options:[
          "[起]{お}きて、[朝]{あさ}ごはんを[食]{た}べました。",
          "[起]{お}きました、[朝]{あさ}ごはんを[食]{た}べました。",
          "[起]{お}きるて、[朝]{あさ}ごはんを[食]{た}べました。",
          "[起]{お}きって、[朝]{あさ}ごはんを[食]{た}べました。"
        ],
        answer:0,
        reveal:"**[起]{お}きて、[朝]{あさ}ごはんを[食]{た}べました。** The て-form [起]{お}きて joins the two actions, and only the last verb, [食]{た}べました, shows that it happened in the past. Putting ました on both verbs and joining them with a comma is a very common first try, but Japanese doesn’t join sentences that way. This lesson shows how the て-form joins actions, descriptions and “after doing”."
      },
      goals:[
        "Join two or three actions in order with the て-form, and let the last verb carry the tense",
        "Join descriptions with くて (い-adjectives) and で (な-adjectives and nouns)",
        "Use ～てから to say “after doing”, and tell it apart from a plain ～て"
      ],
      learn:[
        {
          h:"Joining actions in order",
          body:[
            "The first job of the て-form is joining. Put the て-form of one verb before another, and the sentence describes the actions in order: first this, then that.",
            {
              ex:"[朝]{あさ}[起]{お}きて、シャワーをあびます。\nI get up in the morning and take a shower.\n\n[昨日]{きのう}は[友達]{ともだち}に[会]{あ}って、[映画]{えいが}を[見]{み}ました。\nYesterday I met a friend and watched a movie.\n\n[駅]{えき}まで[歩]{ある}いて、[電車]{でんしゃ}に[乗]{の}りました。\nI walked to the station and got on a train.",
              label:"Joining actions"
            },
            "Only the **last** verb shows tense and politeness. In the second example, ました at the end makes the whole sentence past and polite; [会]{あ}って itself has no tense. So the sentence doesn’t need two past verbs.",
            "You may also see verbs in the ます-form joined with まして, as in very formal speeches. That is a real form, but you don’t need it yet. In everyday Japanese, join actions with the plain て-form and let the last verb carry the politeness."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Join each pair into one sentence with the て-form. Keep the tense of the second verb. Write your sentences in your notes.",
            {ol:["[毎朝]{まいあさ}[起]{お}きます。シャワーをあびます。", "[友達]{ともだち}に[会]{あ}いました。[昼]{ひる}ごはんを[食]{た}べました。", "バスに[乗]{の}ります。[駅]{えき}へ[行]{い}きます。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Joining descriptions: くて and で",
          body:[
            "**Answer to Your turn 1.** 1 [毎朝]{まいあさ}[起]{お}きて、シャワーをあびます。 2 [友達]{ともだち}に[会]{あ}って、[昼]{ひる}ごはんを[食]{た}べました。 3 バスに[乗]{の}って、[駅]{えき}へ[行]{い}きます。 In 2, only [食]{た}べました shows the past; [会]{あ}って has no tense of its own.",
            "Adjectives and nouns have a て-form too, so you can join descriptions:",
            {
              table:[
                ["Word type", "How, with an example"],
                ["い-adjective", "drop い, add くて\n[安]{やす}い → [安]{やす}くて\nこの[店]{みせ}は[安]{やす}くて、おいしいです。\nThis restaurant is cheap and good."],
                ["いい (good)", "irregular: よくて\n[天気]{てんき}がよくて、[暖]{あたた}かいです。\nThe weather is nice and warm."],
                ["な-adjective", "add で\n[静]{しず}か → [静]{しず}かで\n[図書館]{としょかん}は[静]{しず}かで、きれいです。\nThe library is quiet and clean."],
                ["noun", "add で\nチェスカさんはフィリピン[人]{じん}で、[学生]{がくせい}です。\nCheska is Filipino and a student."]
              ]
            }
          ]
        },
        {
          h:"Same direction, or a contrast?",
          body:[
            "Use this joining for two facts that point the same way: both good, or both bad. For a contrast, join with ですが (“but”) instead: この[店]{みせ}は[安]{やす}いですが、おいしくないです (This restaurant is cheap, but the food isn’t good)."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Join each pair of descriptions into one sentence. Write them in your notes.",
            {
              ol:[
                "この[部屋]{へや}は[広]{ひろ}いです。[明]{あか}るいです。",
                "この[町]{まち}は[静]{しず}かです。きれいです。",
                "ミンさんは[韓国人]{かんこくじん}です。[大学生]{だいがくせい}です。",
                "[今日]{きょう}は[天気]{てんき}がいいです。[暖]{あたた}かいです。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"After doing: ～てから",
          body:[
            "**Answer to Your turn 2.** 1 この[部屋]{へや}は[広]{ひろ}くて、[明]{あか}るいです。 2 この[町]{まち}は[静]{しず}かで、きれいです。 3 ミンさんは[韓国人]{かんこくじん}で、[大学生]{だいがくせい}です。 4 [今日]{きょう}は[天気]{てんき}がよくて、[暖]{あたた}かいです。 Did you remember いい → よくて?",
            "One more pattern: ～てから means “after doing”. It stresses that the first action is finished before the second begins.",
            {
              ex:"[宿題]{しゅくだい}をしてから、テレビを[見]{み}ます。\nI watch TV after doing my homework.\n\n[手]{て}を[洗]{あら}ってから、[食]{た}べましょう。\nLet’s wash our hands before we eat. (Literally: after washing our hands, let’s eat.)",
              label:"～てから"
            },
            "Compare the two. ～て、～ simply lists actions in order. ～てから emphasizes the order: first one thing is finished, and only then the next begins. Use ～てから when the order matters, as with washing your hands before eating."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write three sentences about your own day in your notes: two with ～て、～ and one with ～てから. Check that your sentences:",
            {
              list:[
                "use the right て-form for each verb (look at the group and the last kana)",
                "show the tense only at the end (～ます for every day, ～ました for yesterday)",
                "use ～てから for the action that must be finished first"
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answer to Your turn 3** (a model; yours will be different): [毎朝]{まいあさ}[七時]{しちじ}に[起]{お}きて、コーヒーを[飲]{の}みます。 [昨日]{きのう}は[駅]{えき}まで[歩]{ある}いて、[電車]{でんしゃ}に[乗]{の}りました。 [晩]{ばん}ごはんを[食]{た}べてから、[日本語]{にほんご}を[勉強]{べんきょう}します。",
            {
              table:[
                ["Mistake and fix", "Why"],
                [
                  "✗ [図書館]{としょかん}へ[行]{い}きました、[勉強]{べんきょう}しました。\n✓ [図書館]{としょかん}へ[行]{い}って、[勉強]{べんきょう}しました。",
                  "Join with the て-form. Only the last verb carries the tense."
                ],
                ["✗ [静]{しず}かくて、きれいです。\n✓ [静]{しず}かで、きれいです。", "[静]{しず}か is a な-adjective, so it joins with で."],
                ["✗ [安]{やす}いくて、おいしいです。\n✓ [安]{やす}くて、おいしいです。", "い-adjectives drop the final い before くて."],
                ["✗ いくて\n✓ よくて", "いい is irregular: its て-form is よくて."],
                ["✗ [学生]{がくせい}て、\n✓ [学生]{がくせい}で、", "Nouns join with で."]
              ]
            },
            {
              key:"The て-form joins: actions in order (the last verb carries tense and politeness), descriptions with くて or で, and ～てから for “after doing”."
            }
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l1-x7",
          after:2,
          type:"mcq",
          q:"How do you say “Yesterday I went to the library and studied” in one sentence?",
          options:[
            {
              t:"[昨日]{きのう}、[図書館]{としょかん}へ[行]{い}って、[勉強]{べんきょう}しました。",
              ok:true,
              why:"[行]{い}って joins the actions, and ました at the end makes the whole sentence past."
            },
            {
              t:"[昨日]{きのう}、[図書館]{としょかん}へ[行]{い}って、[勉強]{べんきょう}します。",
              why:"します at the end makes the sentence non-past, and that clashes with [昨日]{きのう} (yesterday). The last verb shows the tense."
            },
            {t:"[昨日]{きのう}、[図書館]{としょかん}へ[行]{い}いて、[勉強]{べんきょう}しました。", why:"[行]{い}く is the exception among the く verbs, so you say [行]{い}って, not [行]{い}いて."},
            {t:"[昨日]{きのう}、[図書館]{としょかん}へ[行]{い}くて、[勉強]{べんきょう}しました。", why:"You can’t just add て to the dictionary form. [行]{い}く becomes [行]{い}って."}
          ]
        },
        {
          id:"e3u3-l6-x1",
          after:2,
          type:"type",
          q:"Fill the gap with the て-form of [帰]{かえ}る (go home): 「[家]{いえ}に＿＿、[晩]{ばん}ごはんを[食]{た}べました。」 (“I went home and ate dinner.”)",
          answer:"かえって",
          accept:["帰って"],
          hint2:"Look at the ます-form: [帰]{かえ}ります. Which group is the verb in?",
          wrongs:[
            {v:"かえて", why:"You used the ichidan pattern. [帰]{かえ}る is a godan verb ([帰]{かえ}ります), so る changes to って."},
            {v:"かえりて", why:"You added て to the ます stem. Godan verbs change their sound instead: る → って."},
            {v:"かえりました", why:"The first verb doesn’t carry the tense. Use the て-form and let [食]{た}べました at the end show the past."}
          ],
          why:"[帰]{かえ}る looks like an ichidan verb, but it’s godan ([帰]{かえ}ります), so る changes to って: [家]{いえ}に[帰]{かえ}って、[晩]{ばん}ごはんを[食]{た}べました。",
          book:"Fill the gap with the て-form of 帰る (かえる, go home): 家に＿＿、晩ごはんを食べました。"
        },
        {
          id:"e3u3-l1-x6",
          after:5,
          type:"mcq",
          q:"Join two facts about Yến’s room in one sentence: it is quiet ([静]{しず}か, a な-adjective) and bright ([明]{あか}るい).",
          options:[
            {t:"イエンさんの[部屋]{へや}は[静]{しず}かで、[明]{あか}るいです。", ok:true, why:"[静]{しず}か is a な-adjective. You join な-adjectives (and nouns) to the next part with で."},
            {t:"イエンさんの[部屋]{へや}は[静]{しず}かくて、[明]{あか}るいです。", why:"い-adjectives take くて. [静]{しず}か is a な-adjective, so it takes で."},
            {t:"イエンさんの[部屋]{へや}は[静]{しず}かです、[明]{あか}るいです。", why:"You can’t use です in the middle of a sentence to mean “and”. Join the two parts with the て-form, [静]{しず}かで."},
            {t:"イエンさんの[部屋]{へや}は[静]{しず}かて、[明]{あか}るいです。", why:"The form [静]{しず}かて doesn’t exist, because な-adjectives and nouns take で."}
          ]
        },
        {
          id:"e3u3-l6-x2",
          after:5,
          type:"type",
          q:"Fill the gap with the て-form of [安]{やす}い (cheap): 「この[店]{みせ}は＿＿、おいしいです。」",
          answer:"やすくて",
          accept:["安くて"],
          hint2:"[安]{やす}い is an い-adjective. Drop the final い and add…",
          wrongs:[
            {v:"やすいくて", why:"You need to drop the final い before you add the ending: [安]{やす} + くて."},
            {v:"やすいで", why:"な-adjectives and nouns take で. [安]{やす}い is an い-adjective, so it takes くて."},
            {v:"やすくで", why:"The ending of い-adjectives is くて, with a plain て instead of で."}
          ],
          why:"い-adjectives join with くて: [安]{やす}い → [安]{やす}くて. この[店]{みせ}は[安]{やす}くて、おいしいです means “This restaurant is cheap and good.”",
          book:"Fill the gap with the て-form of 安い (やすい, cheap): この店は＿＿、おいしいです。"
        },
        {
          id:"e3u3-l6-x3",
          after:5,
          type:"type",
          q:"[元気]{げんき} (healthy, full of energy) is a な-adjective. Type the missing kana: 「[祖母]{そぼ}は[元気]{げんき}＿、よく[歩]{ある}きます。」 (“My grandmother is healthy and walks a lot.”)",
          answer:"で",
          wrongs:[
            {v:"くて", why:"い-adjectives take くて. [元気]{げんき} is a な-adjective, so it joins with で."},
            {v:"て", why:"な-adjectives and nouns join with で, not て."},
            {v:"だ", why:"だ ends a plain sentence. To join two facts, use で."}
          ],
          why:"[元気]{げんき} is a な-adjective, so you join it to the next part with で: [祖母]{そぼ}は[元気]{げんき}で、よく[歩]{ある}きます。",
          book:"元気 (げんき, healthy) is a な-adjective. Fill the gap: 祖母は元気＿、よく歩きます。"
        },
        {
          id:"e3u3-l6-x4",
          after:5,
          type:"mcq",
          say:"この部屋は広くて、明るいです。",
          q:"Listen to Min describing her new room. What is it like?",
          options:[
            {
              t:"Large and bright",
              ok:true,
              why:"You heard: この[部屋]{へや}は[広]{ひろ}くて、[明]{あか}るいです。 [広]{ひろ}くて is the て-form of [広]{ひろ}い (large, spacious), joined to [明]{あか}るい (bright)."
            },
            {t:"Large but dark", why:"Min said [明]{あか}るい, which means “bright”. くて joins two facts that point the same way."},
            {t:"Small and bright", why:"[広]{ひろ}い means large or spacious. “Small” would be [狭]{せま}い."},
            {t:"Quiet and clean", why:"A quiet and clean room would be [静]{しず}かで、きれいです. Min said [広]{ひろ}くて、[明]{あか}るいです."}
          ],
          book:"In the app you hear: この部屋は広くて、明るいです。 What is the room like?"
        },
        {
          id:"e3u3-l6-x5",
          after:7,
          type:"mcq",
          say:"シャワーをあびてから、朝ごはんを食べます。",
          q:"Listen to Kaito describing his morning. What does he do first?",
          options:[
            {
              t:"He takes a shower.",
              ok:true,
              why:"You heard: シャワーをあびてから、[朝]{あさ}ごはんを[食]{た}べます。 ～てから means “after doing”, so the shower comes first and breakfast comes after it."
            },
            {t:"He eats breakfast.", why:"Kaito eats breakfast after the shower. The action before てから is the one that he finishes first."},
            {t:"He does both at the same time.", why:"～てから puts the actions in order, so Kaito has his shower first and then his breakfast."},
            {t:"He skips breakfast.", why:"Kaito does eat breakfast: [朝]{あさ}ごはんを[食]{た}べます. He eats it after his shower."}
          ],
          book:"In the app you hear: シャワーをあびてから、朝ごはんを食べます。 What does Kaito do first?"
        },
        {
          id:"e3u3-l6-x6",
          after:7,
          type:"order",
          q:"Put the parts in order to say “I went to the station and then bought a ticket.”",
          items:[
            {t:"[駅]{えき}へ", why:"The place comes first, with へ."},
            {t:"[行]{い}って、", why:"The first action comes next, in the て-form. Remember that it’s [行]{い}って, not [行]{い}いて."},
            {t:"きっぷを", why:"Then comes the object of the second verb, with を."},
            {t:"[買]{か}いました。", why:"The last verb shows the tense of the whole sentence, and ました makes it past."}
          ]
        },
        {
          id:"e3u3-l6-x7",
          after:7,
          type:"spot",
          q:"Toby wrote about his weekend. Tap each part with a **grammar mistake**.",
          ask:"has a grammar mistake",
          parts:[
            {t:"[土曜日]{どようび}は[公園]{こうえん}へ[行]{い}って、", flag:false, why:"This part is fine, because [行]{い}って joins the two actions."},
            {t:"テニスをしました、", flag:true, why:"です and ます forms can’t join two parts like this. Use the て-form, テニスをして、, and let the last verb show the past."},
            {t:"[友達]{ともだち}と[昼]{ひる}ごはんを[食]{た}べました。", flag:false, why:"Toby got this right: the last verb is past and polite."},
            "\n",
            {t:"その[店]{みせ}は[安]{やす}くて、", flag:false, why:"There’s no mistake here. [安]{やす}い is an い-adjective, so it becomes [安]{やす}くて."},
            {t:"[静]{しず}かくて、", flag:true, why:"[静]{しず}か is a な-adjective, so it can’t take くて. It joins with で: [静]{しず}かで."},
            {t:"よかったです。", flag:false, why:"This part is right, because the past of いい is よかった."}
          ]
        }
      ],
      apply:{
        intro:"Describe your own days and places with the て-form. Keep these notes for yourself.",
        tasks:[
          {
            t:"Describe your morning in one sentence chain",
            how:[
              "Think of three things you do every morning, in order.",
              "Join them with て-forms and end with a ます verb. A model: [起]{お}きて、[顔]{かお}を[洗]{あら}って、コーヒーを[飲]{の}みます。",
              "Write a second chain about yesterday, ending in ました.",
              "Check yours. Every verb before the last one is in the て-form, and only the last verb shows the tense. Each て-form follows its row (look at the ます-form for the group)."
            ],
            write:"Every morning… Yesterday…"
          },
          {
            t:"Describe two places with くて and で",
            how:[
              "Choose two places you know: your room, a café, a park, your town.",
              "Write one sentence for each that joins two descriptions. A model: [駅]{えき}の[近]{ちか}くのカフェは[静]{しず}かで、コーヒーがおいしいです。",
              "Check yours. い-adjectives drop い and add くて (いい becomes よくて). な-adjectives and nouns add で. The two facts point the same way."
            ],
            write:"Place 1… Place 2…"
          }
        ],
        proof:"Two て-form sentence chains about your mornings, and two sentences that join descriptions of places you know."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Compound Sentences”, section “Expressing a sequence of verbs with the te-form”",
          note:"Joining actions with the て-form; the last verb carries the tense."
        }
      ]
    },
    {
      id:"e3u3-l2",
      title:"Requests, permission and rules: ～てください, ～てもいいですか, ～てはいけません",
      minutes:55,
      hook:{
        q:"You want a salesclerk to wait a moment. Which is correct?",
        options:["ちょっと[待]{ま}ってください。", "ちょっと[待]{ま}つください。", "ちょっと[待]{ま}ちてください。", "ちょっと[待]{ま}ってもいいです。"],
        answer:0,
        reveal:"**ちょっと[待]{ま}ってください。** ください goes after the て-form, [待]{ま}って, to make a polite request: “Please wait a moment.” The dictionary form ([待]{ま}つ) and the ます stem ([待]{ま}ち) can’t join ください. [待]{ま}ってもいいです means “you may wait”, which is permission, not a request. This lesson builds three patterns on the て-form: please do, may I, and must not."
      },
      goals:[
        "Ask someone to do something with ～てください, and know when to soften it",
        "Ask for and give permission with ～てもいいですか and ～てもいいです",
        "State rules with ～てはいけません, and refuse a request politely"
      ],
      learn:[
        {
          h:"Asking someone to do something: ～てください",
          body:[
            {lead:"Put ください after a て-form and you have a polite request: “please do…”. It is one of the most useful patterns in Japanese."},
            {
              ex:"ちょっと[待]{ま}ってください。\nPlease wait a moment.\n\nここに[名前]{なまえ}を[書]{か}いてください。\nPlease write your name here.\n\nもう[一度]{いちど}[言]{い}ってください。\nPlease say it once more.\n\nゆっくり[話]{はな}してください。\nPlease speak slowly.",
              label:"～てください"
            },
            "[言]{い}う (say) ends in う, so its て-form is [言]{い}って. It sounds just like [行]{い}って, but the kanji and the meaning are different."
          ]
        },
        {
          h:"ください with a noun, and with a て-form",
          body:[
            "You have probably met ください with a noun already: [水]{みず}をください (Water, please). With a noun, ください means “please give me”. With a て-form, it means “please do”. Compare [本]{ほん}をください (Please give me the book) with [本]{ほん}を[読]{よ}んでください (Please read the book).",
            "～てください is polite, but it is still a request or an instruction. Teachers use it with students, stores use it on signs, and you can use it with friends, strangers and staff. When you ask a favor of a teacher or a boss, Japanese speakers often soften it, for example to ～てくださいませんか (“would you please…?”). You will meet more of these softer forms at N4. The glossary entry [[kudasai]] sums up the pattern."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Make a polite request with ～てください for each one. Write it in your notes.",
            {
              ol:[
                "Please come in. ([入]{はい}る, [入]{はい}ります)",
                "Please show me. ([見]{み}せる, [見]{み}せます)",
                "Please call a taxi. (タクシーを[呼]{よ}ぶ)",
                "Please turn right. ([右]{みぎ}に[曲]{ま}がる, [曲]{ま}がります)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Asking permission: ～てもいいですか",
          body:[
            "**Answer to Your turn 1.** 1 [入]{はい}ってください。 2 [見]{み}せてください。 3 タクシーを[呼]{よ}んでください。 4 [右]{みぎ}に[曲]{ま}がってください。 [入]{はい}る and [曲]{ま}がる are godan ([入]{はい}ります, [曲]{ま}がります), so る → って. [見]{み}せる is ichidan, so it is just [見]{み}せて.",
            "～てもいいです means “it’s all right to…” or “you may…”. Add か, and you are asking for permission: “May I…?”",
            {
              ex:"[窓]{まど}を[開]{あ}けてもいいですか。\nMay I open the window?\n\nここに[座]{すわ}ってもいいですか。\nMay I sit here?\n\n[写真]{しゃしん}をとってもいいですか。\nMay I take a photo?\n\nこのペンを[使]{つか}ってもいいですよ。\nYou can use this pen. (よ adds a friendly “go ahead”.)",
              label:"～てもいいです(か)"
            },
            "These are the usual answers:",
            {
              table:[
                ["Answer", "Meaning, and when"],
                ["はい、どうぞ。", "Yes, go ahead. Very common and friendly."],
                ["はい、いいですよ。", "Yes, that’s fine. Common and friendly."],
                ["すみません、ちょっと…。", "Sorry, that’s a bit… (no) The usual polite way to refuse. The sentence is left unfinished on purpose."],
                ["いいえ、～てはいけません。", "No, you must not. Strong. It sounds like a rule or a scolding."]
              ]
            },
            {
              tip:"Japanese speakers often refuse indirectly. An unfinished ちょっと… with an apologetic tone is a clear “no”, and it is kinder than saying いいえ outright. When you hear it, don’t ask again."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Ask permission with ～てもいいですか. Then write a friendly yes and a polite no for the last one.",
            {ol:["May I use this pen? ([使]{つか}う)", "May I go home early? ([早]{はや}く[帰]{かえ}る)", "May I drink some water? ([水]{みず}を[飲]{の}む)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Rules: ～てはいけません",
          body:[
            "**Answer to Your turn 2.** 1 このペンを[使]{つか}ってもいいですか。 2 [早]{はや}く[帰]{かえ}ってもいいですか。 3 [水]{みず}を[飲]{の}んでもいいですか。 Yes: はい、どうぞ。 or はい、いいですよ。 Polite no: すみません、ちょっと…。",
            "～てはいけません means “you must not”. It states a rule or a firm prohibition. You see it in rules for schools, pools, museums and workplaces, and parents use it with children.",
            {
              ex:"ここでたばこを[吸]{す}ってはいけません。\nYou must not smoke here.\n\n[図書館]{としょかん}で[食]{た}べてはいけません。\nYou must not eat in the library.\n\nプールで[走]{はし}ってはいけません。\nNo running at the pool.",
              label:"～てはいけません"
            }
          ]
        },
        {
          h:"How to say it, and when to use it",
          body:[
            "The は in ～ては is the particle は, so it is pronounced わ: てはいけません sounds like “te wa ikemasen”. After a て-form that ends in で, it is ～ではいけません, pronounced “de wa”: [飲]{の}んではいけません (you must not drink).",
            "Because it sounds firm, don’t use ～てはいけません to refuse a friend’s polite request. If a friend asks [写真]{しゃしん}をとってもいいですか and you would rather not, すみません、ちょっと… is much softer. Save ～てはいけません for real rules.",
            {
              warn:"In casual speech, ～てはいけない is often shortened to ～ちゃいけない or ～ちゃだめ, and ～ではいけない to ～じゃいけない or ～じゃだめ. These are **casual**: you will hear them between friends and from parents to children, but use the full form in polite speech. Unit 5 covers casual speech."
            },
            "The three patterns side by side, with one verb:",
            {
              table:[
                ["Pattern", "Example"],
                ["～てください\nplease do", "[入]{はい}ってください。\nPlease come in."],
                ["～てもいいですか\nmay I?", "[入]{はい}ってもいいですか。\nMay I come in?"],
                ["～てはいけません\nyou must not", "[入]{はい}ってはいけません。\nYou must not go in."]
              ]
            },
            "Later in this unit, the lesson on ～たい and から adds a fourth: ～ないでください, “please don’t”. The reference page {{requests-and-permission}} collects all of them."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write three rules for a place you know (a library, a gym, your home) with ～てはいけません, and one instruction with ～てください. Check that:",
            {
              list:[
                "each verb is in the て-form (look at the ます-form for the group)",
                "you wrote ～ではいけません after a て-form that ends in で",
                "the rules are real rules, not refusals of a friend’s request"
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answer to Your turn 3** (a model, for a library): [図書館]{としょかん}で[食]{た}べてはいけません。 [大]{おお}きい[声]{こえ}で[話]{はな}してはいけません。 ジュースを[飲]{の}んではいけません。 [静]{しず}かにしてください。 ([静]{しず}かにする means “be quiet”.)"
          ]
        },
        {
          h:"The mistakes to watch for",
          body:[
            {
              table:[
                ["Mistake and fix", "Why"],
                ["✗ [水]{みず}を[飲]{の}むてください。\n✓ [水]{みず}を[飲]{の}んでください。", "ください follows the て-form, not the dictionary form."],
                ["✗ [写真]{しゃしん}を[見]{み}ってもいいですか。\n✓ [写真]{しゃしん}を[見]{み}てもいいですか。", "[見]{み}る is ichidan ([見]{み}ます): drop る, add て."],
                ["✗ ここに[座]{すわ}てもいいですか。\n✓ ここに[座]{すわ}ってもいいですか。", "[座]{すわ}る is godan ([座]{すわ}ります): る → って."],
                ["✗ [飲]{の}んてはいけません。\n✓ [飲]{の}んではいけません。", "After んで, the pattern is ～ではいけません."],
                [
                  "✗ (to a friend) いいえ、[使]{つか}ってはいけません。\n✓ すみません、ちょっと…。",
                  "Correct grammar, but too harsh for refusing a friend. Keep ～てはいけません for real rules."
                ]
              ]
            },
            {key:"～てください asks someone to do something, ～てもいいですか asks permission, and ～てはいけません states a rule. All three are built on the て-form."}
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l2-x8",
          after:3,
          type:"type",
          q:"In a store, Rodrigo can’t follow the assistant. Type the missing form of [話]{はな}す (speak): 「すみません、ゆっくり＿＿ください。」 (“Excuse me, please speak slowly.”)",
          answer:"はなして",
          wrongs:[
            {v:"はなす", why:"You need the て-form before ください. The dictionary form can’t go there."},
            {v:"はないて", why:"Verbs ending in す change to して, not いて: [話]{はな}して."}
          ],
          why:"You make a polite request with ～てください. [話]{はな}す ends in す, which changes to して: ゆっくり[話]{はな}してください.",
          accept:["話して"],
          hint2:"[話]{はな}す ends in す. Which ending does the す row give?",
          book:"Fill the gap with the form of 話す (はなす, speak) that comes before ください: すみません、ゆっくり＿＿ください。"
        },
        {
          id:"e3u3-l2-x1",
          after:5,
          type:"mcq",
          q:"On a busy train, there is one empty seat next to a woman. You want to ask her whether you may sit there. What do you say?",
          options:[
            {t:"ここに[座]{すわ}ってもいいですか。", ok:true, why:"～てもいいですか asks for permission: “May I sit here?”"},
            {t:"ここに[座]{すわ}ってください。", why:"With this sentence you ask **her** to sit here (“Please sit here”). You don’t ask for permission for yourself."},
            {t:"ここに[座]{すわ}ってはいけません。", why:"This sentence means “You must not sit here”. It states a rule and doesn’t ask anything."},
            {t:"ここに[座]{すわ}っています。", why:"This sentence means “I am sitting here” (or “someone is sitting here”), so you aren’t asking for anything."}
          ]
        },
        {
          id:"e3u3-l2-x9",
          after:5,
          type:"type",
          q:"The kitchen is hot. Yến asks Fumiko for permission. Type the missing form of [開]{あ}ける (open): 「[窓]{まど}を＿＿もいいですか。」 (“May I open the window?”)",
          answer:"あけて",
          wrongs:[
            {v:"あけって", why:"[開]{あ}ける is an ichidan verb ([開]{あ}けます), so you just drop る and add て. Only godan verbs take って."},
            {v:"あける", why:"You need the て-form before もいいですか: [開]{あ}けてもいいですか."}
          ],
          why:"[開]{あ}ける is ichidan, so its て-form is [開]{あ}けて. ～てもいいですか asks for permission.",
          accept:["開けて"],
          hint2:"Look at the ます-form, [開]{あ}けます. Is it ichidan or godan?",
          book:"Fill the gap with the form of 開ける (あける, open) that comes before もいいですか: 窓を＿＿もいいですか。"
        },
        {
          id:"e3u3-l2-x7",
          after:5,
          type:"mcq",
          q:"Your neighbor asks: ここに[自転車]{じてんしゃ}を[止]{と}めてもいいですか。 ([止]{と}める: park, stop.) There is no rule against it, but you would rather they didn’t. What is the most natural polite reply?",
          options:[
            {t:"すみません、ちょっと…。", ok:true, why:"This is the usual soft way to refuse. You apologize, and your neighbor understands without hearing a direct “no”."},
            {
              t:"いいえ、[止]{と}めてはいけません。",
              why:"The grammar is correct, but you sound as if you’re announcing a rule or telling someone off. That’s too harsh when a neighbor asks politely."
            },
            {t:"はい、どうぞ。", why:"This reply means “Yes, go ahead”, which is the opposite of what you want."},
            {t:"[止]{と}めてください。", why:"With this reply you ask your neighbor to park there."}
          ]
        },
        {
          id:"e3u3-l2-x11",
          after:5,
          type:"mcq",
          say:"この椅子に座ってもいいですか。",
          q:"Listen to the woman in a waiting room. What does she want?",
          options:[
            {
              t:"Permission to sit on the chair",
              ok:true,
              why:"You heard: この[椅子]{いす}に[座]{すわ}ってもいいですか。 ～てもいいですか asks for permission: “May I sit on this chair?”"
            },
            {t:"You to sit on the chair", why:"She would say [座]{すわ}ってください to ask you to sit. She said ～てもいいですか, which asks for permission for herself."},
            {t:"To tell you not to sit there", why:"She would use ～てはいけません for a rule. She asked a question with ～てもいいですか."},
            {t:"To say she is already sitting", why:"“I am sitting” would be [座]{すわ}っています. She asked a question with ～てもいいですか."}
          ],
          book:"In the app you hear: この椅子に座ってもいいですか。 What does the woman want?"
        },
        {
          id:"e3u3-l2-x2",
          after:8,
          type:"sort",
          q:"Which pattern fits each situation?",
          buckets:["～てください (please do)", "～てもいいですか (may I?)", "～てはいけません (must not)"],
          items:[
            {t:"You want a salesclerk to wait a moment.", b:0, why:"You are asking someone else to do something: ちょっと[待]{ま}ってください。"},
            {t:"A teacher tells the class to write their names.", b:0, why:"The teacher is giving other people an instruction: [名前]{なまえ}を[書]{か}いてください。"},
            {t:"You want to know whether you can open the window.", b:1, why:"You are asking permission for yourself: [窓]{まど}を[開]{あ}けてもいいですか。"},
            {t:"You’d like to take a photo of a friend’s cake.", b:1, why:"You want permission for something you’d like to do: [写真]{しゃしん}をとってもいいですか。"},
            {t:"A sign at the pool says running is not allowed.", b:2, why:"The sign states a rule: プールで[走]{はし}ってはいけません。"},
            {t:"A library rule says no eating.", b:2, why:"The library doesn’t allow eating, so you need the pattern for rules: [図書館]{としょかん}で[食]{た}べてはいけません。"}
          ]
        },
        {
          id:"e3u3-l2-x12",
          after:8,
          type:"type",
          say:"ここで食べてはいけません。",
          q:"Listen to the rule. What must you not do here? Type the verb in its dictionary form, in hiragana.",
          answer:"たべる",
          accept:["食べる"],
          hint2:"The verb before ～てはいけません is in its て-form. Work back to the dictionary form.",
          wrongs:[
            {v:"たべて", why:"You typed the て-form that you heard. Now go back to the dictionary form: [食]{た}べて comes from [食]{た}べる."},
            {v:"たべます", why:"You typed the ます-form. The dictionary form of this verb ends in る."}
          ],
          why:"You heard: ここで[食]{た}べてはいけません (You must not eat here). [食]{た}べて is the て-form of [食]{た}べる, an ichidan verb.",
          book:"In the app you hear a rule: ここで食べてはいけません。 Write the verb in its dictionary form in hiragana."
        },
        {
          id:"e3u3-l2-x13",
          after:8,
          type:"type",
          q:"A sign at a pool. Fill the gap with the form of [飲]{の}む (drink) that comes before はいけません: 「ここでお[酒]{さけ}を＿＿はいけません。」",
          answer:"のんで",
          accept:["飲んで"],
          hint2:"[飲]{の}む ends in む. The む・ぶ・ぬ row gives…",
          wrongs:[
            {v:"のみて", why:"You added て to the ます stem. The む changes to んで: [飲]{の}んで."},
            {v:"のんて", why:"Verbs in む, ぶ and ぬ take a voiced で: [飲]{の}んで. The rule then reads ～ではいけません."},
            {v:"のむ", why:"はいけません comes after the て-form, not after the dictionary form."}
          ],
          why:"[飲]{の}む becomes [飲]{の}んで, so the sign says ここでお[酒]{さけ}を[飲]{の}んではいけません (You must not drink alcohol here).",
          book:"Fill the gap with the form of 飲む (のむ, drink) that comes before はいけません: ここでお酒を＿＿はいけません。"
        },
        {
          id:"e3u3-l2-x5",
          after:9,
          type:"spot",
          q:"Cheska is helping write the house rules for a children’s class at a community center. Tap each rule that has a **grammar mistake**.",
          ask:"has a grammar mistake",
          parts:[
            {t:"[教室]{きょうしつ}で[食]{た}べてはいけません。", flag:false, why:"This rule is correct, because ～てはいけません states what you must not do."},
            "\n",
            {t:"[大]{おお}きい[声]{こえ}で[話]{はな}さってはいけません。", flag:true, why:"The て-form of [話]{はな}す is [話]{はな}して, so the rule should be [話]{はな}してはいけません."},
            "\n",
            {t:"くつを[脱]{ぬ}いでください。", flag:false, why:"There’s no mistake here. [脱]{ぬ}ぐ (take off) ends in ぐ, which changes to いで: [脱]{ぬ}いで."},
            "\n",
            {t:"[写真]{しゃしん}をとるてはいけません。", flag:true, why:"You need the て-form before はいけません. とる is a godan verb (とります), so る changes to って: とって."},
            "\n",
            {t:"[質問]{しつもん}は[先生]{せんせい}に[聞]{き}いてください。", flag:false, why:"This rule is fine, because the て-form of [聞]{き}く is [聞]{き}いて."},
            "\n",
            {t:"[休]{やす}み[時間]{じかん}は[外]{そと}で[遊]{あそ}んでもいいです。", flag:false, why:"This rule is correct: [遊]{あそ}ぶ becomes [遊]{あそ}んで, and もいいです adds “you may”."},
            "\n",
            {t:"ここに[座]{すわ}てもいいです。", flag:true, why:"[座]{すわ}る is a godan verb ([座]{すわ}ります), so its て-form is [座]{すわ}って. The rule should be [座]{すわ}ってもいいです."}
          ]
        }
      ],
      apply:{
        intro:"Use the patterns about your own life and surroundings. Keep the notes for yourself.",
        tasks:[
          {
            t:"Write the rules of a place you know",
            how:[
              "Choose a place: your home, a workplace, a gym, a library or a café.",
              "Write three rules with ～てはいけません and three instructions with ～てください. A model: ここで[走]{はし}ってはいけません。 / くつを[脱]{ぬ}いでください。",
              "Check each て-form against the table in the lesson on building the て-form, and check that you wrote ～ではいけません after a で."
            ],
            write:"Place… Rules (～てはいけません)… Instructions (～てください)…"
          },
          {
            t:"Practice asking permission",
            how:[
              "Write four ～てもいいですか questions you might really need: in a class, at a friend’s home, in a store, at work. A model: トイレを[使]{つか}ってもいいですか。",
              "For each, write one friendly yes (はい、どうぞ。) and one polite refusal (すみません、ちょっと…。).",
              "Check yours. The verb is in the て-form, and the question ends in ですか. The refusal is soft, not ～てはいけません."
            ],
            write:"Question… Yes… Polite no…"
          }
        ],
        proof:"Three rules and three instructions for a real place, and four permission questions with answers."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Making Requests”, section “「～ください」－ a special conjugation of 「くださる」”",
          note:"～てください and ～ないでください, with casual versions."
        },
        {
          book:"irodori",
          where:"Starter, topic “Daily Life”, Lesson 10 “Please lend me the stapler.”",
          note:"Free listening and speaking practice for everyday requests, with audio."
        }
      ]
    },
    {
      id:"e3u3-l7",
      title:"～ています: in progress, habits and states",
      minutes:60,
      hook:{
        q:"A friend texts you: 「[今]{いま}、[駅]{えき}に[来]{き}ています。」 Where is she?",
        options:["On her way to the station", "Already at the station", "She comes to the station every day", "She will come to the station later"],
        answer:1,
        reveal:"**She is already at the station.** With verbs of moving, such as [来]{く}る (come) and [行]{い}く (go), ～ています describes the state after the movement: she has come, and she is there now. It does not mean “is coming”. ～ています has two main meanings: an action in progress and a state that continues. This lesson shows you how to tell them apart."
      },
      goals:[
        "Use ～ています for actions in progress, habits and jobs",
        "Use ～ています for states that continue after a change, such as being married or living somewhere",
        "Ask “already?” with もう and answer “not yet” with まだ～ていません",
        "Avoid common mistakes such as [知]{し}っていません and reading [来]{き}ています as “is coming”"
      ],
      learn:[
        {
          h:"～ています (1): actions in progress, habits and jobs",
          body:[
            "～ています is the て-form plus います. Its most familiar meaning is an action in progress, like English “-ing”.",
            {
              ex:"A: [今]{いま}、[何]{なに}をしていますか。\nB: [音楽]{おんがく}を[聞]{き}いています。\nA: What are you doing now? B: I’m listening to music.\n\n[雨]{あめ}が[降]{ふ}っています。\nIt’s raining.\n\nかいとさんは[台所]{だいどころ}で[料理]{りょうり}をしています。\nKaito is cooking in the kitchen.",
              label:"In progress"
            },
            "It also describes things you do regularly at this stage of your life, including your job:",
            {
              ex:"[毎朝]{まいあさ}ジョギングをしています。\nI go jogging every morning (these days).\n\nロドリゴさんは[魚]{さかな}の[工場]{こうじょう}で[働]{はたら}いています。\nRodrigo works at a seafood plant.\n\n[日本語]{にほんご}を[勉強]{べんきょう}しています。\nI’m studying Japanese (these days).",
              label:"Habits and jobs"
            }
          ]
        },
        {
          h:"～ています or ～ます?",
          body:[
            "Compare plain ～ます: [毎朝]{まいあさ}ジョギングをします states a habit as a simple fact. ～ています presents it as something that is going on in your life now. Both are correct.",
            "In this pattern, いる is an ichidan verb, so it has the usual ます forms: ～ています, ～ていません (is not doing), ～ていました (was doing), ～ていませんでした. The glossary entry is [[te-iru]]."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Say what each person is doing right now with ～ています. Write the sentences in your notes.",
            {ol:["ケンさん、[本]{ほん}を[読]{よ}む", "アナさん、[電話]{でんわ}する", "[雨]{あめ}が[降]{ふ}る", "わたし、コーヒーを[飲]{の}む"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"～ています (2): states that continue",
          body:[
            "**Answer to Your turn 1.** 1 ケンさんは[本]{ほん}を[読]{よ}んでいます。 2 アナさんは[電話]{でんわ}しています。 3 [雨]{あめ}が[降]{ふ}っています。 4 (わたしは)コーヒーを[飲]{の}んでいます。 Japanese often leaves out わたしは when it is clear who is talking.",
            "With some verbs, ～ています describes the **state after a change**. The change has already happened, and its result is still true now.",
            {
              table:[
                ["Sentence", "Meaning"],
                ["[結婚]{けっこん}しています。", "is married (not “is getting married”)"],
                ["[大阪]{おおさか}に[住]{す}んでいます。", "lives in Osaka"],
                ["[駅]{えき}に[来]{き}ています。", "has come to the station and is there now (not “is coming”)"],
                ["[兄]{あに}はアメリカに[行]{い}っています。", "My older brother has gone to the US and is there now"],
                ["[車]{くるま}を[持]{も}っています。", "has (owns) a car"],
                ["さとうさんを[知]{し}っています。", "knows Mr. Satō"]
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 324\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">Two meanings of ～ています</text><rect class=\"d-panel\" x=\"8\" y=\"32\" width=\"324\" height=\"124\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"56\">いま たべています</text><text class=\"s\" x=\"20\" y=\"74\">an action in progress</text><path class=\"d-ink\" d=\"M20 116H320\" stroke-width=\"2\"/><rect class=\"d-lup\" x=\"90\" y=\"104\" width=\"170\" height=\"24\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"175\" y=\"121\" text-anchor=\"middle\">eating</text><path class=\"d-rose\" d=\"M175 92V140\" stroke-width=\"3\"/><text class=\"s\" x=\"175\" y=\"152\" text-anchor=\"middle\">now: in the middle</text><rect class=\"d-panel\" x=\"8\" y=\"166\" width=\"324\" height=\"150\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"190\">けっこんしています</text><text class=\"s\" x=\"20\" y=\"208\">the state after a change</text><path class=\"d-ink\" d=\"M20 256H320\" stroke-width=\"2\"/><circle class=\"d-rose\" cx=\"80\" cy=\"256\" r=\"7\" stroke-width=\"2\"/><text class=\"s\" x=\"80\" y=\"236\" text-anchor=\"middle\">wedding</text><rect class=\"d-sage\" x=\"87\" y=\"248\" width=\"233\" height=\"16\" rx=\"4\" stroke-width=\"2\"/><text class=\"s\" x=\"160\" y=\"281\" text-anchor=\"middle\">married (the result)</text><path class=\"d-rose\" d=\"M250 228V280\" stroke-width=\"3\"/><text class=\"s\" x=\"250\" y=\"294\" text-anchor=\"middle\">now</text><text class=\"s\" x=\"20\" y=\"310\">also: きています, しっています, すんでいます</text></svg>",
              alt:"Two timelines. Top: いま たべています, an action in progress; the bar for eating has a start and an end, and now is in the middle of it. Bottom: けっこんしています, the state after a change; the wedding is a single point in the past, and a bar for the result, being married, runs from that point through now. The same pattern covers きています, しっています and すんでいます.",
              cap:"Activity verbs give “in the middle of it”; change verbs give “the result is still true”."
            },
            "Verbs such as [結婚]{けっこん}する, [来]{く}る, [行]{い}く and [知]{し}る describe a change that happens in a moment, so their ～ています form describes the result. Verbs such as [食]{た}べる, [読]{よ}む and [聞]{き}く describe an activity that lasts, so their ～ています form describes the activity in progress."
          ]
        },
        {
          h:"[知]{し}っています and [知]{し}りません",
          body:[
            "[知]{し}る has one more surprise. “I know” is [知]{し}っています, but “I don’t know” is [知]{し}りません, not [知]{し}っていません.",
            {
              ex:"A: トビーさんの[電話番号]{でんわばんごう}を[知]{し}っていますか。\nB: はい、[知]{し}っています。 / いいえ、[知]{し}りません。\nA: Do you know Toby’s phone number? B: Yes, I do. / No, I don’t.",
              label:"[知]{し}っています"
            },
            "For other verbs, the negative ～ていません is normal: [結婚]{けっこん}していません (I’m not married), [雨]{あめ}は[降]{ふ}っていません (It isn’t raining).",
            {
              warn:"In casual speech, ～ている often drops い: [食]{た}べてる, [知]{し}ってる. That is **casual** spoken Japanese; keep the い in polite speech and in writing."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "For each sentence, decide: is it an action in progress, or a state after a change? Write the meaning in English.",
            {ol:["[結婚]{けっこん}しています。", "[歌]{うた}を[歌]{うた}っています。", "[横浜]{よこはま}に[住]{す}んでいます。", "プールで[泳]{およ}いでいます。", "その[店]{みせ}を[知]{し}っています。"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Which ～ています is it? Working it out",
          body:[
            "**Answer to Your turn 2.** 1 state: is married. 2 in progress: is singing a song. 3 state: lives in Yokohama. 4 in progress: is swimming in the pool. 5 state: knows that store. [結婚]{けっこん}する, [住]{す}む and [知]{し}る are changes; [歌]{うた}う and [泳]{およ}ぐ are activities that last.",
            "When you meet a ～ています sentence, ask what kind of verb it is, then let the context decide. Here are four examples."
          ]
        },
        {
          h:"Four examples",
          body:[
            {
              ex:"[姉]{あね}は[今]{いま}、[手紙]{てがみ}を[書]{か}いています。\n[書]{か}く is an activity that lasts, and [今]{いま} (now) points to this moment: “My sister is writing a letter now.”\n\n[姉]{あね}は[二年前]{にねんまえ}に[結婚]{けっこん}しました。[今]{いま}、[大阪]{おおさか}に[住]{す}んでいます。\nThe wedding is one past event (～ました). Being married and living in Osaka are the results that are still true: “My sister got married two years ago. She lives in Osaka now.”\n\nまりやさんは[赤]{あか}いシャツを[着]{き}ています。\n[着]{き}る (put on) is a change, so ～ています usually describes the result: “Mariya is wearing a red shirt.” If you were watching Mariya pull the shirt on, the same sentence could mean “is putting on”. Context decides.\n\nA: もう[昼]{ひる}ごはんを[食]{た}べましたか。\nB: いいえ、まだ[食]{た}べていません。\nA: Have you had lunch yet? B: No, not yet.",
              label:"Examples"
            }
          ]
        },
        {
          h:"Already, or not yet: もう and まだ",
          body:[
            "The last example shows a very useful pair. To ask whether something has happened, use もう (already) with ～ましたか. To answer “not yet”, use まだ (still, yet) with ～ていません: the state of “not having eaten” continues. ✗ まだ[食]{た}べません would mean “I won’t eat yet”, a different idea.",
            {
              table:[
                ["Question and answer", "Meaning"],
                ["もう[宿題]{しゅくだい}をしましたか。", "Have you done your homework yet?"],
                ["はい、もうしました。", "Yes, I’ve already done it."],
                ["いいえ、まだしていません。", "No, not yet."]
              ]
            },
            "One more contrast: ～ています versus ～ます. ～ます is non-past, so it covers habits and the future: [毎日]{まいにち}[働]{はたら}きます (I work every day), [明日]{あした}[働]{はたら}きます (I’ll work tomorrow). It does **not** describe what is happening right now. For “I’m working (at the moment)”, you need [今]{いま}、[働]{はたら}いています."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Answer these questions about yourself in polite Japanese. Write the answers in your notes.",
            {ol:["どこに[住]{す}んでいますか。", "[今]{いま}、[何]{なに}をしていますか。", "もう[晩]{ばん}ごはんを[食]{た}べましたか。"]},
            "Check that you used ～ています for where you live, ～ています for what you are doing now, and もう～ました or まだ～ていません for the last answer.",
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answer to Your turn 3** (a model; yours will be different): 1 [大阪]{おおさか}に[住]{す}んでいます。 2 [日本語]{にほんご}を[勉強]{べんきょう}しています。 3 はい、もう[食]{た}べました。 / いいえ、まだ[食]{た}べていません。",
            {
              table:[
                ["Mistake and fix", "Why"],
                [
                  "✗ [大阪]{おおさか}に[住]{す}みます。 (for “I live in Osaka”)\n✓ [大阪]{おおさか}に[住]{す}んでいます。",
                  "Where you live is a continuing state: ～ています. [住]{す}みます sounds like a plan (“I will live”)."
                ],
                ["✗ いいえ、[知]{し}っていません。\n✓ いいえ、[知]{し}りません。", "[知]{し}っています has the negative [知]{し}りません."],
                [
                  "✗ [今]{いま}、[駅]{えき}に[来]{き}ています。 (meaning “I’m on my way”)\n✓ [今]{いま}、[駅]{えき}に[向]{む}かっています。",
                  "[来]{き}ています means you have arrived. [向]{む}かっています means you are heading there."
                ]
              ]
            },
            {
              key:"～ています describes an action in progress (activity verbs such as [読]{よ}む), or a state that continues after a change (change verbs such as [結婚]{けっこん}する, [住]{す}む and [来]{く}る). For “not yet”, use まだ～ていません."
            },
            "When you meet a new verb, ask yourself which kind it is: an activity that lasts, or a change that happens in a moment. That tells you what its ～ています form will mean."
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l2-x6",
          after:3,
          type:"mcq",
          q:"A friend calls and asks: [今]{いま}、[何]{なに}をしていますか。 You are in the middle of making dinner. How do you answer?",
          options:[
            {t:"[晩]{ばん}ごはんを[作]{つく}っています。", ok:true, why:"[作]{つく}る is an activity that lasts, so ～ています says you are in the middle of it."},
            {t:"[晩]{ばん}ごはんを[作]{つく}ります。", why:"～ます describes a habit or a plan (“I make / I’ll make dinner”), not what you are doing at this moment."},
            {t:"[晩]{ばん}ごはんを[作]{つく}ってください。", why:"With this sentence you ask your friend to make dinner."},
            {t:"[晩]{ばん}ごはんを[作]{つく}りました。", why:"This sentence says that you made dinner and it’s finished. Your friend asked what you’re doing now."}
          ]
        },
        {
          id:"e3u3-l7-x1",
          after:3,
          type:"type",
          q:"Fill the gap to say “I’m reading a book now.” Type the て-form of [読]{よ}む: 「[今]{いま}、[本]{ほん}を＿＿います。」",
          answer:"よんで",
          accept:["読んで"],
          hint2:"[読]{よ}む ends in む: the む・ぶ・ぬ row.",
          wrongs:[
            {v:"よみて", why:"You added て to the ます stem. The む changes to んで: [読]{よ}んで."},
            {v:"よんて", why:"Verbs that end in む take a voiced で: [読]{よ}んで."},
            {v:"よむ", why:"You need the て-form before います, not the dictionary form."}
          ],
          why:"The て-form of [読]{よ}む is [読]{よ}んで, so [今]{いま}、[本]{ほん}を[読]{よ}んでいます means “I’m reading a book now.”",
          book:"Fill the gap with the て-form of 読む (よむ, read): 今、本を＿＿います。"
        },
        {
          id:"e3u3-l2-x3",
          after:7,
          type:"match",
          q:"Match each ～ています sentence to what it means.",
          pairs:[
            ["[今]{いま}、[本]{ほん}を[読]{よ}んでいます。", "is reading a book right now", "You can read for a while, so [読]{よ}む is an activity that lasts. With ～ています, it’s in progress."],
            ["[結婚]{けっこん}しています。", "is married", "[結婚]{けっこん}する is a change, so ～ています describes the result: the person is married now."],
            ["[銀行]{ぎんこう}で[働]{はたら}いています。", "works at a bank", "You can use ～ています for a job or a regular activity in your life now."],
            ["[駅]{えき}に[来]{き}ています。", "has arrived at the station and is there", "[来]{く}る is a change of place, so ～ています says that the person is there now."],
            ["さとうさんを[知]{し}っています。", "knows Mr. Satō", "[知]{し}る means “come to know”, so with ～ています it means “know”."]
          ]
        },
        {
          id:"e3u3-l2-x4",
          after:7,
          type:"mcq",
          q:"A roommate asks: ふみこさんのメールアドレスを[知]{し}っていますか。 You don’t know it. What is the correct polite answer?",
          options:[
            {t:"いいえ、[知]{し}りません。", ok:true, why:"The negative of [知]{し}っています is [知]{し}りません."},
            {t:"いいえ、[知]{し}っていません。", why:"This is a very common mistake. With other verbs ～ていません is normal, but for “I don’t know” you say [知]{し}りません."},
            {t:"いいえ、[知]{し}るません。", why:"ません goes after the ます stem: [知]{し}り + ません. The form [知]{し}るません doesn’t exist."},
            {t:"はい、[知]{し}りません。", why:"はい (yes) doesn’t fit with [知]{し}りません (I don’t know). Start your answer with いいえ."}
          ]
        },
        {
          id:"e3u3-l2-x10",
          after:7,
          type:"type",
          q:"A roommate asks: 「トビーさんの[電話番号]{でんわばんごう}を[知]{し}っていますか。」 You don’t know it. Type the polite negative of [知]{し}っています: 「いいえ、＿＿。」",
          answer:"しりません",
          wrongs:[{v:"しっていません", why:"[知]{し}っています is special: “I don’t know” is [知]{し}りません, not [知]{し}っていません."}],
          why:"“I know” is [知]{し}っています, but “I don’t know” is [知]{し}りません. It is the one common verb whose negative drops ～ています.",
          accept:["知りません"],
          hint2:"[知]{し}る is the one verb whose negative drops ～ています.",
          book:"A roommate asks: トビーさんの電話番号を知っていますか。 You don’t know it. Write the polite negative: いいえ、＿＿。"
        },
        {
          id:"e3u3-l7-x2",
          after:7,
          type:"mcq",
          say:"兄は東京に住んでいます。",
          q:"Listen to Sara talking about her family. What does she say about her older brother?",
          options:[
            {
              t:"He lives in Tokyo.",
              ok:true,
              why:"You heard: [兄]{あに}は[東京]{とうきょう}に[住]{す}んでいます。 [住]{す}む is a change (moving in), so ～ています describes the result: he lives there now."
            },
            {t:"He is moving to Tokyo right now.", why:"When you use ～ています with [住]{す}む, you describe the state after the change. The change itself isn’t in progress."},
            {t:"He will live in Tokyo.", why:"For a plan, Sara would say [住]{す}みます or a longer phrase. ～ています says he lives there now."},
            {t:"He used to live in Tokyo.", why:"For this, Sara would need a past form, [住]{す}んでいました. She used the present ～ています."}
          ],
          book:"In the app you hear: 兄は東京に住んでいます。 What does Sara say about her brother?"
        },
        {
          id:"e3u3-l7-x3",
          after:10,
          type:"sort",
          q:"Is each ～ています an action in progress, or a state after a change?",
          buckets:["In progress", "State after a change"],
          items:[
            {t:"[雨]{あめ}が[降]{ふ}っています。", b:0, why:"Rain can fall for a while, so this is an activity in progress: it’s raining."},
            {t:"[手紙]{てがみ}を[書]{か}いています。", b:0, why:"[書]{か}く is an activity, so this means “is writing a letter”."},
            {t:"[歌]{うた}を[歌]{うた}っています。", b:0, why:"[歌]{うた}う is an activity, so this means “is singing”."},
            {t:"[結婚]{けっこん}しています。", b:1, why:"[結婚]{けっこん}する is a change, so this means “is married”."},
            {t:"[駅]{えき}に[来]{き}ています。", b:1, why:"[来]{く}る is a change of place, so this means that someone “has come and is there now”."},
            {t:"[車]{くるま}を[持]{も}っています。", b:1, why:"[持]{も}つ means “have” here, so this sentence means “owns a car”."}
          ]
        },
        {
          id:"e3u3-l7-x4",
          after:10,
          type:"mcq",
          say:"いいえ、まだ読んでいません。",
          q:"You ask Mei: もうこの[本]{ほん}を[読]{よ}みましたか。 Listen to her answer. What does she mean?",
          options:[
            {
              t:"She hasn’t read it yet.",
              ok:true,
              why:"You heard: いいえ、まだ[読]{よ}んでいません。 まだ～ていません means “not yet”. She still hasn’t read the book."
            },
            {t:"She won’t read it.", why:"Mei would say [読]{よ}みません if she wasn’t going to read it. まだ～ていません means “not yet”, so she will probably read it later."},
            {t:"She is reading it right now.", why:"“I’m reading it” would be [読]{よ}んでいます, without the negative ません."},
            {t:"She read it a long time ago.", why:"Mei said いいえ and used a negative, so she hasn’t read it."}
          ],
          book:"You ask Mei: もうこの本を読みましたか。 In the app you hear her answer: いいえ、まだ読んでいません。 What does she mean?"
        },
        {
          id:"e3u3-l7-x5",
          after:10,
          type:"type",
          q:"A friend asks: 「もう[宿題]{しゅくだい}をしましたか。」 You haven’t done it yet. Type the end of your polite answer: 「いいえ、まだ＿＿。」",
          answer:"していません",
          hint2:"“Not yet” is まだ + the ～ていません form of the verb. The verb here is する.",
          wrongs:[
            {v:"しません", why:"まだしません means “I won’t do it yet”, so you’re talking about a plan. For “not yet”, use ～ていません."},
            {v:"しませんでした", why:"しませんでした means “I didn’t do it”, as if the chance is over. For “not yet”, use まだしていません."},
            {v:"してません", why:"This is a casual spoken form that drops the い. In polite speech, keep the い: していません."}
          ],
          why:"まだ + ～ていません means “not yet”: いいえ、まだしていません (No, I haven’t done it yet).",
          book:"A friend asks: もう宿題をしましたか。 You haven’t done it yet. Write the end of your polite answer: いいえ、まだ＿＿。"
        }
      ],
      apply:{
        intro:"Use ～ています about the people and things around you. Keep the notes for yourself.",
        tasks:[
          {
            t:"Describe what people are doing",
            how:[
              "Look around you, out of a window, or at a photo. Write four sentences about what people are doing now, with ～ています. A model: [男]{おとこ}の[人]{ひと}が[新聞]{しんぶん}を[読]{よ}んでいます。",
              "Then write three sentences about yourself that describe states: where you live (～に[住]{す}んでいます), what you own (～を[持]{も}っています) and whom or what you know (～を[知]{し}っています).",
              "Check yours. Each verb is in the て-form before います. The first four are activities, and the last three are states. For “don’t know”, you wrote [知]{し}りません, not [知]{し}っていません."
            ],
            write:"What people are doing… My states…"
          },
          {
            t:"Already, or not yet?",
            how:[
              "Write three questions with もう～ましたか about things a friend might have done today. A model: もうメールを[読]{よ}みましたか。",
              "Answer each one twice: once with はい、もう～ました and once with いいえ、まだ～ていません."
            ],
            write:"Question… Yes… Not yet…"
          }
        ],
        proof:"Seven ～ています sentences that show both meanings, and three もう questions with “yes” and “not yet” answers."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Other uses of the te-form” (～ている for enduring states, and casual ～てる)",
          note:"Another explanation of the two meanings of ～ています."
        }
      ]
    },
    {
      id:"e3u3-l3",
      title:"Plain forms: the ない-form and the た-form",
      minutes:60,
      hook:{
        q:"[書]{か}く → [書]{か}かない and [飲]{の}む → [飲]{の}まない are plain negatives (“don’t write”, “don’t drink”). What is the plain negative of ある (there is; to have)?",
        options:["あらない", "ない", "ありない", "あるない"],
        answer:1,
        reveal:"**ない.** Following the pattern, you would expect あらない, and that is a very sensible guess. But ある is irregular here: its plain negative is simply ない (the polite form ありません is regular). Everything else in the pattern is regular. This lesson shows you how to build the plain negative and past of any verb. The next lesson puts them to work in ～ないでください and in reasons with から."
      },
      goals:[
        "Explain what plain forms are and where you will meet them",
        "Build the ない-form of any verb, including ある → ない and [来]{く}る → [来]{こ}ない",
        "Build the plain past (た-form) and the plain past negative from what you know about the て-form",
        "Make the plain forms of い-adjectives, な-adjectives and nouns"
      ],
      learn:[
        {
          h:"Polite forms and plain forms",
          body:[
            {
              lead:"So far you have used polite verbs that end in ます, the [[desu-masu-tai|polite style]]. Every verb also has plain forms, which carry the same meaning without the politeness."
            },
            "You already know one plain form: the [[dictionary-form]], such as [食]{た}べる, is the plain non-past. The other [[plain-form|plain forms]] fill the remaining boxes:",
            {
              table:[
                ["Meaning", "Polite and plain"],
                ["non-past (eat, will eat)", "[食]{た}べます → [食]{た}べる"],
                ["non-past negative (don’t eat)", "[食]{た}べません → [食]{た}べない"],
                ["past (ate)", "[食]{た}べました → [食]{た}べた"],
                ["past negative (didn’t eat)", "[食]{た}べませんでした → [食]{た}べなかった"]
              ]
            }
          ]
        },
        {
          h:"Where you meet plain forms",
          body:[
            "Plain forms appear in three places:",
            {
              list:[
                "**Casual speech** with friends and family: [何]{なに}[食]{た}べる？ (What are you going to eat?). This is **casual**. With people you don’t know well, keep using です and ます. Unit 5 teaches casual speech properly.",
                "**Inside longer sentences and before grammar patterns.** In the next lesson, the ない-form builds ～ないでください (please don’t), and plain forms go before から (because).",
                "**Writing** such as diaries, notes and articles, in the [[futsuu-tai|plain style]] ([普通体]{ふつうたい})."
              ]
            },
            "Learning the plain forms now helps you in two ways: they are the building blocks of most N4 grammar, and they are how your Japanese friends will talk to you."
          ]
        },
        {
          h:"The ない-form (plain negative)",
          body:[
            "**Godan verbs:** change the last u-sound to the matching a-sound, then add ない. Verbs ending in う are the one surprise: う becomes わ, not あ.",
            {
              table:[
                ["Dictionary form", "ない-form (change)"],
                ["[書]{か}く (write)", "[書]{か}かない (く → か)"],
                ["[泳]{およ}ぐ (swim)", "[泳]{およ}がない (ぐ → が)"],
                ["[話]{はな}す (speak)", "[話]{はな}さない (す → さ)"],
                ["[待]{ま}つ (wait)", "[待]{ま}たない (つ → た)"],
                ["[死]{し}ぬ (die)", "[死]{し}なない (ぬ → な)"],
                ["[遊]{あそ}ぶ (play)", "[遊]{あそ}ばない (ぶ → ば)"],
                ["[飲]{の}む (drink)", "[飲]{の}まない (む → ま)"],
                ["[帰]{かえ}る (go home)", "[帰]{かえ}らない (る → ら)"],
                ["[買]{か}う (buy)", "[買]{か}わない (う becomes わ, not あ)"]
              ]
            }
          ]
        },
        {
          h:"Ichidan and irregular verbs, and ある",
          body:[
            "**Ichidan verbs:** drop る and add ない: [食]{た}べる → [食]{た}べない, [見]{み}る → [見]{み}ない, [起]{お}きる → [起]{お}きない.",
            "**Irregular verbs:** する → しない; [来]{く}る → [来]{こ}ない. The kanji in [来]{こ}ない is read こ, so [来]{く}る now has three readings: く ([来]{く}る), き ([来]{き}ます, [来]{き}て) and こ ([来]{こ}ない).",
            "**ある** (there is; to have) becomes ない, not あらない. Its polite negative, ありません, is regular.",
            "And [行]{い}く, the て-form exception, is perfectly regular here: [行]{い}かない.",
            "The ない-form ends in い, and it conjugates like an [[i-adjective]]. To make it past, change ない to なかった: [食]{た}べなかった (didn’t eat), [行]{い}かなかった (didn’t go), なかった (there wasn’t; didn’t have). The glossary entry is [[nai-form]].",
            {
              fig:"<svg viewBox=\"0 0 340 300\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">Four plain forms of たべる</text><text class=\"s\" x=\"87\" y=\"42\" text-anchor=\"middle\">affirmative</text><text class=\"s\" x=\"253\" y=\"42\" text-anchor=\"middle\">negative</text><rect class=\"d-lup\" x=\"8\" y=\"50\" width=\"158\" height=\"84\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"18\" y=\"68\">non-past</text><text x=\"87\" y=\"98\" text-anchor=\"middle\">たべる</text><text class=\"s\" x=\"87\" y=\"122\" text-anchor=\"middle\">polite: たべます</text><rect class=\"d-rose\" x=\"174\" y=\"50\" width=\"158\" height=\"84\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"184\" y=\"68\">non-past</text><text x=\"253\" y=\"98\" text-anchor=\"middle\">たべない</text><text class=\"s\" x=\"253\" y=\"122\" text-anchor=\"middle\">polite: たべません</text><rect class=\"d-lup\" x=\"8\" y=\"142\" width=\"158\" height=\"84\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"18\" y=\"160\">past</text><text x=\"87\" y=\"190\" text-anchor=\"middle\">たべた</text><text class=\"s\" x=\"87\" y=\"214\" text-anchor=\"middle\">polite: たべました</text><rect class=\"d-rose\" x=\"174\" y=\"142\" width=\"158\" height=\"84\" rx=\"8\" stroke-width=\"2\"/><text class=\"s\" x=\"184\" y=\"160\">past</text><text x=\"253\" y=\"190\" text-anchor=\"middle\">たべなかった</text><text class=\"s\" x=\"253\" y=\"214\" text-anchor=\"middle\">たべませんでした</text><rect class=\"d-panel\" x=\"8\" y=\"236\" width=\"324\" height=\"56\" rx=\"8\" stroke-width=\"1.5\"/><text class=\"s\" x=\"20\" y=\"258\">た-form = て-form with た or だ</text><text class=\"s\" x=\"20\" y=\"280\">ない → なかった, like an い-adjective</text></svg>",
              alt:"A two-by-two grid of the plain forms of たべる. Non-past affirmative たべる (polite たべます); non-past negative たべない (polite たべません); past affirmative たべた (polite たべました); past negative たべなかった (polite たべませんでした). Notes: the た-form is the て-form with た or だ; ない becomes なかった like an い-adjective.",
              cap:"Every verb has these four plain forms, each matching a polite ます form."
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write the ない-form of each verb in hiragana in your notes. For the last one, write the past negative too.",
            {ol:["[待]{ま}つ (wait)", "[使]{つか}う (use)", "[見]{み}る (see; ichidan)", "する (do)", "[来]{く}る (come)", "ある (there is)", "[行]{い}く (go)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"The た-form (plain past)",
          body:[
            "**Answer to Your turn 1.** 1 またない, 2 つかわない (う → わ), 3 みない, 4 しない, 5 こない, 6 ない, 7 いかない; past negative いかなかった.",
            "Good news: if you know the て-form, you know the [[ta-form]]. Change the final て to た, and で to だ. Every rule and every exception is the same.",
            {
              table:[
                ["Dictionary form", "て-form and た-form"],
                ["[買]{か}う", "[買]{か}って → [買]{か}った"],
                ["[飲]{の}む", "[飲]{の}んで → [飲]{の}んだ"],
                ["[書]{か}く", "[書]{か}いて → [書]{か}いた"],
                ["[泳]{およ}ぐ", "[泳]{およ}いで → [泳]{およ}いだ"],
                ["[話]{はな}す", "[話]{はな}して → [話]{はな}した"],
                ["[行]{い}く", "[行]{い}って → [行]{い}った"],
                ["[食]{た}べる", "[食]{た}べて → [食]{た}べた"],
                ["する / [来]{く}る", "して / [来]{き}て → した / [来]{き}た"]
              ]
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write the た-form of each verb in hiragana. Make the て-form first if that helps.",
            {ol:["[読]{よ}む (read)", "[聞]{き}く (listen)", "[泳]{およ}ぐ (swim)", "[帰]{かえ}る (go home)", "[行]{い}く (go)", "[来]{く}る (come)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Plain forms of adjectives and nouns",
          body:[
            "**Answer to Your turn 2.** 1 よんだ, 2 きいた, 3 およいだ, 4 かえった, 5 いった, 6 きた. Each one is its て-form with て → た or で → だ.",
            "Adjectives and nouns have plain forms too. You will need them for から in the next lesson, and all the time in Unit 5:",
            {
              table:[
                ["Word type", "Non-past · negative · past"],
                ["い-adjective", "[高]{たか}い · [高]{たか}くない · [高]{たか}かった"],
                ["いい (good)", "いい · よくない · よかった"],
                ["な-adjective", "[静]{しず}かだ · [静]{しず}かじゃない · [静]{しず}かだった"],
                ["noun", "[雨]{あめ}だ · [雨]{あめ}じゃない · [雨]{あめ}だった"]
              ]
            },
            "Past negatives follow the ない pattern: [高]{たか}くなかった, よくなかった, [静]{しず}かじゃなかった, [雨]{あめ}じゃなかった. In writing and careful speech, じゃ is often replaced by では: [静]{しず}かではない.",
            "To turn a polite sentence plain, take off です and use the plain form of the word before it. With an い-adjective, simply drop です: [高]{たか}いです → [高]{たか}い. With a な-adjective or a noun, です becomes だ: [静]{しず}かです → [静]{しず}かだ."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Rewrite each polite form as a plain form:",
            {ol:["[高]{たか}くないです", "[暇]{ひま}でした", "[雨]{あめ}じゃありませんでした", "よかったです", "[食]{た}べませんでした"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answer to Your turn 3.** 1 [高]{たか}くない, 2 [暇]{ひま}だった, 3 [雨]{あめ}じゃなかった, 4 よかった, 5 [食]{た}べなかった.",
            {
              table:[
                ["Mistake and fix", "Why"],
                ["✗ [買]{か}あない\n✓ [買]{か}わない", "う → わ in the ない-form."],
                ["✗ あらない\n✓ ない", "The plain negative of ある is ない."],
                ["✗ [来]{く}ない (for [来]{く}る)\n✓ [来]{こ}ない", "[来]{く}る → [来]{こ}ない, read こない."],
                ["✗ [帰]{かえ}ない (for [帰]{かえ}る)\n✓ [帰]{かえ}らない", "[帰]{かえ}る is godan: る → ら + ない."],
                ["✗ [飲]{の}みた\n✓ [飲]{の}んだ", "The た-form follows the て-form: [飲]{の}んで → [飲]{の}んだ."],
                ["✗ [高]{たか}いだった\n✓ [高]{たか}かった", "An い-adjective makes its own past: い → かった."]
              ]
            },
            "These forms take a while to become automatic. Mixing them up is part of learning, and each mistake you notice and fix makes the right form stronger. Reference: {{nai-and-ta-forms}}."
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l3-x1",
          after:5,
          type:"match",
          q:"Match each verb to its ない-form, written in hiragana.",
          pairs:[
            ["[買]{か}う (buy)", "かわない", "[買]{か}う ends in う, and う becomes わ before ない, not あ."],
            ["[行]{い}く (go)", "いかない", "The く changes to か. [行]{い}く is regular in the ない-form, even though it’s irregular in the て-form."],
            ["[来]{く}る (come)", "こない", "[来]{く}る is irregular, and its ない-form is [来]{こ}ない."],
            ["ある (there is)", "ない", "ある is irregular. Its negative is just ない."],
            ["[話]{はな}す (speak)", "はなさない", "[話]{はな}す ends in す, which changes to さ before ない."]
          ]
        },
        {
          id:"e3u3-l3-x8",
          after:5,
          type:"type",
          q:"Type the ない-form (plain negative) of [来]{く}る (come).",
          answer:"こない",
          wrongs:[
            {v:"くない", why:"[来]{く}る is irregular: in the ない-form its kanji is read こ, so [来]{こ}ない."},
            {v:"きない", why:"き is the reading in [来]{き}ます and [来]{き}て. In the ない-form it is こ: [来]{こ}ない."},
            {v:"くらない", why:"[来]{く}る isn’t a godan verb, so る doesn’t become ら. The verb is irregular: [来]{こ}ない."}
          ],
          why:"[来]{く}る is irregular and has three readings: く ([来]{く}る), き ([来]{き}ます, [来]{き}て) and こ ([来]{こ}ない).",
          accept:["来ない"],
          hint2:"[来]{く}る is irregular. Its kanji has three readings: く, き and…",
          book:"Write the ない-form of 来る (くる, come) in hiragana."
        },
        {
          id:"e3u3-l3-x11",
          after:5,
          type:"type",
          q:"Type the ない-form of [買]{か}う (buy).",
          answer:"かわない",
          accept:["買わない"],
          hint2:"Verbs ending in う are the surprise in the ない-form.",
          wrongs:[
            {v:"かあない", why:"In verbs that end in う, the う changes to わ, not あ: [買]{か}わない."},
            {v:"かいない", why:"Before ない, the last sound of a godan verb moves to the a-row. For う, that sound is わ."},
            {v:"かうない", why:"You can’t add ない to the dictionary form. The う changes to わ: [買]{か}わない."}
          ],
          why:"[買]{か}う ends in う, and う becomes わ before ない: [買]{か}わない.",
          book:"Write the ない-form of 買う (かう, buy) in hiragana."
        },
        {
          id:"e3u3-l3-x12",
          after:5,
          type:"type",
          say:"行かない",
          q:"Listen to a verb in its ない-form. Type its dictionary form in hiragana.",
          answer:"いく",
          accept:["行く"],
          hint2:"ない follows the a-sound of a godan verb. Change か back to its u-sound.",
          wrongs:[
            {v:"いかない", why:"You typed the form that you heard. Now go back to the dictionary form: か changes to く."},
            {v:"いきます", why:"You typed the ます-form, but the question asks for the dictionary form."}
          ],
          why:"You heard [行]{い}かない (don’t go), which comes from [行]{い}く. This verb is regular in the ない-form: く → か.",
          book:"In the app you hear: いかない (行かない). Write its dictionary form in hiragana."
        },
        {
          id:"e3u3-l3-x2",
          after:7,
          type:"sort",
          q:"Is each one a correct plain form? The furigana shows how it is read.",
          buckets:["Correct", "Not a correct form"],
          items:[
            {t:"[帰]{かえ}らない (don’t go home)", b:0, why:"[帰]{かえ}る is a godan verb, so る changes to ら before ない."},
            {t:"[帰]{かえ}ない (don’t go home)", b:1, why:"This follows the ichidan pattern, but [帰]{かえ}る is a godan verb ([帰]{かえ}ります). The right form is [帰]{かえ}らない."},
            {t:"[食]{た}べなかった (didn’t eat)", b:0, why:"[食]{た}べない changes like an い-adjective, so its past is [食]{た}べなかった."},
            {t:"[飲]{の}んだ (drank)", b:0, why:"The て-form is [飲]{の}んで, so the た-form is [飲]{の}んだ."},
            {t:"[飲]{の}みた (drank)", b:1, why:"You can’t add た to the ます stem of a godan verb. The む changes to んだ: [飲]{の}んだ."},
            {t:"[書]{か}いた (wrote)", b:0, why:"The く changes to いた here, just as it changes to いて in the て-form."},
            {t:"[行]{い}いた (went)", b:1, why:"[行]{い}く is the exception in both forms: you say [行]{い}って and [行]{い}った."},
            {t:"[来]{く}ない (don’t come)", b:1, why:"In the ない-form, you read this kanji こ: [来]{こ}ない."}
          ]
        },
        {
          id:"e3u3-l3-x3",
          after:7,
          type:"mcq",
          q:"What is the plain past (た-form) of [泳]{およ}ぐ (swim)?",
          options:[
            {t:"[泳]{およ}いだ", ok:true, why:"The て-form is [泳]{およ}いで, so the た-form is [泳]{およ}いだ."},
            {t:"[泳]{およ}いた", why:"ぐ has a voiced で in the て-form, so it also has a voiced だ in the た-form: [泳]{およ}いだ."},
            {t:"[泳]{およ}んだ", why:"Verbs that end in む, ぶ and ぬ take んだ. For ぐ the ending is いだ."},
            {t:"[泳]{およ}った", why:"Verbs that end in う, つ and る take った. [泳]{およ}ぐ ends in ぐ."}
          ]
        },
        {
          id:"e3u3-l3-x13",
          after:7,
          type:"mcq",
          say:"昨日、映画を見た。",
          q:"Listen to Kenji talking casually to a friend. What does he say?",
          options:[
            {
              t:"I watched a movie yesterday.",
              ok:true,
              why:"You heard: [昨日]{きのう}、[映画]{えいが}を[見]{み}た。 [見]{み}た is the plain past of [見]{み}る, the casual form of [見]{み}ました."
            },
            {t:"I didn’t watch a movie yesterday.", why:"“I didn’t watch” would be [見]{み}なかった. Kenji said [見]{み}た."},
            {t:"I’ll watch a movie tomorrow.", why:"Kenji said [昨日]{きのう} (yesterday) and the past [見]{み}た."},
            {t:"I want to watch a movie.", why:"“I want to watch” would be [見]{み}たい. [見]{み}た, without い, is the plain past."}
          ],
          book:"In the app you hear: 昨日、映画を見た。 What does Kenji say?"
        },
        {
          id:"e3u3-l3-x14",
          after:9,
          type:"type",
          q:"Type the plain form of [静]{しず}かでした (it was quiet).",
          answer:"しずかだった",
          accept:["静かだった"],
          hint2:"[静]{しず}か is a な-adjective. Its plain past uses だった, like a noun.",
          wrongs:[
            {v:"しずかかった", why:"い-adjectives take かった. [静]{しず}か is a な-adjective, so it takes だった."},
            {v:"しずかだ", why:"しずかだ is the plain non-past (“it is quiet”). The sentence is past, so you need だった."},
            {v:"しずかった", why:"The ending of a な-adjective doesn’t change. You add だった after it: [静]{しず}かだった."}
          ],
          why:"For the plain past, な-adjectives and nouns take だった, so [静]{しず}かでした becomes [静]{しず}かだった.",
          book:"Make it plain: 静かでした (しずかでした, it was quiet) → ?"
        }
      ],
      apply:{
        intro:"Practice the plain forms on verbs you really use. Keep the notes for yourself.",
        tasks:[
          {
            t:"Fill in a plain-form table for ten verbs",
            how:[
              "Choose ten verbs: at least four godan verbs (include one ending in う), three ichidan verbs, する and [来]{く}る.",
              "For each, write the four plain forms (dictionary form, ない, た, なかった) and the matching polite forms. A model row: [買]{か}う・[買]{か}わない・[買]{か}った・[買]{か}わなかった.",
              "Check yours. Verbs ending in う use わ, the た-form matches the て-form, and [来]{く}る becomes こない. Then check the forms in a dictionary that lists them, such as Jisho.org (“Show inflections”) or OJAD."
            ],
            write:"[買]{か}う・[買]{か}わない・[買]{か}った・[買]{か}わなかった …"
          },
          {
            t:"Write a three-line diary in the plain style",
            how:[
              "Diaries are often written in the plain style. Write three sentences about yesterday, ending in plain forms.",
              "A model: [昨日]{きのう}は[雨]{あめ}だった。[家]{いえ}で[本]{ほん}を[読]{よ}んだ。[外]{そと}へは[行]{い}かなかった。",
              "Check yours. No sentence ends in です or ます. Past verbs use the た-form, nouns and な-adjectives use だった, and い-adjectives use かった."
            ],
            write:"[昨日]{きのう}は…"
          }
        ],
        proof:"A checked table of plain forms for ten verbs, and a three-line diary in the plain style."
      },
      read:[
        {
          book:"taekim",
          where:"Basic Grammar, “Negative Verbs” and “Past Tense”",
          note:"The plain negative and plain past, with the ある → ない exception."
        }
      ]
    },
    {
      id:"e3u3-l8",
      title:"Wants, “please don’t” and reasons: ～たい, ほしい, ～ないでください and から",
      minutes:60,
      hook:{
        q:"How do you say “I want to eat sushi”?",
        options:["すしが[食]{た}べたいです。", "すしが[食]{た}べるたいです。", "すしが[食]{た}べたいでした。", "すしがほしいたいです。"],
        answer:0,
        reveal:"**すしが[食]{た}べたいです。** たい joins the ます stem ([食]{た}べ), not the dictionary form. Then it behaves like an い-adjective, so its past is [食]{た}べたかったです, not ～たいでした. This lesson teaches ～たい and ほしい for wishes, ～ないでください for “please don’t”, and から for reasons."
      },
      goals:[
        "Say what you want to do with ～たい, and use it politely",
        "Say what thing you want with ～がほしいです, and choose between ほしい and ～たい",
        "Ask people not to do something with ～ないでください",
        "Give reasons with から"
      ],
      learn:[
        {
          h:"Saying what you want: ～たい",
          body:[
            "To say you want to do something, take the ます-form, remove ます, and add たい. What is left after removing ます is the [[masu-stem|ます stem]]; the result is the [[tai-form]].",
            {
              table:[
                ["ます-form", "～たい (meaning)"],
                ["[行]{い}きます", "[行]{い}きたい (want to go)"],
                ["[食]{た}べます", "[食]{た}べたい (want to eat)"],
                ["します", "したい (want to do)"],
                ["[来]{き}ます", "[来]{き}たい (want to come)"]
              ]
            }
          ]
        },
        {
          h:"～たい works like an い-adjective",
          body:[
            "～たい ends in い and conjugates exactly like an い-adjective. Add です to make it polite:",
            {
              list:[
                "[行]{い}きたいです: I want to go.",
                "[行]{い}きたくないです: I don’t want to go.",
                "[行]{い}きたかったです: I wanted to go.",
                "[行]{い}きたくなかったです: I didn’t want to go."
              ]
            },
            {
              ex:"[来年]{らいねん}、[日本]{にほん}へ[行]{い}きたいです。\nI want to go to Japan next year.\n\n[今日]{きょう}は[何]{なに}も[食]{た}べたくないです。\nI don’t want to eat anything today.\n\n[冷]{つめ}たい[水]{みず}が[飲]{の}みたいです。 / [冷]{つめ}たい[水]{みず}を[飲]{の}みたいです。\nI want to drink some cold water. (Both が and を are fine here.)",
              label:"～たい"
            }
          ]
        },
        {
          h:"Using ～たい with care",
          body:[
            "Three points about using it:",
            {
              list:[
                "**For your own wishes, or a question to a friend.** [何]{なに}が[食]{た}べたいですか (What do you want to eat?) is fine with friends and people at your own level.",
                "**Not for what other people want.** Japanese doesn’t normally state someone else’s wishes as a fact, because you can’t see inside their head. Instead of ✗ “ロドリゴさんはすしが[食]{た}べたいです” (it sounds as if you can read his mind), report what you know: ロドリゴさんはすしが[食]{た}べたいと[言]{い}っています (Rodrigo says he wants to eat sushi). You will meet another way, ～たがっています, at N4 (Unit 7, in the lesson on ～かた and ～たがる).",
                "**Not as an offer to someone senior.** [先生]{せんせい}、コーヒーが[飲]{の}みたいですか sounds as if you are asking about your teacher’s private wishes. Offer instead: [先生]{せんせい}、コーヒーはいかがですか (Would you like some coffee?)."
              ]
            }
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write these in polite Japanese with ～たい:",
            {ol:["I want to drink coffee. ([飲]{の}む)", "I don’t want to go. ([行]{い}く)", "I wanted to see it. ([見]{み}る)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Things you want: ほしい",
          body:[
            "**Answer to Your turn 1.** 1 コーヒーが[飲]{の}みたいです (or コーヒーを[飲]{の}みたいです). 2 [行]{い}きたくないです. 3 [見]{み}たかったです.",
            "～たい is for **actions** you want to do. For **things** you want to have, use ほしい, an い-adjective, with が:",
            {
              table:[
                ["Want", "Pattern and example"],
                ["a thing: noun が ほしいです", "[新]{あたら}しいパソコンがほしいです。\nI want a new computer."],
                ["to do something: ます stem + たいです", "[新]{あたら}しいパソコンを[買]{か}いたいです。\nI want to buy a new computer."]
              ]
            },
            "Both behave like い-adjectives: ほしくないです (don’t want), ほしかったです (wanted). And the same caution applies: they describe **your own** wishes, so don’t use them to state someone else’s."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write each wish in Japanese with ～たいです or ～がほしいです:",
            {ol:["I want a new phone. ([新]{あたら}しいスマホ)", "I want to buy a new phone.", "I want a cat. ([猫]{ねこ})", "I want to rest. ([休]{やす}む)"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Please don’t: ～ないでください",
          body:[
            "**Answer to Your turn 2.** 1 [新]{あたら}しいスマホがほしいです。 2 [新]{あたら}しいスマホを[買]{か}いたいです。 3 [猫]{ねこ}がほしいです。 4 [休]{やす}みたいです。 Things take ほしい with が; actions take ～たい.",
            "Add でください to the ない-form to ask someone **not** to do something.",
            {
              ex:"ここでたばこを[吸]{す}わないでください。\nPlease don’t smoke here.\n\nここに[荷物]{にもつ}を[置]{お}かないでください。\nPlease don’t leave your bags here.\n\n[忘]{わす}れないでください。\nPlease don’t forget.\n\n[心配]{しんぱい}しないでください。\nPlease don’t worry.",
              label:"～ないでください"
            },
            "[吸]{す}う (smoke, breathe in) ends in う, so its ない-form uses わ: [吸]{す}わない. Watch out for that one. [置]{お}く (put, leave) is a regular godan verb: [置]{お}かない. [荷物]{にもつ} means bags or luggage.",
            "Compare it with ～てはいけません from the lesson on requests and rules. ～てはいけません states a rule (“you must not”); ～ないでください makes a request (“please don’t”). Both appear on signs, but ～ないでください is softer. To someone who is worrying about you, [心配]{しんぱい}しないでください is kind; [心配]{しんぱい}してはいけません would sound like an order."
          ]
        },
        {
          h:"Giving reasons with から",
          body:[
            "After a sentence, から means “because” or “so”. The reason comes first, then から, then the result.",
            {
              ex:"[雨]{あめ}が[降]{ふ}っていますから、タクシーで[行]{い}きます。\nIt’s raining, so I’ll go by taxi.\n\n[明日]{あした}テストがありますから、[今晩]{こんばん}は[勉強]{べんきょう}します。\nI have a test tomorrow, so I’ll study tonight.\n\n[暑]{あつ}いですから、[窓]{まど}を[開]{あ}けてください。\nIt’s hot, so please open the window.",
              label:"Reason から result"
            },
            "Before から you can use the polite form ([暑]{あつ}いですから) or the plain form ([暑]{あつ}いから). Both are correct in a polite sentence; the polite form sounds a little more careful.",
            "After a noun or a な-adjective in the plain form, you need だ: [雨]{あめ}だから, [暇]{ひま}だから. Without it, [雨]{あめ}から means “from the rain”, which is a different から."
          ]
        },
        {
          h:"Asking why: どうして…？ …からです",
          body:[
            "To ask why, use どうして. To answer, put からです at the end:",
            {
              ex:"A: どうして[昨日]{きのう}[来]{き}ませんでしたか。\nB: [頭]{あたま}が[痛]{いた}かったからです。\nA: Why didn’t you come yesterday? B: Because I had a headache.",
              label:"どうして…？ …からです"
            },
            "Don’t confuse the two から. After a time or a place, から means “from”: [九時]{くじ}から (from nine o’clock), [駅]{えき}から (from the station). After a sentence, it means “because”. The glossary has both: [[particle-kara-made]] and [[kara-reason]].",
            {
              tip:"You will also hear ので for “because”. It sounds softer and is common in polite explanations and requests. Many N5 lists leave it for N4, though some textbooks teach it earlier; for now, から works in everyday situations."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Join each reason and result into one sentence with から. Keep the end polite.",
            {
              ol:[
                "[暑]{あつ}いです。 / [窓]{まど}を[開]{あ}けます。",
                "[明日]{あした}は[休]{やす}みです。 / [遅]{おそ}くまで[寝]{ね}ます。 (sleep until late)",
                "[頭]{あたま}が[痛]{いた}いです。 / [薬]{くすり}を[飲]{の}みます。"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Plain inside, polite at the end",
          body:[
            "**Answer to Your turn 3.** 1 [暑]{あつ}いですから、[窓]{まど}を[開]{あ}けます。 2 [明日]{あした}は[休]{やす}みですから、[遅]{おそ}くまで[寝]{ね}ます。 (or [休]{やす}みだから) 3 [頭]{あたま}が[痛]{いた}いですから、[薬]{くすり}を[飲]{の}みます。 (or [痛]{いた}いから). The reason always comes before から.",
            "When should you use plain forms in your own speech? For now, a simple rule works: in a sentence you say to someone, keep the **end** of the sentence polite (です or ます). Inside the sentence, before から or でください, the plain form is fine and normal:",
            {
              ex:"[明日]{あした}は[休]{やす}みだから、[映画]{えいが}を[見]{み}に[行]{い}きます。\nI have tomorrow off, so I’m going to see a movie. (Plain だから inside, polite ます at the end.)\n\n[大事]{だいじ}な[書類]{しょるい}ですから、なくさないでください。\nIt’s an important document, so please don’t lose it. (Polite ですから inside; the ない-form before でください.)",
              label:"Plain inside, polite at the end"
            },
            "Ending a sentence in the plain form (“[行]{い}く。”, “[食]{た}べた？”) makes it casual. That is how friends talk, and Unit 5 shows you how to do it well. Until then, a sentence that ends politely will never sound rude."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            {
              table:[
                ["Mistake and fix", "Why"],
                ["✗ [行]{い}くたいです\n✓ [行]{い}きたいです", "たい joins the ます stem: [行]{い}き."],
                ["✗ [行]{い}きたいでした\n✓ [行]{い}きたかったです", "～たい is an い-adjective: its past is ～たかった."],
                ["✗ [走]{はし}るないでください\n✓ [走]{はし}らないでください", "でください follows the ない-form."],
                ["✗ [休]{やす}みから、…\n✓ [休]{やす}みだから / [休]{やす}みですから", "After a noun, add だ or です before から."],
                ["✗ [自転車]{じてんしゃ}をほしいです。\n✓ [自転車]{じてんしゃ}がほしいです。", "The thing you want takes が with ほしい."]
              ]
            },
            "These patterns take practice. Mixing them up is part of learning, and each mistake you notice and fix makes the right form stronger. The reference pages are {{nai-and-ta-forms}} and {{requests-and-permission}}."
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l3-x4",
          after:4,
          type:"mcq",
          q:"How do you say “I want to go to Japan next year” politely?",
          options:[
            {t:"[来年]{らいねん}、[日本]{にほん}へ[行]{い}きたいです。", ok:true, why:"You take the ます stem [行]{い}き, add たい, and put です at the end to be polite."},
            {t:"[来年]{らいねん}、[日本]{にほん}へ[行]{い}くたいです。", why:"You add たい to the ます stem ([行]{い}き), not to the dictionary form."},
            {t:"[来年]{らいねん}、[日本]{にほん}へ[行]{い}きたいだです。", why:"～たい works like an い-adjective, so です comes right after it, with no だ."},
            {t:"[来年]{らいねん}、[日本]{にほん}へ[行]{い}きたかったです。", why:"～たかったです is past (“I wanted to go”), so it doesn’t fit with “next year”."}
          ]
        },
        {
          id:"e3u3-l3-x9",
          after:4,
          type:"type",
          q:"Rodrigo missed the festival because he had work. Type the missing ending for “wanted to”: 「お[祭]{まつ}りに[行]{い}き＿＿です。」",
          answer:"たかった",
          wrongs:[
            {v:"たいでした", why:"～たい ends in い and works like an い-adjective, so its past is ～たかった, and です stays です."},
            {v:"たい", why:"[行]{い}きたいです means “I want to go”. The festival is over, so use the past: [行]{い}きたかったです."}
          ],
          why:"～たい changes like an い-adjective: [行]{い}きたい → [行]{い}きたかった. Add です to be polite: [行]{い}きたかったです, “I wanted to go”.",
          accept:["たかった"],
          hint2:"～たい changes like an い-adjective. What is the past of [高]{たか}い?",
          book:"Rodrigo missed the festival. Fill the gap for “wanted to”: お祭りに行き＿＿です。"
        },
        {
          id:"e3u3-l8-x1",
          after:6,
          type:"type",
          q:"Type the missing particle: 「[新]{あたら}しい[靴]{くつ}＿＿ほしいです。」 (“I want new shoes.”)",
          answer:"が",
          hint2:"With ほしい, the thing you want is marked like the subject of an adjective.",
          wrongs:[
            {v:"を", why:"ほしい is an adjective, not a verb, so the thing you want takes が: [靴]{くつ}がほしいです."},
            {v:"に", why:"に marks a place, a time or a person you give to. The thing you want takes が."}
          ],
          why:"You say what you want, then が, then ほしいです: [新]{あたら}しい[靴]{くつ}がほしいです (I want new shoes).",
          book:"Fill the gap with a particle: 新しい靴＿＿ほしいです。"
        },
        {
          id:"e3u3-l3-x5",
          after:6,
          type:"mcq",
          q:"A school wants a sign that says “Please don’t run in the corridor” ([廊下]{ろうか}, corridor). Which is correct?",
          options:[
            {t:"[廊下]{ろうか}を[走]{はし}らないでください。", ok:true, why:"[走]{はし}る is a godan verb, so its ない-form is [走]{はし}らない. Then you add でください."},
            {t:"[廊下]{ろうか}を[走]{はし}るないでください。", why:"You need the ない-form before でください, not the dictionary form."},
            {t:"[廊下]{ろうか}を[走]{はし}りないでください。", why:"The form [走]{はし}りない doesn’t exist. In godan verbs, る changes to ら: [走]{はし}らない."},
            {t:"[廊下]{ろうか}を[走]{はし}ってください。", why:"This sign would say “Please run in the corridor”, which is the opposite of what the school wants."}
          ]
        },
        {
          id:"e3u3-l3-x10",
          after:6,
          type:"type",
          q:"A sign by the door of a store. Type the missing form of [吸]{す}う (smoke): 「ここでたばこを＿＿ください。」 (“Please don’t smoke here.”)",
          answer:"すわないで",
          wrongs:[
            {v:"すあないで", why:"In the ない-form, verbs that end in う change it to わ, not to あ: [吸]{す}わない."},
            {v:"すわない", why:"The で is missing. It goes between the ない-form and ください: [吸]{す}わないでください."},
            {v:"すって", why:"[吸]{す}ってください means “please smoke”. For “please don’t”, use the ない-form and add でください."}
          ],
          why:"～ないでください means “please don’t”. [吸]{す}う ends in う, so its ない-form is [吸]{す}わない (う → わ): [吸]{す}わないでください.",
          accept:["吸わないで"],
          hint2:"[吸]{す}う ends in う. In the ない-form, う becomes…",
          book:"A sign by a store door. Fill the gap with a form of 吸う (すう, smoke): ここでたばこを＿＿ください。"
        },
        {
          id:"e3u3-l8-x2",
          after:6,
          type:"mcq",
          say:"ここに荷物を置かないでください。",
          q:"Listen to a station announcement. What are you asked not to do?",
          options:[
            {
              t:"Leave your bags here",
              ok:true,
              why:"You heard: ここに[荷物]{にもつ}を[置]{お}かないでください。 [荷物]{にもつ} means bags or luggage, [置]{お}く means put or leave, and ～ないでください means “please don’t”."
            },
            {t:"Take your bags away", why:"The verb is [置]{お}かない, from [置]{お}く (put, leave). You are asked not to leave them here."},
            {t:"Sit here", why:"“Sit” would be [座]{すわ}る. The announcement is about [荷物]{にもつ}, bags or luggage."},
            {t:"Open your bags here", why:"“Open” would be [開]{あ}ける. The verb you heard is [置]{お}く, put or leave."}
          ],
          book:"In the app you hear: ここに荷物を置かないでください。 What are you asked not to do?"
        },
        {
          id:"e3u3-l3-x7",
          after:10,
          type:"mcq",
          q:"Which sentence means “I’m tired, so I’m going home”? ([疲]{つか}れました is the usual way to say “I’m tired”: the change has happened.)",
          options:[
            {t:"[疲]{つか}れましたから、[帰]{かえ}ります。", ok:true, why:"The reason ([疲]{つか}れました) comes before から, and the result ([帰]{かえ}ります) comes after."},
            {t:"[帰]{かえ}りますから、[疲]{つか}れました。", why:"Here the cause and the result have changed places: “I’m going home, so I’m tired”. The reason goes before から."},
            {t:"[疲]{つか}れましたから、[帰]{かえ}りました。", why:"The grammar is right, but this means “I was tired, so I went home”. The person has already gone home."},
            {t:"[疲]{つか}れましたまで、[帰]{かえ}ります。", why:"まで means “until”, not “because”."}
          ]
        },
        {
          id:"e3u3-l8-x3",
          after:10,
          type:"mcq",
          say:"雨が降っていますから、タクシーで行きます。",
          q:"Listen to Ana. Why is she taking a taxi?",
          options:[
            {
              t:"Because it is raining",
              ok:true,
              why:"You heard: [雨]{あめ}が[降]{ふ}っていますから、タクシーで[行]{い}きます。 The reason comes before から: it’s raining, so she’ll go by taxi."
            },
            {t:"Because she is late", why:"She didn’t mention time. The part before から is [雨]{あめ}が[降]{ふ}っています, “it’s raining”."},
            {t:"Because the station is far", why:"Ana doesn’t mention the station. The reason before から is the rain."},
            {t:"Because she is tired", why:"“I’m tired” would be [疲]{つか}れました. Her reason is the rain."}
          ],
          book:"In the app you hear: 雨が降っていますから、タクシーで行きます。 Why is Ana taking a taxi?"
        },
        {
          id:"e3u3-l3-x6",
          after:11,
          type:"spot",
          q:"Rodrigo sent this message to a friend. Tap each part with a **grammar mistake**.",
          ask:"has a grammar mistake",
          parts:[
            {
              t:"[昨日]{きのう}は[頭]{あたま}が[痛]{いた}いでしたから、",
              flag:true,
              why:"The past of an い-adjective uses かった: [痛]{いた}かったですから (or plain [痛]{いた}かったから). Many learners say [痛]{いた}いでした, but it’s a mistake."
            },
            {t:"[電話]{でんわ}しませんでした。", flag:false, why:"This part is right. It’s the polite past negative of [電話]{でんわ}する."},
            {t:"すみません。", flag:false, why:"Rodrigo’s apology is correct and sounds natural."},
            "\n",
            {
              t:"[今日]{きょう}は[雨]{あめ}から、",
              flag:true,
              why:"After a noun, you need だ or です before から: [雨]{あめ}だから or [雨]{あめ}ですから. [雨]{あめ}から would mean “from the rain”."
            },
            {t:"[公園]{こうえん}へ[行]{い}きません。", flag:false, why:"There’s no grammar mistake here. This is the result, and it comes after the reason."},
            {t:"[家]{いえ}で[映画]{えいが}を[見]{み}たいです。", flag:false, why:"This part is fine: Rodrigo added たいです to the ます stem [見]{み}."},
            "\n",
            {t:"[明日]{あした}は[暇]{ひま}ですから、", flag:false, why:"Rodrigo got this right, because you can use a polite form before から."},
            {t:"[一緒]{いっしょ}に[買]{か}い[物]{もの}に[行]{い}きませんか。", flag:false, why:"This part is correct. ～ませんか makes a polite invitation."}
          ]
        }
      ],
      apply:{
        intro:"Write about your own wishes and rules, using the forms from this lesson. Keep the notes for yourself.",
        tasks:[
          {
            t:"Write five wishes, with reasons",
            how:[
              "Write five sentences about things you want (or don’t want) to do or have this year, with ～たいです, ～たくないです or ～がほしいです.",
              "Add a reason with から to at least three of them. A model: [日本語]{にほんご}が[好]{す}きですから、[日本]{にほん}へ[行]{い}きたいです。",
              "Check yours. たい joins the ます stem, and the thing you want takes が with ほしい. The reason comes before から, and a noun or な-adjective has です or だ before から. Each sentence ends politely."
            ],
            write:"1… 2… 3… 4… 5…"
          },
          {
            t:"Make three “please don’t” signs",
            how:[
              "Think of three things you would like people not to do at home, at work or in a shared space.",
              "Write each as a sign with ～ないでください. A model: ここに[自転車]{じてんしゃ}を[止]{と}めないでください。 (Please don’t park your bike here. [止]{と}める means park or stop.)",
              "Rewrite one as a rule with ～てはいけません and notice how much firmer it sounds.",
              "Check yours. The verb before でください is in the ない-form, and verbs ending in う use わ ([吸]{す}わない)."
            ],
            write:"Sign 1… Sign 2… Sign 3… As a rule…"
          }
        ],
        proof:"Five wishes (three with reasons), and three signs with ～ないでください."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Desire and Suggestions”, section “Verbs you want to do with 「たい」”",
          note:"～たい and its い-adjective conjugation."
        },
        {
          book:"irodori",
          where:"Starter, topic “Holidays”, Lessons 17 “I went to see a movie.” and 18 “I want to go to a hot spring.”",
          note:"Talking about what you did and what you want to do, with audio."
        }
      ]
    },
    {
      id:"e3u3-l4",
      title:"Numbers and prices",
      minutes:40,
      hook:{
        q:"A price tag in a store says ¥10,000. How do you read it?",
        options:["いちまんえん", "じゅうせんえん", "いっせんえん", "せんまんえん"],
        answer:0,
        reveal:"**いちまんえん.** English counts large numbers in thousands, but Japanese counts them in ten-thousands: 10,000 is one まん. じゅうせんえん is a natural guess (ten thousands), but Japanese never says it that way. This lesson gives you the numbers, the sound changes in hundreds and thousands, and how to ask and say prices."
      },
      goals:[
        "Read and say numbers into the tens of thousands, including 300, 600, 800, 3,000 and 8,000, and prices in [円]{えん}",
        "Count everyday things up to ten with the native numbers and ～つ, and ask いくつ",
        "Ask and answer about prices with いくらですか"
      ],
      learn:[
        {
          h:"Numbers 1 to 10, and two ways of counting",
          body:[
            {
              lead:"Japanese has two sets of numbers. Most counting uses numbers borrowed from Chinese long ago (いち, に, さん…). A few words keep the older native Japanese numbers (ひとつ, ふたつ…)."
            },
            {
              table:[
                ["Number", "Reading (other readings); with ～つ"],
                ["1 [一]{いち}", "いち; ひとつ"],
                ["2 [二]{に}", "に; ふたつ"],
                ["3 [三]{さん}", "さん; みっつ"],
                ["4 [四]{よん}", "よん (し, よ); よっつ"],
                ["5 [五]{ご}", "ご; いつつ"],
                ["6 [六]{ろく}", "ろく; むっつ"],
                ["7 [七]{なな}", "なな (しち); ななつ"],
                ["8 [八]{はち}", "はち; やっつ"],
                ["9 [九]{きゅう}", "きゅう (く); ここのつ"],
                ["10 [十]{じゅう}", "じゅう; とお"]
              ]
            }
          ]
        },
        {
          h:"Two readings, and the native numbers",
          body:[
            "Zero is ゼロ or れい. 4, 7 and 9 have two readings each. When you count on your own, よん, なな and きゅう are the usual choices. But some words fix the reading, and you simply learn them: [四時]{よじ} (four o’clock), [九時]{くじ}, [四月]{しがつ} (April). Seven o’clock is usually [七時]{しちじ}, though ななじ is also heard. A later lesson in this unit covers time and dates.",
            "The native numbers with ～つ count general things, such as apples, boxes, ideas or questions, up to ten: りんごを[三]{みっ}つください (Three apples, please). From eleven on, people use the ordinary numbers without つ: じゅういち, じゅうに. To ask how many, say いくつ."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each one in hiragana in your notes:",
            {ol:["7 (the usual reading)", "9 (the usual reading)", "three things, with ～つ", "eight things, with ～つ", "“How many (things)?”"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Tens, hundreds and thousands",
          body:[
            "**Answer to Your turn 1.** 1 なな, 2 きゅう, 3 みっつ, 4 やっつ, 5 いくつ.",
            "Numbers above ten are built like a calculator display: [二十]{にじゅう} is “two tens”, [三十五]{さんじゅうご} is “three tens and five”. Then come [百]{ひゃく} (100), [千]{せん} (1,000) and [万]{まん} (10,000).",
            {
              table:[
                ["Number", "Reading and note"],
                ["100 [百]{ひゃく}", "ひゃく: not いちひゃく"],
                ["300 [三百]{さんびゃく}", "さんびゃく: ひ → び after さん"],
                ["600 [六百]{ろっぴゃく}", "ろっぴゃく: small っ, ひ → ぴ"],
                ["800 [八百]{はっぴゃく}", "はっぴゃく: small っ, ひ → ぴ"],
                ["1,000 [千]{せん}", "せん: usually not いっせん"],
                ["3,000 [三千]{さんぜん}", "さんぜん: せ → ぜ after さん"],
                ["8,000 [八千]{はっせん}", "はっせん: small っ"],
                ["10,000 [一万]{いちまん}", "いちまん: always いち before まん"]
              ]
            },
            "[何百]{なんびゃく} (how many hundreds) and [何千]{なんぜん} change like 3, because なん also ends in ん."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write these numbers in hiragana. Watch the sound changes in the table.",
            {ol:["35", "300", "680", "1,800", "3,000"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Ten thousand: counting in fours",
          body:[
            "**Answer to Your turn 2.** 1 さんじゅうご, 2 さんびゃく, 3 ろっぴゃくはちじゅう, 4 せんはっぴゃく, 5 さんぜん.",
            "The big difference from English is that Japanese groups large numbers in **fours**, not threes. 10,000 is one [万]{まん}, so 100,000 is [十万]{じゅうまん} (“ten man”) and 1,000,000 is [百万]{ひゃくまん}. 25,000 is [二万五千]{にまんごせん}. When you see a long number, count four digits from the right to find the まん.",
            {
              table:[
                ["Number", "Think of it as, and the reading"],
                ["20,000", "2 まん → にまん"],
                ["35,000", "3 まん 5 せん → さんまんごせん"],
                ["100,000", "10 まん → じゅうまん"],
                ["1,000,000", "100 まん → ひゃくまん"]
              ]
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write these numbers in hiragana. First find the まん: count four digits from the right.",
            {ol:["20,000", "15,000", "100,000", "36,000"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Prices: いくらですか",
          body:[
            "**Answer to Your turn 3.** 1 にまん, 2 いちまんごせん, 3 じゅうまん, 4 さんまんろくせん.",
            "Prices use [円]{えん} (yen): [百円]{ひゃくえん}, [千円]{せんえん}, [一万円]{いちまんえん}. Note [四円]{よえん} (4 yen). To ask the price, say いくらですか.",
            {
              ex:"A: このかばんはいくらですか。\nB: [八千円]{はっせんえん}です。\nA: How much is this bag? B: It’s 8,000 yen.\n\nコーヒーは[一]{ひと}つ[三百五十円]{さんびゃくごじゅうえん}です。\nCoffee is 350 yen a cup.",
              label:"Prices"
            },
            {
              tip:"Don’t mix up いくら and いくつ. いくら asks about money (how much?), and いくつ asks about a number of things (how many?). いくつ also asks someone’s age, but that use comes later."
            }
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l4-x11",
          after:3,
          type:"mcq",
          say:"みっつ",
          q:"Listen to Fumiko at a fruit stall. How many apples does she want?",
          options:[
            {t:"3", ok:true, why:"You heard みっつ ([三]{みっ}つ), which is the native number for three things."},
            {t:"6", why:"Six things is むっつ. You heard みっつ."},
            {t:"8", why:"Eight things is やっつ. You heard みっつ."},
            {t:"4", why:"Four things is よっつ. You heard みっつ."}
          ],
          book:"In the app you hear: みっつ. How many apples does Fumiko want?"
        },
        {
          id:"e3u3-l4-x12",
          after:5,
          type:"type",
          q:"Type 300 in hiragana.",
          answer:"さんびゃく",
          hint2:"After さん, which ends in ん, ひゃく changes its first sound.",
          wrongs:[{v:"さんひゃく", why:"After さん, ひ becomes び: さんびゃく."}, {v:"さんぴゃく", why:"You get ぴ after a small っ (ろっぴゃく, はっぴゃく). After ん, the sound is び: さんびゃく."}],
          why:"300 is さんびゃく: after ん, ひゃく becomes びゃく. [何百]{なんびゃく} changes in the same way.",
          book:"Write 300 in hiragana."
        },
        {
          id:"e3u3-l4-x13",
          after:5,
          type:"type",
          q:"Type 600 in hiragana.",
          answer:"ろっぴゃく",
          hint2:"6 shrinks to a small っ, and after っ the h-sound changes too.",
          wrongs:[
            {v:"ろくひゃく", why:"Before ひゃく, ろく gets shorter and becomes ろっ. After the small っ, ひ becomes ぴ."},
            {v:"ろくびゃく", why:"You get び after ん (さんびゃく). With 6 you need a small っ and ぴ: ろっぴゃく."},
            {v:"ろっひゃく", why:"After the small っ, ひ becomes ぴ: ろっぴゃく."}
          ],
          why:"600 is ろっぴゃく. You say a small っ, and then ひ becomes ぴ. 800 works the same way: はっぴゃく.",
          book:"Write 600 in hiragana."
        },
        {
          id:"e3u3-l4-x14",
          after:5,
          type:"match",
          q:"Match each number to its reading.",
          pairs:[
            ["100", "ひゃく", "You don’t say いちひゃく. The number 100 is just ひゃく."],
            ["800", "はっぴゃく", "はち gets shorter and becomes はっ, and then ひ becomes ぴ."],
            ["1,000", "せん", "People usually say just せん for 1,000, not いっせん."],
            ["8,000", "はっせん", "Before せん, はち gets shorter and becomes はっ."],
            ["3,000", "さんぜん", "After さん, せ becomes ぜ."]
          ]
        },
        {
          id:"e3u3-l4-x4",
          after:7,
          type:"number",
          q:"At a market, the seller tells Yến the price of a bicycle: にまんさんぜんごひゃくえん. Type the price as a number of yen.",
          answer:23500,
          tol:0,
          unit:"yen",
          why:"にまん is 2 × 10,000 = 20,000, さんぜん is 3,000 and ごひゃく is 500. Add them up: 20,000 + 3,000 + 500 = 23,500 yen.",
          wrongs:[
            {v:2350, tol:0, why:"You counted まん as 1,000. In Japanese, まん is 10,000, so にまん is 20,000."},
            {v:235000, tol:0, why:"You counted まん as 100,000. In Japanese, まん is 10,000, so にまん is 20,000."},
            {v:20350, tol:0, why:"さんぜん is 3,000 (three thousand), not 300 (さんびゃく)."}
          ]
        },
        {
          id:"e3u3-l4-x15",
          after:7,
          type:"number",
          say:"八千五百円です。",
          q:"Listen to the salesclerk. Type the price as a number of yen.",
          answer:8500,
          tol:0,
          unit:"yen",
          why:"You heard: [八千五百円]{はっせんごひゃくえん}です。 はっせん = 8,000 and ごひゃく = 500, so 8,000 + 500 = 8,500 yen.",
          wrongs:[
            {v:850, tol:0, why:"はっせん is 8,000 (eight thousand), not 800. 800 would be はっぴゃく."},
            {v:8050, tol:0, why:"ごひゃく is 500, not 50. 50 would be ごじゅう."},
            {v:80500, tol:0, why:"You didn’t hear まん in the price, so it must be under 10,000: 8,000 + 500."}
          ],
          book:"In the app you hear: 八千五百円です (はっせんごひゃくえんです). Write the price as a number of yen."
        },
        {
          id:"e3u3-l4-x16",
          after:7,
          type:"mcq",
          q:"In a store, you point at a bag and want to know the price. What do you say?",
          options:[
            {t:"このかばんはいくらですか。", ok:true, why:"いくら asks about money: “How much is this bag?”"},
            {t:"このかばんはいくつですか。", why:"いくつ asks how many things there are. For a price, ask いくら."},
            {t:"このかばんは[何]{なん}ですか。", why:"With this question you ask “What is this bag?”, not what it costs."},
            {t:"このかばんはどこですか。", why:"どこ means “where”, so you’d be asking where the bag is."}
          ]
        }
      ],
      apply:{
        intro:"You remember numbers better when you say them about real things. Keep the notes for yourself.",
        tasks:[
          {
            t:"Read prices aloud",
            how:[
              "Find six prices: on a receipt, a menu or a shopping website (any currency is fine; say it as if it were yen).",
              "Write each one in hiragana and say it aloud. Include at least one number with 300, 600, 800, 3,000 or 8,000, and one over 10,000. A model: ¥680 → ろっぴゃくはちじゅうえん.",
              "Check yours. 300 is さんびゃく, 600 is ろっぴゃく, 800 is はっぴゃく, 3,000 is さんぜん and 8,000 is はっせん. For numbers over 10,000, count four digits from the right to find the まん."
            ],
            write:"¥680 → ろっぴゃくはちじゅうえん …"
          },
          {
            t:"Count small things with ～つ",
            how:[
              "Count four kinds of everyday things around you, up to ten each: cups, apples, boxes, keys.",
              "Write a sentence for each with ～つ. A model: りんごが[三]{みっ}つあります。",
              "Check the native numbers in the table: ひとつ, ふたつ, みっつ… とお."
            ],
            write:"1… 2… 3… 4…"
          }
        ],
        proof:"Six prices written in hiragana and said aloud, and four sentences with ～つ."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Numbers and Counting”, sections “The Number System” and “Counting and Counters”",
          note:"Numbers, big numbers and counters, with sound-change tables."
        },
        {book:"irodori", where:"Starter, topic “At Stores”, Lesson 16 “How much is this?”", note:"Prices and shopping, with audio."}
      ]
    },
    {
      id:"e3u3-l9",
      title:"Counters and their sound changes",
      minutes:65,
      hook:{
        q:"Pencils ([鉛筆]{えんぴつ}) are counted with the counter ～ほん, written [本]{ほん}. How do you say “three pencils”?",
        options:["さんほん", "さんぼん", "さんぽん", "みっつほん"],
        answer:1,
        reveal:"**さんぼん.** The counter [本]{ほん} changes its first sound after some numbers: いっぽん (1), にほん (2), さんぼん (3), ろっぽん (6)… It looks chaotic, but it follows a few patterns that also apply to other counters. This lesson gives you the most common counters, their sound changes, and where the number goes in a sentence."
      },
      goals:[
        "Count with the right counter: ～つ, [人]{にん}, [枚]{まい}, [本]{ほん}, [匹]{ひき}, [階]{かい}, [回]{かい}, [分]{ふん} and [時]{じ}",
        "Predict the counter sound changes such as いっぽん, さんぼん and ろっぽん",
        "Put a number and counter in the right place in a sentence, including with あります and います"
      ],
      learn:[
        {
          h:"Counters: what they are and how to use them",
          body:[
            "In English you say “two sheets of paper” or “three cups of coffee”. Japanese does this with almost everything: a number is followed by a [[counter]] that shows what kind of thing is being counted.",
            {
              table:[
                ["Counter", "What it counts: examples"],
                ["～つ", "general things (up to 10): りんご, [箱]{はこ} (box), [質問]{しつもん} (question)"],
                ["～[人]{にん}", "people: [学生]{がくせい}, [友達]{ともだち}"],
                ["～[枚]{まい}", "flat, thin things: [紙]{かみ}, [切手]{きって}, シャツ, [皿]{さら} (plate), チケット"],
                ["～[本]{ほん}", "long, thin things: [鉛筆]{えんぴつ}, [傘]{かさ}, ペットボトル, [木]{き}"],
                ["～[匹]{ひき}", "small animals, fish, insects: [猫]{ねこ}, [犬]{いぬ}, [魚]{さかな}"],
                ["～[階]{かい}", "floors of a building: [三階]{さんがい} (third floor)"],
                ["～[回]{かい}", "times (how often): [二回]{にかい} (twice)"],
                ["～[分]{ふん}", "minutes: [五分]{ごふん} (five minutes)"],
                ["～[時]{じ}", "o’clock: [三時]{さんじ} (three o’clock)"]
              ]
            }
          ]
        },
        {
          h:"Where the number goes",
          body:[
            "The number and counter usually come **after** the noun and its particle, just before the verb:",
            {
              ex:"りんごを[三]{みっ}つ[買]{か}いました。\nI bought three apples.\n\n[切手]{きって}を[五枚]{ごまい}ください。\nFive stamps, please.\n\n[学生]{がくせい}が[二十人]{にじゅうにん}います。\nThere are twenty students.",
              label:"Where the number goes"
            },
            "To ask how many, put [何]{なん} in front of the counter: [何人]{なんにん}, [何枚]{なんまい}, [何本]{なんぼん}, [何匹]{なんびき}, [何階]{なんがい}, [何回]{なんかい}, [何分]{なんぷん}, [何時]{なんじ}. For ～つ, ask いくつ.",
            "People have special native readings for one and two: [一人]{ひとり} and [二人]{ふたり}. From three on, it’s regular: [三人]{さんにん}, [四人]{よにん} (not よんにん), [五人]{ごにん}…"
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Choose the counter for each, then write the number and counter in hiragana. None of these change their sound.",
            {ol:["3 T-shirts", "2 dogs", "5 students", "4 bottles"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"The sound changes",
          body:[
            "**Answer to Your turn 1.** 1 さんまい (～[枚]{まい}, flat things), 2 にひき (～[匹]{ひき}, small animals), 3 ごにん (～[人]{にん}, people), 4 よんほん (～[本]{ほん}, long, thin things).",
            "Some counters change their first sound after certain numbers. The changes look random at first, but they follow a pattern.",
            {
              list:[
                "**1, 6, 8 and 10** shrink to a [[sokuon]] before the counters in this unit that start with a k, h or f sound: いっかい, ろっかい, はっかい, じゅっかい. With 8, both forms are correct: はっかい and はちかい. (Counters starting with other sounds can behave differently; you will learn them as you meet them.)",
                "After that small っ, an **h-sound becomes p**: いっぽん, ろっぴき, じゅっぷん.",
                "After **3** and **[何]{なん}**, which end in ん, an h-sound becomes **b** with [本]{ほん} and [匹]{ひき} (さんぼん, なんびき), but **p** with [分]{ふん} (さんぷん, なんぷん). [分]{ふん} also becomes ぷん after 4: よんぷん. [階]{かい} (floor) can also voice after ん: さんがい, なんがい (さんかい and なんかい are also used).",
                "Counters that start with an m or n sound, such as [枚]{まい} and [人]{にん}, never change."
              ]
            },
            {
              fig:"<svg viewBox=\"0 0 340 364\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">Why いっぽん but さんぼん?</text><rect class=\"d-lup\" x=\"8\" y=\"32\" width=\"324\" height=\"88\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"58\">いち + ほん → いっぽん</text><text class=\"s\" x=\"20\" y=\"82\">1, 6, 8, 10 shrink to a small っ</text><text class=\"s\" x=\"20\" y=\"104\">after っ, h → p: ほ → ぽ</text><rect class=\"d-sage\" x=\"8\" y=\"128\" width=\"324\" height=\"88\" rx=\"8\" stroke-width=\"2\"/><text x=\"20\" y=\"154\">さん + ほん → さんぼん</text><text class=\"s\" x=\"20\" y=\"178\">after ん (3 and なん)</text><text class=\"s\" x=\"20\" y=\"200\">h → b: ほ → ぼ (but ふん → ぷん)</text><rect class=\"d-panel\" x=\"8\" y=\"224\" width=\"324\" height=\"66\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"250\">に + ほん → にほん</text><text class=\"s\" x=\"20\" y=\"274\">2, 4, 5, 7, 9: no change (but よんぷん)</text><rect class=\"d-panel\" x=\"8\" y=\"298\" width=\"324\" height=\"58\" rx=\"8\" stroke-width=\"1.5\"/><text x=\"20\" y=\"322\">まい, にん: never change</text><text class=\"s\" x=\"20\" y=\"344\">いちまい, ろくまい, はちまい</text></svg>",
              alt:"Four panels. One: いち plus ほん gives いっぽん; 1, 6, 8 and 10 shrink to a small っ, and after っ an h-sound becomes p. Two: さん plus ほん gives さんぼん; after ん (in 3 and なん) an h-sound becomes b, but ふん becomes ぷん. Three: に plus ほん gives にほん; 2, 4, 5, 7 and 9 cause no change (though 4 with ふん gives よんぷん). Four: まい and にん never change, as in いちまい, ろくまい, はちまい.",
              cap:"There are two kinds of change: after a small っ, h becomes p, and after ん, h becomes b. Some counters never change."
            }
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Use the rules to predict each reading. Write it in hiragana.",
            {ol:["1 + [本]{ほん}", "3 + [匹]{ひき}", "6 + [分]{ふん}", "10 + [本]{ほん}", "[何]{なん} + [本]{ほん}", "8 + [枚]{まい}"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"The counters in full",
          body:[
            "**Answer to Your turn 2.** 1 いっぽん, 2 さんびき, 3 ろっぷん, 4 じゅっぽん (also じっぽん), 5 なんぼん, 6 はちまい ([枚]{まい} never changes).",
            "Here are the counters of this unit in full. The question form is in the last row.",
            {
              table:[
                ["", "～[本]{ほん} · ～[匹]{ひき} · ～[分]{ふん}"],
                ["1", "いっぽん · いっぴき · いっぷん"],
                ["2", "にほん · にひき · にふん"],
                ["3", "さんぼん · さんびき · さんぷん"],
                ["4", "よんほん · よんひき · よんぷん"],
                ["5", "ごほん · ごひき · ごふん"],
                ["6", "ろっぽん · ろっぴき · ろっぷん"],
                ["7", "ななほん · ななひき · ななふん"],
                ["8", "はっぽん (はちほん) · はっぴき (はちひき) · はっぷん (はちふん)"],
                ["9", "きゅうほん · きゅうひき · きゅうふん"],
                ["10", "じゅっぽん · じゅっぴき · じゅっぷん"],
                ["how many?", "なんぼん · なんびき · なんぷん"]
              ]
            }
          ]
        },
        {
          h:"Floors, times and flat things",
          body:[
            {
              table:[
                ["", "～[階]{かい} (floor) · ～[回]{かい} (times) · ～[枚]{まい}"],
                ["1", "いっかい · いっかい · いちまい"],
                ["2", "にかい · にかい · にまい"],
                ["3", "さんがい (also さんかい) · さんかい · さんまい"],
                ["4", "よんかい · よんかい · よんまい"],
                ["5", "ごかい · ごかい · ごまい"],
                ["6", "ろっかい · ろっかい · ろくまい"],
                ["7", "ななかい · ななかい · ななまい"],
                ["8", "はっかい (はちかい) · はっかい (はちかい) · はちまい"],
                ["9", "きゅうかい · きゅうかい · きゅうまい"],
                ["10", "じゅっかい · じゅっかい · じゅうまい"],
                ["how many?", "なんがい (also なんかい) · なんかい · なんまい"]
              ]
            }
          ]
        },
        {
          h:"Things, people and o’clock",
          body:[
            {
              table:[
                ["", "～つ · ～[人]{にん} · ～[時]{じ}"],
                ["1", "ひとつ · ひとり · いちじ"],
                ["2", "ふたつ · ふたり · にじ"],
                ["3", "みっつ · さんにん · さんじ"],
                ["4", "よっつ · よにん · よじ"],
                ["5", "いつつ · ごにん · ごじ"],
                ["6", "むっつ · ろくにん · ろくじ"],
                ["7", "ななつ · ななにん (also しちにん) · しちじ (also ななじ)"],
                ["8", "やっつ · はちにん · はちじ"],
                ["9", "ここのつ · きゅうにん · くじ"],
                ["10", "とお · じゅうにん · じゅうじ"],
                ["how many?", "いくつ · なんにん · なんじ"]
              ]
            }
          ]
        },
        {
          h:"じゅっ or じっ, and where to start",
          body:[
            "With 10, modern speech mostly says じゅっ (じゅっぽん, じゅっぷん). Older materials and many dictionaries write じっ (じっぽん, じっぷん). The official list of everyday kanji readings ([常用漢字表]{じょうようかんじひょう}, 2010) accepts both, so both are correct.",
            {
              tip:"Don’t try to learn every cell at once. Learn the patterns, then learn ～つ, [人]{にん} and [本]{ほん} first: they are the ones you will use most. Come back to the tables when you need them."
            }
          ]
        },
        {
          h:"Counting what is there: あります and います",
          body:[
            "Counters are often used with [[aru-iru|あります and います]], the verbs of existence from Unit 2. Remember the split: あります for things and plants, います for people and animals.",
            {
              ex:"[机]{つくえ}の[上]{うえ}に[鉛筆]{えんぴつ}が[三本]{さんぼん}あります。\nThere are three pencils on the desk.\n\n[家]{いえ}に[猫]{ねこ}が[二匹]{にひき}います。\nWe have two cats at home. (Literally: at home there are two cats.)\n\nA: [教室]{きょうしつ}に[学生]{がくせい}が[何人]{なんにん}いますか。\nB: [十二人]{じゅうににん}います。\nA: How many students are in the classroom? B: There are twelve.",
              label:"Counting with あります and います"
            },
            "One with a counter, then も and a negative verb, means “not even one”: [一人]{ひとり}もいません (there isn’t a single person), [一枚]{いちまい}もありません (there isn’t a single sheet).",
            "For a building, the floor uses [階]{かい} with に: トイレは[二階]{にかい}にあります (The restroom is on the second floor). In Japan the ground floor is [一階]{いっかい}, so [二階]{にかい} is the floor above it. The reference page is {{existence-aru-iru}}."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write three sentences in your notes that count things in your room or your bag, with あります or います. Check that:",
            {
              list:[
                "each thing has the right counter",
                "the number and counter come after the particle, just before the verb",
                "you used あります for things and います for people and animals"
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answer to Your turn 3** (a model; yours will be different): [机]{つくえ}の[上]{うえ}にペンが[三本]{さんぼん}あります。 [部屋]{へや}に[猫]{ねこ}が[一匹]{いっぴき}います。 かばんの[中]{なか}に[切手]{きって}が[五枚]{ごまい}あります。",
            {
              table:[
                ["Mistake and fix", "Why"],
                ["✗ [猫]{ねこ}が[三本]{さんぼん}います。\n✓ [猫]{ねこ}が[三匹]{さんびき}います。", "Animals use [匹]{ひき}; [本]{ほん} is for long, thin things."],
                ["✗ [鉛筆]{えんぴつ}を[六本]{ろくほん}\n✓ [鉛筆]{えんぴつ}を[六本]{ろっぽん}", "Before an h-sound, 6 becomes a small っ, and h becomes p."],
                ["✗ [四人]{よんにん}\n✓ [四人]{よにん}", "Four people is よにん."],
                ["✗ [三百]{さんひゃく}\n✓ [三百]{さんびゃく}", "After さん, ひ → び."]
              ]
            },
            "People often forget counters, even advanced learners. If you get one wrong, people will still understand you. Say the number with the most common counter you know, and pick up the right one when you hear it. More in {{counters}}."
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l4-x2",
          after:3,
          type:"match",
          q:"Match each thing to the counter you use for it.",
          pairs:[
            ["[傘]{かさ} (umbrellas)", "～ほん (long, thin things)", "Umbrellas are long and thin, so you use ～ほん: [傘]{かさ}が[二本]{にほん}."],
            ["[切手]{きって} (stamps)", "～まい (flat, thin things)", "Stamps are flat and thin, so you use ～まい: [切手]{きって}を[五枚]{ごまい}."],
            ["[猫]{ねこ} (cats)", "～ひき (small animals)", "Cats are small animals, so they take ～ひき: [猫]{ねこ}が[三匹]{さんびき}."],
            ["[友達]{ともだち} (friends)", "～にん (people)", "You count people with ～にん: [友達]{ともだち}が[三人]{さんにん}. One and two are different: [一人]{ひとり}, [二人]{ふたり}."],
            ["りんご (apples)", "～つ (general things)", "For round, everyday objects like apples, you can use the general counter: [三]{みっ}つ."]
          ]
        },
        {
          id:"e3u3-l4-x1",
          after:5,
          type:"mcq",
          q:"Cheska wants six bottles of water. Bottles (ペットボトル) are counted with ～ほん. How does she say six bottles?",
          options:[
            {t:"ろっぽん", ok:true, why:"ろく gets shorter and becomes ろっ, and after the small っ, ほ becomes ぽ."},
            {t:"ろくほん", why:"When a counter starts with an h-sound, 6 changes. ろく becomes ろっ, and ほ becomes ぽ."},
            {t:"ろくぼん", why:"You get the b-sound after ん (さんぼん). After 6, you need a small っ and a p-sound: ろっぽん."},
            {t:"むっつほん", why:"You can’t combine the native numbers (ひとつ, むっつ…) with counters like [本]{ほん}."}
          ]
        },
        {
          id:"e3u3-l4-x3",
          after:5,
          type:"sort",
          q:"How does the counter ～ほん sound after each number? Sort them.",
          buckets:["～ぽん", "～ぼん", "～ほん"],
          items:[
            {t:"1 + ほん", b:0, why:"You say いっぽん, with a small っ, and after it the h-sound becomes p."},
            {t:"6 + ほん", b:0, why:"ろく becomes ろっ, and after the small っ the h-sound becomes p: ろっぽん."},
            {t:"10 + ほん", b:0, why:"Ten is じゅっぽん (or じっぽん). The h-sound becomes p after the small っ."},
            {t:"3 + ほん", b:1, why:"さん ends in ん, and after ん the h-sound becomes b: さんぼん."},
            {t:"なん + ほん (how many?)", b:1, why:"なん ends in ん, just like さん, so you say なんぼん."},
            {t:"2 + ほん", b:2, why:"The number 2 doesn’t change the sound, so you say にほん."},
            {t:"5 + ほん", b:2, why:"After 5 the counter stays the same: ごほん."},
            {t:"9 + ほん", b:2, why:"There’s no sound change after 9, so you say きゅうほん."}
          ]
        },
        {
          id:"e3u3-l4-x8",
          after:5,
          type:"type",
          q:"Kaito is buying three pencils. Pencils are long and thin, so they are counted with ～ほん. Type how he says “three of them” in hiragana: 「[鉛筆]{えんぴつ}を＿＿ください。」",
          answer:"さんぼん",
          wrongs:[
            {v:"さんほん", why:"After さん, ほん becomes ぼん: さんぼん."},
            {v:"さんぽん", why:"You use ぽん after 1, 6, 8 and 10 (いっぽん, ろっぽん, はっぽん, じゅっぽん). After 3, it’s ぼん."}
          ],
          why:"After 3, ほん has a voiced sound: さんぼん. The same thing happens in the question word [何本]{なんぼん}.",
          hint2:"After さん, which ends in ん, the h-sound of ほん changes.",
          book:"Kaito is buying three pencils (counted with ～ほん). Write “three of them” in hiragana: 鉛筆を＿＿ください。"
        },
        {
          id:"e3u3-l9-x1",
          after:8,
          type:"type",
          q:"Hana’s grandmother has six cats. Cats are counted with ～ひき. Type the number and counter in hiragana: 「[猫]{ねこ}が＿＿います。」",
          answer:"ろっぴき",
          hint2:"6 shrinks before an h-sound, and the h-sound changes after the small っ.",
          wrongs:[
            {v:"ろくひき", why:"Before ひき, ろく gets shorter and becomes ろっ. Then ひ becomes ぴ: ろっぴき."},
            {v:"ろくぴき", why:"ろく also gets shorter here and has a small っ: ろっぴき."},
            {v:"ろっひき", why:"After the small っ, ひ becomes ぴ: ろっぴき."},
            {v:"ろくびき", why:"You get び after ん (さんびき). After 6, the form is ろっぴき."}
          ],
          why:"Before ひき, ろく gets shorter and becomes ろっ. After っ, the h-sound becomes p: ろっぴき.",
          book:"Hana’s grandmother has six cats (counted with ～ひき). Write the number and counter in hiragana: 猫が＿＿います。"
        },
        {
          id:"e3u3-l9-x2",
          after:8,
          type:"mcq",
          say:"切手を五枚ください。",
          q:"Listen to a customer at a post office. What does she ask for?",
          options:[
            {t:"Five stamps", ok:true, why:"You heard: [切手]{きって}を[五枚]{ごまい}ください。 [切手]{きって} is stamps, and ごまい is five flat things."},
            {t:"Three stamps", why:"Three flat things would be さんまい. You heard ごまい."},
            {t:"Five envelopes", why:"The word you heard is [切手]{きって}, stamps. Envelopes are [封筒]{ふうとう}."},
            {t:"Five pens", why:"Pens are long and thin, so they take ～[本]{ほん}: ごほん. You heard ごまい, for flat things."}
          ],
          book:"In the app you hear: 切手を五枚ください。 What does the customer ask for?"
        },
        {
          id:"e3u3-l9-x3",
          after:11,
          type:"mcq",
          say:"うちに猫が三匹います。",
          q:"Listen to Hana talking about her home. How many cats does she have?",
          options:[
            {t:"3", ok:true, why:"You heard: うちに[猫]{ねこ}が[三匹]{さんびき}います。 さんびき means three small animals. After ん, ひ becomes び."},
            {t:"1", why:"One small animal is いっぴき. You heard さんびき."},
            {t:"6", why:"Six small animals is ろっぴき. You heard さんびき."},
            {t:"8", why:"Eight small animals is はっぴき. You heard さんびき."}
          ],
          book:"In the app you hear: うちに猫が三匹います。 How many cats does Hana have?"
        },
        {
          id:"e3u3-l9-x4",
          after:11,
          type:"type",
          q:"Ask how many people are in Ana’s family. Type the question word with its counter: 「アナさんの[家族]{かぞく}は＿＿ですか。」",
          answer:"なんにん",
          accept:["何人"],
          hint2:"To ask how many, put なん in front of the counter for people.",
          wrongs:[
            {v:"いくつ", why:"You use いくつ to ask about things. For people, use the people counter: [何人]{なんにん}."},
            {v:"なんめい", why:"なんめい is a very formal way to say “how many people”. In ordinary speech, ask [何人]{なんにん}."},
            {v:"だれ", why:"だれ means “who”. To ask how many people there are, use [何人]{なんにん}."}
          ],
          why:"When you put [何]{なん} before a counter, you ask “how many”: [何人]{なんにん} (how many people). Ana might answer [四人]{よにん}です.",
          book:"Ask how many people are in Ana’s family: アナさんの家族は＿＿ですか。 Write the question word with its counter in hiragana."
        },
        {
          id:"e3u3-l4-x6",
          after:11,
          type:"spot",
          q:"Min wrote notes about her home. The furigana shows how she says each number. Tap each part with a **counter mistake**.",
          ask:"has a counter mistake",
          parts:[
            {t:"[家族]{かぞく}は[四人]{よにん}です。", flag:false, why:"Min is right here, because four people is よにん."},
            "\n",
            {t:"[猫]{ねこ}が[二本]{にほん}います。", flag:true, why:"You count cats with [匹]{ひき}, so Min should write [二匹]{にひき}."},
            "\n",
            {t:"[部屋]{へや}は[三階]{さんがい}にあります。", flag:false, why:"This one is fine. The third floor is さんがい (you may also hear さんかい)."},
            "\n",
            {t:"[机]{つくえ}に[鉛筆]{えんぴつ}が[六本]{ろくほん}あります。", flag:true, why:"The counter is right, but the reading is wrong. 6 + [本]{ほん} is ろっぽん."},
            "\n",
            {t:"[切手]{きって}が[十枚]{じゅうまい}あります。", flag:false, why:"There’s no mistake here. [枚]{まい} never changes its sound, so ten is じゅうまい."},
            "\n",
            {
              t:"[週]{しゅう}に[三回]{さんがい}ジムへ[行]{い}きます。",
              flag:true,
              why:"The reading is wrong. For [回]{かい} (times) you say さんかい. Only [階]{かい} (floor) has the reading さんがい."
            },
            "\n",
            {t:"りんごが[三]{みっ}つあります。", flag:false, why:"Min can count apples with the general counter, so [三]{みっ}つ is right."}
          ]
        }
      ],
      apply:{
        intro:"Count real things around you. Saying the numbers aloud helps you remember them. Keep the notes for yourself.",
        tasks:[
          {
            t:"Count things at home or at work",
            how:[
              "Pick eight kinds of things around you that this lesson’s counters cover: pens, umbrellas, sheets of paper, plates, people, pets, boxes, bottles. For anything else, ～つ is the safe choice.",
              "For each, write a sentence with the right counter and あります or います. A model: [机]{つくえ}の[上]{うえ}にペンが[三本]{さんぼん}あります。",
              "Check every reading against the tables in this lesson: 1, 6, 8 and 10 shrink before an h-sound; after ん, ほん and ひき become ぼん and びき. Then say each sentence aloud."
            ],
            write:"1… 2… 3… 4… 5… 6… 7… 8…"
          }
        ],
        proof:"Eight counter sentences about real things, checked against the tables."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Numbers and Counting”, sections “The Number System” and “Counting and Counters”",
          note:"Numbers, big numbers and counters, with sound-change tables."
        }
      ]
    },
    {
      id:"e3u3-l10",
      title:"Comparisons: より, のほう and いちばん",
      minutes:40,
      hook:{
        q:"「バスより[電車]{でんしゃ}のほうが[速]{はや}いです。」 Which is faster?",
        options:["The train", "The bus", "They are the same.", "The sentence doesn’t say."],
        answer:0,
        reveal:"**The train.** より means “than”, so バスより is “than the bus”. のほうが marks the winner: [電車]{でんしゃ}のほうが[速]{はや}い, “the train is faster”. It’s easy to pick the bus, because it comes first. In Japanese, word order doesn’t decide the winner; the particles do. This lesson teaches より, のほう and いちばん."
      },
      goals:[
        "Compare two or more things with より, のほう and いちばん",
        "Ask which of two with どちら and answer with のほう",
        "Say which is the most with ～の[中]{なか}で～がいちばん"
      ],
      learn:[
        {
          h:"Comparing two things: より",
          body:[
            "To compare two things, use より (than):",
            {
              ex:"このかばんはあのかばんより[高]{たか}いです。\nThis bag is more expensive than that bag.\n\n[今日]{きょう}は[昨日]{きのう}より[寒]{さむ}いです。\nToday is colder than yesterday.",
              label:"A は B より…"
            },
            "The pattern is **A は B より [adjective] です**: A is more [adjective] than B. より goes after the thing you compare **against**. Japanese adjectives have no special “-er” form, so [高]{たか}い can mean “expensive” or “more expensive”, depending on the sentence."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each comparison in Japanese with より:",
            {
              ol:[
                "This bag is cheaper than that bag. ([安]{やす}い)",
                "Today is hotter than yesterday. ([暑]{あつ}い)",
                "Tokyo is bigger than Osaka. ([大]{おお}きい)"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Which of two? どちら and のほう",
          body:[
            "**Answer to Your turn 1.** 1 このかばんはあのかばんより[安]{やす}いです。 2 [今日]{きょう}は[昨日]{きのう}より[暑]{あつ}いです。 3 [東京]{とうきょう}は[大阪]{おおさか}より[大]{おお}きいです。",
            "To ask about two things, use どちら, the ど-word for choosing between two (see [[ko-so-a-do]]). Answer with のほう (“the side of…”):",
            {
              ex:"A: [電車]{でんしゃ}とバスと、どちらが[速]{はや}いですか。\nB: [電車]{でんしゃ}のほうが[速]{はや}いです。\nA: Which is faster, the train or the bus? B: The train is faster.\n\nA: [犬]{いぬ}と[猫]{ねこ}と、どちらが[好]{す}きですか。\nB: どちらも[好]{す}きです。\nA: Which do you like better, dogs or cats? B: I like both.",
              label:"どちら and のほう"
            },
            "You can also combine より and のほう in one statement: バスより[電車]{でんしゃ}のほうが[速]{はや}いです (The train is faster than the bus).",
            "In casual speech, どちら often becomes どっち: コーヒーとお[茶]{ちゃ}と、どっちが[好]{す}き？ Use どちら when you speak politely."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Answer or ask in Japanese:",
            {
              ol:[
                "[肉]{にく}と[魚]{さかな}と、どちらが[好]{す}きですか。 (You prefer fish.)",
                "[山]{やま}と[海]{うみ}と、どちらが[好]{す}きですか。 (You like both.)",
                "Ask: “Which is cheaper, the bus or the train?”"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"The most: ～の[中]{なか}で～がいちばん",
          body:[
            "**Answer to Your turn 2.** 1 [魚]{さかな}のほうが[好]{す}きです。 2 どちらも[好]{す}きです。 3 バスと[電車]{でんしゃ}と、どちらが[安]{やす}いですか。",
            "For three or more, use ～の[中]{なか}で (“among…”) and いちばん (“the most”), with a question word that fits: [何]{なに} for things, だれ for people, どこ for places, いつ for times.",
            {
              ex:"A: [果物]{くだもの}の[中]{なか}で、[何]{なに}がいちばん[好]{す}きですか。\nB: いちごがいちばん[好]{す}きです。\nA: Which fruit do you like best? B: I like strawberries best.\n\nA: [家族]{かぞく}の[中]{なか}で、だれがいちばん[背]{せ}が[高]{たか}いですか。\nB: [父]{ちち}がいちばん[高]{たか}いです。\nA: Who is the tallest in your family? B: My father is.",
              label:"いちばん"
            },
            "Question words take が, never は: どちらが, [何]{なに}が, だれが. The answer keeps が: [電車]{でんしゃ}のほうが, いちごが. The glossary entry is [[comparison-yori]]."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Write two いちばん questions in your notes, and answer each one about yourself. Check that:",
            {
              list:[
                "the group comes first, with ～の[中]{なか}で",
                "the question word fits ([何]{なに} for things, だれ for people, どこ for places, いつ for times) and takes が",
                "your answer keeps が and いちばん"
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Common mistakes",
          body:[
            "**Answer to Your turn 3** (a model; yours will be different): [季節]{きせつ}の[中]{なか}で、いつがいちばん[好]{す}きですか。 → [秋]{あき}がいちばん[好]{す}きです。 [料理]{りょうり}の[中]{なか}で、[何]{なに}がいちばん[好]{す}きですか。 → カレーがいちばん[好]{す}きです。",
            {
              table:[
                ["Mistake and fix", "Why"],
                ["✗ [電車]{でんしゃ}とバスと、どれが[速]{はや}いですか。\n✓ …どちらが[速]{はや}いですか。", "For a choice between two, use どちら. どれ is for three or more."],
                ["✗ [何]{なに}はいちばん[好]{す}きですか。\n✓ [何]{なに}がいちばん[好]{す}きですか。", "Question words take が, never は."],
                [
                  "✗ [冬]{ふゆ}より[好]{す}きです。 (meaning “I like winter better”)\n✓ [冬]{ふゆ}のほうが[好]{す}きです。",
                  "より marks the loser: “more than winter”. The winner takes のほうが."
                ],
                [
                  "✗ [東京]{とうきょう}は[大阪]{おおさか}より[大]{おお}きいのほうです。\n✓ [東京]{とうきょう}のほうが[大阪]{おおさか}より[大]{おお}きいです。",
                  "のほう goes right after the winner, with が, not at the end."
                ]
              ]
            },
            {key:"Two things: A は B より～ and A のほうが～, asked with どちら. Three or more: ～の[中]{なか}で～がいちばん～, asked with a question word + が."}
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l4-x10",
          after:2,
          type:"type",
          q:"Type the missing particle: 「[今日]{きょう}は[昨日]{きのう}＿＿[寒]{さむ}いです。」 (“Today is colder than yesterday.”)",
          answer:"より",
          wrongs:[
            {
              v:"のほうが",
              why:"You use のほうが for the thing that comes out ahead, so here for the colder day. Today is compared with [昨日]{きのう}, so [昨日]{きのう} takes より."
            },
            {v:"から", why:"から means “from” or “because”. “Than” is より."}
          ],
          why:"より means “than”, and it goes after the thing you compare against: A は B より… means “A is more … than B”.",
          accept:["より"],
          hint2:"“Than” is a short particle that goes after the thing you compare against.",
          book:"Fill the gap with a particle: 今日は昨日＿＿寒いです。 (Today is colder than yesterday.)"
        },
        {
          id:"e3u3-l4-x5",
          after:4,
          type:"mcq",
          q:"How do you ask “Which is bigger, Tokyo or Osaka?”",
          options:[
            {t:"[東京]{とうきょう}と[大阪]{おおさか}と、どちらが[大]{おお}きいですか。", ok:true, why:"You use どちら to ask about a choice between two things, and it takes が."},
            {t:"[東京]{とうきょう}と[大阪]{おおさか}と、どれが[大]{おお}きいですか。", why:"You use どれ to choose from three or more things. For two, use どちら."},
            {t:"[東京]{とうきょう}と[大阪]{おおさか}と、どちらは[大]{おお}きいですか。", why:"Question words take が, not は: どちらが."},
            {
              t:"[東京]{とうきょう}は[大阪]{おおさか}より[大]{おお}きいですか。",
              why:"This sentence is correct, but it’s a yes–no question (“Is Tokyo bigger than Osaka?”). It doesn’t ask “Which is bigger?”."
            }
          ]
        },
        {
          id:"e3u3-l4-x7",
          after:4,
          type:"mcq",
          q:"A friend asks: [夏]{なつ}と[冬]{ふゆ}と、どちらが[好]{す}きですか。 You prefer winter. What do you answer?",
          options:[
            {t:"[冬]{ふゆ}のほうが[好]{す}きです。", ok:true, why:"When someone asks you a どちら question, you answer with のほう: “I like winter better.”"},
            {t:"[冬]{ふゆ}より[好]{す}きです。", why:"より means “than”, so you’re saying “I like (it) more than winter”. That’s the opposite of what you mean."},
            {t:"[冬]{ふゆ}のほうが[好]{す}きじゃないです。", why:"With this answer you say that you like winter **less**."},
            {t:"どちらも[好]{す}きです。", why:"With this answer you say that you like both equally, but you prefer winter."}
          ]
        },
        {
          id:"e3u3-l4-x9",
          after:4,
          type:"type",
          q:"Toby asks Yến which she likes better. Type the missing question word: 「コーヒーとお[茶]{ちゃ}と、＿＿が[好]{す}きですか。」",
          answer:["どちら", "どっち"],
          wrongs:[
            {v:"どれ", why:"You use どれ to choose from three or more things. For a choice between two, use どちら."},
            {v:"なに", why:"[何]{なに} asks “what?” in general. When you name two choices, ask with どちら."}
          ],
          why:"Between two things, ask with どちら (casually どっち), and answer with のほう: 「お[茶]{ちゃ}のほうが[好]{す}きです。」",
          hint2:"This question word is for a choice between two.",
          book:"Fill the gap with a question word: コーヒーとお茶と、＿＿が好きですか。"
        },
        {
          id:"e3u3-l10-x1",
          after:4,
          type:"mcq",
          say:"コーヒーよりお茶のほうが好きです。",
          q:"Listen to Yến. Which does she like better?",
          options:[
            {
              t:"Tea",
              ok:true,
              why:"You heard: コーヒーよりお[茶]{ちゃ}のほうが[好]{す}きです。 Yến puts のほうが after the one she likes better, お[茶]{ちゃ} (tea). コーヒーより means “than coffee”."
            },
            {t:"Coffee", why:"コーヒー comes before より, so Yến is comparing tea with it: “more than coffee”."},
            {t:"She likes both the same.", why:"For this, Yến would say どちらも[好]{す}きです. She chose one of them with のほうが."},
            {t:"She doesn’t like either.", why:"Yến said [好]{す}きです, “I like”, about the one that has のほうが."}
          ],
          book:"In the app you hear: コーヒーよりお茶のほうが好きです。 Which does Yến like better?"
        },
        {
          id:"e3u3-l10-x2",
          after:6,
          type:"type",
          q:"Type the missing particle: 「[家族]{かぞく}の[中]{なか}で、だれ＿＿いちばん[背]{せ}が[高]{たか}いですか。」 (“Who is the tallest in your family?”)",
          answer:"が",
          hint2:"Question words never take は.",
          wrongs:[
            {v:"は", why:"Question words take が, never は: だれが."},
            {v:"を", why:"を marks the object of a verb. When you ask “who is…”, the question word takes が."}
          ],
          why:"Question words take が: だれがいちばん[背]{せ}が[高]{たか}いですか。 You keep が in the answer too: [父]{ちち}がいちばん[高]{たか}いです。",
          book:"Fill the gap with a particle: 家族の中で、だれ＿＿いちばん背が高いですか。"
        },
        {
          id:"e3u3-l10-x3",
          after:6,
          type:"order",
          q:"Put the parts in order to ask “Which fruit do you like best?”",
          items:[
            {t:"[果物]{くだもの}の[中]{なか}で、", why:"The group comes first: “among fruits”."},
            {t:"[何]{なに}が", why:"Next comes the question word, with が."},
            {t:"いちばん", why:"いちばん (the most) comes before the adjective."},
            {t:"[好]{す}きですか。", why:"The adjective and ですか end the question."}
          ]
        },
        {
          id:"e3u3-l10-x4",
          after:6,
          type:"mcq",
          say:"季節の中で、春がいちばん好きです。",
          q:"Listen to Kaito. What does he say?",
          options:[
            {
              t:"He likes spring best of all the seasons.",
              ok:true,
              why:"You heard: [季節]{きせつ}の[中]{なか}で、[春]{はる}がいちばん[好]{す}きです。 The pattern ～の[中]{なか}で～がいちばん means “the most, among…”, so Kaito likes spring the most."
            },
            {t:"He likes spring more than summer.", why:"Kaito didn’t compare two seasons with より. He used いちばん (the most) to choose from all the seasons."},
            {t:"He likes every season.", why:"For this, Kaito would say どの[季節]{きせつ}も[好]{す}きです. He picked one season: [春]{はる}がいちばん."},
            {t:"He likes spring least.", why:"いちばん[好]{す}き means “like most”. “Least” would need a different word."}
          ],
          book:"In the app you hear: 季節の中で、春がいちばん好きです。 What does Kaito say?"
        }
      ],
      apply:{
        intro:"Compare things from your own life. Keep the notes for yourself.",
        tasks:[
          {
            t:"Compare things you know",
            how:[
              "Write three sentences comparing two things with より or のほう: two cities, two foods, two seasons. A model: [夏]{なつ}より[冬]{ふゆ}のほうが[好]{す}きです。",
              "Write two いちばん questions and answer them. A model: [果物]{くだもの}の[中]{なか}で、[何]{なに}がいちばん[好]{す}きですか。 → いちごがいちばん[好]{す}きです。",
              "Check yours. より follows the thing you compare against, のほうが follows the winner, and question words take が."
            ],
            write:"Comparisons… いちばん questions and answers…"
          }
        ],
        proof:"Three comparison sentences and two いちばん questions with answers."
      },
      read:[{book:"taekim", where:"“Using 「方」 and 「よる」”, section “Using 「より」 for comparisons”", note:"Comparisons with のほう and より."}]
    },
    {
      id:"e3u3-l5",
      title:"Telling the time, days and dates",
      minutes:55,
      hook:{
        q:"On a Japanese calendar, the 20th of the month has a special reading. Which is it?",
        options:["はつか", "はたち", "ふたとおか", "にじゅうか"],
        answer:0,
        reveal:"**はつか.** The first ten days of the month, the 14th, the 20th and the 24th have special readings. Most of them are built on the native Japanese numbers, such as ふつか (2nd) and みっか (3rd). はたち is a different word: it means twenty years old. Most other dates are regular: じゅうごにち (15th), にじゅういちにち (21st). This lesson gives you the time, days, months and dates you need for N5. The next lesson adds how long and how often."
      },
      goals:[
        "Tell the time with [時]{じ}, [分]{ふん}, [半]{はん}, [午前]{ごぜん} and [午後]{ごご}",
        "Say the days of the week, the months and the dates, including the special readings such as ついたち and はつか",
        "Use に with times and dates, leave it out with words such as [明日]{あした}, and use から～まで for ranges"
      ],
      learn:[
        {
          h:"Telling the time",
          body:[
            {lead:"Time uses two counters you met in the counters lesson: [時]{じ} for the hour and [分]{ふん} for the minutes."},
            {ex:"A: [今]{いま}、[何時]{なんじ}ですか。\nB: [三時十五分]{さんじじゅうごふん}です。\nA: What time is it now? B: It’s 3:15.", label:"[何時]{なんじ}ですか"},
            {
              table:[
                ["Time", "Watch out"],
                ["4:00 [四時]{よじ}", "not よんじ"],
                ["7:00 [七時]{しちじ}", "usually しち (ななじ is also heard)"],
                ["9:00 [九時]{くじ}", "く, not きゅう"],
                ["4:04 [四時四分]{よじよんぷん}", "よ for the hour, よん for the minutes"],
                ["9:09 [九時九分]{くじきゅうふん}", "く for the hour, きゅう for the minutes"],
                ["10:10 [十時十分]{じゅうじじゅっぷん}", "also じっぷん"]
              ]
            }
          ]
        },
        {
          h:"Half past, a.m., p.m. and “about”",
          body:[
            "[半]{はん} means half past: [六時半]{ろくじはん} (6:30). [午前]{ごぜん} (a.m.) and [午後]{ごご} (p.m.) come **before** the time: [午後二時]{ごごにじ} (2 p.m.). Schedules and many digital displays also use the 24-hour clock: [十八時]{じゅうはちじ} is 6 p.m.",
            "ごろ after a time means “at about”: [七時]{しちじ}ごろ[起]{お}きます (I get up at about seven).",
            "Words for times, days and dates, such as [三時]{さんじ}, [明日]{あした} and [毎朝]{まいあさ}, are called [[time-expression|time expressions]]. Where they go and which particle they take is explained below."
          ]
        },
        {
          h:"Your turn 1",
          body:["Write each time in hiragana:", {ol:["4:00", "9:30", "7:15", "2 p.m."]}, "The answers are at the start of the next part."]
        },
        {
          h:"Days of the week and nearby days",
          body:[
            "**Answer to Your turn 1.** 1 よじ, 2 くじはん, 3 しちじじゅうごふん (also ななじじゅうごふん), 4 ごごにじ. For 2 p.m., [午後]{ごご} comes before the time.",
            {
              table:[
                ["Day", "Kanji meaning"],
                ["[月曜日]{げつようび}", "moon"],
                ["[火曜日]{かようび}", "fire"],
                ["[水曜日]{すいようび}", "water"],
                ["[木曜日]{もくようび}", "tree, wood"],
                ["[金曜日]{きんようび}", "gold, metal"],
                ["[土曜日]{どようび}", "earth, soil"],
                ["[日曜日]{にちようび}", "sun"]
              ]
            },
            "Ask with [何曜日]{なんようび}ですか (What day of the week is it?). The kanji of the days are also some of the first N5 kanji, so this table doubles as kanji practice for Unit 4."
          ]
        },
        {
          h:"Yesterday, today and tomorrow",
          body:[
            {
              table:[
                ["", "Last · this · next"],
                ["day", "[昨日]{きのう} (yesterday) · [今日]{きょう} (today) · [明日]{あした} (tomorrow)"],
                ["week", "[先週]{せんしゅう} · [今週]{こんしゅう} · [来週]{らいしゅう}"],
                ["month", "[先月]{せんげつ} · [今月]{こんげつ} · [来月]{らいげつ}"],
                ["year", "[去年]{きょねん} · [今年]{ことし} · [来年]{らいねん}"]
              ]
            },
            "[今日]{きょう}, [明日]{あした}, [昨日]{きのう} and [今年]{ことし} have special readings for the whole word, so you can’t build them from the readings of each kanji. Just learn them as words. (In formal speech you may also hear あす for [明日]{あした}.)"
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write the answer in hiragana:",
            {ol:["the day after Wednesday", "the day before Monday", "next week", "last year"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Months and dates",
          body:[
            "**Answer to Your turn 2.** 1 もくようび ([木曜日]{もくようび}), 2 にちようび ([日曜日]{にちようび}), 3 らいしゅう ([来週]{らいしゅう}), 4 きょねん ([去年]{きょねん}).",
            "Months are easy: the number plus [月]{がつ}. Only three need care: [四月]{しがつ} (April), [七月]{しちがつ} (July) and [九月]{くがつ} (September). Ask with [何月]{なんがつ}.",
            "Dates use [日]{にち} after the number, but the first ten days and three later dates have old native readings:",
            {
              fig:"<svg viewBox=\"0 0 340 306\"><text x=\"170\" y=\"20\" text-anchor=\"middle\">Dates with special readings</text><rect class=\"d-lup\" x=\"8\" y=\"32\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"54\">1st</text><text x=\"64\" y=\"54\">ついたち</text><rect class=\"d-lup\" x=\"8\" y=\"70\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"92\">2nd</text><text x=\"64\" y=\"92\">ふつか</text><rect class=\"d-lup\" x=\"8\" y=\"108\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"130\">3rd</text><text x=\"64\" y=\"130\">みっか</text><rect class=\"d-lup\" x=\"8\" y=\"146\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"168\">4th</text><text x=\"64\" y=\"168\">よっか</text><rect class=\"d-lup\" x=\"8\" y=\"184\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"18\" y=\"206\">5th</text><text x=\"64\" y=\"206\">いつか</text><rect class=\"d-lup\" x=\"174\" y=\"32\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"54\">6th</text><text x=\"230\" y=\"54\">むいか</text><rect class=\"d-lup\" x=\"174\" y=\"70\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"92\">7th</text><text x=\"230\" y=\"92\">なのか</text><rect class=\"d-lup\" x=\"174\" y=\"108\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"130\">8th</text><text x=\"230\" y=\"130\">ようか</text><rect class=\"d-lup\" x=\"174\" y=\"146\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"168\">9th</text><text x=\"230\" y=\"168\">ここのか</text><rect class=\"d-lup\" x=\"174\" y=\"184\" width=\"158\" height=\"34\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"184\" y=\"206\">10th</text><text x=\"230\" y=\"206\">とおか</text><rect class=\"d-rose\" x=\"8\" y=\"228\" width=\"104\" height=\"52\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"60\" y=\"248\" text-anchor=\"middle\">14th</text><text x=\"60\" y=\"270\" text-anchor=\"middle\">じゅうよっか</text><rect class=\"d-rose\" x=\"118\" y=\"228\" width=\"104\" height=\"52\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"170\" y=\"248\" text-anchor=\"middle\">20th</text><text x=\"170\" y=\"270\" text-anchor=\"middle\">はつか</text><rect class=\"d-rose\" x=\"228\" y=\"228\" width=\"104\" height=\"52\" rx=\"6\" stroke-width=\"1.5\"/><text class=\"s\" x=\"280\" y=\"248\" text-anchor=\"middle\">24th</text><text x=\"280\" y=\"270\" text-anchor=\"middle\">にじゅうよっか</text><text class=\"s\" x=\"170\" y=\"298\" text-anchor=\"middle\">All other dates: number + にち</text></svg>",
              alt:"Dates with special readings: 1st ついたち, 2nd ふつか, 3rd みっか, 4th よっか, 5th いつか, 6th むいか, 7th なのか, 8th ようか, 9th ここのか, 10th とおか; and 14th じゅうよっか, 20th はつか, 24th にじゅうよっか. All other dates are the number plus にち.",
              cap:"Thirteen dates to learn by heart. Everything else is regular."
            },
            "The other dates are regular: [十一日]{じゅういちにち}, [十五日]{じゅうごにち}, [三十日]{さんじゅうにち}. Two of them use the readings you know from the clock: [十七日]{じゅうしちにち} and [十九日]{じゅうくにち}. Ask with [何日]{なんにち}.",
            "Dates go from big to small: year, month, day, then the day of the week. For example, Saturday, November 7, 2026, is written [2026年]{にせんにじゅうろくねん}[11月]{じゅういちがつ}[7日]{なのか}([土]{ど}). Numbers in dates are usually written with ordinary digits like these.",
            {
              warn:"The same kanji [一日]{ついたち} are read ついたち when they mean “the 1st” and いちにち when they mean “one day” (a period of time): [一日]{いちにち}[中]{じゅう}[雨]{あめ}でした (It rained all day). The other native forms do both jobs: [二日]{ふつか} is both “the 2nd” and “two days”."
            }
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Say these dates in Japanese and write them in hiragana. Each one has a special reading.",
            {ol:["April 1", "June 6", "September 20", "July 14"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"When: に with times and dates",
          body:[
            "**Answer to Your turn 3.** 1 しがつついたち, 2 ろくがつむいか, 3 くがつはつか, 4 しちがつじゅうよっか. Notice the months too: April, July and September use し, しち and く.",
            "Use に with clock times, dates, months and years: [七時]{しちじ}に[起]{お}きます, [五月]{ごがつ}に[日本]{にほん}へ[行]{い}きます, [2020年]{にせんにじゅうねん}に[結婚]{けっこん}しました. With days of the week, に is common, but people often leave it out in conversation: [日曜日]{にちようび}(に)[会]{あ}いましょう.",
            "Do **not** use に with words that are relative to now: [今日]{きょう}, [明日]{あした}, [昨日]{きのう}, [今]{いま}, [毎日]{まいにち}, [来週]{らいしゅう}, [今年]{ことし}. ✗ [明日]{あした}に[行]{い}きます → ✓ [明日]{あした}[行]{い}きます."
          ]
        },
        {
          h:"From… until…: から～まで",
          body:[
            "から (from) and まで (until, as far as) mark the start and the end of a range, in time or in space. The glossary entry is [[particle-kara-made]].",
            {
              ex:"[銀行]{ぎんこう}は[九時]{くじ}から[三時]{さんじ}までです。\nThe bank is open from nine to three.\n\n[月曜日]{げつようび}から[金曜日]{きんようび}まで[働]{はたら}きます。\nI work from Monday to Friday.\n\n[家]{いえ}から[駅]{えき}まで[歩]{ある}いて[十分]{じゅっぷん}です。\nIt’s a ten-minute walk from my house to the station.",
              label:"から～まで"
            },
            {
              tip:"[十分]{じゅっぷん} (ten minutes) is written with the same kanji as [十分]{じゅうぶん} (enough). Context, and the long う in じゅうぶん, tell them apart."
            }
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l5-x1",
          after:3,
          type:"mcq",
          q:"How do you say “4:00” (four o’clock)?",
          options:[
            {t:"よじ", ok:true, why:"You read 4 as よ when you tell the time, so four o’clock is よじ."},
            {t:"よんじ", why:"よん is the usual reading of 4, but before [時]{じ} you always say よ: よじ."},
            {t:"しじ", why:"し is another reading of 4, but you don’t use it for the time."},
            {t:"よっつじ", why:"You can’t combine the native number よっつ with [時]{じ}."}
          ]
        },
        {
          id:"e3u3-l5-x11",
          after:3,
          type:"mcq",
          say:"今、九時半です。",
          q:"Listen. What time is it?",
          options:[
            {t:"9:30", ok:true, why:"You heard: [今]{いま}、[九時半]{くじはん}です。 [九時]{くじ} is nine o’clock, read く, and [半]{はん} means half past."},
            {t:"4:30", why:"4:30 is [四時半]{よじはん}, with よ. You heard く: [九時半]{くじはん}."},
            {t:"7:30", why:"7:30 is [七時半]{しちじはん}. You heard く: [九時半]{くじはん}."},
            {t:"9:15", why:"Fifteen minutes would be [十五分]{じゅうごふん}. You heard [半]{はん}, half past."}
          ],
          book:"In the app you hear: 今、九時半です。 What time is it?"
        },
        {
          id:"e3u3-l5-x12",
          after:6,
          type:"type",
          q:"Type the word for “next week” in hiragana.",
          answer:"らいしゅう",
          accept:["来週"],
          hint2:"It ends in しゅう (week), like [今週]{こんしゅう} and [先週]{せんしゅう}.",
          wrongs:[
            {v:"らいしゅ", why:"The しゅう in “week” has a long vowel, so you need う at the end: らいしゅう."},
            {v:"こんしゅう", why:"こんしゅう is “this week”. “Next week” starts with らい: らいしゅう."},
            {v:"せんしゅう", why:"せんしゅう is “last week”. “Next week” is らいしゅう."}
          ],
          why:"“Next week” is [来週]{らいしゅう}. The same らい appears in [来月]{らいげつ} (next month) and [来年]{らいねん} (next year).",
          book:"Write the word for “next week” in hiragana."
        },
        {
          id:"e3u3-l5-x2",
          after:8,
          type:"match",
          q:"Match each date to its reading.",
          pairs:[
            ["the 1st", "ついたち", "The 1st has a special native reading, ついたち. (いちにち means “one day”.)"],
            ["the 2nd", "ふつか", "The 2nd has a native reading, so you say ふつか."],
            ["the 8th", "ようか", "The 8th has a native reading too. It’s ようか, with a long よう."],
            ["the 14th", "じゅうよっか", "You say じゅう and then よっか. The 14th is one of the three later dates that are special."],
            ["the 20th", "はつか", "The 20th has a special reading, はつか. (はたち means twenty years old.)"]
          ]
        },
        {
          id:"e3u3-l5-x8",
          after:8,
          type:"type",
          q:"A form asks for the date. How do you say 20日 (the 20th)? Type the reading in hiragana.",
          answer:"はつか",
          wrongs:[
            {
              v:"にじゅうにち",
              why:"The 20th has an old native reading: はつか. Most other dates in the twenties are regular (にじゅういちにち), except the 24th, にじゅうよっか."
            }
          ],
          why:"20日 is はつか. Other dates with old native readings are ついたち, ふつか… up to とおか, and also the 14th and the 24th.",
          hint2:"The 20th is one of the dates with an old native reading.",
          book:"Write the reading of 20日 (the 20th) in hiragana."
        },
        {
          id:"e3u3-l5-x9",
          after:8,
          type:"type",
          q:"Type the reading of 8日 (the 8th) in hiragana.",
          answer:"ようか",
          wrongs:[
            {v:"はちにち", why:"The first ten days of the month have native readings. The 8th is ようか."},
            {v:"よっか", why:"よっか is the 4th. The 8th is ようか, with a long よう."}
          ],
          why:"8日 is ようか. Don’t mix it up with よっか (the 4th). The 8th has a long よう, and the 4th has a small っ.",
          hint2:"Don’t mix it up with the 4th, よっか.",
          book:"Write the reading of 8日 (the 8th) in hiragana."
        },
        {
          id:"e3u3-l5-x13",
          after:8,
          type:"mcq",
          say:"誕生日は五月三日です。",
          q:"Listen to Mariya. When is her birthday?",
          options:[
            {t:"May 3", ok:true, why:"You heard: [誕生日]{たんじょうび}は[五月三日]{ごがつみっか}です。 [五月]{ごがつ} is May, and みっか is the 3rd."},
            {t:"March 5", why:"In Japanese you say the month first, ごがつ (May), and then the day, みっか (3rd)."},
            {t:"May 30", why:"The 30th is さんじゅうにち. You heard みっか, the 3rd."},
            {t:"May 8", why:"The 8th is ようか. You heard みっか, the 3rd."}
          ],
          book:"In the app you hear: 誕生日は五月三日です。 When is Mariya’s birthday?"
        },
        {
          id:"e3u3-l5-x3",
          after:9,
          type:"sort",
          q:"In a plain statement, does each time expression take に?",
          buckets:["Takes に", "No に"],
          items:[
            {t:"[七時]{しちじ} (seven o’clock)", b:0, why:"Clock times take に, so you say [七時]{しちじ}に[起]{お}きます."},
            {t:"[十一月三日]{じゅういちがつみっか} (November 3)", b:0, why:"A date takes に in a plain statement: [十一月三日]{じゅういちがつみっか}に."},
            {t:"[2025年]{にせんにじゅうごねん} (2025)", b:0, why:"You need に after a year too: [2025年]{にせんにじゅうごねん}に."},
            {t:"[明日]{あした} (tomorrow)", b:1, why:"Tomorrow is counted from now, and words like that take no に: [明日]{あした}[行]{い}きます."},
            {t:"[毎朝]{まいあさ} (every morning)", b:1, why:"Words that start with [毎]{まい}～ don’t take に, so you say [毎朝]{まいあさ}[走]{はし}ります."},
            {t:"[今]{いま} (now)", b:1, why:"[今]{いま} depends on the moment when you speak, so it takes no に: [今]{いま}[行]{い}きます."},
            {t:"[来週]{らいしゅう} (next week)", b:1, why:"“Next week” is counted from now, so there’s no に: [来週]{らいしゅう}[会]{あ}いましょう."}
          ]
        },
        {
          id:"e3u3-l5-x7",
          after:9,
          type:"mcq",
          q:"How do you say “I work from nine to five”?",
          options:[
            {t:"[九時]{くじ}から[五時]{ごじ}まで[働]{はたら}きます。", ok:true, why:"から goes after the time when you start, and まで goes after the time when you finish."},
            {t:"[九時]{くじ}まで[五時]{ごじ}から[働]{はたら}きます。", why:"You’ve switched the particles, so this means “until nine, from five”."},
            {t:"[九時]{くじ}から[五時]{ごじ}に[働]{はたら}きます。", why:"に marks a point in time (“at five”). For the end of a range, use まで."},
            {t:"[九時]{くじ}に[五時]{ごじ}まで[働]{はたら}きます。", why:"To say when a range starts, use から, not に."}
          ]
        }
      ],
      apply:{
        intro:"Use time words about your own week. Say them aloud as you write. Keep the notes for yourself.",
        tasks:[
          {
            t:"Write your weekly schedule",
            how:[
              "Write five sentences about your normal week with days, times and から～まで. A model: [月曜日]{げつようび}から[金曜日]{きんようび}まで、[九時]{くじ}から[五時]{ごじ}まで[働]{はたら}きます。",
              "Add when you get up and go to bed, with に and ごろ.",
              "Check yours. Clock times and days take に, but [毎朝]{まいあさ}, [明日]{あした} and other words relative to now don’t. 4, 7 and 9 o’clock are よじ, しちじ and くじ."
            ],
            write:"[月曜日]{げつようび}… [毎朝]{まいあさ}…"
          },
          {
            t:"Dates that matter to you",
            how:[
              "Write five dates that matter to you (a birthday, a holiday, a deadline) in Japanese order: year, month, day, day of the week.",
              "Write the reading of each in hiragana. At least two should use a special reading (1st–10th, 14th, 20th or 24th). If none do, add a friend’s birthday or a festival that does. A model: [1月]{いちがつ}[1日]{ついたち} → いちがつ ついたち.",
              "Check the special readings against the chart of dates in this lesson."
            ],
            write:"[2027年]{にせんにじゅうななねん}[1月]{いちがつ}[1日]{ついたち} …"
          }
        ],
        proof:"A weekly schedule with times and days, and five important dates with their readings."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Numbers and Counting”, sections “Dates”, “Time” and “A Span of Time”",
          note:"Dates with their special readings, clock times and durations."
        },
        {
          book:"irodori",
          where:"Starter, topic “Daily Life”, Lesson 9 “Lunch is from noon to 1 o’clock.”",
          note:"Times and から～まで in everyday schedules, with audio."
        }
      ]
    },
    {
      id:"e3u3-l11",
      title:"How long and how often",
      minutes:55,
      hook:{
        q:"「[三時]{さんじ}」 means three o’clock. What does 「[三時間]{さんじかん}」 mean?",
        options:["for three hours", "at about three o’clock", "three times", "from three o’clock"],
        answer:0,
        reveal:"**For three hours.** Adding [間]{かん} turns a point in time into a length of time: [三時]{さんじ} is a time on the clock, and [三時間]{さんじかん} is three hours. “At about three” is [三時]{さんじ}ごろ, and “three times” is [三回]{さんかい}. This lesson teaches how to say how long and how often, and how to read a notice with times and dates."
      },
      goals:[
        "Say how long something takes with [時間]{じかん}, [週間]{しゅうかん}, か[月]{げつ} and [年]{ねん}",
        "Say how often you do things with frequency words and ～に～[回]{かい}",
        "Read the times, days and dates in a simple notice"
      ],
      learn:[
        {
          h:"How long: durations",
          body:[
            "To say how long something lasts, use these words. Several can add [間]{かん} (“interval”) to make it clear that you mean a length of time, as in [三日間]{みっかかん} (for three days).",
            {
              table:[
                ["Length of time", "Example"],
                ["minutes: ～[分]{ふん} (or ～[分]{ふん}[間]{かん})", "[三十分]{さんじゅっぷん}: thirty minutes"],
                ["hours: ～[時間]{じかん}", "[二時間]{にじかん}: two hours"],
                ["days: いちにち (one day), ふつか, みっか… (from 11: ～にち)", "[三日]{みっか}: three days; [十五日]{じゅうごにち}: fifteen days"],
                ["weeks: ～[週間]{しゅうかん}", "[一週間]{いっしゅうかん}: one week"],
                ["months: ～か[月]{げつ}", "[六]{ろっ}か[月]{げつ}: six months"],
                ["years: ～[年]{ねん} (or ～[年]{ねん}[間]{かん})", "[一年]{いちねん}: one year"]
              ]
            }
          ]
        },
        {
          h:"Sound changes in lengths of time",
          body:[
            "Compare [三時]{さんじ} (three o’clock) with [三時間]{さんじかん} (three hours). [四時間]{よじかん} and [九時間]{くじかん} keep the clock readings よ and く.",
            "か[月]{げつ} starts with a k-sound, so the counter sound changes apply in full: [一]{いっ}か[月]{げつ}, [六]{ろっ}か[月]{げつ}, [十]{じゅっ}か[月]{げつ} (8 is はっかげつ or はちかげつ). [週間]{しゅうかん} starts with an s-sound, where only 1, 8 and 10 shrink: [一週間]{いっしゅうかん}, [八週間]{はっしゅうかん}, [十週間]{じゅっしゅうかん}, but [六週間]{ろくしゅうかん}. The か in か[月]{げつ} is written in several ways (か, カ, ヶ), but it is always read か.",
            "Use ぐらい or くらい for “about” with an amount, and ごろ for a point in time: [二時間]{にじかん}ぐらい (about two hours), [二時]{にじ}ごろ (at about two o’clock).",
            "Durations don’t take に: [二時間]{にじかん}[勉強]{べんきょう}しました (I studied for two hours). For how long something takes, use かかります: [駅]{えき}まで[十五分]{じゅうごふん}ぐらいかかります (It takes about fifteen minutes to the station)."
          ]
        },
        {
          h:"Your turn 1",
          body:[
            "Write each length of time in hiragana:",
            {ol:["two hours", "thirty minutes", "one week", "six months", "three days"]},
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"How often: frequency words",
          body:[
            "**Answer to Your turn 1.** 1 にじかん, 2 さんじゅっぷん (also さんじっぷん), 3 いっしゅうかん, 4 ろっかげつ, 5 みっか.",
            {
              table:[
                ["Word", "Example"],
                ["いつも (always)", "いつも[七時]{しちじ}に[起]{お}きます。"],
                ["よく (often)", "よく[映画]{えいが}を[見]{み}ます。"],
                ["ときどき (sometimes)", "ときどき[料理]{りょうり}をします。"],
                ["あまり ＋ negative (not often, not much)", "あまりテレビを[見]{み}ません。"],
                ["ぜんぜん ＋ negative (not at all, never)", "ぜんぜんお[酒]{さけ}を[飲]{の}みません。"]
              ]
            },
            "These are [[frequency-word|frequency words]]. あまり and ぜんぜん go with a **negative** verb: ✗ あまり[見]{み}ます. In casual speech you will hear ぜんぜん with positive words too, as in ぜんぜん[大丈夫]{だいじょうぶ} (“totally fine”). It is very common, but many people feel it is casual, and some consider it incorrect, so in polite speech, writing and tests, pair ぜんぜん with a negative."
          ]
        },
        {
          h:"Exact frequency: ～に～[回]{かい}",
          body:[
            "For an exact frequency, use a period of time, then に, then a number with [回]{かい}:",
            {
              ex:"[一日]{いちにち}に[三回]{さんかい}[薬]{くすり}を[飲]{の}みます。\nI take medicine three times a day.\n\n[週]{しゅう}に[二回]{にかい}ジムへ[行]{い}きます。\nI go to the gym twice a week.\n\n[年]{ねん}に[一回]{いっかい}、[国]{くに}へ[帰]{かえ}ります。\nI go back to my home country once a year.",
              label:"～に～[回]{かい}"
            },
            "[毎]{まい} means “every”: [毎日]{まいにち} (every day), [毎朝]{まいあさ} (every morning), [毎晩]{まいばん} (every evening), [毎週]{まいしゅう} (every week), [毎月]{まいつき} (every month; also まいげつ), [毎年]{まいとし} (every year; also まいねん). Like [明日]{あした}, they don’t take に."
          ]
        },
        {
          h:"Your turn 2",
          body:[
            "Write five sentences about your habits in your notes: four with いつも, よく, ときどき and あまり～ません, and one with ～に～[回]{かい}. Check that:",
            {
              list:[
                "あまり and ぜんぜん have a negative verb",
                "the period in ～に～[回]{かい} takes に ([週]{しゅう}に, [月]{つき}に)",
                "[毎日]{まいにち}, [毎朝]{まいあさ} and other [毎]{まい}～ words have no に",
                "each sentence ends in polite ます or ません"
              ]
            },
            "A model answer is at the start of the next part."
          ]
        },
        {
          h:"Example: reading a notice",
          body:[
            "**Answer to Your turn 2** (a model; yours will be different): いつも[七時]{しちじ}に[起]{お}きます。 よくコーヒーを[飲]{の}みます。 ときどき[料理]{りょうり}をします。 あまりテレビを[見]{み}ません。 [週]{しゅう}に[三回]{さんかい}[走]{はし}ります。",
            "Time words come together in notices and schedules. Here is a notice of the kind you might see at a library entrance, followed by how to read it.",
            {
              ex:"[図書館]{としょかん}のお[知]{し}らせ\n[開館]{かいかん}[時間]{じかん}：[午前]{ごぜん}[九時]{くじ}～[午後]{ごご}[八時]{はちじ}\n[休館日]{きゅうかんび}：[毎週]{まいしゅう}[月曜日]{げつようび}\n[12月]{じゅうにがつ}[29日]{にじゅうくにち}～[1月]{いちがつ}[3日]{みっか}はお[休]{やす}みです。",
              label:"A notice"
            }
          ]
        },
        {
          h:"How to read the notice",
          body:[
            {
              ol:[
                "お[知]{し}らせ means “notice” or “announcement”. The heading tells you it is the library’s notice.",
                "[開館]{かいかん}[時間]{じかん} is “opening hours”. The wave dash ～ between two times is read から…まで: [午前]{ごぜん}[九時]{くじ}から[午後]{ごご}[八時]{はちじ}まで, 9 a.m. to 8 p.m.",
                "[休館日]{きゅうかんび} is “closed day”. [毎週]{まいしゅう}[月曜日]{げつようび} means every Monday.",
                "The last line uses ～ again for a range of dates: from December 29 to January 3 (じゅうにがつにじゅうくにちから、いちがつみっかまで) the library is closed. This is the New Year holiday, when many offices in Japan close."
              ]
            },
            "Notice that you didn’t need every kanji to get the meaning. The numbers, [時]{じ}, [月]{がつ}, [日]{にち} and the day of the week told you most of it. That is a useful reading strategy for signs and schedules, and Unit 4 practices it with more real-world texts."
          ]
        },
        {
          h:"Your turn 3",
          body:[
            "Now read this notice on your own. Answer the three questions in your notes. ([受付]{うけつけ} means “reception” or “registration”.)",
            {
              ex:"[病院]{びょういん}のお[知]{し}らせ\n[受付]{うけつけ}：[午前]{ごぜん}[八時半]{はちじはん}～[午前]{ごぜん}[十一時半]{じゅういちじはん}\n[休]{やす}み：[土曜日]{どようび}の[午後]{ごご}、[日曜日]{にちようび}\n[8月]{はちがつ}[13日]{じゅうさんにち}～[8月]{はちがつ}[16日]{じゅうろくにち}はお[休]{やす}みです。",
              label:"Your turn 3: a clinic notice"
            },
            {
              ol:[
                "Until what time can you register in the morning?",
                "Can you see a doctor on a Sunday?",
                "For how many days in a row is the clinic closed in August?"
              ]
            },
            "The answers are at the start of the next part."
          ]
        },
        {
          h:"Keep it going: review and the Kanji Lab",
          body:[
            "**Answers to Your turn 3.** 1 Until 11:30 a.m.: [午前]{ごぜん}[十一時半]{じゅういちじはん}まで. 2 No: it is closed on Sundays, and on Saturday afternoons. 3 Four days: from August 13 to 16 (13, 14, 15 and 16).",
            "You have now met most of the N5 grammar. That is Unit 2’s sentence basics, particles and ます verbs, and this unit’s て-form, plain forms, counters and time. {{n5-grammar-patterns}} puts all the patterns on one page. {{time-and-dates}} collects this lesson’s words.",
            "Counters and dates have many irregular readings, and everyone forgets some. That is normal. A short spaced review every day, where you see an item again just as you are about to forget it, works much better than cramming. The Kanji Lab does this for you.",
            {lab:"kl-n5", t:"Practice: the N5 kanji, including numbers, days and time words"},
            {lab:"kl-n5-vocab", t:"Practice: N5 vocabulary, including counters and time words"},
            "Unit 4 teaches the N5 kanji themselves, including the kanji for numbers, days of the week and time, so the words in this lesson will soon become easier to read.",
            "For more practice in everyday situations, [Irodori](https://www.irodori.jpf.go.jp/en/) is a free course from the Japan Foundation. You can download its textbooks as PDFs, with audio. They go from Starter (A1) through Elementary 1 and 2 (A2) to Pre-Intermediate (A2/B1). It is built around everyday situations in Japan. [Tae Kim’s Guide to Learning Japanese](https://www.guidetojapanese.org/learn/grammar/past) is a free online grammar guide that covers the forms in this unit."
          ]
        }
      ],
      try:[
        {
          id:"e3u3-l5-x5",
          after:3,
          type:"order",
          q:"Put these lengths of time in order, from shortest to longest.",
          items:[
            {t:"[三十分]{さんじゅっぷん}", why:"Thirty minutes is the shortest time in the list."},
            {t:"[二時間]{にじかん}", why:"Two hours is longer than thirty minutes but shorter than a day."},
            {t:"[二日]{ふつか}", why:"Two days is longer than two hours. (ふつか means both “the 2nd” and “two days”.)"},
            {t:"[一週間]{いっしゅうかん}", why:"One week has seven days, so it’s longer than two days."},
            {t:"[三]{さん}か[月]{げつ}", why:"Three months is much longer than a week, but it’s shorter than a year."},
            {t:"[一年]{いちねん}", why:"One year is the longest time in the list."}
          ]
        },
        {
          id:"e3u3-l11-x1",
          after:3,
          type:"type",
          q:"Type “one week” (a length of time) in hiragana.",
          answer:"いっしゅうかん",
          hint2:"1 shrinks to a small っ before しゅう.",
          wrongs:[
            {v:"いちしゅうかん", why:"Before [週間]{しゅうかん}, いち gets shorter and becomes いっ: いっしゅうかん."},
            {v:"いっしゅかん", why:"The しゅう has a long vowel, so you need う: いっしゅうかん."},
            {v:"いっしゅう", why:"You need かん at the end to make it a length of time: いっしゅうかん. (Said alone, いっしゅう usually means [一周]{いっしゅう}, “one lap”.)"}
          ],
          why:"“One week” is [一週間]{いっしゅうかん}. Before しゅう, いち becomes いっ, and [間]{かん} makes it a length of time.",
          book:"Write “one week” (a length of time) in hiragana."
        },
        {
          id:"e3u3-l5-x4",
          after:3,
          type:"number",
          q:"A movie starts at [午後二時半]{ごごにじはん} and ends at [午後四時十五分]{ごごよじじゅうごふん}. How many minutes long is it?",
          answer:105,
          tol:0,
          unit:"minutes",
          why:"[二時半]{にじはん} is 2:30 and [四時十五分]{よじじゅうごふん} is 4:15. From 2:30 to 4:00 is 90 minutes, and from 4:00 to 4:15 is 15 more: 105 minutes (1 hour 45 minutes).",
          wrongs:[
            {v:145, tol:0, why:"You wrote “1 hour 45” as one number. Change the hour to 60 minutes first: 60 + 45 = 105."},
            {
              v:135,
              tol:0,
              why:"You added the extra 15 minutes, but you need to take them away. 2:30 to 4:30 is 120 minutes, and the movie ends 15 minutes **before** 4:30: 120 − 15 = 105."
            }
          ]
        },
        {
          id:"e3u3-l11-x2",
          after:3,
          type:"mcq",
          say:"駅まで十五分ぐらいかかります。",
          q:"Listen to Toby giving directions. How long does it take to get to the station?",
          options:[
            {
              t:"About 15 minutes",
              ok:true,
              why:"You heard: [駅]{えき}まで[十五分]{じゅうごふん}ぐらいかかります。 じゅうごふん is fifteen minutes, ぐらい is “about”, and かかります means “it takes”."
            },
            {t:"About 50 minutes", why:"Fifty minutes is ごじゅっぷん. You heard じゅうごふん, which is ten and five."},
            {t:"About 5 minutes", why:"Five minutes is ごふん. You heard じゅうごふん, which is ten and five."},
            {t:"At about a quarter past", why:"For a point in time, Toby would use ごろ. ぐらい with a length of time means “about”, and かかります means “it takes”."}
          ],
          book:"In the app you hear: 駅まで十五分ぐらいかかります。 How long does it take to the station?"
        },
        {
          id:"e3u3-l11-x4",
          after:7,
          type:"mcq",
          q:"A library notice says: [開館]{かいかん}[時間]{じかん}：[午前]{ごぜん}[九時]{くじ}～[午後]{ごご}[八時]{はちじ}、[休館日]{きゅうかんび}：[毎週]{まいしゅう}[月曜日]{げつようび}. On which day can you **not** go there?",
          options:[
            {t:"Any Monday", ok:true, why:"The notice says [休館日]{きゅうかんび}：[毎週]{まいしゅう}[月曜日]{げつようび}, so the library is closed every Monday."},
            {t:"Any Sunday", why:"The notice gives only Monday as the weekly closed day ([休館日]{きゅうかんび})."},
            {
              t:"Any day at 8 a.m.",
              why:"The library opens at [午前]{ごぜん}[九時]{くじ}, 9 a.m., so 8 a.m. is too early. But the question asks about a whole day, and that’s Monday."
            },
            {t:"Any Saturday", why:"Saturday isn’t a closed day. The library is open from 9 a.m. to 8 p.m."}
          ]
        },
        {
          id:"e3u3-l5-x6",
          after:7,
          type:"mcq",
          q:"How do you say “I don’t drink coffee much”?",
          options:[
            {t:"コーヒーはあまり[飲]{の}みません。", ok:true, why:"When you use あまり with a negative verb, it means “not much” or “not often”."},
            {t:"コーヒーはあまり[飲]{の}みます。", why:"You need a negative verb with あまり: [飲]{の}みません."},
            {t:"コーヒーはよく[飲]{の}みます。", why:"This sentence means “I often drink coffee”, which is the opposite of what you want."},
            {t:"コーヒーはいつも[飲]{の}みます。", why:"This sentence means “I always drink coffee”."}
          ]
        },
        {
          id:"e3u3-l5-x10",
          after:7,
          type:"type",
          q:"Type the missing particle: 「[週]{しゅう}＿＿[二回]{にかい}ジムへ[行]{い}きます。」 (“I go to the gym twice a week.”)",
          answer:"に",
          wrongs:[{v:"で", why:"When you say how many times you do something in a period, the period takes に: [週]{しゅう}に[二回]{にかい}."}],
          why:"To say how often, start with the period, add に, and then use a number with [回]{かい}: [週]{しゅう}に[二回]{にかい}, [一日]{いちにち}に[三回]{さんかい}.",
          hint2:"For “so many times per period”, the period takes a small particle.",
          book:"Fill the gap with a particle: 週＿＿二回ジムへ行きます。 (I go to the gym twice a week.)"
        },
        {
          id:"e3u3-l11-x3",
          after:7,
          type:"mcq",
          say:"月に一回、映画を見ます。",
          q:"Listen to Ana. How often does she watch a movie?",
          options:[
            {
              t:"Once a month",
              ok:true,
              why:"You heard: [月]{つき}に[一回]{いっかい}、[映画]{えいが}を[見]{み}ます。 Ana says the period, then に, then the number of times: [月]{つき}に[一回]{いっかい}, once a month."
            },
            {t:"Once a week", why:"Once a week would be [週]{しゅう}に[一回]{いっかい}. You heard [月]{つき}に, “a month”."},
            {t:"Twice a month", why:"Twice is [二回]{にかい}. You heard [一回]{いっかい}, once."},
            {t:"Every day", why:"Every day would be [毎日]{まいにち}. You heard [月]{つき}に[一回]{いっかい}."}
          ],
          book:"In the app you hear: 月に一回、映画を見ます。 How often does Ana watch a movie?"
        }
      ],
      apply:{
        intro:"Use how-long and how-often words about your own life. Keep the notes for yourself.",
        tasks:[
          {
            t:"How often and how long",
            how:[
              "Write five sentences about your habits with いつも, よく, ときどき, あまり～ません and ぜんぜん～ません.",
              "Write three sentences with ～に～[回]{かい} and two with a length of time. A model: [毎日]{まいにち}[三十分]{さんじゅっぷん}[日本語]{にほんご}を[勉強]{べんきょう}します。",
              "Check yours. あまり and ぜんぜん have a negative verb. A length of time has no に, but the period in ～に～[回]{かい} does."
            ],
            write:"Frequency… ～に～[回]{かい}… Durations…"
          },
          {
            t:"Start a daily Kanji Lab habit",
            how:[
              "Open the N5 kanji and N5 vocabulary decks in the Kanji Lab.",
              "Do a short review each day for the next week, at the same time each day.",
              "Note which numbers, days or time words you keep forgetting, and say them aloud in a sentence."
            ],
            write:"Days I reviewed… Words I keep forgetting…"
          }
        ],
        proof:"Ten sentences about how often and how long, and a week of short daily Kanji Lab reviews."
      },
      read:[
        {
          book:"taekim",
          where:"Essential Grammar, “Numbers and Counting”, section “A Span of Time”",
          note:"How to say lengths of time in hours, weeks, months and years."
        }
      ]
    }
  ],
  checkpoint:["e3u3-q02", "e3u3-q50", "e3u3-q12", "e3u3-q15", "e3u3-q23", "e3u3-q27", "e3u3-q32", "e3u3-q33", "e3u3-q62", "e3u3-q41", "e3u3-q44", "e3u3-q45"],
  cpBank:[
    {
      id:"e3u3-cp01",
      lesson:"e3u3-l1",
      level:1,
      q:"[遊]{あそ}ぶ (to play, hang out) is a godan verb ending in ぶ. What is its て-form?",
      options:[
        {t:"[遊]{あそ}って", why:"Godan verbs that end in う, つ and る take って. Verbs in ぶ take んで."},
        {t:"[遊]{あそ}んで", ok:true, why:"Godan verbs ending in ぶ, む and ぬ change to んで: [遊]{あそ}ぶ → [遊]{あそ}んで."},
        {t:"[遊]{あそ}いで", why:"Only verbs that end in ぐ take いで, such as [泳]{およ}ぐ → [泳]{およ}いで."},
        {t:"[遊]{あそ}びて", why:"You can’t just add て to the ます stem of a godan verb. The last kana decides the ending: ぶ → んで."}
      ]
    },
    {
      id:"e3u3-cp02",
      lesson:"e3u3-l7",
      level:2,
      q:"A neighbor asks Yến where she lives. Which answer is right?",
      options:[
        {
          t:"「[駅]{えき}の[近]{ちか}くに[住]{す}みます。」",
          why:"The ます-form is for habits and the future, so this means “I will live near the station.” To say where you live now, use ～ています."
        },
        {
          t:"「[駅]{えき}の[近]{ちか}くに[住]{す}んでいます。」",
          ok:true,
          why:"[住]{す}む describes a change (moving in), so ～ています describes the result that is still true: “I live near the station.”"
        },
        {
          t:"「[駅]{えき}の[近]{ちか}くに[住]{す}みました。」",
          why:"The past only says that it happened: “I lived (moved in) near the station.” It doesn’t say that Yến lives there now."
        },
        {t:"「[駅]{えき}の[近]{ちか}くに[住]{す}んでください。」", why:"～てください makes a request, so this means “Please live near the station.”"}
      ]
    },
    {
      id:"e3u3-cp03",
      lesson:"e3u3-l2",
      level:2,
      q:"Mariya has photos from the island on her phone. How does Rodrigo ask if he may look at them?",
      options:[
        {t:"「[写真]{しゃしん}を[見]{み}ってもいいですか。」", why:"[見]{み}る is an ichidan verb, so you drop る and add て: [見]{み}て."},
        {t:"「[写真]{しゃしん}を[見]{み}てください。」", why:"With ～てください you ask someone else to do something: “Please look at the photos.”"},
        {t:"「[写真]{しゃしん}を[見]{み}てもいいですか。」", ok:true, why:"You ask for permission with the て-form and もいいですか. [見]{み}る is an ichidan verb, so its て-form is [見]{み}て."},
        {
          t:"「[写真]{しゃしん}を[見]{み}てはいけませんか。」",
          why:"～てはいけません is for rules: “You must not”. As a question, it sounds as if Rodrigo is checking whether something is banned, not asking politely."
        }
      ]
    },
    {
      id:"e3u3-cp04",
      lesson:"e3u3-l7",
      level:3,
      q:"Kaito asks 「トビーさん、[車]{くるま}を[持]{も}っていますか。」 Toby doesn’t have a car. What does he answer?",
      options:[
        {
          t:"「いいえ、[持]{も}っていません。」",
          ok:true,
          why:"When [持]{も}っています means “have, own”, its negative is the normal ～ていません. Only [知]{し}る has the special negative [知]{し}りません."
        },
        {
          t:"「いいえ、[持]{も}ちません。」",
          why:"You used the pattern of [知]{し}りません, but [知]{し}る is the only verb that works like that. [持]{も}ちません means “I won’t carry it”."
        },
        {t:"「いいえ、[持]{も}っていませんでした。」", why:"This answer is in the past: “I didn’t have one.” Kaito is asking about now."},
        {t:"「はい、[持]{も}っていません。」", why:"はい says yes to “Do you have a car?”, so it clashes with [持]{も}っていません. Toby should start with いいえ."}
      ]
    },
    {
      id:"e3u3-cp05",
      lesson:"e3u3-l3",
      level:1,
      q:"The て-form of [買]{か}う (to buy) is [買]{か}って. What is its plain past, the た-form?",
      options:[
        {t:"[買]{か}いた", why:"Verbs that end in く take いた in the た-form, such as [書]{か}く → [書]{か}いた."},
        {t:"[買]{か}うた", why:"You can’t just add た to the dictionary form. Make the て-form first, and then change て to た."},
        {t:"[買]{か}んだ", why:"Verbs that end in む, ぶ and ぬ take んだ. [買]{か}う ends in う."},
        {t:"[買]{か}った", ok:true, why:"To make the た-form, take the て-form and change て to た: [買]{か}って → [買]{か}った."}
      ]
    },
    {
      id:"e3u3-cp06",
      lesson:"e3u3-l8",
      level:2,
      q:"Kaito has a test tomorrow. He asks Rodrigo not to talk loudly. Which ending fits? 「[大]{おお}きい[声]{こえ}で＿＿。」",
      options:[
        {t:"[話]{はな}しないでください", why:"Godan verbs have an あ-sound before ない. The す changes to さ, so it’s [話]{はな}さない."},
        {t:"[話]{はな}さないでください", ok:true, why:"For “please don’t”, you use the ない-form and でください. [話]{はな}す is a godan verb, so す changes to さ: [話]{はな}さない."},
        {t:"[話]{はな}さないください", why:"The で is missing. The full pattern is ～ないでください."},
        {t:"[話]{はな}してください", why:"Kaito would be asking Rodrigo to talk loudly: “Please speak in a loud voice.”"}
      ]
    },
    {
      id:"e3u3-cp07",
      lesson:"e3u3-l8",
      level:3,
      q:"Rodrigo’s bicycle is old. How does he say “I want a new bicycle” politely?",
      options:[
        {t:"「[新]{あたら}しい[自転車]{じてんしゃ}をほしいです。」", why:"With ほしい, the thing you want takes が, not を."},
        {t:"「[新]{あたら}しい[自転車]{じてんしゃ}がほしいたいです。」", why:"ほしい is already an い-adjective that means “want”. You add たい to verb stems, not to ほしい."},
        {t:"「[新]{あたら}しい[自転車]{じてんしゃ}がほしいです。」", ok:true, why:"When you want to have a thing, you say the noun, then が, then ほしいです."},
        {t:"「[新]{あたら}しい[自転車]{じてんしゃ}がほしかったです。」", why:"ほしかった is past, so this means “I wanted one.” Rodrigo still wants the bicycle."}
      ]
    },
    {
      id:"e3u3-cp08",
      lesson:"e3u3-l9",
      level:1,
      q:"Kaito sees three small fish in a bucket at the harbor. How does he count them? 「バケツに[魚]{さかな}が＿＿います。」",
      options:[
        {t:"みっつ", why:"～つ is the general counter for things. You count fish with ～[匹]{ひき}, like small animals."},
        {t:"さんにん", why:"You use ～[人]{にん} for people. For fish, the counter is ～[匹]{ひき}."},
        {t:"さんぼん", why:"You use ～[本]{ほん} for long, thin things such as pencils and umbrellas, but not for fish."},
        {t:"さんびき", ok:true, why:"You count small animals, fish and insects with ～[匹]{ひき}. さん ends in ん, so ひ becomes び after it: さんびき."}
      ]
    },
    {
      id:"e3u3-cp09",
      lesson:"e3u3-l10",
      level:2,
      q:"Fumiko says 「[昨日]{きのう}は[今日]{きょう}より[寒]{さむ}かったです。」 What does she mean?",
      options:[
        {t:"Yesterday was colder than today", ok:true, why:"A は B より～ means that A is more ～ than B. Here A is [昨日]{きのう}, and [寒]{さむ}かった is the past of [寒]{さむ}い."},
        {t:"Today is colder than yesterday", why:"Fumiko puts より after today, so she means “than today”. Yesterday was the colder day."},
        {t:"Yesterday was the coldest day", why:"For “the most”, Fumiko would need いちばん. より only compares two things."},
        {t:"It will be colder tomorrow", why:"Fumiko is talking about yesterday and today, and [寒]{さむ}かった is past."}
      ]
    },
    {
      id:"e3u3-cp10",
      lesson:"e3u3-l11",
      level:2,
      q:"Mariya says 「[昨日]{きのう}、[三時間]{さんじかん}[勉強]{べんきょう}しました。」 What did she say?",
      options:[
        {t:"She studied at three o’clock", why:"“At three o’clock” would be [三時]{さんじ}に. [間]{かん} turns [三時]{さんじ} into a length of time."},
        {t:"She studied three times", why:"For “three times”, Mariya would use the counter ～[回]{かい}: [三回]{さんかい}."},
        {t:"She studied until three", why:"“Until three” would be [三時]{さんじ}まで."},
        {t:"She studied for three hours", ok:true, why:"～[時間]{じかん} tells you how long something takes. [三時間]{さんじかん} means “three hours”, and it takes no particle."}
      ]
    },
    {
      id:"e3u3-cp11",
      lesson:"e3u3-l9",
      level:3,
      q:"Which of these is read correctly?",
      options:[
        {t:"[三本]{さんぼん}: three pencils", ok:true, why:"さん ends in ん, so the h-sound of [本]{ほん} becomes b after it: さんぼん."},
        {t:"[一分]{いちふん}: one minute", why:"Before [分]{ふん}, いち becomes いっ, with a small っ, and h becomes p: いっぷん."},
        {t:"[六匹]{ろくひき}: six cats", why:"Before [匹]{ひき}, ろく becomes ろっ, with a small っ, and h becomes p: ろっぴき."},
        {t:"[三分]{さんぶん}: three minutes", why:"[分]{ふん} is different from the other counters here. After ん its h-sound becomes p, not b: さんぷん."}
      ]
    },
    {
      id:"e3u3-cp12",
      lesson:"e3u3-l5",
      level:3,
      q:"Today is Monday the 14th. Cheska’s seminar talk is 「[来週]{らいしゅう}の[水曜日]{すいようび}」. Which date is that?",
      options:[
        {t:"じゅうろくにち (the 16th)", why:"The 16th is the Wednesday of this week, and [来週]{らいしゅう} means next week."},
        {t:"にじゅうさんにち (the 23rd)", ok:true, why:"Next Monday is the 21st, so next week’s Wednesday is the 23rd: にじゅうさんにち."},
        {t:"にじゅうよっか (the 24th)", why:"The 24th is a Thursday. Count the days of next week again: Monday is the 21st, Tuesday the 22nd and Wednesday the 23rd."},
        {t:"はつか (the 20th)", why:"The 20th is this coming Sunday, so it isn’t a Wednesday."}
      ]
    }
  ],
  codex:[
    {
      id:"te-form",
      title:"The て-form",
      aka:["te-form", "te form", "てけい", "～て", "～ています", "te-iru"],
      tags:["japanese", "grammar", "n5", "verbs"],
      summary:"The verb form ending in て or で: the connector behind “and then”, ～てください, ～てもいいです, ～てはいけません and ～ています.",
      levels:{
        starter:[
          "The **て-form** is the verb form that ends in て or で: [食]{た}べて (eat), [書]{か}いて (write), [読]{よ}んで (read). It has no tense and no politeness of its own. Think of it as a connector: other words snap onto it.",
          "It does many jobs. Between two verbs it means “and then”: [起]{お}きて、[朝]{あさ}ごはんを[食]{た}べます (I get up and eat breakfast). With ください it makes a polite request: [待]{ま}ってください (please wait). With います it describes an action in progress or a continuing state: [読]{よ}んでいます (is reading), [結婚]{けっこん}しています (is married). With もいいです and はいけません it gives and refuses permission.",
          "How you build it depends on the verb group. Ichidan verbs drop る and add て. Godan verbs change according to their last kana. The irregular verbs する and [来]{く}る become して and [来]{き}て. One common verb, [行]{い}く, is an exception: [行]{い}って.",
          "Everyone mixes up the rows at first. A little practice each day for a week or two makes them automatic."
        ],
        builder:[
          {
            table:[
              ["Verb", "Rule", "Examples"],
              ["godan ending in う・つ・る", "→ って", "[会]{あ}って, [待]{ま}って, [帰]{かえ}って"],
              ["godan ending in む・ぶ・ぬ", "→ んで", "[飲]{の}んで, [遊]{あそ}んで, [死]{し}んで"],
              ["godan ending in く", "→ いて", "[書]{か}いて, [聞]{き}いて"],
              ["godan ending in ぐ", "→ いで", "[泳]{およ}いで, [急]{いそ}いで"],
              ["godan ending in す", "→ して", "[話]{はな}して, [貸]{か}して"],
              ["exception", "[行]{い}く → [行]{い}って", "not [行]{い}いて"],
              ["ichidan", "drop る + て", "[食]{た}べて, [見]{み}て"],
              ["irregular", "する → して, [来]{く}る → [来]{き}て", "[来]{き}て is read きて"]
            ]
          },
          "**Which group?** For a verb ending in -iru or -eru, compare the dictionary form with the ます-form. If る is simply replaced by ます ([見]{み}る → [見]{み}ます), the verb is ichidan. If る becomes り ([帰]{かえ}る → [帰]{かえ}ります), it is godan. Common godan verbs of this kind are [帰]{かえ}る, [入]{はい}る, [走]{はし}る, [知]{し}る, [切]{き}る and [要]{い}る (need).",
          "**Adjectives and nouns** have て-forms too: [安]{やす}い → [安]{やす}くて, いい → よくて, [静]{しず}か → [静]{しず}かで, [学生]{がくせい} → [学生]{がくせい}で.",
          "**Patterns at N5:** ～て、～ (and then), ～てから (after doing), ～てください (please do), ～てもいいです (you may), ～てはいけません (you must not) and ～ています (is doing; is in a state). In a chain, only the last verb carries tense and politeness: [起]{お}きて、[食]{た}べて、[出]{で}かけました (I got up, ate and went out).",
          "**～ています** has two main meanings. With activity verbs ([食]{た}べる, [読]{よ}む) it means an action in progress. With change verbs ([結婚]{けっこん}する, [来]{く}る, [知]{し}る) it means the result is still true. It also describes habits and jobs. Note [知]{し}っています (know) but [知]{し}りません (don’t know), and まだ～ていません (not yet).",
          "The plain past (た-form) is built the same way, with た or だ in place of て or で."
        ],
        pro:[
          "**Where the shapes come from.** The て-form was originally the ます stem ([連用形]{れんようけい}) followed by the particle て. In godan verbs, sound changes called [音便]{おんびん} reshaped it over centuries: イ[音便]{おんびん} ([書]{か}きて → [書]{か}いて, [泳]{およ}ぎて → [泳]{およ}いで), [促音便]{そくおんびん}, a doubled consonant ([待]{ま}ちて → [待]{ま}って), and [撥音便]{はつおんびん}, a change to ん ([読]{よ}みて → [読]{よ}んで). Verbs ending in す did not change ([話]{はな}して).",
          "**[行]{い}く** takes the doubled consonant (って) instead of the イ sound that other く verbs take. Dictionaries based on JMdict, such as Jisho.org, label it “Godan verb - Iku/Yuku special class”. A few formal, written-style verbs ending in う keep the う: [問]{と}う → [問]{と}うて (ask), [請]{こ}う → [請]{こ}うて (beg). You will rarely need them.",
          "**Dialects.** In western Japan, some dialects change う verbs differently: [買]{か}うて (read こうて) for standard [買]{か}って, [言]{い}うて (read ゆうて) for [言]{い}って. Standard Japanese, and the JLPT, use って.",
          "**Formal speech** sometimes joins clauses with the ます-form’s own て-form, ～まして: お[集]{あつ}まりいただきまして、ありがとうございます (Thank you for gathering here). Learners don’t need to produce it at N5.",
          "**Casual contractions** built on the て-form are everywhere in speech: ～ている → ～てる, ～ておく → ～とく, ～てしまう → ～ちゃう, ～ては → ～ちゃ (～では → ～じゃ). They belong to casual speech (Unit 5 and N4).",
          "**The negative て-form** has two shapes, ～なくて and ～ないで, with different uses ([食]{た}べないで[寝]{ね}た, went to bed without eating; [分]{わ}からなくて[困]{こま}った, was stuck because I didn’t understand). ～ないでください belongs to the second. The full contrast is an N4 topic."
        ]
      },
      related:["nai-and-ta-forms", "requests-and-permission", "n5-grammar-patterns", "verb-groups", "masu-verbs"],
      sources:[
        {
          t:"Tae Kim’s Guide to Learning Japanese: Past Tense (rules by verb ending and exceptions)",
          url:"https://www.guidetojapanese.org/learn/grammar/past"
        },
        {t:"Tae Kim’s Guide: Other uses of the te-form (～ている, enduring states, casual ～てる)", url:"https://guidetojapanese.org/learn/grammar/teform"},
        {t:"Jisho.org (JMdict): 行く, “Godan verb - Iku/Yuku special class”", url:"https://jisho.org/word/%E8%A1%8C%E3%81%8F"}
      ],
      checked:"2026-11"
    },
    {
      id:"nai-and-ta-forms",
      title:"Plain ない and た forms",
      aka:["nai-form", "ta-form", "plain negative", "plain past", "plain forms"],
      tags:["japanese", "grammar", "n5", "verbs"],
      summary:"The plain negative (～ない) and plain past (～た) of verbs, with adjectives and nouns: the building blocks of casual speech and of most later grammar.",
      levels:{
        starter:[
          "Every Japanese verb has polite forms (with ます) and **plain forms** (without). They mean the same thing; only the politeness differs.",
          {
            table:[
              ["Meaning", "Polite", "Plain"],
              ["eat", "[食]{た}べます", "[食]{た}べる"],
              ["don’t eat", "[食]{た}べません", "[食]{た}べない"],
              ["ate", "[食]{た}べました", "[食]{た}べた"],
              ["didn’t eat", "[食]{た}べませんでした", "[食]{た}べなかった"]
            ]
          },
          "You use plain forms in casual speech with friends and family, inside longer sentences (for example before から, “because”), and before patterns such as ～ないでください (please don’t). The ない-form changes the verb’s last sound; the た-form is made just like the て-form, with た or だ.",
          "Until you study casual speech, keep the end of each sentence polite. Plain forms inside the sentence are fine."
        ],
        builder:[
          "**ない-form.** Godan verbs change the last u-sound to an a-sound and add ない: [書]{か}く → [書]{か}かない, [泳]{およ}ぐ → [泳]{およ}がない, [話]{はな}す → [話]{はな}さない, [待]{ま}つ → [待]{ま}たない, [死]{し}ぬ → [死]{し}なない, [遊]{あそ}ぶ → [遊]{あそ}ばない, [飲]{の}む → [飲]{の}まない, [帰]{かえ}る → [帰]{かえ}らない. Verbs ending in う use わ: [買]{か}う → [買]{か}わない. Ichidan verbs drop る: [食]{た}べない, [見]{み}ない. Irregular: しない, [来]{こ}ない (read こない), and ある → ない.",
          "The ない-form conjugates like an い-adjective: past negative ～なかった, polite equivalents ～ません and ～ませんでした.",
          "**た-form.** Replace the て of the て-form with た, and で with だ: [買]{か}った, [飲]{の}んだ, [書]{か}いた, [泳]{およ}いだ, [話]{はな}した, [行]{い}った, [食]{た}べた, した, [来]{き}た.",
          {
            table:[
              ["Word type", "Non-past", "Negative", "Past"],
              ["い-adjective", "[高]{たか}い", "[高]{たか}くない", "[高]{たか}かった"],
              ["いい", "いい", "よくない", "よかった"],
              ["な-adjective", "[静]{しず}かだ", "[静]{しず}かじゃない", "[静]{しず}かだった"],
              ["noun", "[雨]{あめ}だ", "[雨]{あめ}じゃない", "[雨]{あめ}だった"]
            ]
          },
          "Past negatives: [高]{たか}くなかった, よくなかった, [静]{しず}かじゃなかった, [雨]{あめ}じゃなかった. In writing, じゃ is often では.",
          "**N5 uses:** ～ないでください (please don’t); plain forms before から ([雨]{あめ}だから, because it’s raining); and casual speech, which Unit 5 covers."
        ],
        pro:[
          "**Why う → わ?** Verbs such as [買]{か}う once ended in a ふ-like sound (older spelling かふ), and the negative was spelled かはない. Over time this consonant softened to w and then disappeared before every vowel except a, so modern Japanese has [買]{か}わない but [買]{か}います.",
          "**Why ある → ない?** Standard Japanese uses the adjective ない as the negative of ある, and あらない is not used. The classical negative あらず survives in a few set expressions.",
          "**Older negatives.** ～ず and ～ぬ are the classical negative endings. They survive in set phrases and written styles: [知]{し}らず (without knowing), [知]{し}らぬ[間]{ま}に (before you know it), and the pattern ～ずに (without doing), which study lists put at N4 or N3.",
          "**ない as an adjective** gives a whole family of forms you will meet at N4: ～なくて, ～なければ (if not), ～なくてもいい (don’t have to), ～なければならない (must).",
          "**Polite negatives in speech.** Besides ～ません, conversation often uses ～ないです ([食]{た}べないです). It is common and accepted in everyday speech, but ～ません is the standard polite form and the safer choice in formal situations and tests.",
          "**Plain forms before nouns** (relative clauses, such as [昨日]{きのう}[買]{か}った[本]{ほん}, the book I bought yesterday) and before と[思]{おも}います (I think) are N4 topics. They are the main reason plain forms matter so much."
        ]
      },
      related:["te-form", "requests-and-permission", "n5-grammar-patterns", "masu-verbs", "i-and-na-adjectives"],
      sources:[
        {t:"Tae Kim’s Guide to Learning Japanese: Past Tense", url:"https://www.guidetojapanese.org/learn/grammar/past"},
        {t:"Jisho.org (JMdict): ある, “Godan verb with ‘ru’ ending (irregular verb)”", url:"https://jisho.org/search/%E5%9C%A8%20%E3%81%82%E3%82%8B"},
        {t:"OJAD, Online Japanese Accent Dictionary (verb forms with audio)", url:"https://www.gavo.t.u-tokyo.ac.jp/ojad/eng/pages/home"}
      ],
      checked:"2026-11"
    },
    {
      id:"requests-and-permission",
      title:"Requests, permission and rules",
      aka:["～てください", "～ないでください", "～てもいいですか", "～てはいけません", "kudasai"],
      tags:["japanese", "grammar", "n5", "politeness"],
      summary:"Asking someone to do or not do something, asking for and giving permission, and stating rules, with the て- and ない-forms.",
      levels:{
        starter:[
          "Four N5 patterns cover most everyday requests and rules:",
          {
            table:[
              ["Pattern", "Meaning", "Example"],
              ["～てください", "please do", "ちょっと[待]{ま}ってください。"],
              ["～ないでください", "please don’t", "[忘]{わす}れないでください。"],
              ["～てもいいですか", "may I?", "[窓]{まど}を[開]{あ}けてもいいですか。"],
              ["～てはいけません", "you must not", "ここで[食]{た}べてはいけません。"]
            ]
          },
          "The first three are polite and useful almost anywhere: in stores, classes, offices and homes. ～てはいけません is firm. It is right for rules and signs, but it sounds like a telling-off if you use it to refuse a friend. A soft すみません、ちょっと… (“sorry, that’s a bit…”) is the usual polite refusal.",
          "With a noun, ください means “please give me”: [水]{みず}をください (Water, please)."
        ],
        builder:[
          "**Forms.** ～てください and ～てもいいです use the て-form ([書]{か}いてください, [座]{すわ}ってもいいです). ～ないでください uses the ない-form ([吸]{す}わないでください). ～てはいけません uses the て-form + は, pronounced わ; after a で-form it is ～ではいけません ([飲]{の}んではいけません).",
          {table:[["Question", "Yes", "Polite no"], ["[写真]{しゃしん}をとってもいいですか。", "はい、どうぞ。 / はい、いいですよ。", "すみません、ちょっと…。"]]},
          "**Rule or request?** ～てはいけません states a rule (“you must not”); ～ないでください asks (“please don’t”). Signs use both. To someone who is worried about you, [心配]{しんぱい}しないでください is kind; [心配]{しんぱい}してはいけません would sound like an order.",
          "**～てください is still a request.** It is polite, but with a teacher or a boss, speakers often soften it: ～てくださいませんか (would you please…?).",
          "**Casual forms.** ～てはいけない becomes ～ちゃいけない or ～ちゃだめ, and ～ではいけない becomes ～じゃいけない or ～じゃだめ. In casual requests, the て-form alone is enough: ちょっと[待]{ま}って (wait a sec). These are casual and belong with friends and family."
        ],
        pro:[
          "**A politeness ladder for requests.** From casual to very polite: [待]{ま}って, [待]{ま}ってください, [待]{ま}ってくださいませんか, [待]{ま}っていただけませんか, お[待]{ま}ちいただけませんか. The last two use keigo ([[keigo]]), which N4–N3 and the Academic Japanese units cover. Asking as a question (～ませんか) is softer than an instruction.",
          "**Permission and obligation at N4.** ～てもかまいません (it’s no problem if…) is a more formal ～てもいいです. ～なくてもいいです means “you don’t have to”, and ～なければなりません means “you must”. It’s easy to confuse “must not” (～てはいけません) with “don’t have to” (～なくてもいいです): they are very different.",
          "**Signs.** Public signs often use short kanji compounds with [禁止]{きんし} (prohibited): [撮影禁止]{さつえいきんし} (no photography), [立入禁止]{たちいりきんし} (no entry). They are the written equivalents of ～てはいけません, and you will read them long before you need to say them.",
          "**Indirect refusals.** Japanese speakers tend to avoid a direct いいえ in reply to requests. An unfinished ちょっと…, a pause, or an apology usually means no. When you hear one, accept it and don’t press: that is the polite response."
        ]
      },
      related:["te-form", "nai-and-ta-forms", "n5-grammar-patterns"],
      sources:[
        {t:"Tae Kim’s Guide: Other uses of the te-form", url:"https://guidetojapanese.org/learn/grammar/teform"},
        {t:"Tae Kim’s Guide: Compound Sentences (the て-form for joining)", url:"https://guidetojapanese.org/learn/grammar/compound"},
        {t:"IRODORI Japanese for Life in Japan (The Japan Foundation)", url:"https://www.irodori.jpf.go.jp/en/"}
      ],
      checked:"2026-11"
    },
    {
      id:"counters",
      title:"Counters and their sound changes",
      aka:["counter words", "josuushi", "じょすうし", "measure words", "～つ", "～ほん", "～ひき", "～まい", "～にん"],
      tags:["japanese", "numbers", "n5", "vocabulary"],
      summary:"The words added to numbers to count people, things, animals, floors, times and minutes, and the sound changes such as いっぽん, さんぼん and ろっぽん.",
      levels:{
        starter:[
          "In Japanese you can’t just say “three cats”. You add a **counter** to the number, a little word that shows what kind of thing you are counting: [猫]{ねこ}が[三匹]{さんびき}います (there are three cats).",
          "N5 counters: ～つ (general things up to ten: ひとつ, ふたつ…), [人]{にん} (people: [一人]{ひとり}, [二人]{ふたり}, [三人]{さんにん}…), [枚]{まい} (flat things: paper, stamps, shirts), [本]{ほん} (long things: pens, bottles, umbrellas), [匹]{ひき} (small animals), [階]{かい} (floors), [回]{かい} (times), [分]{ふん} (minutes) and [時]{じ} (o’clock).",
          "Some counters change sound after certain numbers: いっぽん, にほん, さんぼん, ろっぽん. It looks random, but it follows patterns, and people will understand you even if you get one wrong.",
          "The number usually goes after the noun and its particle: りんごを[三]{みっ}つ[買]{か}いました (I bought three apples)."
        ],
        builder:[
          "**Sound-change patterns** (for the counters of this unit):",
          {
            list:[
              "1, 6, 8 and 10 shrink to a small っ before counters that start with a k, h or f sound: いっかい, ろっかい, はっかい, じゅっかい.",
              "After that っ, h becomes p: いっぽん, ろっぴき, はっぷん, じゅっぷん.",
              "After 3 and [何]{なん} (ending in ん), h becomes b with [本]{ほん} and [匹]{ひき} (さんぼん, なんびき) but p with [分]{ふん} (さんぷん, なんぷん). [分]{ふん} also gives よんぷん.",
              "[枚]{まい} and [人]{にん} never change."
            ]
          },
          {
            table:[
              ["", "[本]{ほん}", "[匹]{ひき}", "[分]{ふん}"],
              ["1", "いっぽん", "いっぴき", "いっぷん"],
              ["3", "さんぼん", "さんびき", "さんぷん"],
              ["4", "よんほん", "よんひき", "よんぷん"],
              ["6", "ろっぽん", "ろっぴき", "ろっぷん"],
              ["8", "はっぽん (はちほん)", "はっぴき (はちひき)", "はっぷん (はちふん)"],
              ["10", "じゅっぽん", "じゅっぴき", "じゅっぷん"],
              ["?", "なんぼん", "なんびき", "なんぷん"]
            ]
          },
          "**People:** ひとり, ふたり, さんにん, よにん, ごにん, ろくにん, ななにん (also しちにん), はちにん, きゅうにん, じゅうにん. **Time:** よじ (4:00), しちじ (7:00; ななじ is also heard), くじ (9:00). **Floors:** さんがい (also さんかい), なんがい (also なんかい). **Times ([回]{かい}):** さんかい only.",
          "**Big numbers:** さんびゃく, ろっぴゃく, はっぴゃく; さんぜん, はっせん; いちまん. Japanese groups digits in fours: 10,000 is [一万]{いちまん}, and 100,000 is [十万]{じゅうまん}.",
          "**Existence:** counters often go with あります and います: [教室]{きょうしつ}に[学生]{がくせい}が[五人]{ごにん}います."
        ],
        pro:[
          "**Variants that are both correct.** With 8, both the shrunk and the full forms are used: はっぽん and はちほん, はっかい and はちかい. With 10, じっ is the traditional form and じゅっ is now the usual one in speech; the [常用漢字表]{じょうようかんじひょう} (2010) lists ジッ for [十]{じゅう} with the note that ジュッ is also used, and JMdict lists both じっぽん and じゅっぽん. Teach and test whichever your materials use, and accept the other.",
          "**Third floor and “how many floors.”** [三階]{さんがい} and [何階]{なんがい} are the traditional readings; さんかい and なんかい are also common now. [三回]{さんかい} (three times) is only さんかい.",
          "**Native counting** (ひとつ…とお) stops at ten; above that, use plain numbers. Two counters keep native forms for low numbers: [人]{にん} (ひとり, ふたり) and the days of the month (ふつか…とおか, はつか).",
          "**Other common counters** you will meet soon: [個]{こ} for small objects (いっこ, ろっこ, はっこ, じゅっこ), [冊]{さつ} for books (いっさつ, はっさつ, じゅっさつ; but ろくさつ), [歳]{さい} for age (いっさい, はっさい, じゅっさい; 20 is usually [二十歳]{はたち}), [杯]{はい} for cups and glasses (いっぱい, さんばい, ろっぱい), and [台]{だい} for machines and vehicles. Notice that 6 shrinks before k- and h-sounds but not before s-sounds (ろくさつ, ろくさい).",
          "**In practice**, native speakers sometimes just use ～つ or [個]{こ} for objects whose counter they aren’t sure of, and they will understand you if you do the same. Learn the common ones well rather than every rare counter."
        ]
      },
      related:["time-and-dates", "existence-aru-iru", "n5-grammar-patterns", "long-vowels-and-small-tsu"],
      sources:[
        {t:"Wikipedia: Japanese counter word (sound changes and variants)", url:"https://en.wikipedia.org/wiki/Japanese_counter_word"},
        {t:"Wiktionary (Japanese): 十 (ジッ and ジュッ; 常用漢字表 note)", url:"https://ja.wiktionary.org/wiki/%E5%8D%81"}
      ],
      checked:"2026-11"
    },
    {
      id:"time-and-dates",
      title:"Time, dates and durations",
      aka:["telling the time", "days of the week", "months", "dates", "duration", "ついたち", "はつか", "frequency words"],
      tags:["japanese", "numbers", "n5", "vocabulary"],
      summary:"Clock times, days of the week, months, dates with their special readings, durations, から～まで, and how-often words.",
      levels:{
        starter:[
          "Time is a number plus [時]{じ} (o’clock) and [分]{ふん} (minutes): [三時十五分]{さんじじゅうごふん} (3:15), [六時半]{ろくじはん} (6:30). Watch [四時]{よじ}, [七時]{しちじ} and [九時]{くじ}.",
          "Months are a number plus [月]{がつ}: [一月]{いちがつ}… but [四月]{しがつ}, [七月]{しちがつ}, [九月]{くがつ}. Dates are a number plus [日]{にち}, except the 1st–10th, the 14th, the 20th and the 24th, which have special readings: ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか; じゅうよっか, はつか, にじゅうよっか.",
          "For how long, use [時間]{じかん} (hours), [週間]{しゅうかん} (weeks), か[月]{げつ} (months) and [年]{ねん} (years). For how often, use いつも, よく, ときどき, and あまり or ぜんぜん with a negative verb.",
          "These readings take time to learn for everyone. Short daily reviews are the way to fix them."
        ],
        builder:[
          "**Particles.** Clock times, dates, months and years take に: [七時]{しちじ}に, [五月]{ごがつ}に. Days of the week often take に, but it is commonly dropped in conversation. Words relative to now take no に: [今日]{きょう}, [明日]{あした}, [昨日]{きのう}, [今]{いま}, [毎日]{まいにち}, [来週]{らいしゅう}, [今年]{ことし}. Durations take no に: [二時間]{にじかん}[勉強]{べんきょう}しました.",
          "**Ranges** use から (from) and まで (until): [九時]{くじ}から[五時]{ごじ}まで. On notices, the wave dash ～ between two times or dates is read から…まで.",
          {
            table:[
              ["Last", "This", "Next"],
              ["[昨日]{きのう}", "[今日]{きょう}", "[明日]{あした}"],
              ["[先週]{せんしゅう}", "[今週]{こんしゅう}", "[来週]{らいしゅう}"],
              ["[先月]{せんげつ}", "[今月]{こんげつ}", "[来月]{らいげつ}"],
              ["[去年]{きょねん}", "[今年]{ことし}", "[来年]{らいねん}"]
            ]
          },
          "**Durations and sound changes:** [一週間]{いっしゅうかん}, [八週間]{はっしゅうかん}, [十週間]{じゅっしゅうかん}; [一]{いっ}か[月]{げつ}, [六]{ろっ}か[月]{げつ}, [十]{じゅっ}か[月]{げつ}; [四時間]{よじかん}, [九時間]{くじかん}. [一日]{いちにち} means one day; [一日]{ついたち} means the 1st. [二日]{ふつか} to [十日]{とおか} mean both the date and the number of days.",
          "**About:** ごろ for a point in time ([二時]{にじ}ごろ), ぐらい or くらい for an amount ([二時間]{にじかん}ぐらい).",
          "**Frequency:** いつも, よく, ときどき, あまり～ません, ぜんぜん～ません; ～に～[回]{かい} ([週]{しゅう}に[二回]{にかい}, twice a week); [毎日]{まいにち}, [毎朝]{まいあさ}, [毎晩]{まいばん}, [毎週]{まいしゅう}, [毎月]{まいつき}, [毎年]{まいとし}."
        ],
        pro:[
          "**Variant readings.** [七日]{なのか} is also read なぬか. [毎月]{まいつき} is also まいげつ, and [毎年]{まいとし} is also まいねん. [明日]{あした} is あす in formal speech. In business, [一日]{いっぴ} is sometimes used for the 1st, to avoid confusion with [一日]{いちにち} (one day). JMdict also lists にじゅうにち for [二十日]{はつか}, marked as an irregular reading; はつか is the standard reading for the 20th.",
          "**The 24-hour clock** is standard in train schedules, class schedules and many digital displays: [十八時]{じゅうはちじ} is 6 p.m. Midnight is [午前零時]{ごぜんれいじ}, and noon is [正午]{しょうご} or [午後零時]{ごごれいじ}.",
          "**Era years.** Official forms in Japan often use era names alongside, or instead of, the Western year: the Reiwa era ([令和]{れいわ}) began in 2019, so 2026 is [令和]{れいわ}8[年]{ねん}. Expect both on documents.",
          "**The school and business year** ([年度]{ねんど}) in Japan usually runs from April to March, so [新年度]{しんねんど} (the new school or business year) starts in April.",
          "**ぜんぜん + positive.** In casual modern speech, ぜんぜん often intensifies positive words (ぜんぜん[大丈夫]{だいじょうぶ}, totally fine). It is common, but opinions on it differ, so keep the negative pairing in polite speech, writing and tests.",
          "**Weekdays.** The kanji of the days come from the sun, the moon and the five planets visible to the naked eye, which are named after the five classical elements: [日]{にち}, [月]{げつ}, [火]{か}, [水]{すい}, [木]{もく}, [金]{きん}, [土]{ど}. They are also some of the first kanji in the Kanji Lab’s N5 deck."
        ]
      },
      related:["counters", "n5-grammar-patterns", "n5-vocabulary"],
      sources:[
        {t:"Wikipedia: Japanese counter word (days of the month, 時, 月 readings)", url:"https://en.wikipedia.org/wiki/Japanese_counter_word"},
        {t:"IRODORI Japanese for Life in Japan (The Japan Foundation): course materials, A1 to A2/B1", url:"https://www.irodori.jpf.go.jp/en/"},
        {
          t:"The Japan Foundation: Free! New Teaching Materials “Irodori: Japanese for Life in Japan”",
          url:"https://www.jpf.go.jp/e/project/japanese/teach/tsushin/news/202105.html"
        }
      ],
      checked:"2026-11"
    },
    {
      id:"n5-grammar-patterns",
      title:"N5 grammar patterns at a glance",
      aka:["N5 grammar", "JLPT N5 grammar", "beginner grammar list"],
      tags:["japanese", "grammar", "n5", "jlpt"],
      summary:"A one-page map of the main N5 grammar patterns taught in Units 2 and 3, with meanings and examples.",
      levels:{
        starter:[
          "N5 is the first level of the Japanese-Language Proficiency Test. Its grammar is the base of everything that follows: polite sentences with です and ます, the main particles, adjectives, the て-form, plain forms, counters and time.",
          "Units 2 and 3 of this track teach these patterns. Unit 2 covers sentence basics, particles, adjectives and ます verbs. Unit 3 covers the て-form and what is built on it, the plain ない and た forms, ～たい, reasons with から, counters, comparisons, and time.",
          "The JLPT doesn’t publish an official grammar list, so N5 lists from textbooks and websites differ slightly at the edges (see {{jlpt-overview}}). The core is the same everywhere, and the table in the Builder level covers it.",
          "Use this page for review: read a pattern, say an example of your own, and check the lesson if you are unsure."
        ],
        builder:[
          {
            table:[
              ["Pattern", "Meaning", "Example"],
              ["X は Y です", "X is Y", "[私]{わたし}は[学生]{がくせい}です。"],
              ["～か", "question", "[学生]{がくせい}ですか。"],
              ["～ましょう / ～ませんか", "let’s; won’t you…?", "[行]{い}きませんか。"],
              ["あります / います", "there is; have", "[猫]{ねこ}がいます。"],
              ["～て、～", "and then", "[起]{お}きて、[食]{た}べます。"],
              ["～てから", "after doing", "[食]{た}べてから、[出]{で}かけます。"],
              ["～てください", "please do", "[待]{ま}ってください。"],
              ["～てもいいです", "may", "[入]{はい}ってもいいですか。"],
              ["～てはいけません", "must not", "[走]{はし}ってはいけません。"],
              ["～ています", "is doing; state", "[読]{よ}んでいます。"],
              ["まだ～ていません", "not yet", "まだ[食]{た}べていません。"],
              ["～たい(です)", "want to", "[行]{い}きたいです。"],
              ["～がほしい(です)", "want (a thing)", "[車]{くるま}がほしいです。"],
              ["～ないでください", "please don’t", "[忘]{わす}れないでください。"],
              ["～から、～", "because, so", "[暑]{あつ}いですから、[窓]{まど}を[開]{あ}けます。"],
              ["A は B より～", "A is more ～ than B", "[今日]{きょう}は[昨日]{きのう}より[寒]{さむ}いです。"],
              ["A のほうが～", "A is the more ～ one", "バスより[電車]{でんしゃ}のほうが[速]{はや}いです。"],
              ["～の[中]{なか}で～がいちばん～", "the most", "[何]{なに}がいちばん[好]{す}きですか。"],
              ["～から～まで", "from … until", "[九時]{くじ}から[五時]{ごじ}まで"],
              ["～に～[回]{かい}", "… times per …", "[週]{しゅう}に[二回]{にかい}"]
            ]
          },
          "Unit 2’s pages ({{japanese-sentence-basics}}, {{particles-wa-ga}}, {{particles-o-ni-de}}, {{i-and-na-adjectives}}, {{masu-verbs}}) give the details for the first rows; this unit’s pages ({{te-form}}, {{nai-and-ta-forms}}, {{requests-and-permission}}, {{counters}}, {{time-and-dates}}) cover the rest."
        ],
        pro:[
          "**Patterns on the border of N5.** Because there is no official list, some patterns appear at N5 in one source and at N4 in another. Common border cases: ～てから (after doing), ほしい (want), まだ～ていません (not yet), ～たことがあります (have done), ～たり～たりします (do things like…), ～ながら (while), ～たほうがいいです (had better), ～ので (because) and ～たがる (someone else wants). This track teaches the first three here at N5 and the others at N4. ～たことがある and ～たり are in Unit 5, Lesson 9, and ～ので is in Unit 5, Lesson 12. ～たほうがいい is in Unit 6, Lesson 13, with ～てみる. ～ながら is in Unit 7, Lesson 13, with ～のに and ～し. ～たがる is in Unit 7, Lesson 10, with ～かた. Other textbooks and lists draw the line in different places, so don’t worry if yours differs.",
          "**What the test does with grammar.** At N5, grammar has its own part of the test, in the section “Language Knowledge (Grammar)・Reading”: questions ask you to choose the right particle or form for a gap, to put parts of a sentence in order, and to choose words that fit a short text. Reading and listening questions then use the same grammar in context. Knowing a form passively is not enough; practice choosing between similar forms (は or が, に or で, ～ています or ～ます, どちら or どれ).",
          "**Why the て-form and plain forms matter so much.** Almost all N4 grammar is built on them: ～てみる, ～てしまう, ～ておく, ～と[思]{おも}う, ～つもり, relative clauses, conditionals. Time spent making them automatic now will help you many times later.",
          "**Next steps.** Unit 4 covers N5 kanji, vocabulary and reading. Unit 5 turns the plain forms into natural casual speech. For more practice with audio, the Japan Foundation’s Irodori course (A1 to A2/B1) and Tae Kim’s free online guide are good companions."
        ]
      },
      related:[
        "te-form",
        "nai-and-ta-forms",
        "requests-and-permission",
        "counters",
        "time-and-dates",
        "existence-aru-iru",
        "japanese-sentence-basics",
        "jlpt-overview"
      ],
      sources:[
        {t:"Tae Kim’s Guide: Desire and Suggestions (～たい)", url:"https://www.guidetojapanese.org/learn/grammar/desire"},
        {t:"Tae Kim’s Guide: Using 「方」 and 「よる」 (comparisons with 方 and より)", url:"https://www.guidetojapanese.org/learn/grammar/comparison"},
        {t:"IRODORI Japanese for Life in Japan (The Japan Foundation)", url:"https://www.irodori.jpf.go.jp/en/"}
      ],
      checked:"2026-11"
    }
  ],
  terms:[
    {
      id:"te-form",
      term:"て-form",
      def:"The verb form ending in て or で ([食]{た}べて, [書]{か}いて, [読]{よ}んで). It has no tense of its own and joins onto other words: another verb (“and then”), ください, います and more.",
      codex:"te-form"
    },
    {
      id:"onbin",
      term:"Onbin (おんびん)",
      def:"The sound changes that reshaped godan verbs over the centuries: [書]{か}きて became [書]{か}いて, [待]{ま}ちて became [待]{ま}って, [読]{よ}みて became [読]{よ}んで. They explain the shapes of the て- and た-forms.",
      codex:"te-form"
    },
    {
      id:"te-iru",
      term:"～ています",
      def:"The て-form plus います. It describes an action in progress ([読]{よ}んでいます, is reading), a habit or job, or a state that continues after a change ([結婚]{けっこん}しています, is married).",
      codex:"te-form"
    },
    {
      id:"kudasai",
      term:"～てください",
      def:"The て-form plus ください makes a polite request, “please do…” ([待]{ま}ってください). After a noun with を, ください means “please give me”. The negative request is ～ないでください.",
      codex:"requests-and-permission"
    },
    {
      id:"nai-form",
      term:"ない-form",
      def:"The plain negative of a verb: [書]{か}かない, [食]{た}べない, しない, [来]{こ}ない, and ある → ない. It conjugates like an い-adjective (past: ～なかった).",
      codex:"nai-and-ta-forms"
    },
    {
      id:"ta-form",
      term:"た-form",
      def:"The plain past of a verb, made like the て-form but with た or だ: [書]{か}いた, [飲]{の}んだ, [行]{い}った, [食]{た}べた, した, [来]{き}た.",
      codex:"nai-and-ta-forms"
    },
    {
      id:"plain-form",
      term:"Plain form",
      def:"A verb or adjective form without です or ます, such as [食]{た}べる, [食]{た}べない, [食]{た}べた, [食]{た}べなかった. Used in casual speech, inside longer sentences and before many grammar patterns.",
      codex:"nai-and-ta-forms"
    },
    {
      id:"tai-form",
      term:"～たい (want to)",
      def:"The ます stem plus たい: [行]{い}きたい (want to go). It conjugates like an い-adjective (～たくない, ～たかった) and describes your own wishes.",
      codex:"n5-grammar-patterns"
    },
    {
      id:"kara-reason",
      term:"から (because)",
      def:"After a sentence, から gives a reason: [雨]{あめ}ですから、[行]{い}きません (It’s raining, so I won’t go). After a plain noun or な-adjective, add だ: [雨]{あめ}だから.",
      codex:"n5-grammar-patterns"
    },
    {
      id:"comparison-yori",
      term:"より and のほう (comparison)",
      def:"A は B より～ means “A is more ～ than B”. To answer “which of two?”, say A のほうが～. For three or more, use ～の[中]{なか}で～がいちばん～ (the most).",
      codex:"n5-grammar-patterns"
    },
    {
      id:"counter",
      term:"Counter",
      def:"A word added to a number to show what kind of thing is counted: [三人]{さんにん} (three people), [二枚]{にまい} (two flat things), [五本]{ごほん} (five long things). Some cause sound changes, as in いっぽん.",
      codex:"counters"
    },
    {
      id:"time-expression",
      term:"Time expression",
      def:"A word or phrase for when something happens: [三時]{さんじ}, [月曜日]{げつようび}, [明日]{あした}, [毎朝]{まいあさ}. Clock times, dates and years take に; words relative to now, such as [今日]{きょう} and [来週]{らいしゅう}, don’t.",
      codex:"time-and-dates"
    },
    {
      id:"frequency-word",
      term:"Frequency word",
      def:"A word for how often: いつも (always), よく (often), ときどき (sometimes), あまり (not often) and ぜんぜん (not at all, never). あまり and ぜんぜん go with a negative verb.",
      codex:"time-and-dates"
    }
  ],
  bank:[
    {
      id:"e3u3-q01",
      lesson:"e3u3-l1",
      level:1,
      q:"Which of these is the て-form of [食]{た}べる (eat)?",
      options:[
        {t:"[食]{た}べて", ok:true, why:"[食]{た}べる is an ichidan verb, so you drop る and add て."},
        {t:"[食]{た}べって", why:"Godan verbs that end in う, つ or る take って. [食]{た}べる is an ichidan verb ([食]{た}べます), so it just takes て."},
        {t:"[食]{た}べんで", why:"Godan verbs that end in む, ぶ or ぬ take んで."},
        {t:"[食]{た}べいて", why:"Godan verbs that end in く take いて."}
      ]
    },
    {
      id:"e3u3-q02",
      lesson:"e3u3-l1",
      level:1,
      q:"What does the て-form show on its own?",
      options:[
        {
          t:"No tense or politeness: it connects to other words or verbs",
          ok:true,
          why:"The て-form connects one part to the next. You see the tense and the politeness in what follows, such as ました or ください."
        },
        {t:"The past tense", why:"You show the past with the た-form or ～ました. In [行]{い}って、[見]{み}ました, the past comes from ました at the end."},
        {t:"Politeness", why:"The て-form itself is neither polite nor plain. ～てください and ～ています are polite because of ください and ます."},
        {t:"The negative", why:"For the negative, you use the ない-form or ～ません."}
      ]
    },
    {
      id:"e3u3-q03",
      lesson:"e3u3-l1",
      level:2,
      q:"What is the て-form of [待]{ま}つ (wait)?",
      options:[
        {t:"[待]{ま}って", ok:true, why:"[待]{ま}つ ends in つ, and verbs in う, つ and る take って."},
        {t:"[待]{ま}ちて", why:"You can’t add て to the ます stem of a godan verb anymore. The つ changes to って."},
        {t:"[待]{ま}んで", why:"Only verbs that end in む, ぶ and ぬ take んで."},
        {t:"[待]{ま}いて", why:"いて is the ending for verbs in く, and [待]{ま}つ ends in つ."}
      ]
    },
    {
      id:"e3u3-q04",
      lesson:"e3u3-l1",
      level:2,
      q:"[脱]{ぬ}ぐ means “take off (clothes, shoes)”. What is its て-form?",
      options:[
        {t:"[脱]{ぬ}いで", ok:true, why:"[脱]{ぬ}ぐ ends in ぐ, which changes to いで, with a voiced で."},
        {t:"[脱]{ぬ}いて", why:"Verbs in く take いて. ぐ is voiced, so it takes a voiced で: [脱]{ぬ}いで."},
        {t:"[脱]{ぬ}って", why:"Verbs that end in う, つ and る take って, but [脱]{ぬ}ぐ ends in ぐ."},
        {t:"[脱]{ぬ}んで", why:"You use んで for verbs that end in む, ぶ and ぬ."}
      ]
    },
    {
      id:"e3u3-q05",
      lesson:"e3u3-l1",
      level:2,
      q:"[走]{はし}る (run) ends in -iru, and its ます-form is [走]{はし}ります. What is its て-form?",
      options:[
        {t:"[走]{はし}って", ok:true, why:"る became り in the ます-form, so this is a godan verb, and る changes to って."},
        {t:"[走]{はし}て", why:"You used the ichidan pattern, but [走]{はし}ります shows that this is a godan verb."},
        {t:"[走]{はし}りて", why:"You added て to the ます stem, and godan verbs don’t do that."},
        {t:"[走]{はし}んで", why:"Verbs that end in む, ぶ and ぬ take んで, but [走]{はし}る ends in る."}
      ]
    },
    {
      id:"e3u3-q06",
      lesson:"e3u3-l6",
      level:3,
      q:"Cheska writes: [日曜日]{にちようび}に[公園]{こうえん}へ[行]{い}いて、[友達]{ともだち}と[遊]{あそ}びました。 What should she fix?",
      options:[
        {t:"[行]{い}いて → [行]{い}って", ok:true, why:"[行]{い}く is the exception among く verbs, and its て-form is [行]{い}って. The rest of Cheska’s sentence is correct."},
        {t:"[遊]{あそ}びました → [遊]{あそ}んで", why:"The last verb has to show the tense and the politeness, so [遊]{あそ}びました is right."},
        {t:"[行]{い}いて → [行]{い}きました", why:"You can’t join two finished clauses with a comma like this. The first verb should be in the て-form."},
        {t:"Nothing: the sentence is correct", why:"There’s a mistake in [行]{い}いて. The て-form of [行]{い}く is [行]{い}って."}
      ]
    },
    {
      id:"e3u3-q07",
      lesson:"e3u3-l6",
      level:3,
      q:"Toby wants to say “This café is cheap and the coffee is good.” Which sentence is correct?",
      options:[
        {t:"この[喫茶店]{きっさてん}は[安]{やす}くて、コーヒーがおいしいです。", ok:true, why:"[安]{やす}い is an い-adjective, so you drop the い and add くて."},
        {t:"この[喫茶店]{きっさてん}は[安]{やす}いで、コーヒーがおいしいです。", why:"な-adjectives and nouns take で. [安]{やす}い is an い-adjective, so it needs くて."},
        {t:"この[喫茶店]{きっさてん}は[安]{やす}くで、コーヒーがおいしいです。", why:"The ending should be くて, with て instead of で."},
        {t:"この[喫茶店]{きっさてん}は[安]{やす}いて、コーヒーがおいしいです。", why:"You need to drop the い of the adjective and add くて: [安]{やす}くて."}
      ]
    },
    {
      id:"e3u3-q08",
      lesson:"e3u3-l1",
      level:1,
      q:"The て-form of [来]{く}る is written 来て. How is it read?",
      options:[
        {t:"きて", ok:true, why:"[来]{く}る changes its reading. You say き in [来]{き}ます and in [来]{き}て."},
        {t:"くて", why:"You read this kanji く only in the dictionary form, [来]{く}る."},
        {t:"こて", why:"You say こ in the negative, [来]{こ}ない, but not in the て-form."},
        {t:"きって", why:"This word has no small っ. You say [来]{き}て."}
      ]
    },
    {
      id:"e3u3-q09",
      lesson:"e3u3-l6",
      level:2,
      q:"Kaito says: [宿題]{しゅくだい}をしてから、テレビを[見]{み}ます。 What does he mean?",
      options:[
        {t:"He watches TV after doing his homework.", ok:true, why:"～てから means “after doing”, so Kaito does his homework first."},
        {
          t:"He does his homework while watching TV.",
          why:"“While” needs a different pattern (～ながら, which is N4 grammar). ～てから puts one action after the other."
        },
        {t:"He watched TV before doing his homework.", why:"The order is the other way around. Also, ～ます at the end is non-past, so Kaito isn’t talking about the past."},
        {t:"He does his homework because he watches TV.", why:"～てから tells you the order in time, not a reason. For a reason, you put から after a full sentence."}
      ]
    },
    {
      id:"e3u3-q10",
      lesson:"e3u3-l2",
      level:1,
      q:"What does ～てもいいですか ask?",
      options:[
        {t:"Permission: “May I…?”", ok:true, why:"～てもいいです means “it’s all right to…”. When you add か, you ask for permission."},
        {t:"A request for someone else to act: “Please…”", why:"You use ～てください when you want someone else to do something."},
        {t:"Whether something is forbidden by a rule", why:"When there’s a rule against something, you use ～てはいけません."},
        {t:"Whether someone is doing something now", why:"To ask what someone is doing now, you’d use ～ていますか."}
      ]
    },
    {
      id:"e3u3-q11",
      lesson:"e3u3-l7",
      level:1,
      q:"What does [雨]{あめ}が[降]{ふ}っています mean?",
      options:[
        {t:"It’s raining (now).", ok:true, why:"Rain can fall for a while, so [降]{ふ}る is an activity that lasts. With ～ています, it’s in progress."},
        {t:"It will rain.", why:"“It will rain” would be [雨]{あめ}が[降]{ふ}ります (with a time word such as [明日]{あした})."},
        {t:"It rained yesterday.", why:"“It rained yesterday” would be [昨日]{きのう}[雨]{あめ}が[降]{ふ}りました."},
        {t:"Please make it rain.", why:"You can’t make a request with ～ています. For requests, use ～てください."}
      ]
    },
    {
      id:"e3u3-q12",
      lesson:"e3u3-l2",
      level:2,
      q:"Cheska wants to ask a stranger to speak more slowly. Which is correct?",
      options:[
        {t:"もう[少]{すこ}しゆっくり[話]{はな}してください。", ok:true, why:"The て-form of [話]{はな}す is [話]{はな}して. With ください, it means “Please speak a little more slowly.”"},
        {t:"もう[少]{すこ}しゆっくり[話]{はな}すください。", why:"You need the て-form before ください, not the dictionary form."},
        {t:"もう[少]{すこ}しゆっくり[話]{はな}してはいけません。", why:"This means “You must not speak slowly”. It’s the opposite of what Cheska wants, and it’s far too strong."},
        {t:"もう[少]{すこ}しゆっくり[話]{はな}してもいいですか。", why:"Cheska would be asking for permission for herself (“May I speak more slowly?”)."}
      ]
    },
    {
      id:"e3u3-q13",
      lesson:"e3u3-l7",
      level:2,
      q:"How do you say “My older sister is married”?",
      options:[
        {t:"[姉]{あね}は[結婚]{けっこん}しています。", ok:true, why:"[結婚]{けっこん}する is a change, so ～ています describes the result, which is still true."},
        {t:"[姉]{あね}は[結婚]{けっこん}します。", why:"This sentence is about the future: “My sister will get married”."},
        {t:"[姉]{あね}は[結婚]{けっこん}してください。", why:"This sentence is a request (“Please get married”), and a request doesn’t fit with は here."},
        {t:"[姉]{あね}は[結婚]{けっこん}してはいけません。", why:"With ～てはいけません, you’d say “My sister must not get married”."}
      ]
    },
    {
      id:"e3u3-q14",
      lesson:"e3u3-l2",
      level:3,
      q:"Yến sees this sign at a museum: [館内]{かんない}で[写真]{しゃしん}をとってはいけません。 What does it tell her?",
      options:[
        {t:"Photos are not allowed inside.", ok:true, why:"～てはいけません states a rule, so you must not take photos inside the building."},
        {t:"Please take photos inside.", why:"“Please take photos” would have ～てください."},
        {t:"You may take photos inside.", why:"If photos were allowed, the sign would use ～てもいいです."},
        {t:"Someone is taking photos inside.", why:"For something that’s happening now, you’d use ～ています."}
      ]
    },
    {
      id:"e3u3-q15",
      lesson:"e3u3-l7",
      level:2,
      q:"Cheska asks: [大西]{おおにし}[先生]{せんせい}を[知]{し}っていますか。 You have never heard of Professor Ōnishi. What do you answer?",
      options:[
        {t:"いいえ、[知]{し}りません。", ok:true, why:"The negative of [知]{し}っています is [知]{し}りません."},
        {t:"いいえ、[知]{し}っていません。", why:"This is a very common mistake. [知]{し}る is special, so “I don’t know” is [知]{し}りません."},
        {t:"いいえ、[知]{し}りませんでした。", why:"This answer is past (“I didn’t know”), so it sounds as if you know now."},
        {t:"はい、[知]{し}りません。", why:"はい doesn’t fit with the negative answer that follows it. Use いいえ."}
      ]
    },
    {
      id:"e3u3-q16",
      lesson:"e3u3-l7",
      level:3,
      q:"Rodrigo texts Cheska: [今]{いま}、[空港]{くうこう}に[来]{き}ています。 What should the friend understand?",
      options:[
        {t:"He has arrived at the airport and is there now.", ok:true, why:"When you use ～ています with [来]{く}る, you describe the state after arriving."},
        {t:"He is on his way to the airport.", why:"“I’m on my way” would be [空港]{くうこう}に[向]{む}かっています. [来]{き}ています means that Rodrigo has arrived."},
        {t:"He comes to the airport every day for work.", why:"You can use ～ています for a habit, but [今]{いま} (now) shows that Rodrigo means the present moment."},
        {t:"He wants the friend to come to the airport.", why:"For this, Rodrigo would send a request such as [空港]{くうこう}に[来]{き}てください."}
      ]
    },
    {
      id:"e3u3-q17",
      lesson:"e3u3-l2",
      level:1,
      q:"How is the は in ～てはいけません pronounced?",
      options:[
        {t:"わ, because it is the particle は", ok:true, why:"You always pronounce the particle は as わ, so てはいけません sounds like “te wa ikemasen”."},
        {t:"は, as in はな (flower)", why:"Inside a word you read は as “ha”, but here it’s the particle, so you read it わ."},
        {t:"ば, because it follows て", why:"The は doesn’t change to ば here."},
        {t:"It is silent", why:"You do pronounce the particle, and it sounds like わ."}
      ]
    },
    {
      id:"e3u3-q18",
      lesson:"e3u3-l2",
      level:2,
      q:"A friend asks: このノートを[使]{つか}ってもいいですか。 You are happy to say yes. Which reply fits?",
      options:[
        {t:"はい、どうぞ。", ok:true, why:"This means “Yes, go ahead”. It’s a natural, friendly way to say yes."},
        {t:"いいえ、[使]{つか}ってはいけません。", why:"This is a firm no, but you wanted to say yes."},
        {t:"すみません、ちょっと…。", why:"With this reply you politely refuse."},
        {t:"はい、[使]{つか}っています。", why:"This means “Yes, I’m using it”, which doesn’t answer the question."}
      ]
    },
    {
      id:"e3u3-q19",
      lesson:"e3u3-l7",
      level:3,
      q:"A friend asks: もう[昼]{ひる}ごはんを[食]{た}べましたか。 You haven’t eaten yet. What do you answer?",
      options:[
        {t:"いいえ、まだ[食]{た}べていません。", ok:true, why:"まだ with ～ていません means “not yet”. You still haven’t eaten."},
        {t:"いいえ、まだ[食]{た}べません。", why:"This sounds like “I won’t eat yet”, so it’s about the future. You want to say “I haven’t eaten yet”."},
        {t:"いいえ、もう[食]{た}べました。", why:"いいえ (no) doesn’t fit with もう[食]{た}べました (I’ve already eaten)."},
        {t:"はい、まだ[食]{た}べていません。", why:"Your friend asks “Have you eaten?” When you haven’t, start your answer with いいえ."}
      ]
    },
    {
      id:"e3u3-q20",
      lesson:"e3u3-l3",
      level:1,
      q:"What is the ない-form of [飲]{の}む (drink)?",
      options:[
        {t:"[飲]{の}まない", ok:true, why:"[飲]{の}む is a godan verb, so む becomes ま before ない."},
        {t:"[飲]{の}みない", why:"Godan verbs need an a-sound before ない: [飲]{の}まない."},
        {t:"[飲]{の}むない", why:"You can’t add ない to the dictionary form."},
        {t:"[飲]{の}めない", why:"The word [飲]{の}めない does exist, but it means “can’t drink”. It’s the negative of a different form ([飲]{の}める, can drink)."}
      ]
    },
    {
      id:"e3u3-q21",
      lesson:"e3u3-l3",
      level:1,
      q:"What is the plain past of [行]{い}く (go)?",
      options:[
        {t:"[行]{い}った", ok:true, why:"The た-form works like the て-form, so [行]{い}って gives you [行]{い}った."},
        {t:"[行]{い}いた", why:"[行]{い}く is the exception among く verbs, and that’s true for the た-form too."},
        {t:"[行]{い}きた", why:"You added た to the ます stem, and godan verbs don’t do that."},
        {t:"[行]{い}くた", why:"You can’t add た to the dictionary form."}
      ]
    },
    {
      id:"e3u3-q22",
      lesson:"e3u3-l3",
      level:2,
      q:"What is the plain past negative of [食]{た}べる?",
      options:[
        {t:"[食]{た}べなかった", ok:true, why:"[食]{た}べない changes like an い-adjective, so ない becomes なかった."},
        {t:"[食]{た}べないでした", why:"[食]{た}べない changes like an い-adjective, so it doesn’t take でした. Use なかった."},
        {t:"[食]{た}べたない", why:"You make the negative from the ない-form, not from the た-form."},
        {t:"[食]{た}べませんだ", why:"This mixes the polite ません with the plain だ, and a form like that doesn’t exist."}
      ]
    },
    {
      id:"e3u3-q23",
      lesson:"e3u3-l3",
      level:2,
      q:"What is the ない-form of [会]{あ}う (meet)?",
      options:[
        {t:"[会]{あ}わない", ok:true, why:"[会]{あ}う ends in う, and verbs like that have わ before ない."},
        {t:"[会]{あ}あない", why:"The う changes to わ, not to あ."},
        {t:"[会]{あ}ない", why:"[会]{あ}う is a godan verb, not an ichidan verb, so you can’t just drop a sound."},
        {t:"[会]{あ}いない", why:"You need a sound from the a-row before ない. For う, it’s わ."}
      ]
    },
    {
      id:"e3u3-q24",
      lesson:"e3u3-l8",
      level:3,
      q:"Rodrigo told Mariya that he wants to go to Osaka. Which is the most natural way for Mariya to report this?",
      options:[
        {
          t:"ロドリゴさんは[大阪]{おおさか}へ[行]{い}きたいと[言]{い}っています。",
          ok:true,
          why:"In Japanese, you usually report another person’s wishes as something they said. You don’t state their feelings directly."
        },
        {
          t:"ロドリゴさんは[大阪]{おおさか}へ[行]{い}きたいです。",
          why:"Here Mariya states Rodrigo’s wish as a fact, as if she could read his mind. Japanese normally avoids that."
        },
        {t:"ロドリゴさんは[大阪]{おおさか}へ[行]{い}くたいと[言]{い}っています。", why:"You add たい to the ます stem: [行]{い}きたい."},
        {t:"ロドリゴさんは[大阪]{おおさか}へ[行]{い}きたくないと[言]{い}っています。", why:"Mariya would be saying the opposite: that Rodrigo doesn’t want to go."}
      ]
    },
    {
      id:"e3u3-q25",
      lesson:"e3u3-l8",
      level:2,
      q:"How do you say “I wanted to see the movie” politely?",
      options:[
        {t:"[映画]{えいが}が[見]{み}たかったです。", ok:true, why:"～たい works like an い-adjective, so its past is ～たかった. Then you add です."},
        {t:"[映画]{えいが}が[見]{み}たいでした。", why:"You can’t make the past of an い-adjective with でした, and ～たい works like one. Use ～たかったです."},
        {t:"[映画]{えいが}が[見]{み}たいかったです。", why:"You need to drop the い before you add かった: [見]{み}たかった."},
        {t:"[映画]{えいが}が[見]{み}たかったでした。", why:"かった already shows the past, so you add です, not でした."}
      ]
    },
    {
      id:"e3u3-q26",
      lesson:"e3u3-l8",
      level:1,
      q:"A sign on a door says: [押]{お}さないでください。 What does it mean?",
      options:[
        {t:"Please don’t push.", ok:true, why:"The ない-form with でください means “please don’t”."},
        {t:"Please push.", why:"“Please push” would be [押]{お}してください."},
        {t:"You may push.", why:"If you were allowed to push, the sign would say [押]{お}してもいいです."},
        {t:"Someone is pushing.", why:"“Someone is pushing” would be [押]{お}しています."}
      ]
    },
    {
      id:"e3u3-q27",
      lesson:"e3u3-l8",
      level:3,
      q:"Rodrigo says: [暇]{ひま}から、[手伝]{てつだ}います。 (I’m free, so I’ll help.) What should he fix?",
      options:[
        {t:"Add だ or です before から: [暇]{ひま}だから or [暇]{ひま}ですから.", ok:true, why:"[暇]{ひま} is a な-adjective. In the plain form, it needs だ before から."},
        {t:"Change から to まで.", why:"まで means “until”, but Rodrigo wants to say “because”."},
        {t:"Change [手伝]{てつだ}います to [手伝]{てつだ}って.", why:"The part with the result ends the sentence, so it needs a full verb. [手伝]{てつだ}います is right."},
        {t:"Nothing: the sentence is correct.", why:"Rodrigo left something out: [暇]{ひま}から needs だ or です."}
      ]
    },
    {
      id:"e3u3-q28",
      lesson:"e3u3-l3",
      level:1,
      q:"The plain negative of [来]{く}る (come) is written 来ない. How is it read?",
      options:[
        {t:"こない", ok:true, why:"[来]{く}る has three readings: く, き and こ. In the ない-form you say こ."},
        {t:"くない", why:"You say く only in the dictionary form."},
        {t:"きない", why:"You say き in [来]{き}ます and [来]{き}て, but not in the ない-form."},
        {t:"らない", why:"You can’t read the kanji of [来]{く}る this way."}
      ]
    },
    {
      id:"e3u3-q29",
      lesson:"e3u3-l4",
      level:1,
      q:"How is 300 (三百) read?",
      options:[
        {t:"さんびゃく", ok:true, why:"After さん, ひゃく becomes びゃく."},
        {t:"さんひゃく", why:"After さん, ひ changes to び: さんびゃく."},
        {t:"さんぴゃく", why:"You say ぴゃく after a small っ (ろっぴゃく, はっぴゃく), but not after ん."},
        {t:"みっつひゃく", why:"You can’t use the native numbers with ひゃく."}
      ]
    },
    {
      id:"e3u3-q30",
      lesson:"e3u3-l9",
      level:1,
      q:"Which counter do you use for sheets of paper?",
      options:[
        {t:"～[枚]{まい}", ok:true, why:"Paper is flat and thin, and that’s what you count with [枚]{まい}."},
        {t:"～[本]{ほん}", why:"You use [本]{ほん} for long, thin things such as pens."},
        {t:"～[匹]{ひき}", why:"You use [匹]{ひき} to count small animals."},
        {t:"～[人]{にん}", why:"You use [人]{にん} to count people."}
      ]
    },
    {
      id:"e3u3-q31",
      lesson:"e3u3-l9",
      level:1,
      q:"How do you say “four people”?",
      options:[
        {t:"よにん", ok:true, why:"Before [人]{にん}, you read 4 as よ, so four people is よにん."},
        {t:"よんにん", why:"よん is the usual reading of 4, but before [人]{にん} you say よ."},
        {t:"しにん", why:"You don’t use し to count people (and しにん sounds like a word for the dead)."},
        {t:"よっつにん", why:"You can’t combine the native numbers with [人]{にん}."}
      ]
    },
    {
      id:"e3u3-q32",
      lesson:"e3u3-l4",
      level:2,
      q:"How do you say 100,000 yen?",
      options:[
        {t:"じゅうまんえん", ok:true, why:"In Japanese you count in units of 10,000 (まん). 100,000 is 10 × 10,000, so it’s じゅうまん."},
        {t:"ひゃくせんえん", why:"You can’t say “a hundred thousand” word for word in Japanese. You count how many まん there are: じゅうまん."},
        {t:"いちまんえん", why:"いちまん is only 10,000."},
        {t:"ひゃくまんえん", why:"ひゃくまん is 1,000,000, so that’s too much."}
      ]
    },
    {
      id:"e3u3-q33",
      lesson:"e3u3-l9",
      level:3,
      q:"Cheska writes: [家]{いえ}に[犬]{いぬ}が[二本]{にほん}います。 What should she fix?",
      options:[
        {t:"[二本]{にほん} → [二匹]{にひき}", ok:true, why:"Dogs are small animals, so you count them with [匹]{ひき}."},
        {t:"[二本]{にほん} → [二人]{ふたり}", why:"You use [人]{にん} to count people, not dogs."},
        {t:"[二本]{にほん} → [二枚]{にまい}", why:"You use [枚]{まい} to count flat things."},
        {t:"Nothing: the sentence is correct.", why:"[本]{ほん} is for long, thin things, so you can’t count animals with it."}
      ]
    },
    {
      id:"e3u3-q34",
      lesson:"e3u3-l9",
      level:2,
      q:"How do you say “I bought two umbrellas”?",
      options:[
        {t:"[傘]{かさ}を[二本]{にほん}[買]{か}いました。", ok:true, why:"You count umbrellas with [本]{ほん}, and the number goes after を, before the verb."},
        {t:"[傘]{かさ}を[二人]{ふたり}[買]{か}いました。", why:"You use [人]{にん} to count people, not umbrellas."},
        {t:"[傘]{かさ}が[二本]{にほん}[買]{か}いました。", why:"The thing that you buy takes を, not が."},
        {t:"[傘]{かさ}を[二本]{にほん}ありました。", why:"ありました means “there were”, not “bought”. It doesn’t take を either."}
      ]
    },
    {
      id:"e3u3-q35",
      lesson:"e3u3-l10",
      level:3,
      q:"You want to ask a friend which season they like best (out of the four). Which question fits?",
      options:[
        {
          t:"[季節]{きせつ}の[中]{なか}で、いつがいちばん[好]{す}きですか。",
          ok:true,
          why:"To choose from three or more, use ～の[中]{なか}で, a question word with が, and いちばん. Seasons are times, so いつ fits."
        },
        {t:"[季節]{きせつ}の[中]{なか}で、どちらがいちばん[好]{す}きですか。", why:"You use どちら for a choice between two, but there are four seasons."},
        {t:"[季節]{きせつ}の[中]{なか}で、いつはいちばん[好]{す}きですか。", why:"Question words take が, not は."},
        {t:"[季節]{きせつ}の[中]{なか}で、いつのほうが[好]{す}きですか。", why:"You use のほう to compare two things. To ask about the most out of several, use いちばん."}
      ]
    },
    {
      id:"e3u3-q36",
      lesson:"e3u3-l9",
      level:2,
      q:"In Japan, what does [二階]{にかい} mean in トイレは[二階]{にかい}にあります？",
      options:[
        {t:"The floor directly above the ground floor", ok:true, why:"In Japan the ground floor is [一階]{いっかい}, so [二階]{にかい} is the next floor up."},
        {t:"Two floors above the ground floor", why:"This is what “second floor” means in British English. In Japan the ground floor is already [一階]{いっかい}."},
        {t:"Twice", why:"“Twice” is [二回]{にかい}, written with a different kanji ([回]{かい})."},
        {t:"Two restrooms", why:"You count floors with [階]{かい}, not things."}
      ]
    },
    {
      id:"e3u3-q37",
      lesson:"e3u3-l4",
      level:2,
      q:"Yến hears a price: ろっぴゃくごじゅうえん. How much is it?",
      options:[
        {t:"650 yen", ok:true, why:"ろっぴゃく is 600 and ごじゅう is 50, so the price is 650 yen."},
        {t:"6,050 yen", why:"6,000 would be ろくせん. ろっぴゃく is 600."},
        {t:"6,500 yen", why:"6,500 would be ろくせんごひゃく."},
        {t:"605 yen", why:"605 would be ろっぴゃくご. ごじゅう is 50."}
      ]
    },
    {
      id:"e3u3-q38",
      lesson:"e3u3-l5",
      level:1,
      q:"How do you say September?",
      options:[
        {t:"くがつ", ok:true, why:"In the name of the month, you read 9 as く: くがつ."},
        {t:"きゅうがつ", why:"You usually read 9 as きゅう, but this month is くがつ."},
        {t:"ここのがつ", why:"You don’t use the native numbers for months."},
        {t:"くつき", why:"In the names of months, you read this kanji がつ, not つき."}
      ]
    },
    {
      id:"e3u3-q39",
      lesson:"e3u3-l5",
      level:1,
      q:"What does [半]{はん} mean in [六時半]{ろくじはん}?",
      options:[
        {t:"Half past: 6:30", ok:true, why:"After the hour, [半]{はん} means thirty minutes past."},
        {t:"Half an hour before: 5:30", why:"[半]{はん} means half past the hour, not half an hour before it."},
        {t:"About: around six", why:"For “about”, you’d use ごろ: [六時]{ろくじ}ごろ."},
        {t:"Sharp: exactly six", why:"[半]{はん} adds thirty minutes, so it can’t be six sharp."}
      ]
    },
    {
      id:"e3u3-q40",
      lesson:"e3u3-l5",
      level:2,
      q:"How do you read “the 4th” (of the month)?",
      options:[
        {t:"よっか", ok:true, why:"The 4th has a special native reading: よっか."},
        {t:"よんにち", why:"The dates from the 1st to the 10th have native readings, so you don’t say よんにち for the 4th."},
        {t:"しにち", why:"You don’t use し for this date. The 4th is よっか."},
        {t:"よっつか", why:"You can’t put よっつ and か together. The date is よっか."}
      ]
    },
    {
      id:"e3u3-q41",
      lesson:"e3u3-l5",
      level:2,
      q:"Which sentence is correct?",
      options:[
        {t:"[明日]{あした}、[友達]{ともだち}に[会]{あ}います。", ok:true, why:"Tomorrow is counted from now, and words like that take no に."},
        {t:"[明日]{あした}に、[友達]{ともだち}に[会]{あ}います。", why:"[明日]{あした} is counted from now, and words like that don’t take に."},
        {t:"[明日]{あした}で、[友達]{ともだち}に[会]{あ}います。", why:"You don’t use で to say when something happens."},
        {t:"[明日]{あした}から、[友達]{ともだち}に[会]{あ}いました。", why:"から means “from”. Also, ました is past, so it clashes with [明日]{あした} (tomorrow)."}
      ]
    },
    {
      id:"e3u3-q42",
      lesson:"e3u3-l11",
      level:2,
      q:"How do you say “I studied for two hours”?",
      options:[
        {t:"[二時間]{にじかん}[勉強]{べんきょう}しました。", ok:true, why:"[二時間]{にじかん} says how long you studied, and a length of time takes no particle."},
        {t:"[二時]{にじ}に[勉強]{べんきょう}しました。", why:"This sentence means “I studied at two o’clock”."},
        {t:"[二時間]{にじかん}に[勉強]{べんきょう}しました。", why:"A length of time doesn’t take に."},
        {t:"[二時]{にじ}から[勉強]{べんきょう}しました。", why:"This sentence means “I studied from two o’clock”."}
      ]
    },
    {
      id:"e3u3-q43",
      lesson:"e3u3-l11",
      level:3,
      q:"Rodrigo has classes at his language school from 9:30 to 5:00, Monday to Friday. Which sentence says this?",
      options:[
        {t:"[月曜日]{げつようび}から[金曜日]{きんようび}まで、[九時半]{くじはん}から[五時]{ごじ}まで[勉強]{べんきょう}します。", ok:true, why:"から goes after each start, and まで goes after each end."},
        {
          t:"[月曜日]{げつようび}まで[金曜日]{きんようび}から、[九時半]{くじはん}まで[五時]{ごじ}から[勉強]{べんきょう}します。",
          why:"You’ve switched the particles, so this says “until Monday from Friday”."
        },
        {t:"[月曜日]{げつようび}に[金曜日]{きんようび}まで、[九時半]{くじはん}に[五時]{ごじ}まで[勉強]{べんきょう}します。", why:"To say when a range starts, use から, not に."},
        {t:"[月曜日]{げつようび}から[金曜日]{きんようび}に、[九時半]{くじはん}から[五時]{ごじ}に[勉強]{べんきょう}します。", why:"To say when a range ends, use まで, not に."}
      ]
    },
    {
      id:"e3u3-q44",
      lesson:"e3u3-l11",
      level:3,
      q:"Rodrigo says ぜんぜん[肉]{にく}を[食]{た}べます to mean “I never eat meat.” How should he say it?",
      options:[
        {t:"ぜんぜん[肉]{にく}を[食]{た}べません。", ok:true, why:"When you use ぜんぜん with a negative verb, it means “not at all” or “never”."},
        {t:"よく[肉]{にく}を[食]{た}べます。", why:"よく means “often”, so this is the opposite."},
        {t:"ぜんぜん[肉]{にく}を[食]{た}べました。", why:"This sentence is past, and the verb still isn’t negative."},
        {t:"いつも[肉]{にく}を[食]{た}べます。", why:"いつも means “always”, so Rodrigo would be saying that he always eats meat."}
      ]
    },
    {
      id:"e3u3-q45",
      lesson:"e3u3-l11",
      level:2,
      q:"How do you say “three times a week”?",
      options:[
        {t:"[週]{しゅう}に[三回]{さんかい}", ok:true, why:"You start with the period, add に, and then use a number with [回]{かい}."},
        {t:"[週]{しゅう}で[三回]{さんかい}", why:"In this pattern, the period takes に."},
        {t:"[三回]{さんかい}に[週]{しゅう}", why:"You need to say the period first: [週]{しゅう}に[三回]{さんかい}."},
        {t:"[週]{しゅう}に[三階]{さんがい}", why:"[三階]{さんがい} is the third floor. To say how many times, use [回]{かい}."}
      ]
    },
    {
      id:"e3u3-q46",
      lesson:"e3u3-l11",
      level:3,
      q:"Toby wants to say “It takes about twenty minutes to the station.” Which is correct?",
      options:[
        {t:"[駅]{えき}まで[二十分]{にじゅっぷん}ぐらいかかります。", ok:true, why:"Toby uses まで (as far as), then the length of time with ぐらい (about), and then かかります (it takes)."},
        {t:"[駅]{えき}まで[二十分]{にじゅっぷん}ごろかかります。", why:"ごろ means “about” for a point in time (at about two o’clock). For an amount of time, use ぐらい."},
        {t:"[駅]{えき}まで[二十分]{にじゅっぷん}にかかります。", why:"Twenty minutes is a length of time, so it doesn’t take に."},
        {t:"[駅]{えき}まで[二十時間]{にじゅうじかん}ぐらいかかります。", why:"[時間]{じかん} means hours, so Toby would be saying twenty hours."}
      ]
    },
    {
      id:"e3u3-q47",
      lesson:"e3u3-l5",
      level:1,
      q:"Which reading means “the 1st of the month”?",
      options:[
        {t:"ついたち", ok:true, why:"The 1st has a special reading, ついたち."},
        {t:"いちにち", why:"いちにち means “one day” (a length of time), not the date."},
        {t:"いっか", why:"You can’t read the date this way."},
        {t:"ひとつか", why:"You don’t use the native number ひとつ here. The 1st is ついたち."}
      ]
    },
    {
      id:"e3u3-q48",
      lesson:"e3u3-l6",
      level:1,
      q:"What does ～てから add to a plain ～て?",
      options:[
        {
          t:"It stresses that the first action is finished before the second one begins.",
          ok:true,
          why:"～てから means “after doing”. The first action is finished, and then the next one starts."
        },
        {t:"It makes the sentence past.", why:"Only the last verb shows the tense. ～てから tells you the order."},
        {t:"It means “because”.", why:"から means “because” after a whole sentence. After a て-form, ～てから means “after doing”."},
        {t:"It makes a request more polite.", why:"You make a request with ～てください. ～てから is about the order of actions."}
      ]
    },
    {
      id:"e3u3-q49",
      lesson:"e3u3-l6",
      level:2,
      q:"Mei wants to say “This bag is light and cheap.” ([軽]{かる}い means light.) Which is correct?",
      options:[
        {t:"このかばんは[軽]{かる}くて、[安]{やす}いです。", ok:true, why:"You join い-adjectives with くて, so [軽]{かる}い becomes [軽]{かる}くて."},
        {t:"このかばんは[軽]{かる}いで、[安]{やす}いです。", why:"な-adjectives and nouns take で. [軽]{かる}い is an い-adjective, so it’s [軽]{かる}くて."},
        {t:"このかばんは[軽]{かる}いくて、[安]{やす}いです。", why:"You need to drop the final い before you add くて: [軽]{かる}くて."},
        {t:"このかばんは[軽]{かる}いです、[安]{やす}いです。", why:"You can’t join two です sentences with a comma. Use the て-form: [軽]{かる}くて."}
      ]
    },
    {
      id:"e3u3-q50",
      lesson:"e3u3-l6",
      level:3,
      q:"Ana wrote: [昨日]{きのう}は[買]{か}い[物]{もの}に[行]{い}きました、[映画]{えいが}を[見]{み}ました。 How should she join the two parts?",
      options:[
        {
          t:"[買]{か}い[物]{もの}に[行]{い}って、[映画]{えいが}を[見]{み}ました。",
          ok:true,
          why:"Ana should put the first verb in the て-form, [行]{い}って. The last verb shows the past."
        },
        {t:"[買]{か}い[物]{もの}に[行]{い}きて、[映画]{えいが}を[見]{み}ました。", why:"You can’t add て to the ます stem of a godan verb. [行]{い}く is also the exception among く verbs: [行]{い}って."},
        {t:"[買]{か}い[物]{もの}に[行]{い}くて、[映画]{えいが}を[見]{み}ました。", why:"You can’t just add て to the dictionary form. The て-form is [行]{い}って."},
        {
          t:"[買]{か}い[物]{もの}に[行]{い}って、[映画]{えいが}を[見]{み}ます。",
          why:"The two parts are joined correctly, but [見]{み}ます is non-past, so it clashes with [昨日]{きのう}. The last verb must be past."
        }
      ]
    },
    {
      id:"e3u3-q51",
      lesson:"e3u3-l2",
      level:2,
      q:"A teacher wants the class to open their textbooks. ([開]{ひら}く, open a book, is godan.) What does she say?",
      options:[
        {t:"[教科書]{きょうかしょ}を[開]{ひら}いてください。", ok:true, why:"The teacher tells other people what to do, so she uses the て-form and ください. The く becomes いて: [開]{ひら}いて."},
        {t:"[教科書]{きょうかしょ}を[開]{ひら}いてもいいですか。", why:"The teacher would be asking for permission for herself: “May I open the textbook?”"},
        {t:"[教科書]{きょうかしょ}を[開]{ひら}いてはいけません。", why:"The teacher would be forbidding it: “You must not open the textbook.”"},
        {t:"[教科書]{きょうかしょ}を[開]{ひら}くてください。", why:"You need the て-form before ください, not the dictionary form: [開]{ひら}いて."}
      ]
    },
    {
      id:"e3u3-q52",
      lesson:"e3u3-l7",
      level:2,
      q:"Lucía is a nurse. How does she say “I work at a hospital”?",
      options:[
        {t:"[病院]{びょういん}で[働]{はたら}いています。", ok:true, why:"A job is something that continues in your life now, so ～ています fits. The place of an action takes で."},
        {t:"[病院]{びょういん}で[働]{はたら}いてください。", why:"Lucía would be asking someone else to work at a hospital."},
        {t:"[病院]{びょういん}に[働]{はたら}いています。", why:"The place where an action happens takes で, not に."},
        {t:"[病院]{びょういん}で[働]{はたら}きました。", why:"This says that Lucía worked there and it’s finished. For her job now, use ～ています."}
      ]
    },
    {
      id:"e3u3-q53",
      lesson:"e3u3-l3",
      level:2,
      q:"What is the plain past of いい (good)?",
      options:[
        {t:"よかった", ok:true, why:"いい is irregular. It has よ in its other forms, so the past is よかった."},
        {t:"いかった", why:"Before an ending, いい changes to よ: よかった."},
        {t:"いいだった", why:"い-adjectives have their own past with かった, so they don’t take だった."},
        {t:"よいでした", why:"This mixes a plain word with the polite でした. The plain past is よかった, and the polite past is よかったです."}
      ]
    },
    {
      id:"e3u3-q54",
      lesson:"e3u3-l8",
      level:1,
      q:"Which sentence is about wanting to **do** something?",
      options:[
        {t:"[旅行]{りょこう}に[行]{い}きたいです。", ok:true, why:"～たい goes after the ます stem of a verb, so this is about doing something: “I want to go on a trip.”"},
        {t:"[時間]{じかん}がほしいです。", why:"You use ほしい for something you want to have: “I want (some) time.”"},
        {t:"[新]{あたら}しい[服]{ふく}がほしいです。", why:"You use ほしい for things you want to have, and here that’s clothes: “I want new clothes.”"},
        {t:"[猫]{ねこ}がほしいです。", why:"This sentence means “I want a cat.” You use ほしい for things, not for actions."}
      ]
    },
    {
      id:"e3u3-q55",
      lesson:"e3u3-l8",
      level:3,
      q:"Your friend messages that she will be a few minutes late, and she is worried about it. You want to be kind. What do you say?",
      options:[
        {t:"[心配]{しんぱい}しないでください。", ok:true, why:"～ないでください is a soft way to ask, so this means “Please don’t worry.”"},
        {t:"[心配]{しんぱい}してはいけません。", why:"The grammar is right, but ～てはいけません sounds like a rule or an order. It isn’t kind here."},
        {t:"[心配]{しんぱい}してください。", why:"With this you’d say “Please worry”, which is the opposite."},
        {t:"[心配]{しんぱい}しなかったです。", why:"This sentence means “I didn’t worry”, so you aren’t asking your friend for anything."}
      ]
    },
    {
      id:"e3u3-q56",
      lesson:"e3u3-l4",
      level:1,
      q:"What does いくつ ask?",
      options:[
        {t:"How many (things)?", ok:true, why:"いくつ asks how many things there are. You usually count them with ～つ."},
        {t:"How much (money)?", why:"To ask about money, you say いくらですか."},
        {t:"What time?", why:"To ask for the time, you say [何時]{なんじ}ですか."},
        {t:"Where?", why:"To ask where something is, you say どこですか."}
      ]
    },
    {
      id:"e3u3-q57",
      lesson:"e3u3-l4",
      level:2,
      q:"How is 8,000 read?",
      options:[
        {t:"はっせん", ok:true, why:"Before せん, はち gets shorter and becomes はっ."},
        {t:"はっぴゃく", why:"はっぴゃく is only 800."},
        {t:"はちまん", why:"はちまん is 80,000 (8 × 10,000)."},
        {t:"やっつせん", why:"You can’t use the native numbers (ひとつ, やっつ…) with せん."}
      ]
    },
    {
      id:"e3u3-q58",
      lesson:"e3u3-l4",
      level:3,
      q:"A phone costs ¥25,000. How do you say the price?",
      options:[
        {t:"にまんごせんえん", ok:true, why:"Count four digits from the right to find the まん. You get 2 まん (20,000) and 5 せん (5,000)."},
        {t:"にじゅうごせんえん", why:"In Japanese you don’t count in thousands above 9,999. 25,000 is 2 まん and 5 せん."},
        {t:"にせんごひゃくえん", why:"This price is only 2,500 yen."},
        {t:"にまんごひゃくえん", why:"This price is 20,500 yen. For 5,000, you need ごせん."}
      ]
    },
    {
      id:"e3u3-q59",
      lesson:"e3u3-l9",
      level:2,
      q:"Umbrellas are counted with ～ほん. How do you say “how many (umbrellas)?”",
      options:[
        {t:"なんぼん", ok:true, why:"なん ends in ん, just like さん, so ほん becomes ぼん after it."},
        {t:"なんほん", why:"After ん, the h-sound of ほん becomes b: なんぼん."},
        {t:"なんぽん", why:"You say ぽん after a small っ (いっぽん). After ん, it’s ぼん."},
        {t:"いくつほん", why:"You use いくつ on its own, without a counter. To ask with a counter, put なん before it."}
      ]
    },
    {
      id:"e3u3-q60",
      lesson:"e3u3-l10",
      level:1,
      q:"In A は B より[高]{たか}いです, what does より mean?",
      options:[
        {t:"than", ok:true, why:"より comes after B, the thing that you compare A with: “A is more expensive than B.”"},
        {t:"the most", why:"For “the most”, you use いちばん."},
        {t:"and", why:"To say “and” between nouns, you use と."},
        {t:"because", why:"To say “because”, you put から after a sentence."}
      ]
    },
    {
      id:"e3u3-q61",
      lesson:"e3u3-l10",
      level:2,
      q:"Lucía says: 「[夏]{なつ}より[春]{はる}のほうが[好]{す}きです。」 Which season does she like better?",
      options:[
        {t:"Spring", ok:true, why:"Lucía puts のほうが after the season she likes better: [春]{はる}のほうが[好]{す}き. [夏]{なつ}より means “than summer”."},
        {t:"Summer", why:"[夏]{なつ} comes before より, so Lucía is comparing spring with it."},
        {t:"She likes both the same.", why:"For this, Lucía would say どちらも[好]{す}きです."},
        {t:"She doesn’t like either.", why:"Lucía does say [好]{す}きです, and she says it about spring."}
      ]
    },
    {
      id:"e3u3-q62",
      lesson:"e3u3-l10",
      level:3,
      q:"There are three restaurants near the station. You want to ask which one is the cheapest. Which question fits?",
      options:[
        {t:"この[三]{みっ}つの[店]{みせ}の[中]{なか}で、どこがいちばん[安]{やす}いですか。", ok:true, why:"To choose from three or more, use ～の[中]{なか}で, a question word with が, and いちばん."},
        {t:"この[三]{みっ}つの[店]{みせ}の[中]{なか}で、どちらが[安]{やす}いですか。", why:"You use どちら for a choice between two. There are three restaurants, so ask with いちばん."},
        {t:"この[三]{みっ}つの[店]{みせ}の[中]{なか}で、どこはいちばん[安]{やす}いですか。", why:"Question words take が, not は."},
        {t:"この[店]{みせ}はどこより[安]{やす}いですか。", why:"This asks “Than which place is this restaurant cheaper?”. It doesn’t ask which one is the cheapest."}
      ]
    },
    {
      id:"e3u3-q63",
      lesson:"e3u3-l10",
      level:2,
      q:"A friend asks Amara: [犬]{いぬ}と[猫]{ねこ}と、どちらが[好]{す}きですか。 She answers: どちらも[好]{す}きです。 What does she mean?",
      options:[
        {t:"She likes both.", ok:true, why:"When the sentence is positive, どちらも means “both”."},
        {t:"She likes neither.", why:"For “neither”, Amara would need a negative: どちらも[好]{す}きじゃないです."},
        {t:"She prefers dogs.", why:"If she preferred dogs, Amara would say [犬]{いぬ}のほうが[好]{す}きです."},
        {t:"She prefers cats.", why:"If she preferred cats, Amara would say [猫]{ねこ}のほうが[好]{す}きです."}
      ]
    },
    {
      id:"e3u3-q64",
      lesson:"e3u3-l10",
      level:1,
      q:"Which question word asks about a choice between two things?",
      options:[
        {t:"どちら", ok:true, why:"You use どちら (casually どっち) when there are two choices."},
        {t:"どれ", why:"You use どれ when there are three or more choices."},
        {t:"だれ", why:"だれ means “who”, so it asks about a person."},
        {t:"いつ", why:"いつ means “when”, so it asks about a time."}
      ]
    },
    {
      id:"e3u3-q65",
      lesson:"e3u3-l5",
      level:2,
      q:"Today is [水曜日]{すいようび}. What day is tomorrow?",
      options:[
        {t:"もくようび", ok:true, why:"The days go げつ, か, すい, もく, きん, ど, にち. After すいようび comes もくようび."},
        {t:"かようび", why:"かようび (Tuesday) is the day before Wednesday."},
        {t:"きんようび", why:"きんようび (Friday) is two days after Wednesday."},
        {t:"どようび", why:"どようび is Saturday, three days after Wednesday."}
      ]
    },
    {
      id:"e3u3-q66",
      lesson:"e3u3-l11",
      level:2,
      q:"Which sentence is correct?",
      options:[
        {t:"[毎朝]{まいあさ}ジョギングをします。", ok:true, why:"Words that start with [毎]{まい}～, such as [毎朝]{まいあさ}, don’t take に."},
        {t:"[毎朝]{まいあさ}にジョギングをします。", why:"Words that start with [毎]{まい}～ don’t take に, so leave it out."},
        {t:"[二時間]{にじかん}にジョギングをしました。", why:"A length of time doesn’t take に: [二時間]{にじかん}ジョギングをしました."},
        {t:"[週]{しゅう}で[二回]{にかい}ジョギングをします。", why:"When you say how many times you do something in a period, the period takes に: [週]{しゅう}に[二回]{にかい}."}
      ]
    }
  ]
});
