import { useState } from 'react'
import { supabase } from '../supabaseClient'

function PhotoUpload({ currentPhoto, onPhotoUpload }) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(currentPhoto)

  const handleFileChange = async (e) => {
    const file = e.target.files[0]
    
    if (!file) return

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File is too large. Maximum size is 5MB.')
      return
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.')
      return
    }

    try {
      setUploading(true)

      // Create unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`
      const filePath = `${fileName}`

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('profile-photos')
        .upload(filePath, file)

      if (error) {
        throw error
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('profile-photos')
        .getPublicUrl(filePath)

      // Update preview
      setPreview(publicUrl)
      
      // Call parent callback with new URL
      onPhotoUpload(publicUrl)

      alert('Photo uploaded successfully! ✅')

    } catch (error) {
      console.error('Error uploading photo:', error)
      alert('Error uploading photo. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <label className="block text-gray-700 font-semibold mb-2">Profile Photo</label>
      
      <div className="flex items-center space-x-4">
        {/* Photo Preview */}
        <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
          {preview ? (
            <img src={preview} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <span className="text-gray-400 text-3xl">📷</span>
          )}
        </div>

        {/* Upload Button */}
        <div className="flex-1">
          <input
            type="file"
            id="photo-upload"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
          <label
            htmlFor="photo-upload"
            className={`inline-block px-6 py-3 rounded-lg font-semibold cursor-pointer transition ${
              uploading
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {uploading ? 'Uploading...' : 'Choose Photo'}
          </label>
          <p className="text-sm text-gray-500 mt-2">Max 5MB. JPG, PNG, or GIF.</p>
        </div>
      </div>
    </div>
  )
}

export default PhotoUpload