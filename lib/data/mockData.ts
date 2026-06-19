import type { User, Organization, Facility, Audit, CorrectiveAction } from '@/types'

export const ROLES = { ADMIN:'admin', ORGADMIN:'orgadmin', MANAGER:'manager', AUDITOR:'auditor', GOVT:'govt' } as const

export const demoUsers: User[] = [
  { id:1, name:'Rajesh Kumar',  role:'manager',  email:'rajesh.kumar@phoenix.com',  facility:'Phoenix Marketcity Bengaluru', initials:'RK', dept:'HSE Department',         org:'Phoenix Group'  },
  { id:2, name:'Priya Nair',    role:'auditor',  email:'priya.nair@auditcorp.in',    facility:'Phoenix Marketcity Bengaluru', initials:'PN', dept:'Audit Division',          org:'Phoenix Group'  },
  { id:3, name:'Admin User',    role:'admin',    email:'admin@fireaudit.gov.in',     facility:'All Facilities',               initials:'AU', dept:'Platform Administration', org:'FireShield AI'  },
  { id:4, name:'Vikram Mehta',  role:'orgadmin', email:'vikram.mehta@phoenix.com',   facility:'All Phoenix Facilities',       initials:'VM', dept:'Safety & Compliance',    org:'Phoenix Group'  },
  { id:5, name:'A.K. Sharma',   role:'govt',     email:'ak.sharma@ksfes.kar.gov.in', facility:'Bengaluru Urban District',     initials:'AS', dept:'Karnataka Fire Services', org:'Govt of Karnataka' },
]

export const organizations: Organization[] = [
  { id:'O01', name:'Phoenix Group',           industry:'Retail & Commercial',        gst:'29AACCP1234M1Z5', facilities:5,  compliance:81, risk:'HIGH'   },
  { id:'O02', name:'Apollo Hospitals Group',  industry:'Healthcare & Hospitals',     gst:'36AABCA5678N2Z8', facilities:5,  compliance:89, risk:'HIGH'   },
  { id:'O03', name:'Infosys Limited',         industry:'Information Technology',     gst:'29AABCI9012P3Z1', facilities:5,  compliance:91, risk:'LOW'    },
  { id:'O04', name:'TCS Limited',             industry:'Information Technology',     gst:'27AABCT3456Q4Z7', facilities:3,  compliance:88, risk:'LOW'    },
  { id:'O05', name:'DLF Limited',             industry:'Real Estate & Construction', gst:'06AABCD7890R5Z4', facilities:4,  compliance:76, risk:'MEDIUM' },
  { id:'O06', name:'L&T EPC',                 industry:'Manufacturing & EPC',        gst:'27AABCL2345S6Z2', facilities:3,  compliance:78, risk:'HIGH'   },
  { id:'O07', name:'Adani Ports & SEZ',       industry:'Ports & Logistics',          gst:'24AABCA6789T7Z9', facilities:2,  compliance:72, risk:'HIGH'   },
  { id:'O08', name:'Prestige Group',          industry:'Real Estate & Construction', gst:'29AABCP0123U8Z6', facilities:3,  compliance:85, risk:'MEDIUM' },
  { id:'O09', name:'Brigade Group',           industry:'Real Estate & Construction', gst:'29AABCB4567V9Z3', facilities:2,  compliance:83, risk:'MEDIUM' },
  { id:'O10', name:'BEL',                     industry:'Defence & Government',       gst:'29AABCB8901W0Z0', facilities:2,  compliance:79, risk:'MEDIUM' },
]

