import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { UserRow } from './UserRow'
import { User } from '@/types/user'

const mockUser: User = {
  id: 'USR-2941',
  name: 'Sarah Miller',
  email: 'sarah.miller@luxuryestates.com',
  role: 'Broker',
  status: 'Active',
  avatar: 'https://i.pravatar.cc/150?u=USR-2941',
  properties: 24,
  salesYTD: 4200000,
}

describe('UserRow', () => {
  it('renders user details correctly', () => {
    render(<UserRow user={mockUser} />)
    
    expect(screen.getByText('Sarah Miller')).toBeInTheDocument()
    expect(screen.getByText('sarah.miller@luxuryestates.com')).toBeInTheDocument()
    expect(screen.getByText('USR-2941')).toBeInTheDocument()
  })

  it('renders role and status', () => {
    render(<UserRow user={mockUser} />)
    
    expect(screen.getByText('Broker')).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('renders performance metrics', () => {
    render(<UserRow user={mockUser} />)
    
    expect(screen.getByText('24')).toBeInTheDocument()
    expect(screen.getByText('$4.2M')).toBeInTheDocument()
  })
})
