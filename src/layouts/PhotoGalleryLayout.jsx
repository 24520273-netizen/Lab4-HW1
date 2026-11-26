import { useRef } from 'react'
import PhotoGrid from '../components/PhotoGrid'
import CategoryFilter from '../components/CategoryFilter'
import PhotoLightbox from '../components/PhotoLightbox'
import useGalleryParams from '../hooks/useGalleryParams'
import { photos } from '../data/photos'

export default function PhotoGalleryLayout() {
  const galleryHeadingRef = useRef(null)

  const {
    selectedCategory,
    selectedPhoto,
    setCategory,
    openPhoto,
    closePhoto,
  } = useGalleryParams()

  const filteredPhotos = selectedCategory === 'all'
    ? photos
    : photos.filter(photo => photo.category === selectedCategory)

  return (
    <section className="gallery-page">
      <div className="gallery-heading">
        <p className="eyebrow">Discover our collection</p>

        <h1 ref={galleryHeadingRef} tabIndex={-1}>
          Gallery
        </h1>

        <p>
          A curated collection of moments, perspectives and visual stories.
        </p>
      </div>

      <div className="gallery-toolbar">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setCategory}
        />

        <span
          className="photo-count"
          role="status"
          aria-live="polite"
        >
          {filteredPhotos.length} photographs
        </span>
      </div>

      <PhotoGrid
        photos={filteredPhotos}
        onPhotoSelect={openPhoto}
        prioritizeFirst={!selectedPhoto}
      />

      <PhotoLightbox
        photo={selectedPhoto}
        onClose={closePhoto}
        fallbackFocusRef={galleryHeadingRef}
      />
    </section>
  )
}

