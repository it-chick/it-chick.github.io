/* Tracks and electives. "open" lists units that exist; "soon" says which build pass brings the rest. */
ICA.addTrack({id:"t1", n:1, name:"Digital Foundations", icon:"💻", cls:"t1", blurb:"How computers, files and the internet work, everyday software, and staying safe online.", basis:"EU DigComp 3.0 · CompTIA Tech+ (FC0-U71) · Microsoft Office Specialist skills"});
ICA.addTrack({id:"t2", n:2, name:"Making with Code", icon:"🧩", cls:"t2", blurb:"The web, HTML, CSS, JavaScript, the command line, Git, publishing, Python, and an app of your own.", basis:"MIT Missing Semester (2026) · Software Carpentry · CompTIA Tech+"});
ICA.addTrack({id:"t3", tip:"Units 5–8 (statistics) are useful before Research Skills.", n:3, name:"Data Literacy", icon:"📊", cls:"t3", blurb:"Reading charts and tables, basic statistics, tidy data, R and SQL.", basis:"Data Carpentry Social Sciences lessons · OpenStax Introductory Statistics · Wilke’s Fundamentals of Data Visualization · CompTIA Tech+ data fundamentals"});
ICA.addTrack({id:"t4", tip:"Data Literacy Units 5–7 help with Units 3 and 8.", n:4, name:"Research Skills", icon:"🔎", cls:"t4", blurb:"Finding and reading research, reference managers, methods, ethics and academic writing.", basis:"ACRL Framework for Information Literacy · open textbooks by Bhattacherjee and Hurst · OpenStax Writing Guide · APA, MLA and Chicago style guides"});
ICA.addTrack({id:"e1", tip:"Academic Japanese (Units 5–8) assumes about JLPT N3; Japanese Foundations takes you there.", n:5, name:"Academic Language", icon:"✍️", cls:"", elective:true, blurb:"Reading, writing and presenting in academic English and academic Japanese.", basis:"BALEAP Can Do Framework for EAP · Academic Phrasebank · Agency for Cultural Affairs guidance on keigo and written Japanese · university academic Japanese courses"});
ICA.addTrack({id:"e3", tip:"Starts from zero; you can begin at N5, N4 or N3 in setup.", n:7, name:"Japanese Foundations", icon:"🗾", cls:"t1", elective:true, blurb:"Japanese from the first kana to JLPT N3: grammar, vocabulary, kanji and reading, with a Kanji Lab for daily review.", basis:"Commonly used JLPT N5–N3 study lists (the JLPT has published no official lists since 2010) · KANJIDIC and JMdict (EDRDG) · university and textbook syllabi"});
ICA.addTrack({id:"e2", n:6, groups:[{from:1,to:4,name:"Sociology"},{from:5,to:7,name:"Psychology"},{from:8,to:11,name:"Geography"},{from:12,to:15,name:"History"},{from:16,to:19,name:"Economics"},{from:20,to:23,name:"Political Science"},{from:24,to:27,name:"International Relations"}], name:"Social Science Primers", icon:"🌏", cls:"t4", elective:true, blurb:"Short introductions to sociology, psychology, geography, history, economics, political science and International Relations.", basis:"OpenStax Introduction to Sociology 3e · OpenStax Psychology 2e · Introduction to Human Geography (University of North Georgia Press) · OpenStax World History · OpenStax Principles of Economics 3e · OpenStax Introduction to Political Science · E-International Relations textbooks · introductory university courses"});
ICA.addTrack({id:"e4", tip:"Easier after the Social Science Primers, especially International Relations (Units 24–27).", n:8, groups:[{from:1,to:4,name:"Foundations"},{from:5,to:8,name:"Culture, society and media"},{from:9,to:13,name:"Global governance"},{from:14,to:18,name:"Economy and development"},{from:19,to:22,name:"Migration Studies"},{from:23,to:27,name:"Japan and the regions"}], name:"International Studies", icon:"🗺️", cls:"t2", elective:true, blurb:"Global political history, IR theory, research methods, Japan and the Asia-Pacific, culture, society and media, global governance, development, and migration.", basis:"Topics typical of graduate programs in international relations and international studies · E-International Relations · OpenStax · IMISCOE Introduction to Migration Studies · primary sources"});
ICA.addTrack({id:"e5", tip:"From about B1 up. Also useful if you explain English to others.", n:9, name:"How English Works", icon:"🔤", cls:"t3", elective:true, blurb:"The sounds, words and grammar of English, and how to explain them.", basis:"Modern descriptive grammars · Essentials of Linguistics (2nd ed.) · English Profile · learner dictionaries and corpora"});
ICA.addTrack({id:"e6", tip:"From about B1 up.", n:10, name:"World Englishes", icon:"💬", cls:"t3", elective:true, blurb:"Varieties of English around the world: their history, sounds, grammar and vocabulary.", basis:"eWAVE 3.0 (CC BY 3.0) · Speech Accent Archive (CC BY-NC-SA 4.0) · Essentials of Linguistics (2nd ed.) · Kachru, Schneider, Jenkins (cited, not copied)"});
/* Articulation (speaking and communication): live since v179, in the group "Expression".
   Practice happens in the Speaking Lab (labs/speaking.html; lesson links {lab:"speak", task:"…", …}). */
