'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import PatientNotesInput from '@/components/PatientNotesInput'
import ConditionConfirmation from '@/components/ConditionConfirmation'
import AuthiBranding from '@/components/AuthiBranding'
import DemoStatusPanel from '@/components/DemoStatusPanel'
import { 
  PatientCase, 
  Condition, 
  AnalysisResult, 
  MedicalAidPlan 
} from '@/types'
import { DataService } from '@/services/dataService'
import { ClinicalBERTService } from '@/services/clinicalBERTService'
import { AuthiService } from '@/services/authiService'

type AppStep = 'notes' | 'confirmation' | 'treatments' | 'medicines' | 'summary'

export default function Home() {
  const [currentStep, setCurrentStep] = useState<AppStep>('notes')
  const [currentCase, setCurrentCase] = useState<PatientCase | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [selectedPlan, setSelectedPlan] = useState<MedicalAidPlan>('COMPREHENSIVE')

  // Initialize services
  useEffect(() => {
    const initializeServices = async () => {
      try {
        const dataService = DataService.getInstance()
        await dataService.loadData()
        console.log('Data services initialized successfully')
      } catch (error) {
        console.error('Failed to initialize services:', error)
      }
    }

    initializeServices()
  }, [])

  const handleAnalyzeNotes = async (notes: string) => {
    setIsAnalyzing(true)
    
    try {
      const clinicalBERT = ClinicalBERTService.getInstance()
      const result = await clinicalBERT.analyzeNotes(notes)
      
      setAnalysisResult(result)
      
      // Create new case
      const newCase: PatientCase = {
        id: Date.now().toString(),
        patientNotes: notes,
        selectedTreatments: [],
        selectedMedicines: [],
        evidence: [],
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      setCurrentCase(newCase)
      setCurrentStep('confirmation')
    } catch (error) {
      console.error('Analysis failed:', error)
      alert('Analysis failed. Please try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleConfirmCondition = (condition: Condition) => {
    if (currentCase) {
      const updatedCase = {
        ...currentCase,
        confirmedCondition: condition,
        updatedAt: new Date()
      }
      setCurrentCase(updatedCase)
      setCurrentStep('treatments')
    }
  }

  const handleBackToNotes = () => {
    setCurrentStep('notes')
    setAnalysisResult(null)
  }

  const handleCreateNewCase = () => {
    setCurrentCase(null)
    setCurrentStep('notes')
    setAnalysisResult(null)
  }

  const handleViewCases = () => {
    // TODO: Implement case viewing
    console.log('View cases clicked')
  }

  const handleClearConversations = () => {
    setCurrentCase(null)
    setCurrentStep('notes')
    setAnalysisResult(null)
  }

  const handleToggleTheme = () => {
    // TODO: Implement theme toggle
    console.log('Toggle theme clicked')
  }

  const handleMyAccount = () => {
    // TODO: Implement account management
    console.log('My account clicked')
  }

  const handleUpdatesFAQ = () => {
    // TODO: Implement updates and FAQ
    console.log('Updates & FAQ clicked')
  }

  const handleLogout = () => {
    // TODO: Implement logout
    console.log('Logout clicked')
  }

  const renderMainContent = () => {
    switch (currentStep) {
      case 'notes':
        return (
          <PatientNotesInput
            onAnalyze={handleAnalyzeNotes}
            isAnalyzing={isAnalyzing}
          />
        )
      
      case 'confirmation':
        return (
          <ConditionConfirmation
            suggestedConditions={analysisResult?.suggestedConditions || []}
            onConfirm={handleConfirmCondition}
            onBack={handleBackToNotes}
          />
        )
      
      case 'treatments':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Treatment Protocols
            </h2>
            <p className="text-gray-600 mb-8">
              Treatment selection interface coming soon...
            </p>
            <DemoStatusPanel />
          </div>
        )
      
      case 'medicines':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Medicine Recommendations
            </h2>
            <p className="text-gray-600 mb-8">
              Medicine selection interface coming soon...
            </p>
            <DemoStatusPanel />
          </div>
        )
      
      case 'summary':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Claim Summary
            </h2>
            <p className="text-gray-600 mb-8">
              Claim summary interface coming soon...
            </p>
            <DemoStatusPanel />
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar
        onCreateNewCase={handleCreateNewCase}
        onViewCases={handleViewCases}
        onClearConversations={handleClearConversations}
        onToggleTheme={handleToggleTheme}
        onMyAccount={handleMyAccount}
        onUpdatesFAQ={handleUpdatesFAQ}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                SaluLink Chronic Treatment App
              </h1>
              <p className="text-gray-600 mt-1">
                Document, code, and manage chronic cardiovascular and endocrine conditions
              </p>
            </div>
            <AuthiBranding />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-8 overflow-auto">
          {renderMainContent()}
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div>
              <span className="font-medium">Current Plan:</span> {selectedPlan}
            </div>
            <div>
              Does not submit requests to medical aids
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}