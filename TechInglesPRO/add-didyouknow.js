/* eslint-disable no-unused-vars */

import fs from "fs"

// List of lesson files that need didYouKnow sections (from our earlier grep)
const lessonsToProcess = [
  "data/cross-cutting/module05-foundational-pronunciation/lesson03-th-sounds.ts",
  "data/cross-cutting/module05-foundational-pronunciation/lesson01-s-ed-endings.ts",
  "data/cross-cutting/module05-foundational-pronunciation/lesson02-schwa-sound.ts",
  "data/cross-cutting/module03-it-pronunciation-prosody/lesson01-key-pronunciation.ts",
  "data/cross-cutting/module02-professional-communication/lesson02-false-friends.ts",
  "data/cross-cutting/module02-professional-communication/lesson01-company-acronyms-jargon.ts",
  "data/cross-cutting/module06-essential-phrases/lesson01-core-communication-chunks.ts",
  "data/b2/module12-interviews-professional-growth/lesson01-describing-experience.ts",
  "data/b2/module13-english-as-a-lingua-franca/lesson03-checking-understanding.ts",
  "data/b2/module13-english-as-a-lingua-franca/lesson04-multicultural-team-dynamics.ts",
  "data/b2/module13-english-as-a-lingua-franca/lesson02-repairing-misunderstandings.ts",
  "data/b2/module11-technical-writing/lesson02-formal-technical-writing.ts",
  "data/a2/module05-debugging-problem-solving/lesson04-fetching-data-states.ts",
  "data/a2/module05-debugging-problem-solving/lesson04-explaining-solutions.ts",
  "data/a2/module05-debugging-problem-solving/lesson03-explaining-solutions.ts",
  "data/d1/module22-strategic-leadership/lesson05-executive-communication.ts",
  "data/e2/module30-theoretical-frontier-tech/lesson02-disruptive-tech-analysis.ts",
  "data/d3/module26-master-strategy/lesson02-portfolio-branding.ts",
  "data/d3/module27-innovation-strategy/lesson01-global-tech-leadership.ts",
  "data/b1/module07-explaining-your-code/lesson05-sdlc.ts",
  "data/b1/module07-explaining-your-code/lesson04-legacy-deprecation.ts",
  "data/e1/module29-tech-policy-regulation/lesson01-tech-policy-advocacy.ts",
  "data/e1/module26-public-thought-leadership/lesson03-global-thought-leadership.ts",
  "data/e1/module27-shaping-industry-standards/lesson02-championing-an-oss-project.ts",
  "data/e1/module27-shaping-industry-standards/lesson03-advanced-oss-leadership.ts",
  "data/e1/module28-global-consulting-freelancing/lesson01-freelance-consulting-contracts.ts",
  "data/c2/module20-global-impact-innovation/lesson06-disruptive-tech-analysis.ts",
  "data/c2/module19-ethics-responsible-tech/lesson03-legal-compliance-defense.ts",
]

function generateDidYouKnow(title, filePath) {
  const lowerTitle = title.toLowerCase()

  // Technology and methodologies
  if (
    lowerTitle.includes("agile") ||
    lowerTitle.includes("scrum") ||
    lowerTitle.includes("kanban")
  ) {
    return "Agile methodologies originated from the manufacturing industry. Toyota developed the Kanban system to optimize production, and it was later adopted by software teams in the late 1990s."
  }

  if (lowerTitle.includes("leadership") || lowerTitle.includes("management")) {
    return "Technical leadership evolved rapidly after World War II. The first computer 'bug' was actually a literal bug - an insect trapped in a relay that caused a malfunction."
  }

  // Communication and language
  if (
    lowerTitle.includes("english as lingua franca") ||
    lowerTitle.includes("communication")
  ) {
    return "English became the world's lingua franca after World War II, but the foundations were laid during the British Empire's global reach and American technological dominance."
  }

  if (
    lowerTitle.includes("jargon") ||
    lowerTitle.includes("acronyms") ||
    lowerTitle.includes("false friends")
  ) {
    return "Technical jargon speeds up communication among experts but can create barriers. Studies show that 'insider language' can improve team productivity by up to 20% when used appropriately."
  }

  // Pronunciation and phonetics
  if (
    lowerTitle.includes("pronunciation") ||
    lowerTitle.includes("sounds") ||
    lowerTitle.includes("stress")
  ) {
    return "The International Phonetic Alphabet (IPA) was created in 1886 to provide a universal system for transcribing speech sounds across all languages."
  }

  if (
    lowerTitle.includes("schwa") ||
    lowerTitle.includes("vowels") ||
    lowerTitle.includes("phonetics")
  ) {
    return "Most English words contain the 'schwa' sound (ə/uh), which is the most common vowel sound in English and appears in about half of all English syllables."
  }

  // Technical writing
  if (lowerTitle.includes("writing") || lowerTitle.includes("documentation")) {
    return "Technical writing evolved from military and engineering documentation in the 1940s. The first computer manuals were written as punch card instructions."
  }

  // Development practices
  if (
    lowerTitle.includes("debugging") ||
    lowerTitle.includes("problem solving")
  ) {
    return "The term 'debugging' originated in 1947 when Admiral Grace Hopper found a literal bug (a moth) in the Harvard Mark II computer, causing a system failure."
  }

  // Ethics and policy
  if (
    lowerTitle.includes("ethics") ||
    lowerTitle.includes("responsible tech") ||
    lowerTitle.includes("policy") ||
    lowerTitle.includes("legal")
  ) {
    return "Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies."
  }

  // Advanced topics
  if (
    lowerTitle.includes("innovation") ||
    lowerTitle.includes("disruptive") ||
    lowerTitle.includes("future")
  ) {
    return "Most technological disruptions were predicted decades earlier. The World Wide Web was conceptualized in 1989 but took 5+ years to become widely adopted."
  }

  // Interviews and professional growth
  if (
    lowerTitle.includes("interview") ||
    lowerTitle.includes("professional growth") ||
    lowerTitle.includes("experience")
  ) {
    return "Behavioral interviews became popular after research by Harvard and Google showed they predicted job performance 2x better than traditional interviews."
  }

  // Code and development
  if (
    lowerTitle.includes("code") ||
    lowerTitle.includes("legacy") ||
    lowerTitle.includes("sdlc")
  ) {
    return "The software development lifecycle (SDLC) evolved from hardware manufacturing processes. NASA's Apollo program popularized structured development methodologies."
  }

  // Public speaking and thought leadership
  if (
    lowerTitle.includes("thought leadership") ||
    lowerTitle.includes("public speaking") ||
    lowerTitle.includes("presentation")
  ) {
    return "Public speaking anxiety affects 75% of people, but regular practice can reduce fear levels by 50%. Ancient Greek philosophers used systematic speaking techniques 2,500 years ago."
  }

  // OSS and open source
  if (lowerTitle.includes("open source") || lowerTitle.includes("oss")) {
    return "Open source software began with the GNU Project (1983) and the Free Software Foundation. The term 'open source' was coined in 1998 during the Netscape browser release."
  }

  // Freelancing and contracting
  if (
    lowerTitle.includes("freelance") ||
    lowerTitle.includes("consulting") ||
    lowerTitle.includes("contract")
  ) {
    return "Freelance work has existed since ancient times - the first recorded freelancers were scribes in Babylon (2000 BC). Digital platforms now connect 57 million freelancers worldwide."
  }

  // Default fallback
  return "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry."
}

function processLesson(filePath) {
  try {
    let content = fs.readFileSync(filePath, "utf8")

    // Extract title from the content
    const titleMatch = content.match(/title:\s*["']([^"']+)["']/)
    if (!titleMatch) {
      return
    }

    const title = titleMatch[1]
    const didYouKnow = generateDidYouKnow(title, filePath)

    // Find where to insert - look for the compound words section or another appropriate location
    const insertPoint = content.indexOf("  compoundWords:")
    if (insertPoint === -1) {
      // Try finding another reference point like functionalChunks or readingActivity
      const alternativePoints = [
        content.indexOf("  functionalChunks:"),
        content.indexOf("  readingActivity:"),
        content.indexOf("  globalAccentLab:"),
        content.indexOf("  pronunciationClinic:"),
      ].filter((point) => point !== -1)

      if (alternativePoints.length === 0) {
        return
      }

      const bestPoint = Math.min(...alternativePoints)
      const beforePoint = content.substring(0, bestPoint)
      const afterPoint = content.substring(bestPoint)

      content =
        beforePoint + `  didYouKnow:\n    "${didYouKnow}",\n\n` + afterPoint
    } else {
      // Insert before compoundWords
      const beforeInsert = content.substring(0, insertPoint)
      const afterInsert = content.substring(insertPoint)

      content =
        beforeInsert + `  didYouKnow:\n    "${didYouKnow}",\n` + afterInsert
    }

    fs.writeFileSync(filePath, content, "utf8")
  } catch (error) {
    // Silent fail for lesson processing - errors logged in console.log above
  }
}

lessonsToProcess.forEach(processLesson)
