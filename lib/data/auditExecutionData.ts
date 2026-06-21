// ─── Types ────────────────────────────────────────────────────────────────────
export type AssetStatus = 'OK' | 'EXPIRING' | 'EXPIRED' | 'MISSING' | 'DEFECTIVE'
export type Criticality = 'CRITICAL' | 'HIGH' | 'NORMAL' | 'LOW'
export type RiskCategory = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'

export interface Asset {
  id: string; tag: string; type: string; make: string; model: string
  capacity?: string; location: string; installDate: string; expiryDate: string
  lastServiceDate: string; amcVendor: string; amcExpiry: string; status: AssetStatus
  prevFindings: string[]; applicableStandards: string[]; serialNumber?: string
}

export interface Room {
  id: string; number: string; name: string; type: string; criticality: Criticality
  areaSqm: number; assets: Asset[]; expectedAssets: string[]
  expectedDocs: string[]; applicableStandards: string[]; prevFindings: string[]
}

export interface Floor {
  id: string; level: number; name: string
  rooms: Room[]; criticalAreas: string[]
}

export interface Building {
  id: string; code: string; name: string; heightM: number
  nbcGroup: string; builtUpAreaSqm: number; basements: number
  totalFloors: number; occupancy: number; riskCategory: RiskCategory
  constructionType: string; yearBuilt: number; complianceScore: number
  floors: Floor[]; requiredSystems: string[]
  requiredDocs: string[]; applicableStandards: string[]
}

export interface Facility {
  id: string; name: string; org: string; type: string; address: string
  city: string; state: string; pin: string; complianceScore: number
  fri: number; nocStatus: string; nocExpiry: string; nocNumber: string
  fireStation: string; distanceKm: string; emergencyContact: string
  authority: string; buildings: Building[]
  criticalAreas: string[]; prevMajorFindings: string[]
}

// ─── Helper — build asset ─────────────────────────────────────────────────────
// arg13 can be prevFindings (string[]) OR capacity (string) — handle both
function asset(id: string, tag: string, type: string, make: string, model: string,
  status: AssetStatus, install: string, expiry: string, lastSvc: string,
  amcVendor: string, amcExpiry: string, standards: string[],
  arg13?: string | string[], arg14?: string, arg15?: string): Asset {
  let prevFindings: string[] = []
  let capacity: string | undefined
  let serial: string | undefined
  if (Array.isArray(arg13)) {
    prevFindings = arg13; capacity = arg14; serial = arg15
  } else {
    capacity = arg13; serial = arg14
  }
  return { id, tag, type, make, model, capacity, location: tag, installDate: install,
    expiryDate: expiry, lastServiceDate: lastSvc, amcVendor, amcExpiry,
    status, prevFindings, applicableStandards: standards, serialNumber: serial }
}

// ─── FACILITY 1: Phoenix Mall Bengaluru ───────────────────────────────────────
const PMB_B2_ROOMS: Room[] = [
  {
    id:'PMB-B2-R1', number:'B2-P01', name:'Fire Pump Room', type:'fire_pump_room',
    criticality:'CRITICAL', areaSqm:180,
    assets:[
      asset('PMB-B2-A1','FPR-MAIN-01','Main Electric Fire Pump','Kirloskar','CFM 100 x 80','OK','2020-08-15','—','2026-04-12','Kirloskar Brothers Ltd','2027-04-30',['IS 3844:1989','NBC 2016 Cl. 4.15.6']),
      asset('PMB-B2-A2','FPR-JKY-01','Jockey Pump','Grundfos','CME 10-2','OK','2020-08-15','—','2026-04-12','Grundfos India','2027-04-30',['IS 3844:1989','NBC 2016 Cl. 4.15.6']),
      asset('PMB-B2-A3','FPR-DSL-01','Diesel Fire Pump','Kirloskar','DWK 100 x 80','OK','2020-08-15','—','2026-04-12','Kirloskar Brothers Ltd','2027-04-30',['IS 3844:1989','NBC 2016 Cl. 4.15.6'],'Mandatory backup — NBC Cl. 4.15.6'),
      asset('PMB-B2-A4','FPR-FE-01','CO2 Extinguisher 5kg','Ceasefire','Clean Agent 5kg','EXPIRING','2019-08-15','2026-08-14','2025-08-10','Ceasefire Industries','2026-08-14',['IS 2190:2010'],['Nearing expiry — replace before next inspection'],'5 kg'),
      asset('PMB-B2-A5','FPR-SD-01','Smoke Detector','Hochiki','SLR-E','OK','2020-08-15','—','2026-01-22','Hochiki India','2027-01-31',['IS 2189:2008']),
      asset('PMB-B2-A6','FPR-MCP-01','Manual Call Point','Hochiki','YBN-R/3','OK','2020-08-15','—','2026-01-22','Hochiki India','2027-01-31',['IS 2189:2008']),
    ],
    expectedAssets:['Main Fire Pump','Jockey Pump','Diesel Pump','Pressure Gauge','Gate Valve','NRV','Flow Switch','FE 5kg CO2 (x2)','Smoke Detector','MCP'],
    expectedDocs:['Pump Test Certificate (quarterly)','Diesel Tank Level Log','AMC Certificate — Pumps','Pump Room Access Log'],
    applicableStandards:['IS 3844:1989','NBC 2016 Cl. 4.15.6','IS 15105:2002'],
    prevFindings:['Apr 2024: Jockey pump pressure gauge reading inconsistent — recalibrated','Oct 2023: Diesel pump not starting within 30s — battery replaced'],
  },
  {
    id:'PMB-B2-R2', number:'B2-P02', name:'UG Water Tank', type:'water_storage',
    criticality:'CRITICAL', areaSqm:320,
    assets:[
      asset('PMB-B2-A7','UGT-LVL-01','Water Level Indicator','Flowmore','LT-100','OK','2020-08-15','—','2025-12-10','Local AMC','2026-12-31',['NBC 2016 Cl. 4.15.5']),
      asset('PMB-B2-A8','UGT-VLV-01','Sluice Valve 150mm','Kirloskar','SV-150','OK','2020-08-15','—','2025-06-15','Kirloskar','2026-06-30',['IS 3844:1989']),
    ],
    expectedAssets:['Water Level Indicator','Inlet Valve','Outlet Valve','Overflow','Vent Pipe','Tank Cleaning Record'],
    expectedDocs:['Tank Capacity Certificate (2,00,000 litres)','Annual Cleaning Record','Water Quality Test (quarterly)'],
    applicableStandards:['NBC 2016 Cl. 4.15.5','IS 3844:1989'],
    prevFindings:['Oct 2023: Tank cleaning overdue by 45 days — completed Nov 2023'],
  },
  {
    id:'PMB-B2-R3', number:'B2-E01', name:'DG Room — 500 kVA', type:'dg_room',
    criticality:'HIGH', areaSqm:90,
    assets:[
      asset('PMB-B2-A9','DGR-FE-01','DCP Extinguisher 9kg','Minimax','ABC 9','OK','2021-01-10','2027-01-09','2026-01-08','Minimax India','2027-01-31',['IS 2190:2010'],'9 kg'),
      asset('PMB-B2-A10','DGR-FE-02','CO2 Extinguisher 4.5kg','Ceasefire','CO2-4.5','OK','2021-01-10','2027-01-09','2026-01-08','Ceasefire Industries','2027-01-31',['IS 2190:2010'],'4.5 kg'),
      asset('PMB-B2-A11','DGR-SD-01','Smoke Detector (Heat type)','Hochiki','SHD-E','OK','2021-01-10','—','2026-01-22','Hochiki India','2027-01-31',['IS 2189:2008']),
    ],
    expectedAssets:['DCP 9kg FE','CO2 4.5kg FE','Heat Detector','MCP','Emergency Shutoff','Fire Damper on HVAC'],
    expectedDocs:['PESO DG Fuel Licence (2000 litres HSD)','DG AMC Certificate','Load Test Record','Fuel Level Log'],
    applicableStandards:['IS 2190:2010','NBC 2016 Cl. 5.6','PESO Petroleum Act 1934'],
    prevFindings:['Jan 2025: Fuel tank overfill incident — bund wall repaired'],
  },
]

