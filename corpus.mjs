import { additionalTimelines } from "./timelines.mjs";

export const eras = [
  { date: "c. 1000", name: "Old English" },
  { date: "c. 1400", name: "Middle English" },
  { date: "c. 1550", name: "Early Modern" },
  { date: "c. 1750", name: "Later Modern" },
  { date: "Today", name: "Present-day" },
];

export const pairs = [
  {
    id: "meat-meet",
    words: ["meat", "meet"],
    summary: "Two long vowels become one.",
    periods: [
      {
        words: [["mete", "ˈmete", "food of any kind", "mete-old"], ["mētan", "ˈmeːtɑn", "to encounter", "metan-old"]],
        title: "A short vowel and a long one",
        note: "Old English mete could mean any food. Its first vowel was short, while mētan began with a long vowel. Both words had a second syllable.",
      },
      {
        words: [["mete", "mɛːt", "food or flesh", "mete-middle"], ["meete", "meːt", "to come together", "meete-middle"]],
        title: "Two different long E sounds",
        note: "The short vowel in mete had lengthened, giving it a more open sound, like a stretched vowel in “met.” Meete had a closer E. Listen for how much farther your jaw opens on the first word.",
      },
      {
        words: [["meat", "meːt", "food or flesh", "meete-middle"], ["meet", "miːt", "to come together", "meet-modern"]],
        title: "Meet gets its modern vowel first",
        note: "During the Great Vowel Shift, the vowel in meet rose to /iː/. Meat still had a lower vowel, /eː/, roughly like the first part of the vowel in “mate.”",
      },
      {
        words: [["meat", "miːt", "animal flesh used as food", "meet-modern"], ["meet", "miːt", "to come together", "meet-modern"]],
        title: "The vowels merge",
        note: "Around 1700 the vowel in meat joined the higher vowel already used in meet. The merger spread unevenly, and some speakers kept the sounds distinct.",
      },
      {
        words: [["meat", "miːt", "animal flesh used as food", "meet-modern"], ["meet", "miːt", "to come together", "meet-modern"]],
        title: "Same sound, different spellings",
        note: "In most English accents today, meat and meet share the vowel in “see.” Their spellings preserve a distinction that many speakers no longer hear.",
      },
    ],
  },
  {
    id: "sea-see",
    words: ["sea", "see"],
    summary: "The same vowel merger, with a different beginning.",
    periods: [
      {
        words: [["sǣ", "sæː", "a large body of water", "sae-old"], ["sēon", "seːon", "to perceive with the eyes", "seon-old"]],
        title: "A long vowel and a glide",
        note: "The vowel in sǣ was long and open. The Old English verb sēon had a glide from one vowel quality toward another, and it ended in an N sound.",
      },
      {
        words: [["see", "sɛː", "a large body of water", "sea-middle"], ["seen", "seːn", "to perceive with the eyes", "seen-middle"]],
        title: "The spellings come close before the sounds do",
        note: "Both words could be written with double E. The noun had the more open vowel /ɛː/, while the verb had /eː/. The final N of the verb was also weakening, and forms without it appeared.",
      },
      {
        words: [["sea", "seː", "a large body of salt water", "sea-early"], ["see", "siː", "to perceive with the eyes", "see-modern"]],
        title: "See rises first",
        note: "The closer vowel of see rose to /iː/. Sea moved up a step too, to /eː/, so the two words still sounded different.",
      },
      {
        words: [["sea", "siː", "a large body of salt water", "see-modern"], ["see", "siː", "to perceive with the eyes", "see-modern"]],
        title: "Sea catches up",
        note: "Sea acquired the higher vowel already used in see. The same merger brought meat and meet together, though older pronunciations lasted longer in some regions.",
      },
      {
        words: [["sea", "siː", "a large body of salt water", "see-modern"], ["see", "siː", "to perceive with the eyes", "see-modern"]],
        title: "One vowel, two words",
        note: "Sea and see now rhyme with “tree” in most English accents. The two spellings help readers distinguish the noun from the verb.",
      },
    ],
  },
  {
    id: "night-knight",
    words: ["night", "knight"],
    summary: "Consonants disappear, leaving clues in the spelling.",
    periods: [
      {
        words: [["niht", "niçt", "the dark part of the day", "niht-old"], ["cniht", "kniçt", "a boy or servant", "cniht-old"]],
        title: "Listen for the K and the H",
        note: "Cniht began with an audible K before the N. Both words had a soft, breathy consonant before the T, like the CH in German “ich.”",
      },
      {
        words: [["night", "niçt", "the dark part of the day", "niht-old"], ["knyght", "kniçt", "a knight or warrior", "cniht-old"]],
        title: "GH once stood for a sound",
        note: "The letters GH (and sometimes the letter ȝ) could mark the consonant you hear before the T. Some speakers were already losing that sound and lengthening the vowel.",
      },
      {
        words: [["night", "nəɪt", "the dark part of the day", "night-early"], ["knight", "knəɪt", "a knight or warrior", "knight-early"]],
        title: "A vowel begins to glide",
        note: "In forms where GH had gone silent, the lengthened vowel developed a glide. Knight could still begin with K, so the words remained distinct in this reconstruction.",
      },
      {
        words: [["night", "naɪt", "the dark part of the day", "night-modern"], ["knight", "naɪt", "a person granted knighthood", "night-modern"]],
        title: "The last consonant difference goes",
        note: "As English speakers simplified the KN cluster, knight lost its initial K in speech. Night and knight now began with the same N and shared the same vowel and T.",
      },
      {
        words: [["night", "naɪt", "the dark part of the day", "night-modern"], ["knight", "naɪt", "a person granted knighthood", "night-modern"]],
        title: "Spelling keeps a record of lost sounds",
        note: "The K in knight and the GH in both words are silent in most English accents today. Those letters tell part of the story of how the words used to sound.",
      },
    ],
  },
  ...additionalTimelines,
];
