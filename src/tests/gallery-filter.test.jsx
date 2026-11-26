import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  MemoryRouter,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import App from '../App'
import { photos } from '../data/photos'

function LocationProbe() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <>
      <output data-testid="current-url">
        {location.pathname}{location.search}
      </output>
      <button onClick={() => navigate(-1)}>
        Test Back
      </button>
      <button onClick={() => navigate(1)}>
        Test Forward
      </button>
    </>
  )
}

function renderGallery(url = '/gallery') {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <App />
      <LocationProbe />
    </MemoryRouter>
  )
}

function getPhotoCards() {
  return within(
    screen.getByRole('list', {
      name: 'Photo collection',
    })
  ).getAllByRole('listitem')
}

function expectCategoryPhotos(category) {
  const expected = photos.filter(
    photo => category === 'all' || photo.category === category
  )

  expect(getPhotoCards()).toHaveLength(expected.length)

  expected.forEach(photo => {
    expect(
      screen.getByRole('img', { name: photo.alt })
    ).toBeInTheDocument()
  })
}

describe('Gallery URL filtering contract', () => {
  it('shows all photos by default', () => {
    renderGallery()
    expectCategoryPhotos('all')
  })

  it('renders all five category controls', () => {
    renderGallery()

    const labels = [
      'All Photos',
      'Nature',
      'Architecture',
      'Urban',
      'Evidence',
    ]

    labels.forEach(name => {
      expect(
        screen.getByRole('button', { name, exact: true })
      ).toBeInTheDocument()
    })
  })

  it('updates the URL when a category is selected', async () => {
    const user = userEvent.setup()
    renderGallery()

    await user.click(
      screen.getByRole('button', { name: 'Nature', exact: true })
    )

    expect(
      screen.getByTestId('current-url')
    ).toHaveTextContent('/gallery?category=nature')
  })

  it.each([
    'nature',
    'architecture',
    'urban',
    'evidence',
  ])('restores the %s filter from a direct URL', category => {
    renderGallery(`/gallery?category=${category}`)
    expectCategoryPhotos(category)
  })

  it('removes category from the URL when All Photos is selected', async () => {
    const user = userEvent.setup()
    renderGallery('/gallery?category=nature')

    await user.click(
      screen.getByRole('button', { name: 'All Photos', exact: true })
    )

    expect(
      screen.getByTestId('current-url').textContent
    ).toBe('/gallery')

    expectCategoryPhotos('all')
  })

  it('falls back to all photos for an invalid category', () => {
    renderGallery('/gallery?category=invalid')
    expectCategoryPhotos('all')
  })

  it('supports an explicit all category', () => {
    renderGallery('/gallery?category=all')
    expectCategoryPhotos('all')
  })

  it('marks the active category accessibly', () => {
    renderGallery('/gallery?category=urban')

    expect(
      screen.getByRole('button', { name: 'Urban', exact: true })
    ).toHaveAttribute('aria-pressed', 'true')

    expect(
      screen.getByRole('button', { name: 'Nature', exact: true })
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('preserves unrelated query parameters', async () => {
    const user = userEvent.setup()
    renderGallery('/gallery?source=archive')

    await user.click(
      screen.getByRole('button', { name: 'Nature', exact: true })
    )

    const url = screen.getByTestId('current-url').textContent
    const params = new URLSearchParams(url.split('?')[1])

    expect(params.get('source')).toBe('archive')
    expect(params.get('category')).toBe('nature')
  })

  it('restores filters through browser history', async () => {
    const user = userEvent.setup()
    renderGallery()

    await user.click(
      screen.getByRole('button', { name: 'Nature', exact: true })
    )

    await user.click(
      screen.getByRole('button', { name: 'Urban', exact: true })
    )

    expectCategoryPhotos('urban')

    await user.click(
      screen.getByRole('button', { name: 'Test Back' })
    )

    expectCategoryPhotos('nature')

    await user.click(
      screen.getByRole('button', { name: 'Test Forward' })
    )

    expectCategoryPhotos('urban')
  })
})
