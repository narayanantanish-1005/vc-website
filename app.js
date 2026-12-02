/* ==========================================================================
   DREAM ONE — Frontend Application Logic & Structured Tamil Nadu Mock Data
   Unified with the "example" folder experience:
     • Fixed COMESTRUE Sidebar + Scroll-Spy + Ambient Video Crossfade
     • Module 1: DREAM ONE PROPERTIES (Buy Verified Plots, Legal Modal, Sell Form)
     • Module 2: DREAM ONE FINANCE (EMI Calculator, Plans, 4 Banks, DigiLocker Drawer)
     • Module 3: DREAM ONE BUILD (Verified Builders, History/Ongoing Modal, Quote Calc)
     • Engineer Bridge, Sudar AI Co-Pilot, 20 Reasons & Member Profile Sync
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. STRUCTURED MOCK DATA (Easy to Edit at Top of File)
   ========================================================================== */

const MOCK_PLOTS = [
  {
    id: 'PLT-OMR-101',
    title: 'Dakshin Enclave — Corner Villa Plot',
    corridor: 'OMR - Kelambakkam',
    subLocation: 'Off Rajiv Gandhi Salai, near Siruseri SIPCOT Gate 2',
    sro: 'Thiruporur SRO',
    surveyNo: 'S.No. 214/3B2',
    areaSqFt: 1500,
    pricePerSqFt: 3850,
    totalPrice: 5775000,
    approvalType: 'DTCP Approved',
    facing: 'North-East Corner',
    roadWidth: '40 ft & 30 ft Blacktop',
    visualVariant: 'corner-avenue',
    legalReport: {
      pattaDetails: 'Patta No. 4892 • Tamil Nilam e-Services Title Verified',
      ecDetails: '13-Year Nil Encumbrance (2013–2026) • TNREGINET #EC-948210',
      approvalNumber: 'DTCP/TN/CLP/0184/2025',
      fmbStatus: 'FMB Sub-Division 214/3B2 • 0.0% Boundary Stone Variance',
      groundwater: 'Sweet potable water at 35 ft depth',
      auditDate: 'Verified Nov 2026 by DREAM ONE Legal Desk'
    }
  },
  {
    id: 'PLT-POR-102',
    title: 'Pallava Gardens — Prime Metro Corridor Plot',
    corridor: 'Porur',
    subLocation: 'Mugalivakkam – Porur Link Road, 1.4 km from Metro Phase-II',
    sro: 'Kundrathur SRO',
    surveyNo: 'S.No. 88/1A4',
    areaSqFt: 1850,
    pricePerSqFt: 6800,
    totalPrice: 12580000,
    approvalType: 'CMDA Approved',
    facing: 'East Facing',
    roadWidth: '33 ft CMDA Gifted Road',
    visualVariant: 'metro-grid',
    legalReport: {
      pattaDetails: 'Town Survey T.S. Patta No. 1194 • Individual Name Mutated',
      ecDetails: '13-Year Clear EC (2013–2026) • Zero Lien / Mortgage',
      approvalNumber: 'CMDA/PPD/LO-062/2025',
      fmbStatus: 'Town Survey FMB Sketch Matched with Compound Demarcation',
      groundwater: 'Metro water pipeline + 40 ft borewell table',
      auditDate: 'Verified Nov 2026 by DREAM ONE Legal Desk'
    }
  },
  {
    id: 'PLT-TAM-103',
    title: 'Vasantham Avenue — Residential Villa Plot',
    corridor: 'Tambaram',
    subLocation: 'Mannivakkam – West Tambaram Belt, 8 mins to Kilambakkam Terminus',
    sro: 'Tambaram SRO',
    surveyNo: 'S.No. 319/2C',
    areaSqFt: 1200,
    pricePerSqFt: 3900,
    totalPrice: 4680000,
    approvalType: 'CMDA Approved',
    facing: 'North Facing',
    roadWidth: '30 ft Blacktop + Storm Drain',
    visualVariant: 'park-facing',
    legalReport: {
      pattaDetails: 'Patta No. 7320 • Direct Individual Patta Verified Online',
      ecDetails: '13-Year Nil Encumbrance • TNREGINET #EC-773109',
      approvalNumber: 'CMDA/PPD/LO-119/2024',
      fmbStatus: 'FMB Linear Dimensions 30ft × 40ft Physically Pegged',
      groundwater: 'Potable water at 30 ft • Elevated flood-safe zone',
      auditDate: 'Verified Oct 2026 by DREAM ONE Legal Desk'
    }
  },
  {
    id: 'PLT-AVA-104',
    title: 'Greenfield Nagar — Compact Starter Plot',
    corridor: 'Avadi',
    subLocation: 'Pattabiram – Avadi Outer Ring Road, near Tidel Park Avadi',
    sro: 'Avadi SRO',
    surveyNo: 'S.No. 142/5A',
    areaSqFt: 1000,
    pricePerSqFt: 2650,
    totalPrice: 2650000,
    approvalType: 'CMDA Approved',
    facing: 'East Facing',
    roadWidth: '30 ft Concrete Layout Road',
    visualVariant: 'compact-east',
    legalReport: {
      pattaDetails: 'Patta No. 3105 • Avadi Taluk e-Chitta Cross-Checked',
      ecDetails: '13-Year Clear EC (2013–2026) • Verified at Avadi SRO',
      approvalNumber: 'CMDA/PPD/LO-031/2025',
      fmbStatus: 'FMB 25ft × 40ft Exact Match with Survey Stones',
      groundwater: 'Abundant groundwater at 28 ft',
      auditDate: 'Verified Nov 2026 by DREAM ONE Legal Desk'
    }
  },
  {
    id: 'PLT-SRI-105',
    title: 'Chola Horizon Township — Highway Belt Plot',
    corridor: 'Sriperumbudur',
    subLocation: 'NH-48 Chennai–Bengaluru Highway, near Greenfield Airport Zone',
    sro: 'Sriperumbudur SRO',
    surveyNo: 'S.No. 506/1B',
    areaSqFt: 1100,
    pricePerSqFt: 1950,
    totalPrice: 2145000,
    approvalType: 'DTCP Approved',
    facing: 'North Facing',
    roadWidth: '33 ft Tar Road with Streetlights',
    visualVariant: 'township-wide',
    legalReport: {
      pattaDetails: 'Patta No. 6418 • Kancheepuram Revenue Portal Verified',
      ecDetails: '13-Year Nil Encumbrance • TNREGINET #EC-552014',
      approvalNumber: 'DTCP/TN/KPM/0249/2025',
      fmbStatus: 'FMB Sub-Division Sketch & Layout Park OSR Verified',
      groundwater: 'Sweet water at 32 ft • Gated arch security',
      auditDate: 'Verified Dec 2026 by DREAM ONE Legal Desk'
    }
  },
  {
    id: 'PLT-OMR-106',
    title: 'Bayview Serenity — Executive Duplex Plot',
    corridor: 'OMR - Kelambakkam',
    subLocation: 'Thaiyur – Kelambakkam Bypass, 5 mins from Chettinad Health City',
    sro: 'Thiruporur SRO',
    surveyNo: 'S.No. 412/7A1',
    areaSqFt: 2400,
    pricePerSqFt: 3650,
    totalPrice: 8760000,
    approvalType: 'DTCP Approved',
    facing: 'South-East Corner',
    roadWidth: '40 ft Main Avenue Road',
    visualVariant: 'corner-avenue',
    legalReport: {
      pattaDetails: 'Patta No. 9211 • Computerized Chitta & Adangal Verified',
      ecDetails: '13-Year Clear EC (2013–2026) • Parent Deed 32-Yr Chain Audited',
      approvalNumber: 'DTCP/TN/CLP/0098/2025',
      fmbStatus: '40ft × 60ft FMB Diagonal & Perimeter DGPS Certified',
      groundwater: 'Lush coconut-grove belt • Water at 26 ft',
      auditDate: 'Verified Nov 2026 by DREAM ONE Legal Desk'
    }
  },
  {
    id: 'PLT-TAM-107',
    title: 'Madhuram Residency — GST Corridor Villa Plot',
    corridor: 'Tambaram',
    subLocation: 'Vandalur – Kelambakkam Road, 3 km from Tambaram Eastern Bypass',
    sro: 'Guduvancheri SRO',
    surveyNo: 'S.No. 175/4D',
    areaSqFt: 1650,
    pricePerSqFt: 4300,
    totalPrice: 7095000,
    approvalType: 'CMDA Approved',
    facing: 'West Facing',
    roadWidth: '30 ft Blacktop + Avenue Trees',
    visualVariant: 'park-facing',
    legalReport: {
      pattaDetails: 'Patta No. 5542 • Chengalpattu Taluk Revenue Verified',
      ecDetails: '13-Year Nil Encumbrance • TNREGINET #EC-881204',
      approvalNumber: 'CMDA/PPD/LO-144/2025',
      fmbStatus: 'FMB Sub-Division 175/4D • Physical Stones Installed',
      groundwater: 'Potable water at 30 ft • Ready for immediate construction',
      auditDate: 'Verified Nov 2026 by DREAM ONE Legal Desk'
    }
  },
  {
    id: 'PLT-AVA-108',
    title: 'Thirumagal Enclave — Family Villa Plot',
    corridor: 'Avadi',
    subLocation: 'Thiruninravur – Avadi Main Road, 900m from Suburban Railway Station',
    sro: 'Avadi SRO',
    surveyNo: 'S.No. 94/2B',
    areaSqFt: 1400,
    pricePerSqFt: 2950,
    totalPrice: 4130000,
    approvalType: 'CMDA Approved',
    facing: 'North-East',
    roadWidth: '30 ft Blacktop Road',
    visualVariant: 'metro-grid',
    legalReport: {
      pattaDetails: 'Patta No. 2890 • Individual Patta Ready for Instant Transfer',
      ecDetails: '13-Year Clear EC (2013–2026) • Verified Online',
      approvalNumber: 'CMDA/PPD/LO-077/2025',
      fmbStatus: '35ft × 40ft FMB Sketch Matched 100%',
      groundwater: 'Sweet water at 25 ft • Surrounded by occupied houses',
      auditDate: 'Verified Dec 2026 by DREAM ONE Legal Desk'
    }
  }
];

