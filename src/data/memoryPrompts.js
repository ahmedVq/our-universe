export const MEMORY_ANSWER_PREFIX = "our-universe-memory-answers";

export function getMemoryAnswerStorageKey(memoryId) {
  return `${MEMORY_ANSWER_PREFIX}:${memoryId}`;
}

const sharedReminder =
  "Aim for three short paragraphs later: what happened, what you felt, and why it still matters.";

export const memoryQuestionSets = {
  s1: {
    setup:
      "This memory should feel like the first page of the friendship: how she entered your life before love had a name.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "scene",
        label: "Set the beginning",
        prompt: "Where did you meet, who was around, and what was ordinary about that first moment?",
      },
      {
        id: "firstNotice",
        label: "First notice",
        prompt: "What was the first friend-detail you noticed about Hania: humor, kindness, energy, confidence, weirdness, ease?",
      },
      {
        id: "friendshipSpark",
        label: "Friendship spark",
        prompt: "What made you think, even early on, that she could become someone important in your life?",
      },
      {
        id: "afterward",
        label: "Looking back",
        prompt: "What feels meaningful now that you know this person became your best friend and then your love?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: I did not know it yet, but one day my best friend would become...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which picture best says 'this is where our friendship started'?",
      },
      {
        id: "detailPhoto",
        label: "Tiny proof",
        prompt: "Do you have a photo of the place, outfit, first group, street, table, chat, or anything from that early friendship?",
      },
      {
        id: "symbolPhoto",
        label: "If no real photo",
        prompt: "What symbolic image could stand in: the location now, a map screenshot, or something from the friendship era?",
      },
    ],
  },
  s2: {
    setup:
      "This one is about becoming best friends: the daily talking, private language, and comfort that love later grew from.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "dailyHabit",
        label: "Daily habit",
        prompt: "When did talking to Hania become part of your normal day?",
      },
      {
        id: "bestFriendProof",
        label: "Best friend proof",
        prompt: "What proved she was your best friend: who you told first, how much you talked, what you trusted her with?",
      },
      {
        id: "privateLanguage",
        label: "Private language",
        prompt: "What jokes, phrases, habits, or messages became part of your little world together?",
      },
      {
        id: "comfort",
        label: "Comfort",
        prompt: "What did being best friends with her feel like before things became romantic?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: Before you were my love, you were already...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo or screenshot best shows the best-friends era?",
      },
      {
        id: "detailPhoto",
        label: "Phone moment",
        prompt: "Could you use a chat screenshot, call log, silly selfie, hangout photo, or something only best friends would understand?",
      },
      {
        id: "symbolPhoto",
        label: "Friendship symbol",
        prompt: "What image says 'best friends' without needing a long explanation?",
      },
    ],
  },
  s3: {
    setup:
      "This should capture the shift: the strange, sweet moment your best friend started feeling like something more.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "firstShift",
        label: "First shift",
        prompt: "When did you first feel something change from friendship into something deeper?",
      },
      {
        id: "sameButDifferent",
        label: "Same but different",
        prompt: "What was familiar about her, and what suddenly felt new?",
      },
      {
        id: "fear",
        label: "The scary part",
        prompt: "Was there fear of risking the friendship, overthinking, jealousy, silence, or a confession?",
      },
      {
        id: "becomingLovers",
        label: "Becoming lovers",
        prompt: "What moment made it official or emotionally undeniable that you were no longer just best friends?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: Loving you did not feel like starting over, it felt like...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo best represents the shift from best friends to lovers?",
      },
      {
        id: "detailPhoto",
        label: "Moment evidence",
        prompt: "Any photo from the day, place, chat, hangout, first date, or confession period?",
      },
      {
        id: "symbolPhoto",
        label: "Mood stand-in",
        prompt: "If there is no photo, what image recreates the mood: night street, chat screenshot, two coffees, or a familiar place suddenly feeling different?",
      },
    ],
  },
  s4: {
    setup:
      "This memory should feel like the world got bigger because she was beside you in it.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "where",
        label: "Destination",
        prompt: "Where did you go, and what made it feel new or different because you were with her?",
      },
      {
        id: "firstWow",
        label: "First wow",
        prompt: "What was the first thing she reacted to that made you want to watch her more than the place?",
      },
      {
        id: "lostOrFound",
        label: "Lost or found",
        prompt: "Did anything go off-plan in a funny, annoying, or perfect way?",
      },
      {
        id: "usChanged",
        label: "What changed",
        prompt: "What did this trip teach you about the two of you?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: I would go anywhere with you because...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which trip photo instantly says 'us somewhere new'?",
      },
      {
        id: "detailPhoto",
        label: "Travel crumbs",
        prompt: "Any photo of tickets, bags, food, view, hotel, silly mistake, or getting lost?",
      },
      {
        id: "symbolPhoto",
        label: "Place marker",
        prompt: "If you need a stand-in, what map, landmark, sign, or view represents the trip?",
      },
    ],
  },
  s5: {
    setup:
      "This one is music, lights, bodies in a crowd, and the private feeling inside a very loud room.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "song",
        label: "The song",
        prompt: "Which song or artist made this memory belong to both of you?",
      },
      {
        id: "crowd",
        label: "The scene",
        prompt: "What did the place look, sound, and feel like when the lights changed?",
      },
      {
        id: "hand",
        label: "The reach",
        prompt: "Was there a hand squeeze, look, dance, lyric, or laugh you still remember?",
      },
      {
        id: "meaning",
        label: "Why it stayed",
        prompt: "Why did that concert become more than just a concert?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: In that crowd, you were...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which concert photo has the best lights, faces, or energy?",
      },
      {
        id: "detailPhoto",
        label: "Soundtrack proof",
        prompt: "Any ticket, wristband, stage shot, playlist screenshot, or blurry video still?",
      },
      {
        id: "symbolPhoto",
        label: "Lyric image",
        prompt: "What image could stand for the song: headphones, stage lights, car playlist, handwritten lyric?",
      },
    ],
  },
  s6: {
    setup:
      "This memory should feel quiet and private, like a place the world does not know is yours.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "place",
        label: "The place",
        prompt: "Where is the spot, and how did you accidentally or gradually find it?",
      },
      {
        id: "ritual",
        label: "The ritual",
        prompt: "What do you usually do there: talk, sit, eat, walk, watch people, do nothing?",
      },
      {
        id: "detail",
        label: "The detail",
        prompt: "What tiny detail makes it feel like yours: bench, light, tree, corner, smell, view?",
      },
      {
        id: "whyOurs",
        label: "Why it is ours",
        prompt: "What does this place know about you two that other places do not?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: I love this place because it feels like...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo best captures the actual spot?",
      },
      {
        id: "detailPhoto",
        label: "Secret detail",
        prompt: "Can you photograph the small thing only you two would recognize?",
      },
      {
        id: "symbolPhoto",
        label: "Quiet stand-in",
        prompt: "If you do not have a photo, what image could suggest privacy, calm, or a favorite corner?",
      },
    ],
  },
  s7: {
    setup:
      "This one is movement: road, playlist, snacks, wrong turns, windows, and comfortable silence.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "route",
        label: "The route",
        prompt: "Where were you driving, or where did you pretend you were driving before plans changed?",
      },
      {
        id: "playlist",
        label: "Playlist evidence",
        prompt: "What song, silly singing, or car conversation belongs to this memory?",
      },
      {
        id: "stop",
        label: "Best stop",
        prompt: "Where did you stop, eat, laugh, take a photo, or realize the road was the point?",
      },
      {
        id: "quiet",
        label: "The quiet part",
        prompt: "Was there a moment of peaceful silence that made you feel at home with her?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: I could keep driving with you because...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which road-trip photo feels most alive: car selfie, view through windshield, stop, sunset?",
      },
      {
        id: "detailPhoto",
        label: "Car crumbs",
        prompt: "Any snacks, dashboard, playlist screenshot, fuel stop, road sign, or blurry window photo?",
      },
      {
        id: "symbolPhoto",
        label: "Route marker",
        prompt: "Could a map screenshot or road sign represent the memory better than a face photo?",
      },
    ],
  },
  s8: {
    setup:
      "This memory should make the song feel like a room she can step into whenever she reads it.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "songName",
        label: "Name the song",
        prompt: "What song is it, and when did it become yours instead of just a song?",
      },
      {
        id: "firstTime",
        label: "First time it landed",
        prompt: "Where were you when the song hit differently because of her?",
      },
      {
        id: "lyric",
        label: "The lyric",
        prompt: "Which lyric, mood, or sound feels most like your relationship?",
      },
      {
        id: "futureListen",
        label: "Future you",
        prompt: "What do you hope you will remember when you hear it years from now?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: This song sounds like you because...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo should sit with the song: dancing, car, headphones, concert, quiet moment?",
      },
      {
        id: "detailPhoto",
        label: "Playlist proof",
        prompt: "Could you use a screenshot of the song, playlist, album cover, or a lyric note?",
      },
      {
        id: "symbolPhoto",
        label: "Sound image",
        prompt: "What image would make her hear the song before she reads a word?",
      },
    ],
  },
  s9: {
    setup:
      "This one is slow warmth: no rush, no performance, just the version of life you want to keep.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "morning",
        label: "The morning",
        prompt: "What does a lazy Sunday with her actually look like from the first minute?",
      },
      {
        id: "comfort",
        label: "Comfort detail",
        prompt: "What tiny thing makes it feel safe: coffee, blanket, sleepy voice, messy hair, sunlight?",
      },
      {
        id: "routine",
        label: "The routine",
        prompt: "What do you always do, even if it sounds too ordinary to write down?",
      },
      {
        id: "whyBig",
        label: "Why ordinary is big",
        prompt: "Why do these quiet hours matter as much as the dramatic memories?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: My favorite version of life is...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo feels sleepy, warm, soft, or perfectly ordinary?",
      },
      {
        id: "detailPhoto",
        label: "Morning objects",
        prompt: "Any photo of mugs, breakfast, blanket, sunlight, bed, sofa, or a lazy table?",
      },
      {
        id: "symbolPhoto",
        label: "Sunday stand-in",
        prompt: "If no photo exists, what could you take now that represents those mornings?",
      },
    ],
  },
  s10: {
    setup:
      "This one should make her smile before she finishes the first sentence. Keep the joke yours.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "joke",
        label: "The joke",
        prompt: "What is the joke, phrase, face, or situation? Write enough for you two, not for everyone.",
      },
      {
        id: "origin",
        label: "Origin story",
        prompt: "When did it start, and what made it weirdly impossible to forget?",
      },
      {
        id: "repeat",
        label: "How it returns",
        prompt: "When do you use it now, and what reaction does it get from her?",
      },
      {
        id: "intimacy",
        label: "Why it matters",
        prompt: "What does this joke prove about your private language together?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: Nobody else would understand why...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo would make her remember the joke instantly?",
      },
      {
        id: "detailPhoto",
        label: "Evidence photo",
        prompt: "Any screenshot, object, meme, place, or ridiculous face connected to it?",
      },
      {
        id: "symbolPhoto",
        label: "Private symbol",
        prompt: "What object or image can hint at the joke without explaining it to outsiders?",
      },
    ],
  },
  s11: {
    setup:
      "This memory is gratitude for the quiet ways she notices you and makes life gentler.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "specificCare",
        label: "Specific care",
        prompt: "Name one real moment when she took care of you in exactly the right way.",
      },
      {
        id: "howSheKnows",
        label: "How she knows",
        prompt: "What does she notice about you before you say it out loud?",
      },
      {
        id: "smallActions",
        label: "Small actions",
        prompt: "List the tiny things she does: food, messages, questions, reminders, touch, patience.",
      },
      {
        id: "whatItGives",
        label: "What it gives you",
        prompt: "How does her care change the way you move through hard days?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: You make me feel known when...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo feels tender, safe, or quietly cared for?",
      },
      {
        id: "detailPhoto",
        label: "Care object",
        prompt: "Any photo of tea, food, medicine, notes, hoodie, hand-holding, or a place she helped you?",
      },
      {
        id: "symbolPhoto",
        label: "Soft proof",
        prompt: "What small object could represent being looked after?",
      },
    ],
  },
  s12: {
    setup:
      "This should be the quiet realization scene: the moment you understood your best friend had become your person.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "moment",
        label: "The exact moment",
        prompt: "Where were you, and what was she doing or saying when you realized this was love?",
      },
      {
        id: "ordinary",
        label: "Why ordinary",
        prompt: "What made the moment look small from the outside but feel huge because she was already your best friend?",
      },
      {
        id: "certainty",
        label: "The certainty",
        prompt: "What changed in your mind after you knew the friendship had become love?",
      },
      {
        id: "keptQuiet",
        label: "What you kept quiet",
        prompt: "Did you say it then, hide it, smile, panic, or carry it around privately because the friendship mattered so much?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: I knew my best friend had become my love when...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo reminds you of the moment you became sure?",
      },
      {
        id: "detailPhoto",
        label: "Quiet detail",
        prompt: "Any image from the place, day, object, outfit, or light around that realization?",
      },
      {
        id: "symbolPhoto",
        label: "Certainty image",
        prompt: "What image could represent the feeling of 'it is her'?",
      },
    ],
  },
  s13: {
    setup:
      "This one is about who you became because loving her made you want to rise.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "beforeAfter",
        label: "Before and after",
        prompt: "What is one way you are different now because of her?",
      },
      {
        id: "howNotPushing",
        label: "How she does it",
        prompt: "How does she make you better without making you feel judged or pushed?",
      },
      {
        id: "braver",
        label: "Braver moment",
        prompt: "Name a moment where her love made you braver, calmer, kinder, or more honest.",
      },
      {
        id: "fingerprints",
        label: "Her fingerprints",
        prompt: "What good part of you has her influence on it?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: The good in me knows your name because...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo shows growth, pride, support, or the two of you facing something together?",
      },
      {
        id: "detailPhoto",
        label: "Milestone clue",
        prompt: "Any photo from a challenge, achievement, apology, hard day, or moment she supported you?",
      },
      {
        id: "symbolPhoto",
        label: "Growth symbol",
        prompt: "What image could represent becoming better: sunrise, plant, notebook, road, open door?",
      },
    ],
  },
  s14: {
    setup:
      "This is a love list. Make it specific enough that only Hania could be the answer.",
    writingNudge:
      "Collect details first. Later, shape them into a warm list that starts playful and ends deeply sincere.",
    storyQuestions: [
      {
        id: "faces",
        label: "Faces and habits",
        prompt: "What faces, gestures, expressions, or little habits of hers do you love?",
      },
      {
        id: "voice",
        label: "Voice and phrases",
        prompt: "What does she say, and how does she say it, that lives rent-free in your head?",
      },
      {
        id: "kindness",
        label: "How she treats people",
        prompt: "What do you admire about the way she moves through the world?",
      },
      {
        id: "surprises",
        label: "Unexpected favorites",
        prompt: "What random or oddly specific thing about her do you love more than makes sense?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: I keep finding new favorite things about you, like...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo looks most like 'Hania being completely Hania'?",
      },
      {
        id: "detailPhoto",
        label: "Favorite detail",
        prompt: "Any photo that captures her laugh, food face, outfit, hands, hobby, or favorite thing?",
      },
      {
        id: "symbolPhoto",
        label: "Collection image",
        prompt: "Could a collage of tiny favorites work better than one big photo?",
      },
    ],
  },
  s15: {
    setup:
      "This one looks forward: not perfect fantasy, but the honest future you want because she is in it.",
    writingNudge: sharedReminder,
    storyQuestions: [
      {
        id: "futureScenes",
        label: "Future scenes",
        prompt: "What future scenes do you imagine: mornings, trips, home, arguments, celebrations, quiet days?",
      },
      {
        id: "realNotPerfect",
        label: "Real, not perfect",
        prompt: "What hard or ordinary parts do you still want to face with her?",
      },
      {
        id: "promise",
        label: "Your promise",
        prompt: "What do you want to promise without sounding fake or overly polished?",
      },
      {
        id: "always",
        label: "What stays",
        prompt: "What about her do you hope never changes in every future version?",
      },
      {
        id: "line",
        label: "One line for her",
        prompt: "Finish this: I do not need the future to be perfect, I just need...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Main photo",
        prompt: "Which photo feels like a doorway into your future together?",
      },
      {
        id: "detailPhoto",
        label: "Future clue",
        prompt: "Any photo of a place you want to return to, a home detail, rings, travel plan, or shared dream?",
      },
      {
        id: "symbolPhoto",
        label: "Tomorrow image",
        prompt: "What image says 'more chapters coming' without being cheesy?",
      },
    ],
  },
  s16: {
    setup:
      "This is the final star: birthday, gratitude, the whole sky, and the reason you made all of this.",
    writingNudge:
      "Let this be bigger and simpler than the others: thank her, name what she means to you, and give her the sky.",
    storyQuestions: [
      {
        id: "birthdayWish",
        label: "Birthday wish",
        prompt: "What do you most want Hania to feel on her birthday when she reaches this final page?",
      },
      {
        id: "gratitude",
        label: "Thank her for",
        prompt: "What are you thanking her for that is deeper than gifts or dates?",
      },
      {
        id: "whySky",
        label: "Why this sky",
        prompt: "Why did a universe of memories feel like the right gift for her?",
      },
      {
        id: "lovePlain",
        label: "Plain love",
        prompt: "Write the simple sentence you mean most, with no decoration.",
      },
      {
        id: "line",
        label: "Closing line",
        prompt: "Finish this: Happy birthday, Hania...",
      },
    ],
    photoQuestions: [
      {
        id: "heroPhoto",
        label: "Closing image",
        prompt: "If you add one image here, should it be her, both of you, birthday light, or the sky itself?",
      },
      {
        id: "detailPhoto",
        label: "Gift proof",
        prompt: "Any photo connected to the birthday, the gift, a handwritten note, flowers, cake, or the moment she sees it?",
      },
      {
        id: "symbolPhoto",
        label: "Final symbol",
        prompt: "What image would feel like the last star rather than just another photo?",
      },
    ],
  },
};

export const fallbackQuestionSet = {
  setup:
    "Use these questions to catch the real details before turning them into the final memory text.",
  writingNudge: sharedReminder,
  storyQuestions: [
    {
      id: "scene",
      label: "Scene",
      prompt: "Where were you, what was happening, and what tiny detail should not be lost?",
    },
    {
      id: "feeling",
      label: "Feeling",
      prompt: "What did this memory make you feel then, and what does it make you feel now?",
    },
    {
      id: "meaning",
      label: "Meaning",
      prompt: "Why does this memory belong in the sky?",
    },
  ],
  photoQuestions: [
    {
      id: "heroPhoto",
      label: "Main photo",
      prompt: "Which image represents the memory most clearly?",
    },
    {
      id: "detailPhoto",
      label: "Extra detail",
      prompt: "What second image adds context, texture, or a tiny private detail?",
    },
  ],
};
