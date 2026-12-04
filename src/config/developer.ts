export interface DeveloperProfile {
  name: string;
  role: string;
  email: string;
  mailtoHref: string;
  phoneDisplay: string;
  telHref: string;
  githubUsername: string;
  githubUrl: string;
  repositoryName: string;
  repositoryUrl: string;
  footerCredit: string;
  location: string;
  availability: string;
  bio: string;
}

export const DEVELOPER_CONFIG: DeveloperProfile = {
  name: "Prashant Kumar",
  role: "Senior DevOps Engineer & Full-Stack Developer",
  email: "developer.prashant.kumar@gmail.com",
  mailtoHref: "mailto:developer.prashant.kumar@gmail.com",
  phoneDisplay: "+91 8102985206",
  telHref: "tel:+918102985206",
  githubUsername: "prashantkumardeveloper",
  githubUrl: "https://github.com/prashantkumardeveloper",
  repositoryName: "autoship-devops-platform",
  repositoryUrl:
    "https://github.com/prashantkumardeveloper/autoship-devops-platform",
  footerCredit: "Designed & Developed by Prashant Kumar",
  location: "India",
  availability: "Open to DevOps, Cloud & Full-Stack Engineering opportunities",
  bio: "DevOps engineer and full-stack builder focused on automated CI/CD delivery, containerized workloads, cloud infrastructure reliability, and developer experience.",
};

export const BRAND_CONFIG = {
  name: "AutoShip",
  tagline: "Automate. Test. Build. Ship.",
  description:
    "A DevOps automation platform demonstrating a complete CI/CD workflow across GitHub Actions, Docker, GHCR, AWS EC2/ECR, and Vercel-compatible Next.js delivery.",
  version: "1.0.0",
};
