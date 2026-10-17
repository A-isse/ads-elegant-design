import { BarChart3, BriefcaseBusiness, ClipboardCheck, Database, Map, Search, ShieldCheck, Users } from "lucide-react";

export const services = [
  {
    number: "01",
    title: "Third-Party Monitoring",
    short: "Independent field monitoring and verification that makes delivery visible and accountable.",
    description: "We assess project implementation, outputs, beneficiary reach, service delivery, compliance, and results through field visits, site verification, direct observation, interviews, focus groups, document review, and evidence-based reporting.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Research, Surveys & Evaluation",
    short: "Rigorous evidence for clearer decisions in complex operating environments.",
    description: "We design and implement quantitative, qualitative, and mixed-method research, including baseline, mid-term and end-term evaluations, impact assessments, household and exit surveys, needs assessments, and sector studies.",
    icon: Search,
  },
  {
    number: "03",
    title: "Business & Advisory",
    short: "Practical diagnostics, roadmaps, and advisory support that turn findings into action.",
    description: "We support private-sector organizations through business diagnostics, market research, feasibility studies, organizational assessments, performance reviews, process improvement, and institutional strengthening.",
    icon: BriefcaseBusiness,
  },
];

export const metrics = [
  { value: "13+", label: "Years of TPM experience" },
  { value: "500+", label: "Projects & activities" },
  { value: "5", label: "Field offices" },
  { value: "3", label: "Countries of operation" },
];

export const offices = ["Mogadishu", "Nairobi", "Garowe", "Hargeisa", "Kismayo"];

export const capabilities = [
  { title: "Field intelligence", text: "Established networks support safe, reliable deployment in hard-to-reach locations.", icon: Map },
  { title: "Digital data systems", text: "Mobile-first collection improves speed, accuracy, traceability, and oversight.", icon: Database },
  { title: "Quality assurance", text: "Structured verification and disciplined methods protect the integrity of every finding.", icon: ShieldCheck },
  { title: "Actionable analysis", text: "Clear recommendations and practical roadmaps help teams move from evidence to results.", icon: BarChart3 },
];

export const platforms = ["ODK", "AskiaFace", "mFieldWork", "KoboToolbox", "Plateau Compliance Solution", "SPSS Statistics"];

// Latest first, oldest last.
export const projects = [
  { title: "Somalia Enhancing Public Resource Management Project", code: "SERP", funder: "World Bank-funded", focus: "Third-party monitoring and verification with the Federal Ministry of Finance." },
  { title: "Somalia Program Support Services", code: "SPSS", funder: "USAID-funded", focus: "Ongoing monitoring, verification and evaluation support to USAID." },
  { title: "Somalia Monitoring and Learning Project", code: "SMLP", funder: "USAID-funded", focus: "A nationwide Third-Party Monitoring system for OFDA and FFP projects." },
  { title: "Human Resource Audit", code: "HR-AUDIT", funder: "World Bank-funded", focus: "Civil service payroll audit for the Ministry of Labor, Youth and Sports." },
  { title: "Somali Monitoring Project II", code: "SMP-II", funder: "UK Aid-funded", focus: "Field verification supporting better statistics for UK Aid priorities." },
  { title: "Monitoring and Evaluation Program in Somalia", code: "MEPS", funder: "USAID-funded", focus: "Monitoring and evaluation with IBTCI, 2011–2014." },
  { title: "Somalia Public Sector Capacity Development Flagship Programme", code: "SPSCDFP", funder: "Coffey International Development", focus: "Technical advisory on public sector governance reform." },
];

export const values = [
  ["Collaboration", "We work together to achieve collective and individual goals."],
  ["Passion", "Our energy and enthusiasm shape how we serve."],
  ["Impact", "We are inspired to make a lasting difference."],
  ["Do no harm", "We maximize positive impact while meeting responsible standards."],
  ["Develop capacities", "We strengthen the systems and people behind effective delivery."],
  ["Research-based decisions", "We help build a culture guided by reliable evidence."],
] as const;

export const sectors = [
  { title: "Public institutions", text: "Accountability, capacity development, service delivery, and public resource management.", icon: Users },
  { title: "Development programmes", text: "Monitoring, evaluation, learning, and verification for donor-funded interventions.", icon: ClipboardCheck },
  { title: "Infrastructure & rural development", text: "Field verification for construction, equipment supply, and rural projects.", icon: Map },
  { title: "Private sector", text: "Business diagnostics, organizational strengthening, feasibility, and growth planning.", icon: BriefcaseBusiness },
];
