// Types for the SaluLink Chronic Treatment App

export interface Condition {
  condition: string
  icdCode: string
  description: string
}

export interface Treatment {
  condition: string
  diagnosticProcedure: string
  diagnosticCode: string
  diagnosticCoverage: number
  ongoingProcedure: string
  ongoingCode: string
  ongoingCoverage: number
  specialistsPerYear: number
}

export interface Medicine {
  condition: string
  cdaCore: string
  cdaExecutive: string
  medicineClass: string
  activeIngredient: string
  medicineName: string
}

export interface PatientCase {
  id: string
  patientNotes: string
  confirmedCondition?: Condition
  selectedTreatments: Treatment[]
  selectedMedicines: Medicine[]
  evidence: Evidence[]
  createdAt: Date
  updatedAt: Date
}

export interface Evidence {
  id: string
  treatmentId: string
  type: 'image' | 'note'
  content: string
  uploadedAt: Date
}

export interface AnalysisResult {
  suggestedConditions: Condition[]
  confidence: number
}

export type MedicalAidPlan = 'CORE' | 'PRIORITY' | 'SAVER' | 'EXECUTIVE' | 'COMPREHENSIVE'

export interface AppState {
  currentCase: PatientCase | null
  cases: PatientCase[]
  isAnalyzing: boolean
  analysisResult: AnalysisResult | null
  selectedPlan: MedicalAidPlan
}
