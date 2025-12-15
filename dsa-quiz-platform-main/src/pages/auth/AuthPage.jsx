import { useState } from 'react'
import Login from '../../components/auth/Login'
import Signup from '../../components/auth/Signup'
import AuthLayout from '../../components/auth/AuthLayout'

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <AuthLayout fullWidth={true}>
      {/* Mobile View */}
      <div className="block md:hidden w-full max-w-md mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            DSA Quiz Platform
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Master Data Structures & Algorithms
          </p>
        </div>

        {isLogin ? <Login /> : <Signup />}

        <div className="text-center mt-6">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>

      {/* Desktop/Tablet View */}
      <div className="hidden md:block px-4">
        <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-6xl h-[500px] lg:h-[600px] overflow-hidden mx-auto">
          
          {/* Sliding Background Panel */}
          <div 
            className={`absolute top-0 w-1/2 h-full transition-transform duration-700 ease-in-out z-10 ${
              isLogin ? 'transform translate-x-full' : 'transform translate-x-0'
            }`}
          >
            <div className="h-full bg-gradient-to-br from-orange-400 to-red-500 flex flex-col items-center justify-center text-white p-8 lg:p-12 xl:p-16 2xl:p-20">
              {isLogin ? (
                <>
                  <h2 className="text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-6">Hello! Welcome!</h2>
                  <p className="text-center mb-6 opacity-90 text-base lg:text-lg xl:text-xl">DSA Quiz Platform</p>
                  <p className="text-center mb-10 opacity-90 text-sm lg:text-base xl:text-lg max-w-sm lg:max-w-md">Enter your details to start your DSA journey and master algorithms!</p>
                  <button 
                    onClick={() => setIsLogin(false)}
                    className="border-2 border-white text-white px-8 py-3 lg:px-12 lg:py-4 xl:px-16 xl:py-5 rounded-full hover:bg-white hover:text-orange-500 transition-all duration-300 text-base lg:text-lg xl:text-xl font-semibold"
                  >
                    SIGN UP
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-6">Welcome Back!</h2>
                  <p className="text-center mb-6 opacity-90 text-base lg:text-lg xl:text-xl">Master Data Structures & Algorithms</p>
                  <p className="text-center mb-10 opacity-90 text-sm lg:text-base xl:text-lg max-w-sm lg:max-w-md">Use your personal info to login and continue your learning journey!</p>
                  <button 
                    onClick={() => setIsLogin(true)}
                    className="border-2 border-white text-white px-8 py-3 lg:px-12 lg:py-4 xl:px-16 xl:py-5 rounded-full hover:bg-white hover:text-orange-500 transition-all duration-300 text-base lg:text-lg xl:text-xl font-semibold"
                  >
                    SIGN IN
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Login Form */}
          <div className={`absolute top-0 left-0 w-1/2 h-full flex flex-col justify-center p-8 lg:p-12 xl:p-16 2xl:p-20 transition-opacity duration-700 ${
            isLogin ? 'opacity-100 z-20' : 'opacity-0 z-0'
          }`}>
            <div className="max-w-sm lg:max-w-md xl:max-w-lg mx-auto w-full">
              <Login />
            </div>
          </div>

          {/* Signup Form */}
          <div className={`absolute top-0 right-0 w-1/2 h-full flex flex-col justify-center p-8 lg:p-12 xl:p-16 2xl:p-20 transition-opacity duration-700 ${
            !isLogin ? 'opacity-100 z-20' : 'opacity-0 z-0'
          }`}>
            <div className="max-w-sm lg:max-w-md xl:max-w-lg mx-auto w-full">
              <Signup />
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}

export default AuthPage