export const mockFacilities: Facility[] = [
  { id:'F001', name:'Phoenix Marketcity Bengaluru', org:'Phoenix Group',     type:'Shopping Mall', state:'Karnataka',     city:'Bengaluru', risk:'HIGH',   compliance:82, fri:82.1, noc:'Valid',    nocExpiry:'27 Mar 2027', floors:4, basements:3, area:'7,50,000 sqft', occupancy:35000, lastAudit:'12 Jun 2026', due:'20 Jun 2026', lat:'12.9945', lng:'77.6972', head:'Arjun Sharma',   coordinator:'Kavitha Nair'   },
  { id:'F002', name:'Apollo Hospital Delhi',        org:'Apollo Hospitals Group', type:'Hospital',  state:'Delhi',         city:'New Delhi', risk:'HIGH',   compliance:91, fri:91.2, noc:'Valid',    nocExpiry:'30 Sep 2026', floors:8, basements:2, area:'2,80,000 sqft', occupancy:1200,  lastAudit:'08 Jun 2026', due:'25 Jun 2026', lat:'28.6358', lng:'77.2245', head:'Dr. Nair',        coordinator:'Ramesh Gupta'   },
  { id:'F003', name:'Infosys Campus Mysuru',        org:'Infosys Limited',   type:'IT Campus',     state:'Karnataka',     city:'Mysuru',    risk:'LOW',    compliance:93, fri:93.4, noc:'Valid',    nocExpiry:'10 Feb 2027', floors:6, basements:2, area:'4,50,000 sqft', occupancy:15000, lastAudit:'01 Jun 2026', due:'01 Jul 2026', lat:'12.2958', lng:'76.6394', head:'Kiran Rao',      coordinator:'Preethi Sharma' },
  { id:'F004', name:'DLF Cyber City Gurugram',      org:'DLF Limited',       type:'Tech Park',     state:'Haryana',       city:'Gurugram',  risk:'MEDIUM', compliance:78, fri:78.3, noc:'Valid',    nocExpiry:'20 Dec 2026', floors:12, basements:3, area:'3,20,000 sqft',occupancy:22000, lastAudit:'15 May 2026', due:'25 Jun 2026', lat:'28.4949', lng:'77.0877', head:'Suresh Reddy',   coordinator:'Divya Menon'    },
  { id:'F005', name:'L&T Manufacturing Chennai',    org:'L&T EPC',           type:'Manufacturing', state:'Tamil Nadu',    city:'Chennai',   risk:'HIGH',   compliance:74, fri:74.6, noc:'Expiring', nocExpiry:'30 Jul 2026', floors:3, basements:1, area:'6,80,000 sqft', occupancy:8500,  lastAudit:'10 May 2026', due:'18 Jun 2026', lat:'13.0827', lng:'80.2707', head:'Sanjay Mehta',   coordinator:'Lalitha Krishnan'},
  { id:'F006', name:'Adani Mundra Port',            org:'Adani Ports & SEZ', type:'Port',          state:'Gujarat',       city:'Mundra',    risk:'HIGH',   compliance:72, fri:72.9, noc:'Valid',    nocExpiry:'15 Nov 2026', floors:2, basements:0, area:'12,00,000 sqft',occupancy:5000,  lastAudit:'01 May 2026', due:'20 Jun 2026', lat:'22.8369', lng:'69.6669', head:'Arjun Patel',    coordinator:'Meena Iyer'     },
  { id:'F007', name:'Prestige Tech Park Bengaluru', org:'Prestige Group',    type:'IT Park',       state:'Karnataka',     city:'Bengaluru', risk:'MEDIUM', compliance:85, fri:85.8, noc:'Expiring', nocExpiry:'30 Jul 2026', floors:12, basements:2, area:'1,95,000 sqft',occupancy:8000,  lastAudit:'02 May 2026', due:'22 Jun 2026', lat:'12.9352', lng:'77.6245', head:'Preethi Kumar',  coordinator:'Kavitha Rajan'  },
  { id:'F008', name:'TCS Olympus Campus Mumbai',    org:'TCS Limited',       type:'IT Campus',     state:'Maharashtra',   city:'Mumbai',    risk:'LOW',    compliance:88, fri:88.2, noc:'Valid',    nocExpiry:'01 Apr 2027', floors:7, basements:2, area:'2,80,000 sqft', occupancy:12000, lastAudit:'25 May 2026', due:'30 Jun 2026', lat:'19.0760', lng:'72.8777', head:'Meena Iyer',     coordinator:'Arun Pillai'    },
  { id:'F009', name:'BEL Electronics Complex',      org:'BEL',               type:'Defence Manufacturing', state:'Karnataka', city:'Bengaluru',risk:'MEDIUM', compliance:79, fri:79.5, noc:'Valid',    nocExpiry:'01 Mar 2027', floors:5, basements:1, area:'8,00,000 sqft', occupancy:6000,  lastAudit:'05 Jun 2026', due:'05 Jul 2026', lat:'13.0148', lng:'77.5651', head:'Ramesh Gupta',   coordinator:'Geeta Iyer'     },
  { id:'F010', name:'Brigade Gateway Bengaluru',    org:'Brigade Group',     type:'Mixed Use',     state:'Karnataka',     city:'Bengaluru', risk:'LOW',    compliance:85, fri:83.6, noc:'Valid',    nocExpiry:'30 Oct 2026', floors:14, basements:3, area:'3,20,000 sqft',occupancy:10000, lastAudit:'06 Jun 2026', due:'22 Jun 2026', lat:'12.9816', lng:'77.5501', head:'Sunil Rao',      coordinator:'Mala Krishnan'  },
  { id:'F011', name:'Phoenix Marketcity Pune',      org:'Phoenix Group',     type:'Shopping Mall', state:'Maharashtra',   city:'Pune',      risk:'HIGH',   compliance:74, fri:74.2, noc:'Valid',    nocExpiry:'14 Nov 2026', floors:4, basements:2, area:'6,10,000 sqft', occupancy:28000, lastAudit:'02 May 2026', due:'25 Jun 2026', lat:'18.5626', lng:'73.9161', head:'Meera Pillai',   coordinator:'Deepa Rajan'    },
  { id:'F012', name:'Palladium Mumbai',             org:'Phoenix Group',     type:'Mixed Use',     state:'Maharashtra',   city:'Mumbai',    risk:'MEDIUM', compliance:91, fri:91.0, noc:'Valid',    nocExpiry:'01 Sep 2027', floors:6, basements:3, area:'4,20,000 sqft', occupancy:18000, lastAudit:'28 May 2026', due:'28 Jul 2026', lat:'18.9969', lng:'72.8266', head:'Sanjay Reddy',   coordinator:'Amol Patil'     },
  { id:'F013', name:'Citadel Indore',               org:'Phoenix Group',     type:'Shopping Mall', state:'Madhya Pradesh',city:'Indore',    risk:'LOW',    compliance:88, fri:88.0, noc:'Valid',    nocExpiry:'20 Dec 2026', floors:3, basements:2, area:'3,80,000 sqft', occupancy:15000, lastAudit:'05 Jun 2026', due:'10 Jul 2026', lat:'22.7196', lng:'75.8577', head:'Rohit Verma',    coordinator:'Sumit Gupta'    },
]

