export type EnglishSubtopic = {
  id: string;
  title: string;
  description: string;
};

export type EnglishTopic = {
  id: string; // "reading" | "writing" | "spag" | "techniques"
  title: string;
  description: string;
  icon: string;
  subtopics: EnglishSubtopic[];
};

export const englishTopics: EnglishTopic[] = [
  {
    id: "reading",
    title: "Reading Skills",
    description: "Meaning, inference, language, structure and evaluation.",
    icon: "📖",
    subtopics: [
      { id: "explicit-implicit", title: "Explicit & implicit meaning", description: "Find facts and make strong inferences." },
      { id: "language-analysis", title: "Language analysis", description: "Identify methods and explain effects." },
      { id: "structure", title: "Structural analysis", description: "Beginnings/endings, shifts, pacing and focus." },
      { id: "evaluation", title: "Evaluation", description: "Judge the writer’s choices with evidence." },
      { id: "comparison", title: "Comparing texts", description: "Compare viewpoints, methods and impact." },
      { id: "summary", title: "Summary skills", description: "Select key points and write a clear summary." },
    ],
  },

  {
    id: "writing",
    title: "Writing Skills",
    description: "Descriptive, narrative and transactional writing.",
    icon: "✍️",
    subtopics: [
      { id: "descriptive-writing", title: "Descriptive writing", description: "Create vivid description with control." },
      { id: "narrative-writing", title: "Narrative writing", description: "Build plot, character, tension and pace." },
      { id: "transactional-writing", title: "Transactional writing", description: "Articles, speeches, letters and emails." },
      { id: "tone-audience-purpose", title: "Tone, audience & purpose", description: "Match style to the task and reader." },
      { id: "paragraphing-structure", title: "Paragraphing & structure", description: "Organise writing for clarity and impact." },
      { id: "vocabulary-imagery", title: "Vocabulary & imagery", description: "Use deliberate word choices and effects." },
    ],
  },

  {
    id: "spag",
    title: "SPaG",
    description: "Punctuation, grammar, sentence accuracy and clarity.",
    icon: "✅",
    subtopics: [
      { id: "punctuation", title: "Punctuation", description: "Commas, apostrophes, colons, semicolons." },
      { id: "sentence-structure", title: "Sentence structure", description: "Simple/compound/complex, variety and control." },
      { id: "verb-tenses-agreement", title: "Tenses & agreement", description: "Consistency, subject–verb agreement." },
      { id: "spelling", title: "Spelling", description: "Common errors, patterns and tricky words." },
      { id: "word-classes", title: "Word classes", description: "Nouns, verbs, adjectives, adverbs and more." },
      { id: "editing-improving", title: "Editing & improving", description: "Fix weak sentences and improve clarity." },
    ],
  },

  {
    id: "techniques",
    title: "Language Techniques",
    description: "Spot techniques and explain their effects clearly.",
    icon: "🔎",
    subtopics: [
      { id: "methods-spotting", title: "Spotting methods", description: "Identify methods quickly and accurately." },
      { id: "effects-analysis", title: "Explaining effects", description: "Explain impact on the reader." },
      { id: "tone-mood", title: "Tone & mood", description: "Identify tone and support with evidence." },
      { id: "rhetoric-persuasive", title: "Persuasive techniques", description: "Rhetorical questions, emotive language, etc." },
      { id: "show-dont-tell", title: "Show, don’t tell", description: "Recognise effective descriptive choices." },
      { id: "structural-methods", title: "Structural methods", description: "Zoom, shift, contrast, cyclical endings." },
    ],
  },
];
