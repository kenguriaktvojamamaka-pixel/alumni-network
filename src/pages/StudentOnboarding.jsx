import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import PhotoUpload from '../components/PhotoUpload'

const ALLOWED_STUDENT_DOMAINS = [
  '@student.leaf.academy'
  
  // Add your allowed university domains here
]
function StudentOnboarding() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    photo: '',
    graduationYear: '',
    desiredLocation: '',
    desiredCountry: '',
    desiredUniversity: '',
    desiredField: '',
    desiredMajor: '',
    desiredOccupation: '',
    bio: '',
    linkedin: ''  
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

const handleSubmit = async () => {
  console.log('Student profile data:', formData)
  
  try {
    // Get the current authenticated user
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    if (userError || !user) {
      alert('You must be logged in to complete onboarding')
      navigate('/login')
      return
    }

    // CHECK EMAIL DOMAIN - NEW CODE
    const userEmail = user.email.toLowerCase()
    const isAllowedDomain = ALLOWED_STUDENT_DOMAINS.some(domain => 
      userEmail.endsWith(domain.toLowerCase())
    )

    if (!isAllowedDomain) {
      alert(`❌ Student accounts require a LEAF student email address. Allowed domains: ${ALLOWED_STUDENT_DOMAINS.join(', ')}`)
      navigate('/role-selection')
      return
    }

    // Check if user already has a profile
    const { data: existingProfile } = await supabase
      .from('students')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (existingProfile) {
      alert('You already have a student profile! Redirecting to directory...')
      window.location.href = '/directory'
      return
    }


    // Insert data into Supabase with user_id
    const { data, error } = await supabase
      .from('students')
      .insert([
        {
          user_id: user.id,  // Link to authenticated user
          name: formData.name,
          email: formData.email,
          photo: formData.photo || `https://ui-avatars.com/api/?name=${formData.name}&size=200&background=a855f7&color=fff`,
          graduation_year: parseInt(formData.graduationYear),
          desired_location: formData.desiredLocation,
          desired_country: formData.desiredCountry,
          desired_university: formData.desiredUniversity,
          desired_field: formData.desiredField,
          desired_major: formData.desiredMajor,
          desired_occupation: formData.desiredOccupation,
          bio: formData.bio || null,  // ADD || null
      linkedin: formData.linkedin || null  // ADD THIS LINE
        }
      ])
      .select()

    if (error) {
      console.error('Error saving student:', error)
      alert('Error saving profile. Please try again.')
      return
    }

    console.log('Successfully saved:', data)
alert('Profile created successfully! 🎉')

// Force reload to refresh authentication state
window.location.href = '/directory'
  } catch (error) {
    console.error('Error:', error)
    alert('Something went wrong. Please try again.')
  }
}

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-purple-600">🚀 Student Profile Setup</h1>
          <p className="text-gray-600 mt-2">Find mentors and opportunities to achieve your goals</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`flex-1 h-2 mx-1 rounded ${
                  step <= currentStep ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-gray-600">Step {currentStep} of 3</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          
          {/* STEP 1: Basic Info */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-purple-600">Basic Information</h2>
              <p className="text-gray-600 mb-6">Let's get to know you</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Jane Smith"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="jane.smith@university.edu"
                    required
                  />
                </div>
                

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Profile Photo URL</label>
                  <input
                    type="url"
                    name="photo"
                    value={formData.photo}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://example.com/photo.jpg"
                  />
                  <p className="text-sm text-gray-500 mt-1">Optional: Leave blank for default avatar</p>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Expected Graduation Year *</label>
                  <input
                    type="number"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="2026"
                    min="2024"
                    max="2035"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Goals & Preferences */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-purple-600">Your Goals</h2>
              <p className="text-gray-600 mb-6">Tell us what you're aiming for</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Desired Location *</label>
                  <input
                    type="text"
                    name="desiredLocation"
                    value={formData.desiredLocation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="New York, NY"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Desired Country *</label>
                  <input
                    type="text"
                    name="desiredCountry"
                    value={formData.desiredCountry}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="USA"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Desired University *</label>
                  <input
                    type="text"
                    name="desiredUniversity"
                    value={formData.desiredUniversity}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="MIT"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Desired Field *</label>
                  <input
                    type="text"
                    name="desiredField"
                    value={formData.desiredField}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Technology"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Desired Major *</label>
                  <input
                    type="text"
                    name="desiredMajor"
                    value={formData.desiredMajor}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Computer Science"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Desired Occupation *</label>
                  <input
                    type="text"
                    name="desiredOccupation"
                    value={formData.desiredOccupation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Software Engineer"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Bio */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-purple-600">Tell Us About Yourself</h2>
              <p className="text-gray-600 mb-6">Share your story and aspirations</p>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Bio </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Tell us about yourself, your interests, what you're passionate about, and what you hope to achieve..."
                  rows="6"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">LinkedIn Profile URL</label>
                <input
                  type="url"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="https://linkedin.com/in/yourname"
                />
                <p className="text-sm text-gray-500 mt-1">Optional</p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-lg font-semibold ${
                currentStep === 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
              }`}
            >
              ← Previous
            </button>

            {currentStep < 3 ? (
              <button
                onClick={nextStep}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700"
              >
                Complete Profile ✓
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentOnboarding