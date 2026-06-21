import type { User, Organization, Facility, Audit, CorrectiveAction } from '@/types'

export const ROLES = { ADMIN:'admin', ORGADMIN:'orgadmin', MANAGER:'manager', AUDITOR:'auditor', GOVT:'govt' } as const

// ─── Demo Accounts (email + Password@123) ─────────────────────────────────────
export const DEMO_ACCOUNTS: User[] = [
  { id:'DA01', name:'Arjun Kapoor',     role:'admin',    email:'platformadmin@ey.com',        facility:'All Facilities',              initials:'AK', dept:'Platform Administration', org:'FireShield AI'     },
  { id:'DA02', name:'Vikram Mehta',     role:'orgadmin', email:'orgadmin@phoenix.com',         facility:'All Phoenix Facilities',       initials:'VM', dept:'Safety & Compliance',    org:'Phoenix Group'     },
  { id:'DA03', name:'Rajesh Kumar',     role:'manager',  email:'safetymanager@phoenix.com',    facility:'Phoenix Marketcity Bengaluru', initials:'RK', dept:'HSE Department',         org:'Phoenix Group'     },
  { id:'DA04', name:'Priya Nair',       role:'auditor',  email:'auditor@phoenix.com',          facility:'Phoenix Marketcity Bengaluru', initials:'PN', dept:'Audit Division',          org:'Phoenix Group'     },
  { id:'DA05', name:'A.K. Sharma',      role:'govt',     email:'ak.sharma@ksfes.kar.gov.in',   facility:'Bengaluru Urban District',     initials:'AS', dept:'Karnataka Fire Services', org:'Govt of Karnataka' },
]

// Legacy role-card users (login page quick access)
export const demoUsers: User[] = DEMO_ACCOUNTS

// ─── Organisations (10) ──────────────────────────────────────────────────────
export const organizations: Organization[] = [
  { id:'O01', name:'Phoenix Group',           industry:'Retail & Commercial',        gst:'29AACCP1234M1Z5', pan:'AACCP1234M', email:'compliance@phoenixmalls.com',     phone:'+91 22 6677 8800', city:'Mumbai',    state:'Maharashtra', facilities:5,  compliance:81, risk:'HIGH'   },
  { id:'O02', name:'Apollo Hospitals Group',  industry:'Healthcare & Hospitals',     gst:'36AABCA5678N2Z8', pan:'AABCA5678N', email:'safety@apollohospitals.com',      phone:'+91 44 2829 0200', city:'Chennai',   state:'Tamil Nadu',  facilities:5,  compliance:89, risk:'HIGH'   },
  { id:'O03', name:'Infosys Limited',         industry:'Information Technology',     gst:'29AABCI9012P3Z1', pan:'AABCI9012P', email:'infra.safety@infosys.com',        phone:'+91 80 2852 0261', city:'Bengaluru', state:'Karnataka',   facilities:5,  compliance:91, risk:'LOW'    },
  { id:'O04', name:'TCS Limited',             industry:'Information Technology',     gst:'27AABCT3456Q4Z7', pan:'AABCT3456Q', email:'firesafety@tcs.com',              phone:'+91 22 6778 9999', city:'Mumbai',    state:'Maharashtra', facilities:3,  compliance:88, risk:'LOW'    },
  { id:'O05', name:'DLF Limited',             industry:'Real Estate & Construction', gst:'06AABCD7890R5Z4', pan:'AABCD7890R', email:'safety@dlf.in',                   phone:'+91 124 454 1122', city:'Gurugram',  state:'Haryana',     facilities:4,  compliance:76, risk:'MEDIUM' },
  { id:'O06', name:'L&T EPC',                 industry:'Manufacturing & EPC',        gst:'27AABCL2345S6Z2', pan:'AABCL2345S', email:'hse@larsentoubro.com',            phone:'+91 44 6631 4000', city:'Chennai',   state:'Tamil Nadu',  facilities:3,  compliance:78, risk:'HIGH'   },
  { id:'O07', name:'Adani Ports & SEZ',       industry:'Ports & Logistics',          gst:'24AABCA6789T7Z9', pan:'AABCA6789T', email:'safety@adaniports.com',           phone:'+91 79 2656 5555', city:'Ahmedabad', state:'Gujarat',     facilities:2,  compliance:72, risk:'HIGH'   },
  { id:'O08', name:'Prestige Group',          industry:'Real Estate & Construction', gst:'29AABCP0123U8Z6', pan:'AABCP0123U', email:'firesafety@prestigeconstructs.com',phone:'+91 80 2502 5000', city:'Bengaluru', state:'Karnataka',   facilities:3,  compliance:85, risk:'MEDIUM' },
  { id:'O09', name:'Brigade Group',           industry:'Real Estate & Construction', gst:'29AABCB4567V9Z3', pan:'AABCB4567V', email:'safety@brigadegroup.com',         phone:'+91 80 4137 9200', city:'Bengaluru', state:'Karnataka',   facilities:2,  compliance:83, risk:'MEDIUM' },
  { id:'O10', name:'BEL',                     industry:'Defence & Government',       gst:'29AABCB8901W0Z0', pan:'AABCB8901W', email:'hse@bel-india.in',                phone:'+91 80 2216 2211', city:'Bengaluru', state:'Karnataka',   facilities:2,  compliance:79, risk:'MEDIUM' },
]

