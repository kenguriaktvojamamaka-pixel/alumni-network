function ProfileModal({ alumni, onClose }) {
  if (!alumni) return null
  
  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          width: '100%',
          maxWidth: '700px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <div style={{
          position: 'sticky',
          top: 0,
          backgroundColor: 'white',
          borderBottom: '1px solid #e5e7eb',
          padding: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10
        }}>
          <h2 className="text-2xl font-bold">Profile Details</h2>
          <button 
            onClick={onClose}
            style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#6b7280',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ×
          </button>
        </div>
        
        {/* Profile content */}
        <div className="p-6">
          {/* Header with photo and basic info */}
          <div className="flex flex-col items-center mb-6">
            <img 
              src={alumni.photo} 
              alt={alumni.name}
              className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-blue-500"
            />
            <h3 className="text-3xl font-bold">{alumni.name}</h3>
            <p className="text-xl text-gray-600 mt-2">{alumni.currentOccupation}</p>
            <p className="text-sm text-gray-500 mt-2">📍 {alumni.location}</p>
            <p className="text-sm text-gray-500">🌍 {alumni.country}</p>
          </div>
            {/* Contact Information */}
            <div className="mb-6 bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-lg mb-3 text-gray-700">📧 Contact</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">✉️</span>
                  <p className="text-gray-600">{alumni.email}</p>
                </div>
                {alumni.linkedin && (
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-500">💼</span>
                    <a 
                      href={alumni.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      LinkedIn Profile
                    </a>
                  </div>
                )}
              </div>
            </div>
          
          {/* Bio */}
          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-2 text-gray-700">About</h4>
            <p className="text-gray-600 leading-relaxed">{alumni.bio}</p>
          </div>

          {/* Current Position */}
          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-3 text-gray-700">💼 Current Position</h4>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="font-medium text-gray-800">{alumni.currentOccupation}</p>
              <p className="text-sm text-gray-600 mt-1">Industry: {alumni.currentIndustry}</p>
            </div>
          </div>

          {/* Past Experience */}
          {alumni.pastExperiences && alumni.pastExperiences.length > 0 && (
            <div className="mb-6">
              <h4 className="font-semibold text-lg mb-3 text-gray-700">📋 Past Experience</h4>
              <div className="space-y-3">
                {alumni.pastExperiences.map((exp, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-300">
                    <p className="font-medium text-gray-800">{exp.occupation}</p>
                    <p className="text-sm text-gray-600 mt-1">Industry: {exp.industry}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          <div className="mb-6">
            <h4 className="font-semibold text-lg mb-3 text-gray-700">🎓 Education</h4>
            <div className="space-y-3">
              {alumni.education.map((edu, index) => (
                <div key={index} className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="font-bold text-gray-800">{edu.university}</p>
                  <p className="text-gray-700 mt-1">{edu.degreeLevel} in {edu.major}</p>
                  <p className="text-sm text-gray-600 mt-1">Graduated: {edu.graduationYear}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex gap-3 mt-8">
            <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Connect
            </button>
            <button className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
              Message
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileModal