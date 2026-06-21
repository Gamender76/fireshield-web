'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

// ─── Types ────────────────────────────────────────────────────────────────────
type FormData = {
  // Step 1 — Organisation Details
  orgName: string; orgType: string; cinGstin: string; pan: string; tanNumber: string
  orgAddress: string; orgCity: string; orgState: string; orgPin: string; orgEmail: string; orgPhone: string

  // Step 2 — Applicant Details
  applicantName: string; applicantFather: string; designation: string
  applicantMobile: string; applicantEmail: string; applicantAadhar: string
  idProofType: string; idProofNumber: string
  applicantAddress: string; applicantCity: string; applicantPin: string

  // Step 3 — Site Details
  plotNumber: string; surveyNumber: string; ctsNumber: string; khasraNumber: string
  wardNumber: string; wardName: string; zone: string; revenueVillage: string
  taluka: string; district: string; state: string; pinCode: string
  policeStation: string; fireStation: string; distanceFromFireStation: string
  latitude: string; longitude: string; siteAreaSqm: string; roadWidthM: string
  siteAddress: string

  // Step 4 — Building Classification
  buildingType: string; nbcOccupancyGroup: string; useOfBuilding: string
  buildingCategory: string; riskCategory: string; constructionType: string
  yearOfConstruction: string; yearOfOccupancy: string

  // Step 5 — Building Information
  totalHeightM: string; floorsAboveGround: string; basementFloors: string
  totalBuiltUpAreaSqm: string; plinthAreaSqm: string; groundCoveragePercent: string
  refugeFloors: string; refugeFloorDetails: string
  staircaseCount: string; staircaseWidthM: string; staircaseType: string
  liftCount: string; liftCapacity: string; liftType: string
  generatorKVA: string; generatorFuelType: string; generatorFuelTankCapacity: string
  electricalLoadKW: string; occupancyLoad: string
  hasHazardousMaterials: string; hazardousDetails: string

  // Step 6 — Fire Protection Systems
  fireAlarmSystem: string; fasMake: string; fasModel: string; fasZones: string
  sprinklerSystem: string; sprinklerType: string; sprinklerCoverage: string
  hydrantSystem: string; hydrantType: string; internalHydrantCount: string; externalHydrantCount: string
  extinguisherCount: string; extinguisherTypes: string
  kitchenSuppression: string; gasSuppression: string; gasSuppressionType: string
  emergencyLighting: string; paSystem: string; refugePhoneSystem: string
  mainPumpHP: string; jockeyPumpHP: string; dieselPumpHP: string
  undergroundTankCapacity: string; terraceTankCapacity: string; groundTankCapacity: string
  smokeDetectionType: string; heatDetectionType: string
  fireControlRoom: string; fireSafetyOfficer: string; fireSafetyOfficerMobile: string

  // Step 7 — Previous NOC
  isRenewal: string; previousNOCNumber: string; previousNOCDate: string
  previousNOCAuthority: string; previousInspectionDate: string
  previousDeficiencies: string; deficiencyComplianceStatus: string
  previousNOCValidUpto: string

  // Step 8 — Documents (just tracking upload status in demo)
  doc_buildingPlan: boolean; doc_fireScheme: boolean; doc_structuralCert: boolean
  doc_occupancyCert: boolean; doc_ownershipDocs: boolean; doc_propertyTax: boolean
  doc_electricalSanction: boolean; doc_systemInstallCert: boolean
  doc_previousNOC: boolean; doc_pesoCert: boolean; doc_fireAuditReport: boolean

  // Step 9 — Declaration
  declarationAccepted: boolean; declarationName: string; declarationPlace: string; declarationDate: string
  otpVerified: boolean

  // Application meta (Step 10 / generated)
  applicationNumber: string; submittedAt: string
}

const INITIAL: FormData = {
  orgName: 'Phoenix Group Hospitality & Real Estate Pvt. Ltd.',
  orgType: 'Private Limited Company',
  cinGstin: '27AABCP1234F1ZY', pan: 'AABCP1234F', tanNumber: 'MUMH12345B',
  orgAddress: '14th Floor, One BKC, Bandra Kurla Complex', orgCity: 'Mumbai',
  orgState: 'Maharashtra', orgPin: '400051',
  orgEmail: 'compliance@phoenixgroup.in', orgPhone: '02261234567',

  applicantName: 'Rajesh Kumar Sharma', applicantFather: 'Suresh Kumar Sharma',
  designation: 'Chief Fire Safety Officer',
  applicantMobile: '9876543210', applicantEmail: 'rajesh.sharma@phoenixgroup.in',
  applicantAadhar: '2345 6789 0123',
  idProofType: 'Aadhaar Card', idProofNumber: '2345 6789 0123',
  applicantAddress: 'Flat 304, Prestige Heights, Koramangala 7th Block',
  applicantCity: 'Bengaluru', applicantPin: '560095',

  plotNumber: '47/A', surveyNumber: '123/4A', ctsNumber: '8842/A', khasraNumber: '',
  wardNumber: '56', wardName: 'Shivajinagar Ward', zone: 'Commercial',
  revenueVillage: 'Shivajinagar', taluka: 'Bengaluru North', district: 'Bengaluru Urban',
  state: 'Karnataka', pinCode: '560001',
  policeStation: 'Shivajinagar PS', fireStation: 'Gandhinagar Fire Station',
  distanceFromFireStation: '1.2',
  latitude: '12.9826', longitude: '77.5877',
  siteAreaSqm: '8500', roadWidthM: '18',
  siteAddress: 'Plot No. 47/A, Survey No. 123/4A, Cunningham Road, Bengaluru — 560001',

  buildingType: 'shopping_mall', nbcOccupancyGroup: 'G',
  useOfBuilding: 'Shopping Mall with Multiplex and Food Court',
  buildingCategory: 'High Rise — Group G Assembly Occupancy',
  riskCategory: 'HIGH', constructionType: 'RCC Framed Structure',
  yearOfConstruction: '2018', yearOfOccupancy: '2020',

  totalHeightM: '32', floorsAboveGround: '5', basementFloors: '2',
  totalBuiltUpAreaSqm: '52000', plinthAreaSqm: '8200', groundCoveragePercent: '52',
  refugeFloors: '0', refugeFloorDetails: '',
  staircaseCount: '6', staircaseWidthM: '1.5', staircaseType: 'Pressurised',
  liftCount: '8', liftCapacity: '8 persons / 630 kg', liftType: 'Passenger + 1 Firefighting Lift',
  generatorKVA: '500', generatorFuelType: 'Diesel (HSD)',
  generatorFuelTankCapacity: '2000 litres',
  electricalLoadKW: '2800', occupancyLoad: '8000',
  hasHazardousMaterials: 'No', hazardousDetails: '',

  fireAlarmSystem: 'Yes', fasMake: 'Hochiki', fasModel: 'ESP Series Addressable',
  fasZones: '42',
  sprinklerSystem: 'Yes', sprinklerType: 'Wet Pipe', sprinklerCoverage: 'All Floors + Basements',
  hydrantSystem: 'Yes', hydrantType: 'Internal + External',
  internalHydrantCount: '28', externalHydrantCount: '6',
  extinguisherCount: '148', extinguisherTypes: 'CO2, DCP, Foam, K-Class (Kitchen)',
  kitchenSuppression: 'Yes', gasSuppression: 'Yes', gasSuppressionType: 'FM-200 (Server Room + LV Room)',
  emergencyLighting: 'Yes', paSystem: 'Yes', refugePhoneSystem: 'Yes',
  mainPumpHP: '22', jockeyPumpHP: '7.5', dieselPumpHP: '22',
  undergroundTankCapacity: '200000', terraceTankCapacity: '50000', groundTankCapacity: '0',
  smokeDetectionType: 'Addressable Photo-electric + Beam Detectors', heatDetectionType: 'Rate of Rise + Fixed Temp',
  fireControlRoom: 'Ground Floor — Main Lobby (24×7 staffed)', fireSafetyOfficer: 'Mr. Anil Mehta',
  fireSafetyOfficerMobile: '9845001234',

  isRenewal: 'Yes', previousNOCNumber: 'KSFES/BLR/NOC/2022/07843',
  previousNOCDate: '2022-06-15', previousNOCAuthority: 'KSFES, Bengaluru Division',
  previousInspectionDate: '2022-05-28', previousNOCValidUpto: '2024-06-14',
  previousDeficiencies: 'Sprinkler heads in basement parking reported as partially blocked by cable trays; Emergency lighting in B2 stairwell reported inadequate.',
  deficiencyComplianceStatus: 'Fully Complied — Compliance report submitted to KSFES on 15 Jul 2022',

  doc_buildingPlan: true, doc_fireScheme: true, doc_structuralCert: true,
  doc_occupancyCert: true, doc_ownershipDocs: true, doc_propertyTax: true,
  doc_electricalSanction: true, doc_systemInstallCert: true,
  doc_previousNOC: true, doc_pesoCert: false, doc_fireAuditReport: true,

  declarationAccepted: false, declarationName: 'Rajesh Kumar Sharma',
  declarationPlace: 'Bengaluru', declarationDate: new Date().toISOString().split('T')[0],
  otpVerified: false,

  applicationNumber: '', submittedAt: '',
}

// ─── Step config ──────────────────────────────────────────────────────────────
const STEPS = [
  { id: 1,  label: 'Organisation Details',    icon: '🏛' },
  { id: 2,  label: 'Applicant Details',       icon: '👤' },
  { id: 3,  label: 'Site Details',            icon: '📍' },
  { id: 4,  label: 'Building Classification', icon: '🏗' },
  { id: 5,  label: 'Building Information',    icon: '🏢' },
  { id: 6,  label: 'Fire Protection Systems', icon: '🔥' },
  { id: 7,  label: 'Previous NOC History',    icon: '📋' },
  { id: 8,  label: 'Document Upload',         icon: '📁' },
  { id: 9,  label: 'Declaration',             icon: '✍️' },
  { id: 10, label: 'Review & Submit',         icon: '✅' },
]

// ─── Sub-components ───────────────────────────────────────────────────────────
function Field({ label, value, onChange, type = 'text', span = 1, children, required, hint, readOnly }: {
  label: string; value?: string; onChange?: (v: string) => void
  type?: string; span?: number; children?: React.ReactNode; required?: boolean; hint?: string; readOnly?: boolean
}) {
  return (
    <div className={span === 2 ? 'md:col-span-2' : span === 3 ? 'md:col-span-3' : ''}>
      <label className="block text-xs font-semibold text-slate-600 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children ?? (
        <input
          type={type}
          value={value}
          readOnly={readOnly}
          onChange={e => onChange?.(e.target.value)}
          className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 transition-colors ${readOnly ? 'bg-slate-50 text-slate-500 cursor-not-allowed' : 'bg-white text-slate-800'}`}
        />
      )}
      {hint && <p className="text-[10px] text-slate-400 mt-0.5">{hint}</p>}
    </div>
  )
}

function Select({ label, value, onChange, options, span = 1, required }: {
  label: string; value: string; onChange: (v: string) => void
  options: string[]; span?: number; required?: boolean
}) {
  return (
    <div className={span === 2 ? 'md:col-span-2' : ''}>
      <label className="block text-xs font-semibold text-slate-600 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 bg-white text-slate-800">
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}

function SectionHead({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="col-span-full border-b border-amber-200 pb-2 mb-1">
      <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
      {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
    </div>
  )
}

// ─── Step renderers ───────────────────────────────────────────────────────────
function Step1({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SectionHead title="Primary Organisation Information" subtitle="Details as per Certificate of Incorporation / Partnership Deed" />
      <Field label="Organisation / Company Name" value={f.orgName} onChange={v => set('orgName', v)} required span={2} />
      <Select label="Type of Organisation" value={f.orgType} onChange={v => set('orgType', v)} required
        options={['Private Limited Company','Public Limited Company','LLP','Partnership Firm','Proprietorship','Trust / NGO','Government / PSU','Society','Others']} />
      <Field label="GSTIN" value={f.cinGstin} onChange={v => set('cinGstin', v)} hint="15-character GST Identification Number" />
      <Field label="PAN" value={f.pan} onChange={v => set('pan', v)} required />
      <Field label="TAN Number" value={f.tanNumber} onChange={v => set('tanNumber', v)} />
      <Field label="Official Email" value={f.orgEmail} onChange={v => set('orgEmail', v)} type="email" required />
      <Field label="Office Phone" value={f.orgPhone} onChange={v => set('orgPhone', v)} type="tel" />

      <SectionHead title="Registered Office Address" />
      <Field label="Street Address" value={f.orgAddress} onChange={v => set('orgAddress', v)} required span={2} />
      <Field label="City" value={f.orgCity} onChange={v => set('orgCity', v)} required />
      <Select label="State" value={f.orgState} onChange={v => set('orgState', v)} required
        options={['Karnataka','Maharashtra','Madhya Pradesh','Delhi','Tamil Nadu','Gujarat','Rajasthan','Telangana','Uttar Pradesh']} />
      <Field label="PIN Code" value={f.orgPin} onChange={v => set('orgPin', v)} required />
    </div>
  )
}

function Step2({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SectionHead title="Authorised Signatory / Applicant" subtitle="Person authorised to submit this application on behalf of the organisation" />
      <Field label="Full Name (as per Aadhaar / PAN)" value={f.applicantName} onChange={v => set('applicantName', v)} required span={2} />
      <Field label="Father's / Spouse's Name" value={f.applicantFather} onChange={v => set('applicantFather', v)} required />
      <Field label="Designation in Organisation" value={f.designation} onChange={v => set('designation', v)} required />
      <Field label="Mobile Number" value={f.applicantMobile} onChange={v => set('applicantMobile', v)} type="tel" required hint="OTP will be sent to this number for verification" />
      <Field label="Email Address" value={f.applicantEmail} onChange={v => set('applicantEmail', v)} type="email" required />
      <Field label="Aadhaar Number" value={f.applicantAadhar} onChange={v => set('applicantAadhar', v)} required hint="12-digit Aadhaar number" />

      <SectionHead title="Identity Proof" />
      <Select label="ID Proof Type" value={f.idProofType} onChange={v => set('idProofType', v)} required
        options={['Aadhaar Card','PAN Card','Voter ID','Driving Licence','Passport']} />
      <Field label="ID Proof Number" value={f.idProofNumber} onChange={v => set('idProofNumber', v)} required />

      <SectionHead title="Applicant's Correspondence Address" />
      <Field label="Address" value={f.applicantAddress} onChange={v => set('applicantAddress', v)} required span={2} />
      <Field label="City" value={f.applicantCity} onChange={v => set('applicantCity', v)} required />
      <Field label="PIN Code" value={f.applicantPin} onChange={v => set('applicantPin', v)} required />
    </div>
  )
}

function Step3({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <SectionHead title="Plot / Land Revenue Details" subtitle="As per municipal records and revenue department records" />
      <Field label="Plot / Khasra Number" value={f.plotNumber} onChange={v => set('plotNumber', v)} required hint="Municipal plot number" />
      <Field label="Survey Number" value={f.surveyNumber} onChange={v => set('surveyNumber', v)} hint="Revenue survey number" />
      <Field label="CTS Number" value={f.ctsNumber} onChange={v => set('ctsNumber', v)} hint="City Survey Number (Maharashtra / Karnataka)" />

      <SectionHead title="Administrative Location" />
      <Field label="Ward Number" value={f.wardNumber} onChange={v => set('wardNumber', v)} required />
      <Field label="Ward Name" value={f.wardName} onChange={v => set('wardName', v)} required />
      <Select label="Zone" value={f.zone} onChange={v => set('zone', v)} required
        options={['Residential','Commercial','Industrial','Mixed Use','Special Economic Zone','Government / Institutional','Green / Open Space']} />
      <Field label="Revenue Village / Locality" value={f.revenueVillage} onChange={v => set('revenueVillage', v)} />
      <Field label="Taluka / Tehsil" value={f.taluka} onChange={v => set('taluka', v)} required />
      <Field label="District" value={f.district} onChange={v => set('district', v)} required />
      <Select label="State" value={f.state} onChange={v => set('state', v)} required
        options={['Karnataka','Maharashtra','Madhya Pradesh','Delhi','Tamil Nadu','Gujarat']} />
      <Field label="PIN Code" value={f.pinCode} onChange={v => set('pinCode', v)} required />

      <SectionHead title="Emergency Services Proximity" subtitle="Critical for NOC assessment — KSFES verifies response time adequacy" />
      <Field label="Nearest Police Station" value={f.policeStation} onChange={v => set('policeStation', v)} required />
      <Field label="Nearest Fire Station" value={f.fireStation} onChange={v => set('fireStation', v)} required />
      <Field label="Distance from Fire Station (km)" value={f.distanceFromFireStation} onChange={v => set('distanceFromFireStation', v)} type="number" required hint="As per road distance (not aerial)" />

      <SectionHead title="Site Information" />
      <Field label="Site Area (sqm)" value={f.siteAreaSqm} onChange={v => set('siteAreaSqm', v)} type="number" required />
      <Field label="Abutting Road Width (m)" value={f.roadWidthM} onChange={v => set('roadWidthM', v)} type="number" required hint="NBC 2016 requires min 12m road for high-rise access" />
      <Field label="Latitude" value={f.latitude} onChange={v => set('latitude', v)} hint="Decimal degrees (GPS)" />
      <Field label="Longitude" value={f.longitude} onChange={v => set('longitude', v)} hint="Decimal degrees (GPS)" />
      <Field label="Full Site Address" value={f.siteAddress} onChange={v => set('siteAddress', v)} required span={3} />
    </div>
  )
}

function Step4({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SectionHead title="Building Classification (NBC 2016 Part 4)" subtitle="Classification determines applicable fire safety requirements" />
      <Select label="Building / Facility Type" value={f.buildingType} onChange={v => set('buildingType', v)} required
        options={['shopping_mall','hospital','industrial','educational','hotel','residential_tower','warehouse','airport']} />
      <Select label="NBC 2016 Occupancy Group" value={f.nbcOccupancyGroup} onChange={v => set('nbcOccupancyGroup', v)} required
        options={['A — Residential','B — Educational','C — Institutional (Hospital/Nursing Home)','D — Assembly (Theatre/Cinema/Stadium)','E — Business (Office/IT)','F — Mercantile (Retail/Market)','G — Industrial','H — Storage/Warehouse','J — Hazardous']} />
      <Field label="Detailed Use of Building" value={f.useOfBuilding} onChange={v => set('useOfBuilding', v)} required span={2} hint="e.g. Shopping Mall with Food Court, Multiplex (3 screens), and Basement Parking" />
      <Field label="Building Category" value={f.buildingCategory} onChange={v => set('buildingCategory', v)} hint="e.g. High Rise (>15m), Low Rise, Special" />
      <Select label="Risk Category" value={f.riskCategory} onChange={v => set('riskCategory', v)} required
        options={['LOW','MEDIUM','HIGH','CRITICAL']} />
      <Select label="Construction Type" value={f.constructionType} onChange={v => set('constructionType', v)} required
        options={['RCC Framed Structure','Load Bearing','Steel Frame','Composite (RCC + Steel)','Precast Concrete','Pre-engineered Building (PEB)']} />
      <Field label="Year of Construction" value={f.yearOfConstruction} onChange={v => set('yearOfConstruction', v)} type="number" />
      <Field label="Year of Occupancy (OC issued)" value={f.yearOfOccupancy} onChange={v => set('yearOfOccupancy', v)} type="number" />

      <div className="md:col-span-2 bg-blue-50 border border-blue-200 rounded-xl p-4 mt-2">
        <div className="flex items-start gap-2">
          <span className="text-blue-500 mt-0.5 shrink-0">ℹ️</span>
          <div>
            <div className="text-xs font-bold text-blue-700 mb-1">NBC 2016 Part 4 — Applicable Provisions</div>
            <div className="text-xs text-blue-800 leading-relaxed">
              Based on your selection, the following NBC 2016 Part 4 clauses will apply:
              <strong> Cl. 4.2</strong> (Occupancy Group G — Mercantile/Assembly),
              <strong> Cl. 4.8</strong> (Means of Escape — min 6 exits for &gt;3000 persons),
              <strong> Cl. 4.12</strong> (Automatic Sprinklers — mandatory above 1000 sqm),
              <strong> Cl. 4.13</strong> (Fire Detection — Addressable AFAS),
              <strong> Cl. 4.15</strong> (Fire Hydrants),
              <strong> Cl. 4.17</strong> (Basement Fire Safety — dual ingress/egress).
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Step5({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <SectionHead title="Physical Dimensions" subtitle="As per approved building plan and structural drawings" />
      <Field label="Total Building Height (m)" value={f.totalHeightM} onChange={v => set('totalHeightM', v)} type="number" required hint="Ground level to top of parapet / terrace slab" />
      <Field label="No. of Floors Above Ground" value={f.floorsAboveGround} onChange={v => set('floorsAboveGround', v)} type="number" required hint="Including Ground Floor" />
      <Field label="No. of Basement Floors" value={f.basementFloors} onChange={v => set('basementFloors', v)} type="number" required />
      <Field label="Total Built-up Area (sqm)" value={f.totalBuiltUpAreaSqm} onChange={v => set('totalBuiltUpAreaSqm', v)} type="number" required />
      <Field label="Plinth Area (sqm)" value={f.plinthAreaSqm} onChange={v => set('plinthAreaSqm', v)} type="number" />
      <Field label="Ground Coverage (%)" value={f.groundCoveragePercent} onChange={v => set('groundCoveragePercent', v)} type="number" />

      <SectionHead title="Refuge Floors (NBC 2016 Cl. 4.11.4 — Required above 60m)" />
      <Field label="No. of Refuge Floors" value={f.refugeFloors} onChange={v => set('refugeFloors', v)} type="number" />
      <Field label="Refuge Floor Details" value={f.refugeFloorDetails} onChange={v => set('refugeFloorDetails', v)} span={2} hint="Floor level(s) and area (sqm) of each refuge floor" />

      <SectionHead title="Staircases (NBC 2016 Cl. 4.8 — Means of Escape)" />
      <Field label="No. of Staircases" value={f.staircaseCount} onChange={v => set('staircaseCount', v)} type="number" required hint="NBC 2016: Min 2 independent staircases for buildings >15m" />
      <Field label="Staircase Width (m)" value={f.staircaseWidthM} onChange={v => set('staircaseWidthM', v)} type="number" hint="Min 1.5m for assembly occupancies" />
      <Select label="Staircase Type" value={f.staircaseType} onChange={v => set('staircaseType', v)}
        options={['Pressurised (NBC Cl. 4.8.5)','Open to Sky','Enclosed (Non-pressurised)','External Fire Escape']} />

      <SectionHead title="Lifts & Vertical Transport" />
      <Field label="No. of Passenger Lifts" value={f.liftCount} onChange={v => set('liftCount', v)} type="number" required />
      <Field label="Lift Capacity" value={f.liftCapacity} onChange={v => set('liftCapacity', v)} hint="persons / kg per lift" />
      <Field label="Lift Type / Details" value={f.liftType} onChange={v => set('liftType', v)} hint="Includes firefighting lift details — NBC Cl. 4.8.9 requires for buildings >30m" />

      <SectionHead title="Electrical & Mechanical" />
      <Field label="Total Electrical Load (kW)" value={f.electricalLoadKW} onChange={v => set('electricalLoadKW', v)} type="number" required />
      <Field label="Generator Capacity (kVA)" value={f.generatorKVA} onChange={v => set('generatorKVA', v)} type="number" />
      <Field label="Generator Fuel Type" value={f.generatorFuelType} onChange={v => set('generatorFuelType', v)} />
      <Field label="DG Fuel Tank Capacity (litres)" value={f.generatorFuelTankCapacity} onChange={v => set('generatorFuelTankCapacity', v)} hint="PESO licence required if >2500 litres" />
      <Field label="Occupancy Load (persons)" value={f.occupancyLoad} onChange={v => set('occupancyLoad', v)} type="number" required hint="Maximum persons at any given time — used for exit width calculation" />
      <Select label="Hazardous Materials on Premises" value={f.hasHazardousMaterials} onChange={v => set('hasHazardousMaterials', v)}
        options={['No','Yes — LPG','Yes — Petroleum','Yes — Chemicals','Yes — Medical Gases','Yes — Explosives','Multiple']} />
      {f.hasHazardousMaterials !== 'No' && (
        <Field label="Hazardous Material Details" value={f.hazardousDetails} onChange={v => set('hazardousDetails', v)} span={3} hint="Quantity, storage location, applicable PESO / statutory licences" />
      )}
    </div>
  )
}

function Step6({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  const YN = ['Yes', 'No']
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <SectionHead title="Fire Alarm System (IS 2189:2008)" />
      <Select label="Fire Alarm System Installed" value={f.fireAlarmSystem} onChange={v => set('fireAlarmSystem', v)} required options={YN} />
      <Field label="Make / Brand" value={f.fasMake} onChange={v => set('fasMake', v)} hint="e.g. Hochiki, Siemens, Honeywell, Notifier" />
      <Field label="Model / Type" value={f.fasModel} onChange={v => set('fasModel', v)} hint="e.g. Addressable, Conventional, Hybrid" />
      <Field label="No. of Zones" value={f.fasZones} onChange={v => set('fasZones', v)} type="number" />
      <Select label="Smoke Detection Type" value={f.smokeDetectionType} onChange={v => set('smokeDetectionType', v)}
        options={['Addressable Photo-electric + Beam Detectors','Photo-electric (Conventional)','Ionisation','Multi-sensor','Beam Detector','Aspirating (ASD/VESDA)']} span={2} />
      <Select label="Heat Detection Type" value={f.heatDetectionType} onChange={v => set('heatDetectionType', v)}
        options={['Rate of Rise + Fixed Temp','Fixed Temperature Only','Linear Heat Detection Cable','None']} />

      <SectionHead title="Sprinkler System (IS 15105:2002 / NBC Cl. 4.12)" />
      <Select label="Sprinkler System Installed" value={f.sprinklerSystem} onChange={v => set('sprinklerSystem', v)} required options={YN} />
      <Select label="Sprinkler System Type" value={f.sprinklerType} onChange={v => set('sprinklerType', v)}
        options={['Wet Pipe','Dry Pipe','Pre-action','Deluge','ESFR (High Storage)']} />
      <Field label="Coverage Area" value={f.sprinklerCoverage} onChange={v => set('sprinklerCoverage', v)} hint="e.g. All Floors + Basements (excluding open air)" />

      <SectionHead title="Hydrant System (IS 3844:1989 / NBC Cl. 4.15)" />
      <Select label="Hydrant System Installed" value={f.hydrantSystem} onChange={v => set('hydrantSystem', v)} required options={YN} />
      <Select label="Hydrant Type" value={f.hydrantType} onChange={v => set('hydrantType', v)}
        options={['Internal + External','Internal Only','External Only (Yard Hydrants)']} />
      <Field label="Internal Hydrant Points" value={f.internalHydrantCount} onChange={v => set('internalHydrantCount', v)} type="number" />
      <Field label="External Yard Hydrant Points" value={f.externalHydrantCount} onChange={v => set('externalHydrantCount', v)} type="number" />

      <SectionHead title="Fire Pumps & Water Storage (NBC Cl. 4.15.6)" />
      <Field label="Main Electric Pump (HP)" value={f.mainPumpHP} onChange={v => set('mainPumpHP', v)} type="number" required />
      <Field label="Jockey Pump (HP)" value={f.jockeyPumpHP} onChange={v => set('jockeyPumpHP', v)} type="number" required />
      <Field label="Diesel Pump (HP)" value={f.dieselPumpHP} onChange={v => set('dieselPumpHP', v)} type="number" hint="Mandatory backup — NBC Cl. 4.15.6" />
      <Field label="Underground Tank (litres)" value={f.undergroundTankCapacity} onChange={v => set('undergroundTankCapacity', v)} type="number" required hint="Dedicated fire water reserve — separate from domestic water" />
      <Field label="Terrace Tank (litres)" value={f.terraceTankCapacity} onChange={v => set('terraceTankCapacity', v)} type="number" />
      <Field label="Ground Level Tank (litres)" value={f.groundTankCapacity} onChange={v => set('groundTankCapacity', v)} type="number" />

      <SectionHead title="Portable Fire Extinguishers (IS 2190:2010)" />
      <Field label="Total No. of Extinguishers" value={f.extinguisherCount} onChange={v => set('extinguisherCount', v)} type="number" required />
      <Field label="Types of Extinguishers" value={f.extinguisherTypes} onChange={v => set('extinguisherTypes', v)} span={2} hint="e.g. CO2, DCP, Foam (AFFF), K-Class (for kitchen), Clean Agent" />

      <SectionHead title="Specialised Suppression & Life Safety Systems" />
      <Select label="Kitchen Suppression System" value={f.kitchenSuppression} onChange={v => set('kitchenSuppression', v)} required options={YN} />
      <Select label="Gas / Clean Agent Suppression" value={f.gasSuppression} onChange={v => set('gasSuppression', v)} required options={YN} />
      <Field label="Gas Suppression Type" value={f.gasSuppressionType} onChange={v => set('gasSuppressionType', v)} hint="e.g. FM-200 (HFC-227ea), CO2, Novec 1230, Inergen" />
      <Select label="Emergency / Exit Lighting (IS 1944)" value={f.emergencyLighting} onChange={v => set('emergencyLighting', v)} required options={YN} />
      <Select label="Public Address (PA) System" value={f.paSystem} onChange={v => set('paSystem', v)} required options={YN} />
      <Select label="Refuge Floor Phone System" value={f.refugePhoneSystem} onChange={v => set('refugePhoneSystem', v)} options={YN} />

      <SectionHead title="Fire Safety Management" />
      <Field label="Fire Control Room Location" value={f.fireControlRoom} onChange={v => set('fireControlRoom', v)} span={3} hint="Must be accessible at ground level — NBC Cl. 4.4.1" />
      <Field label="Fire Safety Officer Name" value={f.fireSafetyOfficer} onChange={v => set('fireSafetyOfficer', v)} required hint="Appointed under Maharashtra/Karnataka Fire Safety Act" />
      <Field label="Fire Safety Officer Mobile" value={f.fireSafetyOfficerMobile} onChange={v => set('fireSafetyOfficerMobile', v)} type="tel" required />
    </div>
  )
}

function Step7({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SectionHead title="Application Type" />
      <Select label="Application Type" value={f.isRenewal} onChange={v => set('isRenewal', v)} required
        options={['Yes — This is a Renewal', 'No — This is a Fresh Application']} span={2} />

      {f.isRenewal.startsWith('Yes') && (
        <>
          <SectionHead title="Previous NOC Details" subtitle="Mandatory for renewal applications" />
          <Field label="Previous NOC Number" value={f.previousNOCNumber} onChange={v => set('previousNOCNumber', v)} required />
          <Field label="Previous NOC Issue Date" value={f.previousNOCDate} onChange={v => set('previousNOCDate', v)} type="date" required />
          <Field label="Previous NOC Valid Upto" value={f.previousNOCValidUpto} onChange={v => set('previousNOCValidUpto', v)} type="date" required />
          <Field label="Previous NOC Issuing Authority" value={f.previousNOCAuthority} onChange={v => set('previousNOCAuthority', v)} required />
          <Field label="Previous Inspection Date" value={f.previousInspectionDate} onChange={v => set('previousInspectionDate', v)} type="date" required />

          <SectionHead title="Deficiencies in Previous NOC" />
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Deficiencies Noted in Previous Inspection</label>
            <textarea value={f.previousDeficiencies} onChange={e => set('previousDeficiencies', e.target.value)}
              rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 resize-none"
              placeholder="List any deficiencies noted by the fire authority during previous inspection..." />
          </div>
          <Select label="Deficiency Compliance Status" value={f.deficiencyComplianceStatus} onChange={v => set('deficiencyComplianceStatus', v)} required span={2}
            options={['Fully Complied — Compliance report submitted to KSFES on 15 Jul 2022',
              'No deficiencies were noted in previous inspection',
              'Partially Complied — Details attached in document upload',
              'Compliance under progress — Target date: (specify in remarks)']} />
        </>
      )}

      <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-xl p-4 mt-2">
        <div className="text-xs font-bold text-amber-700 mb-1">⚠️ Important Note on NOC Validity</div>
        <p className="text-xs text-amber-800 leading-relaxed">
          Fire NOC is valid for a period of <strong>1 year</strong> from the date of issue (Karnataka KSFES, Maharashtra MCGM) or
          <strong> 3 years</strong> (MP e-Nagar Palika, some BBMP classifications). Renewal applications must be submitted
          <strong> 60 days before expiry</strong>. Operating without a valid NOC is an offence under the respective State Fire Services Act
          and may attract penalty and premises closure.
        </p>
      </div>
    </div>
  )
}

const DOCS: { key: keyof FormData; label: string; required: boolean; hint?: string }[] = [
  { key: 'doc_buildingPlan',       label: 'Sanctioned Building Plan (all floors)',        required: true,  hint: 'Approved by BDA / BBMP / Municipal Authority' },
  { key: 'doc_fireScheme',         label: 'Fire Protection Scheme Drawing',               required: true,  hint: 'Detailed fire safety layout — stamped by licensed Fire Safety Consultant' },
  { key: 'doc_structuralCert',     label: 'Structural Stability Certificate',             required: true,  hint: 'Issued by licensed Structural Engineer (not older than 5 years)' },
  { key: 'doc_occupancyCert',      label: 'Occupancy Certificate / Completion Certificate',required: true, hint: 'Issued by the relevant Urban Local Body' },
  { key: 'doc_ownershipDocs',      label: 'Ownership / Lease Documents',                 required: true,  hint: 'Sale Deed, Lease Agreement, or Gift Deed' },
  { key: 'doc_propertyTax',        label: 'Latest Property Tax Receipt',                 required: true,  hint: 'Current financial year property tax paid receipt' },
  { key: 'doc_electricalSanction', label: 'Electrical Load Sanction Letter (BESCOM / utility)', required: true, hint: 'From the power distribution company' },
  { key: 'doc_systemInstallCert',  label: 'Fire Systems Installation Certificates',      required: true,  hint: 'From licensed fire safety system vendor — for each installed system' },
  { key: 'doc_previousNOC',        label: 'Previous NOC (for renewal)',                  required: false, hint: 'Mandatory for renewal applications' },
  { key: 'doc_pesoCert',           label: 'PESO Certificate (if hazardous materials)',   required: false, hint: 'Petroleum / LPG / Pressure vessel PESO licence — if applicable' },
  { key: 'doc_fireAuditReport',    label: 'Latest Fire Safety Audit Report',             required: false, hint: 'If available — accelerates processing' },
]

function Step8({ f, toggle }: { f: FormData; toggle: (k: keyof FormData) => void }) {
  const uploaded = DOCS.filter(d => f[d.key]).length
  return (
    <div className="space-y-4">
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center gap-4">
        <div className="text-center">
          <div className="text-3xl font-black text-amber-500">{uploaded}</div>
          <div className="text-[10px] text-slate-500">Uploaded</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-black text-slate-700">{DOCS.length}</div>
          <div className="text-[10px] text-slate-500">Total</div>
        </div>
        <div className="flex-1">
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${(uploaded / DOCS.length) * 100}%` }} />
          </div>
          <div className="text-xs text-slate-500 mt-1">{DOCS.filter(d => d.required && f[d.key]).length} of {DOCS.filter(d => d.required).length} required documents uploaded</div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
        <strong>Format Requirements:</strong> PDF only · Max 5 MB per document · File name must match document type ·
        Self-attested copies accepted except where originals are specified. Government-issued documents must be current.
      </div>

      <div className="space-y-2">
        {DOCS.map(doc => (
          <div key={String(doc.key)} className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${f[doc.key] ? 'border-green-200 bg-green-50' : 'border-slate-200 bg-white'}`}>
            <button onClick={() => toggle(doc.key)}
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${f[doc.key] ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 hover:border-amber-400'}`}>
              {f[doc.key] && <span className="text-xs">✓</span>}
            </button>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-slate-800">{doc.label}</span>
                {doc.required ? (
                  <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-medium">Required</span>
                ) : (
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">Optional</span>
                )}
                {f[doc.key] && <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium">✓ Uploaded</span>}
              </div>
              {doc.hint && <p className="text-xs text-slate-500 mt-0.5">{doc.hint}</p>}
            </div>
            <button onClick={() => toggle(doc.key)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors shrink-0 ${f[doc.key] ? 'border-green-300 text-green-700 hover:bg-green-100' : 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100'}`}>
              {f[doc.key] ? 'Remove' : 'Upload'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function Step9({ f, set, sendOtp, otpSent, otp, setOtp }: {
  f: FormData; set: (k: keyof FormData, v: string | boolean) => void
  sendOtp: () => void; otpSent: boolean; otp: string; setOtp: (v: string) => void
}) {
  const DECLARATION = `I, ${f.declarationName || f.applicantName}, ${f.designation} of ${f.orgName}, do hereby solemnly declare that:

1. The information furnished in this application and all supporting documents is true, complete and accurate to the best of my knowledge and belief.

2. The building / premises described in this application conforms to the fire safety provisions of NBC 2016 Part 4, applicable BIS standards, PESO regulations, and the ${f.state} Fire Services Act.

3. All fire protection systems installed are in working condition and are being maintained as per manufacturer specifications and applicable IS standards.

4. I undertake to provide access to the fire authority for inspection of the premises at any time, including unannounced inspections.

5. I acknowledge that any false declaration is an offence punishable under Section 182 of the Indian Penal Code and the applicable State Fire Services Act.

6. I agree that the Fire NOC, if issued, may be revoked at any time if the above conditions are not maintained.

7. I have verified all uploaded documents and certify that they are genuine, current, and duly attested.`

  return (
    <div className="space-y-5">
      <div className="bg-slate-900 rounded-2xl p-6">
        <div className="text-amber-400 font-bold text-sm mb-1">📜 Statutory Declaration</div>
        <div className="text-[10px] text-slate-500 mb-4">Under Karnataka Fire Force Act 1964 / Maharashtra Fire Prevention Act 2006 / MP Municipal Corporation Act</div>
        <pre className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">{DECLARATION}</pre>
      </div>

      <div className="card space-y-4">
        <h4 className="font-bold text-slate-800 text-sm">Signatory Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Field label="Full Name of Declarant" value={f.declarationName} onChange={v => set('declarationName', v)} required />
          <Field label="Place" value={f.declarationPlace} onChange={v => set('declarationPlace', v)} required />
          <Field label="Date of Declaration" value={f.declarationDate} onChange={v => set('declarationDate', v)} type="date" required />
        </div>

        <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${f.declarationAccepted ? 'border-green-300 bg-green-50' : 'border-slate-200 hover:border-amber-300'}`}>
          <input type="checkbox" checked={!!f.declarationAccepted}
            onChange={e => set('declarationAccepted', e.target.checked)}
            className="w-4 h-4 mt-0.5 accent-amber-500" />
          <div>
            <div className="text-sm font-semibold text-slate-800">I accept the above declaration</div>
            <div className="text-xs text-slate-500 mt-0.5">By checking this box, I confirm that I am authorised to submit this application and that the above declaration is accurate and legally binding.</div>
          </div>
        </label>
      </div>

      {/* OTP Verification */}
      <div className="card">
        <h4 className="font-bold text-slate-800 text-sm mb-3">Mobile OTP Verification</h4>
        <p className="text-xs text-slate-500 mb-4">As per e-Sign and Digital Authentication requirements, an OTP will be sent to <strong className="text-slate-700">{f.applicantMobile}</strong> to verify your identity before submission.</p>
        {!f.otpVerified ? (
          <div className="space-y-3">
            <div className="flex gap-3">
              <button onClick={sendOtp} disabled={otpSent}
                className="btn btn-secondary text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                {otpSent ? `OTP Sent to ${f.applicantMobile}` : 'Send OTP'}
              </button>
            </div>
            {otpSent && (
              <div className="flex gap-3 items-end">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Enter 6-digit OTP</label>
                  <input value={otp} onChange={e => setOtp(e.target.value)} maxLength={6}
                    className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 w-36 tracking-widest font-mono"
                    placeholder="● ● ● ● ● ●" />
                </div>
                <button onClick={() => set('otpVerified', true)}
                  disabled={otp !== '123456'}
                  className="btn btn-primary text-sm disabled:opacity-50">
                  Verify OTP
                </button>
                <div className="text-[10px] text-slate-400 self-end pb-1">Demo OTP: <code className="bg-slate-100 px-1 rounded">123456</code></div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-green-700 bg-green-50 rounded-xl px-4 py-3">
            <span className="text-lg">✅</span>
            <div>
              <div className="font-semibold text-sm">Mobile Number Verified</div>
              <div className="text-xs text-green-600">{f.applicantMobile} — verified at {new Date().toLocaleTimeString('en-IN')}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function ReviewSection({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div className="card">
      <h4 className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-3">{title}</h4>
      <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        {items.map(([k, v]) => v ? (
          <div key={k} className="flex gap-2">
            <dt className="text-xs text-slate-500 shrink-0 w-40">{k}:</dt>
            <dd className="text-xs font-medium text-slate-800 flex-1">{v}</dd>
          </div>
        ) : null)}
      </dl>
    </div>
  )
}

function Step10Review({ f }: { f: FormData }) {
  return (
    <div className="space-y-3">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-800">
        <strong>Please review all details carefully before submitting.</strong> Once submitted, the application cannot be modified. If changes are required, you must submit a new application or contact the fire authority.
      </div>
      <ReviewSection title="Organisation" items={[['Name', f.orgName],['Type', f.orgType],['GSTIN', f.cinGstin],['PAN', f.pan],['Email', f.orgEmail],['Phone', f.orgPhone]]} />
      <ReviewSection title="Applicant" items={[['Name', f.applicantName],['Designation', f.designation],['Mobile', f.applicantMobile],['Email', f.applicantEmail],['Aadhaar', f.applicantAadhar]]} />
      <ReviewSection title="Site" items={[['Plot No.', f.plotNumber],['Survey No.', f.surveyNumber],['CTS No.', f.ctsNumber],['Ward', `${f.wardNumber} — ${f.wardName}`],['Zone', f.zone],['District', f.district],['State', f.state],['Police Station', f.policeStation],['Fire Station', f.fireStation],['Distance to Fire Station', `${f.distanceFromFireStation} km`],['Site Area', `${f.siteAreaSqm} sqm`],['Road Width', `${f.roadWidthM} m`]]} />
      <ReviewSection title="Building" items={[['Type', f.buildingType],['NBC Occupancy Group', f.nbcOccupancyGroup],['Use', f.useOfBuilding],['Risk Category', f.riskCategory],['Construction', f.constructionType],['Height', `${f.totalHeightM} m`],['Floors Above Ground', f.floorsAboveGround],['Basements', f.basementFloors],['Built-up Area', `${f.totalBuiltUpAreaSqm} sqm`],['Occupancy Load', `${f.occupancyLoad} persons`],['Staircases', f.staircaseCount],['Lifts', f.liftCount]]} />
      <ReviewSection title="Fire Protection" items={[['Fire Alarm', `${f.fireAlarmSystem} — ${f.fasMake} ${f.fasModel} (${f.fasZones} zones)`],['Sprinklers', `${f.sprinklerSystem} — ${f.sprinklerType} — ${f.sprinklerCoverage}`],['Hydrants', `${f.hydrantSystem} — ${f.internalHydrantCount} internal + ${f.externalHydrantCount} external`],['Extinguishers', `${f.extinguisherCount} nos. — ${f.extinguisherTypes}`],['Main Pump', `${f.mainPumpHP} HP`],['Jockey Pump', `${f.jockeyPumpHP} HP`],['Diesel Pump', `${f.dieselPumpHP} HP`],['UG Tank', `${Number(f.undergroundTankCapacity).toLocaleString()} litres`],['Kitchen Suppression', f.kitchenSuppression],['Gas Suppression', `${f.gasSuppression} — ${f.gasSuppressionType}`],['Emergency Lighting', f.emergencyLighting],['PA System', f.paSystem],['Fire Safety Officer', `${f.fireSafetyOfficer} — ${f.fireSafetyOfficerMobile}`]]} />
      <ReviewSection title="Previous NOC" items={[['Application Type', f.isRenewal],['Previous NOC No.', f.previousNOCNumber],['Previous NOC Date', f.previousNOCDate],['Previous NOC Authority', f.previousNOCAuthority],['Previous Inspection Date', f.previousInspectionDate]]} />
      <div className="card">
        <h4 className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-3">Documents</h4>
        <div className="flex flex-wrap gap-2">
          {DOCS.map(d => (
            <span key={String(d.key)} className={`text-[10px] px-2 py-1 rounded-full font-medium ${f[d.key] ? 'bg-green-100 text-green-700' : d.required ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-400'}`}>
              {f[d.key] ? '✓' : d.required ? '✗' : '–'} {d.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Acknowledgement Slip ─────────────────────────────────────────────────────
function AcknowledgementSlip({ f, onClose }: { f: FormData; onClose: () => void }) {
  const timelineSteps = [
    { label: 'Application Submitted',    status: 'done',    date: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }), desc: 'Application received and acknowledgement generated' },
    { label: 'Document Verification',    status: 'active',  date: 'Within 3 working days', desc: 'Fire authority verifies submitted documents' },
    { label: 'Scrutiny & Fee Payment',   status: 'pending', date: 'Within 7 working days', desc: 'Application fee notice and technical scrutiny' },
    { label: 'Site Inspection Scheduled',status: 'pending', date: 'Within 15 working days', desc: 'Fire officer visits premises for physical inspection' },
    { label: 'Inspection Report',        status: 'pending', date: 'Within 21 working days', desc: 'Inspection findings reviewed; deficiency letter if applicable' },
    { label: 'NOC Issued / Rejected',    status: 'pending', date: 'Within 30 working days', desc: 'Final NOC issued or rejection order with reasons' },
  ]

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full my-4">

        {/* Official Header */}
        <div className="bg-gradient-to-r from-[#1a3a6b] to-[#2c5282] rounded-t-2xl px-8 py-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shrink-0">
                <span className="text-3xl">🔥</span>
              </div>
              <div>
                <div className="text-white/70 text-[10px] uppercase tracking-[0.2em] mb-1">Government of {f.state}</div>
                <div className="text-white font-bold text-lg leading-tight">Directorate of Fire &amp; Emergency Services</div>
                <div className="text-white/80 text-sm mt-0.5">{f.state === 'Karnataka' ? 'Karnataka State Fire and Emergency Services (KSFES)' : f.state === 'Maharashtra' ? 'Maharashtra Fire Services, MCGM' : 'State Fire Services'}</div>
              </div>
            </div>
            <button onClick={onClose} className="text-white/60 hover:text-white text-xl mt-1">✕</button>
          </div>
        </div>

        {/* Acknowledgement title bar */}
        <div className="bg-amber-400 px-8 py-3 flex items-center justify-between">
          <div className="font-bold text-slate-900 text-sm uppercase tracking-wider">Fire NOC Application — Acknowledgement of Receipt</div>
          <div className="text-slate-900 text-xs font-mono font-bold">{f.submittedAt}</div>
        </div>

        <div className="p-8 space-y-6">

          {/* Application Number (prominent) */}
          <div className="flex items-center gap-6">
            <div>
              <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Application Reference Number</div>
              <div className="text-3xl font-black text-[#1a3a6b] font-mono tracking-wider">{f.applicationNumber}</div>
              <div className="text-xs text-slate-500 mt-1">Please quote this number in all correspondence with the fire authority</div>
            </div>
            {/* Simulated QR code */}
            <div className="ml-auto shrink-0">
              <div className="w-20 h-20 bg-slate-900 rounded-lg p-2 grid grid-cols-7 gap-px">
                {Array.from({ length: 49 }, (_, i) => (
                  <div key={i} className={`rounded-sm ${[0,1,2,3,4,5,6,7,13,14,20,21,27,28,34,35,41,42,43,44,45,46,47,48,8,15,22,29,36,10,17,24,31,38,3,10,17,24,31,38,11,18,25,32,39].includes(i) ? 'bg-white' : 'bg-slate-900'}`} />
                ))}
              </div>
              <div className="text-[8px] text-slate-400 text-center mt-1">Scan to verify</div>
            </div>
          </div>

          {/* Application details */}
          <div className="grid grid-cols-2 gap-4">
            {[
              ['Applicant Name', f.applicantName],
              ['Organisation', f.orgName],
              ['Designation', f.designation],
              ['Mobile', f.applicantMobile],
              ['Premises Address', f.siteAddress.substring(0, 60) + '…'],
              ['Building Type', f.buildingType.replace(/_/g, ' ')],
              ['NBC Occupancy Group', f.nbcOccupancyGroup],
              ['Application Type', f.isRenewal.startsWith('Yes') ? 'Renewal' : 'Fresh Application'],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-slate-100 pb-2">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">{k}</div>
                <div className="text-sm font-medium text-slate-800 mt-0.5">{v}</div>
              </div>
            ))}
          </div>

          {/* Processing Timeline */}
          <div>
            <h4 className="font-bold text-slate-800 text-sm mb-4">Application Processing Timeline</h4>
            <div className="space-y-0">
              {timelineSteps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                      step.status === 'done' ? 'bg-green-500 border-green-500 text-white' :
                      step.status === 'active' ? 'bg-amber-400 border-amber-400 text-slate-900' :
                      'bg-white border-slate-300 text-slate-400'
                    }`}>{step.status === 'done' ? '✓' : i + 1}</div>
                    {i < timelineSteps.length - 1 && <div className={`w-0.5 h-8 ${i === 0 ? 'bg-amber-300' : 'bg-slate-200'}`} />}
                  </div>
                  <div className="pb-6 flex-1">
                    <div className="flex items-center gap-3">
                      <div className={`text-sm font-semibold ${step.status === 'done' ? 'text-green-700' : step.status === 'active' ? 'text-amber-700' : 'text-slate-500'}`}>
                        {step.label}
                      </div>
                      <div className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                        step.status === 'done' ? 'bg-green-100 text-green-700' :
                        step.status === 'active' ? 'bg-amber-100 text-amber-700' :
                        'bg-slate-100 text-slate-500'
                      }`}>{step.date}</div>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important notes */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="font-semibold text-slate-700 text-xs uppercase tracking-wider">Important Information</div>
            <ul className="space-y-1">
              {[
                `Track your application status at: FireShield AI → NOC Readiness → Track Application`,
                `Application fee will be communicated separately based on building area and occupancy classification`,
                `Keep a copy of this acknowledgement for your records`,
                `For queries, contact the fire authority quoting application number: ${f.applicationNumber}`,
                `${f.state} Fire Service helpline: ${f.state === 'Karnataka' ? '1800-4258-825 (KSFES)' : f.state === 'Maharashtra' ? '022-23084040 (Mumbai Fire Brigade)' : '1800-XXX-XXXX'}`,
              ].map((note, i) => (
                <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                  <span className="text-amber-500 shrink-0 mt-0.5">·</span>{note}
                </li>
              ))}
            </ul>
          </div>

          {/* Watermark + Footer */}
          <div className="text-center border-t border-slate-200 pt-4">
            <div className="text-xs text-slate-400">This is a computer-generated acknowledgement. Signature not required. · FireShield AI™ v2.4.1</div>
            <button onClick={() => window.print()} className="mt-3 btn btn-secondary text-xs px-6">🖨 Print Acknowledgement</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function NOCApplyPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [f, setF] = useState<FormData>(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [showAck, setShowAck] = useState(false)

  const set = useCallback((k: keyof FormData, v: string | boolean) => {
    setF(prev => ({ ...prev, [k]: v }))
  }, [])

  const toggle = useCallback((k: keyof FormData) => {
    setF(prev => ({ ...prev, [k]: !prev[k] }))
  }, [])

  const sendOtp = () => setOtpSent(true)

  function generateAppNumber() {
    const stateCode: Record<string, string> = { Karnataka:'KA', Maharashtra:'MH', 'Madhya Pradesh':'MP', Delhi:'DL', 'Tamil Nadu':'TN', Gujarat:'GJ' }
    const sc = stateCode[f.state] ?? 'XX'
    const yr = new Date().getFullYear()
    const seq = Math.floor(Math.random() * 90000) + 10000
    return `FSA/${sc}/NOC/${yr}/${seq}`
  }

  function handleSubmit() {
    const appNum = generateAppNumber()
    const now = new Date().toLocaleString('en-IN', { day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' })
    setF(prev => ({ ...prev, applicationNumber: appNum, submittedAt: now }))
    setSubmitted(true)
    setShowAck(true)
  }

  const canSubmit = f.declarationAccepted && f.otpVerified

  const stepContent = () => {
    switch (step) {
      case 1:  return <Step1 f={f} set={set} />
      case 2:  return <Step2 f={f} set={set} />
      case 3:  return <Step3 f={f} set={set} />
      case 4:  return <Step4 f={f} set={set} />
      case 5:  return <Step5 f={f} set={set} />
      case 6:  return <Step6 f={f} set={set} />
      case 7:  return <Step7 f={f} set={set} />
      case 8:  return <Step8 f={f} toggle={toggle} />
      case 9:  return <Step9 f={f} set={set} sendOtp={sendOtp} otpSent={otpSent} otp={otp} setOtp={setOtp} />
      case 10: return <Step10Review f={f} />
      default: return null
    }
  }

  return (
    <DashboardLayout>
      {/* Government-style page header */}
      <div className="bg-gradient-to-r from-[#1a3a6b] to-[#2c5282] rounded-2xl px-6 py-5 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
            <span className="text-2xl">🔥</span>
          </div>
          <div className="flex-1">
            <div className="text-white/60 text-[10px] uppercase tracking-[0.2em] mb-1">Online Application System · Government of {f.state}</div>
            <h1 className="text-white font-bold text-xl leading-tight">Application for Fire No Objection Certificate (NOC)</h1>
            <p className="text-white/70 text-xs mt-1">
              {f.state === 'Karnataka' ? 'Karnataka State Fire and Emergency Services (KSFES)' :
               f.state === 'Maharashtra' ? 'Maharashtra Fire Services — MCGM' :
               f.state === 'Madhya Pradesh' ? 'MP e-Nagar Palika Fire Safety Portal' : 'State Fire Services'} ·
              {' '}Powered by FireShield AI™
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-white/50 text-[10px] uppercase">Application ID</div>
            {submitted ? (
              <div className="text-amber-400 font-mono font-bold text-sm">{f.applicationNumber}</div>
            ) : (
              <div className="text-white/40 font-mono text-sm">Draft — Not Submitted</div>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Left — Step sidebar */}
        <div className="w-56 shrink-0">
          <div className="card p-0 overflow-hidden sticky top-20">
            {STEPS.map((s, idx) => {
              const done = step > s.id
              const active = step === s.id
              return (
                <button key={s.id} onClick={() => submitted ? null : setStep(s.id)}
                  className={`w-full text-left px-4 py-3 flex items-start gap-3 border-b border-slate-100 transition-all last:border-b-0 ${
                    active ? 'bg-[#1a3a6b] text-white' :
                    done ? 'bg-green-50 hover:bg-green-100' :
                    'text-slate-500 hover:bg-slate-50'
                  }`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                    active ? 'bg-amber-400 text-slate-900' :
                    done ? 'bg-green-500 text-white' :
                    'bg-slate-200 text-slate-500'
                  }`}>
                    {done ? '✓' : s.id}
                  </div>
                  <div>
                    <div className={`text-xs font-medium leading-tight ${active ? 'text-white' : done ? 'text-green-700' : 'text-slate-600'}`}>
                      {s.label}
                    </div>
                    {active && <div className="text-[10px] text-amber-300 mt-0.5">Current step</div>}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right — Form content */}
        <div className="flex-1 min-w-0">
          {/* Step header */}
          <div className="mb-4 pb-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#1a3a6b] text-white rounded-xl flex items-center justify-center font-bold text-sm">
                {STEPS[step - 1].id}
              </div>
              <div>
                <h2 className="font-bold text-[var(--text)] text-lg">{STEPS[step - 1].label}</h2>
                <div className="text-xs text-[var(--text-muted)]">Step {step} of {STEPS.length} · {STEPS[step - 1].icon}</div>
              </div>
              <div className="ml-auto">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <div className="w-32 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${(step / STEPS.length) * 100}%` }} />
                  </div>
                  <span>{Math.round((step / STEPS.length) * 100)}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step body */}
          <div className="min-h-[400px]">
            {stepContent()}
          </div>

          {/* Navigation */}
          {!submitted && (
            <div className="flex items-center justify-between mt-8 pt-5 border-t border-[var(--border)]">
              <div className="flex gap-3">
                {step > 1 && (
                  <button onClick={() => setStep(s => s - 1)} className="btn btn-secondary">
                    ← Previous
                  </button>
                )}
                <button className="btn btn-secondary text-slate-500">
                  💾 Save as Draft
                </button>
              </div>

              <div className="flex gap-3">
                {step < 10 ? (
                  <button onClick={() => setStep(s => s + 1)} className="btn btn-primary px-8">
                    Next →
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    className="btn btn-primary px-10 disabled:opacity-50 disabled:cursor-not-allowed"
                    title={!canSubmit ? 'Please accept the declaration and verify OTP to submit' : ''}>
                    🚀 Submit Application
                  </button>
                )}
              </div>
            </div>
          )}

          {submitted && !showAck && (
            <div className="mt-6 bg-green-50 border border-green-300 rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">✅</div>
              <div className="font-bold text-green-800 text-lg mb-1">Application Submitted Successfully</div>
              <div className="text-green-700 text-sm mb-3">Application Number: <strong className="font-mono">{f.applicationNumber}</strong></div>
              <div className="flex gap-3 justify-center">
                <button onClick={() => setShowAck(true)} className="btn btn-primary">View Acknowledgement</button>
                <button onClick={() => router.push('/org/noc')} className="btn btn-secondary">Go to NOC Tracker</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showAck && <AcknowledgementSlip f={f} onClose={() => { setShowAck(false); if (submitted) router.push('/org/noc') }} />}
    </DashboardLayout>
  )
}