export const allOrgAudits: Audit[] = [
  { id:'A001', no:'AUD-202606-1089', facility:'Phoenix Marketcity Bengaluru',   org:'Phoenix Group',         facilityId:'F001', type:'Fire Safety Audit',     status:'IN_PROGRESS', date:'13 Jun 2026', total:148, done:64,  score:78.4, auditor:'Priya Nair',    priority:'HIGH'   },
  { id:'A002', no:'AUD-202606-1092', facility:'Phoenix Marketcity Pune',        org:'Phoenix Group',         facilityId:'F011', type:'Pre-Inspection Audit',  status:'SCHEDULED',   date:'20 Jun 2026', total:132, done:0,   score:0,    auditor:'Priya Nair',    priority:'NORMAL' },
  { id:'A003', no:'AUD-202606-1094', facility:'Palladium Mumbai',               org:'Phoenix Group',         facilityId:'F012', type:'NOC Renewal Audit',     status:'SCHEDULED',   date:'25 Jun 2026', total:156, done:0,   score:0,    auditor:'Priya Nair',    priority:'HIGH'   },
  { id:'A004', no:'AUD-202605-1081', facility:'Citadel Indore',                 org:'Phoenix Group',         facilityId:'F013', type:'Self Audit',            status:'APPROVED',    date:'01 Jun 2026', total:118, done:118, score:88.1, auditor:'Priya Nair',    priority:'NORMAL' },
  { id:'A005', no:'AUD-202606-1096', facility:'Mall of Asia Bengaluru',         org:'Phoenix Group',         facilityId:'F014', type:'Fire Safety Audit',     status:'SUBMITTED',   date:'14 Jun 2026', total:168, done:168, score:81.5, auditor:'Priya Nair',    priority:'NORMAL' },
  { id:'A006', no:'AUD-202606-2011', facility:'Apollo Hospital Delhi',          org:'Apollo Hospitals Group',facilityId:'F002', type:'Fire Safety Audit',     status:'APPROVED',    date:'08 Jun 2026', total:180, done:180, score:91.2, auditor:'Ravi Kumar',    priority:'HIGH'   },
  { id:'A007', no:'AUD-202606-2015', facility:'Apollo Hospital Chennai',        org:'Apollo Hospitals Group',facilityId:'F015', type:'NABH Compliance Audit', status:'SUBMITTED',   date:'12 Jun 2026', total:165, done:165, score:88.7, auditor:'Ravi Kumar',    priority:'HIGH'   },
  { id:'A008', no:'AUD-202606-3022', facility:'Infosys Campus Mysuru',          org:'Infosys Limited',       facilityId:'F003', type:'Annual Fire Audit',     status:'IN_PROGRESS', date:'18 Jun 2026', total:142, done:90,  score:84.3, auditor:'Suresh Pillai', priority:'NORMAL' },
  { id:'A009', no:'AUD-202606-1097', facility:'DLF Cyber City Gurugram',        org:'DLF Limited',           facilityId:'F004', type:'Quarterly Inspection',  status:'OVERDUE',     date:'10 Jun 2026', total:130, done:42,  score:61.2, auditor:'Divya Menon',   priority:'HIGH'   },
]

