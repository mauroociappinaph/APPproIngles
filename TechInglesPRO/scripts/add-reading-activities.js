#!/usr/bin/env node

import fs from "fs"
import { execSync } from "child_process"

/**
 * Script to add readingActivity sections to lessons that don't have them.
 * Reading activities are generated based on lesson level and content analysis.
 */

// Content templates and generators by level
const readingContentGenerators = {
  a1: {
    questionCount: 1,
    generate: (lessonData) => {
      const themes = {
        greetings: {
          title: "Reading: Welcome Message",
          text: "Hi [Name],\n\nWelcome to TechCorp! Your first day will be **on** Monday **at** 9:00 a.m. We have prepared your desk and your computer. Our team meeting is **in** the afternoon.\n\nBest regards,\nHR Team",
          questions: [
            {
              question: "When is the team meeting?",
              answer: "In the afternoon.",
            },
          ],
        },
        numbers: {
          title: "Reading: Project Update",
          text: "## Sprint Progress\n\nWeek 1: 5 tasks completed\nWeek 2: 12 tasks completed\nWeek 3: 8 tasks completed\nWeek 4: 15 tasks completed\n\nTotal: 40 tasks completed in Q1 **at** 95% accuracy.",
          questions: [
            {
              question: "How many tasks were completed in Week 4?",
              answer: "15 tasks completed.",
            },
          ],
        },
        time: {
          title: "Reading: Daily Schedule",
          text: "@daily **at** 9:00 AM: Team standup\n@weekly **on** Fridays **at** 2:00 PM: Sprint planning\n@monthly **in** the first week: Performance review\n\nToday's tasks: Check emails, update tickets, attend meeting **on** Tuesday **at** 3:00 PM.",
          questions: [
            {
              question: "When is the sprint planning?",
              answer: "On Fridays at 2:00 PM.",
            },
          ],
        },
      }

      // Match theme based on lesson title
      const title = lessonData.title.toLowerCase()

      if (title.includes("greetings") || title.includes("introductions")) {
        return themes.greetings
      } else if (title.includes("numbers") || title.includes("dates")) {
        return themes.numbers
      } else {
        return themes.time // fallback
      }
    },
  },

  a2: {
    questionCount: 2,
    generate: (lessonData) => {
      const themes = {
        problem: {
          title: "Reading: Bug Report",
          text: "Subject: Error in Login Function\n\nDear Dev Team,\n\nI found a bug in the login page. The error occurs **when** users enter an invalid password. The application shows 'Server Error' instead of a proper message. This happens **because** the validation code is not working correctly.\n\nCould you please fix this issue?\n\nThanks,\nQA Team",
          questions: [
            {
              question: "What error message do users see?",
              answer: "Server Error",
            },
            {
              question: "When does the bug occur?",
              answer: "When users enter an invalid password.",
            },
          ],
        },
        work: {
          title: "Reading: Team Standup",
          text: "Good morning team,\n\nYesterday I updated the API documentation. Today I **will fix** the authentication bug and **will review** Maria's code. I need help **because** the bug is blocking users from logging in.\n\nAre there any urgent issues to discuss?",
          questions: [
            {
              question: "What did the person do yesterday?",
              answer: "Updated the API documentation.",
            },
            {
              question: "What will the person do today?",
              answer: "Fix the authentication bug and review Maria's code.",
            },
          ],
        },
        communication: {
          title: "Reading: Email Update",
          text: "Hi Alex,\n\nThanks for your help yesterday. The server is now running correctly **because** we fixed the configuration issue. However, the database is still slow. I think this happens **because** of too many connections.\n\nCould you look **into** this issue today? The performance problem is important for our users.\n\nBest,\nSarah",
          questions: [
            {
              question: "Why is the server running correctly now?",
              answer: "Because they fixed the configuration issue.",
            },
            {
              question: "What does Sarah want Alex to do?",
              answer: "Look into the database performance issue.",
            },
          ],
        },
      }

      const title = lessonData.title.toLowerCase()
      if (title.includes("problem") || title.includes("bug")) {
        return themes.problem
      } else if (title.includes("work") || title.includes("life")) {
        return themes.work
      } else {
        return themes.communication
      }
    },
  },

  b1: {
    questionCount: 2,
    generate: (lessonData) => {
      const themes = {
        feedback: {
          title: "Reading: Code Review",
          text: "## Pull Request: Fix Authentication\n\n**Reviewer:** Your code looks clean and well-structured. I **noticed** a small issue with the error handling. I **recommend** adding a try-catch block around the API call. This **would make** the function more robust.\n\n**Response:** I **agree** with your suggestion. I'll add the error handling before merging.\n\n**Status:** Approved with minor changes",
          questions: [
            {
              question: "What did the reviewer recommend?",
              answer: "Adding a try-catch block around the API call.",
            },
            {
              question: "What does the developer agree to do?",
              answer: "Add the error handling before merging.",
            },
          ],
        },
        collaboration: {
          title: "Reading: GitHub Issue",
          text: "**ISSUE: Database Connection Pool**\n\n### Description\nThe application **has been** slowing down under heavy load. I **found** that we're creating too many database connections. This **leads** to memory problems and timeouts.\n\n### Solution\nI **suggest** implementing a connection pool. This **would reduce** the overhead and **improve** performance by 30%.\n\n### Acceptance Criteria\n- Connection pool **is implemented**\n- Performance test **passes**\n- Memory usage **stays** under 80%",
          questions: [
            {
              question: "What problem is described?",
              answer:
                "The application slows down under heavy load due to too many database connections.",
            },
            {
              question: "What is the proposed solution?",
              answer: "Implementing a connection pool.",
            },
          ],
        },
        leadership: {
          title: "Reading: Meeting Notes",
          text: "# Weekly Sync - Engineering Team\n\n## Key Points\n- QA **identified** critical bugs in staging\n- Dev team **needs** more time for feature completion\n- Deadline **is** approaching next Friday\n\n## Action Items\n- Alex **will fix** the blocking bugs by Wednesday\n- Sarah **will coordinate** with design on UI changes\n- Team **will conduct** performance testing Thursday\n\n## Follow-up: Daily sync **scheduled** for Monday",
          questions: [
            { question: "When is the deadline?", answer: "Next Friday." },
            {
              question: "What will Alex do?",
              answer: "Fix the blocking bugs by Wednesday.",
            },
          ],
        },
      }

      const title = lessonData.title.toLowerCase()
      if (title.includes("feedback") || title.includes("agile")) {
        return themes.feedback
      } else if (
        title.includes("collaboration") ||
        title.includes("open source")
      ) {
        return themes.collaboration
      } else {
        return themes.leadership
      }
    },
  },

  b2: {
    questionCount: 2,
    generate: (lessonData) => {
      const themes = {
        architecture: {
          title: "Reading: System Architecture Discussion",
          text: "**Thread: Choosing Database Strategy**\n\n**John:** I'm considering whether we **should migrate** from SQL to NoSQL. The current relational database **is becoming** a bottleneck with our increasing data volume. MongoDB **might scale** better.\n\n**Maria:** That's interesting. Have you **considered** the consistency implications? NoSQL **sacrifices** some ACID properties. **Besides**, our queries are fairly complex.\n\n**John:** You raise valid points. Perhaps a hybrid approach **could work** - keeping user data relational while **using** NoSQL for analytics.",
          questions: [
            {
              question: "What is becoming a bottleneck?",
              answer: "The current relational database.",
            },
            {
              question: "What does Maria mention about NoSQL?",
              answer: "It sacrifices some ACID properties.",
            },
          ],
        },
        debugging: {
          title: "Reading: Technical Troubleshooting",
          text: "## Incident Analysis: API Response Time\n\nThe API **has been experiencing** 5-second response times, **exceeding** our 2-second SLA. After investigation, the root cause **is** inefficient database queries.\n\n**Symptoms:** Users **see** timeout errors\n**Impact:** **Affects** 40% of requests\n\n**Mitigation:** Query optimization **reduced** response time to 1.2 seconds. **Meanwhile**, we're **implementing** caching for future protection.\n\n**Outcome:** Service reliability **improved** from 95% to 98.5%",
          questions: [
            {
              question: "What was the root cause of the slow API?",
              answer: "Inefficient database queries.",
            },
            {
              question: "What was the original SLA requirement?",
              answer: "2-second response times.",
            },
          ],
        },
        innovation: {
          title: "Reading: Technology Evaluation",
          text: "# Emerging Technology Assessment\n\n**Executive Summary**\nOur research **indicates** serverless computing **could reduce** infrastructure costs by 25%. However, cold start latency **remains** a concern for time-sensitive applications.\n\n**Advantages:**\n- Automatic scaling\n- Zero maintenance overhead\n- Pay-per-execution model\n\n**Trade-offs:**\n- Vendor lock-in **risk increases**\n- Debugging complexity **is higher**\n- Performance **varies** between providers\n\n**Recommendation:** Pilot with non-critical workloads first",
          questions: [
            {
              question:
                "What potential cost reduction does the report mention?",
              answer: "25% infrastructure cost reduction.",
            },
            {
              question: "What is recommended as the first step?",
              answer: "Pilot with non-critical workloads.",
            },
          ],
        },
      }

      const title = lessonData.title.toLowerCase()
      if (title.includes("architecture") || title.includes("frameworks")) {
        return themes.architecture
      } else if (title.includes("debugging") || title.includes("problem")) {
        return themes.debugging
      } else {
        return themes.innovation
      }
    },
  },

  c1: {
    questionCount: 2,
    generate: (lessonData) => {
      const themes = {
        strategy: {
          title: "Reading: Strategic Planning Document",
          text: "## Cloud Migration Strategy\n\n**Executive Summary**\nDigital transformation requires systematic evaluation of cloud migration. Infrastructure costs **have exceeded** projections by 15%, necessitating optimization. Our microservices architecture **is emerging** as a viable solution, though organizational change management **poses** significant challenges.\n\n**Key Considerations:**\n- Legacy systems **necessitate** phased migration\n- Skill gaps **exist** in DevOps and Kubernetes\n- Regulatory compliance **demands** strict data sovereignty measures\n\n**Phased Approach:**\n1. **Assess** current infrastructure baseline\n2. **Pilot** migration of low-risk applications\n3. **Scale** successful patterns enterprise-wide\n4. **Optimize** costs and establish governance",
          questions: [
            {
              question:
                "What percentage have infrastructure costs exceeded projections by?",
              answer: "15%.",
            },
            {
              question: "What approach is recommended?",
              answer: "Phased migration approach.",
            },
          ],
        },
        leadership: {
          title: "Reading: Technical Leadership Memo",
          text: "From: Head of Engineering\nTo: Engineering Team\n\n**Subject: Building Engineering Excellence**\n\nOur technical vision **is evolving** beyond mere project delivery. Excellence **demands** not only technical competence but cultural transformation.\n\n**Current State:** While our delivery metrics **are impressive**, innovation output **has declined** 30% this quarter. Technical debt **continues accumulating** despite agile practices.\n\n**Strategic Initiatives:**\n- **Implement** 20% learning time allocation\n- **Establish** cross-functional guilds\n- **Foster** psychological safety through skip-level meetings\n\n**Call to Action:** Technical leadership **requires** both technical and human skills. Your unique expertise **positioned** you perfectly for this challenge.",
          questions: [
            {
              question: "What percentage has innovation output declined?",
              answer: "30% this quarter.",
            },
            {
              question: "What initiative involves 20% time allocation?",
              answer: "Implement 20% learning time allocation.",
            },
          ],
        },
        ecosystems: {
          title: "Reading: Ecosystem Analysis",
          text: "## JavaScript Ecosystem Trends\n\nThe framework landscape **is undergoing** fundamental transformation. React **maintains** market dominance, though competition **is intensifying** from Vue and Svelte. Build tool friction **points** toward comprehensive solutions.\n\n**Market Dynamics:**\n- Framework fatigue **has decreased** developer productivity\n- Bundle size concerns **are driving** performance-focused solutions\n- TypeScript adoption **has grown** to 78% among professional developers\n- WebAssembly integration **is emerging** as performance boundary\n\n**Developments to Watch:**\n1. **Incremental** adoption of Rust-compiled WebAssembly\n2. **Migration** from Create React App to Vite\n3. **Standardization** efforts around micro-frontend architectures",
          questions: [
            {
              question:
                "What percentage of professional developers use TypeScript?",
              answer: "78%.",
            },
            {
              question: "What is emerging as a performance boundary?",
              answer: "WebAssembly integration.",
            },
          ],
        },
      }

      const title = lessonData.title.toLowerCase()
      if (title.includes("leadership") || title.includes("strategy")) {
        return themes.strategy
      } else if (title.includes("devops") || title.includes("cloud")) {
        return themes.ecosystems
      } else {
        return themes.leadership
      }
    },
  },

  c2: {
    questionCount: 2,
    generate: (lessonData) => {
      const themes = {
        ethics: {
          title: "Reading: Ethics Framework Analysis",
          text: "**The Ethical Dimensions of Autonomous Systems**\n\nAs artificial intelligence **gains ascendancy** in decision-making processes, ethical frameworks **must evolve** beyond traditional utilitarianism. The trolley problem **is morphing** into complex real-world scenarios where biased training data **is producing** discriminatory outcomes.\n\n**Critical Considerations:**\n\n**Algorithmic Fairness:** Machine learning models, trained on historical data, **tend** to perpetuate societal biases. Fairness metrics **extend** beyond accuracy to encompass disparate impact analysis.\n\n**Accountability Gaps:** Unlike human decision-makers, AI systems **lack** moral reasoning capacity. Who **bears responsibility** when autonomous vehicles make life-altering choices?\n\n**Economic Displacement:** As automation **accelerates**, the social contract **requires reform** to address workforce disruption.\n\n**Paradigm Shift:** Ethics **is transitioning** from philosophical discourse to engineering imperative.",
          questions: [
            {
              question:
                "What kind of outcomes are biased training data producing?",
              answer: "Discriminatory outcomes.",
            },
            {
              question: "What requires reform to address workforce disruption?",
              answer: "The social contract.",
            },
          ],
        },
        product: {
          title: "Reading: Product Strategy Whitepaper",
          text: "## Platform Economics: Value Capture in Digital Markets\n\n**Abstract**\nDigital platforms **have revolutionized** value creation through network effects and zero-marginal-cost economics. Understanding monetization strategies **becomes imperative** for sustainable business models.\n\n**Market Dynamics Analysis:**\n\n**Freemium Paradox:** Free basic offerings **drive** platform expansion, yet premium features **constitute** 85% of revenue. The transition from free to paid **requires** careful psychological orchestration.\n\n**Data Monetization:** User-generated content **represents** astronomical value, but privacy concerns **are constraining** direct commercialization. Indirect monetization through improved product-Market fit **emerges** as preferable strategy.\n\n**Multi-sided Markets:** Platform economics **demand** balancing multiple user groups. Content creators, consumers, and advertisers **form** complex interdependencies.\n\n**Strategic Imperative:** Platform managers **must orchestrate** value creation across all stakeholders while maintaining platform integrity.",
          questions: [
            {
              question:
                "What percentage of revenue comes from premium features?",
              answer: "85%.",
            },
            {
              question: "What demand balancing among multiple user groups?",
              answer: "Platform economics.",
            },
          ],
        },
        disruption: {
          title: "Reading: Technological Disruption Analysis",
          text: "**Disruptive Innovation: From Blockbuster to Streaming**\n\nClayton Christensen's theory **finds empirical validation** in digital transformation, yet the mechanisms **extend** beyond simplified disruption narratives.\n\n**Sustaining vs. Disruptive Innovation:**\n\nIncumbent firms **invest** in sustaining innovations that improve existing products for current customers. Disruptive innovations **emerge** from adjacent markets, initially underperforming but progressively improving until they displace established solutions.\n\n**Market Entry Dynamics:** The 'upmarket march' phenomenon **characterizes** how disruptors achieve mainstream acceptance. Netflix's progression from DVD rental alternative to global content originator **exemplifies** this trajectory.\n\n**Organizational Response:** Blockbuster's $50 million lawsuit **against Netflix** in 2001 **demonstrates** incumbents' inclination toward litigation rather than adaptation. Kodak's failure to capitalize **on digital photography** despite inventing key technologies **underscores** the strategic blindness that accompanies success.\n\n**21st Century Implications:** AI and quantum computing **possess** disruptive potential, but organizational learning and strategic flexibility **determine** eventual outcomes.",
          questions: [
            {
              question: "What threat do disruptive innovations pose to?",
              answer: "Existing products and markets.",
            },
            {
              question: "What exemplifies the upmarket march phenomenon?",
              answer:
                "Netflix's progression from DVD rental alternative to global content originator.",
            },
          ],
        },
        communication: {
          title: "Reading: Corporate Communications Strategy",
          text: "## Narrative Economics: Storytelling in Corporate Communications\n\n**Executive Summary**\nCorporate communications **have evolved** from transactional announcements to narrative-driven engagement. Cognitive science **illuminates** storytelling's neurological impact, suggesting evolutionary preferences for structured narratives.\n\n**Rhetorical Framework Analysis:**\n\n**Aristotelian Appeals:** Logos (rational argument), pathos (emotional connection), and ethos (credibility) **form** the foundation of persuasive communication. Silicon Valley's narrative of 'changing the world' **leverages** all three appeals.\n\n**Narrative Arcs:** Joseph Campbell's Hero's Journey **maps** onto corporate storytelling. The 'dark night of the startup' **builds** empathy before celebrating triumph.\n\n**Digital Amplification:** Social platforms **multiply** narrative reach, yet algorithmic curation **favors** emotional resonance over factual precision.\n\n**Leadership Imperative:** Executives **must master** narrative construction, understanding their role as both rational analysts and emotional storytellers.\n\n**Measurement Challenges:** Qualitative narrative impact **defies** traditional ROI metrics, necessitating new evaluation frameworks.",
          questions: [
            {
              question: "What provides neurological insight into storytelling?",
              answer: "Cognitive science.",
            },
            {
              question:
                "What is emphasized in Aristotle's rhetorical framework?",
              answer: "Logos, pathos, and ethos.",
            },
          ],
        },
      }

      const title = lessonData.title.toLowerCase()
      if (title.includes("ethics") || title.includes("responsible")) {
        return themes.ethics
      } else if (title.includes("disruption") || title.includes("innovation")) {
        return themes.disruption
      } else {
        return themes.communication
      }
    },
  },
}

