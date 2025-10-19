'use client'

import { cn } from '@/lib/utils'

interface AuthiBrandingProps {
  className?: string
}

export default function AuthiBranding({ className }: AuthiBrandingProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {/* Authi Logo/Icon */}
      <div className="relative">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-purple-600 font-bold text-lg">A</span>
          </div>
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl blur-md opacity-30 -z-10"></div>
      </div>

      {/* Authi Text */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Authi 1.0</h2>
        <p className="text-sm text-gray-600">ICD-10 Mapping & PMB Compliance</p>
      </div>
    </div>
  )
}