export const mockAudits = allOrgAudits.filter(a => a.org === 'Phoenix Group')

export const mockCAs: CorrectiveAction[] = [
  { id:'CA001', no:'CA-2026-041', finding:'Exit staircase obstructed — B2 car park east wing', severity:'CRITICAL', status:'OPEN',        facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'NBC 4.7.3', assignedTo:'Arjun Sharma',   raised:'10 Jun 2026', dueDate:'14 Jun 2026', cost:45000,  category:'Egress'      },
  { id:'CA002', no:'CA-2026-042', finding:'14 sprinkler heads blocked by renovation debris',   severity:'CRITICAL', status:'IN_PROGRESS', facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'IS 15105',  assignedTo:'Arjun Sharma',   raised:'10 Jun 2026', dueDate:'17 Jun 2026', cost:28000,  category:'Suppression' },
  { id:'CA003', no:'CA-2026-043', finding:'2 emergency lighting units failed battery test',    severity:'MAJOR',    status:'IN_PROGRESS', facility:'Phoenix Marketcity Pune',      facilityId:'F011', std:'NBC 4.9',   assignedTo:'Meera Pillai',   raised:'05 Jun 2026', dueDate:'20 Jun 2026', cost:15000,  category:'E-Lighting'  },
  { id:'CA004', no:'CA-2026-044', finding:'Fire NOC expiring 14 Nov 2026 — renewal pending',  severity:'MAJOR',    status:'OPEN',        facility:'Phoenix Marketcity Pune',      facilityId:'F011', std:'NBC 1.4',   assignedTo:'Meera Pillai',   raised:'08 Jun 2026', dueDate:'14 Nov 2026', cost:0,      category:'Compliance'  },
  { id:'CA005', no:'CA-2026-045', finding:'Hydrant AMC expires 30 Jun 2026 — renewal due',    severity:'MINOR',    status:'IN_PROGRESS', facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'IS 3844',   assignedTo:'Arjun Sharma',   raised:'12 Jun 2026', dueDate:'25 Jun 2026', cost:38000,  category:'Hydrant'     },
  { id:'CA006', no:'CA-2026-046', finding:'Smoke detector panel on bypass for 12 days',       severity:'CRITICAL', status:'OPEN',        facility:'Mall of Asia Bengaluru',       facilityId:'F014', std:'NBC 5.3.1', assignedTo:'Kavitha Nair',   raised:'07 Jun 2026', dueDate:'10 Jun 2026', cost:12000,  category:'Detection'   },
  { id:'CA007', no:'CA-2026-047', finding:'Exit door chained in food court — 3rd floor',      severity:'CRITICAL', status:'OPEN',        facility:'Mall of Asia Bengaluru',       facilityId:'F014', std:'NBC 4.4.3', assignedTo:'Kavitha Nair',   raised:'08 Jun 2026', dueDate:'09 Jun 2026', cost:5000,   category:'Egress'      },
]

