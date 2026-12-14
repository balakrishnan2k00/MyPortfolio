import {
  Activity,
  Boxes,
  Braces,
  Cloud,
  Code2,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Palette,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import { FaMicrosoft } from 'react-icons/fa'
import { DiMsqlServer } from 'react-icons/di'
import {
  SiDocker,
  SiDotnet,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiPostman,
  SiPython,
  SiReact,
  SiReactquery,
  SiSnyk,
} from 'react-icons/si'
import { TbBrandCSharp } from 'react-icons/tb'

const iconMap = {
  'C#': TbBrandCSharp,
  JavaScript: SiJavascript,
  SQL: Database,
  HTML5: SiHtml5,
  CSS3: Palette,
  '.NET 8 / .NET Core': SiDotnet,
  'Web API': Server,
  LINQ: FileCode2,
  'EF Core': Database,
  Dapper: Database,
  'ADO.NET': Database,
  'RESTful API Design': Braces,
  Microservices: Boxes,
  SOLID: Layers,
  'React.js': SiReact,
  'React Hooks': SiReact,
  'Context API': Layers,
  'React Query': SiReactquery,
  'Azure Functions': FaMicrosoft,
  'App Services': Cloud,
  'Key Vault': KeyRound,
  'Service Bus': FaMicrosoft,
  'Application Insights': Activity,
  'SQL Server': DiMsqlServer,
  'T-SQL': DiMsqlServer,
  'Stored Procedures': Database,
  'Azure DevOps': FaMicrosoft,
  'Git/GitHub': SiGithub,
  Git: SiGit,
  'CI/CD Pipelines': GitBranch,
  Docker: SiDocker,
  xUnit: FlaskConical,
  NUnit: FlaskConical,
  Postman: SiPostman,
  'OAuth 2.0': Lock,
  JWT: ShieldCheck,
  'Agile/Scrum': Workflow,
  JIRA: SiJira,
  Python: SiPython,
  Snyk: SiSnyk,
}

export function getSkillIconKey(name) {
  const Icon = iconMap[name] ?? Code2
  return Icon.name || name
}

/** One tile per distinct icon; combined label when several skills share an icon. */
export function getUniqueSkillTiles(items) {
  const byIcon = new Map()

  for (const name of items) {
    const key = getSkillIconKey(name)
    const list = byIcon.get(key) ?? []
    list.push(name)
    byIcon.set(key, list)
  }

  return Array.from(byIcon.values()).map((names) => ({
    name: names[0],
    label: names.length > 1 ? names.join(' · ') : names[0],
  }))
}

export function SkillIcon({ name, size = 22 }) {
  const Icon = iconMap[name] ?? Code2
  return <Icon size={size} aria-hidden="true" />
}
