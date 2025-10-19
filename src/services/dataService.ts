import { Condition, Treatment, Medicine } from '@/types'

// Service for loading and managing CSV data
export class DataService {
  private static instance: DataService
  private conditions: Condition[] = []
  private treatments: Treatment[] = []
  private medicines: Medicine[] = []

  private constructor() {}

  static getInstance(): DataService {
    if (!DataService.instance) {
      DataService.instance = new DataService()
    }
    return DataService.instance
  }

  async loadData(): Promise<void> {
    try {
      // Load cardiovascular conditions
      const cardioConditionsResponse = await fetch('/data/Cardiovascular CONDITIONS.csv')
      const cardioConditionsText = await cardioConditionsResponse.text()
      this.conditions.push(...this.parseConditions(cardioConditionsText))

      // Load endocrine conditions
      const endocrineConditionsResponse = await fetch('/data/Endocrine CONDITIONS.csv')
      const endocrineConditionsText = await endocrineConditionsResponse.text()
      this.conditions.push(...this.parseConditions(endocrineConditionsText))

      // Load cardiovascular treatments
      const cardioTreatmentsResponse = await fetch('/data/Cardiovascular TREATMENT.csv')
      const cardioTreatmentsText = await cardioTreatmentsResponse.text()
      this.treatments.push(...this.parseTreatments(cardioTreatmentsText))

      // Load endocrine treatments
      const endocrineTreatmentsResponse = await fetch('/data/Endocrine TREATMENT.csv')
      const endocrineTreatmentsText = await endocrineTreatmentsResponse.text()
      this.treatments.push(...this.parseTreatments(endocrineTreatmentsText))

      // Load cardiovascular medicines
      const cardioMedicinesResponse = await fetch('/data/Cardiovascular MEDICINE.csv')
      const cardioMedicinesText = await cardioMedicinesResponse.text()
      this.medicines.push(...this.parseMedicines(cardioMedicinesText))

      // Load endocrine medicines
      const endocrineMedicinesResponse = await fetch('/data/Endocrine MEDICINE.csv')
      const endocrineMedicinesText = await endocrineMedicinesResponse.text()
      this.medicines.push(...this.parseMedicines(endocrineMedicinesText))
    } catch (error) {
      console.error('Error loading data:', error)
      throw error
    }
  }

  private parseConditions(csvText: string): Condition[] {
    const lines = csvText.split('\n')
    return lines.slice(1).map(line => {
      const [condition, icdCode, description] = line.split(',')
      return {
        condition: condition?.trim() || '',
        icdCode: icdCode?.trim() || '',
        description: description?.trim() || ''
      }
    }).filter(c => c.condition && c.icdCode)
  }

  private parseTreatments(csvText: string): Treatment[] {
    const lines = csvText.split('\n')
    return lines.slice(2).map(line => {
      const parts = line.split(',')
      return {
        condition: parts[0]?.trim() || '',
        diagnosticProcedure: parts[1]?.trim() || '',
        diagnosticCode: parts[2]?.trim() || '',
        diagnosticCoverage: parseInt(parts[3]?.trim() || '0'),
        ongoingProcedure: parts[4]?.trim() || '',
        ongoingCode: parts[5]?.trim() || '',
        ongoingCoverage: parseInt(parts[6]?.trim() || '0'),
        specialistsPerYear: parseInt(parts[7]?.trim() || '0')
      }
    }).filter(t => t.condition)
  }

  private parseMedicines(csvText: string): Medicine[] {
    const lines = csvText.split('\n')
    return lines.slice(1).map(line => {
      const parts = line.split(',')
      return {
        condition: parts[0]?.trim() || '',
        cdaCore: parts[1]?.trim() || '',
        cdaExecutive: parts[2]?.trim() || '',
        medicineClass: parts[3]?.trim() || '',
        activeIngredient: parts[4]?.trim() || '',
        medicineName: parts[5]?.trim() || ''
      }
    }).filter(m => m.condition)
  }

  getConditions(): Condition[] {
    return this.conditions
  }

  getConditionsByType(type: 'cardiovascular' | 'endocrine'): Condition[] {
    const cardiovascularConditions = [
      'Cardiac Failure', 'Cardiomyopathy', 'Coronary Artery Disease',
      'Dysrhythmias', 'Haemophilia', 'Hyperlipidaemia', 'Hypertension'
    ]
    
    if (type === 'cardiovascular') {
      return this.conditions.filter(c => cardiovascularConditions.includes(c.condition))
    } else {
      return this.conditions.filter(c => !cardiovascularConditions.includes(c.condition))
    }
  }

  getTreatmentsForCondition(condition: string): Treatment[] {
    return this.treatments.filter(t => t.condition === condition)
  }

  getMedicinesForCondition(condition: string): Medicine[] {
    return this.medicines.filter(m => m.condition === condition)
  }

  getMedicinesForPlan(condition: string, plan: 'CORE' | 'PRIORITY' | 'SAVER' | 'EXECUTIVE' | 'COMPREHENSIVE'): Medicine[] {
    const medicines = this.getMedicinesForCondition(condition)
    
    if (plan === 'EXECUTIVE' || plan === 'COMPREHENSIVE') {
      return medicines.filter(m => m.cdaExecutive && m.cdaExecutive !== '')
    } else {
      return medicines.filter(m => m.cdaCore && m.cdaCore !== '')
    }
  }
}
