import { NavLink } from 'react-router-dom'
import { Trophy, Code, Brain, Settings } from 'lucide-react'

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: Trophy, label: 'Leaderboard' },
    { path: '/dashboard/dsa', icon: Code, label: 'DSA' },
    { path: '/dashboard/quiz', icon: Brain, label: 'Quiz' },
    { path: '/dashboard/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <div className="w-64 bg-white dark:bg-gray-800 h-full shadow-sm border-r border-gray-200 dark:border-gray-700">
      <nav className="mt-8">
        <div className="px-4 space-y-2">
          {menuItems.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                }`
              }
            >
              <Icon className="mr-3 h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}

export default Sidebar;