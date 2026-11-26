export default function PhotoCard({
  photo,
  onPhotoSelect,
  priority = false,
  background = false,
}) {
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
            <picture>
              <source
                media="(max-width: 480px)"
                srcSet={photo.mobileSrc}
              />
              <source
                media="(max-width: 600px)"
                srcSet={photo.mobileLargeSrc}
              />
              <img
              className="photo-image"
              src={photo.thumbnail}
              srcSet={photo.srcSet}
              sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 900px) calc((100vw - 88px) / 2), (max-width: 1240px) calc((100vw - 112px) / 3), 376px"
              alt={photo.alt}
              width={400}
              height={300}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : background ? 'low' : 'auto'}
              decoding="async"
            />
            </picture>

            <span className="photo-view-label" aria-hidden="true">
              Open {photo.title}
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
