import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">Explore. Discover. Preserve.</p>
      <h1>Photo &amp; Evidence Gallery</h1>
      <p>
        Explore a curated collection of photography and visual evidence.
        Discover stories through images, categories and meaningful details.
      </p>
      <Link className="primary-button" to="/gallery">
        Explore Gallery
      </Link>
    </section>
  )
}
