import { User } from '@/types/user'

interface UserRowProps {
  user: User
}

export function UserRow({ user }: UserRowProps) {
  const formatCurrency = (value?: number) => {
    if (value === undefined) return '-'
    if (value === 0) return '-'
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    }
    return `$${value.toLocaleString()}`
  }

  return (
    <div>
      <div>
        <span>{user.name}</span>
        <span>{user.email}</span>
        <span>{user.id}</span>
      </div>
      <div>
        <span>{user.role}</span>
        <span>{user.status}</span>
      </div>
      <div>
        <span>{user.properties}</span>
        <span>{formatCurrency(user.salesYTD)}</span>
      </div>
    </div>
  )
}
