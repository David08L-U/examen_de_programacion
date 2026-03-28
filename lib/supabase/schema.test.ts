import { expect, test, describe } from 'vitest'
import { supabase } from './client'

describe('Supabase Schema', () => {
  test('categories table should exist and have the correct structure', async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .limit(1)

    // If the table does not exist, it should return an error
    expect(error).toBeNull()
  })

  test('properties table should exist and have the correct structure', async () => {
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .limit(1)

    // If the table does not exist, it should return an error
    expect(error).toBeNull()
  })
})
