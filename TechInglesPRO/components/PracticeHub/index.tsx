import React from "react"

const PracticeHub: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Practice Hub</h2>
      <p className="text-gray-400">
        Practice various aspects of technical English and communication.
      </p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-white">
            Speaking Practice
          </h3>
          <p className="text-gray-400 text-sm">
            Practice pronunciation and fluency
          </p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-white">
            Vocabulary Building
          </h3>
          <p className="text-gray-400 text-sm">
            Expand your technical vocabulary
          </p>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-white">Writing Skills</h3>
          <p className="text-gray-400 text-sm">Improve technical writing</p>
        </div>
      </div>
    </div>
  )
}

export default PracticeHub