const PMB_B1_ROOMS: Room[] = [
  {
    id:'PMB-B1-R1', number:'B1-SS-01', name:'LV Electrical Sub-Station', type:'electrical_room',
    criticality:'CRITICAL', areaSqm:120,
    assets:[
      asset('PMB-B1-A1','LVSS-GS-01','Gas Suppression System — FM200','Minimax','FM200 System','OK','2020-08-15','2028-08-14','2026-03-01','Minimax India','2027-03-31',['NBC 2016 Cl. 4.18','IS 15105:2002'],'60 kg FM-200','MSI-2024-0341'),
      asset('PMB-B1-A2','LVSS-FE-01','CO2 Extinguisher 9kg','Ceasefire','CO2-9','OK','2020-08-15','2026-08-14','2025-08-10','Ceasefire Industries','2026-08-31',['IS 2190:2010'],'9 kg'),
      asset('PMB-B1-A3','LVSS-SD-01','Smoke Detector — Addressable','Hochiki','ALG-E','OK','2020-08-15','—','2026-01-22','Hochiki India','2027-01-31',['IS 2189:2008']),
      asset('PMB-B1-A4','LVSS-MCP-01','Manual Call Point','Hochiki','YBN-R/3','OK','2020-08-15','—','2026-01-22','Hochiki India','2027-01-31',['IS 2189:2008']),
    ],
    expectedAssets:['FM-200 Gas Suppression (Auto + Manual)','CO2 FE (x2)','Addressable Smoke Detector (x4)','Heat Detector','MCP','Emergency Lighting','Suppression Abort Switch'],
    expectedDocs:['FM-200 Cylinder Weight Log (monthly)','Gas Suppression System Test Record','AMC Certificate — Gas Suppression','Electrical Hazard Assessment'],
    applicableStandards:['NBC 2016 Cl. 4.18','IS 15105:2002 (Gas Suppression)','IS 2189:2008'],
    prevFindings:['Nov 2024: FM-200 cylinder weight log not updated for 2 months — complied'],
  },
  {
    id:'PMB-B1-R2', number:'B1-SC-01', name:'Service Corridor — B1 East', type:'corridor',
    criticality:'NORMAL', areaSqm:480,
    assets:[
      asset('PMB-B1-A5','B1-SPK-001','Sprinkler Head — Pendent','Reliable Automatic','G5','OK','2020-08-15','—','2025-09-10','Fire Systems India','2026-09-30',['IS 15105:2002','NBC 2016 Cl. 4.12']),
      asset('PMB-B1-A6','B1-SPK-002','Sprinkler Head — Pendent','Reliable Automatic','G5','OK','2020-08-15','—','2025-09-10','Fire Systems India','2026-09-30',['IS 15105:2002']),
      asset('PMB-B1-A7','B1-EL-001','Emergency Light 2x9W','Havells','EM28','OK','2020-08-15','—','2025-11-15','Havells India','2026-11-30',['IS 1944:1970']),
      asset('PMB-B1-A8','B1-EL-002','Emergency Light 2x9W','Havells','EM28','DEFECTIVE','2020-08-15','—','2025-11-15','Havells India','2026-11-30',['IS 1944:1970'],['Jun 2026: Battery backup not activating — replacement required URGENT']),
      asset('PMB-B1-A9','B1-HP-01','Internal Hydrant Point','Naffco','IH-65','OK','2020-08-15','—','2026-02-28','Fire Systems India','2027-02-28',['IS 3844:1989'],'65mm'),
      asset('PMB-B1-A10','B1-EX-01','Exit Sign (Internally Lit)','Legrand','EXIT-LED','OK','2020-08-15','—','2025-06-10','Legrand India','2026-06-30',['NBC 2016 Cl. 4.8.7']),
    ],
    expectedAssets:['Sprinkler Heads (one per 12 sqm)','Emergency Lights (min 1 per 30m)','Internal Hydrant','Exit Signs at every exit','Smoke Detectors'],
    expectedDocs:['Monthly Sprinkler Test Log','Emergency Light Battery Test Record'],
    applicableStandards:['IS 15105:2002','IS 1944:1970','IS 3844:1989','NBC 2016 Cl. 4.8'],
    prevFindings:['Jan 2025: 3 sprinkler heads painted over in renovation — replaced'],
  },
]

