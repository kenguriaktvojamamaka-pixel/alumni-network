import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignUpPage from './pages/SignUpPage'
import RoleSelectionPage from './pages/RoleSelectionPage'
import AlumniOnboarding from './pages/AlumniOnboarding'
import StudentOnboarding from './pages/StudentOnboarding'
import DirectoryPage from './pages/DirectoryPage'
import ProtectedRoute from './components/ProtectedRoute'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import AuthCallback from './pages/AuthCallback'
import ProfilePage from './pages/ProfilePage'
import SwipePage from './pages/SwipePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/auth/confirm" element={<AuthCallback />} />
        
        {/* Protected routes - require login */}
        <Route path="/role-selection" element={
          <ProtectedRoute>
            <RoleSelectionPage />
          </ProtectedRoute>
        } />
        <Route path="/onboarding/alumni" element={
          <ProtectedRoute>
            <AlumniOnboarding />
          </ProtectedRoute>
        } />
        <Route path="/onboarding/student" element={
          <ProtectedRoute>
            <StudentOnboarding />
          </ProtectedRoute>
        } />
        <Route path="/directory" element={
          <ProtectedRoute>
            <DirectoryPage />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
  <ProtectedRoute>
    <ProfilePage />
  </ProtectedRoute>
} />

<Route path="/swipe" element={
  <ProtectedRoute>
    <SwipePage />
  </ProtectedRoute>
} />
      </Routes>
    </BrowserRouter>
  )
}

export default App