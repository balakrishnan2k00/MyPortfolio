export const profile = {
  name: 'Balakrishnan A',
  title: 'Software Engineer — Full-Stack .NET Developer',
  tagline: 'React.js · .NET Core / C# · SQL Server · Azure · Python & GenAI',
  location: 'Hyderabad, India',
  phone: '+91 - 9550012735',
  phoneHref: 'tel:+919550012735',
  email: 'balakrishnan2k00@gmail.com',
  github: 'https://github.com/balakrishnan2k00',
  links: 'https://linktr.ee/balakrishnan2k',
  summary: [
    'Full-stack .Net developer with 4+ years of hands-on experience building and modernizing legacy ASP.NET and IIS-hosted applications into React.js and .NET Core architectures for a global banking client in the regulatory reporting domain.',
    'Comfortable delivering features end to end across ASPX and React front-ends, C#/.NET services, and SQL Server data layers, with additional experience in application security remediation, Git-based CI/CD adoption, and automating manual reporting and data-integration processes. Known for owning modules independently, debugging complex legacy systems, and working closely with QA, production support, and upstream data teams in Agile delivery.',
    'Possess hands-on experience in Generative AI and Python, with a strong interest in exploring and implementing emerging technologies. Quick to adapt, eager to learn, and committed to continuously upgrading technical skills in alignment with business needs and organizational goals.',
  ],
}

export const competencies = [
  { name: 'Full-Stack Application Development', level: 86 },
  { name: 'Reporting Automation', level: 63 },
  { name: 'Requirement Analysis', level: 73 },
  { name: 'Production Support', level: 40 },
  { name: 'Performance Optimization', level: 57 },
  { name: 'Cross-Team Collaboration', level: 86 },
]

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    accent: '#2563eb',
    items: ['C#', 'JavaScript', 'SQL', 'Python', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: '#4f46e5',
    items: ['.NET 8 / .NET Core', 'Web API', 'EF Core', 'ADO.NET', 'RESTful API Design', 'Microservices'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    accent: '#0d9488',
    items: ['React.js', 'React Hooks', 'Context API', 'React Query'],
  },
  {
    id: 'cloud-data',
    title: 'Cloud & Databases',
    accent: '#0284c7',
    items: ['Azure Functions', 'App Services', 'Key Vault', 'Service Bus', 'SQL Server', 'T-SQL'],
  },
  {
    id: 'devops-security',
    title: 'DevOps & Security',
    accent: '#d97706',
    items: ['Azure DevOps', 'Git/GitHub', 'CI/CD Pipelines', 'Docker', 'OAuth 2.0', 'JWT', 'xUnit', 'Postman'],
  },
]

export const experience = [
  {
    company: 'Hexaware Technologies Limited',
    role: 'Software Engineer — Full-Stack .NET Developer',
    period: 'Jun 2022 – Present',
    client: 'Royal Bank of Canada (RBC) · Regulatory Reporting',
    highlights: [
      'Built and modernized regulatory reporting apps across React.js, .NET Core, ASP.NET Web Forms, and SQL Server, owning modules end-to-end through production.',
      'Drove SAST, DAST, and SCA security remediation (Snyk, SonarQube, Tableau risk tracking), Git-based CI/CD pipelines, and non-interactive service account migrations.',
      'Automated Tableau report generation and upstream data flows with C#/.NET, Python, and SQL Server — cutting manual report prep from hours to under 40 minutes.',
      'Partnered with QA, production support, and upstream data teams across Agile delivery and production issue resolution.',
    ],
  },
]

export const projects = [
  {
    name: 'FR Y-14 Regulatory Reporting Platform',
    category: 'Regulatory & Full-Stack',
    period: 'Jun 2025 – Feb 2026',
    description: 'Enterprise regulatory reporting platform for FR Y-14A, 14M, and 14Q schedules.',
    bullets: [
      'Built React.js reporting views integrated with .NET Core REST APIs in an Agile team.',
      'Worked in a containerized multi-stack setup across .NET Core, Python FastAPI, and Docker.',
    ],
    tech: ['React.js', '.NET Core', 'C#', 'REST APIs', 'Docker', 'SQL Server'],
  },
  {
    name: 'Security Remediation & DevOps Enablement',
    category: 'Security & DevOps',
    period: 'Sep 2024 – Mar 2025',
    description: 'Security hardening and CI/CD modernization for legacy platforms.',
    bullets: [
      'Remediated SAST, DAST, and SCA findings from Snyk and SonarQube tracked via Tableau.',
      'Rolled out Git-based CI/CD pipelines and migrated service accounts to non-interactive IDs.',
    ],
    tech: ['.NET Core', 'C#', 'SQL Server', 'CI/CD', 'Snyk', 'SonarQube'],
  },
  {
    name: 'Sensitivity Analysis (SA) Automation',
    category: 'Regulatory & Full-Stack',
    period: 'Jun 2024 – Feb 2025',
    description: 'Macro-projection data capture and processing web application.',
    bullets: [
      'Built ASP.NET submission modules replacing an offline macro-projection workflow.',
      'Designed SQL Server schemas and stored procedures for ingestion, validation, and IIS deployment.',
    ],
    tech: ['C#', 'ASP.NET', 'ADO.NET', 'SQL Server', 'T-SQL', 'IIS'],
  },
  {
    name: 'Tableau Dashboard Report Automation',
    category: 'Automation',
    period: 'Mar 2024 – Aug 2024',
    description: 'Automated dashboard-to-PowerPoint generation and scheduled distribution.',
    bullets: [
      'Built a C#/.NET and Python framework extracting Tableau views into formatted PowerPoint reports.',
      'Added scheduled runs, audit logging, failure alerts, and error recovery for multi-dashboard reuse.',
    ],
    tech: ['C#', '.NET', 'Python', 'Tableau', 'SQL Server', 'PowerPoint Automation'],
  },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
]
