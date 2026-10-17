// Verified project records from the ADS Projects Description document.
// Order: latest first, oldest last. Null fields stay hidden until verified information is supplied.
export type ProjectRecord = {
  code: string; slug: string; title: string; funding: string; card: string; service?: string;
  intro: string[]; overview: string[]; brings: string[]; matters: string[]; label: string;
  start_date: string | null; end_date: string | null; budget: string | null; exact_locations: string | null;
  beneficiaries: string | null; results: string[] | null; testimonial: string | null;
};

const empty = { start_date: null, end_date: null, budget: null, exact_locations: null, beneficiaries: null, results: null, testimonial: null };

export const projectRecords: ProjectRecord[] = [
  {
    code: "SERP",
    slug: "somalia-enhancing-public-resource-management-project-serp",
    title: "Somalia Enhancing Public Resource Management Project",
    funding: "World Bank-funded, through the Federal Ministry of Finance",
    card: "Independent third-party monitoring and verification for a government-led World Bank project strengthening public resource management.",
    intro: [
      "ADS provided independent third-party monitoring and verification services, including verification of project outputs and outcomes, assessment of environmental and social compliance, beneficiary feedback, identification of implementation bottlenecks and fraud risks, and documentation of lessons learned and recommendations to strengthen accountability and project performance.",
    ],
    overview: [
      "The Somalia Enhancing Public Resource Management Project (SERP) is a government-led initiative implemented by the Federal Ministry of Finance with support from the World Bank. The project aims to strengthen accountability, transparency, and institutional capacity in public resource management across participating federal and state institutions.",
      "Its key areas of intervention include public financial management, domestic revenue mobilization, and public sector management. Activities include strengthening budget preparation and execution, improving financial reporting and audit follow-up, modernizing tax administration systems, enhancing civil service and human resource management, and supporting institutional capacity development.",
      "The project also incorporates monitoring and evaluation, governance oversight, and implementation support to promote effective reforms and evidence-based decision-making.",
    ],
    brings: [
      "Verification of project outputs and outcomes",
      "Environmental and social compliance assessment",
      "Beneficiary feedback",
      "Identification of implementation bottlenecks",
      "Fraud risk identification",
      "Lessons learned and recommendations",
    ],
    matters: [
      "Public resource management reforms depend on accountability, transparency and reliable information.",
      "Independent verification helps strengthen project performance and gives decision-makers evidence they can trust.",
    ],
    label: "World Bank-Funded • Third-Party Monitoring",
    ...empty,
  },
  {
    code: "SPSS",
    slug: "somalia-program-support-services-spss",
    title: "Somalia Program Support Services",
    funding: "USAID-funded",
    card: "Ongoing monitoring, verification and evaluation support to the USAID/East Africa/Somalia Office.",
    service: "Monitoring, Verification & Evaluation Support",
    intro: [
      "ADS delivered monitoring, verification and evaluation support through deployment planning, field logistics coordination, supervision of field verification teams, quality assurance, spot-checks, data validation, stakeholder engagement, and operational support for nationwide monitoring activities.",
    ],
    overview: [
      "The primary goal of Somalia Program Support Services (SPSS) is to provide ongoing monitoring, verification and evaluation support to the USAID/East Africa/Somalia Office.",
      "This support informs programming through delivery of timely qualitative, quantitative and analytical information that assists USAID in meeting its short-, medium- and long-term monitoring objectives in Somalia.",
    ],
    brings: [
      "Deployment planning",
      "Field logistics coordination",
      "Supervision of field verification teams",
      "Quality assurance and spot-checks",
      "Data validation",
      "Stakeholder engagement",
      "Operational support for nationwide monitoring",
    ],
    matters: [
      "Timely, reliable field information helps programme managers make short-, medium- and long-term decisions.",
      "Independent verification strengthens accountability and learning across programming.",
    ],
    label: "USAID-Funded • Program Support / TPM",
    ...empty,
  },
  {
    code: "SMLP",
    slug: "somalia-monitoring-and-learning-project-smlp",
    title: "Somalia Monitoring and Learning Project",
    funding: "USAID-funded (OFDA and FFP)",
    card: "A nationwide Third-Party Monitoring system providing independent information on OFDA and FFP-funded projects in Somalia.",
    intro: [
      "ADS established and managed a nationwide Third-Party Monitoring (TPM) system; conducted independent monitoring and field verification; collected primary data; performed Data Quality Assessments (DQAs); facilitated beneficiary feedback; produced analytical reports; and supported evidence-based program learning and adaptive management.",
    ],
    overview: [
      "The purpose of the Somalia Monitoring and Learning Project (SMLP) is to increase OFDA, FFP, and their implementing partners' access to independent, impartial information on the outputs, outcomes, progress, quality, challenges, successes, and lessons learned of selected projects funded by OFDA and FFP in Somalia.",
      "The information and findings from the project are critical in ensuring program learning and accountability, useful for real-time programmatic adjustments and future program design.",
    ],
    brings: [
      "Nationwide TPM system",
      "Independent monitoring and field verification",
      "Primary data collection",
      "Data Quality Assessments (DQAs)",
      "Beneficiary feedback",
      "Analytical reporting",
      "Program learning and adaptive management",
    ],
    matters: [
      "Impartial information on outputs, outcomes and quality allows real-time adjustments.",
      "Lessons learned feed directly into better future program design.",
    ],
    label: "USAID-Funded • Third-Party Monitoring",
    ...empty,
  },
  {
    code: "HR-AUDIT",
    slug: "human-resource-audit-ministry-of-labor",
    title: "Human Resource Audit",
    funding: "Somali Capacity Injection Project – World Bank, Ministry of Labor, Youth and Sports",
    card: "A comprehensive civil service payroll audit with staff data capture and knowledge transfer to the government HR audit team.",
    service: "Payroll & Human Resource Audit",
    intro: [
      "ADS conducted a comprehensive audit of the civil service payroll for the Ministry of Labor, Youth and Sports, funded through the World Bank's Somali Capacity Injection Project.",
    ],
    overview: [
      "The assignment evaluated current processes, identified anomalies and irregularities, and verified payroll data and the adequacy of payroll verification protocols.",
      "Employee records on the payroll were captured as part of staff data capture, ensuring all relevant fields in the terms of reference were captured and applied to the payroll audit.",
      "ADS was also responsible for transferring knowledge to the government HR audit team.",
    ],
    brings: [
      "Civil service payroll audit",
      "Process evaluation",
      "Anomaly and irregularity identification",
      "Payroll data verification",
      "Staff data capture",
      "Knowledge transfer to government teams",
    ],
    matters: [
      "Accurate payroll records are the foundation of a fair and accountable civil service.",
      "Transferring skills to the government team helps sustain audit capacity after the assignment.",
    ],
    label: "World Bank-Funded • HR Audit",
    ...empty,
  },
  {
    code: "SMP-II",
    slug: "somali-monitoring-project-ii-smp-ii",
    title: "Somali Monitoring Project II",
    funding: "UK Aid-funded",
    card: "Field verification supporting better social, governance and economic statistics so UK Aid reaches the right priorities.",
    intro: [
      "ADS planned and implemented field verification activities; recruited and trained field monitors; coordinated stakeholder consultations; supervised field verification; prepared verification reports; managed deployment logistics; and facilitated regional learning and knowledge-sharing activities across Somalia.",
    ],
    overview: [
      "The project supports the delivery of better social, governance and economic statistics within Somalia, ensuring that UK Aid is delivered to appropriate priorities.",
      "It helps wider development planning become increasingly informed by evidence, so Somali authorities can determine the right priorities and levels of investment to address the health, education, security and economic needs of the population.",
    ],
    brings: [
      "Field verification planning and delivery",
      "Recruitment and training of field monitors",
      "Stakeholder consultations",
      "Verification reporting",
      "Deployment logistics",
      "Regional learning and knowledge sharing",
    ],
    matters: [
      "Good statistics guide investment in health, education, security and the economy.",
      "Verified evidence helps aid reach the priorities that matter most.",
    ],
    label: "UK Aid-Funded • Third-Party Monitoring",
    ...empty,
  },
  {
    code: "MEPS",
    slug: "monitoring-and-evaluation-program-somalia-meps",
    title: "Monitoring and Evaluation Program in Somalia",
    funding: "USAID-funded, implemented by IBTCI",
    card: "Independent monitoring, verification and evaluation supporting USAID's oversight of development assistance in Somalia (2011–2014).",
    intro: [
      "ADS supported USAID and DfID monitoring and evaluation activities through deployment planning, field verification, monitor training, coordination with implementing partners and government institutions, evidence generation, monitoring framework implementation, and preparation of verification reports.",
    ],
    overview: [
      "The Monitoring and Evaluation Program for Somalia (MEPS) was implemented by International Business & Technical Consultants, Inc. (IBTCI) on behalf of USAID/East Africa from April 2011 to December 2014.",
      "The program supported USAID's oversight of development assistance in Somalia through independent monitoring, verification, evaluation, and performance reporting. Key activities included developing a Performance Management Plan covering USAID implementing partners, engaging local Somali partners — including Alliance for Development Solutions (ADS) — to verify project activities, conducting assessments and evaluations, and producing periodic performance reports.",
      "The program aimed to strengthen accountability, improve performance monitoring, and generate evidence to inform USAID's program management and decision-making in Somalia.",
    ],
    brings: [
      "Deployment planning",
      "Field verification",
      "Monitor training",
      "Coordination with partners and government",
      "Evidence generation",
      "Monitoring framework implementation",
      "Verification reports",
    ],
    matters: [
      "Independent verification strengthens accountability for development assistance.",
      "Performance evidence informs better programme management and decisions.",
    ],
    label: "USAID-Funded • Monitoring & Evaluation",
    ...empty,
    start_date: "April 2011",
    end_date: "December 2014",
  },
  {
    code: "SPSCDFP",
    slug: "somalia-public-sector-capacity-development-flagship-programme-spscdfp",
    title: "Somalia Public Sector Capacity Development Flagship Programme",
    funding: "International Development Group / Coffey International Development",
    card: "Specialized technical advisory on public sector staffing, payroll, compensation, pension reform and institutional restructuring.",
    service: "Technical Advisory — Public Sector Governance",
    intro: [
      "ADS provided specialized technical advisory services on public sector staffing, organizational development, recruitment systems, payroll and benefits management, civil service compensation, pension reform, government operations, and institutional restructuring to strengthen public sector governance.",
    ],
    overview: [
      "The aim of the Programme Preparation Project is to design and initiate activities and help build cross-governmental support for the Somalia PSCD programme.",
      "The project contributes to increasing the government's awareness of options for improving public sector governance in Somalia, drawn from international experience. On the basis of consultations with government, it helps evaluate these options and supports the design of an initial set of activities for advancing PSCDFP implementation.",
    ],
    brings: [
      "Public sector staffing advice",
      "Organizational development",
      "Recruitment systems",
      "Payroll and benefits management",
      "Civil service compensation and pension reform",
      "Institutional restructuring",
    ],
    matters: [
      "Strong public institutions need sound staffing, pay and pension systems.",
      "Options drawn from international experience help government choose reforms that fit.",
    ],
    label: "Public Sector • Technical Advisory",
    ...empty,
  },
];

export const getProject = (slug: string) => projectRecords.find((p) => p.slug === slug);
export const getProjectByCode = (code: string) => projectRecords.find((p) => p.code === code);
