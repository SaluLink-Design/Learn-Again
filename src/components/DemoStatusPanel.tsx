'use client'

import { useState } from 'react'
import { CheckCircle, AlertCircle, Info } from 'lucide-react'

interface DemoStatusProps {
  step: string
  status: 'completed' | 'in-progress' | 'pending'
  description: string
}

function DemoStatus({ step, status, description }: DemoStatusProps) {
  const getIcon = () => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'in-progress':
        return <AlertCircle className="w-5 h-5 text-blue-500" />
      default:
        return <Info className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case 'completed':
        return 'text-green-600'
      case 'in-progress':
        return 'text-blue-600'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
      {getIcon()}
      <div>
        <h3 className={`font-semibold ${getStatusColor()}`}>{step}</h3>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
      </div>
    </div>
  )
}

export default function DemoStatusPanel() {
  const [currentStep] = useState('confirmation')

  const steps = [
    {
      step: 'Patient Notes Input',
      status: 'completed' as const,
      description: 'Enter patient notes and symptoms for AI analysis'
    },
    {
      step: 'ClinicalBERT Analysis',
      status: 'completed' as const,
      description: 'AI analyzes notes to identify potential conditions'
    },
    {
      step: 'Condition Confirmation',
      status: currentStep === 'confirmation' ? 'in-progress' as const : 'pending' as const,
      description: 'Review and confirm suggested conditions with ICD-10 codes'
    },
    {
      step: 'Treatment Protocols',
      status: 'pending' as const,
      description: 'Select diagnostic and ongoing management procedures'
    },
    {
      step: 'Evidence Upload',
      status: 'pending' as const,
      description: 'Upload supporting documentation for treatments'
    },
    {
      step: 'Medicine Selection',
      status: 'pending' as const,
      description: 'Choose appropriate medications based on medical aid plan'
    },
    {
      step: 'Claim Summary',
      status: 'pending' as const,
      description: 'Generate PMB-compliant claim document'
    }
  ]

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">SaluLink Chronic Treatment App</h2>
        <p className="text-gray-600 mb-6">
          Current implementation status and workflow progress
        </p>
        
        <div className="space-y-3">
          {steps.map((step, index) => (
            <DemoStatus
              key={index}
              step={step.step}
              status={step.status}
              description={step.description}
            />
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-2">🚀 Ready to Test</h3>
          <p className="text-sm text-blue-700">
            The app is now running with patient note analysis and condition confirmation features. 
            Try entering patient notes to see the ClinicalBERT analysis in action!
          </p>
        </div>
      </div>
    </div>
  )
}
