/**
 * Checklist Engine — FireShield AI
 *
 * Generates audit checklists dynamically from checklist_templates.json.
 * Templates reference rule IDs from nbc_rules.json / bis_rules.json.
 * The engine enriches each checklist item with full rule context.
 *
 * ADDING NEW CHECKLIST ITEMS: Update checklist_templates.json only.
 * No code changes required.
 */

import templates from '../../public/assets/regulations/checklist_templates.json'
import { getRuleById, BuildingProfile } from './regulationEngine'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ChecklistItem {
  id: string
  sectionId: string
  sectionTitle: string
  ruleRef?: string
  question: string
  weight: number
  critical: boolean
  guidance?: string
  rule?: {
    standard: string
    clause: string
    title: string
    requirement: string
    authority: string
    whyItApplies: string
    consequences: string
  } | null
}

export interface ChecklistSection {
  id: string
  title: string
  weight: number
  items: ChecklistItem[]
}

export interface GeneratedChecklist {
  templateId: string
  buildingType: string
  label: string
  version: string
  passMark: number
  criticalPassMark: number
  totalWeight: number
  totalItems: number
  sections: ChecklistSection[]
  generatedAt: string
  generatedFor?: BuildingProfile
}

// ─── Engine ───────────────────────────────────────────────────────────────────

export function generateChecklist(
  buildingType: string,
  profile?: BuildingProfile
): GeneratedChecklist | null {
  // Find matching template
  const template = templates.templates.find(t => t.buildingType === buildingType)
  if (!template) return null

  const sections: ChecklistSection[] = template.sections.map(section => {
    const items: ChecklistItem[] = section.items
      // Filter out conditionals that don't apply to this building profile
      .filter(item => {
        const cond = (item as any).conditional as string | undefined
        if (!cond || !profile) return true
        const [key, valStr] = cond.split(':')
        const val = Number(valStr)
        if (key === 'heightMin') return profile.heightM >= val
        if (key === 'basementsMin') return profile.basements >= val
        return true
      })
      .map(item => {
        // Enrich with full rule context from regulation engine
        const ruleData = item.ruleRef ? getRuleById(item.ruleRef) : null
        return {
          id: item.id,
          sectionId: section.id,
          sectionTitle: section.title,
          ruleRef: item.ruleRef,
          question: item.question,
          weight: item.weight,
          critical: item.critical,
          guidance: (item as any).guidance,
          rule: ruleData ? {
            standard: ruleData.standard,
            clause: ruleData.clause,
            title: ruleData.title,
            requirement: ruleData.requirement,
            authority: ruleData.authority,
            whyItApplies: ruleData.whyItApplies,
            consequences: ruleData.consequences,
          } : null,
        }
      })

    return {
      id: section.id,
      title: section.title,
      weight: section.weight,
      items,
    }
  })

  const totalItems = sections.reduce((sum, s) => sum + s.items.length, 0)
  const totalWeight = sections.reduce((sum, s) => sum + s.items.reduce((ws, i) => ws + i.weight, 0), 0)

  return {
    templateId: template.id,
    buildingType: template.buildingType,
    label: template.label,
    version: template.version,
    passMark: template.passMark,
    criticalPassMark: template.criticalPassMark,
    totalWeight,
    totalItems,
    sections,
    generatedAt: new Date().toISOString(),
    generatedFor: profile,
  }
}

// ─── Scoring ──────────────────────────────────────────────────────────────────

export type Answer = 'YES' | 'NO' | 'NA' | null

export function scoreChecklist(
  checklist: GeneratedChecklist,
  answers: Record<string, Answer>
): {
  overallScore: number
  sectionScores: Record<string, number>
  criticalFailures: ChecklistItem[]
  findings: ChecklistItem[]
  compliantItems: ChecklistItem[]
  unanswered: number
  totalAnswered: number
  pass: boolean
  criticalPass: boolean
} {
  let earnedTotal = 0
  let maxTotal = 0
  const sectionScores: Record<string, number> = {}
  const criticalFailures: ChecklistItem[] = []
  const findings: ChecklistItem[] = []
  const compliantItems: ChecklistItem[] = []
  let unanswered = 0
  let totalAnswered = 0

  for (const section of checklist.sections) {
    let sectionEarned = 0
    let sectionMax = 0

    for (const item of section.items) {
      const answer = answers[item.id]
      if (!answer) { unanswered++; continue }
      totalAnswered++
      if (answer === 'NA') continue
      if (answer === 'YES') {
        sectionEarned += item.weight
        sectionMax += item.weight
        earnedTotal += item.weight
        maxTotal += item.weight
        compliantItems.push(item)
      } else if (answer === 'NO') {
        sectionMax += item.weight
        maxTotal += item.weight
        findings.push(item)
        if (item.critical) criticalFailures.push(item)
      }
    }

    sectionScores[section.id] = sectionMax > 0 ? Math.round((sectionEarned / sectionMax) * 100) : 100
  }

  const overallScore = maxTotal > 0 ? Math.round((earnedTotal / maxTotal) * 100) : 0
  const pass = overallScore >= checklist.passMark
  const criticalPass = criticalFailures.length === 0

  return { overallScore, sectionScores, criticalFailures, findings, compliantItems, unanswered, totalAnswered, pass, criticalPass }
}

// ─── Available templates ──────────────────────────────────────────────────────

export function getAvailableTemplates() {
  return templates.templates.map(t => ({
    id: t.id,
    buildingType: t.buildingType,
    label: t.label,
    version: t.version,
    totalItems: t.sections.reduce((sum, s) => sum + s.items.length, 0),
    passMark: t.passMark,
  }))
}

export function getTemplateForBuildingType(buildingType: string) {
  return templates.templates.find(t => t.buildingType === buildingType) ?? null
}