ICA.addTrack({id:"a1", n:11, name:"Articulation", icon:"🗣️", cls:"a1", elective:true, blurb:"Listening, voice and clear speech, body language, conversation and hard talks, planning and giving talks, explaining, persuasion, argument and debate, stories and nerves, speaking at work and online, and a final speaking portfolio.", basis:"University public speaking and communication courses (NCA Learning Outcomes in Communication) · Toastmasters Pathways core competencies",});
/* Visual Design, in the group "Expression". Practice happens in the Design Lab
   (labs/design.html; lesson links {lab:"design", tool:"…", task:"…", …}). */
ICA.addTrack({id:"d1", n:12, name:"Visual Design", icon:"🎨", cls:"d1", elective:true, blurb:"How visual communication works: seeing like a designer, color, type, layout, images, icons and information graphics, identity, print, screens, motion and a final portfolio.", basis:"CMU OLI Visual Design · Graphic Design and Print Production Fundamentals (BCcampus) · Digital Foundations · Practical Typography"});
/* Writing Craft, in the group "Expression". Practice happens in the Writing Lab
   (labs/write.html; lesson links {lab:"write", tool:"…", task:"…", …}). */
ICA.addTrack({id:"w1", n:13, name:"Writing Craft", icon:"🖋️", cls:"w1", elective:true, blurb:"Clear, strong writing for real life: sentences, words, paragraphs and structure; revising; emails, instructions, summaries, persuasion and writing for screens; then personal essays, fiction and poetry, and a final portfolio.", basis:"Federal Plain Language Guidelines · Writing for Success · open writing and creative-writing textbooks"});

/* Working with AI (Dec 2026), in the group "Tech". Live since v282. */
ICA.addTrack({id:"t5", tip:"Starts from zero. Digital Foundations Unit 12 is a gentle introduction.", n:14, name:"Working with AI", icon:"🤝", cls:"t2", elective:true, blurb:"Using AI well, safely and honestly in everyday work and life: asking clearly, checking what comes back, protecting private information, and knowing when not to use it. No coding, and no AI account needed.", basis:"OECD and European Union AI Literacy Framework (2026) · UNESCO AI Competency Framework for Students · NIST AI Risk Management Framework"});

/* How Modern IT Works (Dec 2026), in the group "Tech". preview:true hides it until the owner approves it. */
ICA.addTrack({id:"t6", tip:"Best after Digital Foundations, especially Units 3, 4 and 12.", n:15, name:"How Modern IT Works", icon:"🛠️", cls:"t1", elective:true, blurb:"What happens behind the screens at work and online: office networks, servers and the cloud, how AI works inside, security, how software gets made, and what IT people do. No coding needed.", basis:"NIST Cybersecurity Framework 2.0 · OpenStax Foundations of Information Systems · OpenStax Introduction to Computer Science · published incident reports"});

/* Technology and Society (Dec 2026), in the group "World". preview:true hides it until the owner approves it. */
ICA.addTrack({id:"t7", tip:"Best after some Social Science Primers. No coding.", n:16, name:"Technology and Society", icon:"🌐", cls:"t4", elective:true, blurb:"How technology changes power, work, privacy and daily life, and how people shape technology in return. Contested questions get the best case for each side, with examples from many regions.", basis:"Introduction to Digital Humanism (2024) · Cambridge Handbook of the Law, Ethics and Policy of AI (2025) · UN, ILO, ITU and court documents"});

