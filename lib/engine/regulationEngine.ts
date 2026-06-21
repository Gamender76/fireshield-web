/**
 * Regulation Engine — FireShield AI
 *
 * Reads JSON configuration files and determines applicable regulations,
 * required systems, required documents, and authorities based on:
 *   state, buildingType, occupancyGroup, height, area, basements, criticalAreas
 *
 * ADDING NEW REGULATIONS: Update the JSON files in /public/assets/regulations/
 * No code changes required.
 */

import nbcRules from '../../public/assets/regulations/nbc_rules.json'
import bisRules from '../../public/assets/regulations/bis_rules.json'
import pesoRules from '../../public/assets/regulations/peso_rules.json'
import stateRules from '../../public/assets/regulations/state_rules.json'
import buildingMappings from '../../public/assets/regulations/building_mappings.json'

// ─── Input / Output Types ─────────────────────────────────────────────────────

export interface BuildingProfile {
  state: string
  buildingType: string
  occupancyGroup: string
  heightM: number
  areaSqm: number
  basements: number
  criticalAreas?: string[]    // e.g. ['hospital_icu', 'commercial_kitchen', 'server_room', 'ev_charging']
  hasLPG?: boolean
  hasPetroleumStorage?: boolean
}

export interface ApplicableRule {
  id: string
  standard: string
  clause: string
  title: string
  category: string
  severity: 'CRITICAL' | 'MAJOR' | 'MINOR'
  requirement: string
  authority: string
  whyItApplies: string
  consequences: string
  requiredDocuments: string[]
  requiredSystems: string[]
  recommendations: string[]
  source: 'NBC' | 'BIS' | 'PESO' | 'STATE'
}

export interface StateInfo {
  state: string
  stateCode: string
  authority: {
    name: string
    nocForm: string
    fee: string
    timeline: string
    renewalPeriod: string
    emergencyContact: string
  }
  specificRules: Array<{
    id: string
    title: string
    requirement: string
    severity: string
  }>
  nocRequirements: {
    documents: string[]
    fees: Record<string, string>
    inspectionProtocol: string
  }
}