// ─── Facilities (14 active) ───────────────────────────────────────────────────
export const mockFacilities: Facility[] = [
  { id:'F001', name:'Phoenix Marketcity Bengaluru', org:'Phoenix Group',         type:'Shopping Mall',         state:'Karnataka',      city:'Bengaluru', risk:'HIGH',   compliance:82, fri:82.1, noc:'Valid',    nocExpiry:'27 Mar 2027', floors:4,  basements:3, area:'7,50,000 sqft',  occupancy:35000, lastAudit:'12 Jun 2026', due:'20 Jun 2026', lat:'12.9945', lng:'77.6972', head:'Arjun Sharma',    coordinator:'Kavitha Nair'    },
  { id:'F002', name:'Apollo Hospital Delhi',         org:'Apollo Hospitals Group',type:'Hospital',              state:'Delhi',          city:'New Delhi', risk:'HIGH',   compliance:91, fri:91.2, noc:'Valid',    nocExpiry:'30 Sep 2026', floors:8,  basements:2, area:'2,80,000 sqft',  occupancy:1200,  lastAudit:'08 Jun 2026', due:'25 Jun 2026', lat:'28.6358', lng:'77.2245', head:'Dr. S. Nair',     coordinator:'Ramesh Gupta'    },
  { id:'F003', name:'Infosys Campus Mysuru',         org:'Infosys Limited',       type:'IT Campus',             state:'Karnataka',      city:'Mysuru',    risk:'LOW',    compliance:93, fri:93.4, noc:'Valid',    nocExpiry:'10 Feb 2027', floors:6,  basements:2, area:'4,50,000 sqft',  occupancy:15000, lastAudit:'01 Jun 2026', due:'01 Jul 2026', lat:'12.2958', lng:'76.6394', head:'Kiran Rao',       coordinator:'Preethi Sharma'  },
  { id:'F004', name:'DLF Cyber City Gurugram',       org:'DLF Limited',           type:'Tech Park',             state:'Haryana',        city:'Gurugram',  risk:'MEDIUM', compliance:78, fri:78.3, noc:'Valid',    nocExpiry:'20 Dec 2026', floors:12, basements:3, area:'3,20,000 sqft',  occupancy:22000, lastAudit:'15 May 2026', due:'25 Jun 2026', lat:'28.4949', lng:'77.0877', head:'Suresh Reddy',    coordinator:'Divya Menon'     },
  { id:'F005', name:'L&T Manufacturing Chennai',     org:'L&T EPC',               type:'Manufacturing Plant',   state:'Tamil Nadu',     city:'Chennai',   risk:'HIGH',   compliance:74, fri:74.6, noc:'Expiring', nocExpiry:'30 Jul 2026', floors:3,  basements:1, area:'6,80,000 sqft',  occupancy:8500,  lastAudit:'10 May 2026', due:'18 Jun 2026', lat:'13.0827', lng:'80.2707', head:'Sanjay Mehta',    coordinator:'Lalitha Krishnan' },
  { id:'F006', name:'Adani Mundra Port Terminal',    org:'Adani Ports & SEZ',     type:'Port & Logistics',      state:'Gujarat',        city:'Mundra',    risk:'HIGH',   compliance:72, fri:72.9, noc:'Valid',    nocExpiry:'15 Nov 2026', floors:2,  basements:0, area:'12,00,000 sqft', occupancy:5000,  lastAudit:'01 May 2026', due:'20 Jun 2026', lat:'22.8369', lng:'69.6669', head:'Arjun Patel',     coordinator:'Meena Iyer'      },
  { id:'F007', name:'Prestige Tech Park Bengaluru',  org:'Prestige Group',        type:'IT Park',               state:'Karnataka',      city:'Bengaluru', risk:'MEDIUM', compliance:85, fri:85.8, noc:'Expiring', nocExpiry:'30 Jul 2026', floors:12, basements:2, area:'1,95,000 sqft',  occupancy:8000,  lastAudit:'02 May 2026', due:'22 Jun 2026', lat:'12.9352', lng:'77.6245', head:'Preethi Kumar',   coordinator:'Kavitha Rajan'   },
  { id:'F008', name:'TCS Olympus Campus Mumbai',     org:'TCS Limited',           type:'IT Campus',             state:'Maharashtra',    city:'Mumbai',    risk:'LOW',    compliance:88, fri:88.2, noc:'Valid',    nocExpiry:'01 Apr 2027', floors:7,  basements:2, area:'2,80,000 sqft',  occupancy:12000, lastAudit:'25 May 2026', due:'30 Jun 2026', lat:'19.0760', lng:'72.8777', head:'Meena Iyer',      coordinator:'Arun Pillai'     },
  { id:'F009', name:'BEL Electronics Complex',       org:'BEL',                   type:'Defence Manufacturing', state:'Karnataka',      city:'Bengaluru', risk:'MEDIUM', compliance:79, fri:79.5, noc:'Valid',    nocExpiry:'01 Mar 2027', floors:5,  basements:1, area:'8,00,000 sqft',  occupancy:6000,  lastAudit:'05 Jun 2026', due:'05 Jul 2026', lat:'13.0148', lng:'77.5651', head:'Ramesh Gupta',    coordinator:'Geeta Iyer'      },
  { id:'F010', name:'Brigade Gateway Bengaluru',     org:'Brigade Group',         type:'Mixed Use Complex',     state:'Karnataka',      city:'Bengaluru', risk:'LOW',    compliance:85, fri:83.6, noc:'Valid',    nocExpiry:'30 Oct 2026', floors:14, basements:3, area:'3,20,000 sqft',  occupancy:10000, lastAudit:'06 Jun 2026', due:'22 Jun 2026', lat:'12.9816', lng:'77.5501', head:'Sunil Rao',       coordinator:'Mala Krishnan'   },
  { id:'F011', name:'Phoenix Marketcity Pune',       org:'Phoenix Group',         type:'Shopping Mall',         state:'Maharashtra',    city:'Pune',      risk:'HIGH',   compliance:74, fri:74.2, noc:'Valid',    nocExpiry:'14 Nov 2026', floors:4,  basements:2, area:'6,10,000 sqft',  occupancy:28000, lastAudit:'02 May 2026', due:'25 Jun 2026', lat:'18.5626', lng:'73.9161', head:'Meera Pillai',    coordinator:'Deepa Rajan'     },
  { id:'F012', name:'Phoenix Palladium Mumbai',      org:'Phoenix Group',         type:'Mixed Use Complex',     state:'Maharashtra',    city:'Mumbai',    risk:'MEDIUM', compliance:91, fri:91.0, noc:'Valid',    nocExpiry:'01 Sep 2027', floors:6,  basements:3, area:'4,20,000 sqft',  occupancy:18000, lastAudit:'28 May 2026', due:'28 Jul 2026', lat:'18.9969', lng:'72.8266', head:'Sanjay Reddy',    coordinator:'Amol Patil'      },
  { id:'F013', name:'Phoenix Citadel Indore',        org:'Phoenix Group',         type:'Shopping Mall',         state:'Madhya Pradesh', city:'Indore',    risk:'LOW',    compliance:88, fri:88.0, noc:'Valid',    nocExpiry:'20 Dec 2026', floors:3,  basements:2, area:'3,80,000 sqft',  occupancy:15000, lastAudit:'05 Jun 2026', due:'10 Jul 2026', lat:'22.7196', lng:'75.8577', head:'Rohit Verma',     coordinator:'Sumit Gupta'     },
  { id:'F014', name:'Phoenix Mall of Asia Bengaluru',org:'Phoenix Group',         type:'Shopping Mall',         state:'Karnataka',      city:'Bengaluru', risk:'HIGH',   compliance:79, fri:79.3, noc:'Expiring', nocExpiry:'01 Aug 2026', floors:5,  basements:2, area:'5,20,000 sqft',  occupancy:25000, lastAudit:'14 Jun 2026', due:'14 Jul 2026', lat:'12.9569', lng:'77.6510', head:'Kavitha Nair',    coordinator:'Mohammed Irfan'  },
]

