import {
  Zap,
  Power,
  Wind,
  BatteryCharging,
  ShieldCheck,
  Droplets,
  MonitorCog,
  Users,
  Building2,
  Server,
  FlaskConical,
  Headset,
  Store,
  Landmark,
  Shield,
  Blocks,
  Briefcase,
} from "lucide-react";
const PUBLIC_ORIGIN = "https://technoassociates.in";
export const company = {
  name: "JTechno Associates",
  legal: "JTechno Associates FMS Pvt Ltd",
  phone: "+91 73386 94982",
  tel: "tel:+917338694982",
  email: "fm.technoassociates@gmail.com",
  address:
    "1st Floor, Silver Palm, #03, Palmgrove Road, Victoria Layout, Bengaluru, Karnataka 560047",
  whatsapp:
    "https://wa.me/917338694982?text=Hi%20JTechno%2C%20I%27d%20like%20to%20discuss%20facility%20maintenance",
};
export const services = [
  {
    slug: "electrical-substations",
    name: "Electrical Substations",
    short: "Electrical infrastructure",
    icon: Zap,
    category: "Power",
    description:
      "Safe, uninterrupted power from HT to LT, with scheduled maintenance, testing and statutory compliance.",
    includes: [
      "HT and LT equipment operations",
      "Scheduled preventive maintenance",
      "Electrical testing and inspection",
      "Statutory compliance records",
    ],
  },
  {
    slug: "dg-systems",
    name: "DG Systems",
    short: "Backup power systems",
    icon: Power,
    category: "Power",
    description:
      "Backup power that starts when it matters, with preventive servicing, fuel management and load testing.",
    includes: [
      "Preventive generator servicing",
      "Fuel management",
      "Load testing",
      "Emergency fault response",
    ],
  },
  {
    slug: "ac-systems",
    name: "A/C Systems",
    short: "HVAC operations & maintenance",
    icon: Wind,
    category: "Building utilities",
    description:
      "Stable comfort and process cooling with lower energy bills through proactive HVAC upkeep.",
    includes: [
      "HVAC equipment inspections",
      "Preventive servicing",
      "Cooling system fault response",
      "Energy performance review",
    ],
  },
  {
    slug: "ups-systems",
    name: "UPS Systems",
    short: "Critical power protection",
    icon: BatteryCharging,
    category: "Power",
    description:
      "Protect critical loads with battery health monitoring and rapid fault resolution.",
    includes: [
      "Battery health monitoring",
      "UPS inspections",
      "Preventive maintenance",
      "Fault identification and resolution",
    ],
  },
  {
    slug: "fire-safety",
    name: "Fire Hydrant & Alarm Systems",
    short: "Life-safety readiness",
    icon: ShieldCheck,
    category: "Building utilities",
    description:
      "Life-safety readiness with regular inspections, drills support and audit-ready records.",
    includes: [
      "Hydrant system inspections",
      "Fire alarm system maintenance",
      "Drill support",
      "Audit-ready service records",
    ],
  },
  {
    slug: "building-management-systems",
    name: "Building Management Systems",
    short: "Intelligent building operations",
    icon: MonitorCog,
    category: "Building utilities",
    description:
      "One intelligent view of your building, with monitoring, automation and analytics that reduce downtime and energy use.",
    includes: [
      "Building systems monitoring",
      "Automation support",
      "Operating data review",
      "Integrated utility coordination",
    ],
  },
  {
    slug: "ro-plants",
    name: "RO Plants",
    short: "Water treatment systems",
    icon: Droplets,
    category: "Building utilities",
    description: "Consistent water quality through routine servicing and quick fault response.",
    includes: [
      "Routine plant servicing",
      "Water quality monitoring",
      "Equipment inspection",
      "Fault response",
    ],
  },
  {
    slug: "manpower-supply",
    name: "Admin Manpower Supply",
    short: "Skilled support teams",
    icon: Users,
    category: "Manpower",
    description: "Vetted, trained support staff so your teams stay focused on core business.",
    includes: [
      "Facility support staff",
      "Administrative manpower",
      "Staff deployment coordination",
      "Accountable supervision",
    ],
  },
];
export const sectors = [
  { slug: "it-parks", name: "IT Parks", icon: Building2 },
  { slug: "data-centers", name: "Data Centers", icon: Server },
  { slug: "research-development", name: "R&D", icon: FlaskConical },
  { slug: "bpo", name: "BPO", icon: Headset },
  { slug: "retail", name: "Retail", icon: Store },
  { slug: "finance", name: "Finance", icon: Landmark },
  { slug: "insurance", name: "Insurance", icon: Shield },
  { slug: "integrated-townships", name: "Integrated Townships", icon: Blocks },
  { slug: "commercial", name: "Commercial", icon: Briefcase },
];
export const clients = [
  "E&Y",
  "Wipro",
  "Dell",
  "DXC",
  "Reliance Retail",
  "EMC",
  "CBRE",
  "Knight Frank",
  "JLL",
  "Karnataka Bank",
];
export const stats = [
  { value: 850, label: "Skilled professionals", suffix: "+" },
  { value: 300, label: "Installations managed", suffix: "+" },
  { value: 100, label: "Active clients", suffix: "+" },
  { value: 1996, label: "Consistently reliable since", suffix: "" },
];
export const credentials = [
  { name: "ISO 14001 / OHSAS 18001", detail: "With Wipro" },
  { name: "Super Grade Electrical Contractor", detail: "Government of Karnataka" },
  { name: "Accredited Energy Auditors", detail: "Bureau of Energy Efficiency" },
  { name: "ISO 9000 processes", detail: "Process-led service delivery" },
];
export const pillars = [
  {
    name: "Conceptualize",
    description:
      "We study your infrastructure, load profile and risk points before we recommend a single change.",
  },
  {
    name: "Execute with Precision",
    description:
      "Documented SOPs, trained technicians and disciplined shift handovers, so work is done right the first time.",
  },
  {
    name: "Think Ahead",
    description:
      "Preventive and predictive maintenance plans that cut breakdowns, energy waste and surprise costs.",
  },
  {
    name: "Reliable Support",
    description:
      "Round-the-clock response with clear escalation paths and one accountable point of contact.",
  },
];
export const process = [
  {
    name: "Site audit",
    description: "Understand your equipment, operations and critical risk points.",
  },
  {
    name: "Custom O&M plan",
    description: "Build a maintenance plan around your facility and business needs.",
  },
  {
    name: "Deploy & operate",
    description: "Put skilled teams and disciplined processes to work, 24×7.",
  },
  {
    name: "Monitor & optimize",
    description: "Review performance and refine maintenance for the long term.",
  },
];
export const faqs = [
  [
    "Which facilities do you serve?",
    "We support IT parks, data centers, R&D and BPO facilities, retail, finance, insurance, integrated townships and commercial establishments, mainly in Karnataka.",
  ],
  [
    "Do you offer 24×7 on-site and emergency support?",
    "Yes. Our operations and maintenance services support facilities around the clock, with emergency support on +91 73386 94982.",
  ],
  [
    "How do you staff and train technicians?",
    "We deploy skilled manpower with documented processes, safety standards and disciplined supervision. Our team includes 850 staff members.",
  ],
  [
    "Can you take over from an existing vendor?",
    "We can discuss your current operations, equipment and handover requirements during a site assessment, then agree an appropriate transition plan.",
  ],
  [
    "What compliance and safety standards do you follow?",
    "Our credentials include a Super Grade Electrical Contractor License from the Government of Karnataka, BEE accredited energy auditors, ISO 9000 processes, and ISO 14001 / OHSAS 18001 with Wipro.",
  ],
  [
    "How quickly can you start?",
    "The start date depends on your site, service scope and staffing requirements. Contact us to discuss an assessment and an agreed deployment schedule.",
  ],
];
// Illustrative project scenarios only, not claims about completed client assignments.
export const projects = [
  {
    slug: "data-center-operations",
    title: "24×7 O&M for a data center campus",
    sector: "Data Centers",
    image: "control",
  },
  {
    slug: "it-park-electrical-operations",
    title: "Electrical operations for an IT park",
    sector: "IT Parks",
    image: "campus",
  },
  {
    slug: "commercial-building-management",
    title: "Integrated building management",
    sector: "Commercial",
    image: "engineers",
  },
  {
    slug: "township-utility-operations",
    title: "Reliable utilities for a township",
    sector: "Integrated Townships",
    image: "campus",
  },
];
export const articles = [
  {
    slug: "preventive-electrical-maintenance",
    title: "What a dependable electrical maintenance plan should cover",
    category: "Electrical O&M",
    intro:
      "A practical look at inspections, service records and disciplined maintenance for commercial facilities.",
    body: [
      "A dependable plan begins with an understanding of the installed equipment, operating demands and critical loads. Electrical substations, generators and UPS systems need coordinated maintenance, not isolated attention.",
      "Scheduled inspections and documented service records make the condition of equipment easier to review. Clear shift handovers support continuity across round-the-clock operations.",
      "The right scope is specific to the site. A facility assessment gives operations teams a starting point for an agreed maintenance programme.",
    ],
  },
  {
    slug: "backup-power-readiness",
    title: "Backup power readiness: looking beyond the generator",
    category: "Critical infrastructure",
    intro: "Why DG and UPS maintenance belong in one coordinated facility operations plan.",
    body: [
      "Backup power depends on more than a generator. Fuel management, load testing and UPS battery health all contribute to readiness.",
      "Preventive servicing and rapid fault resolution need to sit within a clear operations plan, with accountable teams and documented work.",
      "Review the equipment and critical loads at your site before deciding the maintenance scope.",
    ],
  },
  {
    slug: "building-management-systems",
    title: "A connected view of your building operations",
    category: "Building management",
    intro: "How coordinated monitoring supports day-to-day facility decisions.",
    body: [
      "Building Management Systems bring monitoring and automation into one view of a facility. This helps teams coordinate mechanical and electrical utilities.",
      "Operating data is useful when teams can act on it. Skilled personnel and reliable processes remain central to effective maintenance.",
      "An integrated approach connects equipment operations with preventive maintenance and regular performance review.",
    ],
  },
];
export const roles = [
  "Electrical Supervisor",
  "Maintenance Technician",
  "BMS Engineer",
  "HVAC Technician",
  "Admin Executive",
];
export function breadcrumbScript(title: string, path: string) {
  const section = path.split("/").filter(Boolean)[0];
  const labels: Record<string, string> = {
    services: "Services",
    projects: "Projects",
    insights: "Insights",
  };
  const items = [{ name: "Home", item: "/" }];
  if (section && path.split("/").filter(Boolean).length > 1)
    items.push({ name: labels[section] ?? section, item: `/${section}` });
  items.push({ name: title, item: path });
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: new URL(item.item, PUBLIC_ORIGIN).href,
      })),
    }),
  };
}
export function pageHead(title: string, description: string, path: string) {
  const url = new URL(path, PUBLIC_ORIGIN).href;
  return {
    meta: [
      { title: `${title} | JTechno Associates` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | JTechno Associates` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${title} | JTechno Associates` },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: path === "/" ? [] : [breadcrumbScript(title, path)],
  };
}