export interface RegulationEngineOutput {
  buildingProfile: BuildingProfile
  applicableStandards: string[]
  applicableRules: ApplicableRule[]
  requiredSystems: string[]
  requiredDocuments: string[]
  requiredInspections: string[]
  stateInfo: StateInfo | null
  buildingMapping: typeof buildingMappings.buildingTypes[keyof typeof buildingMappings.buildingTypes] | null
  summary: {
    totalRules: number
    criticalCount: number
    majorCount: number
    minorCount: number
    nbcCount: number
    bisCount: number
    pesoCount: number
    stateCount: number
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function matchesApplicability(
  rule: Record<string, unknown>,
  profile: BuildingProfile
): boolean {
  const a = rule.applicability as Record<string, unknown> | undefined
  if (!a) return true

  const bt = a.buildingTypes as string[] | undefined
  const og = a.occupancyGroups as string[] | undefined
  const st = a.states as string[] | undefined
  if (bt && !bt.includes('all') && !bt.includes(profile.buildingType)) return false
  if (a.heightMin !== undefined && profile.heightM < (a.heightMin as number)) return false
  if (a.heightMax != null && profile.heightM > (a.heightMax as number)) return false
  if (a.areaMin !== undefined && profile.areaSqm < (a.areaMin as number)) return false
  if (a.areaMax != null && profile.areaSqm > (a.areaMax as number)) return false
  if (a.basementsMin !== undefined && profile.basements < (a.basementsMin as number)) return false
  if (og && !og.includes('all') && !og.includes(profile.occupancyGroup)) return false
  if (st && !st.includes('all') && !st.includes(profile.state)) return false

  return true
}

function dedup(arr: string[]): string[] {
  return [...new Set(arr)]
}

// ─── Main Engine ──────────────────────────────────────────────────────────────

export function getApplicableRegulations(profile: BuildingProfile): RegulationEngineOutput {
  const applicableRules: ApplicableRule[] = []

  // 1. NBC Rules
  for (const rule of nbcRules.rules) {
    if (matchesApplicability(rule, profile)) {
      applicableRules.push({
        id: rule.id,
        standard: rule.standard,
        clause: rule.clause,
        title: rule.title,
        category: rule.category,
        severity: rule.severity as 'CRITICAL' | 'MAJOR' | 'MINOR',
        requirement: rule.requirement,
        authority: rule.authority,
        whyItApplies: rule.whyItApplies,
        consequences: rule.consequences,
        requiredDocuments: rule.requiredDocuments ?? [],
        requiredSystems: rule.requiredSystems ?? [],
        recommendations: rule.recommendations ?? [],
        source: 'NBC',
      })
    }
  }

  // 2. BIS Rules
  for (const std of bisRules.standards) {
    if (matchesApplicability(std, profile)) {
      applicableRules.push({
        id: std.id,
        standard: std.code,
        clause: std.code,
        title: std.title,
        category: std.category,
        severity: std.severity as 'CRITICAL' | 'MAJOR' | 'MINOR',
        requirement: std.requirement,
        authority: std.authority,
        whyItApplies: std.whyItApplies,
        consequences: std.consequences,
        requiredDocuments: std.requiredDocuments ?? [],
        requiredSystems: [],
        recommendations: std.recommendations ?? [],
        source: 'BIS',
      })
    }
  }

  // 3. PESO Rules — apply if profile flags petroleum/LPG/industrial
  const isPesoRelevant =
    profile.hasPetroleumStorage ||
    profile.hasLPG ||
    ['industrial', 'warehouse', 'hospital', 'hotel', 'airport'].includes(profile.buildingType)

  if (isPesoRelevant) {
    for (const rule of pesoRules.rules) {
      const a = (rule as any).applicability
      if (!a) { applicableRules.push(mapPesoRule(rule)); continue }
      if (a.buildingTypes && !a.buildingTypes.includes(profile.buildingType)) continue
      applicableRules.push(mapPesoRule(rule))
    }
  }

  // 4. State Rules
  const stateData = stateRules.states.find(
    s => s.state === profile.state || s.stateCode === profile.state
  ) ?? null

  let stateRuleCount = 0
  if (stateData) {
    for (const rule of stateData.specificRules) {
      applicableRules.push({
        id: rule.id,
        standard: `${stateData.stateCode} State Rules`,
        clause: rule.id,
        title: rule.title,
        category: 'State Regulation',
        severity: (rule.severity ?? 'MAJOR') as 'CRITICAL' | 'MAJOR' | 'MINOR',
        requirement: rule.requirement,
        authority: stateData.authority.name,
        whyItApplies: `${stateData.state} state-specific regulation applicable to this building type and location.`,
        consequences: 'Non-compliance with state rules may lead to NOC refusal or revocation, fines, and facility closure.',
        requiredDocuments: stateData.nocRequirements.documents,
        requiredSystems: [],
        recommendations: [`Submit NOC via ${stateData.authority.nocForm}`, `Timeline: ${stateData.authority.timeline}`, `Renewal: ${stateData.authority.renewalPeriod}`],
        source: 'STATE',
      })
      stateRuleCount++
    }
  }

  // 5. Building Mapping
  const bmKey = profile.buildingType as keyof typeof buildingMappings.buildingTypes
  const bm = buildingMappings.buildingTypes[bmKey] ?? null

  // 6. Aggregate required systems and documents
  const allRequiredSystems = dedup([
    ...(bm?.requiredSystems ?? []),
    ...applicableRules.flatMap(r => r.requiredSystems),
  ])

  const allRequiredDocuments = dedup([
    ...(bm?.requiredDocuments ?? []),
    ...applicableRules.flatMap(r => r.requiredDocuments),
    ...(stateData?.nocRequirements.documents ?? []),
  ])

  const allRequiredInspections = dedup(bm?.requiredInspections ?? [])

  // 7. Applicable standards list
  const applicableStandards = dedup([
    ...(bm?.applicableStandards ?? []),
    ...applicableRules.map(r => r.standard),
  ])

  // 8. Summary
  const criticalCount = applicableRules.filter(r => r.severity === 'CRITICAL').length
  const majorCount = applicableRules.filter(r => r.severity === 'MAJOR').length
  const minorCount = applicableRules.filter(r => r.severity === 'MINOR').length
  const nbcCount = applicableRules.filter(r => r.source === 'NBC').length
  const bisCount = applicableRules.filter(r => r.source === 'BIS').length
  const pesoCount = applicableRules.filter(r => r.source === 'PESO').length

  return {
    buildingProfile: profile,
    applicableStandards,
    applicableRules,
    requiredSystems: allRequiredSystems,
    requiredDocuments: allRequiredDocuments,
    requiredInspections: allRequiredInspections,
    stateInfo: stateData as unknown as StateInfo,
    buildingMapping: bm,
    summary: {
      totalRules: applicableRules.length,
      criticalCount,
      majorCount,
      minorCount,
      nbcCount,
      bisCount,
      pesoCount,
      stateCount: stateRuleCount,
    },
  }
}

function mapPesoRule(rule: any): ApplicableRule {
  return {
    id: rule.id,
    standard: rule.code,
    clause: rule.code,
    title: rule.title,
    category: rule.category,
    severity: rule.severity as 'CRITICAL' | 'MAJOR' | 'MINOR',
    requirement: rule.requirement,
    authority: rule.authority,
    whyItApplies: rule.whyItApplies,
    consequences: rule.consequences,
    requiredDocuments: rule.requiredDocuments ?? [],
    requiredSystems: [],
    recommendations: rule.recommendations ?? [],
    source: 'PESO',
  }
}

// ─── Quick lookup helpers (used by checklist engine) ─────────────────────────

export function getRuleById(id: string): ApplicableRule | null {
  const nbc = nbcRules.rules.find(r => r.id === id)
  if (nbc) return { ...nbc, severity: nbc.severity as 'CRITICAL' | 'MAJOR' | 'MINOR', requiredDocuments: nbc.requiredDocuments ?? [], requiredSystems: nbc.requiredSystems ?? [], recommendations: nbc.recommendations ?? [], source: 'NBC' }

  const bis = bisRules.standards.find(r => r.id === id)
  if (bis) return { id: bis.id, standard: bis.code, clause: bis.code, title: bis.title, category: bis.category, severity: bis.severity as 'CRITICAL' | 'MAJOR' | 'MINOR', requirement: bis.requirement, authority: bis.authority, whyItApplies: bis.whyItApplies, consequences: bis.consequences, requiredDocuments: bis.requiredDocuments ?? [], requiredSystems: [], recommendations: bis.recommendations ?? [], source: 'BIS' }

  const peso = pesoRules.rules.find(r => r.id === id)
  if (peso) return mapPesoRule(peso)

  return null
}

export function getAllRules(): ApplicableRule[] {
  const nbc = nbcRules.rules.map(r => ({ ...r, severity: r.severity as 'CRITICAL' | 'MAJOR' | 'MINOR', requiredDocuments: r.requiredDocuments ?? [], requiredSystems: r.requiredSystems ?? [], recommendations: r.recommendations ?? [], source: 'NBC' as const }))
  const bis = bisRules.standards.map(r => ({ id: r.id, standard: r.code, clause: r.code, title: r.title, category: r.category, severity: r.severity as 'CRITICAL' | 'MAJOR' | 'MINOR', requirement: r.requirement, authority: r.authority, whyItApplies: r.whyItApplies, consequences: r.consequences, requiredDocuments: r.requiredDocuments ?? [], requiredSystems: [] as string[], recommendations: r.recommendations ?? [], source: 'BIS' as const }))
  const peso = pesoRules.rules.map(mapPesoRule)
  return [...nbc, ...bis, ...peso]
}

export function getStateInfo(stateName: string): StateInfo | null {
  return stateRules.states.find(s => s.state === stateName || s.stateCode === stateName) as unknown as StateInfo ?? null
}

export function getBuildingMapping(buildingType: string) {
  return buildingMappings.buildingTypes[buildingType as keyof typeof buildingMappings.buildingTypes] ?? null
}

export function getOccupancyGroups() {
  return buildingMappings.occupancyGroups
}