const MOCK_BANKS = [
  {
    id: 'sbi',
    shortCode: 'SBI',
    name: 'SBI (State Bank of India)',
    startingRate: 7.25,
    maxLtv: 80,
    processingFee: 'Processing Fee: 0.35% + GST',
    uspHighlight: 'Starting 7.25% p.a.',
    featured: false,
    requiredDocs: [
      'Aadhaar/PAN via DigiLocker',
      '6-month Bank Statement',
      'Income Proof / ITR',
      'CMDA/DTCP Approved Plan',
      'EC & Patta'
    ]
  },
  {
    id: 'bob',
    shortCode: 'BoB',
    name: 'Bank of Baroda',
    startingRate: 7.20,
    maxLtv: 80,
    processingFee: 'Zero processing fee offer',
    uspHighlight: 'Zero Processing Fee • 7.20%',
    featured: true,
    requiredDocs: [
      'Aadhaar/PAN via DigiLocker',
      '6-month Bank Statement',
      'Income Proof / ITR',
      'CMDA/DTCP Approved Plan',
      'EC & Patta'
    ]
  },
  {
    id: 'hdfc',
    shortCode: 'HDFC',
    name: 'HDFC Bank',
    startingRate: 8.15,
    maxLtv: 80,
    processingFee: 'Fast digital sanction (72-Hr Desk)',
    uspHighlight: 'Fast Digital Sanction',
    featured: false,
    requiredDocs: [
      'Aadhaar/PAN via DigiLocker',
      '6-month Bank Statement',
      'Income Proof / ITR',
      'CMDA/DTCP Approved Plan',
      'EC & Patta'
    ]
  },
  {
    id: 'icici',
    shortCode: 'ICICI',
    name: 'ICICI Bank',
    startingRate: 8.50,
    maxLtv: 75,
    processingFee: 'Flexible construction stage disbursement',
    uspHighlight: 'Flexible Stage Disbursement',
    featured: false,
    requiredDocs: [
      'Aadhaar/PAN via DigiLocker',
      '6-month Bank Statement',
      'Income Proof / ITR',
      'CMDA/DTCP Approved Plan',
      'EC & Patta'
    ]
  }
];

const PACKAGE_RATES = {
  1950: { label: 'Basic Package (₹1,950/sq.ft)', rate: 1950 },
  2250: { label: 'Standard Package (₹2,250/sq.ft)', rate: 2250 },
  2650: { label: 'Premium Package (₹2,650/sq.ft)', rate: 2650 }
};

const MOCK_BUILDERS = [
  {
    id: 'BLD-TN-01',
    monogram: 'SC',
    companyName: 'SuryaKovil Civil & Turnkey Homes',
    experienceYears: 18,
    reraId: 'TNRERA/BLD/0412/2026',
    rating: 4.9,
    reviewCount: 142,
    projectsCompleted: 96,
    activeSitesCount: 14,
    startingRate: 1950,
    packagesOffered: [1950, 2250, 2650],
    locationsServed: ['OMR - Kelambakkam', 'Tambaram', 'Porur'],
    pastHistory: [
      { title: 'Anugraha Courtyard Duplex Villa', location: 'Kelambakkam, OMR', handoverYear: 2025, plotSizeSqFt: 1800, builtUpSqFt: 2450, deliveryStatus: 'Delivered 9 Days Early' },
      { title: 'Sri Sai Nivas G+1 Residence', location: 'East Tambaram, Chennai', handoverYear: 2025, plotSizeSqFt: 1200, builtUpSqFt: 1920, deliveryStatus: '100% On-Time Delivery' },
      { title: 'Kaveri Crest Contemporary Villa', location: 'Mugalivakkam, Porur', handoverYear: 2024, plotSizeSqFt: 1500, builtUpSqFt: 2300, deliveryStatus: '100% On-Time Delivery' },
      { title: 'Sundaram Twin-Home Residence', location: 'Medavakkam, South Chennai', handoverYear: 2023, plotSizeSqFt: 2400, builtUpSqFt: 3400, deliveryStatus: 'Delivered On Schedule' }
    ],
    ongoingSites: [
      { siteName: 'Site #SK-14 • Raghavan G+1 Duplex', location: 'Siruseri – Kelambakkam, OMR', stage: 'First Floor Roof Slab Reinforcement & Concreting', progressPct: 68, trackingNote: 'Updated Today • 12 Photos & 4K Site Walkthrough' },
      { siteName: 'Site #SK-19 • Meenakshi Vastu Villa', location: 'Mannivakkam, Tambaram', stage: 'Interior Plastering & Concealed Electrical Conduit', progressPct: 79, trackingNote: 'Updated Today • Moisture & Cube Test Passed' }
    ],
    upcomingProjects: [
      { projectName: 'SuryaKovil Palm Enclave (18 Custom Villas)', location: 'Thaiyur, OMR - Kelambakkam', config: '3 & 4 BHK Individual Turnkey Villas (1,650 – 2,400 sq.ft)', launchDate: 'Expected Launch: February 2027' },
      { projectName: 'SuryaKovil Heritage Row', location: 'Selaiyur, Tambaram', config: 'Boutique 8-Plot Gated Villa Cluster', launchDate: 'Expected Launch: May 2027' }
    ]
  },
  {
    id: 'BLD-TN-02',
    monogram: 'PA',
    companyName: 'Pallava Arch & Structural Builders',
    experienceYears: 15,
    reraId: 'TNRERA/BLD/0289/2026',
    rating: 4.8,
    reviewCount: 109,
    projectsCompleted: 74,
    activeSitesCount: 11,
    startingRate: 2250,
    packagesOffered: [2250, 2650],
    locationsServed: ['Porur', 'Avadi', 'Sriperumbudur'],
    pastHistory: [
      { title: 'Lakshmi Narayana G+2 Triplex', location: 'Porur Trunk Road, Chennai', handoverYear: 2026, plotSizeSqFt: 1850, builtUpSqFt: 3650, deliveryStatus: 'Delivered 6 Days Early' },
      { title: 'Vigneshwara Modern Courtyard Home', location: 'Kundrathur – Porur Belt', handoverYear: 2025, plotSizeSqFt: 1500, builtUpSqFt: 2150, deliveryStatus: '100% On-Time Delivery' },
      { title: 'Aishwaryam Corner Villa', location: 'Pattabiram, Avadi', handoverYear: 2024, plotSizeSqFt: 1400, builtUpSqFt: 1980, deliveryStatus: '100% On-Time Delivery' }
    ],
    ongoingSites: [
      { siteName: 'Site #PA-08 • Natarajan Smart Villa', location: 'Mugalivakkam, Porur', stage: 'Kajaria Large-Slab Flooring & Teak Joinery', progressPct: 86, trackingNote: 'Updated Today • Daily Video Feed Verified' },
      { siteName: 'Site #PA-12 • Aravind G+1 Residence', location: 'Sriperumbudur NH-48 Township', stage: 'Plinth Beam & Anti-Termite Soil Treatment', progressPct: 28, trackingNote: 'Updated Today • Engineer Geo-Tagged Photos Live' }
    ],
    upcomingProjects: [
      { projectName: 'Pallava Westwinds Signature Villas', location: 'Iyyappanthangal, Porur', config: 'Luxury 4 BHK Smart Villas with Lift Provision', launchDate: 'Expected Launch: March 2027' }
    ]
  },
  {
    id: 'BLD-TN-03',
    monogram: 'CE',
    companyName: 'Chola Infra & Residential Craft',
    experienceYears: 12,
    reraId: 'TNRERA/BLD/0534/2026',
    rating: 4.7,
    reviewCount: 84,
    projectsCompleted: 58,
    activeSitesCount: 9,
    startingRate: 1950,
    packagesOffered: [1950, 2250],
    locationsServed: ['Avadi', 'Sriperumbudur', 'Tambaram'],
    pastHistory: [
      { title: 'Marutham Compact G+1 Home', location: 'Thiruninravur, Avadi', handoverYear: 2025, plotSizeSqFt: 1000, builtUpSqFt: 1550, deliveryStatus: '100% On-Time Delivery' },
      { title: 'Subiksha Garden Villa', location: 'Oragadam – Sriperumbudur', handoverYear: 2025, plotSizeSqFt: 1200, builtUpSqFt: 1680, deliveryStatus: 'Delivered 12 Days Early' },
      { title: 'Balaji Enclave Independent House', location: 'Vandalur, Tambaram', handoverYear: 2024, plotSizeSqFt: 1350, builtUpSqFt: 1800, deliveryStatus: '100% On-Time Delivery' }
    ],
    ongoingSites: [
      { siteName: 'Site #CI-04 • Karthik Starter Villa', location: 'Avadi Outer Ring Road', stage: 'Ground Floor Brickwork & Lintel Casting', progressPct: 46, trackingNote: 'Updated Today • 9 Site Photos Logged' },
      { siteName: 'Site #CI-09 • Senthamizh Duplex', location: 'Sriperumbudur SIPCOT Belt', stage: 'Exterior Weatherproof Primer & Elevation', progressPct: 91, trackingNote: 'Updated Today • Final Snag Audit Scheduled' }
    ],
    upcomingProjects: [
      { projectName: 'Chola Green Meadows Layout + Villas', location: 'Sunguvarchatram, Sriperumbudur', config: 'DTCP Approved Plot + 2/3 BHK Villa Combo', launchDate: 'Expected Launch: January 2027' }
    ]
  },
  {
    id: 'BLD-TN-04',
    monogram: 'AA',
    companyName: 'Aadhavan Atelier & Luxury Turnkey',
    experienceYears: 21,
    reraId: 'TNRERA/BLD/0118/2026',
    rating: 4.9,
    reviewCount: 168,
    projectsCompleted: 118,
    activeSitesCount: 16,
    startingRate: 2650,
    packagesOffered: [2650],
    locationsServed: ['OMR - Kelambakkam', 'Porur'],
    pastHistory: [
      { title: 'The Chettinad Minimalist Pavilion', location: 'Kazhipattur, OMR', handoverYear: 2026, plotSizeSqFt: 2400, builtUpSqFt: 3900, deliveryStatus: 'Delivered 8 Days Early' },
      { title: 'Pranav Sky-Court Villa', location: 'Ramapuram – Porur, Chennai', handoverYear: 2025, plotSizeSqFt: 2000, builtUpSqFt: 3350, deliveryStatus: '100% On-Time Delivery' },
      { title: 'Nila Courtyard Residence', location: 'Kelambakkam – ECR Link', handoverYear: 2024, plotSizeSqFt: 2600, builtUpSqFt: 4100, deliveryStatus: '100% On-Time Delivery' }
    ],
    ongoingSites: [
      { siteName: 'Site #AA-21 • Dr. Krishnan Courtyard Villa', location: 'Thaiyur, OMR - Kelambakkam', stage: 'Italian Marble Laying, Skylight Glazing & Solar Setup', progressPct: 83, trackingNote: 'Updated Today • 360° Interior Camera Walk Live' },
      { siteName: 'Site #AA-25 • Anand Biophilic Residence', location: 'Porur Gardens, West Chennai', stage: 'Second Floor Column & Double-Height Slab Shuttering', progressPct: 54, trackingNote: 'Updated Today • Structural Consultant Signed Off' }
    ],
    upcomingProjects: [
      { projectName: 'Aadhavan Botanica — 12 Net-Zero Solar Villas', location: 'Kovalam – Kelambakkam High Road', config: '4 BHK Net-Zero Luxury Villas with Plunge Pool', launchDate: 'Expected Launch: April 2027' }
    ]
  },
  {
    id: 'BLD-TN-05',
    monogram: 'VN',
    companyName: 'Vaigai Nirman Residential Engineers',
    experienceYears: 14,
    reraId: 'TNRERA/BLD/0376/2026',
    rating: 4.8,
    reviewCount: 93,
    projectsCompleted: 69,
    activeSitesCount: 10,
    startingRate: 1950,
    packagesOffered: [1950, 2250, 2650],
    locationsServed: ['Tambaram', 'OMR - Kelambakkam', 'Sriperumbudur'],
    pastHistory: [
      { title: 'Ponni Twin Duplex Villa', location: 'Guduvancheri – Tambaram South', handoverYear: 2025, plotSizeSqFt: 1650, builtUpSqFt: 2400, deliveryStatus: '100% On-Time Delivery' },
      { title: 'Gokulam Independent G+1 House', location: 'Padur, OMR - Kelambakkam', handoverYear: 2024, plotSizeSqFt: 1500, builtUpSqFt: 2100, deliveryStatus: 'Delivered 5 Days Early' },
      { title: 'Sakthi Illam Family Residence', location: 'Mannivakkam, Tambaram', handoverYear: 2024, plotSizeSqFt: 1200, builtUpSqFt: 1750, deliveryStatus: '100% On-Time Delivery' }
    ],
    ongoingSites: [
      { siteName: 'Site #VN-07 • Bharathi G+1 Residence', location: 'West Tambaram, Chennai', stage: 'First Floor Brickwork & UPVC Window Frame Fixing', progressPct: 62, trackingNote: 'Updated Today • Daily Photo Log Verified' }
    ],
    upcomingProjects: [
      { projectName: 'Vaigai Blossom — GST Corridor Gated Layout', location: 'Urapakkam – Tambaram Belt', config: 'CMDA Plots with Pre-Approved Villa Blueprints', launchDate: 'Expected Launch: February 2027' }
    ]
  },
  {
    id: 'BLD-TN-06',
    monogram: 'MK',
    companyName: 'Madras Kattidam & Smart Homes',
    experienceYears: 11,
    reraId: 'TNRERA/BLD/0605/2026',
    rating: 4.8,
    reviewCount: 77,
    projectsCompleted: 52,
    activeSitesCount: 8,
    startingRate: 2250,
    packagesOffered: [2250, 2650],
    locationsServed: ['Avadi', 'Porur', 'Tambaram'],
    pastHistory: [
      { title: 'Mullai Contemporary Duplex', location: 'Ambattur – Avadi Corridor', handoverYear: 2026, plotSizeSqFt: 1400, builtUpSqFt: 2150, deliveryStatus: 'Delivered 7 Days Early' },
      { title: 'Harini Vastu Residence', location: 'Chromepet – Tambaram', handoverYear: 2025, plotSizeSqFt: 1500, builtUpSqFt: 2280, deliveryStatus: '100% On-Time Delivery' },
      { title: 'Srinivasam Urban Villa', location: 'Valasaravakkam – Porur', handoverYear: 2024, plotSizeSqFt: 1600, builtUpSqFt: 2500, deliveryStatus: '100% On-Time Delivery' }
    ],
    ongoingSites: [
      { siteName: 'Site #MK-11 • Dinesh G+2 Family Home', location: 'Avadi Main Road', stage: 'Sanitary CP Fittings, Modular Kitchen & Painting', progressPct: 88, trackingNote: 'Updated Today • Live Video Walkthrough Shared' }
    ],
    upcomingProjects: [
      { projectName: 'Madras Kattidam Metro Enclave', location: 'Poonamallee – Porur Metro Corridor', config: '10 Custom Smart Duplex Homes', launchDate: 'Expected Launch: March 2027' }
    ]
  }
];

