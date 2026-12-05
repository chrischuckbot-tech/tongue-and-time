// These reconstructions begin where a word pair's documented sound changes can be compared.
function timeline(words, meanings, summary, snapshots) {
  const id = words.join("-");
  const periods = Array(5 - snapshots.length).fill(null);
  const clipForSound = new Map();
  for (const [sounds, title, note] of snapshots) {
    const period = periods.length;
    periods.push({
      title,
      note,
      words: sounds.map((sound, index) => {
        if (!clipForSound.has(sound)) clipForSound.set(sound, `${id}-${period}-${index + 1}`);
        const meaning = Array.isArray(meanings[index]) ? meanings[index][period - 1] : meanings[index];
        return [words[index], sound, meaning, clipForSound.get(sound)];
      }),
    });
  }
  return { id, words, summary, periods };
}

function whTimeline(words, meanings, vowel, modern) {
  return timeline(words, meanings, "The words began with different consonants.", [
    [["hw" + vowel, "w" + vowel], "An audible H before the W", "Many speakers distinguished initial /hw/ from ordinary /w/ into the Early Modern period. Listen for the puff of air at the start of the first word."],
    [[modern, modern], "The H fades for many speakers", "The two initial sounds merged in more varieties of English. Speakers who kept the /hw/ pronunciation could still hear a difference."],
    [[modern, modern], "The merger varies by accent", "Many speakers use /w/ for both words. Some speakers in Scotland, Ireland and North America still distinguish the two sounds."],
  ]);
}

function faceTimeline(words, meanings, consonants, glideFirst = false) {
  const [start, end] = consonants;
  const sounds = (...vowels) => vowels.map(vowel => start + vowel + end);
  const middle = glideFirst ? sounds("ɛi", "aː") : sounds("aː", "ɛi");
  return timeline(words, meanings, "A long vowel and a glide gradually merge.", [
    [middle, "A steady vowel and a glide", "One word had a long /aː/. The other had /ɛi/, a vowel that changed quality as you said it. They had different sounds despite sharing their consonants."],
    [sounds("ɛː", "ɛː"), "The vowels come together", "The long /aː/ rose to /ɛː/. Around the sixteenth century the glide also became a steady vowel in some speakers’ English, preparing the way for the merger."],
    [sounds("eː", "eː"), "The shared vowel rises", "The tongue moved higher for this vowel. /eː/ approximates a common stage before the modern glide."],
    [sounds("eɪ", "eɪ"), "Both use the vowel in “face”", "Most English speakers now use the same vowel for the two words. Some English varieties preserve a distinction."],
  ]);
}

function goatTimeline(words, meanings, consonants) {
  const [start, end] = consonants;
  const sounds = (...vowels) => vowels.map(vowel => start + vowel + end);
  return timeline(words, meanings, "Two routes to the vowel in “goat.”", [
    [sounds("ɔː", "ɔu"), "One vowel held steady", "The first word had a long, steady O. The other used a glide. Listen for the change in lip shape in the second pronunciation."],
    [sounds("oː", "ou"), "The long O rises", "The first vowel rose to /oː/. Some speakers still used a glide in the second word as the sounds began to converge."],
    [sounds("oː", "oː"), "The vowels share a sound", "After the merger, speakers used the same vowel for both words. /oː/ represents one of the pronunciations they shared."],
    [sounds("oʊ", "oʊ"), "Both now use the vowel in “go”", "In this present-day pronunciation the shared vowel is a glide. Its exact quality varies by accent."],
  ]);
}

