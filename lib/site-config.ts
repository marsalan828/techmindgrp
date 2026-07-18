export const siteConfig = {
  name: "Tech Mind Group",
  shortName: "Tech Mind",
  legalName: "Tech Mind Group",
  established: 2016,
  url: "https://techmindgrp.com",
  tagline: "Innovative solutions in Security, Information Technology and Power.",
  description:
    "Tech Mind Group is an Islamabad-based company offering innovative solutions in Security, Information Technology and Power — serving clients across Pakistan.",

  contact: {
    email: "info@techmindgrp.com",
    phones: [
      { label: "Cell", value: "+92 333 5142092", href: "tel:+923335142092" },
      { label: "Landline", value: "051 2806272", href: "tel:+92512806272" },
    ],
    address: {
      lines: [
        "Office 7, Mezzanine Floor",
        "Ratta Mansion, Fazal-e-Haq Road",
        "Blue Area, Islamabad, Pakistan",
      ],
      short: "Blue Area, Islamabad",
    },
  },

  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "X", href: "#" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