/* Signature 20 Reasons from example/htmlpages/intro.html */
const TWENTY_REASONS = [
  { num: '01', title: 'Direct Engineer Bridge', desc: 'Direct live connection with verified Tamil Nadu structural & civil engineers at any time.' },
  { num: '02', title: 'Interactive 3D Home Views', desc: 'Visualize your custom Vastu & modern home in photorealistic 3D before construction starts.' },
  { num: '03', title: 'Live Jobsite Tracking', desc: 'Real-time "Today at the Jobsite" geo-tagged photos, drone video feeds, and work logs.' },
  { num: '04', title: 'Stage Payment PDF Updates', desc: 'Transparent milestone escrow releases tied strictly to certified physical completion.' },
  { num: '05', title: 'Sudar AI Daily Intimation', desc: 'Automated daily work progress notifications via email and phone calls.' },
  { num: '06', title: 'Single-Branch Bank Loan Help', desc: 'Dedicated liaison officers for SBI, BoB, HDFC & ICICI approval with just 1 branch visit.' },
  { num: '07', title: 'AI Weekly Budget Reports', desc: 'Detailed weekly audit of amount spent vs. work completed with AI variance analysis.' },
  { num: '08', title: 'Digital Blueprint Backups', desc: 'Cloud backups for water pipelines, drainage, structural, and electrical schematics.' },
  { num: '09', title: 'Builder Expert Meets', desc: '1-on-1 strategy sessions with TNRERA master builders & construction domain experts.' },
  { num: '10', title: 'Zero Hidden Costs', desc: '100% upfront price clarity across Basic (₹1,950), Standard (₹2,250) & Premium (₹2,650) tiers.' },
  { num: '11', title: 'Verified Quality Materials', desc: 'Strict batch audits on Fe550D steel, M25 concrete cube tests, M-sand, and teak joinery.' },
  { num: '12', title: 'On-Time Milestone Guarantee', desc: 'Live schedule tracking with contractual penalty protection against handover delays.' },
  { num: '13', title: 'Custom Floorplan Tailoring', desc: 'Flexibility to customize courtyard layouts, setbacks, and interiors to your family needs.' },
  { num: '14', title: 'Certified Structural Safety', desc: 'Civil designs certified to IS 456:2000 & NBC standards for coastal & seismic durability.' },
  { num: '15', title: 'Single-Point Contact Lead', desc: 'Dedicated Chennai relationship manager handling revenue, bank, and site coordination.' },
  { num: '16', title: 'Smart Home & Solar Ready', desc: 'Pre-designed concealed conduits for EV charging, smart automation & 3kW rooftop solar.' },
  { num: '17', title: 'Rainwater & Eco Standards', desc: 'TN mandatory rainwater harvesting pits and solar-reflective cool roof tiles.' },
  { num: '18', title: 'Instant Callback Request', desc: 'Reach your assigned lead site engineer or legal advocate with 1-click callback.' },
  { num: '19', title: '4-Point Legal Plot Audit', desc: 'Complete Tamil Nilam Patta, 13-Yr TNREGINET EC, CMDA/DTCP & FMB sketch clearance.' },
  { num: '20', title: 'Lifetime Digital Warranty', desc: 'Permanent digital vault storing your home’s deeds, approvals, and structural records.' }
];

/* ==========================================================================
   2. STATE & HELPERS
   ========================================================================== */

const state = {
  propertyMode: 'buy',
  sellerDocs: { patta: null, ec: null, deed: null },
  finance: {
    loanType: 'Plot + Construction Composite Loan',
    rateOffset: 0,
    loanAmount: 4500000,
    tenureYears: 20,
    benchmarkBaseRate: 7.20,
    benchmarkSource: 'Bank of Baroda',
    selectedBank: MOCK_BANKS[1],
    digiLockerVerified: false
  },
  activeBuilder: null,
  activeBuilderTab: 'history',
  currentVideoKey: 'intro',
  authMode: 'login'
};

const VIDEO_PATHS = {
  intro: 'example/bg%20video/intro-background.mp4',
  plans: 'example/bg%20video/plans-background.mp4'
};

function formatINR(amount) {
  const rounded = Math.round(Number(amount) || 0);
  return '₹' + rounded.toLocaleString('en-IN');
}

