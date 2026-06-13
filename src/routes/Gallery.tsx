import React from 'react'
import { Navigation, Hero, SectionHeader, ImageModal, Footer } from '../components'
import galleryData from '../data/gallery.json'

interface GalleryImage {
  id: string
  url: string
  alt: string
  caption?: string
}

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = React.useState<GalleryImage | null>(null)

  return (
    <>
      <Navigation />

      {/* Hero */}
      <Hero
        title="Photo Gallery"
        subtitle="Visual memories of our community service initiatives and events"
        backgroundImage="/images/hero/gallery-hero.jpg"
      />

      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Gallery" subtitle="Explore the moments that define our mission" />

          {/* Gallery Sections */}
          {galleryData.galleries.map((gallery) => (
            <div key={gallery.id} className="mb-16">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">{gallery.title}</h3>
                <p className="text-neutral-600">{gallery.category}</p>
              </div>

              {/* Images Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {gallery.images.map((image) => (
                  <div
                    key={image.id}
                    className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                    onClick={() => setSelectedImage(image)}
                  >
                    <img
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src =
                          'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%23e0e0e0%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2248%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22%3EImage Not Found%3C/text%3E%3C/svg%3E'
                      }}
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-end p-4">
                      <p className="text-white text-sm font-semibold">{image.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Image Modal */}
      <ImageModal isOpen={!!selectedImage} image={selectedImage || { url: '', alt: '' }} onClose={() => setSelectedImage(null)} />

      <Footer />
    </>
  )
}
