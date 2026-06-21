/**
 * Recommendation Engine — FireShield AI
 *
 * Generates contextual recommendations from recommendation_templates.json
 * based on audit findings, building profile, and compliance gaps.
 *
 * ADDING NEW RECOMMENDATIONS: Update recommendation_templates.json only.
 * No code changes required.
 */

import recTemplates from '../../public/assets/regulations/recommendation_templates.json'
import { BuildingProfile } from './regulationEngine'
import type { ChecklistItem } from './checklistEngine'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Recommendation {
  id: string
  severity: 'CRITICAL' | 'MAJOR' | 'MINOR'
  title: string
  shortText: string
  fullText: string
  actions: string[]
  estimatedCost: string
  estimatedTimeline: string
  authority: string
  consequence: string
  triggeredBy: string
}

// ─── Engine ───────────────────────────────────────────────────────────────────

export function generateRecommendations(
  profile: BuildingProfile,
  findings: ChecklistItem[],
  conditions?: {
    nocExpiringWithin90Days?: boolean
    noThermalImagingLastYear?: boolean
    noDrillLastSixMonths?: boolean
    evChargingPresent?: boolean
  }
): Recommendation[] {
  const output: Recommendation[] = []
  const addedIds = new Set<string>()

  function addRec(rec: typeof recTemplates.recommendations[0], trigger: string) {
    if (addedIds.has(rec.id)) return
    addedIds.add(rec.id)
    output.push({
      id: rec.id,
      severity: rec.severity as 'CRITICAL' | 'MAJOR' | 'MINOR',
      title: rec.title,
      shortText: rec.shortText,
      fullText: rec.fullText,
      actions: rec.actions,
      estimatedCost: rec.estimatedCost,
      estimatedTimeline: rec.estimatedTimeline,
      authority: rec.authority,
      consequence: rec.consequence,
      triggeredBy: trigger,
    })
  }

  // 1. Match findings (NO answers) to recommendation triggers
  for (const finding of findings) {
    for (const rec of recTemplates.recommendations) {
      const t = (rec as any).trigger
      if (!t) continue

      // ruleRef-based trigger
      if (t.ruleRef && t.answer === 'NO') {
        if (t.ruleRef === finding.ruleRef) {
          // Optional: check buildingType restriction
          if (t.buildingTypes && !t.buildingTypes.includes(profile.buildingType)) continue
          addRec(rec, `Finding: ${finding.question.substring(0, 60)}…`)
        }
      }
    }
  }

  // 2. Match condition-based triggers
  const condMap: Record<string, boolean> = {
    nocExpiringWithin90Days: conditions?.nocExpiringWithin90Days ?? false,
    noThermalImagingLastYear: conditions?.noThermalImagingLastYear ?? false,
    noDrillLastSixMonths: conditions?.noDrillLastSixMonths ?? false,
    evChargingPresent: conditions?.evChargingPresent ?? false,
  }

  for (const rec of recTemplates.recommendations) {
    const t = (rec as any).trigger
    if (!t?.condition) continue
    if (condMap[t.condition]) {
      addRec(rec, `Condition: ${t.condition}`)
    }
  }

  // 3. Building-type level recommendations (always include if no specific finding triggered them)
  for (const rec of recTemplates.recommendations) {
    const t = (rec as any).trigger
    if (t?.buildingType && t.buildingType === profile.buildingType && !addedIds.has(rec.id)) {
      addRec(rec, `Building type: ${profile.buildingType}`)
    }
  }

  // Sort: CRITICAL first, then MAJOR, then MINOR
  const order = { CRITICAL: 0, MAJOR: 1, MINOR: 2 }
  return output.sort((a, b) => order[a.severity] - order[b.severity])
}

// ─── Priority scoring ─────────────────────────────────────────────────────────

export function prioritiseRecommendations(recs: Recommendation[]): Recommendation[] {
  return [...recs].sort((a, b) => {
    const order = { CRITICAL: 0, MAJOR: 1, MINOR: 2 }
    const severityDiff = order[a.severity] - order[b.severity]
    if (severityDiff !== 0) return severityDiff
    // Within same severity: shorter timeline first
    const tA = parseInt(a.estimatedTimeline) || 999
    const tB = parseInt(b.estimatedTimeline) || 999
    return tA - tB
  })
}

// ─── All recommendations (for browser) ───────────────────────────────────────

export function getAllRecommendations(): Recommendation[] {
  return recTemplates.recommendations.map(r => ({
    id: r.id,
    severity: r.severity as 'CRITICAL' | 'MAJOR' | 'MINOR',
    title: r.title,
    shortText: r.shortText,
    fullText: r.fullText,
    actions: r.actions,
    estimatedCost: r.estimatedCost,
    estimatedTimeline: r.estimatedTimeline,
    authority: r.authority,
    consequence: r.consequence,
    triggeredBy: 'Manual',
  }))
}