function formatINRCompact(amount) {
  const val = Number(amount) || 0;
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakhs`;
  return formatINR(val);
}

function calculateEMI(principal, annualRatePct, tenureYears) {
  const P = Number(principal);
  const n = Number(tenureYears) * 12;
  const r = Number(annualRatePct) / 12 / 100;
  if (r === 0) return { emi: P / n, totalPayable: P, totalInterest: 0 };
  const factor = Math.pow(1 + r, n);
  const emi = (P * r * factor) / (factor - 1);
  const totalPayable = emi * n;
  return { emi, totalPayable, totalInterest: totalPayable - P };
}

function calculateMaxPrincipalFromEMI(maxMonthlyEmi, annualRatePct, tenureYears) {
  const n = Number(tenureYears) * 12;
  const r = Number(annualRatePct) / 12 / 100;
  if (r === 0) return maxMonthlyEmi * n;
  const factor = Math.pow(1 + r, n);
  return (maxMonthlyEmi * (factor - 1)) / (r * factor);
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   3. TOAST & MODAL UTILITIES
   ========================================================================== */

function showToast(title, message, variant = 'emerald') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-item ${variant === 'gold' ? 'toast-gold' : ''}`;
  toast.innerHTML = `
    <div class="toast-icon" aria-hidden="true">✓</div>
    <div class="toast-body">
      <strong>${escapeHTML(title)}</strong>
      <p>${escapeHTML(message)}</p>
    </div>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
    toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
    setTimeout(() => toast.remove(), 240);
  }, 4600);
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('hidden');
  if (document.querySelectorAll('.modal-backdrop:not(.hidden)').length === 0) {
    document.body.classList.remove('modal-open');
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
  document.body.classList.remove('modal-open');
}

/* ==========================================================================
   4. ARCHITECTURAL INLINE SVG PLOT ARTWORK (Zero Broken Images)
   ========================================================================== */

function renderPlotBlueprintSVG(plot) {
  const palettes = {
    'corner-avenue': { bg1: '#050E1D', bg2: '#132C4E', plotFill: 'rgba(16, 185, 129, 0.24)', accent: '#ffd166' },
    'metro-grid': { bg1: '#040B18', bg2: '#183358', plotFill: 'rgba(126, 183, 255, 0.22)', accent: '#06d6a0' },
    'park-facing': { bg1: '#061523', bg2: '#113744', plotFill: 'rgba(16, 185, 129, 0.26)', accent: '#ffd166' },
    'compact-east': { bg1: '#08162B', bg2: '#1B365C', plotFill: 'rgba(212, 175, 55, 0.22)', accent: '#7eb7ff' },
    'township-wide': { bg1: '#051122', bg2: '#163050', plotFill: 'rgba(16, 185, 129, 0.22)', accent: '#ffd166' }
  };
  const p = palettes[plot.visualVariant] || palettes['corner-avenue'];
  const approxW = Math.round(Math.sqrt(plot.areaSqFt * 0.75));
  const approxD = Math.round(plot.areaSqFt / approxW);

  return `
    <svg viewBox="0 0 400 184" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHTML(plot.title)} blueprint">
      <defs>
        <linearGradient id="g-${plot.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${p.bg1}" />
          <stop offset="100%" stop-color="${p.bg2}" />
        </linearGradient>
        <pattern id="p-${plot.id}" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(246,249,255,0.06)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="400" height="184" fill="url(#g-${plot.id})" />
      <rect width="400" height="184" fill="url(#p-${plot.id})" />
      <rect x="0" y="130" width="400" height="28" fill="rgba(3, 9, 21, 0.72)" />
      <line x1="0" y1="144" x2="400" y2="144" stroke="rgba(255, 209, 102, 0.55)" stroke-width="1.4" stroke-dasharray="10 8" />
      <rect x="34" y="46" width="80" height="76" rx="4" fill="rgba(246,249,255,0.03)" stroke="rgba(246,249,255,0.14)" />
      <rect x="256" y="46" width="84" height="76" rx="4" fill="rgba(246,249,255,0.03)" stroke="rgba(246,249,255,0.14)" />
      <rect x="124" y="40" width="124" height="82" rx="5" fill="${p.plotFill}" stroke="${p.accent}" stroke-width="2" />
      <circle cx="124" cy="40" r="3.2" fill="#f6f9ff" />
      <circle cx="248" cy="40" r="3.2" fill="#f6f9ff" />
      <circle cx="124" cy="122" r="3.2" fill="#f6f9ff" />
      <circle cx="248" cy="122" r="3.2" fill="#f6f9ff" />
      <text x="186" y="77" text-anchor="middle" fill="#f6f9ff" font-family="DM Sans, sans-serif" font-size="12" font-weight="700">${plot.areaSqFt.toLocaleString('en-IN')} sq.ft</text>
      <text x="186" y="95" text-anchor="middle" fill="${p.accent}" font-family="monospace" font-size="10" font-weight="700">~${approxW}' × ${approxD}' FMB</text>
      <circle cx="56" cy="126" r="4.5" fill="#10B981" opacity="0.8" />
      <circle cx="104" cy="126" r="4.5" fill="#10B981" opacity="0.8" />
      <circle cx="280" cy="126" r="4.5" fill="#10B981" opacity="0.8" />
      <circle cx="328" cy="126" r="4.5" fill="#10B981" opacity="0.8" />
    </svg>
  `;
}

/* ==========================================================================
   5. MODULE 1: DREAM ONE PROPERTIES
   ========================================================================== */

function initPropertiesModule() {
  const modeBtns = document.querySelectorAll('[data-property-mode]');
  const buyPanel = document.getElementById('panel-buy-land');
  const sellPanel = document.getElementById('panel-sell-land');

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.propertyMode;
      state.propertyMode = mode;
      modeBtns.forEach((b) => {
        const active = b.dataset.propertyMode === mode;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      buyPanel.classList.toggle('hidden', mode !== 'buy');
      sellPanel.classList.toggle('hidden', mode !== 'sell');
    });
  });

  const filterIds = ['filter-location', 'filter-budget', 'filter-size', 'filter-approval'];
  filterIds.forEach((id) => document.getElementById(id)?.addEventListener('change', renderFilteredPlots));

  document.getElementById('reset-plot-filters')?.addEventListener('click', () => {
    filterIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = 'all';
    });
    renderFilteredPlots();
  });

  renderFilteredPlots();
  initSellerForm();
}

function renderFilteredPlots() {
  const locVal = document.getElementById('filter-location').value;
  const budgetVal = document.getElementById('filter-budget').value;
  const sizeVal = document.getElementById('filter-size').value;
  const approvalVal = document.getElementById('filter-approval').value;

  const filtered = MOCK_PLOTS.filter((plot) => {
    if (locVal !== 'all' && plot.corridor !== locVal) return false;
    const lakhs = plot.totalPrice / 100000;
    if (budgetVal === 'under-30' && lakhs >= 30) return false;
    if (budgetVal === '30-60' && (lakhs < 30 || lakhs > 60)) return false;
    if (budgetVal === '60-100' && (lakhs <= 60 || lakhs > 100)) return false;
    if (budgetVal === 'above-100' && lakhs <= 100) return false;

    if (sizeVal === 'under-1200' && plot.areaSqFt >= 1200) return false;
    if (sizeVal === '1200-1800' && (plot.areaSqFt < 1200 || plot.areaSqFt > 1800)) return false;
    if (sizeVal === 'above-1800' && plot.areaSqFt <= 1800) return false;

    if (approvalVal !== 'all' && plot.approvalType !== approvalVal) return false;
    return true;
  });

  const countEl = document.getElementById('plot-results-count');
  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} verified ${filtered.length === 1 ? 'plot' : 'plots'} across Tamil Nadu`;
  }

  const grid = document.getElementById('plots-grid');
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state-card">
        <h3>No Verified Plots Match Your Current Filter</h3>
        <p>Reset filters to explore all ${MOCK_PLOTS.length} CMDA &amp; DTCP audited residential plots.</p>
        <button type="button" class="button button-solid" id="empty-reset-plots">Show All Verified Plots</button>
      </div>
    `;
    document.getElementById('empty-reset-plots')?.addEventListener('click', () => {
      document.getElementById('reset-plot-filters').click();
    });
    return;
  }

  grid.innerHTML = filtered
    .map(
      (plot) => `
      <article class="plot-card" data-plot-id="${plot.id}" tabindex="0" role="button" aria-label="View verification report for ${escapeHTML(plot.title)}">
        <div class="plot-visual">
          <div class="plot-badges-top">
            <span class="approval-pill">${escapeHTML(plot.approvalType)}</span>
            <span class="verified-pill">✓ DREAM ONE Verified</span>
          </div>
          ${renderPlotBlueprintSVG(plot)}
          <div class="plot-visual-caption">
            <span>${escapeHTML(plot.surveyNo)} • ${escapeHTML(plot.sro)}</span>
            <span>${escapeHTML(plot.facing)}</span>
          </div>
        </div>

        <div class="plot-card-body">
          <span class="plot-corridor">${escapeHTML(plot.corridor)}</span>
          <h3 class="plot-title">${escapeHTML(plot.title)}</h3>
          <p class="plot-sublocation">${escapeHTML(plot.subLocation)}</p>

          <div class="plot-specs-grid">
            <div>
              <span class="plot-spec-label">Plot Area</span>
              <span class="plot-spec-val">${plot.areaSqFt.toLocaleString('en-IN')} sq.ft</span>
            </div>
            <div>
              <span class="plot-spec-label">Price / sq.ft</span>
              <span class="plot-spec-val">${formatINR(plot.pricePerSqFt)}/sq.ft</span>
            </div>
            <div>
              <span class="plot-spec-label">Road Access</span>
              <span class="plot-spec-val">${escapeHTML(plot.roadWidth)}</span>
            </div>
            <div>
              <span class="plot-spec-label">Exact Value</span>
              <span class="plot-spec-val">${formatINR(plot.totalPrice)}</span>
            </div>
          </div>

          <div class="plot-card-footer">
            <div>
              <span class="plot-price-label">Total Plot Value</span>
              <span class="plot-total-val">${formatINRCompact(plot.totalPrice)}</span>
            </div>
            <button type="button" class="button button-solid btn-sm">
              Verification Report &rarr;
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.plot-card').forEach((card) => {
    const id = card.dataset.plotId;
    card.addEventListener('click', () => openPlotVerificationModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPlotVerificationModal(id);
      }
    });
  });
}

function openPlotVerificationModal(plotId) {
  const plot = MOCK_PLOTS.find((p) => p.id === plotId);
  if (!plot) return;

  document.getElementById('verify-modal-title').textContent = plot.title;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const bodyEl = document.getElementById('verification-modal-body');
  bodyEl.innerHTML = `
    <div class="verify-summary-strip">
      <div>
        <h4>${escapeHTML(plot.corridor)} • ${escapeHTML(plot.surveyNo)} (${escapeHTML(plot.sro)})</h4>
        <p>${escapeHTML(plot.subLocation)} • ${plot.areaSqFt.toLocaleString('en-IN')} sq.ft • ${escapeHTML(plot.facing)}</p>
      </div>
      <div class="verify-price-highlight">
        <strong>${formatINRCompact(plot.totalPrice)} (${formatINR(plot.totalPrice)})</strong>
        <span>${formatINR(plot.pricePerSqFt)}/sq.ft • ${escapeHTML(plot.legalReport.auditDate)}</span>
      </div>
    </div>

    <div class="legal-checklist-grid">
      <div class="legal-check-card">
        <div class="legal-check-icon">✓</div>
        <div>
          <h5>Patta / Chitta Verified</h5>
          <span class="legal-check-ref">${escapeHTML(plot.legalReport.pattaDetails)}</span>
          <p>Cross-verified on Tamil Nilam Revenue e-Services with clear titular mutation.</p>
        </div>
      </div>

      <div class="legal-check-card">
        <div class="legal-check-icon">✓</div>
        <div>
          <h5>13-Year Encumbrance Certificate Clear</h5>
          <span class="legal-check-ref">${escapeHTML(plot.legalReport.ecDetails)}</span>
          <p>TNREGINET Form-15 Nil Encumbrance verified with 30+ year parent deed continuity.</p>
        </div>
      </div>

      <div class="legal-check-card">
        <div class="legal-check-icon">✓</div>
        <div>
          <h5>${escapeHTML(plot.approvalType)} Number</h5>
          <span class="legal-check-ref">${escapeHTML(plot.legalReport.approvalNumber)}</span>
          <p>Sanctioned layout plan &amp; gifted public road registered at ${escapeHTML(plot.sro)}.</p>
        </div>
      </div>

      <div class="legal-check-card">
        <div class="legal-check-icon">✓</div>
        <div>
          <h5>FMB Sketch Matched</h5>
          <span class="legal-check-ref">${escapeHTML(plot.legalReport.fmbStatus)}</span>
          <p>${escapeHTML(plot.legalReport.groundwater)} • DGPS boundary stones verified on-site.</p>
        </div>
      </div>
    </div>

    <div class="verify-cta-bar">
      <div>
        <strong>Inspect Physical Boundary Stones &amp; Original Legal Dossier</strong>
        <p>Complimentary chauffeur-driven site visit with our Chennai Field Surveyor.</p>
      </div>
      <button type="button" class="button button-accent" id="toggle-site-visit-btn">
        Schedule Site Visit &rarr;
      </button>
    </div>

    <div class="site-visit-box hidden" id="site-visit-scheduler">
      <h4>Schedule Assisted Site Visit — ${escapeHTML(plot.title)}</h4>
      <form id="site-visit-form" novalidate>
        <div class="form-row-2">
          <div class="form-group">
            <label for="visit-name">Visitor Name <span class="req">*</span></label>
            <input type="text" id="visit-name" class="glass-input" placeholder="e.g., Senthil Kumar" required />
            <span class="field-error" id="err-visit-name"></span>
          </div>
          <div class="form-group">
            <label for="visit-phone">Mobile Number (+91) <span class="req">*</span></label>
            <input type="tel" id="visit-phone" class="glass-input" placeholder="e.g., 98402 55667" maxlength="10" required />
            <span class="field-error" id="err-visit-phone"></span>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label for="visit-date">Preferred Date</label>
            <input type="date" id="visit-date" class="glass-input" value="${minDate}" min="${minDate}" required />
          </div>
          <div class="form-group">
            <label for="visit-slot">Time Slot &amp; Pickup</label>
            <select id="visit-slot" class="glass-select">
              <option value="10:00 AM (Free Cab Pickup)">10:00 AM • Free Cab Pickup</option>
              <option value="03:30 PM (Free Cab Pickup)">03:30 PM • Free Cab Pickup</option>
              <option value="11:00 AM (Direct at Layout)">11:00 AM • Direct Meet at Layout</option>
            </select>
          </div>
        </div>
        <button type="submit" class="button button-accent btn-full">Confirm Assisted Site Visit</button>
      </form>
    </div>
  `;

  openModal('verification-modal');

  const toggleBtn = document.getElementById('toggle-site-visit-btn');
  const visitBox = document.getElementById('site-visit-scheduler');
  toggleBtn?.addEventListener('click', () => {
    visitBox.classList.toggle('hidden');
    if (!visitBox.classList.contains('hidden')) {
      visitBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      document.getElementById('visit-name')?.focus();
    }
  });

  document.getElementById('site-visit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('visit-name');
    const phoneInput = document.getElementById('visit-phone');
    const dateVal = document.getElementById('visit-date').value;
    const slotVal = document.getElementById('visit-slot').value;

    const v1 = validateTextField(nameInput, 'err-visit-name', 'Enter visitor name.');
    const v2 = validatePhoneField(phoneInput, 'err-visit-phone');
    if (!v1 || !v2) return;

    closeModal('verification-modal');
    showToast(
      'Site Visit Confirmed!',
      `Scheduled for ${nameInput.value.trim()} on ${dateVal} (${slotVal}) for ${plot.title}.`
    );
  });
}

