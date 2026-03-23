"use client"

import { useState } from "react"
import { UserRow } from "@/components/admin/UserRow"
import { UserDirectoryHeader } from "@/components/admin/UserDirectoryHeader"
import { UserDirectoryGrid } from "@/components/admin/UserDirectoryGrid"
import { UserDirectoryFilters } from "@/components/admin/UserDirectoryFilters"
import { UserDirectoryPagination } from "@/components/admin/UserDirectoryPagination"
import { User } from "@/types/user"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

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
  const [page, setPage] = useState(1)

  const filteredUsers = initialUsers.filter(user => {
    const matchesRole = role === "all" || user.role.toLowerCase() === role
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                          user.email.toLowerCase().includes(search.toLowerCase())
    return matchesRole && matchesSearch
  })

  return (
    <div className="p-8 max-w-5xl mx-auto min-h-screen bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-nordic mb-2">Users Directory</h1>
          <p className="text-gray-500">Manage platform users, roles, and administrative permissions.</p>
        </div>
        <Button className="bg-mosque hover:bg-mosque/90 text-white flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add User
        </Button>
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

      <UserDirectoryPagination 
        currentPage={page} 
        totalPages={3} 
        onPageChange={setPage} 
      />
      
      <div className="mt-12 p-6 bg-clear-day rounded-lg border border-mosque/20">
        <h2 className="text-lg font-semibold text-mosque mb-2">Design Verification Checklist (Final):</h2>
        <ul className="list-disc ml-5 space-y-2 text-nordic/80 text-sm">
          <li><strong>Layout:</strong> Full directory view with filters, header, grid, and pagination.</li>
          <li><strong>Add User:</strong> Button styled with Mosque color at the top right.</li>
          <li><strong>Pagination:</strong> Shows current page and allows Next/Previous navigation.</li>
          <li><strong>Dark Mode:</strong> All components should support dark mode (Shadcn default).</li>
          <li><strong>Accessibility:</strong> ARIA labels and semantic HTML (row, navigation, buttons).</li>
        </ul>
      </div>
    </div>
  )
}