export const facilityDocuments = [
  { id:'D001', name:'Fire Safety Plan',           facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'4.2 MB', uploaded:'15 Mar 2026', expiry:'15 Mar 2027', status:'VALID',   pages:24 },
  { id:'D002', name:'Architectural Drawing',      facility:'Phoenix Marketcity Bengaluru', type:'CAD', size:'18.4 MB',uploaded:'10 Jan 2026', expiry:'10 Jan 2027', status:'VALID',   pages:12 },
  { id:'D003', name:'Evacuation Plan',            facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'2.8 MB', uploaded:'20 Feb 2026', expiry:'20 Feb 2027', status:'VALID',   pages:8  },
  { id:'D004', name:'Fire NOC',                   facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'1.1 MB', uploaded:'27 Mar 2026', expiry:'27 Mar 2027', status:'VALID',   pages:4  },
  { id:'D005', name:'Occupancy Certificate',      facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'0.8 MB', uploaded:'01 Nov 2022', expiry:'N/A',          status:'VALID',   pages:2  },
  { id:'D006', name:'Emergency Response Plan',    facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'6.1 MB', uploaded:'01 Jan 2026', expiry:'01 Jan 2027', status:'VALID',   pages:48 },
  { id:'D007', name:'Electrical Safety Cert.',    facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'1.6 MB', uploaded:'05 Apr 2025', expiry:'05 Apr 2026', status:'EXPIRED', pages:6  },
  { id:'D008', name:'BIM Model — Ground Floor',   facility:'Phoenix Marketcity Bengaluru', type:'BIM', size:'142 MB', uploaded:'12 Dec 2025', expiry:'N/A',          status:'VALID',   pages:0  },
]

export const adminStats = {
  totalOrgs:10, totalFacilities:25, totalBuildings:50, totalUsers:100,
  complianceScore:84, riskScore:62, readinessScore:71,
  pendingAudits:15, upcomingAudits:8, openFindings:40, closedFindings:120, totalAudits:842,
  auditsByMonth:[
    { month:'Jan',count:58 },{ month:'Feb',count:72 },{ month:'Mar',count:91 },
    { month:'Apr',count:84 },{ month:'May',count:103},{ month:'Jun',count:76 },
    { month:'Jul',count:68 },{ month:'Aug',count:89 },{ month:'Sep',count:97 },
    { month:'Oct',count:112},{ month:'Nov',count:88 },{ month:'Dec',count:104},
  ],
  facilitiesByState:[
    { state:'Karnataka',count:9 },{ state:'Maharashtra',count:5 },
    { state:'Delhi',count:3 },{ state:'Tamil Nadu',count:3 },
    { state:'Haryana',count:3 },{ state:'Gujarat',count:2 },
  ],
  riskDist:[{ level:'LOW',count:14 },{ level:'MEDIUM',count:8 },{ level:'HIGH',count:3 }],
  complianceTrend:[
    { month:'Jan',score:76 },{ month:'Feb',score:78 },{ month:'Mar',score:79 },
    { month:'Apr',score:81 },{ month:'May',score:82 },{ month:'Jun',score:84 },
  ],
}

