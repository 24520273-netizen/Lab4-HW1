import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { photos, categories } from '../data/photos'
import App from '../App'

describe('Photo dataset contract', () => {
  it('contains exactly twelve photos', () => {
    expect(photos).toHaveLength(12)
  })

  it('contains unique photo identifiers', () => {
    expect(new Set(photos.map(photo => photo.id)).size).toBe(photos.length)
  })

  it('contains valid categories', () => {
    const validCategories = categories
      .filter(category => category.id !== 'all')
      .map(category => category.id)

    photos.forEach(photo => {
      expect(validCategories).toContain(photo.category)
    })
  })

  it('provides image sources and alternative text', () => {
    photos.forEach(photo => {
      expect(photo.src).toMatch(/^\/images\//)
      expect(photo.alt.trim()).not.toBe('')
    })
  })
})

describe('Gallery rendering contract', () => {
  it('renders all twelve photo cards', () => {
    render(
      <MemoryRouter initialEntries={['/gallery']}>
        <App />
      </MemoryRouter>
    )

    const gallery = screen.getByRole('list', { name: 'Photo collection' })

    expect(within(gallery).getAllByRole('listitem')).toHaveLength(12)
  })

  it('renders accessible images for every photo', () => {
    render(
      <MemoryRouter initialEntries={['/gallery']}>
        <App />
      </MemoryRouter>
    )

    photos.forEach(photo => {
      expect(screen.getByRole('img', { name: photo.alt }))
        .toBeInTheDocument()
    })
  })
})
