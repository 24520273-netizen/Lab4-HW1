export default function PhotoCard({ photo, onPhotoSelect }) {
  return (
    <li className="photo-card">
      <article>
        <button
          type="button"
          className="photo-open-button"
          aria-label={`Open ${photo.title}`}
          aria-haspopup="dialog"
          data-photo-id={photo.id}
          onClick={() => onPhotoSelect(photo.id)}
        >
          <div className="photo-image-wrapper">
            <img
              className="photo-image"
              src={photo.src}
              alt={photo.alt}
              width={1000}
              height={750}
              loading="lazy"
              decoding="async"
            />
            <span className="photo-view-label" aria-hidden="true">
              View photo
            </span>
          </div>
        </button>

        <div className="photo-card-content">
          <span className="photo-category">
            {photo.category}
          </span>

          <h2>{photo.title}</h2>
          <p>{photo.description}</p>
        </div>
      </article>
    </li>
  )
}
