"use client"

import { useState } from "react"
import { UserRow } from "@/components/admin/UserRow"
import { UserDirectoryHeader } from "@/components/admin/UserDirectoryHeader"
import { UserDirectoryGrid } from "@/components/admin/UserDirectoryGrid"
import { UserDirectoryFilters } from "@/components/admin/UserDirectoryFilters"
import { User } from "@/types/user"

const initialUsers: User[] = [
  {
    id: "USR-2941",
    name: "Sarah Miller",
    email: "sarah.miller@luxuryestates.com",
    role: "Broker",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=USR-2941",
    properties: 24,
    salesYTD: 4200000,
  },
  {
    id: "USR-2942",
    name: "John Smith",
    email: "john.smith@luxuryestates.com",
    role: "Administrator",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?u=USR-2942",
    properties: 0,
    salesYTD: 0,
  },
  {
    id: "USR-2943",
    name: "Elena Rodriguez",
    email: "elena.r@luxuryestates.com",
    role: "Agent",
    status: "Pending",
    avatar: "https://i.pravatar.cc/150?u=USR-2943",
    properties: 12,
    salesYTD: 1800000,
  },
  {
    id: "USR-2944",
    name: "Michael Chen",
    email: "m.chen@luxuryestates.com",
    role: "Viewer",
    status: "Suspended",
    avatar: "https://i.pravatar.cc/150?u=USR-2944",
    properties: 0,
    salesYTD: 0,
  }
]

export default function UsersTestPage() {
  const [role, setRole] = useState("all")
  const [search, setSearch] = useState("")

  const filteredUsers = initialUsers.filter(user => {
    const matchesRole = role === "all" || user.role.toLowerCase() === role
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                          user.email.toLowerCase().includes(search.toLowerCase())
    return matchesRole && matchesSearch
  })

  return (
    <div className="p-8 max-w-5xl mx-auto min-h-screen bg-white">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-nordic mb-2">Users Directory</h1>
          <p className="text-gray-500">Manage platform users, roles, and administrative permissions.</p>
        </div>
      </div>

      <UserDirectoryFilters 
        onRoleChange={setRole} 
        onSearchChange={setSearch} 
      />

      <div className="mt-4">
        <UserDirectoryHeader />
        <UserDirectoryGrid>
          {filteredUsers.length > 0 ? (
            filteredUsers.map(user => (
              <UserRow key={user.id} user={user} />
            ))
          ) : null}
        </UserDirectoryGrid>
      </div>
      
      <div className="mt-12 p-6 bg-clear-day rounded-lg border border-mosque/20">
        <h2 className="text-lg font-semibold text-mosque mb-2">Design Verification Checklist (Phase 3):</h2>
        <ul className="list-disc ml-5 space-y-2 text-nordic/80 text-sm">
          <li><strong>Layout:</strong> Proper spacing between filters, header, and grid.</li>
          <li><strong>Header:</strong> Columns align with the UserRow content on desktop.</li>
          <li><strong>Filtering:</strong> Role tabs and Search bar should filter the users list (simulated here).</li>
          <li><strong>Empty State:</strong> If no users match search, an empty state message should appear.</li>
        </ul>
      </div>
    </div>
  )
}
