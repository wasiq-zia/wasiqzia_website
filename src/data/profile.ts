export const profile = {
  name: "Wasiq Zia",
  location: "New Delhi, India",
  roleLine:
    "Verification consultant and verification-tools architect — IP/SoC design verification, EDA product R&D, and engineering leadership",
  summary: [
    "Sixteen-plus years across EDA and design verification as an individual contributor and leader, working at the seam of protocol silicon and the software that proves it.",
    "At Hailo Technologies, ownership spans DDR and Ethernet verification at block and full-chip level, fabric firewall work, AXI components, and system performance measurement.",
    "At Cadence Design Systems, the path ran from intern to software architect: research and product ownership for verification IPs and metric-driven testsuite solutions across USB, DisplayPort, HDMI, Time-Sensitive Networking, Wi‑Fi, and Ethernet.",
  ],
  focusAreas: [
    "Design verification (IP/SoC)",
    "Verification product R&D",
    "SV/UVM",
    "C/C++ & Python tooling",
    "Metric-driven verification",
    "Team leadership",
  ],
  highlights: [
    {
      title: "Hailo Technologies — Verification Consultant",
      period: "2022–Present",
      detail:
        "Block owner for DDR and Ethernet; fabric environment and firewall verification; AXI verification component; bandwidth and performance evaluation across the chip.",
    },
    {
      title: "Cadence — USB Verification IP family",
      period: "2017–2022",
      detail:
        "Product owner, solution architect, and R&D lead for a twelve-person team covering USB2 through USB3.x, Type‑C/PD, and USB4 protocol work.",
    },
    {
      title: "Cadence — Verification IP & methodology",
      period: "2008–2021",
      detail:
        "Architected and shipped VIP and MDV solutions for DisplayPort, HDMI, automotive TSN Ethernet, and Wi‑Fi; drove metadata-based VIP automation and portable-stimulus testsuite approaches.",
    },
    {
      title: "USB4 specification contributor",
      period: "Standards",
      detail:
        "Recognized contributor to the USB4 Standard Specification (USB‑IF).",
    },
    {
      title: "Selected talks & papers",
      period: "Community",
      detail:
        "DVCon India (USB/xHCI software verification; SystemC/TLM reuse); IEEE‑SA Ethernet & IP @ Automotive Technology Day (TSN); Ethernet Technology Summit (backplane autonegotiation).",
    },
  ],
  education: [
    {
      title: "B.Tech, Faculty of Engineering, Jamia Millia Islamia",
      period: "2007",
      detail:
        "CGPI 8.3/10 — VLSI, digital design, and electronic communication.",
    },
    {
      title: "VDTT, IIT Delhi",
      period: "2012–2016",
      detail:
        "VLSI design tools and technology coursework; thesis on metric-driven verification closure (Cadence project at IIT Delhi).",
    },
  ],
  links: {
    email: "hello@wasiqzia.com",
    gmail: "wasiqzia@gmail.com",
    linkedin: "https://www.linkedin.com/in/wasiqzia",
    linkedinLabel: "linkedin.com/in/wasiqzia",
  },
} as const;

export type Profile = typeof profile;