/* Everyday Life (Dec 2026), in the group "Life skills". preview:true hides it until the owner approves it. */
ICA.addTrack({id:"h1", tip:"Starts from zero. Nothing to finish first.", n:17, name:"Everyday Life", icon:"🧶", cls:"t3", elective:true, blurb:"A calm home, good food, everyday money, mending, crochet and knitting, and caring for people. Warm, practical lessons for any adult, anywhere.", basis:"WHO and national health and food safety agencies · consumer protection offices · Craft Yarn Council · Crochet Guild of America"});

/* Music Foundations (Dec 2026), in the group "Expression". preview:true hides it until the owner approves it.
   On-screen piano: shared/music.js. */
ICA.addTrack({id:"m1", tip:"Starts from zero. No instrument needed.", n:18, name:"Music Foundations", icon:"🎹", cls:"a1", elective:true, blurb:"Read, play and write a short tune, starting from zero. The piano is on the screen, and music from many parts of the world is part of the course.", basis:"Open Music Theory (version 2) · Fundamentals of Music Theory (University of Edinburgh)"});

/* How Learning Works (Dec 2026), in the group "Study skills". preview:true hides it until the owner approves it. */
ICA.addTrack({id:"s1", tip:"Starts from zero. Makes every other course easier.", n:19, name:"How Learning Works", icon:"🧠", cls:"t4", elective:true, blurb:"Remember more, practice better and keep going, with study methods that research supports. For adults who learn alone, in a class or at work.", basis:"College Success and Psychology 2e (OpenStax) · Learning to Learn Online (Kwantlen Polytechnic University) · peer-reviewed research on learning and memory"});
ICA.addTrack({id:"b1", tip:"For any country. Goes well with Everyday Life and Articulation.", n:20, name:"Living and Working Abroad", icon:"🧳", cls:"t2", elective:true, blurb:"Decide, prepare, find fair work, arrive, settle in and leave well, in any country. How to find the current rule, and how to stay safe from bad offers.", basis:"International Labour Organization · International Organization for Migration · World Health Organization · Hague Conference on Private International Law · official government pages from several regions"});

/* Subject groups: the one list every page uses (setup, the desk, Quests, Reader, Labs, Codex, Arcade).
   Order owner-approved 10 Dec 2026. A track missing from every group still shows, in a last group "More". */
ICA.GROUPS = [
  {id:"tech",  label:"Tech",         tracks:["t1","t5","t6","t2","t3"]},
  {id:"lang",  label:"Languages",    tracks:["e5","e6","e3"]},
  {id:"expr",  label:"Expression",   tracks:["w1","a1","d1","m1"]},
  {id:"study", label:"Study skills", tracks:["s1","e1","t4"]},
  {id:"world", label:"World",        tracks:["e2","e4","t7"]},
  {id:"life",  label:"Life skills",  tracks:["h1","b1"]}
];
/* the group a track belongs to ("more" if none) */
ICA.groupOf = function(id){ for (var i = 0; i < ICA.GROUPS.length; i++) if (ICA.GROUPS[i].tracks.indexOf(id) > -1) return ICA.GROUPS[i]; return {id:"more", label:"More", tracks:[]}; };
/* the groups with their tracks that exist (or only those in "ids"), in group order, plus "More" for the rest; empty groups left out */
ICA.trackGroups = function(ids){
  var all = Object.keys(ICA.tracks || {}).sort(function(a, b){ return ICA.tracks[a].n - ICA.tracks[b].n; }), want = ids || all, placed = {};
  var out = ICA.GROUPS.map(function(g){ var ts = g.tracks.filter(function(t){ return ICA.tracks[t] && want.indexOf(t) > -1; }); ts.forEach(function(t){ placed[t] = 1; }); return {id:g.id, label:g.label, tracks:ts}; });
  out.push({id:"more", label:"More", tracks:all.filter(function(t){ return !placed[t] && want.indexOf(t) > -1; })});
  return out.filter(function(g){ return g.tracks.length; });
};
/* every track id in group order (tracks in "More" last) */
ICA.trackOrder = function(){ var o = []; ICA.trackGroups().forEach(function(g){ o = o.concat(g.tracks); }); return o; };