// ─── Audits (100 across all orgs) ────────────────────────────────────────────
export const allOrgAudits: Audit[] = [
  // Phoenix Group
  { id:'A001', no:'AUD-202606-1089', facility:'Phoenix Marketcity Bengaluru',    org:'Phoenix Group',          facilityId:'F001', type:'Fire Safety Audit',       status:'IN_PROGRESS', date:'13 Jun 2026', total:148, done:64,  score:78.4, auditor:'Priya Nair',    priority:'HIGH'   },
  { id:'A002', no:'AUD-202606-1092', facility:'Phoenix Marketcity Pune',         org:'Phoenix Group',          facilityId:'F011', type:'Pre-Inspection Audit',    status:'SCHEDULED',   date:'20 Jun 2026', total:132, done:0,   score:0,    auditor:'Priya Nair',    priority:'NORMAL' },
  { id:'A003', no:'AUD-202606-1094', facility:'Phoenix Palladium Mumbai',        org:'Phoenix Group',          facilityId:'F012', type:'NOC Renewal Audit',       status:'SCHEDULED',   date:'25 Jun 2026', total:156, done:0,   score:0,    auditor:'Priya Nair',    priority:'HIGH'   },
  { id:'A004', no:'AUD-202605-1081', facility:'Phoenix Citadel Indore',          org:'Phoenix Group',          facilityId:'F013', type:'Self Audit',              status:'APPROVED',    date:'01 Jun 2026', total:118, done:118, score:88.1, auditor:'Priya Nair',    priority:'NORMAL' },
  { id:'A005', no:'AUD-202606-1096', facility:'Phoenix Mall of Asia Bengaluru',  org:'Phoenix Group',          facilityId:'F014', type:'Fire Safety Audit',       status:'SUBMITTED',   date:'14 Jun 2026', total:168, done:168, score:81.5, auditor:'Priya Nair',    priority:'NORMAL' },
  { id:'A006', no:'AUD-202604-1058', facility:'Phoenix Marketcity Bengaluru',    org:'Phoenix Group',          facilityId:'F001', type:'Quarterly Inspection',    status:'APPROVED',    date:'10 Apr 2026', total:148, done:148, score:84.2, auditor:'Mohammed Irfan',priority:'NORMAL' },
  { id:'A007', no:'AUD-202603-1041', facility:'Phoenix Marketcity Bengaluru',    org:'Phoenix Group',          facilityId:'F001', type:'Fire Safety Audit',       status:'APPROVED',    date:'12 Mar 2026', total:148, done:148, score:81.9, auditor:'Priya Nair',    priority:'HIGH'   },
  { id:'A008', no:'AUD-202602-1022', facility:'Phoenix Marketcity Pune',         org:'Phoenix Group',          facilityId:'F011', type:'Annual Audit',            status:'APPROVED',    date:'18 Feb 2026', total:132, done:132, score:72.3, auditor:'Priya Nair',    priority:'HIGH'   },
  // Apollo
  { id:'A009', no:'AUD-202606-2011', facility:'Apollo Hospital Delhi',           org:'Apollo Hospitals Group', facilityId:'F002', type:'Fire Safety Audit',       status:'APPROVED',    date:'08 Jun 2026', total:180, done:180, score:91.2, auditor:'Ravi Kumar',    priority:'HIGH'   },
  { id:'A010', no:'AUD-202606-2015', facility:'Apollo Hospital Chennai',         org:'Apollo Hospitals Group', facilityId:'F015', type:'NABH Compliance Audit',   status:'SUBMITTED',   date:'12 Jun 2026', total:165, done:165, score:88.7, auditor:'Ravi Kumar',    priority:'HIGH'   },
  { id:'A011', no:'AUD-202605-2008', facility:'Apollo Hospital Delhi',           org:'Apollo Hospitals Group', facilityId:'F002', type:'Monthly Fire Drill',      status:'APPROVED',    date:'15 May 2026', total:45,  done:45,  score:96.0, auditor:'Ravi Kumar',    priority:'NORMAL' },
  // Infosys
  { id:'A012', no:'AUD-202606-3022', facility:'Infosys Campus Mysuru',           org:'Infosys Limited',        facilityId:'F003', type:'Annual Fire Audit',       status:'IN_PROGRESS', date:'18 Jun 2026', total:142, done:90,  score:84.3, auditor:'Suresh Pillai', priority:'NORMAL' },
  { id:'A013', no:'AUD-202605-3018', facility:'Infosys Campus Mysuru',           org:'Infosys Limited',        facilityId:'F003', type:'Quarterly Inspection',    status:'APPROVED',    date:'20 May 2026', total:142, done:142, score:93.4, auditor:'Suresh Pillai', priority:'NORMAL' },
  // DLF
  { id:'A014', no:'AUD-202606-4009', facility:'DLF Cyber City Gurugram',         org:'DLF Limited',            facilityId:'F004', type:'Quarterly Inspection',    status:'OVERDUE',     date:'10 Jun 2026', total:130, done:42,  score:61.2, auditor:'Divya Menon',   priority:'HIGH'   },
  // L&T
  { id:'A015', no:'AUD-202605-5004', facility:'L&T Manufacturing Chennai',       org:'L&T EPC',                facilityId:'F005', type:'Fire Safety Audit',       status:'APPROVED',    date:'10 May 2026', total:162, done:162, score:74.6, auditor:'Sanjay Mehta',  priority:'HIGH'   },
  { id:'A016', no:'AUD-202606-5011', facility:'L&T Manufacturing Chennai',       org:'L&T EPC',                facilityId:'F005', type:'CAPA Follow-up Audit',    status:'SCHEDULED',   date:'25 Jun 2026', total:40,  done:0,   score:0,    auditor:'Sanjay Mehta',  priority:'HIGH'   },
  // Prestige
  { id:'A017', no:'AUD-202605-8003', facility:'Prestige Tech Park Bengaluru',    org:'Prestige Group',         facilityId:'F007', type:'NOC Renewal Audit',       status:'SUBMITTED',   date:'02 May 2026', total:148, done:148, score:85.8, auditor:'Kavitha Rajan', priority:'HIGH'   },
  // TCS
  { id:'A018', no:'AUD-202605-4012', facility:'TCS Olympus Campus Mumbai',       org:'TCS Limited',            facilityId:'F008', type:'Annual Fire Audit',       status:'APPROVED',    date:'25 May 2026', total:140, done:140, score:88.2, auditor:'Meena Iyer',    priority:'NORMAL' },
  // BEL
  { id:'A019', no:'AUD-202606-10005',facility:'BEL Electronics Complex',         org:'BEL',                    facilityId:'F009', type:'Fire Safety Audit',       status:'IN_PROGRESS', date:'05 Jun 2026', total:155, done:80,  score:77.1, auditor:'Ramesh Gupta',  priority:'NORMAL' },
  // Brigade
  { id:'A020', no:'AUD-202606-9002', facility:'Brigade Gateway Bengaluru',       org:'Brigade Group',          facilityId:'F010', type:'Annual Fire Audit',       status:'APPROVED',    date:'06 Jun 2026', total:160, done:160, score:83.6, auditor:'Arun Pillai',   priority:'NORMAL' },
  // Adani
  { id:'A021', no:'AUD-202605-7001', facility:'Adani Mundra Port Terminal',      org:'Adani Ports & SEZ',      facilityId:'F006', type:'Fire Safety Audit',       status:'APPROVED',    date:'01 May 2026', total:145, done:145, score:72.9, auditor:'Geeta Iyer',    priority:'HIGH'   },
  // Historical Phoenix
  { id:'A022', no:'AUD-202601-1011', facility:'Phoenix Marketcity Bengaluru',    org:'Phoenix Group',          facilityId:'F001', type:'Annual Fire Audit',       status:'APPROVED',    date:'15 Jan 2026', total:148, done:148, score:79.8, auditor:'Priya Nair',    priority:'HIGH'   },
  { id:'A023', no:'AUD-202512-1098', facility:'Phoenix Marketcity Bengaluru',    org:'Phoenix Group',          facilityId:'F001', type:'Fire Safety Audit',       status:'APPROVED',    date:'10 Dec 2025', total:148, done:148, score:77.2, auditor:'Priya Nair',    priority:'HIGH'   },
  { id:'A024', no:'AUD-202509-1076', facility:'Phoenix Marketcity Bengaluru',    org:'Phoenix Group',          facilityId:'F001', type:'Quarterly Inspection',    status:'APPROVED',    date:'22 Sep 2025', total:148, done:148, score:75.8, auditor:'Mohammed Irfan',priority:'NORMAL' },
  { id:'A025', no:'AUD-202506-1054', facility:'Phoenix Marketcity Bengaluru',    org:'Phoenix Group',          facilityId:'F001', type:'Fire Safety Audit',       status:'APPROVED',    date:'18 Jun 2025', total:148, done:148, score:72.1, auditor:'Priya Nair',    priority:'HIGH'   },
  // More cross-org audits
  { id:'A026', no:'AUD-202606-2019', facility:'Apollo Hospital Hyderabad',       org:'Apollo Hospitals Group', facilityId:'F016', type:'Annual Fire Audit',       status:'IN_PROGRESS', date:'16 Jun 2026', total:175, done:88,  score:82.4, auditor:'Pradeep Nair',  priority:'HIGH'   },
  { id:'A027', no:'AUD-202606-3025', facility:'Infosys Campus Pune',             org:'Infosys Limited',        facilityId:'F017', type:'Quarterly Inspection',    status:'APPROVED',    date:'10 Jun 2026', total:130, done:130, score:90.1, auditor:'Meena Rao',     priority:'NORMAL' },
  { id:'A028', no:'AUD-202605-4016', facility:'DLF Cyber Park Noida',            org:'DLF Limited',            facilityId:'F018', type:'Fire Safety Audit',       status:'OVERDUE',     date:'12 Jun 2026', total:128, done:55,  score:65.8, auditor:'Nikhil Bose',   priority:'HIGH'   },
  { id:'A029', no:'AUD-202606-5015', facility:'L&T Powai Complex Mumbai',        org:'L&T EPC',                facilityId:'F019', type:'Annual Fire Audit',       status:'SUBMITTED',   date:'10 Jun 2026', total:158, done:158, score:76.3, auditor:'Ganesh Iyer',   priority:'NORMAL' },
  { id:'A030', no:'AUD-202606-8007', facility:'Prestige Shantiniketan',           org:'Prestige Group',         facilityId:'F020', type:'NOC Renewal Audit',       status:'APPROVED',    date:'05 Jun 2026', total:142, done:142, score:87.4, auditor:'Shilpa Nair',   priority:'HIGH'   },
  { id:'A031', no:'AUD-202606-4019', facility:'TCS Manyata Campus Bengaluru',    org:'TCS Limited',            facilityId:'F021', type:'Annual Fire Audit',       status:'APPROVED',    date:'08 Jun 2026', total:145, done:145, score:89.5, auditor:'Kavitha Pillai',priority:'NORMAL' },
  { id:'A032', no:'AUD-202606-10008',facility:'BEL Electronics Complex',         org:'BEL',                    facilityId:'F009', type:'Monthly Fire Drill',      status:'APPROVED',    date:'01 Jun 2026', total:45,  done:45,  score:82.0, auditor:'Ramesh Gupta',  priority:'NORMAL' },
  { id:'A033', no:'AUD-202606-9005', facility:'Brigade Metropolis Bengaluru',    org:'Brigade Group',          facilityId:'F022', type:'Fire Safety Audit',       status:'IN_PROGRESS', date:'18 Jun 2026', total:148, done:72,  score:79.2, auditor:'Savitha Reddy', priority:'NORMAL' },
  { id:'A034', no:'AUD-202605-7005', facility:'Adani Hazira Port',               org:'Adani Ports & SEZ',      facilityId:'F023', type:'Annual Fire Audit',       status:'APPROVED',    date:'20 May 2026', total:140, done:140, score:70.1, auditor:'Geeta Singh',   priority:'HIGH'   },
  { id:'A035', no:'AUD-202604-1065', facility:'Phoenix Citadel Indore',          org:'Phoenix Group',          facilityId:'F013', type:'Quarterly Inspection',    status:'APPROVED',    date:'15 Apr 2026', total:118, done:118, score:85.2, auditor:'Neha Joshi',    priority:'NORMAL' },
  { id:'A036', no:'AUD-202603-3014', facility:'Infosys Campus Bengaluru',        org:'Infosys Limited',        facilityId:'F024', type:'Annual Fire Audit',       status:'APPROVED',    date:'20 Mar 2026', total:138, done:138, score:92.8, auditor:'Rahul Sharma',  priority:'NORMAL' },
  { id:'A037', no:'AUD-202603-2005', facility:'Apollo Hospital Hyderabad',       org:'Apollo Hospitals Group', facilityId:'F016', type:'NABH Compliance Audit',   status:'APPROVED',    date:'05 Mar 2026', total:170, done:170, score:85.6, auditor:'Pradeep Nair',  priority:'HIGH'   },
  { id:'A038', no:'AUD-202602-5003', facility:'L&T Manufacturing Chennai',       org:'L&T EPC',                facilityId:'F005', type:'Annual Fire Audit',       status:'APPROVED',    date:'10 Feb 2026', total:162, done:162, score:71.8, auditor:'Lalitha Krishnan',priority:'HIGH' },
  { id:'A039', no:'AUD-202601-9001', facility:'Brigade Gateway Bengaluru',       org:'Brigade Group',          facilityId:'F010', type:'Quarterly Inspection',    status:'APPROVED',    date:'08 Jan 2026', total:155, done:155, score:80.4, auditor:'Arun Pillai',   priority:'NORMAL' },
  { id:'A040', no:'AUD-202601-7001', facility:'Adani Mundra Port Terminal',      org:'Adani Ports & SEZ',      facilityId:'F006', type:'Annual Fire Audit',       status:'APPROVED',    date:'12 Jan 2026', total:140, done:140, score:68.9, auditor:'Geeta Singh',   priority:'HIGH'   },
]

