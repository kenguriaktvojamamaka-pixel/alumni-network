import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useState, useEffect } from 'react'

function RoleSelectionPage() {
  const navigate = useNavigate()
  const [userEmail, setUserEmail] = useState('')

  // Allowed student domains
  const ALLOWED_STUDENT_DOMAINS = [
    '@student.leaf.academy'
  ]

  useEffect(() => {
    // Get current user's email
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserEmail(user.email)
      }
    }
    getUser()
  }, [])

  const selectRole = (role) => {
    console.log('Selected role:', role)
    
    // Check if student and email is allowed
    if (role === 'student') {
      const isAllowed = ALLOWED_STUDENT_DOMAINS.some(domain => 
        userEmail.toLowerCase().endsWith(domain.toLowerCase())
      )
      
      if (!isAllowed) {
        alert(`❌ Student accounts require a university email address.\n\nAllowed domains:\n${ALLOWED_STUDENT_DOMAINS.join('\n')}\n\nYour email: ${userEmail}`)
        return
      }
    }

    if (role === 'alumni') {
      navigate('/onboarding/alumni')
    } else if (role === 'student') {
      navigate('/onboarding/student')
    }
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-grey-500 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <h1 className="text-5xl font-bold text-white text-center mb-4">
          I am a...
        </h1>
        <p className="text-xl text-white text-center mb-12">
          Choose your role to customize your experience
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div 
            onClick={() => selectRole('alumni')}
            className="bg-white rounded-2xl p-8 cursor-pointer hover:shadow-2xl transition-all hover:scale-105"
          >
            <div className="text-6xl mb-4 text-center">🚀</div>
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
              Alumni
            </h2>
            <p className="text-gray-600 text-center mb-6">
              I've graduated and want to mentor students, share job opportunities, and give back to the community
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Offer mentorship</li>
              <li>✓ Share job opportunities</li>
              <li>✓ Give career advice</li>
              <li>✓ Network with peers</li>
            </ul>
            <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Continue as Alumni
            </button>
          </div>
          
          <div 
            onClick={() => selectRole('student')}
            className="bg-white rounded-2xl p-8 cursor-pointer hover:shadow-2xl transition-all hover:scale-105"
          >
            <div className="text-6xl mb-4 text-center">🎓</div>
            <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
              Student
            </h2>
            <p className="text-gray-600 text-center mb-6">
              I'm a student looking for mentorship, career guidance, and job opportunities
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Find mentors</li>
              <li>✓ Get career advice</li>
              <li>✓ Discover job opportunities</li>
              <li>✓ Build your network</li>
            </ul>
            
            {/* Show email requirement */}
            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-xs text-yellow-800 font-semibold">
                📧 Requires LEAF student email
              </p>
              <p className="text-xs text-yellow-700 mt-1">
                {ALLOWED_STUDENT_DOMAINS.join(', ')}
              </p>
            </div>
            
            <button className="w-full mt-6 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition">
              Continue as Student
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoleSelectionPage