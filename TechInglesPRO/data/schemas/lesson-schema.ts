import { z } from "zod"

export const VocabularyItemSchema = z.object({
  item: z.string().min(1, "Vocabulary item cannot be empty"),
  explanation: z.string().min(10, "Explanation must be at least 10 characters"),
  example: z.string().min(5, "Example must be at least 5 characters"),
  pronunciation: z.string().optional(),
})

export const GrammarMistakeSchema = z.object({
  incorrect: z.string().min(1),
  correct: z.string().min(1),
  explanation: z.string().min(10),
})

export const GrammarFocusSchema = z.object({
  title: z.string().min(5, "Grammar title must be at least 5 characters"),
  explanation: z
    .string()
    .min(20, "Grammar explanation must be at least 20 characters"),
  usage: z.string().optional(),
  rules: z
    .array(
      z.object({
        from: z.string(),
        to: z.string(),
      }),
    )
    .optional(),
  examples: z.array(z.string().min(3)).min(1, "At least one example required"),
  commonMistakes: z.array(GrammarMistakeSchema).optional(),
  interactiveExercise: z
    .object({
      type: z.enum([
        "fill-in-the-blank",
        "multiple-choice",
        "sentence-construction",
        "error-correction",
        "matching",
      ]),
      question: z.string().min(10),
      options: z.array(z.string()).min(2),
      answer: z.string(),
    })
    .optional(),
})

export const CollocationSchema = z.object({
  collocation: z.string().min(3),
  example: z.string().min(5),
})

export const LexicalFamilyMemberSchema = z.object({
  form: z.string().min(1),
  type: z.enum(["verb", "noun", "adjective", "adverb"]),
  example: z.string().min(5),
})

export const FunctionalChunkSchema = z.object({
  chunk: z.string().min(3),
  usage: z.string().min(5),
})

export const FunctionalChunksSchema = z.object({
  title: z.string().min(5),
  chunks: z.array(FunctionalChunkSchema).min(1),
})

export const ReadingActivitySchema = z.object({
  title: z.string().min(5),
  text: z.string().min(50),
  comprehensionQuestions: z
    .array(
      z.object({
        question: z.string().min(10),
        answer: z.string().min(5),
      }),
    )
    .min(2, "At least 2 comprehension questions required"),
})

export const ListeningActivitySchema = z.object({
  title: z.string().min(5),
  audioSrc: z.string().url({ message: "Must be a valid URL" }),
  transcript: z.string().min(50),
  comprehensionQuestions: z
    .array(
      z.object({
        question: z.string().min(10),
        answer: z.string().min(5),
      }),
    )
    .min(2, "At least 2 comprehension questions required"),
})

export const PronunciationClinicSchema = z.object({
  title: z.string().min(5),
  explanation: z.string().min(20),
  examples: z
    .array(
      z.object({
        term: z.string().min(1),
        phonetic: z.string().min(1),
        tip: z.string().min(10),
      }),
    )
    .min(3, "At least 3 pronunciation examples required"),
})

export const AccentLabItemSchema = z.object({
  accent: z.string().min(3),
  speakerBio: z.string().min(10),
  audioSrc: z.string().url({ message: "Must be a valid URL" }),
  transcript: z.string().min(10),
})

export const LessonDataSchema = z
  .object({
    // Metadatos obligatorios
    title: z.string().min(5).max(100),
    difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
    objective: z.string().min(10).max(200),

    // Contenido obligatorio
    grammar: GrammarFocusSchema,
    vocabulary: z
      .array(VocabularyItemSchema)
      .min(3, "At least 3 vocabulary items required"),

    // Secciones opcionales pero estandarizadas
    phrasalVerbs: z.array(VocabularyItemSchema).optional(),
    compoundWords: z.array(VocabularyItemSchema).optional(),
    collocations: z.array(CollocationSchema).optional(),
    lexicalFamilies: z.array(LexicalFamilyMemberSchema).optional(),

    // Practicas estandarizadas
    scenario: z.string().min(20),
    speaking: z.string().min(20),
    speakingPracticeMode: z.enum(["feedback", "conversation"]).optional(),

    // Actividades opcionales pero validadas
    didYouKnow: z.string().optional(),
    readingActivity: ReadingActivitySchema.optional(),
    listeningActivity: ListeningActivitySchema.optional(),
    pronunciationClinic: PronunciationClinicSchema.optional(),
    globalAccentLab: z.array(AccentLabItemSchema).optional(),
    functionalChunks: FunctionalChunksSchema.optional(),
  })
  .strict()

export type LessonData = z.infer<typeof LessonDataSchema>

// Schema para validar rutas de archivos
export const LessonPathSchema = z
  .string()
  .regex(
    /^\/[a-z0-9]+\/[a-z0-9-]+\/[a-z0-9-]+$/,
    "Invalid lesson path format. Expected: /level/module/lesson",
  )

// Función validación con mejores errores
export const validateLessonData = (data: unknown): LessonData => {
  try {
    return LessonDataSchema.parse(data)
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedErrors = error.issues
        .map((err) => `${err.path.join(".")}: ${err.message}`)
        .join("\n")

      throw new Error(`Lesson validation failed:\n${formattedErrors}`)
    }
    throw error
  }
}

export const isValidLessonData = (data: unknown): data is LessonData => {
  return LessonDataSchema.safeParse(data).success
}
