import { DashboardProvider } from './context/DashboardContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LeftSidebar } from './components/LeftSidebar'
import { MainContent } from './components/MainContent'
import { RightSidebar } from './components/RightSidebar'
import { TopBar } from './components/TopBar'
import { UpgradeDialog } from './components/UpgradeDialog'
import { LoginForm } from './components/LoginForm'
import { ThemeProvider } from './context/ThemeContext'
import './styles/dashboard.css'
import './styles/auth.css'

function DashboardApp() {
  return (
    <DashboardProvider>
      <div className="dashboard-shell bg-nova-bg">
        <LeftSidebar />
        <TopBar />
        <MainContent />
        <RightSidebar />
      </div>
      <UpgradeDialog />
    </DashboardProvider>
  )
}

function AuthGate() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <div className="auth-shell">Checking session...</div>
  }
  if (!isAuthenticated) {
    return <LoginForm />
  }
  return <DashboardApp />
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AuthGate />
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
