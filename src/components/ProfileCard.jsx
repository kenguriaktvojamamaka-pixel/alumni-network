function ProfileCard({ alumni, onClick }) {
  // Determine what to display: current job OR most recent education
  const hasCurrentJob = alumni.currentOccupation && alumni.currentIndustry
  
  // Get most recent education (first in array)
  const mostRecentEducation = alumni.education && alumni.education.length > 0 
    ? alumni.education[0] 
    : null

  return (
    <div 
      onClick={() => onClick(alumni)}
      className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition-all cursor-pointer hover:scale-105"
    >
      <img 
        src={alumni.photo} 
        alt={alumni.name}
        className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
      />
      <h2 className="text-lg font-bold text-center">{alumni.name}</h2>
      
      {/* Show current job if exists, otherwise show most recent education */}
      {hasCurrentJob ? (
        <>
          <p className="text-sm text-gray-600 text-center">{alumni.currentOccupation}</p>
          <p className="text-xs text-gray-500 text-center mt-1">Industry: {alumni.currentIndustry}</p>
        </>
      ) : mostRecentEducation ? (
        <>
          <p className="text-sm text-gray-600 text-center">{mostRecentEducation.university}</p>
          <p className="text-xs text-gray-500 text-center mt-1">{mostRecentEducation.major}</p>
        </>
      ) : (
        <p className="text-sm text-gray-500 text-center italic">No info available</p>
      )}
      
      <p className="text-xs text-gray-500 text-center mt-2">Class of {alumni.graduationYear}</p>
    </div>
  )
}

export default ProfileCard