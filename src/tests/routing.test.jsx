import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

function renderRoute(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  )
}

describe('Application routing contract', () => {
  it('renders the home page', () => {
    renderRoute('/')
    expect(
      screen.getByRole('heading', { name: 'Photo & Evidence Gallery' })
    ).toBeInTheDocument()
  })

  it('supports direct gallery URLs', () => {
    renderRoute('/gallery')
    expect(
      screen.getByRole('heading', { name: 'Gallery' })
    ).toBeInTheDocument()
  })

  it('renders the about page', () => {
    renderRoute('/about')
    expect(
      screen.getByRole('heading', { name: 'About the Gallery' })
    ).toBeInTheDocument()
  })

  it('renders a fallback for invalid routes', () => {
    renderRoute('/invalid-page')
    expect(
      screen.getByRole('heading', { name: '404 - Page Not Found' })
    ).toBeInTheDocument()
  })

  it('navigates between pages using shared navigation', async () => {
    const user = userEvent.setup()
    renderRoute('/')

    await user.click(screen.getByRole('link', { name: 'Gallery', exact: true }))

    expect(
      screen.getByRole('heading', { name: 'Gallery' })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Gallery', exact: true })
    ).toHaveAttribute('aria-current', 'page')
  })
})
