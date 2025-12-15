import { useTheme } from '../../hooks/useTheme'
import ThemeToggle from '../common/ThemeToggle'

const AuthLayout = ({ children, fullWidth = false }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className={fullWidth ? "w-full" : "sm:mx-auto sm:w-full sm:max-w-md"}>
        {children}
      </div>
    </div>
  )
}

export default AuthLayout