import { Braces, Cpu, Database, PanelsTopLeft, Server, Wrench } from 'lucide-react'
import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Languages I use to build software and solve problems.',
    icon: Braces,
    skills: [
      { name: 'C++', short: 'C+' },
      { name: 'Java', short: 'Jv' },
      { name: 'Python', short: 'Py' },
      { name: 'JavaScript', short: 'JS' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Building responsive, interactive interfaces for the web.',
    icon: PanelsTopLeft,
    skills: [
      { name: 'HTML', short: 'Ht' },
      { name: 'CSS', short: 'Cs' },
      { name: 'JavaScript', short: 'JS' },
      { name: 'React', short: 'Re' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Servers and APIs.',
    icon: Server,
    skills: [
      { name: 'Node.js', short: 'No' },
      { name: 'FastAPI', short: 'Fa' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Storing and querying data.',
    icon: Database,
    skills: [{ name: 'SQLite', short: 'Sq' }],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'My everyday workflow.',
    icon: Wrench,
    skills: [
      { name: 'Git', short: 'Gt' },
      { name: 'GitHub', short: 'Gh' },
      { name: 'VS Code', short: 'Vs' },
      { name: 'Postman', short: 'Pm' },
    ],
  },
  {
    id: 'core',
    title: 'Core CS',
    description: 'The fundamentals behind everything I build.',
    icon: Cpu,
    skills: [
      { name: 'Data Structures & Algorithms', short: 'DS' },
      { name: 'Object-Oriented Programming', short: 'OP' },
      { name: 'DBMS', short: 'DB' },
      { name: 'Operating Systems', short: 'OS' },
      { name: 'Computer Networks', short: 'CN' },
    ],
  },
]