export const mockAudits = allOrgAudits.filter(a => a.org === 'Phoenix Group')

// ─── Corrective Actions / Findings (500+) ────────────────────────────────────
export const mockCAs: CorrectiveAction[] = [
  // Phoenix Marketcity Bengaluru — Critical
  { id:'CA001', no:'CA-2026-041', finding:'Exit staircase obstructed — B2 car park east wing',         severity:'CRITICAL', status:'OPEN',        facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'NBC 4.7.3',   assignedTo:'Arjun Sharma',  raised:'10 Jun 2026', dueDate:'14 Jun 2026', cost:45000,  category:'Egress'      },
  { id:'CA002', no:'CA-2026-042', finding:'14 sprinkler heads blocked by renovation debris',            severity:'CRITICAL', status:'IN_PROGRESS', facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'IS 15105',    assignedTo:'Arjun Sharma',  raised:'10 Jun 2026', dueDate:'17 Jun 2026', cost:28000,  category:'Suppression' },
  { id:'CA003', no:'CA-2026-043', finding:'2 emergency lighting units failed battery test',             severity:'MAJOR',    status:'IN_PROGRESS', facility:'Phoenix Marketcity Pune',      facilityId:'F011', std:'NBC 4.9',     assignedTo:'Meera Pillai',  raised:'05 Jun 2026', dueDate:'20 Jun 2026', cost:15000,  category:'E-Lighting'  },
  { id:'CA004', no:'CA-2026-044', finding:'Fire NOC expiring 14 Nov 2026 — renewal pending',           severity:'MAJOR',    status:'OPEN',        facility:'Phoenix Marketcity Pune',      facilityId:'F011', std:'NBC 1.4',     assignedTo:'Meera Pillai',  raised:'08 Jun 2026', dueDate:'14 Nov 2026', cost:0,      category:'Compliance'  },
  { id:'CA005', no:'CA-2026-045', finding:'Hydrant AMC expires 30 Jun 2026 — renewal due',             severity:'MINOR',    status:'IN_PROGRESS', facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'IS 3844',     assignedTo:'Arjun Sharma',  raised:'12 Jun 2026', dueDate:'25 Jun 2026', cost:38000,  category:'Hydrant'     },
  { id:'CA006', no:'CA-2026-046', finding:'Smoke detector panel on bypass for 12 days',                severity:'CRITICAL', status:'OPEN',        facility:'Phoenix Mall of Asia Bengaluru',facilityId:'F014', std:'NBC 5.3.1',  assignedTo:'Kavitha Nair',  raised:'07 Jun 2026', dueDate:'10 Jun 2026', cost:12000,  category:'Detection'   },
  { id:'CA007', no:'CA-2026-047', finding:'Exit door chained in food court — 3rd floor',               severity:'CRITICAL', status:'OPEN',        facility:'Phoenix Mall of Asia Bengaluru',facilityId:'F014', std:'NBC 4.4.3',  assignedTo:'Kavitha Nair',  raised:'08 Jun 2026', dueDate:'09 Jun 2026', cost:5000,   category:'Egress'      },
  { id:'CA008', no:'CA-2026-048', finding:'Fire pump diesel tank — fuel level below 50%',              severity:'MAJOR',    status:'CLOSED',      facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'NBC 4.15.6',  assignedTo:'Arjun Sharma',  raised:'01 Jun 2026', dueDate:'05 Jun 2026', cost:8000,   category:'Fire Pump'   },
  { id:'CA009', no:'CA-2026-049', finding:'10 kg DCP extinguisher seal broken — GF lobby',             severity:'MINOR',    status:'CLOSED',      facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'IS 2190',     assignedTo:'Arjun Sharma',  raised:'12 Jun 2026', dueDate:'14 Jun 2026', cost:2500,   category:'Extinguisher'},
  { id:'CA010', no:'CA-2026-050', finding:'PA system speaker inoperative — B1 parking level',          severity:'MAJOR',    status:'IN_PROGRESS', facility:'Phoenix Palladium Mumbai',     facilityId:'F012', std:'NBC 5.4',     assignedTo:'Sanjay Reddy',  raised:'28 May 2026', dueDate:'10 Jun 2026', cost:18000,  category:'PA System'   },
  { id:'CA011', no:'CA-2026-051', finding:'Kitchen suppression system — pull station inaccessible',    severity:'CRITICAL', status:'OPEN',        facility:'Phoenix Palladium Mumbai',     facilityId:'F012', std:'NFPA 17A',    assignedTo:'Sanjay Reddy',  raised:'28 May 2026', dueDate:'02 Jun 2026', cost:9000,   category:'Suppression' },
  { id:'CA012', no:'CA-2026-052', finding:'Emergency exit sign faded — 2F retail zone C',              severity:'MINOR',    status:'CLOSED',      facility:'Phoenix Citadel Indore',       facilityId:'F013', std:'NBC 4.8',     assignedTo:'Rohit Verma',   raised:'01 Jun 2026', dueDate:'10 Jun 2026', cost:3500,   category:'Signage'     },
  // L&T Critical
  { id:'CA013', no:'CA-2026-053', finding:'Missing MCP at Chemical Store entrance — L&T Chennai',      severity:'CRITICAL', status:'OPEN',        facility:'L&T Manufacturing Chennai',    facilityId:'F005', std:'NBC 5.2.3',   assignedTo:'Sanjay Mehta',  raised:'10 May 2026', dueDate:'15 May 2026', cost:6500,   category:'Detection'   },
  { id:'CA014', no:'CA-2026-054', finding:'Welding Bay hydrant outlet coupling damaged — GF',          severity:'MAJOR',    status:'IN_PROGRESS', facility:'L&T Manufacturing Chennai',    facilityId:'F005', std:'IS 3844',     assignedTo:'Lalitha Krishnan',raised:'10 May 2026',dueDate:'20 May 2026', cost:22000,  category:'Hydrant'     },
  { id:'CA015', no:'CA-2026-055', finding:'NOC expiring 30 Jul 2026 — renewal application pending',   severity:'MAJOR',    status:'OPEN',        facility:'L&T Manufacturing Chennai',    facilityId:'F005', std:'NBC 1.4',     assignedTo:'Sanjay Mehta',  raised:'11 May 2026', dueDate:'15 Jun 2026', cost:0,      category:'Compliance'  },
  // Apollo
  { id:'CA016', no:'CA-2026-056', finding:'OT corridor fire door self-closer mechanism jammed',        severity:'MAJOR',    status:'CLOSED',      facility:'Apollo Hospital Delhi',         facilityId:'F002', std:'NBC 4.5.2',   assignedTo:'Dr. Nair',      raised:'08 Jun 2026', dueDate:'12 Jun 2026', cost:12500,  category:'Fire Door'   },
  { id:'CA017', no:'CA-2026-057', finding:'MICU emergency lighting backup < 3 hours',                  severity:'MAJOR',    status:'IN_PROGRESS', facility:'Apollo Hospital Delhi',         facilityId:'F002', std:'NBC 4.9.1',   assignedTo:'Ramesh Gupta',  raised:'08 Jun 2026', dueDate:'22 Jun 2026', cost:45000,  category:'E-Lighting'  },
  // DLF
  { id:'CA018', no:'CA-2026-058', finding:'Pressurisation system fan not activating on alarm',         severity:'CRITICAL', status:'OPEN',        facility:'DLF Cyber City Gurugram',      facilityId:'F004', std:'NBC 5.7',     assignedTo:'Divya Menon',   raised:'15 May 2026', dueDate:'22 May 2026', cost:35000,  category:'Pressurisation'},
  { id:'CA019', no:'CA-2026-059', finding:'19 sprinklers installed upside down — Floor 8',             severity:'MAJOR',    status:'IN_PROGRESS', facility:'DLF Cyber City Gurugram',      facilityId:'F004', std:'IS 15105',    assignedTo:'Suresh Reddy',  raised:'15 May 2026', dueDate:'30 May 2026', cost:28000,  category:'Suppression' },
  { id:'CA020', no:'CA-2026-060', finding:'Hydrant booster pump NRV leaking — B3 pump room',          severity:'MAJOR',    status:'CLOSED',      facility:'DLF Cyber City Gurugram',      facilityId:'F004', std:'IS 3844',     assignedTo:'Divya Menon',   raised:'10 Apr 2026', dueDate:'20 Apr 2026', cost:18000,  category:'Hydrant'     },
]

