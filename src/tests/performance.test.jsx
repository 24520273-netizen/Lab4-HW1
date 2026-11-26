import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { photos } from '../data/photos'
import App from '../App'

describe('Gallery performance contract', () => {
  it('uses optimized WebP images', () => {
    photos.forEach(photo => {
      expect(photo.src).toMatch(/\.webp$/)
      expect(photo.thumbnail).toMatch(/\.webp$/)
    })
  })

  it('provides responsive image candidates', () => {
    photos.forEach(photo => {
      expect(photo.srcSet).toContain('400w')
      expect(photo.srcSet).toContain('800w')
      expect(photo.srcSet).toContain('1000w')
    })
  })

  it('prioritizes the first gallery image', () => {
    render(
      <MemoryRouter initialEntries={['/gallery']}>
        <App />
      </MemoryRouter>
    )

    const images = screen.getAllByRole('img')

    expect(images[0]).toHaveAttribute('loading', 'eager')
    expect(images[0]).toHaveAttribute('fetchpriority', 'high')
  })

  it('lazy loads remaining gallery images', () => {
    render(
      <MemoryRouter initialEntries={['/gallery']}>
        <App />
      </MemoryRouter>
    )

    const images = screen.getAllByRole('img')

    images.slice(1).forEach(image => {
      expect(image).toHaveAttribute('loading', 'lazy')
    })
  })

  it('reserves image dimensions to reduce layout shift', () => {
    render(
      <MemoryRouter initialEntries={['/gallery']}>
        <App />
      </MemoryRouter>
    )

    screen.getAllByRole('img').forEach(image => {
      expect(image).toHaveAttribute('width')
      expect(image).toHaveAttribute('height')
      expect(image).toHaveAttribute('srcset')
      expect(image).toHaveAttribute('sizes')
    })
  })
})

describe('Lightbox performance contract', () => {
  it('prioritizes the selected lightbox image', () => {
    render(
      <MemoryRouter initialEntries={['/gallery?photoId=photo-01']}>
        <App />
      </MemoryRouter>
    )

    const image = screen
      .getByRole('dialog')
      .querySelector('img')

    expect(image).toHaveAttribute('loading', 'eager')
    expect(image).toHaveAttribute('fetchpriority', 'high')
    expect(image).toHaveAttribute('srcset')
    expect(image).toHaveAttribute('sizes')
  })

  it('avoids prioritizing background gallery images', () => {
    render(
      <MemoryRouter initialEntries={['/gallery?photoId=photo-01']}>
        <App />
      </MemoryRouter>
    )

    document.querySelectorAll('.photo-grid img').forEach(image => {
      expect(image).toHaveAttribute('loading', 'lazy')
      expect(image).toHaveAttribute('fetchpriority', 'low')
    })
  })
})

