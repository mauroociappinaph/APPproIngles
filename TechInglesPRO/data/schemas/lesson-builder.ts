import { LessonData, validateLessonData } from "./lesson-schema"

// Extended type for builder that includes path
export type LessonDataWithPath = LessonData & { path: string }

export class LessonBuilder {
  private data: Partial<LessonData> = {}

  constructor(
    private level: string,
    private moduleId: string,
    private lessonId: string,
  ) {}

  // Métodos de configuración obligatorios
  setTitle(title: string): this {
    this.data.title = title
    return this
  }

  setDifficulty(difficulty: "Beginner" | "Intermediate" | "Advanced"): this {
    this.data.difficulty = difficulty
    return this
  }

  setObjective(objective: string): this {
    this.data.objective = objective
    return this
  }

  setGrammar(grammar: LessonData["grammar"]): this {
    this.data.grammar = grammar
    return this
  }

  // Métodos para contenido básico
  addVocabulary(
    items: Array<{
      item: string
      explanation: string
      example: string
      pronunciation?: string
    }>,
  ): this {
    this.data.vocabulary = (this.data.vocabulary || []).concat(items)
    return this
  }

  setScenario(scenario: string): this {
    this.data.scenario = scenario
    return this
  }

  setSpeaking(speaking: string, mode?: "feedback" | "conversation"): this {
    this.data.speaking = speaking
    if (mode) this.data.speakingPracticeMode = mode
    return this
  }

  // Métodos para secciones opcionales avanzadas
  addPhrasalVerbs(
    items: Array<{
      item: string
      explanation: string
      example: string
      pronunciation?: string
    }>,
  ): this {
    this.data.phrasalVerbs = (this.data.phrasalVerbs || []).concat(items)
    return this
  }

  addCompoundWords(
    items: Array<{
      item: string
      explanation: string
      example: string
      pronunciation?: string
    }>,
  ): this {
    this.data.compoundWords = (this.data.compoundWords || []).concat(items)
    return this
  }

  addCollocations(
    items: Array<{
      collocation: string
      example: string
    }>,
  ): this {
    this.data.collocations = (this.data.collocations || []).concat(items)
    return this
  }

  addLexicalFamilies(
    items: Array<{
      form: string
      type: "verb" | "noun" | "adjective" | "adverb"
      example: string
    }>,
  ): this {
    this.data.lexicalFamilies = (this.data.lexicalFamilies || []).concat(items)
    return this
  }

  setDidYouKnow(didYouKnow: string): this {
    this.data.didYouKnow = didYouKnow
    return this
  }

  setFunctionalChunks(chunks: LessonData["functionalChunks"]): this {
    this.data.functionalChunks = chunks
    return this
  }

  // Métodos para actividades de aprendizaje
  setReadingActivity(activity: LessonData["readingActivity"]): this {
    this.data.readingActivity = activity
    return this
  }

  setListeningActivity(activity: LessonData["listeningActivity"]): this {
    this.data.listeningActivity = activity
    return this
  }

  setPronunciationClinic(clinic: LessonData["pronunciationClinic"]): this {
    this.data.pronunciationClinic = clinic
    return this
  }

  setGlobalAccentLab(accents: LessonData["globalAccentLab"]): this {
    this.data.globalAccentLab = accents
    return this
  }

  // Métodos de validación y construcción
  private generatePath(): string {
    return `/${this.level}/${this.moduleId}/${this.lessonId}`
  }

  validate(): LessonDataWithPath {
    const validatedData = validateLessonData(this.data)
    return {
      ...validatedData,
      path: this.generatePath(),
    }
  }

  build(): LessonDataWithPath {
    const lessonData = this.validate()
    return {
      ...lessonData,
      path: this.generatePath(),
    }
  }

  // Método para obtener preview de datos sin validación completa
  getPreview(): Partial<LessonData> & { path: string } {
    return {
      ...this.data,
      path: this.generatePath(),
    } as Partial<LessonData> & { path: string }
  }

  // Método para reset
  reset(): this {
    this.data = {}
    return this
  }
}

// Factory functions para diferentes tipos de lecciones
export const createLessonTemplate = (
  level: string,
  moduleId: string,
  lessonId: string,
): LessonBuilder => {
  return new LessonBuilder(level, moduleId, lessonId)
}

export const createGreetingLesson = (
  level: string,
  moduleId: string,
  lessonId: string,
) => {
  return createLessonTemplate(level, moduleId, lessonId)
}

export const createGrammarLesson = (
  level: string,
  moduleId: string,
  lessonId: string,
) => {
  return createLessonTemplate(level, moduleId, lessonId)
}

export const createVocabularyLesson = (
  level: string,
  moduleId: string,
  lessonId: string,
) => {
  return createLessonTemplate(level, moduleId, lessonId)
}

// Helpers para validación en tiempo de construcción
export const validateGrammarSection = (grammar: unknown): boolean => {
  try {
    // Aquí podrías tener validaciones específicas adicionales
    return (
      typeof (grammar as any)?.title === "string" &&
      Array.isArray((grammar as any)?.examples)
    )
  } catch {
    return false
  }
}

export const validateVocabularyItems = (items: unknown[]): boolean => {
  return (
    Array.isArray(items) &&
    items.length >= 3 &&
    items.every(
      (item) =>
        typeof (item as any)?.item === "string" &&
        typeof (item as any)?.explanation === "string" &&
        typeof (item as any)?.example === "string",
    )
  )
}
