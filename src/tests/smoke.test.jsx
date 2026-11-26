import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

describe('Testing environment', () => {
  it('renders a React component successfully', () => {
    render(<h1>Photo and Evidence Gallery</h1>)

    expect(
      screen.getByRole('heading', {
        name: 'Photo and Evidence Gallery',
      })
    ).toBeInTheDocument()
  })
})
