import {
  Cctv,
  Zap,
  Server,
  DatabaseBackup,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  overview: string[];
  capabilities: { title: string; body: string }[];
  benefits: string[];
  stat: { value: string; label: string };
};

export const services: Service[] = [
  {
    slug: "surveillance",
    title: "Surveillance & Security",
    short: "Surveillance",
    tagline: "See everything. Miss nothing.",
    description:
      "IP & CCTV camera systems, video analytics and centralized monitoring that protect your people, premises and assets around the clock.",
    icon: Cctv,
    overview: [
      "We design and deploy modern surveillance systems that turn hours of raw footage into searchable, actionable intelligence. From a single storefront to a multi-site enterprise, we scope the right mix of cameras, storage and network to fit your risk profile and budget.",
      "Our installations pair high-resolution IP cameras with motion-triggered recording and analytics software, so operators spend less time watching and more time responding — and so critical events are never lost in the noise.",
    ],
    capabilities: [
      {
        title: "IP & CCTV camera systems",
        body: "Indoor, outdoor, dome, bullet and PTZ cameras selected and positioned for full-coverage, low-blind-spot deployment.",
      },
      {
        title: "Centralized monitoring",
        body: "NVR/DVR and IP-network recording with role-based access for security guards and remote stakeholders.",
      },
      {
        title: "Video analytics",
        body: "Motion detection and searchable footage that dramatically reduce storage and review time.",
      },
      {
        title: "Remote & mobile access",
        body: "Live and recorded viewing from any authorized device, wherever your team is.",
      },
    ],
    benefits: [
      "24/7 deterrence and evidence-grade recording",
      "Reduced monitoring cost through motion-based capture",
      "Scalable from single-site to multi-branch",
      "Integrates with access control and alarms",
    ],
    stat: { value: "24/7", label: "Continuous coverage" },
  },
  {
    slug: "power",
    title: "Power & Electrical",
    short: "Power",
    tagline: "Uninterrupted power, engineered to last.",
    description:
      "Diesel generators from 12.5 KVA to 1200+ KVA, plus cabling, electrical installation and earthing — keeping critical operations online through any outage.",
    icon: Zap,
    overview: [
      "Pakistan's power demand continues to outpace supply, making reliable backup power a business necessity rather than a luxury. We supply and commission generator sets across the full 12.5 KVA to 1200+ KVA range and help you select the right engine for your load profile.",
      "Modern electronic control, intelligent filtration and advanced engine management give our installations high operational reliability, low failure risk and predictable running costs — backed by preventive and corrective support from day one.",
    ],
    capabilities: [
      {
        title: "Generator supply & commissioning",
        body: "12.5 KVA to 1200+ KVA sets matched to your application with a guided product-selection process.",
      },
      {
        title: "Electrical installation",
        body: "Cable installation, electric equipment installation, distribution and earthing done to standard.",
      },
      {
        title: "Preventive maintenance",
        body: "Optimum preventive and corrective support that keeps failure risk and downtime low.",
      },
      {
        title: "Cost control",
        body: "Calculation reliability and running-cost control across the equipment lifecycle.",
      },
    ],
    benefits: [
      "Optimum preventive & corrective support from the onset",
      "Low failure risk and high operational reliability",
      "Calculation reliability and cost control",
      "Full electrical scope: cabling, installation, earthing",
    ],
    stat: { value: "1200+ KVA", label: "Generator range" },
  },
  {
    slug: "it-equipment",
    title: "IT Equipment & Networking",
    short: "IT Equipment",
    tagline: "Enterprise-grade hardware, right-sized for you.",
    description:
      "Servers, switches, firewalls, printers and racks from trusted brands — plus consolidation and migration planning from legacy platforms to modern infrastructure.",
    icon: Server,
    overview: [
      "Technology refresh and resizing is one of the most painful challenges IT teams face. We supply servers, switches, firewalls, printers and mounting racks from established brands, and help you build a clear consolidation and migration plan from old platforms to new.",
      "Whether you're expanding, standardizing or modernizing, we spec hardware for real-world workloads — so you buy what you need, deploy it cleanly and avoid the cost of over- or under-provisioning.",
    ],
    capabilities: [
      {
        title: "Servers & storage",
        body: "Rack and tower servers sized for your workloads, from single units to full deployments.",
      },
      {
        title: "Networking & security",
        body: "Switches and firewalls to build fast, segmented and defensible networks.",
      },
      {
        title: "Consolidation & migration",
        body: "Planned migration from legacy platforms to modern infrastructure with minimal disruption.",
      },
      {
        title: "Racks & peripherals",
        body: "Mounting racks, printers and end-user hardware from trusted brands.",
      },
    ],
    benefits: [
      "Trusted, established hardware brands",
      "Right-sized specs — no over-provisioning",
      "Structured consolidation & migration plans",
      "Single point of contact for procurement & setup",
    ],
    stat: { value: "100%", label: "Vendor-agnostic sourcing" },
  },
  {
    slug: "data-centers",
    title: "Data Center Solutions",
    short: "Data Centers",
    tagline: "Resilient by design. Ready for anything.",
    description:
      "Data-center design, resiliency planning, disaster recovery and backup — built around your RPO, RTO and application criticality so you stay online when it matters.",
    icon: DatabaseBackup,
    overview: [
      "Every system eventually fails — so resiliency has to be designed in, not bolted on. We plan data centers around reliable equipment and redundant architecture, then wrap them in disaster-recovery and backup strategies matched to your business requirements.",
      "We help you define the parameters that actually drive design: recovery point objective (RPO), recovery time objective (RTO), application criticality, cost and site separation — so highly critical workloads get the availability they demand.",
    ],
    capabilities: [
      {
        title: "Data-center design",
        body: "Reliable equipment, components and redundant architecture planned for uptime.",
      },
      {
        title: "Disaster recovery",
        body: "Response and remediation plans, including secondary/backup facilities for failover.",
      },
      {
        title: "Backup & resiliency",
        body: "Strategies aligned to your tolerated data loss (RPO) and recovery time (RTO).",
      },
      {
        title: "Criticality-based planning",
        body: "Disaster-avoidance options for environments with many highly critical applications.",
      },
    ],
    benefits: [
      "Design built around RPO, RTO and criticality",
      "Redundancy that anticipates inevitable failure",
      "Secondary-site and backup strategies",
      "Balanced against cost, distance and recovery scope",
    ],
    stat: { value: "99.9%", label: "Uptime-focused design" },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