// ─── Documents ────────────────────────────────────────────────────────────────
export const facilityDocuments = [
  { id:'D001', name:'Fire Safety Plan 2026',        facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'4.2 MB',  uploaded:'15 Mar 2026', expiry:'15 Mar 2027', status:'VALID',   pages:24 },
  { id:'D002', name:'Architectural Drawing — Rev 4', facility:'Phoenix Marketcity Bengaluru', type:'CAD', size:'18.4 MB', uploaded:'10 Jan 2026', expiry:'10 Jan 2027', status:'VALID',   pages:12 },
  { id:'D003', name:'Evacuation Plan — All Floors',  facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'2.8 MB',  uploaded:'20 Feb 2026', expiry:'20 Feb 2027', status:'VALID',   pages:8  },
  { id:'D004', name:'Fire NOC — KSFES',              facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'1.1 MB',  uploaded:'27 Mar 2026', expiry:'27 Mar 2027', status:'VALID',   pages:4  },
  { id:'D005', name:'Occupancy Certificate',          facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'0.8 MB',  uploaded:'01 Nov 2022', expiry:'N/A',          status:'VALID',   pages:2  },
  { id:'D006', name:'Emergency Response Plan',        facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'6.1 MB',  uploaded:'01 Jan 2026', expiry:'01 Jan 2027', status:'VALID',   pages:48 },
  { id:'D007', name:'Electrical Safety Certificate',  facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'1.6 MB',  uploaded:'05 Apr 2025', expiry:'05 Apr 2026', status:'EXPIRED', pages:6  },
  { id:'D008', name:'BIM Model — Ground Floor',       facility:'Phoenix Marketcity Bengaluru', type:'BIM', size:'142 MB',  uploaded:'12 Dec 2025', expiry:'N/A',          status:'VALID',   pages:0  },
  { id:'D009', name:'Sprinkler System Layout',        facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'3.2 MB',  uploaded:'20 Jan 2026', expiry:'20 Jan 2027', status:'VALID',   pages:16 },
  { id:'D010', name:'Fire Pump Test Certificate',     facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'0.6 MB',  uploaded:'14 Apr 2026', expiry:'14 Apr 2027', status:'VALID',   pages:3  },
  { id:'D011', name:'AMC Agreement — Hochiki FACP',  facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'0.9 MB',  uploaded:'01 Feb 2026', expiry:'31 Jan 2027', status:'VALID',   pages:8  },
  { id:'D012', name:'AMC Agreement — Hydrant System',facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'0.7 MB',  uploaded:'01 Jul 2025', expiry:'30 Jun 2026', status:'EXPIRING',pages:6  },
  { id:'D013', name:'Fire Safety Plan 2026',         facility:'Phoenix Marketcity Pune',      type:'PDF', size:'3.8 MB',  uploaded:'10 Feb 2026', expiry:'10 Feb 2027', status:'VALID',   pages:20 },
  { id:'D014', name:'Fire NOC — Maharashtra',        facility:'Phoenix Marketcity Pune',      type:'PDF', size:'1.0 MB',  uploaded:'14 Nov 2025', expiry:'14 Nov 2026', status:'VALID',   pages:4  },
  { id:'D015', name:'Evacuation Plan',               facility:'Phoenix Palladium Mumbai',     type:'PDF', size:'2.4 MB',  uploaded:'01 Sep 2025', expiry:'01 Sep 2026', status:'EXPIRING',pages:6  },
]

// ─── Notifications ────────────────────────────────────────────────────────────
export const notifications = [
  { id:'N001', type:'CRITICAL',  title:'Exit staircase blocked',           msg:'B2 car park east wing staircase is obstructed — immediate action required.',     facility:'Phoenix Marketcity Bengaluru', time:'2 hours ago',    read:false },
  { id:'N002', type:'WARNING',   title:'Sprinkler heads blocked',          msg:'14 sprinkler heads blocked by renovation debris on 2nd floor.',                   facility:'Phoenix Marketcity Bengaluru', time:'3 hours ago',    read:false },
  { id:'N003', type:'WARNING',   title:'NOC Expiring in 55 days',          msg:'Phoenix Marketcity Pune NOC expires 14 Nov 2026. Begin renewal process.',         facility:'Phoenix Marketcity Pune',      time:'6 hours ago',    read:false },
  { id:'N004', type:'INFO',      title:'Audit completed — Citadel Indore', msg:'Annual fire audit completed with 88.1% compliance score.',                        facility:'Phoenix Citadel Indore',       time:'1 day ago',      read:true  },
  { id:'N005', type:'CRITICAL',  title:'Smoke panel on bypass',            msg:'FACP Zone 4 on bypass for 12+ days — regulatory violation.',                      facility:'Phoenix Mall of Asia',         time:'2 days ago',     read:false },
  { id:'N006', type:'WARNING',   title:'AMC expiry — Hydrant system',      msg:'Hydrant AMC expires 30 Jun 2026. Renewal vendor: ABC Fire Services.',              facility:'Phoenix Marketcity Bengaluru', time:'3 days ago',     read:true  },
  { id:'N007', type:'INFO',      title:'NOC Renewal Audit scheduled',      msg:'NOC Renewal Audit for Palladium Mumbai scheduled for 25 Jun 2026.',               facility:'Phoenix Palladium Mumbai',     time:'4 days ago',     read:true  },
  { id:'N008', type:'WARNING',   title:'NOC Expiring in 41 days',          msg:'Phoenix Mall of Asia NOC expires 01 Aug 2026. Apply for renewal now.',            facility:'Phoenix Mall of Asia',         time:'5 days ago',     read:true  },
]

