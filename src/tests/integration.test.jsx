import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  MemoryRouter,
  useLocation,
} from 'react-router-dom'
import App from '../App'

function LocationProbe() {
  const location = useLocation()

  return (
    <output data-testid="integration-url">
      {location.pathname}{location.search}
    </output>
  )
}

function renderApp(url = '/') {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <App />
      <LocationProbe />
    </MemoryRouter>
  )
}

function getParams() {
  const url = screen.getByTestId('integration-url').textContent
  return new URLSearchParams(url.split('?')[1])
}

describe('Production gallery integration workflows', () => {
  it('supports the complete home to gallery to lightbox workflow', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(
      screen.getByRole('link', { name: 'Explore Gallery' })
    )

    await user.click(
      screen.getByRole('button', { name: 'Nature', exact: true })
    )

    const gallery = screen.getByRole('list', {
      name: 'Photo collection',
    })

    expect(
      within(gallery).getAllByRole('listitem')
    ).toHaveLength(3)

    await user.click(
      screen.getByRole('button', {
        name: 'Open Mountain Landscape',
      })
    )

    expect(getParams().get('category')).toBe('nature')
    expect(getParams().get('photoId')).toBe('photo-01')

    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Close lightbox',
      })
    )

    expect(getParams().get('category')).toBe('nature')
    expect(getParams().has('photoId')).toBe(false)

    expect(
      screen.getByRole('button', { name: 'Nature', exact: true })
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('preserves unrelated URL parameters throughout a complete workflow', async () => {
    const user = userEvent.setup()

    renderApp('/gallery?source=archive')

    await user.click(
      screen.getByRole('button', { name: 'Nature', exact: true })
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Open Mountain Landscape',
      })
    )

    expect(getParams().get('source')).toBe('archive')

    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Close lightbox',
      })
    )

    await user.click(
      screen.getByRole('button', {
        name: 'All Photos',
        exact: true,
      })
    )

    expect(getParams().get('source')).toBe('archive')
    expect(getParams().has('photoId')).toBe(false)
    expect(getParams().has('category')).toBe(false)
  })

  it('handles invalid category and photoId simultaneously', () => {
    renderApp('/gallery?category=invalid&photoId=invalid')

    expect(
      screen.getByRole('button', {
        name: 'All Photos',
        exact: true,
      })
    ).toHaveAttribute('aria-pressed', 'true')

    expect(
      within(
        screen.getByRole('list', {
          name: 'Photo collection',
        })
      ).getAllByRole('listitem')
    ).toHaveLength(12)

    expect(
      document.querySelector('dialog[open]')
    ).not.toBeInTheDocument()
  })

  it('restores a deep-linked photo and its category', async () => {
    const user = userEvent.setup()

    renderApp('/gallery?category=nature&photoId=photo-02')

    const dialog = screen.getByRole('dialog')

    expect(dialog).toHaveAccessibleName('Forest Path')

    await user.click(
      within(dialog).getByRole('button', {
        name: 'Close lightbox',
      })
    )

    expect(getParams().get('category')).toBe('nature')
    expect(getParams().has('photoId')).toBe(false)

    expect(
      within(
        screen.getByRole('list', {
          name: 'Photo collection',
        })
      ).getAllByRole('listitem')
    ).toHaveLength(3)
  })

  it('supports repeated opening and closing of different photos', async () => {
    const user = userEvent.setup()

    renderApp('/gallery')

    for (const title of [
      'Mountain Landscape',
      'Forest Path',
      'Ocean Horizon',
    ]) {
      await user.click(
        screen.getByRole('button', {
          name: `Open ${title}`,
        })
      )

      expect(screen.getByRole('dialog'))
        .toHaveAccessibleName(title)

      await user.click(
        within(screen.getByRole('dialog')).getByRole('button', {
          name: 'Close lightbox',
        })
      )

      expect(
        document.querySelector('dialog[open]')
      ).not.toBeInTheDocument()

      expect(getParams().has('photoId')).toBe(false)
    }
  })

  it('supports recovery from an invalid route', async () => {
    const user = userEvent.setup()

    renderApp('/unknown-route')

    expect(
      screen.getByRole('heading', {
        name: '404 - Page Not Found',
      })
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('link', { name: 'Return Home' })
    )

    expect(
      screen.getByRole('heading', {
        name: 'Photo & Evidence Gallery',
      })
    ).toBeInTheDocument()
  })
})
