'use client'

import { useState } from 'react'
import { Send, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PatientNotesInputProps {
  onAnalyze: (notes: string) => void
  isAnalyzing: boolean
  placeholder?: string
}

export default function PatientNotesInput({
  onAnalyze,
  isAnalyzing,
  placeholder = "Enter patient notes, symptoms, medical history, and initial observations..."
}: PatientNotesInputProps) {
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (notes.trim() && !isAnalyzing) {
      onAnalyze(notes.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit(e)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Patient Notes:</h2>
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={isAnalyzing}
            className={cn(
              "w-full h-48 px-4 py-3 border-2 border-gray-200 rounded-2xl resize-none",
              "focus:border-blue-500 focus:outline-none transition-colors",
              "placeholder:text-gray-400 text-gray-700",
              isAnalyzing && "opacity-50 cursor-not-allowed"
            )}
          />
          
          {/* Character count */}
          <div className="absolute bottom-3 right-3 text-xs text-gray-400">
            {notes.length} characters
          </div>
        </div>

        {/* Analyze Button */}
        <div className="mt-4 flex justify-center">
          <button
            type="submit"
            disabled={!notes.trim() || isAnalyzing}
            className={cn(
              "flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition-all",
              "bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed",
              "shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            )}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Analyse Note</span>
              </>
            )}
          </button>
        </div>

        {/* Keyboard shortcut hint */}
        <div className="mt-2 text-center text-xs text-gray-500">
          Press Cmd+Enter (Mac) or Ctrl+Enter (Windows) to analyze
        </div>
      </form>
    </div>
  )
}
