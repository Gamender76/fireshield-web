export interface CheckItem {
  id: string
  section: string
  clause: string
  requirement: string
  type: 'YES_NO' | 'SCORE' | 'OBSERVATION'
  weight: number
  critical: boolean
  guidance?: string
}

export const NBC_CHECKLIST: CheckItem[] = [
  // Section A — Means of Escape
  { id:'A01', section:'Means of Escape',     clause:'NBC 4.4.1', requirement:'Exit widths meet minimum requirements (min 1050mm for >50 occupants)', type:'YES_NO', weight:5, critical:true,  guidance:'Measure all exit widths. Verify against NBC Table 4.' },
  { id:'A02', section:'Means of Escape',     clause:'NBC 4.4.3', requirement:'All exit doors open in direction of egress',                          type:'YES_NO', weight:5, critical:true,  guidance:'Push-bar or lever handles, opening outward.' },
  { id:'A03', section:'Means of Escape',     clause:'NBC 4.4.4', requirement:'Exit doors free of locks/bolts during occupancy',                     type:'YES_NO', weight:5, critical:true  },
  { id:'A04', section:'Means of Escape',     clause:'NBC 4.5.1', requirement:'Minimum 2 exits per floor (separated by ≥ 1/3 diagonal distance)',    type:'YES_NO', weight:4, critical:true  },
  { id:'A05', section:'Means of Escape',     clause:'NBC 4.6.1', requirement:'Exit staircase width ≥ 1200mm',                                       type:'YES_NO', weight:4, critical:true,  guidance:'Measure clear width between railings.' },
  { id:'A06', section:'Means of Escape',     clause:'NBC 4.6.3', requirement:'Staircase is smoke-proof / pressurised',                              type:'YES_NO', weight:3, critical:true  },
  { id:'A07', section:'Means of Escape',     clause:'NBC 4.7.3', requirement:'Exit corridors clear of obstructions at all times',                   type:'YES_NO', weight:5, critical:true,  guidance:'Walk entire corridor route. Note any temporary storage.' },
  { id:'A08', section:'Means of Escape',     clause:'NBC 4.8.1', requirement:'Travel distance to nearest exit ≤ 30m (unsprinklered)',               type:'SCORE',  weight:3, critical:false, guidance:'Measure longest travel path on each floor.' },
  { id:'A09', section:'Means of Escape',     clause:'NBC 4.9.1', requirement:'Assembly areas identified and accessible',                            type:'YES_NO', weight:2, critical:false },

  // Section B — Emergency Lighting
  { id:'B01', section:'Emergency Lighting',  clause:'NBC 4.9',   requirement:'Emergency lighting provided at all exits and escape routes',          type:'YES_NO', weight:4, critical:true,  guidance:'Check each floor, staircase, and basement.' },
  { id:'B02', section:'Emergency Lighting',  clause:'NBC 4.9.2', requirement:'Emergency lighting operates on mains failure (auto-switch)',          type:'YES_NO', weight:4, critical:true  },
  { id:'B03', section:'Emergency Lighting',  clause:'NBC 4.9.3', requirement:'Battery backup provides ≥ 1 hour illumination',                      type:'YES_NO', weight:3, critical:true  },
  { id:'B04', section:'Emergency Lighting',  clause:'NBC 4.9.4', requirement:'Illumination ≥ 1 lux at floor level on escape route',                 type:'SCORE',  weight:3, critical:false },
  { id:'B05', section:'Emergency Lighting',  clause:'IS 1944',   requirement:'Last test date within 6 months (battery discharge test)',             type:'YES_NO', weight:3, critical:false, guidance:'Check maintenance log.' },

  // Section C — Fire Detection & Alarm
  { id:'C01', section:'Fire Detection',      clause:'NBC 5.2.1', requirement:'Automatic fire detection system installed in all areas',              type:'YES_NO', weight:4, critical:true  },
  { id:'C02', section:'Fire Detection',      clause:'NBC 5.2.3', requirement:'Detectors spaced per NBC Table 5 (smoke ≤ 7.5m radius)',              type:'YES_NO', weight:3, critical:true  },
  { id:'C03', section:'Fire Detection',      clause:'NBC 5.3.1', requirement:'Fire alarm panel functional — no bypass/disable condition active',    type:'YES_NO', weight:5, critical:true,  guidance:'Check panel status display. Request log of bypasses.' },
  { id:'C04', section:'Fire Detection',      clause:'NBC 5.3.2', requirement:'Manual call points (MCP) at max 30m from any point',                 type:'YES_NO', weight:3, critical:false },
  { id:'C05', section:'Fire Detection',      clause:'NBC 5.4',   requirement:'Alarm audible throughout building (≥ 65 dB or 5 dB above ambient)',  type:'SCORE',  weight:3, critical:false },
  { id:'C06', section:'Fire Detection',      clause:'IS 2189',   requirement:'Last test/inspection within 12 months by certified agency',          type:'YES_NO', weight:3, critical:false, guidance:'Verify AMC certificate.' },

  // Section D — Sprinkler System
  { id:'D01', section:'Sprinkler System',    clause:'NBC 5.5.1', requirement:'Wet pipe sprinkler system installed (required for this occupancy)',   type:'YES_NO', weight:4, critical:true  },
  { id:'D02', section:'Sprinkler System',    clause:'NBC 5.5.3', requirement:'Sprinkler heads unobstructed (≥ 450mm clearance below head)',         type:'YES_NO', weight:4, critical:true,  guidance:'Inspect all areas especially storage zones.' },
  { id:'D03', section:'Sprinkler System',    clause:'NBC 5.5.4', requirement:'System pressure within design range at pump room gauge',              type:'SCORE',  weight:3, critical:true  },
  { id:'D04', section:'Sprinkler System',    clause:'IS 15105', requirement:'Last flow test within 6 months',                                      type:'YES_NO', weight:3, critical:false },
  { id:'D05', section:'Sprinkler System',    clause:'NBC 5.5.5', requirement:'Pump room accessible, no combustibles stored inside',                 type:'YES_NO', weight:2, critical:false },

  // Section E — Hydrant System
  { id:'E01', section:'Hydrant System',      clause:'NBC 5.6.1', requirement:'Yard hydrants installed at ≤ 45m spacing around building',            type:'YES_NO', weight:3, critical:true  },
  { id:'E02', section:'Hydrant System',      clause:'NBC 5.6.3', requirement:'All hydrant hose reels functional — hose in good condition',          type:'YES_NO', weight:3, critical:true,  guidance:'Test each hose reel physically.' },
  { id:'E03', section:'Hydrant System',      clause:'NBC 5.6.4', requirement:'Static water storage ≥ required capacity (min 50,000 L for mall)',    type:'SCORE',  weight:3, critical:false },
  { id:'E04', section:'Hydrant System',      clause:'IS 3844',   requirement:'AMC current and within validity',                                    type:'YES_NO', weight:2, critical:false },

  // Section F — Portable Extinguishers
  { id:'F01', section:'Extinguishers',       clause:'NBC 5.9.1', requirement:'Extinguishers of correct type for each hazard area',                 type:'YES_NO', weight:3, critical:false },
  { id:'F02', section:'Extinguishers',       clause:'NBC 5.9.2', requirement:'Extinguishers ≤ 1.5m height, unobstructed, clearly labelled',        type:'YES_NO', weight:2, critical:false },
  { id:'F03', section:'Extinguishers',       clause:'IS 2190',   requirement:'Last inspection within 12 months — pressure gauge in green zone',    type:'YES_NO', weight:3, critical:false, guidance:'Check inspection tag on each unit.' },
  { id:'F04', section:'Extinguishers',       clause:'NBC 5.9.3', requirement:'Extinguisher locations signed and visible from 10m',                 type:'YES_NO', weight:1, critical:false },

  // Section G — Building Structure & Services
  { id:'G01', section:'Building Services',   clause:'NBC 3.2.1', requirement:'Compartmentation walls/floors have no unprotected penetrations',      type:'YES_NO', weight:4, critical:true,  guidance:'Check all cable/pipe penetrations through fire-rated walls.' },
  { id:'G02', section:'Building Services',   clause:'NBC 3.3',   requirement:'HVAC fire dampers installed and operable at fire barriers',           type:'YES_NO', weight:3, critical:true  },
  { id:'G03', section:'Building Services',   clause:'NBC 3.4.1', requirement:'Electrical panels have no exposed wiring, properly labelled',         type:'YES_NO', weight:3, critical:false },
  { id:'G04', section:'Building Services',   clause:'NBC 3.5',   requirement:'Generator room has 2-hour fire-rated construction',                   type:'YES_NO', weight:3, critical:false },

  // Section H — Documentation & Training
  { id:'H01', section:'Documentation',       clause:'NBC 1.4',   requirement:'Fire NOC current and displayed at building entrance',                 type:'YES_NO', weight:4, critical:true  },
  { id:'H02', section:'Documentation',       clause:'NBC 1.5',   requirement:'Occupancy certificate valid for current use',                         type:'YES_NO', weight:3, critical:false },
  { id:'H03', section:'Documentation',       clause:'NBC 1.6',   requirement:'Fire safety plan approved by authority available on site',            type:'YES_NO', weight:3, critical:false },
  { id:'H04', section:'Documentation',       clause:'NBC 6.1',   requirement:'Emergency response plan (ERP) documented and current',               type:'YES_NO', weight:3, critical:false },
  { id:'H05', section:'Documentation',       clause:'NBC 6.2',   requirement:'Fire drill conducted in last 6 months — records available',          type:'YES_NO', weight:3, critical:false, guidance:'Request drill attendance register.' },
  { id:'H06', section:'Documentation',       clause:'NBC 6.3',   requirement:'Fire safety officer designated and trained (Fire Fighting Certificate)',type:'YES_NO',weight:3, critical:false },
  { id:'H07', section:'Documentation',       clause:'NBC 6.4',   requirement:'Staff trained in fire evacuation procedures',                        type:'YES_NO', weight:2, critical:false },
]

export const SECTIONS = [...new Set(NBC_CHECKLIST.map(i => i.section))]
