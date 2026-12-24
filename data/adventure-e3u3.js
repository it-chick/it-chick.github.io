/* The adventure, first chapter: The Night Market = Japanese Foundations, Unit 3 (N5 grammar II). Every challenge is one of the unit's own exercises. */
(window.ADVENTURES = window.ADVENTURES || {}).e3u3 = {
  id: "e3u3", title: "The Night Market", boss: "tanuki", unit: "e3u3",
  /* the stops in the order of the lessons; short = the sign on the map. Which games: AdvLink (ROUNDS for the first three, AdvPick for the rest), never more than two at one stop (owner, 23 Dec: "the games outstay their welcome") */
  stops: [
    {l: "e3u3-l1", short: "て-form"}, {l: "e3u3-l6", short: "And then…"}, {l: "e3u3-l2", short: "May I?"},
    {l: "e3u3-l7", short: "Right now"}, {l: "e3u3-l3", short: "Plain forms"}, {l: "e3u3-l8", short: "I want…"}, {l: "e3u3-l4", short: "Prices"}, {l: "e3u3-l9", short: "Counting"}, {l: "e3u3-l10", short: "Which one?"}, {l: "e3u3-l5", short: "The time"}, {l: "e3u3-l11", short: "How long?"}
  ],
  /* Ponzu's tricks: after = the number of stops you have cleared before he appears */
  bosses: [{after: 3, signs: ["e3u3-l1-x4", "e3u3-l2-x5", "e3u3-l2-x5"], bridge: "e3u3-l6-x6", fake: {t: "[行]{い}いて、", why: "“Splash! That plank was me!”\n**[行]{い}く** is the exception: [行]{い}って, not [行]{い}いて."}, gate: 1, words: ["e3u3-l1-x10", "e3u3-l1-x8", "e3u3-l1-x9", "e3u3-l6-x1", "e3u3-l6-x2", "e3u3-l2-x8", "e3u3-l2-x9", "e3u3-l2-x13"]}]
};
