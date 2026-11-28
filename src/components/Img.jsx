import { useState } from 'react'
import { Armchair } from 'lucide-react'
import { imageUrl } from '../lib/api'

// <img> that shows a soft placeholder until the admin uploads a photo
// (or if the photo fails to load).
export default function Img({ src, alt = '', className = '', fit = 'cover' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const url = imageUrl(src)

  if (!url || failedSrc === url) {
    return (
      <div
        role="img"
        aria-label={alt || 'Image coming soon'}
        className={`flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 text-gray-300 ${className}`}
      >
        <Armchair className="h-1/3 max-h-16 w-1/3 max-w-16" strokeWidth={1.2} />
      </div>
    )
  }
  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(url)}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  )
}