const PMB_GF_ROOMS: Room[] = [
  {
    id:'PMB-GF-R1', number:'GF-FCR-01', name:'Fire Control Room', type:'fire_control_room',
    criticality:'CRITICAL', areaSqm:40,
    assets:[
      asset('PMB-GF-A1','FCR-FACP-01','Fire Alarm Control Panel','Hochiki','ESP-240-M','OK','2020-08-15','—','2026-01-22','Hochiki India','2027-01-31',['IS 2189:2008','NBC 2016 Cl. 4.4.1'],'240 Zone Addressable','HE-2020-07841'),
      asset('PMB-GF-A2','FCR-PA-01','PA System Amplifier','Bosch','PLE-2P120','OK','2020-08-15','—','2025-11-10','Bosch Security','2026-11-30',['NBC 2016 Cl. 4.13']),
      asset('PMB-GF-A3','FCR-FE-01','CO2 Extinguisher 2kg','Ceasefire','CO2-2','OK','2022-01-10','2028-01-09','2025-08-10','Ceasefire Industries','2026-08-31',['IS 2190:2010'],'2 kg'),
      asset('PMB-GF-A4','FCR-RPH-01','Refuge Floor Phone System','Honeywell','RPM-24','OK','2020-08-15','—','2025-11-10','Honeywell India','2026-11-30',['NBC 2016 Cl. 4.11.4']),
    ],
    expectedAssets:['FACP (addressable)','PA System','Sprinkler Zone Indicator Panel','Refuge Phone System','CO2 FE','CCTV Monitor','Building Floor Plans (laminated)','Key Box'],
    expectedDocs:['Daily FCR Attendance Log','Monthly System Test Record','Emergency Contact Directory','Building Evacuation Plan (all floors)'],
    applicableStandards:['IS 2189:2008','NBC 2016 Cl. 4.4.1'],
    prevFindings:['Mar 2025: FCR not staffed 24×7 during night shift — SOP updated, third shift guard assigned'],
  },
  {
    id:'PMB-GF-R2', number:'GF-FCA-01', name:'Food Court — Entry Atrium', type:'food_court',
    criticality:'HIGH', areaSqm:1200,
    assets:[
      asset('PMB-GF-A5','FC-KS-01','Kitchen Suppression System','Amerex','KSU-30','OK','2021-05-20','2027-05-19','2026-05-15','Amerex India','2027-05-31',['NBC 2016 Cl. 4.16','NFPA 17A'],'30 litre'),
      asset('PMB-GF-A6','FC-SPK-001','Sprinkler Head — Upright (K-factor 8.0)','Central','F1FR-QR','OK','2021-05-20','—','2025-09-10','Fire Systems India','2026-09-30',['IS 15105:2002']),
      asset('PMB-GF-A7','FC-FE-001','K-Class Extinguisher 6L','Ceasefire','K-6','OK','2022-06-10','2028-06-09','2026-06-01','Ceasefire Industries','2027-06-30',['IS 2190:2010','NFPA 10'],'6 litre'),
      asset('PMB-GF-A8','FC-FE-002','K-Class Extinguisher 6L','Ceasefire','K-6','OK','2022-06-10','2028-06-09','2026-06-01','Ceasefire Industries','2027-06-30',['IS 2190:2010'],'6 litre'),
      asset('PMB-GF-A9','FC-SD-001','Multi-sensor Detector','Hochiki','SFL-E','OK','2021-05-20','—','2026-01-22','Hochiki India','2027-01-31',['IS 2189:2008']),
      asset('PMB-GF-A10','FC-EL-001','Emergency Light','Havells','EM28','OK','2021-05-20','—','2025-11-15','Havells India','2026-11-30',['IS 1944:1970']),
      asset('PMB-GF-A11','FC-HP-01','Internal Hydrant 65mm','Naffco','IH-65','OK','2021-05-20','—','2026-02-28','Fire Systems India','2027-02-28',['IS 3844:1989'],'65mm'),
    ],
    expectedAssets:['Kitchen Suppression System (per cooking station)','K-Class FE (x2 per kitchen)','Sprinkler Heads (enhanced K-factor)','Multi-sensor Detectors','Exhaust Hood Fusible Links','Internal Hydrant','Emergency Lights','Exit Signs'],
    expectedDocs:['Kitchen Suppression Monthly Test Record','Gas Safety Certificate (LPG vendor)','PESO LPG NOC','Kitchen Hood Cleaning Record (quarterly)','Fire Safety SOP for kitchen staff'],
    applicableStandards:['NBC 2016 Cl. 4.16','IS 2190:2010','IS 15105:2002'],
    prevFindings:['Dec 2024: 2 fusible links in kitchen exhaust hood found corroded — replaced','Aug 2024: K-Class FE near Wok station expired — replaced immediately'],
  },
  {
    id:'PMB-GF-R3', number:'GF-SECURITY-01', name:'Security Control Room', type:'security_room',
    criticality:'HIGH', areaSqm:30,
    assets:[
      asset('PMB-GF-A12','SEC-FE-01','CO2 Extinguisher 2kg','Minimax','CO2-2','OK','2022-01-10','2028-01-09','2025-08-10','Minimax India','2026-08-31',['IS 2190:2010'],'2 kg'),
      asset('PMB-GF-A13','SEC-EL-01','Emergency Light','Havells','EM28','OK','2022-01-10','—','2025-11-15','Havells India','2026-11-30',['IS 1944:1970']),
    ],
    expectedAssets:['CO2 FE','Emergency Light','Smoke Detector','Key Rack (fire systems keys)','Emergency Exit Map'],
    expectedDocs:['Security SOP for fire emergencies','Fire drill attendance record','Emergency contact list'],
    applicableStandards:['IS 2190:2010','IS 1944:1970','NBC 2016 Cl. 4.4'],
    prevFindings:[],
  },
  {
    id:'PMB-GF-R4', number:'GF-LOBBY-01', name:'Main Entry Lobby', type:'lobby',
    criticality:'NORMAL', areaSqm:800,
    assets:[
      asset('PMB-GF-A14','LBY-SPK-001','Sprinkler Head — Concealed','Tyco','EC-17','OK','2020-08-15','—','2025-09-10','Fire Systems India','2026-09-30',['IS 15105:2002']),
      asset('PMB-GF-A15','LBY-SPK-002','Sprinkler Head — Concealed','Tyco','EC-17','OK','2020-08-15','—','2025-09-10','Fire Systems India','2026-09-30',['IS 15105:2002']),
      asset('PMB-GF-A16','LBY-MCP-01','Manual Call Point','Hochiki','YBN-R/3','OK','2020-08-15','—','2026-01-22','Hochiki India','2027-01-31',['IS 2189:2008']),
      asset('PMB-GF-A17','LBY-EX-01','Exit Sign','Legrand','EXIT-LED','OK','2020-08-15','—','2025-06-10','Legrand','2026-06-30',['NBC 2016 Cl. 4.8.7']),
      asset('PMB-GF-A18','LBY-HP-01','Internal Hydrant 65mm','Naffco','IH-65','OK','2020-08-15','—','2026-02-28','Fire Systems India','2027-02-28',['IS 3844:1989'],'65mm'),
      asset('PMB-GF-A19','LBY-FE-001','DCP Extinguisher 6kg','Minimax','ABC-6','OK','2022-01-10','2028-01-09','2026-01-08','Minimax India','2027-01-31',['IS 2190:2010'],'6 kg'),
    ],
    expectedAssets:['Sprinkler Heads','MCPs','Exit Signs','Emergency Lights','Internal Hydrant','DCP FE','Beam Detector (for high ceiling)'],
    expectedDocs:['Evacuation Route Map (displayed)','Assembly Point Signage'],
    applicableStandards:['IS 15105:2002','IS 2189:2008','NBC 2016 Cl. 4.8'],
    prevFindings:[],
  },
]