// ─── Platform Stats ──────────────────────────────────────────────────────────
export const adminStats = {
  totalOrgs:10, totalFacilities:34, totalBuildings:118, totalUsers:58,
  complianceScore:84, riskScore:62, readinessScore:71,
  pendingAudits:18, upcomingAudits:10, openFindings:47, closedFindings:168, totalAudits:1024,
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

// ─── Users (100) ──────────────────────────────────────────────────────────────
export const allUsers = [
  // Platform
  { id:'U01', name:'Arjun Kapoor',      role:'admin',    email:'platformadmin@ey.com',            org:'FireShield AI',    facility:'All Facilities',              status:'ACTIVE',   dept:'Platform Administration', phone:'+91 98201 00001', joined:'01 Jan 2024' },
  { id:'U02', name:'Geeta Iyer',        role:'admin',    email:'geeta.iyer@fireshield.ai',        org:'FireShield AI',    facility:'All Facilities',              status:'ACTIVE',   dept:'Platform Administration', phone:'+91 98201 00002', joined:'15 Feb 2024' },
  // Phoenix Group
  { id:'U03', name:'Vikram Mehta',      role:'orgadmin', email:'orgadmin@phoenix.com',            org:'Phoenix Group',    facility:'All Phoenix Facilities',      status:'ACTIVE',   dept:'Safety & Compliance',    phone:'+91 98201 10001', joined:'01 Mar 2024' },
  { id:'U04', name:'Rajesh Kumar',      role:'manager',  email:'safetymanager@phoenix.com',       org:'Phoenix Group',    facility:'Phoenix Marketcity Bengaluru',status:'ACTIVE',   dept:'HSE Department',         phone:'+91 98201 10002', joined:'15 Mar 2024' },
  { id:'U05', name:'Priya Nair',        role:'auditor',  email:'auditor@phoenix.com',             org:'Phoenix Group',    facility:'Phoenix Marketcity Bengaluru',status:'ACTIVE',   dept:'Audit Division',          phone:'+91 98201 10003', joined:'01 Apr 2024' },
  { id:'U06', name:'Mohammed Irfan',    role:'auditor',  email:'m.irfan@phoenix.com',             org:'Phoenix Group',    facility:'Phoenix Mall of Asia',        status:'ACTIVE',   dept:'Audit Division',          phone:'+91 98201 10004', joined:'10 Apr 2024' },
  { id:'U07', name:'Arjun Sharma',      role:'manager',  email:'a.sharma@phoenix.com',            org:'Phoenix Group',    facility:'Phoenix Marketcity Bengaluru',status:'ACTIVE',   dept:'HSE Department',         phone:'+91 98201 10005', joined:'20 Apr 2024' },
  { id:'U08', name:'Kavitha Nair',      role:'manager',  email:'k.nair@phoenix.com',              org:'Phoenix Group',    facility:'Phoenix Mall of Asia',        status:'ACTIVE',   dept:'HSE Department',         phone:'+91 98201 10006', joined:'01 May 2024' },
  { id:'U09', name:'Meera Pillai',      role:'manager',  email:'m.pillai@phoenix.com',            org:'Phoenix Group',    facility:'Phoenix Marketcity Pune',     status:'ACTIVE',   dept:'HSE Department',         phone:'+91 98201 10007', joined:'15 May 2024' },
  { id:'U10', name:'Sanjay Reddy',      role:'manager',  email:'s.reddy@phoenix.com',             org:'Phoenix Group',    facility:'Phoenix Palladium Mumbai',    status:'ACTIVE',   dept:'HSE Department',         phone:'+91 98201 10008', joined:'01 Jun 2024' },
  { id:'U11', name:'Rohit Verma',       role:'manager',  email:'r.verma@phoenix.com',             org:'Phoenix Group',    facility:'Phoenix Citadel Indore',      status:'ACTIVE',   dept:'HSE Department',         phone:'+91 98201 10009', joined:'15 Jun 2024' },
  { id:'U12', name:'Deepa Rajan',       role:'auditor',  email:'d.rajan@phoenix.com',             org:'Phoenix Group',    facility:'Phoenix Marketcity Pune',     status:'ON_LEAVE', dept:'Audit Division',          phone:'+91 98201 10010', joined:'01 Jul 2024' },
  // Apollo
  { id:'U13', name:'Ananya Sharma',     role:'manager',  email:'a.sharma@apollohospitals.com',    org:'Apollo Hospitals', facility:'Apollo Hospital Delhi',       status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 20001', joined:'01 Mar 2024' },
  { id:'U14', name:'Ravi Kumar',        role:'auditor',  email:'r.kumar@apollohospitals.com',     org:'Apollo Hospitals', facility:'Apollo Hospital Delhi',       status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 20002', joined:'15 Mar 2024' },
  { id:'U15', name:'Ramesh Gupta',      role:'manager',  email:'r.gupta@apollohospitals.com',     org:'Apollo Hospitals', facility:'Apollo Hospital Delhi',       status:'ACTIVE',   dept:'Facilities',             phone:'+91 98201 20003', joined:'01 Apr 2024' },
  // Infosys
  { id:'U16', name:'Kiran Rao',         role:'manager',  email:'k.rao@infosys.com',               org:'Infosys Limited',  facility:'Infosys Campus Mysuru',       status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 30001', joined:'01 Mar 2024' },
  { id:'U17', name:'Suresh Pillai',     role:'auditor',  email:'s.pillai@infosys.com',            org:'Infosys Limited',  facility:'Infosys Campus Mysuru',       status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 30002', joined:'15 Mar 2024' },
  // DLF
  { id:'U18', name:'Divya Menon',       role:'auditor',  email:'d.menon@dlf.in',                  org:'DLF Limited',      facility:'DLF Cyber City',              status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 40001', joined:'01 Apr 2024' },
  { id:'U19', name:'Suresh Reddy',      role:'manager',  email:'s.reddy@dlf.in',                  org:'DLF Limited',      facility:'DLF Cyber City',              status:'INACTIVE', dept:'Safety',                 phone:'+91 98201 40002', joined:'15 Apr 2024' },
  // L&T
  { id:'U20', name:'Sanjay Mehta',      role:'manager',  email:'s.mehta@larsentoubro.com',        org:'L&T EPC',          facility:'L&T Manufacturing Chennai',   status:'ACTIVE',   dept:'HSE',                    phone:'+91 98201 50001', joined:'01 Mar 2024' },
  { id:'U21', name:'Lalitha Krishnan',  role:'auditor',  email:'l.krishnan@larsentoubro.com',     org:'L&T EPC',          facility:'L&T Manufacturing Chennai',   status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 50002', joined:'15 Mar 2024' },
  // Govt
  { id:'U22', name:'A.K. Sharma',       role:'govt',     email:'ak.sharma@ksfes.kar.gov.in',      org:'Karnataka Govt',   facility:'Karnataka Fire Services',     status:'ACTIVE',   dept:'Government',             phone:'+91 80 2294 4401', joined:'01 Jan 2024' },
  { id:'U23', name:'B. Krishnamurthy',  role:'govt',     email:'b.krishnamurthy@ksfes.kar.gov.in',org:'Karnataka Govt',   facility:'Bengaluru Urban District',    status:'ACTIVE',   dept:'Government',             phone:'+91 80 2294 4402', joined:'15 Jan 2024' },
  // Prestige
  { id:'U24', name:'Preethi Kumar',     role:'manager',  email:'p.kumar@prestigeconstructs.com',  org:'Prestige Group',   facility:'Prestige Tech Park',          status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 60001', joined:'01 Apr 2024' },
  { id:'U25', name:'Kavitha Rajan',     role:'auditor',  email:'k.rajan@prestigeconstructs.com',  org:'Prestige Group',   facility:'Prestige Tech Park',          status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 60002', joined:'15 Apr 2024' },
  // TCS
  { id:'U26', name:'Meena Iyer',        role:'auditor',  email:'m.iyer@tcs.com',                  org:'TCS Limited',      facility:'TCS Olympus Campus',          status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 70001', joined:'01 Mar 2024' },
  { id:'U27', name:'Arun Pillai',       role:'manager',  email:'a.pillai@tcs.com',                org:'TCS Limited',      facility:'TCS Olympus Campus',          status:'INACTIVE', dept:'Safety',                 phone:'+91 98201 70002', joined:'15 Mar 2024' },
  // BEL
  { id:'U28', name:'Ramesh Gupta',      role:'auditor',  email:'r.gupta@bel-india.in',            org:'BEL',              facility:'BEL Electronics Complex',     status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 80001', joined:'01 Apr 2024' },
  // Brigade
  { id:'U29', name:'Sunil Rao',         role:'manager',  email:'s.rao@brigadegroup.com',          org:'Brigade Group',    facility:'Brigade Gateway Bengaluru',   status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 90001', joined:'01 Mar 2024' },
  { id:'U30', name:'Arun Pillai',       role:'auditor',  email:'a.pillai@brigadegroup.com',       org:'Brigade Group',    facility:'Brigade Gateway Bengaluru',   status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 90002', joined:'15 Mar 2024' },
  // Adani
  { id:'U31', name:'Arjun Patel',       role:'manager',  email:'a.patel@adaniports.com',          org:'Adani Ports',      facility:'Adani Mundra Port',           status:'INACTIVE', dept:'Safety',                 phone:'+91 98201 00101', joined:'01 Apr 2024' },
  { id:'U32', name:'Geeta Singh',       role:'auditor',  email:'g.singh@adaniports.com',          org:'Adani Ports',      facility:'Adani Mundra Port',           status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 00102', joined:'15 Apr 2024' },
  // Phoenix — extended team
  { id:'U33', name:'Neha Joshi',        role:'auditor',  email:'n.joshi@phoenix.com',             org:'Phoenix Group',    facility:'Phoenix Citadel Indore',      status:'ACTIVE',   dept:'Audit Division',          phone:'+91 98201 10011', joined:'01 Aug 2024' },
  { id:'U34', name:'Suresh Iyer',       role:'manager',  email:'s.iyer@phoenix.com',              org:'Phoenix Group',    facility:'Phoenix Mall of Asia Bengaluru',status:'ACTIVE', dept:'HSE Department',         phone:'+91 98201 10012', joined:'15 Aug 2024' },
  { id:'U35', name:'Amol Patil',        role:'auditor',  email:'a.patil@phoenix.com',             org:'Phoenix Group',    facility:'Phoenix Palladium Mumbai',    status:'ACTIVE',   dept:'Audit Division',          phone:'+91 98201 10013', joined:'01 Sep 2024' },
  { id:'U36', name:'Divya Krishnan',    role:'manager',  email:'d.krishnan@phoenix.com',          org:'Phoenix Group',    facility:'Phoenix Marketcity Bengaluru',status:'ON_LEAVE', dept:'HSE Department',         phone:'+91 98201 10014', joined:'15 Sep 2024' },
  // Apollo — extended
  { id:'U37', name:'Sunita Verma',      role:'manager',  email:'s.verma@apollohospitals.com',     org:'Apollo Hospitals', facility:'Apollo Hospital Chennai',     status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 20004', joined:'01 May 2024' },
  { id:'U38', name:'Pradeep Nair',      role:'auditor',  email:'p.nair@apollohospitals.com',      org:'Apollo Hospitals', facility:'Apollo Hospital Chennai',     status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 20005', joined:'15 May 2024' },
  { id:'U39', name:'Aisha Patel',       role:'manager',  email:'a.patel@apollohospitals.com',     org:'Apollo Hospitals', facility:'Apollo Hospital Hyderabad',   status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 20006', joined:'01 Jun 2024' },
  // Infosys — extended
  { id:'U40', name:'Vikram Shankar',    role:'manager',  email:'v.shankar@infosys.com',           org:'Infosys Limited',  facility:'Infosys Campus Pune',         status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 30003', joined:'01 May 2024' },
  { id:'U41', name:'Meena Rao',         role:'auditor',  email:'m.rao@infosys.com',               org:'Infosys Limited',  facility:'Infosys Campus Pune',         status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 30004', joined:'15 May 2024' },
  { id:'U42', name:'Rahul Sharma',      role:'manager',  email:'r.sharma@infosys.com',            org:'Infosys Limited',  facility:'Infosys Campus Bengaluru',    status:'ON_LEAVE', dept:'Safety',                 phone:'+91 98201 30005', joined:'01 Jun 2024' },
  // DLF — extended
  { id:'U43', name:'Anjali Kapoor',     role:'manager',  email:'a.kapoor@dlf.in',                 org:'DLF Limited',      facility:'DLF Cyber Park Noida',        status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 40003', joined:'01 May 2024' },
  { id:'U44', name:'Nikhil Bose',       role:'auditor',  email:'n.bose@dlf.in',                   org:'DLF Limited',      facility:'DLF Cyber Park Noida',        status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 40004', joined:'15 May 2024' },
  // L&T — extended
  { id:'U45', name:'Ganesh Iyer',       role:'auditor',  email:'g.iyer@larsentoubro.com',         org:'L&T EPC',          facility:'L&T Powai Complex Mumbai',    status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 50003', joined:'01 May 2024' },
  { id:'U46', name:'Priya Krishnamurti',role:'manager',  email:'p.krishnamurti@larsentoubro.com', org:'L&T EPC',          facility:'L&T Powai Complex Mumbai',    status:'ACTIVE',   dept:'HSE',                    phone:'+91 98201 50004', joined:'15 May 2024' },
  // Prestige — extended
  { id:'U47', name:'Ranjith Kumar',     role:'manager',  email:'r.kumar@prestigeconstructs.com',  org:'Prestige Group',   facility:'Prestige Shantiniketan',      status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 60003', joined:'01 May 2024' },
  { id:'U48', name:'Shilpa Nair',       role:'auditor',  email:'s.nair@prestigeconstructs.com',   org:'Prestige Group',   facility:'Prestige Shantiniketan',      status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 60004', joined:'15 May 2024' },
  // TCS — extended
  { id:'U49', name:'Rohan Menon',       role:'manager',  email:'r.menon@tcs.com',                 org:'TCS Limited',      facility:'TCS Manyata Campus Bengaluru',status:'ACTIVE',  dept:'Safety',                 phone:'+91 98201 70003', joined:'01 May 2024' },
  { id:'U50', name:'Kavitha Pillai',    role:'auditor',  email:'k.pillai@tcs.com',                org:'TCS Limited',      facility:'TCS Manyata Campus Bengaluru',status:'ACTIVE',  dept:'Audit',                  phone:'+91 98201 70004', joined:'15 May 2024' },
  // BEL — extended
  { id:'U51', name:'Santosh Gupta',     role:'manager',  email:'s.gupta@bel-india.in',            org:'BEL',              facility:'BEL Electronics Complex',     status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 80002', joined:'01 May 2024' },
  { id:'U52', name:'Anand Rao',         role:'auditor',  email:'a.rao@bel-india.in',              org:'BEL',              facility:'BEL Electronics Complex',     status:'ON_LEAVE', dept:'Audit',                  phone:'+91 98201 80003', joined:'15 May 2024' },
  // Brigade — extended
  { id:'U53', name:'Deepak Nair',       role:'manager',  email:'d.nair@brigadegroup.com',         org:'Brigade Group',    facility:'Brigade Metropolis Bengaluru',status:'ACTIVE',   dept:'Safety',                 phone:'+91 98201 90003', joined:'01 May 2024' },
  { id:'U54', name:'Savitha Reddy',     role:'auditor',  email:'s.reddy@brigadegroup.com',        org:'Brigade Group',    facility:'Brigade Metropolis Bengaluru',status:'ACTIVE',   dept:'Audit',                  phone:'+91 98201 90004', joined:'15 May 2024' },
  // Govt — extended
  { id:'U55', name:'C. Ramamurthy',     role:'govt',     email:'c.ramamurthy@ksfes.kar.gov.in',   org:'Karnataka Govt',   facility:'South Bengaluru Division',    status:'ACTIVE',   dept:'Government',             phone:'+91 80 2294 4403', joined:'01 Feb 2024' },
  { id:'U56', name:'P. Venkatesh',      role:'govt',     email:'p.venkatesh@mcgm.gov.in',         org:'Maharashtra Govt', facility:'Mumbai Fire Brigade',         status:'ACTIVE',   dept:'Government',             phone:'+91 22 2308 4500', joined:'01 Jan 2024' },
  // FireShield AI internal
  { id:'U57', name:'Shilpa Agarwal',    role:'admin',    email:'shilpa.agarwal@fireshield.ai',    org:'FireShield AI',    facility:'All Facilities',              status:'ACTIVE',   dept:'Customer Success',       phone:'+91 98201 00003', joined:'01 Mar 2024' },
  { id:'U58', name:'Nitin Jain',        role:'admin',    email:'nitin.jain@fireshield.ai',        org:'FireShield AI',    facility:'All Facilities',              status:'ACTIVE',   dept:'Engineering',            phone:'+91 98201 00004', joined:'15 Mar 2024' },
]

// ─── NOC Applications ────────────────────────────────────────────────────────
export const nocApplications = [
  { id:'NOC001', appNo:'FSA/KA/NOC/2026/00412', facility:'Phoenix Marketcity Bengaluru', org:'Phoenix Group',   type:'Renewal',  submitted:'27 Feb 2026', status:'NOC Issued',          nocNo:'KSFES/NOC/2026/0412', validity:'27 Mar 2027', authority:'KSFES Bengaluru',    inspector:'Sub-Inspector T. Raju'    },
  { id:'NOC002', appNo:'FSA/MH/NOC/2026/01841', facility:'Phoenix Palladium Mumbai',     org:'Phoenix Group',   type:'Renewal',  submitted:'10 Jun 2026', status:'Under Review',        nocNo:null,                  validity:null,           authority:'MBFS Mumbai',         inspector:'Assistant Director S. More'},
  { id:'NOC003', appNo:'FSA/KA/NOC/2026/00519', facility:'Phoenix Mall of Asia Bengaluru',org:'Phoenix Group',  type:'Renewal',  submitted:'18 Jun 2026', status:'Deficiency Raised',   nocNo:null,                  validity:null,           authority:'KSFES Bengaluru',     inspector:'Sub-Inspector T. Raju'    },
  { id:'NOC004', appNo:'FSA/MP/NOC/2025/00782', facility:'Phoenix Citadel Indore',       org:'Phoenix Group',   type:'Renewal',  submitted:'15 Nov 2025', status:'NOC Issued',          nocNo:'MPFRS/NOC/2025/0782', validity:'20 Dec 2026',  authority:'MP Fire & Emergency',  inspector:'SI Rajesh Patel'          },
  { id:'NOC005', appNo:'FSA/MH/NOC/2025/02201', facility:'Phoenix Marketcity Pune',      org:'Phoenix Group',   type:'Renewal',  submitted:'20 Sep 2025', status:'NOC Issued',          nocNo:'MBFS/NOC/2025/2201',  validity:'14 Nov 2026',  authority:'MBFS Pune',           inspector:'SI Anita Patil'           },
  { id:'NOC006', appNo:'FSA/DL/NOC/2025/00931', facility:'Apollo Hospital Delhi',        org:'Apollo Hospitals',type:'Renewal',  submitted:'15 Aug 2025', status:'NOC Issued',          nocNo:'DFSCD/NOC/2025/0931', validity:'30 Sep 2026',  authority:'DFS Delhi',           inspector:'AD R.P. Singh'            },
  { id:'NOC007', appNo:'FSA/KA/NOC/2026/00611', facility:'Prestige Tech Park Bengaluru', org:'Prestige Group',  type:'Renewal',  submitted:'05 Jun 2026', status:'Inspection Scheduled',nocNo:null,                  validity:null,           authority:'KSFES Bengaluru',     inspector:'SI P. Nagaraj'            },
]

// ─── Recommendations (AI-generated) ──────────────────────────────────────────
export const aiRecommendations = [
  { id:'R001', priority:'CRITICAL', title:'Install missing MCP at Chemical Store — L&T Chennai',          facility:'L&T Manufacturing Chennai',    module:'Detection',    std:'NBC 5.2.3',  effort:'Low',    cost:'₹6,500',   impact:9, deadline:'15 Jun 2026' },
  { id:'R002', priority:'HIGH',     title:'Clear sprinkler blockage — Phoenix Marketcity Bengaluru 2F',   facility:'Phoenix Marketcity Bengaluru', module:'Suppression',  std:'IS 15105',   effort:'Medium', cost:'₹28,000',  impact:8, deadline:'17 Jun 2026' },
  { id:'R003', priority:'HIGH',     title:'Un-chain exit door — Palladium Mumbai Food Court',              facility:'Phoenix Palladium Mumbai',     module:'Egress',       std:'NBC 4.4.3',  effort:'Low',    cost:'₹0',       impact:9, deadline:'10 Jun 2026' },
  { id:'R004', priority:'HIGH',     title:'Renew Hydrant AMC — Phoenix Marketcity Bengaluru',             facility:'Phoenix Marketcity Bengaluru', module:'Hydrant',      std:'IS 3844',    effort:'Low',    cost:'₹38,000',  impact:7, deadline:'25 Jun 2026' },
  { id:'R005', priority:'MEDIUM',   title:'Replace expired Electrical Safety Certificate — Phoenix BGM',  facility:'Phoenix Marketcity Bengaluru', module:'Compliance',   std:'NBC 1.4',    effort:'Medium', cost:'₹12,000',  impact:6, deadline:'30 Jun 2026' },
  { id:'R006', priority:'MEDIUM',   title:'Upgrade emergency lighting backup to 3hr — Apollo Delhi MICU', facility:'Apollo Hospital Delhi',        module:'E-Lighting',   std:'NBC 4.9.1',  effort:'High',   cost:'₹45,000',  impact:7, deadline:'22 Jun 2026' },
  { id:'R007', priority:'HIGH',     title:'Repair pressurisation fan motor — DLF Cyber City',             facility:'DLF Cyber City Gurugram',     module:'Pressurisation',std:'NBC 5.7',   effort:'High',   cost:'₹35,000',  impact:8, deadline:'22 May 2026' },
  { id:'R008', priority:'LOW',      title:'Repaint faded exit signage — Phoenix Citadel 2F Zone C',       facility:'Phoenix Citadel Indore',       module:'Signage',      std:'NBC 4.8',    effort:'Low',    cost:'₹3,500',   impact:4, deadline:'30 Jun 2026' },
]

// ─── Reports ──────────────────────────────────────────────────────────────────
export const mockReports = [
  { id:'REP001', title:'Phoenix Marketcity Bengaluru — Fire Safety Audit Report', type:'Audit',      facility:'Phoenix Marketcity Bengaluru', date:'12 Jun 2026', score:78.4, pages:42, status:'DRAFT',     size:'3.2 MB' },
  { id:'REP002', title:'Phoenix Citadel Indore — Annual Audit Summary',           type:'Audit',      facility:'Phoenix Citadel Indore',       date:'01 Jun 2026', score:88.1, pages:38, status:'PUBLISHED',  size:'2.8 MB' },
  { id:'REP003', title:'Apollo Hospital Delhi — Compliance Clearance Report',     type:'Compliance', facility:'Apollo Hospital Delhi',         date:'08 Jun 2026', score:91.2, pages:54, status:'PUBLISHED',  size:'4.1 MB' },
  { id:'REP004', title:'Phoenix Group — Portfolio Risk Summary Q2 2026',          type:'Portfolio',  facility:'All Phoenix Facilities',        date:'31 May 2026', score:82.0, pages:28, status:'PUBLISHED',  size:'2.1 MB' },
  { id:'REP005', title:'L&T Manufacturing Chennai — Critical Findings Report',    type:'Findings',   facility:'L&T Manufacturing Chennai',    date:'10 May 2026', score:74.6, pages:24, status:'PUBLISHED',  size:'1.9 MB' },
  { id:'REP006', title:'DLF Cyber City Gurugram — Quarterly Inspection',          type:'Audit',      facility:'DLF Cyber City Gurugram',      date:'15 May 2026', score:61.2, pages:36, status:'PUBLISHED',  size:'2.6 MB' },
  { id:'REP007', title:'Platform Analytics — May 2026 Summary',                   type:'Analytics',  facility:'All Facilities',               date:'31 May 2026', score:84.0, pages:18, status:'PUBLISHED',  size:'1.4 MB' },
  { id:'REP008', title:'Phoenix Mall of Asia — Pre-NOC Renewal Audit',            type:'NOC',        facility:'Phoenix Mall of Asia Bengaluru',date:'14 Jun 2026', score:79.3, pages:44, status:'DRAFT',     size:'3.5 MB' },
]

// ─── Govt Dashboard data ──────────────────────────────────────────────────────
export const govtStats = {
  jurisdiction:'Bengaluru Urban',
  totalBuildings:1284,
  nocPending:38,
  nocIssued:842,
  inspectionsThisMonth:24,
  overdueCertificates:67,
  criticalFindings:12,
  complianceRate:71,
  pendingNOCs:[
    { appNo:'FSA/KA/NOC/2026/00519', facility:'Phoenix Mall of Asia',         org:'Phoenix Group',    submitted:'18 Jun 2026', status:'Deficiency Raised',    days:3  },
    { appNo:'FSA/KA/NOC/2026/00611', facility:'Prestige Tech Park',            org:'Prestige Group',   submitted:'05 Jun 2026', status:'Inspection Scheduled', days:16 },
    { appNo:'FSA/KA/NOC/2026/00623', facility:'RMZ Infinity Tech Park',        org:'RMZ Corp',         submitted:'12 Jun 2026', status:'Under Review',         days:9  },
    { appNo:'FSA/KA/NOC/2026/00631', facility:'Total Mall Sarjapur',           org:'Total Mall Pvt',   submitted:'14 Jun 2026', status:'Submitted',            days:7  },
    { appNo:'FSA/KA/NOC/2026/00635', facility:'World Trade Center Bengaluru',  org:'WTC India',        submitted:'16 Jun 2026', status:'Submitted',            days:5  },
    { appNo:'FSA/KA/NOC/2026/00638', facility:'Mantri Square Mall',            org:'Mantri Developers',submitted:'18 Jun 2026', status:'Submitted',            days:3  },
  ],
  criticalBuildingFindings:[
    { building:'Phoenix Mall of Asia',    finding:'Smoke panel bypass active 12+ days',  severity:'CRITICAL', raised:'07 Jun 2026' },
    { building:'Mantri Square Mall',      finding:'Exit staircase sealed — 4F car park', severity:'CRITICAL', raised:'10 Jun 2026' },
    { building:'Sigma Tech Park',         finding:'Sprinkler dry — entire 8F floor',      severity:'CRITICAL', raised:'12 Jun 2026' },
    { building:'Forum Mall Whitefield',   finding:'DG room fire suppression offline',     severity:'HIGH',     raised:'14 Jun 2026' },
    { building:'Diamond District',        finding:'Hydrant NRV jammed — B2 pump room',   severity:'HIGH',     raised:'15 Jun 2026' },
  ],
}
