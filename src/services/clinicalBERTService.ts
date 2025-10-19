import { AnalysisResult, Condition } from '@/types'

// ClinicalBERT service for analyzing patient notes
export class ClinicalBERTService {
  private static instance: ClinicalBERTService

  private constructor() {}

  static getInstance(): ClinicalBERTService {
    if (!ClinicalBERTService.instance) {
      ClinicalBERTService.instance = new ClinicalBERTService()
    }
    return ClinicalBERTService.instance
  }

  async analyzeNotes(notes: string): Promise<AnalysisResult> {
    // For now, we'll implement a simple keyword-based analysis
    // In a real implementation, this would call the ClinicalBERT model
    const suggestedConditions = this.extractConditionsFromNotes(notes)
    
    return {
      suggestedConditions,
      confidence: this.calculateConfidence(suggestedConditions, notes)
    }
  }

  private extractConditionsFromNotes(notes: string): Condition[] {
    const conditions: Condition[] = []
    const lowerNotes = notes.toLowerCase()

    // Cardiovascular conditions
    const cardiovascularKeywords = {
      'Cardiac Failure': ['heart failure', 'cardiac failure', 'congestive heart failure', 'chf', 'left ventricular failure'],
      'Cardiomyopathy': ['cardiomyopathy', 'dilated cardiomyopathy', 'hypertrophic cardiomyopathy'],
      'Coronary Artery Disease': ['coronary artery disease', 'cad', 'angina', 'myocardial infarction', 'heart attack'],
      'Dysrhythmias': ['arrhythmia', 'atrial fibrillation', 'afib', 'ventricular tachycardia', 'heart rhythm'],
      'Haemophilia': ['haemophilia', 'hemophilia', 'bleeding disorder', 'factor viii', 'factor ix'],
      'Hyperlipidaemia': ['hyperlipidemia', 'high cholesterol', 'dyslipidemia', 'lipid disorder'],
      'Hypertension': ['hypertension', 'high blood pressure', 'htn', 'elevated blood pressure']
    }

    // Endocrine conditions
    const endocrineKeywords = {
      'Diabetes Insipidus': ['diabetes insipidus', 'di', 'vasopressin deficiency'],
      'Diabetes Mellitus Type 1': ['diabetes mellitus type 1', 'type 1 diabetes', 'insulin dependent diabetes', 'iddm'],
      'Diabetes Mellitus Type 2': ['diabetes mellitus type 2', 'type 2 diabetes', 'non-insulin dependent diabetes', 'niddm']
    }

    const allKeywords = { ...cardiovascularKeywords, ...endocrineKeywords }

    for (const [condition, keywords] of Object.entries(allKeywords)) {
      for (const keyword of keywords) {
        if (lowerNotes.includes(keyword)) {
          // Find the condition in our data
          const conditionData = this.findConditionByName(condition)
          if (conditionData && !conditions.find(c => c.condition === condition)) {
            conditions.push(conditionData)
          }
          break
        }
      }
    }

    return conditions
  }

  private findConditionByName(name: string): Condition | null {
    // This would typically query the DataService
    // For now, return a mock condition
    return {
      condition: name,
      icdCode: this.getMockICDCode(name),
      description: this.getMockDescription(name)
    }
  }

  private getMockICDCode(condition: string): string {
    const mockCodes: Record<string, string> = {
      'Cardiac Failure': 'I50.9',
      'Cardiomyopathy': 'I42.9',
      'Coronary Artery Disease': 'I25.9',
      'Dysrhythmias': 'I48.9',
      'Haemophilia': 'D66',
      'Hyperlipidaemia': 'E78.5',
      'Hypertension': 'I10',
      'Diabetes Insipidus': 'E23.2',
      'Diabetes Mellitus Type 1': 'E10.9',
      'Diabetes Mellitus Type 2': 'E11.9'
    }
    return mockCodes[condition] || 'Unknown'
  }

  private getMockDescription(condition: string): string {
    const mockDescriptions: Record<string, string> = {
      'Cardiac Failure': 'Heart failure, unspecified',
      'Cardiomyopathy': 'Cardiomyopathy, unspecified',
      'Coronary Artery Disease': 'Chronic ischaemic heart disease, unspecified',
      'Dysrhythmias': 'Atrial fibrillation and atrial flutter, unspecified',
      'Haemophilia': 'Hereditary factor VIII deficiency',
      'Hyperlipidaemia': 'Hyperlipidaemia, unspecified',
      'Hypertension': 'Essential (primary) hypertension',
      'Diabetes Insipidus': 'Diabetes insipidus',
      'Diabetes Mellitus Type 1': 'Insulin-dependent diabetes mellitus without complications',
      'Diabetes Mellitus Type 2': 'Non-insulin-dependent diabetes mellitus without complications'
    }
    return mockDescriptions[condition] || 'Unknown condition'
  }

  private calculateConfidence(conditions: Condition[], notes: string): number {
    if (conditions.length === 0) return 0
    
    // Simple confidence calculation based on keyword matches
    const totalKeywords = conditions.length * 3 // Assume 3 keywords per condition
    const matchedKeywords = conditions.length
    
    return Math.min(0.95, matchedKeywords / totalKeywords + 0.3)
  }
}
