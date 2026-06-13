import React from 'react'
import { X } from 'lucide-react'

interface ImageModalProps {
  isOpen: boolean
  image: {
    url: string
    alt: string
    caption?: string
  }
  onClose: () => void
}

export const ImageModal: React.FC<ImageModalProps> = ({ isOpen, image, onClose }) => {
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'auto'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div className="relative max-w-4xl w-full max-h-screen flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors p-2"
          aria-label="Close modal"
        >
          <X size={28} />
        </button>

        {/* Image */}
        <img src={image.url} alt={image.alt} className="w-full h-auto max-h-96 md:max-h-screen object-contain" />

        {/* Caption */}
        {image.caption && (
          <div className="bg-black/80 text-white p-4 text-center text-sm md:text-base">
            {image.caption}
          </div>
        )}
      </div>
    </div>
  )
}