function initSellerForm() {
  const priceInput = document.getElementById('seller-price');
  const priceHint = document.getElementById('seller-price-words');
  priceInput?.addEventListener('input', () => {
    const val = Number(priceInput.value);
    priceHint.textContent = val >= 100000 ? `Formatted: ${formatINRCompact(val)} (${formatINR(val)})` : 'e.g., 5250000 = ₹52.50 Lakhs';
  });

  const docConfigs = [
    { key: 'patta', inputId: 'doc-patta', slotId: 'slot-doc-patta', statusId: 'status-doc-patta', demo: 'Patta_Chitta_TN_Revenue.pdf' },
    { key: 'ec', inputId: 'doc-ec', slotId: 'slot-doc-ec', statusId: 'status-doc-ec', demo: 'TNREGINET_13Yr_EC_Clear.pdf' },
    { key: 'deed', inputId: 'doc-deed', slotId: 'slot-doc-deed', statusId: 'status-doc-deed', demo: 'Parent_And_Sale_Deed.pdf' }
  ];

  docConfigs.forEach((cfg) => {
    const inp = document.getElementById(cfg.inputId);
    inp?.addEventListener('change', () => {
      if (inp.files && inp.files[0]) markDocUploaded(cfg, inp.files[0].name);
    });
  });

  document.getElementById('attach-demo-docs')?.addEventListener('click', () => {
    docConfigs.forEach((cfg) => markDocUploaded(cfg, cfg.demo));
    document.getElementById('err-seller-docs').textContent = '';
    showToast('Sample Revenue Docs Attached', 'Patta, 13-Yr EC, and Sale Deed PDFs attached.', 'gold');
  });

  const form = document.getElementById('seller-onboarding-form');
  const confirmBox = document.getElementById('seller-confirmation');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const owner = document.getElementById('seller-name');
    const phone = document.getElementById('seller-phone');
    const loc = document.getElementById('seller-location');
    const survey = document.getElementById('seller-survey');
    const area = document.getElementById('seller-area');
    const price = document.getElementById('seller-price');
    const approval = document.getElementById('seller-approval');
    const docErr = document.getElementById('err-seller-docs');

    const v1 = validateTextField(owner, 'err-seller-name', 'Enter owner full name (min 3 chars).', 3);
    const v2 = validatePhoneField(phone, 'err-seller-phone');
    const v3 = validateTextField(loc, 'err-seller-location', 'Enter village/locality & taluk.', 3);
    const v4 = validateTextField(survey, 'err-seller-survey', 'Enter Survey number.', 2);

    let v5 = true;
    if (!Number(area.value) || Number(area.value) < 300) {
      setFieldError(area, 'err-seller-area', 'Min 300 sq.ft required.');
      v5 = false;
    } else clearFieldError(area, 'err-seller-area');

    let v6 = true;
    if (!Number(price.value) || Number(price.value) < 300000) {
      setFieldError(price, 'err-seller-price', 'Min ₹3,00,000 required.');
      v6 = false;
    } else clearFieldError(price, 'err-seller-price');

    let v7 = true;
    if (!approval.value) {
      setFieldError(approval, 'err-seller-approval', 'Select approval status.');
      v7 = false;
    } else clearFieldError(approval, 'err-seller-approval');

    let v8 = true;
    if (!state.sellerDocs.patta || !state.sellerDocs.ec || !state.sellerDocs.deed) {
      docErr.textContent = 'Attach Patta, EC & Sale Deed (or click "Auto-Attach Sample Docs").';
      v8 = false;
    } else docErr.textContent = '';

    if (!(v1 && v2 && v3 && v4 && v5 && v6 && v7 && v8)) return;

    const refId = `D1-VERIFY-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('seller-confirm-ref').textContent = `Ref: ${refId}`;
    document.getElementById('seller-confirm-message').textContent =
      `Thank you, ${owner.value.trim()}! Your ${Number(area.value).toLocaleString('en-IN')} sq.ft plot (${survey.value.trim()}, ${loc.value.trim()}) expected at ${formatINRCompact(price.value)} (${approval.value}) is queued with our Chennai Legal Desk. Expect advocate verification callback on +91 ${phone.value.trim()} within 48 hours.`;

    form.classList.add('hidden');
    confirmBox.classList.remove('hidden');
    showToast('Land Listed for Legal Audit', `Dossier ${refId} registered successfully!`);
  });

  document.getElementById('seller-submit-another')?.addEventListener('click', () => {
    form.reset();
    docConfigs.forEach((cfg) => {
      state.sellerDocs[cfg.key] = null;
      document.getElementById(cfg.slotId)?.classList.remove('uploaded');
      document.getElementById(cfg.statusId).textContent = 'Click to attach';
    });
    confirmBox.classList.add('hidden');
    form.classList.remove('hidden');
  });
}

function markDocUploaded(cfg, name) {
  state.sellerDocs[cfg.key] = name;
  document.getElementById(cfg.slotId)?.classList.add('uploaded');
  document.getElementById(cfg.statusId).textContent = `✓ ${name}`;
}

/* ==========================================================================
   6. MODULE 2: DREAM ONE FINANCE & MEMBERSHIP PLANS
   ========================================================================== */

function initFinanceModule() {
  const amtSlider = document.getElementById('loan-amount-slider');
  const tenSlider = document.getElementById('loan-tenure-slider');

  amtSlider?.addEventListener('input', () => {
    state.finance.loanAmount = Number(amtSlider.value);
    paintRangeFill(amtSlider);
    updateFinanceUI();
  });
  tenSlider?.addEventListener('input', () => {
    state.finance.tenureYears = Number(tenSlider.value);
    paintRangeFill(tenSlider);
    updateFinanceUI();
  });

  if (amtSlider) paintRangeFill(amtSlider);
  if (tenSlider) paintRangeFill(tenSlider);

  document.querySelectorAll('.loan-type-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.loan-type-pill').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-pressed', 'true');
      state.finance.loanType = pill.dataset.loanType;
      state.finance.rateOffset = Number(pill.dataset.rateOffset || 0);
      updateFinanceUI();
    });
  });

  document.querySelectorAll('.rate-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.rate-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.finance.benchmarkBaseRate = Number(chip.dataset.rate);
      state.finance.benchmarkSource = chip.dataset.source;
      updateFinanceUI();
    });
  });

  // Foundation (₹999) & Premium (₹1,499) Plan buttons
  document.querySelectorAll('.select-membership-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.planName;
      showToast('Supervision Plan Activated!', `${plan} added to your Dream One journey. Opening advisory confirmation...`, 'gold');
      openModal('consultation-modal');
    });
  });

  updateFinanceUI();
  initLoanDrawer();
}

function paintRangeFill(slider) {
  const min = Number(slider.min);
  const max = Number(slider.max);
  const val = Number(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(90deg, #D4AF37 ${pct}%, rgba(246,249,255,0.16) ${pct}%)`;
}

function updateFinanceUI() {
  const { loanAmount, tenureYears, loanType, benchmarkBaseRate, benchmarkSource, rateOffset } = state.finance;
  const effRate = +(benchmarkBaseRate + rateOffset).toFixed(2);

  document.getElementById('loan-amount-display').textContent = `${formatINRCompact(loanAmount)} (${formatINR(loanAmount)})`;
  document.getElementById('loan-tenure-display').textContent = `${tenureYears} Years (${tenureYears * 12} Months)`;
  document.getElementById('calc-selected-loan-label').textContent = loanType;
  document.getElementById('calc-active-rate').textContent = `${effRate.toFixed(2)}% p.a.`;
  document.getElementById('calc-rate-source').textContent = `(${benchmarkSource})`;

  const { emi, totalPayable, totalInterest } = calculateEMI(loanAmount, effRate, tenureYears);
  document.getElementById('emi-monthly-output').textContent = formatINR(emi);
  document.getElementById('emi-loan-note').textContent = `Calculated @ ${effRate.toFixed(2)}% p.a. for ${tenureYears} years`;
  document.getElementById('emi-principal-output').textContent = formatINR(loanAmount);
  document.getElementById('emi-interest-output').textContent = formatINR(totalInterest);
  document.getElementById('emi-total-output').textContent = formatINR(totalPayable);

  const pPct = Math.round((loanAmount / totalPayable) * 100);
  const iPct = 100 - pPct;
  document.getElementById('emi-bar-principal').style.width = `${pPct}%`;
  document.getElementById('emi-bar-interest').style.width = `${iPct}%`;
  document.getElementById('emi-principal-pct').textContent = `${pPct}%`;
  document.getElementById('emi-interest-pct').textContent = `${iPct}%`;

  renderBankCards();
}