const PMB_FF_ROOMS: Room[] = [
  {
    id:'PMB-FF-R1', number:'FF-STR-01', name:'Staircase 1 — Pressurised (North)', type:'staircase',
    criticality:'CRITICAL', areaSqm:60,
    assets:[
      asset('PMB-FF-A1','STR1-PFAN-01','Pressurisation Fan AHU','Kruger','PRE-1500','OK','2020-08-15','—','2026-03-10','Kruger India','2027-03-31',['NBC 2016 Cl. 4.8.5'],'1500 CFM'),
      asset('PMB-FF-A2','STR1-DPG-01','Differential Pressure Gauge','Dwyer','Mark II','EXPIRING','2020-08-15','—','2025-06-10','Local Instruments','2026-07-31',['NBC 2016 Cl. 4.8.5'],['Mar 2025: Gauge reading below 8 Pa — fan belt tightened. Monitor closely.']),
      asset('PMB-FF-A3','STR1-EL-01','Emergency Light (battery 3hr)','Havells','EM30-3H','OK','2020-08-15','—','2025-11-15','Havells India','2026-11-30',['IS 1944:1970']),
      asset('PMB-FF-A4','STR1-EX-01','Floor Number Signage / Exit Arrow','Legrand','—','OK','2020-08-15','—','2025-06-10','Legrand','2026-06-30',['NBC 2016 Cl. 4.8.6']),
    ],
    expectedAssets:['Pressurisation Fan + Differential Pressure Gauge','Emergency Lights (every 3m)','Floor Number Signs','Exit Direction Arrows','Self-Closing Door with Smoke Seal','Door Release Mechanism (fail-safe)'],
    expectedDocs:['Monthly Pressurisation Test Record (min 8 Pa maintained)','Smoke Seal Door Inspection Log'],
    applicableStandards:['NBC 2016 Cl. 4.8.5','IS 1944:1970'],
    prevFindings:['Mar 2025: Pressure drop noted — fan belt tightened and re-tested'],
  },
]

const PMB_2F_ROOMS: Room[] = [
  {
    id:'PMB-2F-R1', number:'2F-SVR-01', name:'Server Room / Data Centre', type:'server_room',
    criticality:'CRITICAL', areaSqm:80,
    assets:[
      asset('PMB-2F-A1','SVR-GS-01','Gas Suppression — FM200','Minimax','FM200 System','OK','2020-08-15','2028-08-14','2026-03-01','Minimax India','2027-03-31',['NBC 2016 Cl. 4.18'],'40 kg FM-200'),
      asset('PMB-2F-A2','SVR-VESDA-01','VESDA Aspirating Smoke Detector','Xtralis','VSP-015','OK','2020-08-15','—','2026-01-22','Xtralis India','2027-01-31',['IS 2189:2008'],[],'Aspirating 4-sample'),
      asset('PMB-2F-A3','SVR-FE-01','CO2 Extinguisher 4.5kg','Ceasefire','CO2-4.5','OK','2020-08-15','2028-08-14','2025-08-10','Ceasefire Industries','2026-08-31',['IS 2190:2010'],'4.5 kg'),
      asset('PMB-2F-A4','SVR-UPS-FE-01','CO2 Extinguisher 2kg (UPS Room)','Ceasefire','CO2-2','EXPIRING','2020-08-15','2026-07-14','2025-07-10','Ceasefire Industries','2026-07-31',['IS 2190:2010'],['Expiry approaching — replace by Jul 2026'],'2 kg'),
    ],
    expectedAssets:['FM-200 Gas Suppression (Full room flooding)','VESDA / Aspirating Detector','CO2 FEs (x2)','Abort Switch (outside room)','Release Warning Siren','Under-floor Detector','Raised Floor Suppression Nozzles'],
    expectedDocs:['FM-200 Cylinder Weight Check (monthly log)','Gas Suppression Acceptance Test Certificate','BMS Integration Certificate','24hr Environmental Monitoring Record'],
    applicableStandards:['NBC 2016 Cl. 4.18','IS 2189:2008','NFPA 75 (reference)'],
    prevFindings:['Jan 2025: FM-200 weight log not updated — AMC vendor contacted'],
  },
]

export const PHOENIX_MALL: Facility = {
  id:'F-PMB', name:'Phoenix Mall — Bengaluru', org:'Phoenix Group',
  type:'Shopping Mall (NBC Group G — Assembly)',
  address:'Velankani Tech Park Road, Whitefield', city:'Bengaluru', state:'Karnataka', pin:'560066',
  complianceScore:82, fri:82.3, nocStatus:'Valid', nocExpiry:'14 May 2027',
  nocNumber:'KSFES/BLR/2024/07843-NOC',
  fireStation:'Whitefield Fire Station', distanceKm:'1.8',
  emergencyContact:'+91 98450 01234 (Anil Mehta — Fire Safety Officer)',
  authority:'Karnataka State Fire and Emergency Services (KSFES) — Bengaluru Division',
  criticalAreas:['Fire Pump Room (B2)','LV Sub-Station (B1)','Server Room (2F)','Food Court Kitchen','Fire Control Room (GF)'],
  prevMajorFindings:['Apr 2024: 3 staircase doors found propped open — immediate corrective action taken','Jan 2024: Terrace tank water level low — inlet valve repaired'],
  buildings:[
    {
      id:'PMB-BLK-A', code:'PMB-A', name:'Main Mall Block', heightM:22, nbcGroup:'G — Assembly / Mercantile',
      builtUpAreaSqm:52000, basements:2, totalFloors:5, occupancy:8000, riskCategory:'HIGH',
      constructionType:'RCC Framed', yearBuilt:2018, complianceScore:82,
      floors:[
        { id:'PMB-B2', level:-2, name:'Basement 2 — B2', criticalAreas:['Fire Pump Room','UG Tank','DG Room'], rooms:PMB_B2_ROOMS },
        { id:'PMB-B1', level:-1, name:'Basement 1 — B1', criticalAreas:['LV Sub-Station','Service Corridor'], rooms:PMB_B1_ROOMS },
        { id:'PMB-GF', level:0,  name:'Ground Floor — GF', criticalAreas:['Fire Control Room','Food Court Kitchen'], rooms:PMB_GF_ROOMS },
        { id:'PMB-FF', level:1,  name:'First Floor — FF', criticalAreas:['Pressurised Staircase'], rooms:PMB_FF_ROOMS },
        { id:'PMB-2F', level:2,  name:'Second Floor — 2F', criticalAreas:['Server Room'], rooms:PMB_2F_ROOMS },
      ],
      requiredSystems:['Automatic Fire Alarm System (Addressable)','Wet Pipe Sprinkler System','Internal & External Hydrant System','Kitchen Suppression (Food Court)','Gas Suppression (Server Room + LV Sub-Station)','Staircase Pressurisation (all 6)','Emergency Lighting','Public Address (Voice Alarm)','Firefighting Lift (x1)'],
      requiredDocs:['Annual Fire Safety Audit Report','Monthly System Test Reports','AMC Certificates (all systems)','PESO NOC (LPG)','Fire NOC (KSFES)','Evacuation Plan (all floors)','Fire Safety Officer Appointment Letter'],
      applicableStandards:['NBC 2016 Part 4','IS 2189:2008','IS 15105:2002','IS 3844:1989','IS 2190:2010','IS 1944:1970'],
    },
  ],
}

