"use client"

import { UserRow } from "@/components/admin/UserRow"
import { User } from "@/types/user"

const mockUsers: User[] = [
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
  return (
    <div className="p-8 space-y-4 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-8 text-nordic">User Row Component Test</h1>
      <div className="border border-gray-100 rounded-lg overflow-hidden shadow-sm">
        {mockUsers.map(user => (
          <UserRow key={user.id} user={user} />
        ))}
      </div>
      
      <div className="mt-12 p-6 bg-clear-day rounded-lg border border-mosque/20">
        <h2 className="text-lg font-semibold text-mosque mb-2">Design Verification Checklist:</h2>
        <ul className="list-disc ml-5 space-y-2 text-nordic/80 text-sm">
          <li><strong>Minimalist Luxury:</strong> Generous padding, clean typography, subtle borders.</li>
          <li><strong>Brand Colors:</strong> Mosque (#006655) for icons/buttons, Clear Day background on hover.</li>
          <li><strong>Responsiveness:</strong> Cards should stack on mobile, rows on desktop.</li>
          <li><strong>Components:</strong> Avatar with status dot, Badges for IDs, Role icons.</li>
          <li><strong>Interactions:</strong> "Change Role" button with dropdown menu.</li>
        </ul>
      </div>
    </div>
  )
}
