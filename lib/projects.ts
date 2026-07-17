export type Project = {
  slug: string;
  title: string;
  category: "Surveillance" | "Power" | "IT Equipment" | "Data Centers";
  client: string;
  location: string;
  year: string;
  summary: string;
  metrics: { value: string; label: string }[];
  accent: string; // tailwind gradient classes for the placeholder cover
};

export const projects: Project[] = [
  {
    slug: "corporate-campus-surveillance",
    title: "Corporate Campus Surveillance",
    category: "Surveillance",
    client: "Blue Area Corporate Tower",
    location: "Islamabad",
    year: "2024",
    summary:
      "End-to-end IP camera deployment across a multi-floor corporate tower with centralized monitoring and searchable analytics for the on-site security team.",
    metrics: [
      { value: "120+", label: "IP cameras" },
      { value: "8", label: "Floors covered" },
      { value: "0", label: "Blind spots" },
    ],
    accent: "from-sky-500/30 to-cyan-400/10",
  },
  {
    slug: "industrial-backup-power",
    title: "Industrial Backup Power",
    category: "Power",
    client: "Manufacturing Facility",
    location: "Rawalpindi",
    year: "2023",
    summary:
      "Commissioned a 1000 KVA generator with distribution, cabling and earthing to keep a 24/7 production line online through grid outages.",
    metrics: [
      { value: "1000 KVA", label: "Installed capacity" },
      { value: "<10s", label: "Failover time" },
      { value: "99.9%", label: "Uptime achieved" },
    ],
    accent: "from-amber-500/30 to-orange-400/10",
  },
  {
    slug: "network-infrastructure-refresh",
    title: "Network Infrastructure Refresh",
    category: "IT Equipment",
    client: "Financial Services Firm",
    location: "Islamabad",
    year: "2024",
    summary:
      "Full server, switch and firewall refresh with a phased migration plan from legacy hardware to a modern, segmented network.",
    metrics: [
      { value: "40+", label: "Devices deployed" },
      { value: "3", label: "Racks provisioned" },
      { value: "Zero", label: "Downtime windows" },
    ],
    accent: "from-indigo-500/30 to-blue-400/10",
  },
  {
    slug: "resilient-data-center",
    title: "Resilient Data Center Build",
    category: "Data Centers",
    client: "Enterprise Client",
    location: "Islamabad",
    year: "2023",
    summary:
      "Designed a redundant data center with a secondary backup facility and a disaster-recovery plan aligned to strict RPO and RTO targets.",
    metrics: [
      { value: "2", label: "Sites (primary + DR)" },
      { value: "<2h", label: "Recovery time" },
      { value: "N+1", label: "Redundancy" },
    ],
    accent: "from-emerald-500/30 to-teal-400/10",
  },
  {
    slug: "retail-chain-cctv",
    title: "Retail Chain CCTV Rollout",
    category: "Surveillance",
    client: "Retail Group",
    location: "Multi-city",
    year: "2022",
    summary:
      "Standardized CCTV across multiple retail branches with unified remote monitoring and motion-based recording to cut storage costs.",
    metrics: [
      { value: "6", label: "Branches" },
      { value: "Remote", label: "Central viewing" },
      { value: "-40%", label: "Storage cost" },
    ],
    accent: "from-fuchsia-500/30 to-pink-400/10",
  },
  {
    slug: "campus-electrical-earthing",
    title: "Campus Electrical & Earthing",
    category: "Power",
    client: "Institutional Campus",
    location: "Islamabad",
    year: "2022",
    summary:
      "Delivered the complete electrical scope — cable installation, equipment installation and earthing — for a new institutional campus.",
    metrics: [
      { value: "Turnkey", label: "Scope" },
      { value: "100%", label: "Standards met" },
      { value: "1", label: "Accountable partner" },
    ],
    accent: "from-cyan-500/30 to-sky-400/10",
  },
];
