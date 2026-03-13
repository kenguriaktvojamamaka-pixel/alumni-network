import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { supabase } from '../supabaseClient'

function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [hasProfile, setHasProfile] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      if (user) {
        // Check if user has completed onboarding (has a profile)
        const { data: alumniProfile } = await supabase
          .from('alumni')
          .select('id')
          .eq('user_id', user.id)
          .single()

        const { data: studentProfile } = await supabase
          .from('students')
          .select('id')
          .eq('user_id', user.id)
          .single()

        setHasProfile(!!(alumniProfile || studentProfile))
      }

      setLoading(false)
    }

    checkUser()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    )
  }

  // Not logged in - redirect to signup
  if (!user) {
    return <Navigate to="/signup" />
  }

  // Logged in but no profile - only allow role-selection and onboarding pages
  const allowedWithoutProfile = ['/role-selection', '/onboarding/alumni', '/onboarding/student']
  const isOnboardingPage = allowedWithoutProfile.some(path => location.pathname.startsWith(path))

  if (!hasProfile && !isOnboardingPage) {
    return <Navigate to="/role-selection" />
  }

  // User is authenticated and has profile (or is on onboarding page)
  return children
}

export default ProtectedRoute