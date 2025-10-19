import { Condition, Treatment, Medicine, MedicalAidPlan } from '@/types'
import { DataService } from './dataService'

// Authi 1.0 service for ICD-10 mapping and PMB compliance
export class AuthiService {
  private static instance: AuthiService
  private dataService: DataService

  private constructor() {
    this.dataService = DataService.getInstance()
  }

  static getInstance(): AuthiService {
    if (!AuthiService.instance) {
      AuthiService.instance = new AuthiService()
    }
    return AuthiService.instance
  }

  async mapConditionToICD10(condition: string): Promise<Condition[]> {
    const allConditions = this.dataService.getConditions()
    return allConditions.filter(c => c.condition === condition)
  }

  async getTreatmentProtocols(condition: string): Promise<{
    diagnostic: Treatment[]
    ongoing: Treatment[]
  }> {
    const treatments = this.dataService.getTreatmentsForCondition(condition)
    
    return {
      diagnostic: treatments.filter(t => t.diagnosticProcedure && t.diagnosticProcedure !== ''),
      ongoing: treatments.filter(t => t.ongoingProcedure && t.ongoingProcedure !== '')
    }
  }

  async getMedicationRecommendations(
    condition: string, 
    plan: MedicalAidPlan
  ): Promise<Medicine[]> {
    return this.dataService.getMedicinesForPlan(condition, plan)
  }

  validatePMBCompliance(
    treatments: Treatment[], 
    medicines: Medicine[], 
    plan: MedicalAidPlan
  ): {
    isCompliant: boolean
    violations: string[]
    warnings: string[]
  } {
    const violations: string[] = []
    const warnings: string[] = []

    // Check treatment coverage limits
    treatments.forEach(treatment => {
      if (treatment.diagnosticCoverage <= 0) {
        violations.push(`Diagnostic procedure "${treatment.diagnosticProcedure}" has no coverage`)
      }
      if (treatment.ongoingCoverage <= 0) {
        violations.push(`Ongoing procedure "${treatment.ongoingProcedure}" has no coverage`)
      }
    })

    // Check medicine coverage
    medicines.forEach(medicine => {
      const cdaAmount = plan === 'EXECUTIVE' || plan === 'COMPREHENSIVE' 
        ? medicine.cdaExecutive 
        : medicine.cdaCore

      if (!cdaAmount || cdaAmount === '') {
        warnings.push(`Medicine "${medicine.medicineName}" not covered under ${plan} plan`)
      }
    })

    return {
      isCompliant: violations.length === 0,
      violations,
      warnings
    }
  }

  generateClaimSummary(
    condition: Condition,
    treatments: Treatment[],
    medicines: Medicine[],
    plan: MedicalAidPlan
  ): {
    totalCost: number
    coveredCost: number
    patientResponsibility: number
    breakdown: {
      treatments: { procedure: string; cost: number; covered: boolean }[]
      medicines: { medicine: string; cost: number; covered: boolean }[]
    }
  } {
    let totalCost = 0
    let coveredCost = 0

    const treatmentBreakdown = treatments.map(treatment => {
      const cost = this.estimateTreatmentCost(treatment)
      const covered = treatment.diagnosticCoverage > 0 || treatment.ongoingCoverage > 0
      
      totalCost += cost
      if (covered) coveredCost += cost

      return {
        procedure: treatment.diagnosticProcedure || treatment.ongoingProcedure,
        cost,
        covered
      }
    })

    const medicineBreakdown = medicines.map(medicine => {
      const cost = this.estimateMedicineCost(medicine, plan)
      const covered = this.isMedicineCovered(medicine, plan)
      
      totalCost += cost
      if (covered) coveredCost += cost

      return {
        medicine: medicine.medicineName,
        cost,
        covered
      }
    })

    return {
      totalCost,
      coveredCost,
      patientResponsibility: totalCost - coveredCost,
      breakdown: {
        treatments: treatmentBreakdown,
        medicines: medicineBreakdown
      }
    }
  }

  private estimateTreatmentCost(treatment: Treatment): number {
    // Mock cost estimation - in reality this would be more sophisticated
    return 500 + Math.random() * 2000
  }

  private estimateMedicineCost(medicine: Medicine, plan: MedicalAidPlan): number {
    const cdaAmount = plan === 'EXECUTIVE' || plan === 'COMPREHENSIVE' 
      ? medicine.cdaExecutive 
      : medicine.cdaCore

    if (!cdaAmount || cdaAmount === '') return 0

    // Parse CDA amount (e.g., "R 80.00" -> 80)
    const match = cdaAmount.match(/R\s*(\d+(?:\.\d+)?)/)
    return match ? parseFloat(match[1]) : 0
  }

  private isMedicineCovered(medicine: Medicine, plan: MedicalAidPlan): boolean {
    const cdaAmount = plan === 'EXECUTIVE' || plan === 'COMPREHENSIVE' 
      ? medicine.cdaExecutive 
      : medicine.cdaCore

    return cdaAmount && cdaAmount !== ''
  }
}