function renderBankCards() {
  const grid = document.getElementById('banks-grid');
  if (!grid) return;

  const { loanAmount, tenureYears, rateOffset } = state.finance;

  grid.innerHTML = MOCK_BANKS.map((bank) => {
    const rate = +(bank.startingRate + rateOffset).toFixed(2);
    const { emi } = calculateEMI(loanAmount, rate, tenureYears);

    return `
      <article class="bank-card ${bank.featured ? 'featured-bank' : ''}">
        <div class="bank-card-top">
          <div class="bank-monogram" aria-hidden="true">${escapeHTML(bank.shortCode)}</div>
          <div>
            <h4 class="bank-name">${escapeHTML(bank.name)}</h4>
            <span class="bank-usp">${escapeHTML(bank.uspHighlight)}</span>
          </div>
        </div>

        <div class="bank-metrics-row">
          <div>
            <span class="bank-metric-lbl">Starting Rate</span>
            <span class="bank-rate-big">${bank.startingRate.toFixed(2)}% p.a.</span>
          </div>
          <div>
            <span class="bank-metric-lbl">Max LTV</span>
            <span class="bank-rate-big">Up to ${bank.maxLtv}%</span>
          </div>
        </div>

        <div class="bank-emi-strip">
          <span>Est. EMI (${tenureYears}Y)</span>
          <strong>${formatINR(emi)}/mo</strong>
        </div>

        <p class="bank-fee-note">${escapeHTML(bank.processingFee)}</p>

        <span class="bank-docs-heading">Required Documents</span>
        <ul class="bank-docs-list">
          ${bank.requiredDocs.map((d) => `<li>${escapeHTML(d)}</li>`).join('')}
        </ul>

        <button type="button" class="button button-accent btn-sm" style="width:100%;" data-apply-bank="${bank.id}">
          Apply with Single-Branch Support
        </button>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-apply-bank]').forEach((btn) => {
    btn.addEventListener('click', () => openLoanDrawer(btn.dataset.applyBank));
  });
}

function initLoanDrawer() {
  const incomeInput = document.getElementById('loan-monthly-income');
  const empSelect = document.getElementById('loan-employment-type');
  const digiToggle = document.getElementById('digilocker-toggle');
  const digiCard = document.getElementById('digilocker-card');
  const digiBanner = document.getElementById('digilocker-verified-pill');
  const digiText = document.getElementById('digilocker-status-text');

  document.querySelectorAll('[data-income-preset]').forEach((chip) => {
    chip.addEventListener('click', () => {
      incomeInput.value = chip.dataset.incomePreset;
      updateEligibilitySummary();
    });
  });

  incomeInput?.addEventListener('input', updateEligibilitySummary);
  empSelect?.addEventListener('change', updateEligibilitySummary);

  digiToggle?.addEventListener('change', () => {
    state.finance.digiLockerVerified = digiToggle.checked;
    digiCard.classList.toggle('verified', digiToggle.checked);
    digiBanner.classList.toggle('hidden', !digiToggle.checked);
    digiText.textContent = digiToggle.checked
      ? 'DigiLocker e-KYC verified — CKYC dossier attached.'
      : 'Toggle to simulate paperless Aadhaar + PAN CKYC verification.';
    if (digiToggle.checked) {
      showToast('DigiLocker KYC Verified', 'Aadhaar + PAN CKYC linked successfully.');
    }
    updateEligibilitySummary();
  });

  document.getElementById('loan-application-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInp = document.getElementById('loan-applicant-name');
    const phoneInp = document.getElementById('loan-applicant-phone');
    const v1 = validateTextField(nameInp, 'err-loan-name', 'Enter applicant name as per PAN.', 3);
    const v2 = validatePhoneField(phoneInp, 'err-loan-phone');
    let v3 = true;
    if (!Number(incomeInput.value) || Number(incomeInput.value) < 20000) {
      setFieldError(incomeInput, 'err-loan-income', 'Minimum monthly income ₹20,000 required.');
      v3 = false;
    } else clearFieldError(incomeInput, 'err-loan-income');

    if (!(v1 && v2 && v3)) return;

    const bank = state.finance.selectedBank;
    const ref = `D1-FIN-${bank.shortCode.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    closeModal('loan-drawer-modal');
    showToast(
      `Sanction File Created (${ref})`,
      `${bank.name} Single-Branch Liaison assigned for ${nameInp.value.trim()} (${formatINRCompact(state.finance.loanAmount)}).`
    );
  });
}

function openLoanDrawer(bankId) {
  const bank = MOCK_BANKS.find((b) => b.id === bankId) || MOCK_BANKS[0];
  state.finance.selectedBank = bank;
  const effRate = +(bank.startingRate + state.finance.rateOffset).toFixed(2);

  document.getElementById('drawer-bank-summary').innerHTML = `
    <div class="selected-bank-banner-top">
      <h4>${escapeHTML(bank.name)}</h4>
      <span class="badge-emerald">${effRate.toFixed(2)}% p.a.</span>
    </div>
    <div class="selected-bank-stats">
      <span>Type: <strong>${escapeHTML(state.finance.loanType)}</strong></span>
      <span>Loan: <strong>${formatINRCompact(state.finance.loanAmount)}</strong></span>
      <span>Tenure: <strong>${state.finance.tenureYears} Yrs</strong></span>
      <span>Max LTV: <strong>${bank.maxLtv}%</strong></span>
    </div>
  `;

  updateEligibilitySummary();
  openModal('loan-drawer-modal');
}

function updateEligibilitySummary() {
  const box = document.getElementById('eligibility-summary-card');
  if (!box) return;

  const bank = state.finance.selectedBank;
  const income = Math.max(0, Number(document.getElementById('loan-monthly-income')?.value || 0));
  const empType = document.getElementById('loan-employment-type')?.value || 'Salaried';
  const foir = empType === 'Salaried' ? 0.55 : 0.50;
  const effRate = +(bank.startingRate + state.finance.rateOffset).toFixed(2);

  const maxPrincipal = calculateMaxPrincipalFromEMI(income * foir, effRate, state.finance.tenureYears);
  const reqLoan = state.finance.loanAmount;
  const { emi: reqEmi } = calculateEMI(reqLoan, effRate, state.finance.tenureYears);
  const eligible = maxPrincipal >= reqLoan;
  const marginPct = 100 - bank.maxLtv;

  box.innerHTML = `
    <div class="elig-header">
      <strong>Instant Eligibility Summary</strong>
      <span class="elig-status-pill ${eligible ? 'eligible' : 'partial'}">
        ${eligible ? '✓ Pre-Qualified for Full Loan' : 'Co-Applicant / Extended Tenure Advised'}
      </span>
    </div>
    <div class="elig-metrics-grid">
      <div class="elig-metric">
        <span>Max Sanction (${Math.round(foir * 100)}% FOIR)</span>
        <strong>${formatINRCompact(maxPrincipal)}</strong>
      </div>
      <div class="elig-metric">
        <span>Monthly EMI</span>
        <strong>${formatINR(reqEmi)}/mo</strong>
      </div>
      <div class="elig-metric">
        <span>Max Bank LTV</span>
        <strong>${bank.maxLtv}% Funded</strong>
      </div>
      <div class="elig-metric">
        <span>Buyer Downpayment (${marginPct}%)</span>
        <strong>${formatINRCompact((reqLoan / (bank.maxLtv / 100)) * (marginPct / 100))}</strong>
      </div>
    </div>
    <p class="elig-footnote">
      ${state.finance.digiLockerVerified ? '✓ DigiLocker CKYC Active — 48-Hr Express Sanction Ready.' : 'Enable DigiLocker e-KYC above for instant provisional sanction letter.'}
    </p>
  `;
}

/* ==========================================================================
   7. MODULE 3: DREAM ONE BUILD
   ========================================================================== */

function initBuildModule() {
  const pkgSel = document.getElementById('filter-builder-package');
  const locSel = document.getElementById('filter-builder-location');

  pkgSel?.addEventListener('change', renderFilteredBuilders);
  locSel?.addEventListener('change', renderFilteredBuilders);

  document.getElementById('reset-builder-filters')?.addEventListener('click', () => {
    if (pkgSel) pkgSel.value = 'all';
    if (locSel) locSel.value = 'all';
    renderFilteredBuilders();
  });

  renderFilteredBuilders();
}

function renderFilteredBuilders() {
  const pkgVal = document.getElementById('filter-builder-package').value;
  const locVal = document.getElementById('filter-builder-location').value;

  const filtered = MOCK_BUILDERS.filter((b) => {
    if (pkgVal !== 'all' && !b.packagesOffered.includes(Number(pkgVal))) return false;
    if (locVal !== 'all' && !b.locationsServed.includes(locVal)) return false;
    return true;
  });

  const countEl = document.getElementById('builder-results-count');
  if (countEl) countEl.textContent = `Showing ${filtered.length} verified ${filtered.length === 1 ? 'builder' : 'builders'}`;

  const grid = document.getElementById('builders-grid');
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state-card">
        <h3>No Builders Match This Combination</h3>
        <p>Reset builder filters to inspect all TNRERA-verified residential contractors.</p>
        <button type="button" class="button button-solid" id="empty-reset-builders">Reset Filters</button>
      </div>
    `;
    document.getElementById('empty-reset-builders')?.addEventListener('click', () => {
      document.getElementById('reset-builder-filters').click();
    });
    return;
  }

  grid.innerHTML = filtered
    .map(
      (b) => `
      <article class="builder-card">
        <div class="builder-head">
          <div class="builder-id-group">
            <div class="builder-monogram" aria-hidden="true">${escapeHTML(b.monogram)}</div>
            <div>
              <h3 class="builder-title">${escapeHTML(b.companyName)}</h3>
              <span class="builder-rera">${escapeHTML(b.reraId)}</span>
            </div>
          </div>
          <span class="builder-rating">${b.rating.toFixed(1)} ★ (${b.reviewCount})</span>
        </div>

        <div class="builder-stats-row">
          <div>
            <span class="b-val">${b.experienceYears} Yrs</span>
            <span class="b-lbl">Experience</span>
          </div>
          <div>
            <span class="b-val">${b.projectsCompleted}</span>
            <span class="b-lbl">Completed</span>
          </div>
          <div>
            <span class="b-val">${b.activeSitesCount} Live</span>
            <span class="b-lbl">Active Sites</span>
          </div>
        </div>

        <div class="corridor-tags">
          ${b.locationsServed.map((loc) => `<span class="corridor-tag">${escapeHTML(loc)}</span>`).join('')}
        </div>

        <div class="builder-rate-line">
          <span>Tiers: ${b.packagesOffered.map((r) => `₹${r.toLocaleString('en-IN')}`).join(' / ')}</span>
          <strong>From ${formatINR(b.startingRate)}/sq.ft</strong>
        </div>

        <div class="builder-actions-row">
          <button type="button" class="button button-solid btn-sm" data-inspect-builder="${b.id}" data-initial-tab="history">
            Inspect History &amp; Projects
          </button>
          <button type="button" class="button button-accent btn-sm" data-inspect-builder="${b.id}" data-initial-tab="quote">
            Quote
          </button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-inspect-builder]').forEach((btn) => {
    btn.addEventListener('click', () => openBuilderModal(btn.dataset.inspectBuilder, btn.dataset.initialTab || 'history'));
  });
}

function openBuilderModal(builderId, initialTab = 'history') {
  const b = MOCK_BUILDERS.find((item) => item.id === builderId);
  if (!b) return;
  state.activeBuilder = b;
  state.activeBuilderTab = initialTab;

  document.getElementById('builder-modal-rera').textContent = `${b.reraId} • STAGE ESCROW PROTECTED`;
  document.getElementById('builder-modal-title').textContent = b.companyName;

  renderBuilderModalBody();
  openModal('builder-modal');
}

