import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient' 
import PhotoUpload from '../components/PhotoUpload'

function AlumniOnboarding() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    photo: '',
    graduationYear: '',
    location: '',
    country: '',
    currentIndustry: '',
    currentOccupation: '',
    pastExperiences: [], // Array of {industry, occupation}
    education: [], // Array of {university, major, degreeLevel, graduationYear}
    bio: '',
    linkedin: ''
  })

  // Temporary state for adding new entries
  const [newPastExperience, setNewPastExperience] = useState({ industry: '', occupation: '' })
  const [newEducation, setNewEducation] = useState({ university: '', major: '', degreeLevel: '', graduationYear: '' })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Add past experience
  const addPastExperience = () => {
    if (newPastExperience.industry && newPastExperience.occupation) {
      setFormData({
        ...formData,
        pastExperiences: [...formData.pastExperiences, { ...newPastExperience }]
      })
      setNewPastExperience({ industry: '', occupation: '' })
    }
  }

  const removePastExperience = (index) => {
    setFormData({
      ...formData,
      pastExperiences: formData.pastExperiences.filter((_, i) => i !== index)
    })
  }

  // Add education
  const addEducation = () => {
    if (newEducation.university && newEducation.major && newEducation.degreeLevel && newEducation.graduationYear) {
      setFormData({
        ...formData,
        education: [...formData.education, { ...newEducation }]
      })
      setNewEducation({ university: '', major: '', degreeLevel: '', graduationYear: '' })
    }
  }

  const removeEducation = (index) => {
    setFormData({
      ...formData,
      education: formData.education.filter((_, i) => i !== index)
    })
  }

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

