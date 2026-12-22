
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Application', () => {
  it('renders the Client Workspace heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: 'Client Workspace',
      }),
    ).toBeInTheDocument()
  })

  it('renders the independent demonstration label', () => {
    render(<App />)

    expect(
      screen.getByText('INDEPENDENT DEMONSTRATION'),
    ).toBeInTheDocument()
  })

  it('renders the workspace description', () => {
    render(<App />)

    expect(
      screen.getByText(
        /A central workspace for client relationships, onboarding, projects and support./,
      ),
    ).toBeInTheDocument()
  })

  it('renders the application development status', () => {
    render(<App />)

    expect(
      screen.getByText(
        'Application foundation in development',
      ),
    ).toBeInTheDocument()
  })
})