function renderBuilderModalBody() {
  const b = state.activeBuilder;
  const tab = state.activeBuilderTab;
  const bodyEl = document.getElementById('builder-modal-body');
  if (!b || !bodyEl) return;

  const defPkg = b.packagesOffered.includes(2250) ? 2250 : b.packagesOffered[0];

  bodyEl.innerHTML = `
    <div class="builder-modal-summary">
      <div>
        <strong>${b.experienceYears} Yrs Experience • ${b.projectsCompleted} Completed Homes • ${b.activeSitesCount} Active Sites</strong>
        <p class="muted-copy" style="font-size:0.78rem;">Corridors: ${b.locationsServed.join(' • ')}</p>
      </div>
      <span class="badge-emerald">${b.rating.toFixed(1)} ★ Homeowner Rating</span>
    </div>

    <div class="modal-tabs" role="tablist">
      <button type="button" class="modal-tab-btn ${tab === 'history' ? 'active' : ''}" data-builder-tab="history">
        Past History (${b.pastHistory.length})
      </button>
      <button type="button" class="modal-tab-btn ${tab === 'ongoing' ? 'active' : ''}" data-builder-tab="ongoing">
        Ongoing &amp; Future Projects
      </button>
      <button type="button" class="modal-tab-btn ${tab === 'quote' ? 'active' : ''}" data-builder-tab="quote">
        Request Turnkey Quote
      </button>
    </div>

    <!-- PAST HISTORY TAB -->
    <div class="${tab === 'history' ? '' : 'hidden'}">
      <div class="history-list">
        ${b.pastHistory
          .map(
            (p) => `
          <div class="history-card">
            <h5>${escapeHTML(p.title)}</h5>
            <p class="proj-loc">${escapeHTML(p.location)}</p>
            <div class="proj-meta-grid">
              <span>Handover: <strong>${p.handoverYear}</strong></span>
              <span>Plot: <strong>${p.plotSizeSqFt.toLocaleString('en-IN')} sq.ft</strong></span>
              <span>Built-up: <strong>${p.builtUpSqFt.toLocaleString('en-IN')} sq.ft</strong></span>
            </div>
            <span class="badge-emerald">✓ ${escapeHTML(p.deliveryStatus)}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <!-- ONGOING & FUTURE PROJECTS TAB -->
    <div class="${tab === 'ongoing' ? '' : 'hidden'}">
      <div class="ongoing-list">
        ${b.ongoingSites
          .map(
            (s) => `
          <div class="ongoing-card">
            <h5>${escapeHTML(s.siteName)}</h5>
            <p class="proj-loc">${escapeHTML(s.location)} • ${escapeHTML(s.stage)}</p>
            <div class="site-progress-box" style="margin:10px 0;">
              <div class="progress-label-row">
                <span>Live Completion</span>
                <strong>${s.progressPct}%</strong>
              </div>
              <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width:${s.progressPct}%;"></div>
              </div>
            </div>
            <span class="online-status-text" style="font-size:0.74rem;">● ${escapeHTML(s.trackingNote)}</span>
          </div>
        `
          )
          .join('')}
      </div>

      <h4 class="upcoming-section-heading">Upcoming Residential Layout &amp; Villa Projects</h4>
      <div class="ongoing-list">
        ${b.upcomingProjects
          .map(
            (u) => `
          <div class="upcoming-card">
            <span class="badge-gold" style="margin-bottom:6px;">${escapeHTML(u.launchDate)}</span>
            <h5>${escapeHTML(u.projectName)}</h5>
            <p class="proj-loc">${escapeHTML(u.location)}</p>
            <p class="muted-copy" style="font-size:0.8rem;">${escapeHTML(u.config)}</p>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <!-- TURNKEY QUOTE CALCULATOR TAB -->
    <div class="${tab === 'quote' ? '' : 'hidden'}">
      <form id="turnkey-quote-form" novalidate>
        <div class="form-row-3">
          <div class="form-group">
            <label for="quote-area-input">Desired Built-Up Area (sq.ft)</label>
            <input type="number" id="quote-area-input" class="glass-input" value="1850" min="600" max="6000" step="50" />
            <input type="range" id="quote-area-slider" min="600" max="6000" step="50" value="1850" style="margin-top:6px;" />
          </div>
          <div class="form-group">
            <label for="quote-pkg-select">Construction Package</label>
            <select id="quote-pkg-select" class="glass-select">
              ${b.packagesOffered
                .map((r) => `<option value="${r}" ${r === defPkg ? 'selected' : ''}>${escapeHTML(PACKAGE_RATES[r].label)}</option>`)
                .join('')}
            </select>
          </div>
          <div class="form-group">
            <label for="quote-floors-select">Floors / Elevation</label>
            <select id="quote-floors-select" class="glass-select">
              <option value="G + 1 Duplex Villa">G + 1 Duplex Villa</option>
              <option value="Ground Floor Only (G)">Ground Floor Only (G)</option>
              <option value="G + 2 Triplex Home">G + 2 Triplex Home</option>
            </select>
          </div>
        </div>

        <div class="addon-checks">
          <label class="addon-check-lbl">
            <input type="checkbox" id="addon-sump" value="240000" checked />
            12,000L RCC Sump + Compound Wall (+₹2.40L)
          </label>
          <label class="addon-check-lbl">
            <input type="checkbox" id="addon-kitchen" value="185000" />
            Modular Kitchen (+₹1.85L)
          </label>
          <label class="addon-check-lbl">
            <input type="checkbox" id="addon-solar" value="160000" />
            3kW Rooftop Solar (+₹1.60L)
          </label>
        </div>

        <div class="quote-estimate-result" id="quote-estimate-output"></div>

        <div class="form-row-2">
          <div class="form-group">
            <label for="quote-client-name">Your Name <span class="req">*</span></label>
            <input type="text" id="quote-client-name" class="glass-input" placeholder="e.g., Ramesh Babu" required />
            <span class="field-error" id="err-quote-name"></span>
          </div>
          <div class="form-group">
            <label for="quote-client-phone">Mobile Number (+91) <span class="req">*</span></label>
            <input type="tel" id="quote-client-phone" class="glass-input" placeholder="e.g., 98410 33445" maxlength="10" required />
            <span class="field-error" id="err-quote-phone"></span>
          </div>
        </div>

        <button type="submit" class="button button-accent btn-full">
          Submit Turnkey Quote &amp; BOQ Request &rarr;
        </button>
      </form>
    </div>

    ${
      tab !== 'quote'
        ? `
      <div class="builder-modal-footer-cta">
        <div>
          <strong style="color:var(--accent-gold);display:block;">Estimate Your Custom Villa Cost with ${escapeHTML(b.companyName)}</strong>
          <span class="muted-copy" style="font-size:0.8rem;">Instant built-up area calculation with 4-stage escrow schedule.</span>
        </div>
        <button type="button" class="button button-accent" id="jump-to-quote-btn">
          Request Turnkey Quote &rarr;
        </button>
      </div>
    `
        : ''
    }
  `;

  bodyEl.querySelectorAll('[data-builder-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeBuilderTab = btn.dataset.builderTab;
      renderBuilderModalBody();
    });
  });

  document.getElementById('jump-to-quote-btn')?.addEventListener('click', () => {
    state.activeBuilderTab = 'quote';
    renderBuilderModalBody();
  });

  if (tab === 'quote') initTurnkeyQuoteCalc(b);
}

function initTurnkeyQuoteCalc(builder) {
  const areaInp = document.getElementById('quote-area-input');
  const areaSlider = document.getElementById('quote-area-slider');
  const pkgSel = document.getElementById('quote-pkg-select');
  const sump = document.getElementById('addon-sump');
  const kitchen = document.getElementById('addon-kitchen');
  const solar = document.getElementById('addon-solar');
  const out = document.getElementById('quote-estimate-output');

  function updateQuote() {
    const sqFt = Math.max(400, Number(areaInp.value) || 0);
    const rate = Number(pkgSel.value);
    const addons =
      (sump.checked ? Number(sump.value) : 0) +
      (kitchen.checked ? Number(kitchen.value) : 0) +
      (solar.checked ? Number(solar.value) : 0);
    const total = sqFt * rate + addons;

    out.innerHTML = `
      <div class="quote-total-row">
        <div>
          <span class="muted-copy" style="display:block;font-size:0.76rem;">Turnkey Estimate (${sqFt.toLocaleString('en-IN')} sq.ft @ ₹${rate.toLocaleString('en-IN')}/sq.ft)</span>
          <strong>${formatINRCompact(total)} (${formatINR(total)})</strong>
        </div>
        <span class="badge-emerald">✓ Escrow Protected</span>
      </div>
      <div class="milestone-pills">
        <div class="milestone-pill"><span>15% Plinth</span><strong>${formatINRCompact(total * 0.15)}</strong></div>
        <div class="milestone-pill"><span>35% Structure</span><strong>${formatINRCompact(total * 0.35)}</strong></div>
        <div class="milestone-pill"><span>35% Finishing</span><strong>${formatINRCompact(total * 0.35)}</strong></div>
        <div class="milestone-pill"><span>15% Handover</span><strong>${formatINRCompact(total * 0.15)}</strong></div>
      </div>
    `;
    return { sqFt, total };
  }

  paintRangeFill(areaSlider);
  areaSlider.addEventListener('input', () => {
    areaInp.value = areaSlider.value;
    paintRangeFill(areaSlider);
    updateQuote();
  });
  areaInp.addEventListener('input', () => {
    areaSlider.value = String(Math.min(6000, Math.max(600, Number(areaInp.value) || 600)));
    paintRangeFill(areaSlider);
    updateQuote();
  });

  [pkgSel, sump, kitchen, solar].forEach((el) => el?.addEventListener('change', updateQuote));
  updateQuote();

  document.getElementById('turnkey-quote-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInp = document.getElementById('quote-client-name');
    const phoneInp = document.getElementById('quote-client-phone');
    const floors = document.getElementById('quote-floors-select').value;

    const v1 = validateTextField(nameInp, 'err-quote-name', 'Enter your name.', 2);
    const v2 = validatePhoneField(phoneInp, 'err-quote-phone');
    if (!v1 || !v2) return;

    const { sqFt, total } = updateQuote();
    closeModal('builder-modal');
    showToast(
      'Turnkey Quote Requested!',
      `${builder.companyName} will send an itemized ${sqFt.toLocaleString('en-IN')} sq.ft (${floors}) BOQ (~${formatINRCompact(total)}) to ${nameInp.value.trim()}.`
    );
  });
}

/* ==========================================================================
   8. ENGINEER BRIDGE, SUDAR AI CO-PILOT & 20 REASONS
   ========================================================================== */

