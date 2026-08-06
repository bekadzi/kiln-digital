export const projects = [
  {
    slug: "admin-panel",
    title: "Admin Panel",
    category: "Admin panel",
    client: "Internal product",
    year: "2026",
    image: "https://picsum.photos/seed/admin-panel/900/600",
    summary:
      "A modern SaaS admin dashboard with role-based access, analytics charts and a drag-and-drop media library.",
    description:
      "Built as a reference admin panel: dashboard analytics, four content modules following the same list/add/edit/view pattern, a live role switcher between Admin and Editor, and a media library with drag-and-drop upload — all running on mock data so it's easy to demo.",
    stack: ["Next.js", "Tailwind CSS", "Recharts"],
  },
  {
    slug: "fleet-ops-dashboard",
    title: "Fleet Ops Dashboard",
    category: "Dashboard",
    client: "Meridian Logistics",
    year: "2025",
    image: "https://picsum.photos/seed/fleet-ops/900/600",
    summary: "Real-time fleet tracking and maintenance scheduling for a regional logistics company.",
    description:
      "Meridian needed a single view of vehicle status, driver schedules and maintenance windows. We built a dashboard with live position tracking, a maintenance calendar, and automated alerts for overdue service.",
    stack: ["Next.js", "PostgreSQL", "Mapbox"],
  },
  {
    slug: "clinic-scheduler",
    title: "Clinic Scheduler",
    category: "Internal tool",
    client: "Northline Health",
    year: "2025",
    image: "https://picsum.photos/seed/clinic-scheduler/900/600",
    summary: "Appointment scheduling and patient records for a multi-location clinic network.",
    description:
      "A scheduling system spanning four clinic locations, with conflict detection, waitlists and a records panel for front-desk staff. Replaced three separate spreadsheets and a paper calendar.",
    stack: ["React", "Node.js", "MySQL"],
  },
  {
    slug: "retail-inventory-console",
    title: "Retail Inventory Console",
    category: "Admin panel",
    client: "Basalt Goods",
    year: "2024",
    image: "https://picsum.photos/seed/retail-inventory/900/600",
    summary: "Multi-warehouse inventory management with low-stock alerts and supplier orders.",
    description:
      "A console for tracking stock across three warehouses, with automatic low-stock flags, supplier reorder suggestions, and a barcode-friendly intake flow for warehouse staff.",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
  },
  {
    slug: "learning-platform-cms",
    title: "Learning Platform CMS",
    category: "CMS",
    client: "Ridgeline Academy",
    year: "2024",
    image: "https://picsum.photos/seed/learning-cms/900/600",
    summary: "Course and cohort management system for an online learning platform.",
    description:
      "Course authors needed to manage lessons, cohorts and student progress without touching code. We built a CMS with drag-and-drop lesson ordering and a cohort progress dashboard for instructors.",
    stack: ["Next.js", "Sanity", "Tailwind CSS"],
  },
  {
    slug: "property-manager-portal",
    title: "Property Manager Portal",
    category: "Admin panel",
    client: "Harbor & Co.",
    year: "2023",
    image: "https://picsum.photos/seed/property-portal/900/600",
    summary: "Lease tracking, maintenance tickets and tenant communication in one panel.",
    description:
      "A portal for a property management firm covering 40+ units — lease renewals, maintenance ticket triage, and a tenant-facing message log, all from a single dashboard.",
    stack: ["React", "Express", "MongoDB"],
  },
  {
    slug: "hr-onboarding-suite",
    title: "HR Onboarding Suite",
    category: "Internal tool",
    client: "Fernwood Partners",
    year: "2023",
    image: "https://picsum.photos/seed/hr-onboarding/900/600",
    summary: "Structured onboarding checklists and document tracking for new hires.",
    description:
      "Replaced a folder of onboarding PDFs with a checklist-driven flow: document uploads, task assignment across departments, and a progress view for HR to see who's stuck where.",
    stack: ["Next.js", "PostgreSQL"],
  },
  {
    slug: "support-ticket-console",
    title: "Support Ticket Console",
    category: "Dashboard",
    client: "Lumen Software",
    year: "2022",
    image: "https://picsum.photos/seed/support-console/900/600",
    summary: "Internal ticket triage dashboard with SLA tracking for a support team of twelve.",
    description:
      "A triage console showing open tickets by priority and SLA countdown, with quick-assign and canned-response tooling that cut average first-response time by a third.",
    stack: ["React", "Node.js", "Redis"],
  },
];
