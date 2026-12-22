import { afterEach, describe, expect, it, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe('Supabase client', () => {
  it('throws an error when environment configuration is missing', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '')
    vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', '')

    await expect(import('./client')).rejects.toThrow(
      'Supabase configuration is missing.',
    )
  })

  it('creates a Supabase client when configuration is present', async () => {
    vi.stubEnv(
      'VITE_SUPABASE_URL',
      'https://example.supabase.co',
    )
    vi.stubEnv(
      'VITE_SUPABASE_PUBLISHABLE_KEY',
      'sb_publishable_test',
    )

    const { supabase } = await import('./client')

    expect(supabase).toBeDefined()
    expect(supabase.auth).toBeDefined()
  })
})
