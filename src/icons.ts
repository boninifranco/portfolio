import {
  siReact, siTypescript, siJavascript, siNextdotjs, siTailwindcss, siHtml5, siCss,
  siExpo, siSqlite, siRevenuecat, siNodedotjs, siNestjs, siMysql, siGit, siGithub,
  siDocker, siVercel, siFigma, siPostman, siClaude, siCursor,
} from 'simple-icons'

type Icon = { path: string; hex: string }

export const icons: Record<string, Icon> = {
  React: siReact,
  'React Native': siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  'Next.js': siNextdotjs,
  'Tailwind CSS': siTailwindcss,
  HTML: siHtml5,
  CSS: siCss,
  Expo: siExpo,
  SQLite: siSqlite,
  RevenueCat: siRevenuecat,
  'Node.js': siNodedotjs,
  NestJS: siNestjs,
  MySQL: siMysql,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Vercel: siVercel,
  Figma: siFigma,
  Postman: siPostman,
  Claude: siClaude,
  Cursor: siCursor,
}
