import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from './hooks/useAuth'
import { useTheme } from './hooks/useTheme'
import AuthPage from './pages/auth/AuthPage'
import Dashboard from './pages/dashboard/Dashboard'
import ProtectedRoute from './components/common/ProtectedRoute'
import NotFound from './pages/NotFound'

function App() {
  const { user, loading } = useAuth()
  const { theme } = useTheme()

  useEffect(() => {
    const preventAll = (e) => e.preventDefault();

    document.addEventListener("contextmenu", preventAll);

    document.addEventListener("selectstart", preventAll);

    document.addEventListener("copy", preventAll);
    document.addEventListener("paste", preventAll);
    document.addEventListener("cut", preventAll);

    document.addEventListener("keydown", (e) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        ["a", "c", "v", "x", "u", "s", "p"].includes(e.key.toLowerCase())
      ) {
        e.preventDefault();
      }
      if (e.shiftKey && e.key.toLowerCase() === "insert") {
        e.preventDefault();
      }
    });

    return () => {
      document.removeEventListener("contextmenu", preventAll);
      document.removeEventListener("selectstart", preventAll);
      document.removeEventListener("copy", preventAll);
      document.removeEventListener("paste", preventAll);
      document.removeEventListener("cut", preventAll);
      document.removeEventListener("keydown", preventAll);
    };
  }, []);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'dark' : ''}`}>
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 dark:border-blue-400"></div>
      </div>
    )
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <Router>
        <Routes>
          <Route 
            path="/auth" 
            element={user ? <Navigate to="/dashboard" /> : <AuthPage />} 
          />
          <Route 
            path="/dashboard/*" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/" 
            element={<Navigate to={user ? "/dashboard" : "/auth"} />} 
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App