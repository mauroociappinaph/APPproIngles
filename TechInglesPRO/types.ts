export interface DetailItem {
  item: string
  explanation: string
  example: string
  pronunciation?: string
}

export interface GrammarMistake {
  incorrect: string
  correct: string
  explanation: string
}

export type ExerciseType =
  | "fill-in-the-blank"
  | "multiple-choice"
  | "sentence-construction"
  | "error-correction"
  | "matching"

export interface GrammarExercise {
  type: ExerciseType
  question: string
  options: string[]
  answer: string
  // Allow for future additional properties like hints, etc.
}

export interface GrammarFocus {
  title: string
  explanation: string
  rules?: { from: string; to: string }[]
  usage?: string
  examples: string[]
  commonMistakes?: GrammarMistake[]
  interactiveExercise?: GrammarExercise
  // Enhanced metadata fields
  terminologyNotes?: { term: string; explanation: string; example?: string }[]
  difficulty?: "Beginner" | "Intermediate" | "Advanced"
  learningObjectives?: string[]
  relatedGrammarPoints?: string[]
}

export interface PronunciationClinic {
  title: string
  explanation: string
  examples: { term: string; phonetic: string; tip: string }[]
}

export interface AccentLabItem {
  accent: string
  speakerBio: string
  audioSrc: string // URL to an audio file
  transcript: string
}

export interface ReadingActivity {
  title: string
  text: string
  comprehensionQuestions: { question: string; answer: string }[]
}

export interface ListeningActivity {
  title: string
  audioSrc: string
  transcript: string
  comprehensionQuestions: { question: string; answer: string }[]
}

export interface FunctionalChunk {
  chunk: string
  usage: string
}

export interface FunctionalChunks {
  title: string
  chunks: FunctionalChunk[]
}

export interface Collocation {
  collocation: string
  example: string
}

export interface LexicalFamilyMember {
  form: string
  type: string // e.g. "verb", "noun"
  example: string
}

export interface VocabularyQuizItem {
  sentence: string
  options: string[]
  answer: string
}

// Discriminated unions for better type safety
export type LessonDifficulty = "Beginner" | "Intermediate" | "Advanced"

export type LoadingState =
  | { status: "idle" }
  | { status: "loading"; startTime: number }
  | { status: "success"; data: Lesson }
  | { status: "error"; error: Error; canRetry: boolean }

export type ViewType = "learn" | "practice" | "progress"

export type AppView = ViewType

export interface Lesson {
  title: string
  path?: string
  difficulty?: LessonDifficulty
  objective?: string
  grammar: GrammarFocus
  vocabulary: DetailItem[]
  scenario: string
  speaking: string
  speakingPracticeMode?: "feedback" | "conversation"
  // Optional content sections
  phrasalVerbs?: DetailItem[]
  compoundWords?: DetailItem[]
  collocations?: Collocation[]
  lexicalFamilies?: LexicalFamilyMember[]
  didYouKnow?: string
  functionalChunks?: FunctionalChunks
  // Learning activities
  readingActivity?: ReadingActivity
  listeningActivity?: ListeningActivity
  pronunciationClinic?: PronunciationClinic
  globalAccentLab?: AccentLabItem[]
}

export interface Module {
  title: string
  objective: string
  lessons: Lesson[]
}

export interface Level {
  level: string
  name: string
  color: string
  modules: Module[]
}

export interface AISuggestions {
  relatedFeatures: string[]
  behaviorInteractivity: string[]
  uiStructural: string[]
}
