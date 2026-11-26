import PhotoGrid from '../components/PhotoGrid'
import { photos } from '../data/photos'

export default function GalleryPage() {
  return (
    <section className="gallery-page">
      <div className="gallery-heading">
        <p className="eyebrow">Discover our collection</p>
        <h1>Gallery</h1>
        <p>
          A curated collection of moments, perspectives and visual stories.
        </p>
      </div>

      <div className="gallery-toolbar">
        <span className="gallery-label">All photographs</span>
        <span className="photo-count">
          {photos.length} photographs
        </span>
      </div>

      <PhotoGrid photos={photos} />
    </section>
  )
}
