import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { supabase } from '../supabaseClient'
import PhotoUpload from '../components/PhotoUpload'

function ProfilePage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [userType, setUserType] = useState(null) // 'alumni' or 'student'
  const [profileId, setProfileId] = useState(null)
  
  // Alumni form data
  const [alumniData, setAlumniData] = useState({
    name: '',
    email: '',
    photo: '',
    graduationYear: '',
    location: '',
    country: '',
    currentIndustry: '',
    currentOccupation: '',
    pastExperiences: [],
    education: [],
    bio: '',
    linkedin: ''
  })

  // Student form data
  const [studentData, setStudentData] = useState({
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

  // Temporary state for adding new entries
  const [newPastExperience, setNewPastExperience] = useState({ industry: '', occupation: '' })
  const [newEducation, setNewEducation] = useState({ university: '', major: '', degreeLevel: '', graduationYear: '' })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        navigate('/login')
        return
      }

      // Check if user is alumni
      const { data: alumniProfile, error: alumniError } = await supabase
        .from('alumni')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (alumniProfile) {
        setUserType('alumni')
        setProfileId(alumniProfile.id)
        setAlumniData({
          name: alumniProfile.name,
          email: alumniProfile.email,
          photo: alumniProfile.photo || '',
          graduationYear: alumniProfile.graduation_year,
          location: alumniProfile.location,
          country: alumniProfile.country,
          currentIndustry: alumniProfile.current_industry || '',
          currentOccupation: alumniProfile.current_occupation || '',
          pastExperiences: alumniProfile.past_experiences || [],
          education: alumniProfile.education || [],
          bio: alumniProfile.bio || '',
          linkedin: alumniProfile.linkedin || ''

        })
        setLoading(false)
        return
      }

      // Check if user is student
      const { data: studentProfile, error: studentError } = await supabase
        .from('students')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (studentProfile) {
        setUserType('student')
        setProfileId(studentProfile.id)
        setStudentData({
          name: studentProfile.name,
          email: studentProfile.email,
          photo: studentProfile.photo || '',
          graduationYear: studentProfile.graduation_year,
          desiredLocation: studentProfile.desired_location,
          desiredCountry: studentProfile.desired_country,
          desiredUniversity: studentProfile.desired_university,
          desiredField: studentProfile.desired_field,
          desiredMajor: studentProfile.desired_major,
          desiredOccupation: studentProfile.desired_occupation,
          bio: studentProfile.bio || '',
          linkedin: studentProfile.linkedin || ''
        })
        setLoading(false)
        return
      }

      // No profile found
      alert('No profile found. Please complete onboarding.')
      navigate('/role-selection')

    } catch (error) {
      console.error('Error fetching profile:', error)
      setLoading(false)
    }
  }

  const handleAlumniChange = (e) => {
    setAlumniData({
      ...alumniData,
      [e.target.name]: e.target.value
    })
  }

  const handleStudentChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value
    })
  }

  // Alumni - Add/Remove Past Experience
  const addPastExperience = () => {
    if (newPastExperience.industry && newPastExperience.occupation) {
      setAlumniData({
        ...alumniData,
        pastExperiences: [...alumniData.pastExperiences, { ...newPastExperience }]
      })
      setNewPastExperience({ industry: '', occupation: '' })
    }
  }

  const removePastExperience = (index) => {
    setAlumniData({
      ...alumniData,
      pastExperiences: alumniData.pastExperiences.filter((_, i) => i !== index)
    })
  }

  // Alumni - Add/Remove Education
  const addEducation = () => {
    if (newEducation.university && newEducation.major && newEducation.degreeLevel && newEducation.graduationYear) {
      setAlumniData({
        ...alumniData,
        education: [...alumniData.education, { ...newEducation }]
      })
      setNewEducation({ university: '', major: '', degreeLevel: '', graduationYear: '' })
    }
  }

  const removeEducation = (index) => {
    setAlumniData({
      ...alumniData,
      education: alumniData.education.filter((_, i) => i !== index)
    })
  }

  const handleSaveAlumni = async () => {
    if (!alumniData.name || !alumniData.email || !alumniData.graduationYear || 
        !alumniData.location || !alumniData.country || 
        alumniData.education.length === 0) {
      alert('Please fill in all required fields and add at least one education entry!')
      return
    }

    try {
      setSaving(true)

      const { error } = await supabase
        .from('alumni')
        .update({
          name: alumniData.name,
          email: alumniData.email,
          photo: alumniData.photo || `https://ui-avatars.com/api/?name=${alumniData.name}&size=200&background=6366f1&color=fff`,
          graduation_year: parseInt(alumniData.graduationYear),
          location: alumniData.location,
          country: alumniData.country,
          current_industry: alumniData.currentIndustry || null,
          current_occupation: alumniData.currentOccupation || null,
          past_experiences: alumniData.pastExperiences,
          education: alumniData.education,
          bio: alumniData.bio || null,  // ADD || null
    linkedin: alumniData.linkedin || null  // ADD THIS LINE
        })
        .eq('id', profileId)

      if (error) {
        console.error('Error updating profile:', error)
        alert('Error saving profile. Please try again.')
        return
      }

      alert('Profile updated successfully! ✅')

    } catch (error) {
      console.error('Error:', error)
      alert('Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleSaveStudent = async () => {
    if (!studentData.name || !studentData.email || !studentData.graduationYear || 
        !studentData.desiredLocation || !studentData.desiredCountry || 
        !studentData.desiredUniversity || !studentData.desiredField || 
        !studentData.desiredMajor || !studentData.desiredOccupation) {
      alert('Please fill in all required fields!')
      return
    }

    try {
      setSaving(true)

      const { error } = await supabase
        .from('students')
        .update({
          name: studentData.name,
          email: studentData.email,
          photo: studentData.photo || `https://ui-avatars.com/api/?name=${studentData.name}&size=200&background=a855f7&color=fff`,
          graduation_year: parseInt(studentData.graduationYear),
          desired_location: studentData.desiredLocation,
          desired_country: studentData.desiredCountry,
          desired_university: studentData.desiredUniversity,
          desired_field: studentData.desiredField,
          desired_major: studentData.desiredMajor,
          desired_occupation: studentData.desiredOccupation,
           bio: studentData.bio || null,  // ADD || null
    linkedin: studentData.linkedin || null  // ADD THIS LINE
        })
        .eq('id', profileId)

      if (error) {
        console.error('Error updating profile:', error)
        alert('Error saving profile. Please try again.')
        return
      }

      alert('Profile updated successfully! ✅')

    } catch (error) {
      console.error('Error:', error)
      alert('Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const degreeLevels = ["Bachelor's", "Master's", "PhD", "Associate", "Certificate", "Other"]

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-4xl mb-4">⏳</div>
            <p className="text-xl text-gray-600">Loading profile...</p>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-blue-600">
          {userType === 'alumni' ? '👔 Edit Alumni Profile' : '🎓 Edit Student Profile'}
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-8">
          
          {/* ALUMNI PROFILE EDITOR */}
          {userType === 'alumni' && (
            <div className="space-y-6">
              {/* Basic Info */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Basic Information</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={alumniData.name}
                      onChange={handleAlumniChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={alumniData.email}
                      onChange={handleAlumniChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <PhotoUpload 
                    currentPhoto={alumniData.photo}
                    onPhotoUpload={(url) => setAlumniData({...alumniData, photo: url})}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Graduation Year *</label>
                      <input
                        type="number"
                        name="graduationYear"
                        value={alumniData.graduationYear}
                        onChange={handleAlumniChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Location *</label>
                      <input
                        type="text"
                        name="location"
                        value={alumniData.location}
                        onChange={handleAlumniChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="San Francisco, CA"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Country *</label>
                      <input
                        type="text"
                        name="country"
                        value={alumniData.country}
                        onChange={handleAlumniChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="USA"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Current Position */}
              <section className="pt-6 border-t">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Current Position</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Current Industry</label>
                    <input
                      type="text"
                      name="currentIndustry"
                      value={alumniData.currentIndustry}
                      onChange={handleAlumniChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Technology"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Current Occupation</label>
                    <input
                      type="text"
                      name="currentOccupation"
                      value={alumniData.currentOccupation}
                      onChange={handleAlumniChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Software Engineer at Google"
                    />
                    <p className="text-sm text-gray-500 mt-1">Format: Job Title at Company Name</p>
                  </div>
                </div>
              </section>

              {/* Past Experience */}
              <section className="pt-6 border-t">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Past Experience</h2>
                
                {alumniData.pastExperiences.length > 0 && (
                  <div className="mb-6 space-y-3">
                    {alumniData.pastExperiences.map((exp, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-800">{exp.occupation}</p>
                          <p className="text-sm text-gray-600">Industry: {exp.industry}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removePastExperience(index)}
                          className="text-red-600 hover:text-red-800 font-bold text-xl"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}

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
              </section>

              {/* Education */}
              <section className="pt-6 border-t">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Education *</h2>
                
                {alumniData.education.length > 0 && (
                  <div className="mb-6 space-y-3">
                    {alumniData.education.map((edu, index) => (
                      <div key={index} className="bg-green-50 p-4 rounded-lg flex justify-between items-start">
                        <div>
                          <p className="font-bold text-gray-800">{edu.university}</p>
                          <p className="text-gray-700">{edu.degreeLevel} in {edu.major}</p>
                          <p className="text-sm text-gray-600">Graduated: {edu.graduationYear}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeEducation(index)}
                          className="text-red-600 hover:text-red-800 font-bold text-xl"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}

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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Degree Level</label>
                      <select
                        value={newEducation.degreeLevel}
                        onChange={(e) => setNewEducation({...newEducation, degreeLevel: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">Select degree</option>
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
                      />
                    </div>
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
                  {alumniData.education.length === 0 && 'At least 1 education entry required'}
                </p>
              </section>

              {/* Bio */}
              <section className="pt-6 border-t">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Bio </h2>
                
                <textarea
                  name="bio"
                  value={alumniData.bio}
                  onChange={handleAlumniChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="6"
                  placeholder="Tell us about yourself, your interests, what you're passionate about..."
                />
              </section>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">LinkedIn Profile URL</label>
                <input
                  type="url"
                  name="linkedin"
                  value={alumniData.linkedin}
                  onChange={handleAlumniChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://linkedin.com/in/yourname"
                />
              </div>

              {/* Save Button */}
              <div className="pt-6 border-t">
                <button
                  onClick={handleSaveAlumni}
                  disabled={saving}
                  className={`w-full py-4 rounded-lg font-bold text-white text-lg transition ${
                    saving
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {saving ? 'Saving...' : 'Save Changes ✅'}
                </button>
              </div>
            </div>
          )}

          {/* STUDENT PROFILE EDITOR */}
          {userType === 'student' && (
            <div className="space-y-6">
              {/* Basic Info */}
              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Basic Information</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={studentData.name}
                      onChange={handleStudentChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={studentData.email}
                      onChange={handleStudentChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <PhotoUpload 
                    currentPhoto={studentData.photo}
                    onPhotoUpload={(url) => setStudentData({...studentData, photo: url})}
                  />

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Expected Graduation Year *</label>
                    <input
                      type="number"
                      name="graduationYear"
                      value={studentData.graduationYear}
                      onChange={handleStudentChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              </section>

              {/* Goals */}
              <section className="pt-6 border-t">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Goals</h2>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Desired Location *</label>
                      <input
                        type="text"
                        name="desiredLocation"
                        value={studentData.desiredLocation}
                        onChange={handleStudentChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="New York, NY"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Desired Country *</label>
                      <input
                        type="text"
                        name="desiredCountry"
                        value={studentData.desiredCountry}
                        onChange={handleStudentChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="USA"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Desired University *</label>
                    <input
                      type="text"
                      name="desiredUniversity"
                      value={studentData.desiredUniversity}
                      onChange={handleStudentChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="MIT"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Desired Field *</label>
                      <input
                        type="text"
                        name="desiredField"
                        value={studentData.desiredField}
                        onChange={handleStudentChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Technology"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Desired Major *</label>
                      <input
                        type="text"
                        name="desiredMajor"
                        value={studentData.desiredMajor}
                        onChange={handleStudentChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Computer Science"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Desired Occupation *</label>
                    <input
                      type="text"
                      name="desiredOccupation"
                      value={studentData.desiredOccupation}
                      onChange={handleStudentChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Software Engineer"
                    />
                  </div>
                </div>
              </section>

              {/* Bio */}
              <section className="pt-6 border-t">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Bio </h2>
                
                <textarea
                  name="bio"
                  value={studentData.bio}
                  onChange={handleStudentChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows="6"
                  placeholder="Tell us about yourself, your interests, what you're passionate about, and what you hope to achieve..."
                />
              </section>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">LinkedIn Profile URL</label>
                <input
                  type="url"
                  name="linkedin"
                  value={studentData.linkedin}
                  onChange={handleStudentChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="https://linkedin.com/in/yourname"
                />
              </div>

              {/* Save Button */}
              <div className="pt-6 border-t">
                <button
                  onClick={handleSaveStudent}
                  disabled={saving}
                  className={`w-full py-4 rounded-lg font-bold text-white text-lg transition ${
                    saving
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-purple-600 hover:bg-purple-700'
                  }`}
                >
                  {saving ? 'Saving...' : 'Save Changes ✅'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default ProfilePage