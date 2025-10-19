'use client'

import { useState } from 'react'
import { 
  Trash2, 
  Sun, 
  User, 
  ArrowSquareOut, 
  SignOut,
  Plus,
  Eye
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  onCreateNewCase: () => void
  onViewCases: () => void
  onClearConversations: () => void
  onToggleTheme: () => void
  onMyAccount: () => void
  onUpdatesFAQ: () => void
  onLogout: () => void
}

export default function Sidebar({
  onCreateNewCase,
  onViewCases,
  onClearConversations,
  onToggleTheme,
  onMyAccount,
  onUpdatesFAQ,
  onLogout
}: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(true)

  const menuItems = [
    {
      icon: Trash2,
      label: 'Clear conversations',
      onClick: onClearConversations,
      className: 'text-red-600 hover:text-red-700'
    },
    {
      icon: Sun,
      label: 'Light mode',
      onClick: onToggleTheme,
      className: 'text-yellow-600 hover:text-yellow-700'
    },
    {
      icon: User,
      label: 'My account',
      onClick: onMyAccount,
      className: 'text-blue-600 hover:text-blue-700'
    },
    {
      icon: ArrowSquareOut,
      label: 'Updates & FAQ',
      onClick: onUpdatesFAQ,
      className: 'text-green-600 hover:text-green-700'
    },
    {
      icon: SignOut,
      label: 'Log out',
      onClick: onLogout,
      className: 'text-gray-600 hover:text-gray-700'
    }
  ]

  return (
    <div className={cn(
      "flex flex-col bg-gradient-to-b from-gray-100 to-gray-200 border-r border-gray-300 transition-all duration-300",
      isExpanded ? "w-72" : "w-16"
    )}>
      {/* Header */}
      <div className="p-5">
        <div className="flex items-center justify-between">
          {isExpanded && (
            <h1 className="text-xl font-bold text-gray-800">SaluLink</h1>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg hover:bg-gray-300 transition-colors"
            aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
          >
            <div className="w-4 h-4 bg-gray-600 rounded"></div>
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-5 space-y-3">
        <button
          onClick={onViewCases}
          className="w-full flex items-center gap-3 px-4 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors"
        >
          <Eye className="w-5 h-5" />
          {isExpanded && <span className="font-medium">View Cases</span>}
        </button>
        
        <button
          onClick={onCreateNewCase}
          className="w-full flex items-center gap-3 px-4 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors"
        >
          <Plus className="w-5 h-5" />
          {isExpanded && <span className="font-medium">New Case</span>}
        </button>
      </div>

      {/* Menu Items */}
      <div className="flex-1 px-5 py-5">
        <div className="space-y-1">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-300 transition-colors",
                item.className
              )}
            >
              <item.icon className="w-5 h-5" />
              {isExpanded && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
