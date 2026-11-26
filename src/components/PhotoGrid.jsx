import PhotoCard from './PhotoCard'

export default function PhotoGrid({ photos }) {
  if (photos.length === 0) {
    return (
      <p className="gallery-empty">
        No photos found in this collection.
      </p>
    )
  }

  return (
    <ul className="photo-grid" aria-label="Photo collection">
      {photos.map(photo => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </ul>
  )
}