function initEngineerAndSudarSuite() {
  // 20 Reasons Grid
  const reasonsGrid = document.getElementById('reasons-grid');
  if (reasonsGrid) {
    reasonsGrid.innerHTML = TWENTY_REASONS.map(
      (r) => `
      <article class="reason-card">
        <span class="reason-num">${r.num}</span>
        <h3>${escapeHTML(r.title)}</h3>
        <p>${escapeHTML(r.desc)}</p>
      </article>
    `
    ).join('');
  }

  // Engineer Connection Portal
  const engForm = document.getElementById('engineer-connect-form');
  const formWrap = document.getElementById('engineer-connect-form-wrap');
  const connectedCard = document.getElementById('engineer-connected-card');

  engForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('eng-code').value.trim() || 'ENG-TN-408';
    const name = document.getElementById('eng-name').value.trim() || 'Er. Senthil Nathan';
    const phone = document.getElementById('eng-phone').value.trim() || '+91 98406 77210';
    const email = document.getElementById('eng-email').value.trim() || 'senthil.eng@dreamone.in';

    document.getElementById('display-eng-code').textContent = code;
    document.getElementById('display-eng-name').textContent = name;
    document.getElementById('display-eng-phone').textContent = phone;
    document.getElementById('display-eng-email').textContent = email;
    const initials = name.replace(/^Er\.\s*/i, '').slice(0, 2).toUpperCase();
    document.getElementById('display-eng-initials').textContent = initials || 'EN';

    formWrap.classList.add('hidden');
    connectedCard.classList.remove('hidden');
    showToast('Engineer Connected!', `${name} (${code}) is now linked to your live jobsite feed.`);
  });

  document.getElementById('disconnect-eng-btn')?.addEventListener('click', () => {
    connectedCard.classList.add('hidden');
    formWrap.classList.remove('hidden');
  });

  document.getElementById('call-eng-now-btn')?.addEventListener('click', () => {
    const name = document.getElementById('display-eng-name').textContent;
    showToast('Instant Callback Triggered', `${name} has been notified on the jobsite and will call you within 5 minutes.`, 'gold');
  });

  document.getElementById('copy-eng-phone')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(document.getElementById('display-eng-phone').textContent);
    showToast('Copied!', 'Engineer phone number copied to clipboard.');
  });

  document.getElementById('copy-eng-email')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(document.getElementById('display-eng-email').textContent);
    showToast('Copied!', 'Engineer email address copied to clipboard.');
  });

  // Sudar AI Co-Pilot
  const sudarForm = document.getElementById('sudar-chat-form');
  const sudarInput = document.getElementById('sudar-input');
  const sudarMsgs = document.getElementById('sudar-messages');

  function pushSudarMessage(role, html) {
    if (!sudarMsgs) return;
    const div = document.createElement('div');
    div.className = `sudar-msg ${role}`;
    div.innerHTML = `
      <div class="s-avatar">${role === 'ai' ? 'SA' : 'YOU'}</div>
      <div class="s-bubble">${html}</div>
    `;
    sudarMsgs.appendChild(div);
    sudarMsgs.scrollTop = sudarMsgs.scrollHeight;
  }

  function buildSudarReply(q) {
    const lower = q.toLowerCase();
    if (lower.includes('cmda') || lower.includes('dtcp') || lower.includes('ec') || lower.includes('patta')) {
      return `<p><strong>Tamil Nadu Plot Legal Verification Checklist:</strong></p>
        <p>• <strong>CMDA vs DTCP:</strong> Chennai Metropolitan Area corridors (Porur, Tambaram, Avadi) require CMDA layout approval; outer growth corridors (OMR Kelambakkam, Sriperumbudur) carry DTCP approval.</p>
        <p>• <strong>4-Point Audit:</strong> Every Dream One plot has Computerized Tamil Nilam Patta, 13-Year Nil Encumbrance on TNREGINET, Gifted Road OSR deed, and 0% variance FMB stone demarcation.</p>`;
    }
    if (lower.includes('budget') || lower.includes('stock') || lower.includes('weekly')) {
      return `<p><strong>Weekly Site Financial &amp; Material Audit (OMR Villa #214):</strong></p>
        <p>• <strong>Stage Spend:</strong> ₹18.45 Lakhs utilized of ₹22.00 Lakhs allocated (₹3.55L buffer intact).</p>
        <p>• <strong>Inventory Verified:</strong> 142 bags UltraTech PPC Cement (dry-stored) + 3.8 Tons JSW Neosteel Fe550D rebar batch-certified.</p>`;
    }
    if (lower.includes('loan') || lower.includes('sbi') || lower.includes('bob') || lower.includes('emi')) {
      return `<p><strong>2026 Composite Loan Advisory:</strong></p>
        <p>• <strong>Bank of Baroda</strong> currently leads at <strong>7.20% p.a.</strong> with Zero Processing Fee &amp; 80% LTV, followed by <strong>SBI at 7.25% p.a.</strong></p>
        <p>• Choosing a <em>Plot + Construction Composite Loan</em> unlocks Section 80C &amp; 24(b) income-tax deductions once construction completes.</p>`;
    }
    return `<p><strong>Daily Site Intelligence Log — Generated Now:</strong></p>
      <p>• <strong>Structural QC:</strong> 1st Floor M25 Concrete 7-day cube strength clocked <strong>19.6 N/mm²</strong> (exceeding 16.75 N/mm² IS 456 benchmark).</p>
      <p>• <strong>Workforce:</strong> 14 masons &amp; 2 supervisors active; slab ponding curing on Day 9/14. Schedule is <strong>3 days ahead</strong> of baseline.</p>`;
  }

  function submitSudarPrompt(text) {
    const clean = text.trim();
    if (!clean) return;
    pushSudarMessage('user', `<p>${escapeHTML(clean)}</p>`);
    if (sudarInput) sudarInput.value = '';
    setTimeout(() => {
      pushSudarMessage('ai', buildSudarReply(clean));
    }, 450);
  }

  sudarForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitSudarPrompt(sudarInput.value);
  });

  document.querySelectorAll('[data-sudar-prompt]').forEach((chip) => {
    chip.addEventListener('click', () => submitSudarPrompt(chip.dataset.sudarPrompt));
  });
}

/* ==========================================================================
   9. SIDEBAR, AMBIENT VIDEO SYNC, AUTH PROFILE & CONSULTATION MODAL
   ========================================================================== */

function setFieldError(inputEl, errId, msg) {
  inputEl?.classList.add('input-error');
  const errEl = document.getElementById(errId);
  if (errEl) errEl.textContent = msg;
}

function clearFieldError(inputEl, errId) {
  inputEl?.classList.remove('input-error');
  const errEl = document.getElementById(errId);
  if (errEl) errEl.textContent = '';
}

function validateTextField(inputEl, errId, msg, minLen = 2) {
  if ((inputEl?.value || '').trim().length < minLen) {
    setFieldError(inputEl, errId, msg);
    return false;
  }
  clearFieldError(inputEl, errId);
  return true;
}

function validatePhoneField(inputEl, errId) {
  const cleaned = (inputEl?.value || '').replace(/\s+/g, '');
  if (!/^[6-9]\d{9}$/.test(cleaned)) {
    setFieldError(inputEl, errId, 'Enter valid 10-digit Indian mobile number.');
    return false;
  }
  clearFieldError(inputEl, errId);
  return true;
}

function syncUserSessionUI() {
  try {
    const raw = localStorage.getItem('onedream_user');
    if (!raw) return;
    const user = JSON.parse(raw);
    if (user && user.name) {
      document.getElementById('sidebar-user-name').textContent = user.name;
      document.getElementById('sidebar-avatar-initials').textContent = user.name.slice(0, 2).toUpperCase();
      document.getElementById('sidebar-user-role').textContent = user.projectName || 'Verified Member';
      document.getElementById('sidebar-auth-label').textContent = 'Account / Switch';
    }
  } catch (_) {
    // Ignore malformed localStorage
  }
}

function switchAmbientVideo(videoKey) {
  if (state.currentVideoKey === videoKey || !VIDEO_PATHS[videoKey]) return;
  const video = document.getElementById('ambient-bg-video');
  const source = document.getElementById('ambient-video-source');
  if (!video || !source) return;

  state.currentVideoKey = videoKey;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  video.style.opacity = '0.2';
  setTimeout(() => {
    source.src = VIDEO_PATHS[videoKey];
    video.load();
    video.play().catch(() => {});
    video.style.opacity = '1';
  }, 200);
}

function initGlobalShell() {
  const sidebar = document.getElementById('status-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const hamburger = document.getElementById('hamburger-btn');
  const statusLinks = document.querySelectorAll('.status-link');
  const heroVideo = document.getElementById('ambient-bg-video');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo?.pause();
  }

  // Start button on Hero Intro Card (matches example/intro.js)
  const startBtn = document.getElementById('start-button');
  const startMsg = document.getElementById('start-message');
  startBtn?.addEventListener('click', () => {
    if (startMsg) startMsg.textContent = 'Wonderful. Taking you to verified Tamil Nadu plots & plans now.';
    setTimeout(() => {
      document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    }, 260);
  });

  function closeMobileSidebar() {
    sidebar?.classList.remove('open');
    backdrop?.classList.add('hidden');
    hamburger?.setAttribute('aria-expanded', 'false');
  }

  hamburger?.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    backdrop.classList.toggle('hidden', !isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  backdrop?.addEventListener('click', closeMobileSidebar);

  statusLinks.forEach((link) => {
    link.addEventListener('click', () => {
      statusLinks.forEach((l) => l.classList.remove('is-active'));
      link.classList.add('is-active');
      closeMobileSidebar();
    });
  });

  // Scroll-Spy + Ambient Video Switcher
  const sections = document.querySelectorAll('.content-section');
  window.addEventListener(
    'scroll',
    () => {
      const pos = window.scrollY + 220;
      let activeId = 'home';
      let activeVid = 'intro';

      sections.forEach((sec) => {
        if (sec.offsetTop <= pos) {
          activeId = sec.id;
          activeVid = sec.dataset.videoBg || 'intro';
        }
      });

      statusLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navTarget === activeId);
      });

      switchAmbientVideo(activeVid);
    },
    { passive: true }
  );

  // Consultation Modal Triggers
  document.querySelectorAll('[data-open-consultation]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileSidebar();
      openModal('consultation-modal');
    });
  });

  document.getElementById('consultation-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInp = document.getElementById('consult-name');
    const phoneInp = document.getElementById('consult-phone');
    const interest = document.getElementById('consult-interest').value;
    const corridor = document.getElementById('consult-corridor').value;
    const slot = document.getElementById('consult-slot').value;

    const v1 = validateTextField(nameInp, 'err-consult-name', 'Enter your full name.', 2);
    const v2 = validatePhoneField(phoneInp, 'err-consult-phone');
    if (!v1 || !v2) return;

    closeModal('consultation-modal');
    showToast(
      'Consultation Confirmed!',
      `Booked for ${nameInp.value.trim()} (${corridor} • ${interest}) at ${slot}.`
    );
    e.target.reset();
  });

  // Auth / Member Profile Modal (synced with localStorage 'onedream_user' like example folder)
  function openAuthModal(mode = 'login') {
    state.authMode = mode;
    document.querySelectorAll('[data-auth-tab]').forEach((t) => {
      t.classList.toggle('active', t.dataset.authTab === mode);
    });
    document.getElementById('auth-modal-title').textContent =
      mode === 'signup' ? 'Create Your Dream One Account' : 'Sign In to Your Journey';
    closeMobileSidebar();
    openModal('auth-modal');
  }

  document.querySelectorAll('[data-open-auth]').forEach((btn) => {
    btn.addEventListener('click', () => openAuthModal(btn.dataset.openAuth));
  });
  document.getElementById('open-auth-profile-btn')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('sidebar-auth-trigger')?.addEventListener('click', () => openAuthModal('login'));

  document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    tab.addEventListener('click', () => openAuthModal(tab.dataset.authTab));
  });

  document.getElementById('auth-account-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInp = document.getElementById('auth-fullname');
    const emailInp = document.getElementById('auth-email');
    const projInp = document.getElementById('auth-project');

    const vName = validateTextField(nameInp, 'err-auth-name', 'Enter your name.', 2);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((emailInp.value || '').trim());
    if (!emailOk) setFieldError(emailInp, 'err-auth-email', 'Enter a valid email address.');
    else clearFieldError(emailInp, 'err-auth-email');

    if (!vName || !emailOk) return;

    const userObj = {
      name: nameInp.value.trim(),
      email: emailInp.value.trim(),
      projectName: projInp.value.trim() || 'OMR Villa Plot #214'
    };
    try {
      localStorage.setItem('onedream_user', JSON.stringify(userObj));
    } catch (_) {}

    syncUserSessionUI();
    closeModal('auth-modal');
    showToast(`Welcome Home, ${userObj.name}!`, `Your sidebar profile & Sudar AI workspace are now synced.`);
  });

  // Modal Close Buttons, Backdrop & Escape Key
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeModal(bd.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileSidebar();
    }
  });

  syncUserSessionUI();
}

/* ==========================================================================
   10. INITIALIZE APPLICATION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGlobalShell();
  initPropertiesModule();
  initFinanceModule();
  initBuildModule();
  initEngineerAndSudarSuite();
});
