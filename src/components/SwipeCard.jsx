import { useState } from 'react'

function SwipeCard({ profile, onSwipe, userType }) {
  const [exitX, setExitX] = useState(0)
  const [exitOpacity, setExitOpacity] = useState(1)

  const handleSwipe = (direction) => {
    setExitX(direction === 'right' ? 1000 : -1000)
    setExitOpacity(0)
    setTimeout(() => {
      onSwipe(direction)
    }, 300)
  }

  // Determine what to display based on profile type
  const isAlumni = userType === 'alumni'
  const displayInfo = isAlumni 
    ? {
        title: profile.currentOccupation || 'No occupation listed',
        subtitle: profile.currentIndustry || '',
        details: profile.education?.[0] ? `${profile.education[0].university}` : ''
      }
    : {
        title: profile.desiredOccupation || 'Student',
        subtitle: `Interested in: ${profile.desiredField || 'Various fields'}`,
        details: `Target: ${profile.desiredUniversity || 'TBD'}`
      }

  return (
    <div
      className="absolute w-full max-w-sm"
      style={{
        transform: `translateX(${exitX}px)`,
        opacity: exitOpacity,
        transition: 'all 0.3s ease-out'
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Photo */}
        <div className="h-96 bg-gradient-to-br from-blue-500 to-purple-500 relative">
          {profile.photo ? (
            <img 
              src={profile.photo} 
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white text-8xl">
              👤
            </div>
          )}
          
          {/* Name overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h2 className="text-3xl font-bold text-white">{profile.name}</h2>
            <p className="text-white/90">{profile.location}</p>
          </div>
        </div>

        {/* Info */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{displayInfo.title}</h3>
            <p className="text-gray-600">{displayInfo.subtitle}</p>
            <p className="text-sm text-gray-500 mt-1">{displayInfo.details}</p>
          </div>

          {profile.bio && (
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">About</h4>
              <p className="text-gray-600 text-sm line-clamp-3">{profile.bio}</p>
            </div>
          )}

          {/* Swipe Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={() => handleSwipe('left')}
              className="flex-1 bg-red-100 text-red-600 py-4 rounded-xl font-bold text-lg hover:bg-red-200 transition"
            >
              ✕ Pass
            </button>
            <button
              onClick={() => handleSwipe('right')}
              className="flex-1 bg-green-100 text-green-600 py-4 rounded-xl font-bold text-lg hover:bg-green-200 transition"
            >
              ✓ Connect
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SwipeCard