const handleSubmit = async () => {
  // Validate required fields
  if (!formData.name || !formData.email || !formData.graduationYear || 
    !formData.location || !formData.country || 
    formData.education.length === 0) {
  alert('Please fill in all required fields and add at least one education entry!')
  return
}

  console.log('Alumni profile data:', formData)
  
  try {
    // Get the current authenticated user
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    if (userError || !user) {
      alert('You must be logged in to complete onboarding')
      navigate('/login')
      return
    }

    // Insert data into Supabase with user_id
    const { data, error } = await supabase
      .from('alumni')
      .insert([
        {
          user_id: user.id,  // Link to authenticated user
          name: formData.name,
          email: formData.email,
          photo: formData.photo || `https://ui-avatars.com/api/?name=${formData.name}&size=200&background=6366f1&color=fff`,
          graduation_year: parseInt(formData.graduationYear),
          location: formData.location,
          country: formData.country,
          current_industry: formData.currentIndustry || null,
          current_occupation: formData.currentOccupation || null,
          past_experiences: formData.pastExperiences,
          education: formData.education,
          bio: formData.bio || null,  // ADD || null
      linkedin: formData.linkedin || null  // ADD THIS LINE
        }
      ])
      .select()

    if (error) {
      console.error('Error saving alumni:', error)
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

  const degreeLevels = ["Bachelor's", "Master's", "PhD", "Associate", "Certificate", "Other"]

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-blue-600">🎓 Alumni Profile Setup</h1>
          <p className="text-gray-600 mt-2">Share your experience and help students succeed</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {[1, 2, 3, 4, 5].map((step) => (
              <div
                key={step}
                className={`flex-1 h-2 mx-1 rounded ${
                  step <= currentStep ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-gray-600">Step {currentStep} of 5</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          
          {/* STEP 1: Basic Info */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-blue-600">Basic Information</h2>
              <p className="text-gray-600 mb-6">Let's start with your basic details</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email displayed for contacting*</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="john.doe@example.com"
                    required
                  />
                </div>
              <PhotoUpload 
                curren  tPhoto={formData.photo}
                onPhotoUpload={(url) => setFormData({...formData, photo: url})}
              />

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Graduation Year from LA*</label>
                  <input
                    type="number"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="2020"
                    min="1950"
                    max="2030"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Current Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="San Francisco, CA"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Country *</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="USA"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Current Position */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-blue-600">Current Position</h2>
              <p className="text-gray-600 mb-6">Tell us about your current job</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Current Industry *</label>
                  <input
                    type="text"
                    name="currentIndustry"
                    value={formData.currentIndustry}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Technology"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Current Occupation *</label>
                  <input
                    type="text"
                    name="currentOccupation"
                    value={formData.currentOccupation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Software Engineer at Google"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">Format: Job Title at Company Name</p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Past Experience */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-blue-600">Past Experience</h2>
              <p className="text-gray-600 mb-6">Add your previous work experience (optional)</p>

              {/* Display added experiences */}
              {formData.pastExperiences.length > 0 && (
                <div className="mb-6 space-y-3">
                  {formData.pastExperiences.map((exp, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">{exp.occupation}</p>
                        <p className="text-sm text-gray-600">Industry: {exp.industry}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removePastExperience(index)}
                        className="text-red-600 hover:text-red-800 font-bold"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add new experience */}
              <div className="space-y-4 bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700">Add Past Experience</h3>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Industry</label>
                  <input
                    type="text"
                    value={newPastExperience.industry}
                    onChange={(e) => setNewPastExperience({...newPastExperience, industry: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Finance"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Occupation</label>
                  <input
                    type="text"
                    value={newPastExperience.occupation}
                    onChange={(e) => setNewPastExperience({...newPastExperience, occupation: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Financial Analyst at JP Morgan"
                  />
                </div>

                <button
                  type="button"
                  onClick={addPastExperience}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
                >
                  + Add Experience
                </button>
              </div>

              <p className="text-sm text-gray-600 mt-4">
                Added {formData.pastExperiences.length} past experience(s)
              </p>
            </div>
          )}

          {/* STEP 4: Education */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-blue-600">Education</h2>
              <p className="text-gray-600 mb-6">Add your educational background (at least one required)</p>

              {/* Display added education */}
              {formData.education.length > 0 && (
                <div className="mb-6 space-y-3">
                  {formData.education.map((edu, index) => (
                    <div key={index} className="bg-green-50 p-4 rounded-lg flex justify-between items-start">
                      <div>
                        <p className="font-bold text-gray-800">{edu.university}</p>
                        <p className="text-gray-700">{edu.degreeLevel} in {edu.major}</p>
                        <p className="text-sm text-gray-600">Graduated: {edu.graduationYear}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeEducation(index)}
                        className="text-red-600 hover:text-red-800 font-bold"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Add new education */}
              <div className="space-y-4 bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700">Add Education</h3>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">University</label>
                  <input
                    type="text"
                    value={newEducation.university}
                    onChange={(e) => setNewEducation({...newEducation, university: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Stanford University"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Major</label>
                  <input
                    type="text"
                    value={newEducation.major}
                    onChange={(e) => setNewEducation({...newEducation, major: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Computer Science"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Degree Level</label>
                  <select
                    value={newEducation.degreeLevel}
                    onChange={(e) => setNewEducation({...newEducation, degreeLevel: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select degree level</option>
                    {degreeLevels.map((level) => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Graduation Year</label>
                  <input
                    type="number"
                    value={newEducation.graduationYear}
                    onChange={(e) => setNewEducation({...newEducation, graduationYear: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="2020"
                    min="1950"
                    max="2030"
                  />
                </div>

                <button
                  type="button"
                  onClick={addEducation}
                  className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700"
                >
                  + Add Education
                </button>
              </div>

              <p className="text-sm text-gray-600 mt-4">
                Added {formData.education.length} education entry/entries {formData.education.length === 0 && '(at least 1 required)'}
              </p>
            </div>
          )}

          {/* STEP 5: Bio */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-3xl font-bold mb-2 text-blue-600">Tell about your Story & Skills</h2>
              <p className="text-gray-600 mb-6">Write a short bio about yourself</p>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Bio </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell us about yourself, your interests, what you're passionate about, and how you can help students..."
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
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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

            {currentStep < 5 ? (
              <button
                onClick={nextStep}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={formData.education.length === 0}
                className={`px-6 py-3 rounded-lg font-semibold ${
                  formData.education.length === 0
                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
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

export default AlumniOnboarding