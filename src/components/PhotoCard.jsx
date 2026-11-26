export default function PhotoCard({ photo }) {
  return (
    <li className="photo-card">
      <article>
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
        </div>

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
