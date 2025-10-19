'use client'

import { useState } from 'react'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { Condition } from '@/types'
import { cn } from '@/lib/utils'

interface ConditionConfirmationProps {
  suggestedConditions: Condition[]
  onConfirm: (condition: Condition) => void
  onBack: () => void
}

export default function ConditionConfirmation({
  suggestedConditions,
  onConfirm,
  onBack
}: ConditionConfirmationProps) {
  const [selectedCondition, setSelectedCondition] = useState<Condition | null>(null)
  const [isExpanded, setIsExpanded] = useState(false)

  const handleConfirm = () => {
    if (selectedCondition) {
      onConfirm(selectedCondition)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Confirm Condition</h2>
          <p className="text-sm text-gray-600 mt-1">
            Please review and confirm the suggested condition based on the patient notes.
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Condition Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-700">Suggested Conditions:</h3>
            
            <div className="space-y-3">
              {suggestedConditions.map((condition, index) => (
                <div
                  key={index}
                  className={cn(
                    "border-2 rounded-xl p-4 cursor-pointer transition-all",
                    selectedCondition?.condition === condition.condition
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  )}
                  onClick={() => setSelectedCondition(condition)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                          selectedCondition?.condition === condition.condition
                            ? "border-blue-500 bg-blue-500"
                            : "border-gray-300"
                        )}>
                          {selectedCondition?.condition === condition.condition && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <h4 className="font-semibold text-gray-800">{condition.condition}</h4>
                      </div>
                      <div className="mt-2 ml-8 space-y-1">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">ICD-10 Code:</span> {condition.icdCode}
                        </p>
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Description:</span> {condition.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Options */}
          <div className="mt-6">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  Hide Additional Options
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  Show Additional Options
                </>
              )}
            </button>

            {isExpanded && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-3">
                  If none of the suggested conditions match, you can:
                </p>
                <ul className="text-sm text-gray-600 space-y-1 ml-4">
                  <li>• Review the patient notes for additional symptoms</li>
                  <li>• Consider multiple conditions if applicable</li>
                  <li>• Contact a specialist for complex cases</li>
                </ul>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={onBack}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Back to Notes
            </button>
            <button
              onClick={handleConfirm}
              disabled={!selectedCondition}
              className={cn(
                "px-6 py-3 rounded-xl font-medium transition-all",
                "bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed",
                "shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              )}
            >
              Confirm Condition
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
