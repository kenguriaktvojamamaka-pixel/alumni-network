import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import ProfileModal from '../components/ProfileModal'
import SearchBar from '../components/SearchBar'
import { supabase } from '../supabaseClient'
import Layout from '../components/Layout'

function DirectoryPage() {
  const navigate = useNavigate()  
  const [selectedAlumni, setSelectedAlumni] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [yearFilter, setYearFilter] = useState('')
  const [countryFilter, setCountryFilter] = useState('')
  const [industryFilter, setIndustryFilter] = useState('')
  const [universityFilter, setUniversityFilter] = useState('')
  const [alumniData, setAlumniData] = useState([])
  const [loading, setLoading] = useState(true)

  

  // Fetch alumni from Supabase on component mount
  useEffect(() => {
    fetchAlumni()
  }, [])

  const fetchAlumni = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('alumni')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching alumni:', error)
        return
      }

      // Transform database format to match our app format
      const transformedData = data.map(alumni => ({
        id: alumni.id,
        name: alumni.name,
        email: alumni.email,
        photo: alumni.photo,
        graduationYear: alumni.graduation_year,
        location: alumni.location,
        country: alumni.country,
        currentIndustry: alumni.current_industry,
        currentOccupation: alumni.current_occupation,
        pastExperiences: alumni.past_experiences || [],
        education: alumni.education || [],
        bio: alumni.bio,
        linkedin: alumni.linkedin
      }))

      setAlumniData(transformedData)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Get unique values for filters
  const years = [...new Set(alumniData.map(a => a.graduationYear))].sort((a, b) => b - a)
  const countries = [...new Set(alumniData.map(a => a.country))].sort()
  
  const universities = [...new Set(
    alumniData.flatMap(a => a.education ? a.education.map(edu => edu.university) : [])
  )].sort()
  
  const industries = [...new Set(
    alumniData.flatMap(a => {
      const allIndustries = []
      
      if (a.currentIndustry) allIndustries.push(a.currentIndustry)
      
      if (a.pastExperiences) {
        a.pastExperiences.forEach(exp => {
          if (exp.industry) allIndustries.push(exp.industry)
        })
      }
      
      if (a.education) {
        a.education.forEach(edu => {
          if (edu.major) allIndustries.push(edu.major)
        })
      }
      
      return allIndustries
    })
  )].sort()

  // Filter alumni based on search query AND dropdown filters
  const filteredAlumni = alumniData.filter((alumni) => {
    const query = searchQuery.toLowerCase()
    const matchesSearch = !searchQuery || (
      alumni.name.toLowerCase().includes(query) ||
      alumni.currentOccupation.toLowerCase().includes(query) ||
      alumni.currentIndustry.toLowerCase().includes(query) ||
      alumni.location.toLowerCase().includes(query) ||
      alumni.bio.toLowerCase().includes(query) ||
      alumni.email.toLowerCase().includes(query) ||
      alumni.country.toLowerCase().includes(query) ||
      (alumni.pastExperiences && alumni.pastExperiences.some(exp => 
        exp.occupation.toLowerCase().includes(query) ||
        exp.industry.toLowerCase().includes(query)
      )) ||
      (alumni.education && alumni.education.some(edu =>
        edu.university.toLowerCase().includes(query) ||
        edu.major.toLowerCase().includes(query)
      ))
    )

    const matchesYear = !yearFilter || alumni.graduationYear === parseInt(yearFilter)
    const matchesCountry = !countryFilter || alumni.country === countryFilter
    
    const matchesUniversity = !universityFilter || (
      alumni.education && alumni.education.some(edu => edu.university === universityFilter)
    )
    
    const matchesIndustry = !industryFilter || (
      alumni.currentIndustry === industryFilter ||
      (alumni.pastExperiences && alumni.pastExperiences.some(exp => exp.industry === industryFilter)) ||
      (alumni.education && alumni.education.some(edu => edu.major === industryFilter))
    )

    return matchesSearch && matchesYear && matchesCountry && matchesUniversity && matchesIndustry
  })

  if (loading) {
    
    return (<Layout>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⏳</div>
          <p className="text-xl text-gray-600">Loading alumni...</p>
        </div>
      </div>
      </Layout>
    )
  }

  return (
    <Layout>
  <div >
    
    <h1 className="text-4xl font-bold text-center mb-4 text-green-600">
      Alumni Directory
    </h1>
      
      <p className="text-center text-gray-600 mb-8">
        Connect with {alumniData.length} amazing alumni
      </p>

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="max-w-7xl mx-auto mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <select 
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">📅 All Years</option>
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>

        <select 
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">🌍 All Countries</option>
          {countries.map(country => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>

        <select 
          value={universityFilter}
          onChange={(e) => setUniversityFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">🎓 All Universities</option>
          {universities.map(uni => (
            <option key={uni} value={uni}>{uni}</option>
          ))}
        </select>

        <select 
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option value="">💼 All Industries/Fields</option>
          {industries.map(industry => (
            <option key={industry} value={industry}>{industry}</option>
          ))}
        </select>
      </div>

      <div className="max-w-7xl mx-auto mb-4">
        <p className="text-gray-600">
          Showing <span className="font-bold text-green-600">{filteredAlumni.length}</span> of {alumniData.length} alumni
        </p>
      </div>

      {filteredAlumni.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-7xl mx-auto">
          {filteredAlumni.map((alumni) => (
            <ProfileCard 
              key={alumni.id} 
              alumni={alumni}
              onClick={setSelectedAlumni}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-2xl text-gray-400 mb-2">No results found</p>
          <p className="text-gray-500">
            Try searching for something else or{' '}
            <button 
              onClick={() => {
                setSearchQuery('')
                setYearFilter('')
                setCountryFilter('')
                setIndustryFilter('')
                setUniversityFilter('')
              }}
              className="text-blue-600 font-semibold hover:underline"
            >
              clear all filters
            </button>
          </p>
        </div>
      )}

      {selectedAlumni && (
        <ProfileModal 
          alumni={selectedAlumni}
          onClose={() => setSelectedAlumni(null)}
        />
      )}
    </div>
    </Layout>
  )
}

export default DirectoryPage