import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import SwipeCard from '../components/SwipeCard'
import { supabase } from '../supabaseClient'

function SwipePage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState(null)
  const [userType, setUserType] = useState(null)
  const [profiles, setProfiles] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showMatch, setShowMatch] = useState(false)
  const [matchedProfile, setMatchedProfile] = useState(null)

  useEffect(() => {
    loadProfiles()
  }, [])

  const loadProfiles = async () => {
    try {
      setLoading(true)
      
      // Get current user
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        navigate('/login')
        return
      }
      setCurrentUser(user)

      // Check if user is alumni or student
      const { data: alumniProfile } = await supabase
        .from('alumni')
        .select('*')
        .eq('user_id', user.id)
        .single()

      const { data: studentProfile } = await supabase
        .from('students')
        .select('*')
        .eq('user_id', user.id)
        .single()

      let type = null
      if (alumniProfile) type = 'alumni'
      if (studentProfile) type = 'student'

      setUserType(type)

      // Get already swiped profiles
      const { data: swipedData } = await supabase
        .from('swipes')
        .select('swiped_id')
        .eq('swiper_id', user.id)

      const swipedIds = swipedData?.map(s => s.swiped_id) || []

      // Fetch potential matches based on user type
      let potentialMatches = []

      if (type === 'student') {
        // Students see alumni
        const { data: alumniData } = await supabase
          .from('alumni')
          .select('*')
          .neq('user_id', user.id)

        if (alumniData) {
          // Filter based on student's interests
          potentialMatches = alumniData
            .filter(alumni => !swipedIds.includes(alumni.user_id))
            .map(alumni => ({
              ...alumni,
              profileType: 'alumni',
              id: alumni.user_id
            }))

          // Simple matching: prioritize alumni in desired field/industry
          if (studentProfile.desired_field) {
            potentialMatches.sort((a, b) => {
              const aMatch = a.current_industry?.toLowerCase().includes(studentProfile.desired_field.toLowerCase()) ||
                            a.education?.some(edu => edu.major.toLowerCase().includes(studentProfile.desired_field.toLowerCase()))
              const bMatch = b.current_industry?.toLowerCase().includes(studentProfile.desired_field.toLowerCase()) ||
                            b.education?.some(edu => edu.major.toLowerCase().includes(studentProfile.desired_field.toLowerCase()))
              return bMatch - aMatch
            })
          }
        }
      } else if (type === 'alumni') {
        // Alumni see students
        const { data: studentData } = await supabase
          .from('students')
          .select('*')
          .neq('user_id', user.id)

        if (studentData) {
          potentialMatches = studentData
            .filter(student => !swipedIds.includes(student.user_id))
            .map(student => ({
              ...student,
              profileType: 'student',
              id: student.user_id
            }))

          // Simple matching: prioritize students interested in alumni's industry
          if (alumniProfile.current_industry) {
            potentialMatches.sort((a, b) => {
              const aMatch = a.desired_field?.toLowerCase().includes(alumniProfile.current_industry.toLowerCase())
              const bMatch = b.desired_field?.toLowerCase().includes(alumniProfile.current_industry.toLowerCase())
              return bMatch - aMatch
            })
          }
        }
      }

      setProfiles(potentialMatches)
    } catch (error) {
      console.error('Error loading profiles:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSwipe = async (direction) => {
    const currentProfile = profiles[currentIndex]
    if (!currentProfile) return

    try {
      // Save swipe
      const { error: swipeError } = await supabase
        .from('swipes')
        .insert({
          swiper_id: currentUser.id,
          swiped_id: currentProfile.id,
          swiper_type: userType,
          swiped_type: currentProfile.profileType,
          direction: direction
        })

      if (swipeError) {
        console.error('Error saving swipe:', swipeError)
      }

      // If swiped right, check for match
      if (direction === 'right') {
        const { data: reciprocalSwipe } = await supabase
          .from('swipes')
          .select('*')
          .eq('swiper_id', currentProfile.id)
          .eq('swiped_id', currentUser.id)
          .eq('direction', 'right')
          .single()

        if (reciprocalSwipe) {
          // It's a match!
          const { error: matchError } = await supabase
            .from('matches')
            .insert({
              user1_id: currentUser.id,
              user2_id: currentProfile.id,
              user1_type: userType,
              user2_type: currentProfile.profileType
            })

          if (!matchError) {
            setMatchedProfile(currentProfile)
            setShowMatch(true)
          }
        }
      }

      // Move to next profile
      setCurrentIndex(currentIndex + 1)

    } catch (error) {
      console.error('Error handling swipe:', error)
    }
  }

  const closeMatchModal = () => {
    setShowMatch(false)
    setMatchedProfile(null)
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-4xl mb-4">⏳</div>
            <p className="text-xl text-gray-600">Loading profiles...</p>
          </div>
        </div>
      </Layout>
    )
  }

  const currentProfile = profiles[currentIndex]

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center text-blue-600">
          Discover {userType === 'student' ? 'Alumni' : 'Students'}
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Swipe right to connect, left to pass
        </p>

        {/* Swipe Cards */}
        <div className="relative h-[600px] flex items-center justify-center">
          {currentProfile ? (
            <SwipeCard
              key={currentProfile.id}
              profile={currentProfile}
              userType={currentProfile.profileType}
              onSwipe={handleSwipe}
            />
          ) : (
            <div className="text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                You've seen everyone!
              </h2>
              <p className="text-gray-600 mb-6">
                Check back later for new profiles
              </p>
              <button
                onClick={() => navigate('/directory')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                Browse Directory
              </button>
            </div>
          )}
        </div>

        {/* Match Modal */}
        {showMatch && matchedProfile && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                It's a Match!
              </h2>
              <p className="text-gray-600 mb-6">
                You and {matchedProfile.name} both want to connect!
              </p>
              
              <div className="flex gap-4">
                <button
                  onClick={closeMatchModal}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300"
                >
                  Keep Swiping
                </button>
                <button
                  onClick={() => navigate('/messages')}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default SwipePage