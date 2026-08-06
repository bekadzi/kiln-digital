import { LayoutDashboard, Plug, Palette, ShieldCheck, LineChart, Wrench } from "lucide-react";

export const services = [
  {
    id: "admin-panels",
    icon: "LayoutDashboard",
    title: "Admin panel development",
    summary: "Custom CRUD panels for managing your product's content, users and orders.",
    body: "We design and build the admin side of your product — content, users, orders, permissions — as a fast, predictable interface your team will actually enjoy using.",
  },
  {
    id: "dashboards",
    icon: "LineChart",
    title: "Dashboards & analytics",
    summary: "Charts, KPIs and reporting views built on your real data sources.",
    body: "From a single revenue chart to a full analytics suite — we turn raw data into dashboards that surface what actually matters, fast.",
  },
  {
    id: "integrations",
    icon: "Plug",
    title: "API & systems integration",
    summary: "Connecting your internal tools to the APIs and services they depend on.",
    body: "We wire up REST and GraphQL APIs, webhooks, and third-party services so your internal tools stay in sync with the rest of your stack.",
  },
  {
    id: "design-systems",
    icon: "Palette",
    title: "Design systems",
    summary: "A shared component library so every new screen looks like it belongs.",
    body: "We build lightweight, well-documented design systems so your team can ship new internal screens quickly without reinventing the UI each time.",
  },
  {
    id: "access-control",
    icon: "ShieldCheck",
    title: "Roles & access control",
    summary: "Role-based permissions so the right people see the right things.",
    body: "Admin, editor, viewer — or something more specific to your org. We design permission models that stay simple as your team grows.",
  },
  {
    id: "support",
    icon: "Wrench",
    title: "Maintenance & support",
    summary: "Ongoing care for internal tools after the initial build ships.",
    body: "Internal tools need upkeep too. We offer retainers for bug fixes, small features and dependency upgrades once your panel is live.",
  },
];

export const serviceIcons = { LayoutDashboard, Plug, Palette, ShieldCheck, LineChart, Wrench };
