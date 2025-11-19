import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Lesson,
  DetailItem,
  Collocation,
  LexicalFamilyMember,
} from "../../types"

interface VocabularySectionProps {
  lesson: Lesson
}

interface VocabularyCategory {
  items: DetailItem[] | undefined
  title: string
  icon: string
  color: string
  description: string
}

interface VocabularyItemCardProps {
  item: DetailItem
  delay: number
}

const VocabularyItemCard: React.FC<VocabularyItemCardProps> = ({
  item,
  delay,
}) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.2 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-gray-900/40 rounded-lg p-4 border border-gray-700/30
                 hover:border-blue-500/50 transition-all duration-200
                 hover:shadow-lg hover:shadow-blue-500/10"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-semibold text-blue-300 text-sm">{item.item}</h4>
            {item.pronunciation && (
              <span className="text-xs text-gray-500 font-mono">
                {item.pronunciation}
              </span>
            )}
          </div>

          <p className="text-gray-400 text-sm mt-1 leading-relaxed">
            {item.explanation}
          </p>

          <motion.p
            initial={{ opacity: 0.7 }}
            animate={{ opacity: isHovered ? 1 : 0.7 }}
            className="text-gray-300 text-sm italic mt-2"
          >
            "{item.example}"
          </motion.p>
        </div>

        <motion.div
          animate={{ rotate: isHovered ? 5 : 0 }}
          className="text-gray-600"
        >
          💡
        </motion.div>
      </div>
    </motion.div>
  )
}

interface VocabularyCategoryCardProps {
  category: VocabularyCategory
  index: number
}

const VocabularyCategoryCard: React.FC<VocabularyCategoryCardProps> = ({
  category,
  index,
}) => {
  const [isExpanded, setIsExpanded] = useState(index === 0)

  if (!category.items?.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`bg-gradient-to-br from-gray-800/50 to-gray-900/30
                  backdrop-blur-sm rounded-xl border border-gray-700/50
                  overflow-hidden hover:border-${category.color}-500/50
                  transition-all duration-300`}
    >
      {/* Header con toggle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 text-left group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full bg-${category.color}-500/20
                            flex items-center justify-center text-xl
                            group-hover:bg-${category.color}-500/30 transition-colors`}
            >
              {category.icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                {category.title}
              </h3>
              <p className="text-sm text-gray-400">{category.description}</p>
            </div>
          </div>

          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            className="text-gray-400"
          >
            ▼
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              <div className="grid gap-4 md:grid-cols-2">
                {category.items.map((item, itemIndex) => (
                  <VocabularyItemCard
                    key={item.item}
                    item={item}
                    delay={itemIndex * 0.05}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

interface CollocationsDisplayProps {
  items: Collocation[]
}

const CollocationsDisplay: React.FC<CollocationsDisplayProps> = ({ items }) => {
  if (!items?.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-green-900/20 to-green-800/10
                  backdrop-blur-sm rounded-xl border border-green-700/30 p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
          🔗
        </span>
        Collocations
      </h3>
      <div className="grid gap-3">
        {items.map((collocation, index) => (
          <motion.div
            key={collocation.collocation}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-gray-900/30 rounded-lg p-4 border border-gray-700/20"
          >
            <p className="font-medium text-green-300 mb-2">
              {collocation.collocation}
            </p>
            <p className="text-gray-300 text-sm italic">
              "{collocation.example}"
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

interface LexicalFamiliesDisplayProps {
  items: LexicalFamilyMember[]
}

const LexicalFamiliesDisplay: React.FC<LexicalFamiliesDisplayProps> = ({
  items,
}) => {
  if (!items?.length) return null

  const families = items.reduce(
    (acc, item) => {
      if (!acc[item.type]) acc[item.type] = []
      acc[item.type].push(item)
      return acc
    },
    {} as Record<string, LexicalFamilyMember[]>,
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-purple-900/20 to-purple-800/10
                  backdrop-blur-sm rounded-xl border border-purple-700/30 p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
          🧩
        </span>
        Lexical Families
      </h3>
      <div className="space-y-4">
        {Object.entries(families).map(([type, familyItems], familyIndex) => (
          <motion.div
            key={type}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: familyIndex * 0.1 }}
          >
            <h4 className="text-sm font-medium text-purple-300 uppercase tracking-wide mb-3">
              {type}s
            </h4>
            <div className="grid gap-2 md:grid-cols-3">
              {familyItems.map((item, itemIndex) => (
                <motion.div
                  key={item.form}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: familyIndex * 0.1 + itemIndex * 0.05 }}
                  className="bg-gray-900/30 rounded-lg p-3 text-center border border-gray-700/20"
                >
                  <p className="font-medium text-white">{item.form}</p>
                  <p className="text-gray-400 text-xs mt-1">{item.example}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export const VocabularySection: React.FC<VocabularySectionProps> = ({
  lesson,
}) => {
  const vocabularyCategories: VocabularyCategory[] = [
    {
      items: lesson.vocabulary,
      title: "Key Vocabulary",
      icon: "📚",
      color: "blue",
      description: "Essential terms and concepts",
    },
    {
      items: lesson.phrasalVerbs,
      title: "Phrasal Verbs",
      icon: "🔗",
      color: "green",
      description: "Multi-word action verbs",
    },
    {
      items: lesson.compoundWords,
      title: "Compound Words",
      icon: "🏗️",
      color: "purple",
      description: "Words combined for specific meaning",
    },
  ].filter((cat) => cat.items && cat.items.length > 0)

  if (
    vocabularyCategories.length === 0 &&
    !lesson.collocations?.length &&
    !lesson.lexicalFamilies?.length
  ) {
    return null
  }

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="border-b border-gray-700/50 pb-4">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
          <span
            className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500
                          flex items-center justify-center text-white font-bold"
          >
            V
          </span>
          Vocabulary & Phrases
        </h2>
        <p className="text-gray-400 leading-relaxed">
          Master the essential terms and expressions that power technical
          communication. Each category is carefully curated to help you speak
          and write like a native tech professional.
        </p>
      </div>

      {/* Categories grid */}
      <div className="grid gap-6">
        {vocabularyCategories.map((category, index) => (
          <VocabularyCategoryCard
            key={category.title}
            category={category}
            index={index}
          />
        ))}
      </div>

      {/* Additional sections */}
      {lesson.collocations && (
        <CollocationsDisplay items={lesson.collocations} />
      )}

      {lesson.lexicalFamilies && (
        <LexicalFamiliesDisplay items={lesson.lexicalFamilies} />
      )}
    </div>
  )
}
