import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import axe from 'axe-core'
import App from '../App'

function renderPage(url = '/') {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>
  )
}

describe('Application accessibility', () => {
  it.each([
    '/',
    '/gallery',
    '/about',
    '/invalid-page',
  ])('has no automated accessibility violations at %s', async url => {
    const { container } = renderPage(url)

    const results = await axe.run(container, {
      rules: {
        'color-contrast': { enabled: false },
      },
    })

    expect(results.violations).toEqual([])
  })

  it('provides accessible navigation and main landmarks', () => {
    renderPage('/gallery')

    expect(
      screen.getByRole('navigation', {
        name: 'Main navigation',
      })
    ).toBeInTheDocument()

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('provides a skip navigation link', () => {
    renderPage()

    expect(
      screen.getByRole('link', {
        name: 'Skip to content',
      })
    ).toHaveAttribute('href', '#main-content')
  })

  it('provides accessible names for photo controls', () => {
    renderPage('/gallery')

    const buttons = screen.getAllByRole('button', {
      name: /^Open /,
    })

    expect(buttons).toHaveLength(12)

    buttons.forEach(button => {
      expect(button).toHaveAttribute('aria-haspopup', 'dialog')
      expect(button).toHaveAccessibleName()
    })
  })

  it('supports keyboard activation of photo controls', async () => {
    const user = userEvent.setup()

    renderPage('/gallery')

    const trigger = screen.getByRole('button', {
      name: 'Open Mountain Landscape',
    })

    trigger.focus()

    await user.keyboard('{Enter}')

    expect(screen.getByRole('dialog')).toHaveAttribute('open')
  })

  it('moves focus to the close button when opening a photo', async () => {
    const user = userEvent.setup()

    renderPage('/gallery')

    await user.click(
      screen.getByRole('button', {
        name: 'Open Mountain Landscape',
      })
    )

    expect(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Close lightbox',
      })
    ).toHaveFocus()
  })

  it('restores focus to the photo trigger after closing', async () => {
    const user = userEvent.setup()

    renderPage('/gallery')

    const trigger = screen.getByRole('button', {
      name: 'Open Mountain Landscape',
    })

    await user.click(trigger)

    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Close lightbox',
      })
    )

    expect(trigger).toHaveFocus()
  })

  it('restores focus to the gallery heading after closing a deep-linked photo', async () => {
    const user = userEvent.setup()

    renderPage('/gallery?photoId=photo-01')

    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Close lightbox',
      })
    )

    expect(
      screen.getByRole('heading', {
        name: 'Gallery',
        level: 1,
      })
    ).toHaveFocus()
  })

  it('provides an accessible name and description for the lightbox', () => {
    renderPage('/gallery?photoId=photo-01')

    const dialog = screen.getByRole('dialog')

    expect(dialog).toHaveAccessibleName('Mountain Landscape')

    expect(dialog).toHaveAccessibleDescription(
      'Mountain Landscape from the FRAME collection.'
    )
  })
})