// ─── FACILITY 2: Apollo Hospital Delhi ───────────────────────────────────────
export const APOLLO_HOSPITAL: Facility = {
  id:'F-AHD', name:'Apollo Hospital — New Delhi', org:'Apollo Health & Lifestyle Ltd',
  type:'Hospital (NBC Group C — Institutional)',
  address:'Sarita Vihar, Delhi Mathura Road', city:'New Delhi', state:'Delhi', pin:'110076',
  complianceScore:91, fri:91.7, nocStatus:'Valid', nocExpiry:'30 Nov 2026',
  nocNumber:'DFS/SARITA/NOC/2023/0441',
  fireStation:'Sarita Vihar Fire Station', distanceKm:'0.8',
  emergencyContact:'+91 11-71791090 (Safety Officer — 24×7)',
  authority:'Delhi Fire Service (DFS) — Zone 5',
  criticalAreas:['Operation Theatre Complex (2F)','ICU / CCU (3F)','MRI / CT Suite (B1)','Pharmacy Store (B1)','Medical Gas Manifold Room (B1)','CSSD (2F)'],
  prevMajorFindings:['Feb 2025: Horizontal evacuation path in ICU partially blocked — cleared immediately','Sep 2024: Oxygen manifold area — CO2 FE incorrectly placed (must be DCP) — replaced'],
  buildings:[
    {
      id:'AHD-BLK-A', code:'AHD-A', name:'Main Hospital Block', heightM:48, nbcGroup:'C — Institutional (Hospital)',
      builtUpAreaSqm:38000, basements:1, totalFloors:11, occupancy:2400, riskCategory:'CRITICAL',
      constructionType:'RCC Framed — Fire Resisting', yearBuilt:2001, complianceScore:91,
      floors:[
        {
          id:'AHD-B1', level:-1, name:'Basement 1 — B1', criticalAreas:['Medical Gas Manifold','Pharmacy Store','MRI Suite'],
          rooms:[
            {
              id:'AHD-B1-R1', number:'B1-MG-01', name:'Medical Gas Manifold Room', type:'medical_gas_room',
              criticality:'CRITICAL', areaSqm:45,
              assets:[
                asset('AHD-B1-A1','MGM-FE-01','DCP Extinguisher 5kg','Minimax','ABC-5','OK','2021-03-15','2027-03-14','2026-03-10','Minimax India','2027-03-31',['IS 2190:2010','NBC 2016 Cl. 4.19'],'5 kg'),
                asset('AHD-B1-A2','MGM-SD-01','Smoke Detector (Addressable)','Siemens','OP721','OK','2021-03-15','—','2026-01-10','Siemens India','2027-01-31',['IS 2189:2008']),
                asset('AHD-B1-A3','MGM-MCP-01','Manual Call Point','Siemens','DM1151','OK','2021-03-15','—','2026-01-10','Siemens India','2027-01-31',['IS 2189:2008']),
              ],
              expectedAssets:['DCP FE 5kg (NO CO2 near medical O2 — NFPA 99)','Smoke Detector','MCP','No-Smoking Sign','Cylinder Chained Storage','O2 + Medical Gas Cylinder Manifest'],
              expectedDocs:['PESO Medical Gas NOC','Cylinder Inspection Certificate','Gas Purity Test Records','Manifold Service Record'],
              applicableStandards:['NBC 2016 Cl. 4.19','IS 2190:2010','NFPA 99 (reference)'],
              prevFindings:['Sep 2024: CO2 extinguisher found near O2 manifold — replaced with DCP immediately. CO2 is not acceptable near oxygen manifold per NFPA 99.'],
            },
            {
              id:'AHD-B1-R2', number:'B1-PHARM-01', name:'Pharmacy Store', type:'pharmacy_store',
              criticality:'HIGH', areaSqm:160,
              assets:[
                asset('AHD-B1-A4','PHARM-FE-01','DCP Extinguisher 6kg','Ceasefire','ABC-6','OK','2022-01-10','2028-01-09','2026-01-08','Ceasefire Industries','2027-01-31',['IS 2190:2010'],'6 kg'),
                asset('AHD-B1-A5','PHARM-FE-02','CO2 Extinguisher 4.5kg','Ceasefire','CO2-4.5','OK','2022-01-10','2028-01-09','2026-01-08','Ceasefire Industries','2027-01-31',['IS 2190:2010'],'4.5 kg'),
                asset('AHD-B1-A6','PHARM-SPK-01','Sprinkler Head — Concealed','Tyco','EC-17','OK','2021-03-15','—','2025-09-10','Fire Systems India','2026-09-30',['IS 15105:2002']),
              ],
              expectedAssets:['DCP FE (x2)','CO2 FE (for electronics)','Sprinkler Heads','Smoke Detector','Heat Detector','Emergency Light','Internal Hydrant'],
              expectedDocs:['Pharmacy Cold Storage Fire Risk Assessment','Drug Licence (Schedule H records)','Flammable Solvent Storage Record'],
              applicableStandards:['IS 2190:2010','IS 15105:2002','NBC 2016 Cl. 4.6'],
              prevFindings:[],
            },
          ],
        },
        {
          id:'AHD-GF', level:0, name:'Ground Floor — Emergency & Casualty', criticalAreas:['Emergency Ward','Trauma Bay'],
          rooms:[
            {
              id:'AHD-GF-R1', number:'GF-EMR-01', name:'Emergency & Trauma Unit', type:'emergency_ward',
              criticality:'CRITICAL', areaSqm:280,
              assets:[
                asset('AHD-GF-A1','EMR-FE-01','DCP Extinguisher 6kg','Minimax','ABC-6','OK','2022-06-10','2028-06-09','2026-06-01','Minimax India','2027-06-30',['IS 2190:2010'],'6 kg'),
                asset('AHD-GF-A2','EMR-FE-02','CO2 Extinguisher 4.5kg','Minimax','CO2-4.5','OK','2022-06-10','2028-06-09','2026-06-01','Minimax India','2027-06-30',['IS 2190:2010'],'4.5 kg'),
                asset('AHD-GF-A3','EMR-EL-01','Emergency Light 3hr Backup','Legrand','URA-15','OK','2022-06-10','—','2025-11-15','Legrand India','2026-11-30',['IS 1944:1970','NBC 2016 Cl. 4.9']),
                asset('AHD-GF-A4','EMR-HP-01','Internal Hydrant 65mm','Naffco','IH-65','OK','2021-03-15','—','2026-02-28','Fire Systems India','2027-02-28',['IS 3844:1989'],'65mm'),
                asset('AHD-GF-A5','EMR-SD-01','Smoke + Heat Multi-sensor','Siemens','OMP721','OK','2021-03-15','—','2026-01-10','Siemens India','2027-01-31',['IS 2189:2008']),
              ],
              expectedAssets:['DCP FE (x2)','CO2 FE (for medical equipment areas)','Emergency Lights (3hr backup)','Internal Hydrant','Multi-sensor Detector','MCP','Exit Signs (with arrows)','Horizontal Evacuation Route Signage'],
              expectedDocs:['Hospital Fire Safety Plan','Horizontal Evacuation Drill Record (quarterly)','Patient Evacuation SOP','NBC 2016 Cl. 4.9 Compliance Certificate'],
              applicableStandards:['NBC 2016 Cl. 4.9 (Hospital — Horizontal Evacuation)','IS 2190:2010','IS 1944:1970'],
              prevFindings:['Feb 2025: Evacuation path partially blocked by medical equipment — cleared and SOP updated'],
            },
          ],
        },
        {
          id:'AHD-2F', level:2, name:'Second Floor — Operation Theatre Complex', criticalAreas:['OT-1 to OT-8','CSSD','OT Store'],
          rooms:[
            {
              id:'AHD-2F-R1', number:'2F-OT-01', name:'Operation Theatre 1 — General Surgery', type:'operation_theatre',
              criticality:'CRITICAL', areaSqm:65,
              assets:[
                asset('AHD-2F-A1','OT1-FE-01','DCP Extinguisher 2kg (Clean Agent)','Ceasefire','Clean-Agent-2','OK','2022-01-10','2028-01-09','2026-01-08','Ceasefire Industries','2027-01-31',['IS 2190:2010','NFPA 99'],'2 kg Clean Agent'),
                asset('AHD-2F-A2','OT1-SD-01','Multi-sensor Detector (intrinsically safe)','Siemens','OMP721-IS','OK','2022-01-10','—','2026-01-10','Siemens India','2027-01-31',['IS 2189:2008']),
                asset('AHD-2F-A3','OT1-EL-01','Emergency Light — Theatre Grade','Legrand','URA-15','OK','2022-01-10','—','2025-11-15','Legrand India','2026-11-30',['IS 1944:1970','NBC 2016 Cl. 4.9']),
                asset('AHD-2F-A4','OT1-MCP-01','Manual Call Point (protected cover)','Siemens','DM1151-P','OK','2022-01-10','—','2026-01-10','Siemens India','2027-01-31',['IS 2189:2008']),
              ],
              expectedAssets:['Clean Agent FE (NOT DCP or CO2 — risk to sterile field)','Multi-sensor Detector (intrinsically safe — no spark risk)','Emergency Light','MCP (with protective cover)','Medical Gas Outlets — Fire shutoff valve accessible'],
              expectedDocs:['OT Fire Drills Record (simulated — patient present procedure)','Medical Gas Shutoff SOP','OT-specific Fire Safety Induction for all surgeons'],
              applicableStandards:['NBC 2016 Cl. 4.9','IS 2189:2008','NFPA 99 (reference — medical gas & OT)'],
              prevFindings:['No findings in last 2 inspections'],
            },
          ],
        },
        {
          id:'AHD-3F', level:3, name:'Third Floor — ICU & CCU', criticalAreas:['MICU','SICU','CCU'],
          rooms:[
            {
              id:'AHD-3F-R1', number:'3F-MICU-01', name:'Medical Intensive Care Unit (MICU)', type:'icu',
              criticality:'CRITICAL', areaSqm:180,
              assets:[
                asset('AHD-3F-A1','MICU-FE-01','DCP Extinguisher 5kg','Minimax','ABC-5','OK','2022-01-10','2028-01-09','2026-01-08','Minimax India','2027-01-31',['IS 2190:2010'],'5 kg'),
                asset('AHD-3F-A2','MICU-EL-01','Emergency Light 3hr Backup','Havells','EM30-3H','OK','2022-01-10','—','2025-11-15','Havells India','2026-11-30',['IS 1944:1970','NBC 2016 Cl. 4.9']),
                asset('AHD-3F-A3','MICU-SD-01','Smoke Detector','Siemens','OP721','OK','2022-01-10','—','2026-01-10','Siemens India','2027-01-31',['IS 2189:2008']),
                asset('AHD-3F-A4','MICU-HP-01','Internal Hydrant 65mm','Naffco','IH-65','OK','2022-01-10','—','2026-02-28','Fire Systems India','2027-02-28',['IS 3844:1989'],'65mm'),
              ],
              expectedAssets:['DCP FE 5kg','Emergency Lights (3hr backup — life support zones)','Horizontal Evacuation Signage','Internal Hydrant','Smoke Detectors','Patient Evacuation Chairs (trolleys available)'],
              expectedDocs:['ICU Horizontal Evacuation Drill Record','Patient-on-Ventilator Evacuation SOP','Night Duty Fire Protocol'],
              applicableStandards:['NBC 2016 Cl. 4.9','IS 1944:1970','IS 2190:2010'],
              prevFindings:[],
            },
          ],
        },
      ],
      requiredSystems:['Automatic Fire Alarm System (Addressable)','Wet Pipe Sprinklers (all areas except OT)','Internal Hydrant System','Medical Gas Fire Shutoff','Emergency Lighting (3hr backup — NBC Cl. 4.9)','Horizontal Evacuation System (each floor)','Public Address System','Patient Evacuation Lifts'],
      requiredDocs:['Annual Fire Safety Audit Report','Quarterly Evacuation Drill Records','Hospital Fire Safety Plan','Medical Gas PESO NOC','NABH Fire Safety Compliance Certificate','DFS Fire NOC'],
      applicableStandards:['NBC 2016 Part 4 — Cl. 4.9 (Institutional)','IS 2189:2008','IS 15105:2002','IS 3844:1989','IS 2190:2010','IS 1944:1970'],
    },
  ],
}

