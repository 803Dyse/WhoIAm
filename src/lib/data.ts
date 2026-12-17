export const EMAIL = 'devdyse@gmail.com'
export const GITHUB = 'https://github.com/803Dyse'
export const LINKEDIN = 'https://www.linkedin.com/in/alejandro-martins'

export type SkillKey = 'frontend' | 'backend' | 'database' | 'cmsDesign' | 'devopsCloud' | 'tools'

export const SKILLS: { key: SkillKey; techs: string[] }[] = [
  { key: 'frontend', techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML/CSS', 'Bootstrap'] },
  { key: 'backend', techs: ['PHP', 'Python', 'Java', 'CodeIgniter', 'REST APIs', 'Progressive Web Apps', 'Symphony', 'JavaFX'] },
  { key: 'database', techs: ['MySQL', 'MariaDB', 'SQLite'] },
  { key: 'cmsDesign', techs: ['WordPress', 'Elementor Pro', 'UI/UX Design'] },
  { key: 'devopsCloud', techs: ['Docker', 'AWS', 'Vercel', 'GitHub', 'Bitbucket', 'Linux', 'macOS', 'Windows'] },
  { key: 'tools', techs: ['DBeaver', 'MySQL Workbench', 'NetBeans', 'VS Code', 'IntelliJ IDEA'] },
]

export const ALL_TECHS = SKILLS.flatMap((s) => s.techs.map((t) => ({ tech: t, key: s.key })))

export type ProjectKey = 'tacebook' | 'hangman' | 'obraseiro' | 'teistris'

export const PROJECTS: { key: ProjectKey; title: string; tech: string[]; image: string; github: string; contain?: boolean; final?: boolean; accent: string }[] = [
  { key: 'tacebook', title: 'Tacebook', tech: ['Java', 'Java Swing', 'SQLite', 'JavaFX', 'MySQL Workbench'], image: '/images/projects/Tacebook.png', github: 'https://github.com/devparada/Tacebook', accent: '#4f7cff' },
  { key: 'hangman', title: 'HangMan', tech: ['Java', 'Java Swing', 'SQLite', 'JavaFX', 'MySQL Workbench'], image: '/images/projects/HangMan.png', github: 'https://github.com/803Dyse/Ahorcado', accent: '#c8ff2e' },
  { key: 'obraseiro', title: 'OBraseiro', tech: ['PHP', 'JavaScript', 'MariaDB', 'Symphony', 'CodeIgniter 4', 'Tailwind CSS', 'PhpMyAdmin'], image: '/images/projects/O_BraseiroSource.png', github: 'https://github.com/803Dyse/OBraseiro', contain: true, final: true, accent: '#ff7a2e' },
  { key: 'teistris', title: 'Teistris', tech: ['Java', 'Java Swing', 'SQLite'], image: '/images/projects/Tetrist.png', github: 'https://github.com/devparada/Teistris', accent: '#a46bff' },
]

// Public repositories on github.com/803Dyse (name + year of last push)
export const MORE_REPOS: { name: string; year: string }[] = [
  { name: 'DyseTasks', year: '2023' },
  { name: 'BilicoFinder', year: '2024' },
  { name: 'AdminLTE_PHP', year: '2024' },
  { name: 'PadelGame', year: '2023' },
  { name: 'VisTeis', year: '2023' },
  { name: 'Dysie', year: '2024' },
  { name: 'React', year: '2025' },
  { name: '2DAW-Javascript', year: '2023' },
  { name: '2DAW-Programacion', year: '2023' },
  { name: 'TrabajoDIW', year: '2024' },
  { name: 'curso-JS-Udemy', year: '2024' },
  { name: 'WhoIAm', year: '2025' },
]

export const PUBLIC_REPOS = 25
