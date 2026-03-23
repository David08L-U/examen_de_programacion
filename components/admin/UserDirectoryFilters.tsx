import React from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

interface UserDirectoryFiltersProps {
  onRoleChange: (role: string) => void
  onSearchChange: (search: string) => void
}

/**
 * UserDirectoryFilters component provides the filtering UI for the user directory.
 * Includes role-based tabs and a search bar.
 * 
 * @param {UserDirectoryFiltersProps} props - The component props.
 * @param {Function} props.onRoleChange - Callback for when the role tab changes.
 * @param {Function} props.onSearchChange - Callback for when the search input changes.
 * @returns {JSX.Element} The rendered filters component.
 */
export function UserDirectoryFilters({ onRoleChange, onSearchChange }: UserDirectoryFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6">
      <div className="flex-1">
        <Tabs defaultValue="all" onValueChange={onRoleChange}>
          <TabsList variant="line" className="bg-transparent h-10">
            <TabsTrigger value="all" className="px-4 py-2 text-sm">
              All Users
            </TabsTrigger>
            <TabsTrigger value="agent" className="px-4 py-2 text-sm">
              Agents
            </TabsTrigger>
            <TabsTrigger value="broker" className="px-4 py-2 text-sm">
              Brokers
            </TabsTrigger>
            <TabsTrigger value="admin" className="px-4 py-2 text-sm">
              Admins
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      
      <div className="relative w-full md:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input 
          placeholder="Search users..." 
          className="pl-10 h-10 border-gray-200 focus:border-mosque focus:ring-mosque/20"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  )
}