function grateTimeline(words, meanings, consonants) {
  const [start, end] = consonants;
  const sounds = (...vowels) => vowels.map(vowel => start + vowel + end);
  return timeline(words, meanings, "An EA spelling takes the sound of A in “face.”", [
    [sounds("aː", "ɛː"), "Two distinct long vowels", "The first word had a long A. The other had a more open long E. Both vowel sounds would rise during the Great Vowel Shift."],
    [sounds("ɛː", "eː"), "Both vowels rise", "One vowel moved up to /ɛː/ while the other moved to /eː/. At this stage they could still sound distinct."],
    [sounds("eː", "eː"), "The vowels merge", "The second word kept its /eː/ in forms of English where words such as meat went on to /iː/. It merged with the vowel of the first word as that vowel rose."],
    [sounds("eɪ", "eɪ"), "A and EA can spell the same vowel", "The two spellings now represent the vowel you hear in “face.” They preserve a trace of two different Middle English vowels."],
  ]);
}

export const additionalTimelines = [
  whTimeline(["which", "witch"], ["asks someone to choose", "a person said to practise magic"], "ɪtʃ", "wɪtʃ"),
  whTimeline(["whine", "wine"], ["to make a high, complaining sound", "a drink made from fermented grapes"], "əɪn", "waɪn"),
  timeline(["knot", "not"], ["a loop or fastening", "makes a statement negative"], "An audible K falls silent.", [
    [["knɔt", "nɔt"], "K before N", "The first word still began with two consonants. The K in knot was pronounced before the N, much as it was in knight and knee."],
    [["nɒt", "nɒt"], "The KN cluster simplifies", "By the early eighteenth century, the pronunciation without /k/ had become usual in southern English. The spellings kept the old distinction."],
    [["nɑt", "nɑt"], "Both begin with N", "The K in knot is silent in present-day English. The vowel in this example is American. Other accents may use a different vowel for both words."],
  ]),
  timeline(["know", "no"], ["to be aware of something", "expresses a negative answer"], "A silent K and a vowel merger.", [
    [["knou", "noː"], "Different vowels and an audible K", "The vowel in know came from a different Middle English long vowel than the vowel in no. Know also still began with a pronounced K."],
    [["noː", "noː"], "Two changes bring the words together", "The vowels converged and the initial /kn/ simplified to /n/. In this pronunciation, only the spellings distinguish the two words."],
    [["noʊ", "noʊ"], "One sound, two spellings", "The K is silent and both words use the vowel in “go.” The spelling of know still preserves the old consonant."],
  ]),
  timeline(["write", "right"], ["to put words on a surface", "correct or on the right-hand side"], "The W falls silent before R.", [
    [["wrəɪt", "rəɪt"], "An audible W before R", "Some Early Modern speakers still pronounced the W in write. The old consonant written GH in right was already silent in the pronunciation shown here."],
    [["raɪt", "raɪt"], "The WR cluster simplifies", "By this point write had lost its W in speech and joined right. Their vowels had developed the familiar glide in “time.”"],
    [["ɹaɪt", "ɹaɪt"], "Spelling holds on to earlier sounds", "Many speakers pronounce the two words alike. Write keeps the W and right keeps the GH, even though those letters are silent."],
  ]),
  faceTimeline(["pane", "pain"], ["a single sheet of glass", "physical or emotional suffering"], ["p", "n"]),
  faceTimeline(["plane", "plain"], ["a tool for smoothing wood", "simple or undecorated"], ["pl", "n"]),
  faceTimeline(["daze", "days"], ["to leave someone confused", "more than one day"], ["d", "z"]),
  faceTimeline(["raise", "raze"], ["to lift", "to tear down completely"], ["r", "z"], true),
  goatTimeline(["toe", "tow"], ["a digit of the foot", "to pull something along"], ["t", ""]),
  goatTimeline(["sole", "soul"], ["the bottom of the foot", "a person's spiritual essence"], ["s", "l"]),
  grateTimeline(["brake", "break"], [["a tool for crushing", "a tool for crushing", "a device that slows motion", "a device that slows motion"], "to split into pieces"], ["br", "k"]),
  grateTimeline(["grate", "great"], ["to scrape", "large or excellent"], ["gr", "t"]),
];
