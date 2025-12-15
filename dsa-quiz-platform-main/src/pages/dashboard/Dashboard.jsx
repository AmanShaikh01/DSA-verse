import { Routes, Route } from 'react-router-dom'
import Navbar from '../../components/common/Navbar'
import Sidebar from '../../components/common/Sidebar'
import Leaderboard from './Leaderboard'
import DSA from './DSA'
import Quiz from './Quiz'
import Settings from './Settings'

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="flex h-[calc(100vh-4rem)]">
        <Sidebar />
        <main className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route index element={<Leaderboard />} />
            <Route path="dsa" element={<DSA />} />
            <Route path="quiz" element={<Quiz />} />
            <Route path="settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default Dashboard