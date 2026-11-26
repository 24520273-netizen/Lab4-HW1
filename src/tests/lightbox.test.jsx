import { describe, it, expect } from 'vitest'
import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  MemoryRouter,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import App from '../App'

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

function getCurrentParams() {
  const url = screen.getByTestId('current-url').textContent
  return new URLSearchParams(url.split('?')[1])
}

function getOpenDialog() {
  return screen.getByRole('dialog')
}

function expectDialogClosed() {
  expect(
    document.querySelector('dialog[open]')
  ).not.toBeInTheDocument()
}

describe('Native photo lightbox contract', () => {
  it('does not open a dialog without photoId', () => {
    renderGallery()
    expectDialogClosed()
  })

  it('opens the selected photo when its card is clicked', async () => {
    const user = userEvent.setup()
    renderGallery()

    await user.click(
      screen.getByRole('button', {
        name: 'Open Mountain Landscape',
      })
    )

    const dialog = getOpenDialog()

    expect(dialog.tagName).toBe('DIALOG')
    expect(dialog).toHaveAttribute('open')
  })

  it('adds photoId to the URL when opening a photo', async () => {
    const user = userEvent.setup()
    renderGallery()

    await user.click(
      screen.getByRole('button', {
        name: 'Open Mountain Landscape',
      })
    )

    expect(getCurrentParams().get('photoId')).toBe('photo-01')
  })

  it('opens the correct photo from a direct URL', () => {
    renderGallery('/gallery?photoId=photo-01')

    const dialog = getOpenDialog()

    expect(
      within(dialog).getByRole('heading', {
        name: 'Mountain Landscape',
      })
    ).toBeInTheDocument()
  })

  it('displays the selected photo image', () => {
    renderGallery('/gallery?photoId=photo-02')

    const dialog = getOpenDialog()

    expect(
      within(dialog).getByRole('img', {
        name: 'A path surrounded by forest',
      })
    ).toBeInTheDocument()
  })

  it('preserves the selected category when opening a photo', async () => {
    const user = userEvent.setup()
    renderGallery('/gallery?category=nature')

    await user.click(
      screen.getByRole('button', {
        name: 'Open Mountain Landscape',
      })
    )

    const params = getCurrentParams()

    expect(params.get('category')).toBe('nature')
    expect(params.get('photoId')).toBe('photo-01')
  })

  it('closes the dialog through its close button', async () => {
    const user = userEvent.setup()
    renderGallery('/gallery?photoId=photo-01')

    await user.click(
      within(getOpenDialog()).getByRole('button', {
        name: 'Close lightbox',
      })
    )

    await waitFor(() => {
      expectDialogClosed()
    })

    expect(getCurrentParams().has('photoId')).toBe(false)
  })

  it('preserves category and unrelated parameters when closing', async () => {
    const user = userEvent.setup()

    renderGallery(
      '/gallery?category=nature&photoId=photo-01&source=archive'
    )

    await user.click(
      within(getOpenDialog()).getByRole('button', {
        name: 'Close lightbox',
      })
    )

    const params = getCurrentParams()

    expect(params.get('category')).toBe('nature')
    expect(params.get('source')).toBe('archive')
    expect(params.has('photoId')).toBe(false)
  })

  it('handles the native dialog cancel event', async () => {
    renderGallery('/gallery?photoId=photo-01')

    fireEvent(
      getOpenDialog(),
      new Event('cancel', {
        cancelable: true,
      })
    )

    await waitFor(() => {
      expectDialogClosed()
      expect(getCurrentParams().has('photoId')).toBe(false)
    })
  })

  it('handles invalid photo identifiers safely', () => {
    renderGallery('/gallery?photoId=invalid')
    expectDialogClosed()

    expect(
      screen.getByRole('heading', {
        name: 'Gallery',
      })
    ).toBeInTheDocument()
  })

  it('provides an accessible dialog name', () => {
    renderGallery('/gallery?photoId=photo-01')

    expect(getOpenDialog()).toHaveAccessibleName(
      'Mountain Landscape'
    )
  })

  it('restores the dialog through browser history', async () => {
    const user = userEvent.setup()
    renderGallery()

    await user.click(
      screen.getByRole('button', {
        name: 'Open Mountain Landscape',
      })
    )

    expect(getOpenDialog()).toHaveAttribute('open')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Test Back',
      })
    )

    await waitFor(() => {
      expectDialogClosed()
    })

    await user.click(
      screen.getByRole('button', {
        name: 'Test Forward',
      })
    )

    await waitFor(() => {
      expect(getOpenDialog()).toHaveAttribute('open')
    })
  })
})
