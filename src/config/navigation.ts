export interface NavItem {
  label: string;
  href: string;
  iconName:
    | "Home"
    | "LayoutDashboard"
    | "GitBranch"
    | "Workflow"
    | "Container"
    | "Cloud"
    | "ScrollText"
    | "BookOpen"
    | "Info"
    | "Mail";
  description: string;
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Overview",
    href: "/",
    iconName: "Home",
    description: "Landing overview and architecture",
  },
  {
    label: "Dashboard",
    href: "/dashboard",
    iconName: "LayoutDashboard",
    description: "Pipeline metrics, charts, and activity",
    badge: "Demo",
  },
  {
    label: "CI/CD Pipeline",
    href: "/pipeline",
    iconName: "GitBranch",
    description: "Stage-by-stage delivery flow",
  },
  {
    label: "GitHub Actions",
    href: "/github-actions",
    iconName: "Workflow",
    description: "Workflow YAML and automation triggers",
  },
  {
    label: "Docker Management",
    href: "/docker",
    iconName: "Container",
    description: "Multi-stage image & Compose setup",
  },
  {
    label: "AWS Deployment",
    href: "/aws-deployment",
    iconName: "Cloud",
    description: "ECR, EC2, IAM & readiness checks",
  },
  {
    label: "Activity Logs",
    href: "/logs",
    iconName: "ScrollText",
    description: "Searchable build, test, and deploy logs",
  },
  {
    label: "Documentation",
    href: "/docs",
    iconName: "BookOpen",
    description: "Setup, secrets, and troubleshooting",
  },
  {
    label: "About",
    href: "/about",
    iconName: "Info",
    description: "Project objectives and developer profile",
  },
  {
    label: "Contact & Support",
    href: "/contact",
    iconName: "Mail",
    description: "Direct email, phone, and support card",
  },
];