// ─── FACILITY 3: Infosys Mysuru Campus ───────────────────────────────────────
export const INFOSYS_MYSURU: Facility = {
  id:'F-IMY', name:'Infosys Global Education Centre — Mysuru', org:'Infosys Ltd',
  type:'IT Campus / Educational (NBC Group B + E)',
  address:'Electronics City, Hunsur Road', city:'Mysuru', state:'Karnataka', pin:'570016',
  complianceScore:88, fri:88.1, nocStatus:'Valid', nocExpiry:'22 Aug 2026',
  nocNumber:'KSFES/MYS/2023/1182-NOC',
  fireStation:'Hebbal Fire Station, Mysuru', distanceKm:'3.2',
  emergencyContact:'+91 821-2408000 (Security Control Room — 24×7)',
  authority:'KSFES, Mysuru Division',
  criticalAreas:['Main Server Farm (DC-1, 4F)','Electrical Sub-Station (DC-1, B1)','Chemical Lab','Gas Storage Area'],
  prevMajorFindings:['Nov 2024: Staircase emergency lighting battery backup test not conducted in 6 months — all units tested and records updated'],
  buildings:[
    {
      id:'IMY-DC1', code:'DC-1', name:'Development Centre 1 (DC-1)', heightM:20, nbcGroup:'E — Business / IT',
      builtUpAreaSqm:22000, basements:1, totalFloors:5, occupancy:3500, riskCategory:'MEDIUM',
      constructionType:'RCC Framed', yearBuilt:2010, complianceScore:88,
      floors:[
        {
          id:'IMY-GF', level:0, name:'Ground Floor — Reception & Cafeteria', criticalAreas:['Main Reception','Security'],
          rooms:[
            {
              id:'IMY-GF-R1', number:'GF-RCE-01', name:'Main Reception & Lobby', type:'lobby',
              criticality:'NORMAL', areaSqm:350,
              assets:[
                asset('IMY-GF-A1','IMY-FE-001','DCP Extinguisher 6kg','Minimax','ABC-6','OK','2022-03-10','2028-03-09','2026-03-01','Minimax India','2027-03-31',['IS 2190:2010'],'6 kg'),
                asset('IMY-GF-A2','IMY-SD-001','Smoke Detector — Addressable','Notifier','FST-951','OK','2022-03-10','—','2025-12-15','Notifier India','2026-12-31',['IS 2189:2008']),
                asset('IMY-GF-A3','IMY-MCP-001','Manual Call Point','Notifier','NBG-12LX','OK','2022-03-10','—','2025-12-15','Notifier India','2026-12-31',['IS 2189:2008']),
                asset('IMY-GF-A4','IMY-EL-001','Emergency Light 2x9W','Havells','EM28','OK','2022-03-10','—','2025-11-15','Havells India','2026-11-30',['IS 1944:1970']),
                asset('IMY-GF-A5','IMY-HP-001','Internal Hydrant 65mm','Naffco','IH-65','OK','2022-03-10','—','2026-02-28','Fire Systems India','2027-02-28',['IS 3844:1989'],'65mm'),
              ],
              expectedAssets:['DCP FE','Smoke Detectors','MCPs','Emergency Lights','Internal Hydrant','Exit Signs'],
              expectedDocs:['Building Evacuation Map (displayed at reception)'],
              applicableStandards:['IS 2190:2010','IS 2189:2008','IS 1944:1970','NBC 2016 Cl. 4.7'],
              prevFindings:[],
            },
          ],
        },
        {
          id:'IMY-4F', level:4, name:'Fourth Floor — Server Farm & DC', criticalAreas:['Server Farm','UPS Room'],
          rooms:[
            {
              id:'IMY-4F-R1', number:'4F-SRV-01', name:'Server Farm (Tier III DC)', type:'server_room',
              criticality:'CRITICAL', areaSqm:400,
              assets:[
                asset('IMY-4F-A1','SRV-VESDA-01','VESDA Aspirating Smoke Detector','Xtralis','VSP-028','OK','2022-03-10','—','2026-01-20','Xtralis India','2027-01-31',['IS 2189:2008'],'Aspirating — 28 sampling points','XL-2022-SRV-01'),
                asset('IMY-4F-A2','SRV-GS-01','Novec 1230 Gas Suppression','Kidde','Novec 1230','OK','2022-03-10','2030-03-09','2026-03-01','Kidde India','2027-03-31',['NBC 2016 Cl. 4.18'],'200 kg Novec 1230'),
                asset('IMY-4F-A3','SRV-FE-01','CO2 Extinguisher 9kg','Ceasefire','CO2-9','OK','2022-03-10','2028-03-09','2026-03-01','Ceasefire Industries','2027-03-31',['IS 2190:2010'],'9 kg'),
                asset('IMY-4F-A4','SRV-UFL-DT-01','Under-Floor Heat Detector','Siemens','FDO241','OK','2022-03-10','—','2025-12-15','Siemens India','2026-12-31',['IS 2189:2008']),
              ],
              expectedAssets:['VESDA Aspirating Detector','Gas Suppression (Novec 1230 / FM-200)','Under-floor Detectors','CO2 FEs (x2)','Abort Switch','Release Warning Horn','Raised Floor Nozzles','BMS Integration Module'],
              expectedDocs:['Monthly Novec Weight Log','Gas Suppression Acceptance Test Certificate','UPS / Battery Room Ventilation Record','Annual DCIM Fire Interface Test'],
              applicableStandards:['NBC 2016 Cl. 4.18','IS 2189:2008'],
              prevFindings:[],
            },
          ],
        },
      ],
      requiredSystems:['Addressable AFAS','Wet Pipe Sprinklers','Gas Suppression (Server Farm)','Internal Hydrants','Emergency Lighting','PA System','Staircase Pressurisation'],
      requiredDocs:['Annual Audit Report','Monthly System Test','AMC Certificates','Fire NOC (KSFES)'],
      applicableStandards:['NBC 2016 Part 4','IS 2189:2008','IS 15105:2002','IS 3844:1989','IS 2190:2010'],
    },
  ],
}

