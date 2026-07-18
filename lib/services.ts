import {
  Cctv,
  Fingerprint,
  Server,
  Network,
  PhoneCall,
  BatteryCharging,
  PackageOpen,
  type LucideIcon,
} from "lucide-react";

export type ServiceCategory =
  | "Security"
  | "Information Technology"
  | "Power"
  | "General";

export type Service = {
  slug: string;
  title: string;
  short: string;
  category: ServiceCategory;
  description: string;
  icon: LucideIcon;
};

// The seven services offered by Tech Mind Group, grouped under the company's
// three focus areas: Security, Information Technology and Power.
export const services: Service[] = [
  {
    slug: "security-cameras",
    title: "Security Cameras with Security Equipment",
    short: "Security Cameras",
    category: "Security",
    description:
      "CCTV and IP security camera systems, supplied and installed with the allied security equipment to keep your people and premises protected.",
    icon: Cctv,
  },
  {
    slug: "biometric-access-control",
    title: "Bio-Metric & Access Control Devices",
    short: "Access Control",
    category: "Security",
    description:
      "Bio-metric attendance and access control devices that manage who enters your premises and keep an accurate record of movement.",
    icon: Fingerprint,
  },
  {
    slug: "ups-apc",
    title: "UPS (APC)",
    short: "UPS (APC)",
    category: "Power",
    description:
      "APC uninterruptible power supply systems that deliver clean, reliable backup power and protect equipment through outages.",
    icon: BatteryCharging,
  },
  {
    slug: "general-supply-order",
    title: "General Supply Order",
    short: "General Supply",
    category: "General",
    description:
      "A single, accountable partner for your general supply orders — sourcing and delivering the equipment your organization needs.",
    icon: PackageOpen,
  },
  {
    slug: "it-network-equipment",
    title: "IT Equipment / Network Equipment",
    short: "IT Equipment",
    category: "Information Technology",
    description:
      "Servers, switches, firewalls and networking hardware from trusted brands, specified and supplied for real-world workloads.",
    icon: Server,
  },
  {
    slug: "it-network-services",
    title: "IT & Network Services (LAN/WAN)",
    short: "Network Services",
    category: "Information Technology",
    description:
      "Design, deployment and support of LAN and WAN networks — building fast, reliable connectivity across your sites.",
    icon: Network,
  },
  {
    slug: "ip-voip-solutions",
    title: "IP Solutions / Telephone VOIP Solutions",
    short: "IP / VOIP",
    category: "Information Technology",
    description:
      "IP telephony and VOIP solutions that modernize your voice communications with flexible, cost-effective calling.",
    icon: PhoneCall,
  },
];
