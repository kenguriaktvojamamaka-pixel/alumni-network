import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../supabaseClient'

function AuthCallback() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const handleEmailConfirmation = async () => {
      const token_hash = searchParams.get('token_hash')
      const type = searchParams.get('type')
      const next = searchParams.get('next') || '/role-selection'

      if (token_hash && type) {
        const { error } = await supabase.auth.verifyOtp({
          token_hash,
          type: 'signup'
        })

        if (error) {
          console.error('Error confirming email:', error)
          alert('Error confirming email. Please try again.')
          navigate('/login')
          return
        }

        // Email confirmed! Redirect to next page
        navigate(next)
      } else {
        navigate('/login')
      }
    }

    handleEmailConfirmation()
  }, [navigate, searchParams])

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">✉️</div>
        <p className="text-xl text-gray-600">Confirming your email...</p>
      </div>
    </div>
  )
}

export default AuthCallback