export const allUsers = [
  { id:'U01', name:'Rajesh Kumar',     role:'manager',  org:'Phoenix Group',    facility:'Phoenix Mall, Bengaluru', status:'ACTIVE',   dept:'Fire Safety' },
  { id:'U02', name:'Priya Nair',       role:'auditor',  org:'Phoenix Group',    facility:'Phoenix Mall, Bengaluru', status:'ACTIVE',   dept:'Compliance'  },
  { id:'U03', name:'Admin User',       role:'admin',    org:'FireShield AI',    facility:'All Facilities',          status:'ACTIVE',   dept:'Platform'    },
  { id:'U04', name:'Vikram Mehta',     role:'orgadmin', org:'Phoenix Group',    facility:'All Phoenix Facilities',  status:'ACTIVE',   dept:'Safety & Compliance' },
  { id:'U05', name:'Ananya Sharma',    role:'manager',  org:'Apollo Hospitals', facility:'Apollo Hospital, Delhi',  status:'ACTIVE',   dept:'Safety'      },
  { id:'U06', name:'Vikram Singh',     role:'auditor',  org:'Infosys Limited',  facility:'Infosys Mysuru',          status:'ON_LEAVE', dept:'Audit'       },
  { id:'U07', name:'Divya Menon',      role:'auditor',  org:'DLF Limited',      facility:'DLF Cyber City',          status:'ACTIVE',   dept:'Audit'       },
  { id:'U08', name:'Suresh Reddy',     role:'manager',  org:'L&T EPC',          facility:'L&T Chennai',             status:'ACTIVE',   dept:'Safety'      },
  { id:'U09', name:'Kavitha Rajan',    role:'auditor',  org:'Prestige Group',   facility:'Prestige Tech Park',      status:'ACTIVE',   dept:'Audit'       },
  { id:'U10', name:'Arjun Patel',      role:'manager',  org:'Adani Ports',      facility:'Adani Mundra',            status:'INACTIVE', dept:'Safety'      },
  { id:'U11', name:'Meena Iyer',       role:'auditor',  org:'TCS Limited',      facility:'TCS Mumbai',              status:'ACTIVE',   dept:'Audit'       },
  { id:'U12', name:'Shri A.K. Sharma', role:'govt',     org:'Karnataka Govt',   facility:'Karnataka Fire Services', status:'ACTIVE',   dept:'Government'  },
  { id:'U13', name:'Ramesh Gupta',     role:'auditor',  org:'BEL',              facility:'BEL Bengaluru',           status:'ACTIVE',   dept:'Audit'       },
  { id:'U14', name:'Nandita Roy',      role:'manager',  org:'Brigade Group',    facility:'Brigade Gateway',         status:'ACTIVE',   dept:'Safety'      },
  { id:'U15', name:'Sanjay Mehta',     role:'auditor',  org:'L&T EPC',          facility:'L&T Chennai',             status:'ACTIVE',   dept:'Audit'       },
  { id:'U16', name:'Lalitha Krishnan', role:'manager',  org:'Infosys Limited',  facility:'Infosys Mysuru',          status:'ACTIVE',   dept:'Safety'      },
  { id:'U17', name:'Arun Pillai',      role:'auditor',  org:'DLF Limited',      facility:'DLF Cyber City',          status:'INACTIVE', dept:'Audit'       },
  { id:'U18', name:'Geeta Iyer',       role:'admin',    org:'FireShield AI',    facility:'All Facilities',          status:'ACTIVE',   dept:'Platform'    },
  { id:'U19', name:'Mohammed Irfan',   role:'auditor',  org:'Phoenix Group',    facility:'Phoenix Mall',            status:'ACTIVE',   dept:'Audit'       },
  { id:'U20', name:'Preethi Kumar',    role:'manager',  org:'Prestige Group',   facility:'Prestige Tech Park',      status:'ACTIVE',   dept:'Safety'      },
]
