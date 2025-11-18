import React from "react"

const ProgressDashboard: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Progress Dashboard</h2>
      <p className="text-gray-400 mb-6">
        Track your learning progress and achievements.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-4">
            Learning Progress
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-300">A1 Level</span>
              <span className="text-green-400">Completed</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">A2 Level</span>
              <span className="text-blue-400">In Progress</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">B1 Level</span>
              <span className="text-gray-500">Not Started</span>
            </div>
          </div>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-4">
            Achievements
          </h3>
          <div className="space-y-2">
            <div className="flex items-center text-yellow-400">
              🏆 Completed first lesson
            </div>
            <div className="flex items-center text-yellow-400">
              🎯 Perfect speaking assessment
            </div>
            <div className="flex items-center text-gray-500">
              📚 Read 10 technical articles
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressDashboard
