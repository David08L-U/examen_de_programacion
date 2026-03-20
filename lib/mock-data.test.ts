import { describe, it, expect } from 'vitest'
import { properties } from './mock-data'

describe('Mock Data', () => {
  it('should have a list of properties', () => {
    expect(properties).toBeDefined()
    expect(Array.isArray(properties)).toBe(true)
    expect(properties.length).toBeGreaterThan(0)
  })

  it('should have the required fields for each property', () => {
    const property = properties[0]
    expect(property).toHaveProperty('id')
    expect(property).toHaveProperty('title')
    expect(property).toHaveProperty('price')
    expect(property).toHaveProperty('location')
    expect(property).toHaveProperty('type')
    expect(property).toHaveProperty('beds')
    expect(property).toHaveProperty('baths')
    expect(property).toHaveProperty('sqft')
    expect(property).toHaveProperty('image')
  })
})
