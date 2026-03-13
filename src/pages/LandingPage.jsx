import { useNavigate } from 'react-router-dom'

function LandingPage() {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-6xl font-bold text-white mb-4">
          Alumni Network
        </h1>
        <p className="text-2xl text-white mb-12">
          Connect with mentors, find opportunities, build your future
        </p>
        
        <div className="bg-white rounded-2xl shadow-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Get Started
          </h2>
          
          <div className="space-y-4">
            <button 
              onClick={() => navigate('/login')}
              className="w-full bg-blue-600 text-white py-4 rounded-lg text-xl font-semibold hover:bg-blue-700 transition"
            >
              Login
            </button>
            
            <button 
              onClick={() => navigate('/signup')}
              className="w-full bg-white text-blue-600 py-4 rounded-lg text-xl font-semibold border-2 border-blue-600 hover:bg-blue-50 transition"
            >
              Sign Up
            </button>
          </div>
          
          <p className="text-gray-600 mt-8">
            Join thousands of alumni and students connecting for mentorship and career growth
          </p>
        </div>
      </div>
    </div>
  )
}

export default LandingPage