/**
 * Get the level from the file path
 */
function getLevel(filePath) {
  if (filePath.includes("/a1/")) return "a1"
  if (filePath.includes("/a2/")) return "a2"
  if (filePath.includes("/b1/")) return "b1"
  if (filePath.includes("/b2/")) return "b2"
  if (filePath.includes("/c1/")) return "c1"
  if (filePath.includes("/c2/")) return "c2"
  return "b1" // default fallback
}

/**
 * Parse a lesson file to extract key data
 */
function parseLessonFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8")

    // More robust parsing - find the export declaration and extract from there
    const exportMatch = content.match(/export const \w+ =/)
    if (!exportMatch) return null

    const exportIndex = exportMatch.index
    const exportLine = content.substring(exportIndex)

    // Find the title field more reliably
    const titleMatch = exportLine.match(/title:\s*["']([^"']+)["']/)

    // Try different patterns for title extraction
    let title = "Unknown"
    if (titleMatch) {
      title = titleMatch[1]
    } else {
      // Try with backticks
      const backtickMatch = exportLine.match(/title:\s*`([^`]+)`/)
      if (backtickMatch) {
        title = backtickMatch[1]
      }
    }

    // Extract path for theme analysis if needed
    const moduleMatch = filePath.match(/\/([^/]+)\/[^/]+\/[^/]+\.ts$/)
    const moduleName = moduleMatch ? moduleMatch[1] : ""

    return {
      title,
      moduleName,
      grammar: null, // Grammar parsing is less critical for theme matching
    }
  } catch (error) {
    console.warn(`Error parsing ${filePath}:`, error.message)
    return null
  }
}

/**
 * Add reading activity to a lesson file
 */
function addReadingActivity(filePath, level, lessonData) {
  try {
    const generator = readingContentGenerators[level]
    if (!generator) {
      console.warn(`No generator found for level ${level}`)
      return false
    }

    const readingContent = generator.generate(lessonData)
    const content = fs.readFileSync(filePath, "utf8")

    // Find the compoundWords section to insert before it
    const insertPoint = content.search(/\s+compoundWords:\s*\[/)

    if (insertPoint === -1) {
      console.warn(`Could not find insertion point in ${filePath}`)
      return false
    }

    const before = content.substring(0, insertPoint)
    const after = content.substring(insertPoint)

    // Create the readingActivity section
    const readingActivitySection = `  readingActivity: {
    title: "${readingContent.title}",
    text: "${readingContent.text.replace(/"/g, '\\"').replace(/\n/g, "\\n")}",
    comprehensionQuestions: [
${readingContent.questions
  .map(
    (q) => `      {
        question: "${q.question}",
        answer: "${q.answer}"
      }`,
  )
  .join(",\n")}
    ]
  },