// ─── FACILITY 4: L&T Manufacturing Plant Chennai ──────────────────────────────
export const LT_CHENNAI: Facility = {
  id:'F-LTC', name:'L&T Manufacturing Plant — Chennai', org:'Larsen & Toubro Ltd',
  type:'Heavy Engineering / Industrial (NBC Group G — Industrial)',
  address:'SIPCOT Industrial Complex, Oragadam', city:'Chennai', state:'Tamil Nadu', pin:'602105',
  complianceScore:74, fri:74.8, nocStatus:'Expiring', nocExpiry:'30 Sep 2026',
  nocNumber:'TNFRS/ORGDM/NOC/2023/0288',
  fireStation:'Oragadam Fire Station (TNFRS)', distanceKm:'2.4',
  emergencyContact:'+91 44-67891234 (Safety Officer — 24×7)',
  authority:'Tamil Nadu Fire and Rescue Services (TNFRS) — Kancheepuram District',
  criticalAreas:['Welding Bay (Assembly Shop)','Chemical Store','LPG Bank','Electrical Substation','Paint Shop'],
  prevMajorFindings:[
    'Mar 2025: LPG hose connections in Bay 3 found worn — replaced immediately. PESO inspector informed.',
    'Oct 2024: CO2 extinguishers in Paint Shop expired — 3 units replaced. Root cause: AMC checklist gap.',
    'Jun 2024: Fire exit route in Assembly Bay 2 partially blocked by raw material — cleared and disciplinary action taken.',
  ],
  buildings:[
    {
      id:'LTC-ASM', code:'ASM-A1', name:'Assembly Shop A1', heightM:14, nbcGroup:'G — Industrial',
      builtUpAreaSqm:8500, basements:0, totalFloors:1, occupancy:320, riskCategory:'HIGH',
      constructionType:'Pre-engineered Steel Building (PEB)', yearBuilt:2014, complianceScore:74,
      floors:[
        {
          id:'LTC-GF', level:0, name:'Ground Floor — Production Floor', criticalAreas:['Welding Bay','CNC Area','LPG Bank'],
          rooms:[
            {
              id:'LTC-GF-R1', number:'GF-WELD-01', name:'Welding Bay — Bay 3', type:'welding_area',
              criticality:'CRITICAL', areaSqm:480,
              assets:[
                asset('LTC-GF-A1','WB-FE-001','CO2 Extinguisher 9kg','Minimax','CO2-9','OK','2022-01-10','2028-01-09','2026-01-08','Minimax India','2027-01-31',['IS 2190:2010','IS 818 (Welding safety)'],'9 kg'),
                asset('LTC-GF-A2','WB-FE-002','DCP Extinguisher 9kg','Minimax','ABC-9','OK','2022-01-10','2028-01-09','2026-01-08','Minimax India','2027-01-31',['IS 2190:2010'],'9 kg'),
                asset('LTC-GF-A3','WB-FE-003','DCP Extinguisher 9kg','Minimax','ABC-9','EXPIRING','2021-06-10','2026-06-09','2025-06-05','Minimax India','2026-06-30',['IS 2190:2010'],['Expiry within 3 months — schedule replacement'],'9 kg'),
                asset('LTC-GF-A4','WB-HD-001','Heat Detector (Fixed Temp 68°C)','Siemens','FDO241','OK','2022-01-10','—','2025-12-15','Siemens India','2026-12-31',['IS 2189:2008']),
                asset('LTC-GF-A5','WB-HP-001','Internal Hydrant 65mm','Naffco','IH-65','DEFECTIVE','2022-01-10','—','2025-02-28','Fire Systems India','2026-06-30',['IS 3844:1989'],['Apr 2025: Hydrant outlet thread damaged — coupling cannot be attached. Replacement required URGENT.'],'65mm'),
                asset('LTC-GF-A6','WB-EL-001','Emergency Light','Havells','EM28','OK','2022-01-10','—','2025-11-15','Havells India','2026-11-30',['IS 1944:1970']),
                asset('LTC-GF-A7','WB-EX-001','Exit Sign (Explosion-proof)','Legrand','EXIT-EX','OK','2022-01-10','—','2025-06-10','Legrand India','2026-06-30',['NBC 2016 Cl. 4.8.7']),
              ],
              expectedAssets:['CO2 FE 9kg (x2)','DCP FE 9kg (x2)','Sand Bucket (x4)','Heat Detector (not smoke — welding fumes)','Internal Hydrant','Emergency Light','Exit Signs','Welding Screen / Curtain'],
              expectedDocs:['Hot Work Permit System Log','Welding Gas Cylinder Inspection Record','Flashback Arrestor Inspection Log','IS 818 Compliance Certificate'],
              applicableStandards:['IS 2190:2010','IS 818:1968 (Code for Welding Safety)','NBC 2016 Cl. 4.6 (Industrial)'],
              prevFindings:['Mar 2025: LPG hose in adjacent bay found worn — replaced','Apr 2025: Hydrant outlet coupling thread damaged — urgent replacement pending'],
            },
            {
              id:'LTC-GF-R2', number:'GF-CHEM-01', name:'Chemical Store', type:'chemical_storage',
              criticality:'CRITICAL', areaSqm:120,
              assets:[
                asset('LTC-GF-A8','CHEM-FE-001','Foam AFFF Extinguisher 9L','Ceasefire','AFFF-9','OK','2022-01-10','2026-11-09','2025-11-05','Ceasefire Industries','2026-11-30',['IS 2190:2010','NBC 2016 Cl. 4.6'],'9 litre AFFF'),
                asset('LTC-GF-A9','CHEM-FE-002','Foam AFFF Extinguisher 9L','Ceasefire','AFFF-9','OK','2022-01-10','2026-11-09','2025-11-05','Ceasefire Industries','2026-11-30',['IS 2190:2010'],'9 litre AFFF'),
                asset('LTC-GF-A10','CHEM-HD-001','Heat Detector Fixed Temp','Siemens','FDO241','OK','2022-01-10','—','2025-12-15','Siemens India','2026-12-31',['IS 2189:2008']),
                asset('LTC-GF-A11','CHEM-MCP-001','Manual Call Point','Notifier','NBG-12LX','MISSING','2022-01-10','—','—','—','—',['IS 2189:2008'],['Jun 2025: MCP found missing during internal inspection — replacement not yet actioned. URGENT.']),
              ],
              expectedAssets:['Foam AFFF FE (x2)','Heat Detector','MCP','Spill Containment Bund','Hazardous Material Manifest (posted)','Bund Wall (min 110% of largest container volume)','Explosion-proof Electrical Fittings','Sand Buckets','No-Smoking Sign'],
              expectedDocs:['Chemical Register / MSDS for all chemicals','PESO Licence (if flammable above threshold)','Spill Response SOP','Chemical Store Inspection Log (weekly)'],
              applicableStandards:['NBC 2016 Cl. 4.6','IS 2190:2010','Factory Act 1948 — Chemical Store requirements'],
              prevFindings:['Jun 2025: MCP missing — not replaced yet (CRITICAL OPEN FINDING)','Oct 2024: Spill bund found inadequate — expanded and re-certified'],
            },
            {
              id:'LTC-GF-R3', number:'GF-CTRL-01', name:'Production Control Room', type:'control_room',
              criticality:'HIGH', areaSqm:45,
              assets:[
                asset('LTC-GF-A12','CTRL-FE-001','CO2 Extinguisher 4.5kg','Ceasefire','CO2-4.5','OK','2022-01-10','2028-01-09','2026-01-08','Ceasefire Industries','2027-01-31',['IS 2190:2010'],'4.5 kg'),
                asset('LTC-GF-A13','CTRL-GS-001','Gas Suppression System — CO2 Total Flood','Kidde','CO2-TF-30','OK','2022-01-10','—','2026-03-01','Kidde India','2027-03-31',['NBC 2016 Cl. 4.18'],'30 kg CO2'),
                asset('LTC-GF-A14','CTRL-SD-001','Smoke Detector (Addressable)','Notifier','FST-951','OK','2022-01-10','—','2025-12-15','Notifier India','2026-12-31',['IS 2189:2008']),
              ],
              expectedAssets:['CO2 Gas Suppression (total flooding)','CO2 FE','Addressable Smoke Detector','Abort Switch','Release Siren','Emergency Light','FM-200 or Novec preferred (avoid CO2 in occupied spaces)'],
              expectedDocs:['Gas Suppression System Test Certificate','Control Room Fire Safety SOP','Pre-action Procedure for personnel before system discharge'],
              applicableStandards:['NBC 2016 Cl. 4.18','IS 2189:2008'],
              prevFindings:[],
            },
          ],
        },
      ],
      requiredSystems:['Manual Fire Alarm System (Heat Detectors — Welding area)','Portable Fire Extinguishers (per bay)','Internal Hydrant System','External Yard Hydrants','Fire Water Storage (min 100,000 litres)','Foam System (chemical/paint areas)','Sprinkler System (paint shop)'],
      requiredDocs:['PESO NOC (LPG Bank)','PESO NOC (Chemical Store — if notified substance)','Factory Licence — Fire Safety Compliance','Annual Fire Safety Audit Report','Monthly Drill Records','Fire NOC (TNFRS)'],
      applicableStandards:['NBC 2016 Part 4 — Cl. 4.6 (Industrial)','IS 2190:2010','IS 2189:2008','IS 3844:1989','Factory Act 1948 — Fire Safety Provisions'],
    },
  ],
}

export const ALL_FACILITIES: Facility[] = [PHOENIX_MALL, APOLLO_HOSPITAL, INFOSYS_MYSURU, LT_CHENNAI]