`

    const newContent = before + "\n" + readingActivitySection + after

    fs.writeFileSync(filePath, newContent, "utf8")
    console.log(`✓ Added reading activity to ${filePath}`)
    return true
  } catch (error) {
    console.error(
      `Error adding reading activity to ${filePath}:`,
      error.message,
    )
    return false
  }
}

/**
 * Main function
 */
async function main() {
  console.log("🔍 Finding lessons without reading activities...")

  // Find all lesson files that don't contain readingActivity
  const findCommand = `find data -name "lesson*.ts" -exec grep -L "readingActivity" {} \\;`

  let lessonFiles
  try {
    lessonFiles = execSync(findCommand, { encoding: "utf8" })
      .trim()
      .split("\n")
      .filter(Boolean)
  } catch (error) {
    console.error("Error finding lesson files:", error)
    return
  }

  console.log(
    `📝 Found ${lessonFiles.length} lessons without reading activities`,
  )

  let succeeded = 0
  let failed = 0

  for (const filePath of lessonFiles) {
    console.log(`\n📖 Processing ${filePath}...`)

    const level = getLevel(filePath)
    const lessonData = parseLessonFile(filePath)

    if (!lessonData) {
      console.warn(`⚠️ Could not parse lesson data from ${filePath}`)
      failed++
      continue
    }

    console.log(`   Level: ${level.toUpperCase()}`)
    console.log(`   Title: ${lessonData.title}`)

    const success = addReadingActivity(filePath, level, lessonData)
    if (success) {
      succeeded++
    } else {
      failed++
    }
  }

  console.log(`\n📊 Summary:`)
  console.log(`✓ Successfully added reading activities: ${succeeded}`)
  console.log(`✗ Failed: ${failed}`)
}

// Run the script
main().catch((error) => {
  console.error("Fatal error:", error)
  process.exit(1)
})

export { addReadingActivity, readingContentGenerators }
