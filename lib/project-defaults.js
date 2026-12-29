import en from '../public/locales/en/common.json'
import jp from '../public/locales/jp/common.json'
import mn from '../public/locales/mn/common.json'

// The default project lineup: order, links, tech, thumbnails. Prose lives in
// the locale files under projects.<key> / projects.<key>Description. The live
// site reads projects from the database; this file is the fallback when the
// database is empty or unreachable, and the seed the admin panel starts from.
// Ordered per the portfolio audit: environments and tooling first, then a
// low-level experiment, then shipped products.
export const projectLineup = [
  {
    key: 'dotfiles',
    group: 'tooling',
    thumbnail: '/images/works/dotfiles.png',
    github: 'https://github.com/kyuna0312/dotfiles',
    tech: 'Shell · Nushell · Linux · macOS',
    featured: true
  },
  {
    key: 'contextforge',
    group: 'tooling',
    thumbnail: '/images/works/contextforge.png',
    url: 'https://kyuna0312.github.io/context_forge/',
    github: 'https://github.com/kyuna0312/context_forge',
    tech: 'Bash · Claude Code · Agent Skills · GitHub Pages'
  },
  {
    key: 'nyanvim',
    group: 'tooling',
    thumbnail: '/images/works/nyanvim.png',
    url: 'https://nyanvim.vercel.app',
    github: 'https://github.com/kyuna0312/NyanVim',
    tech: 'Lua · Neovim · lazy.nvim · LSP · Treesitter'
  },
  {
    key: 'kitvcs',
    group: 'experiment',
    thumbnail: '/images/works/kitvcs.png',
    github: 'https://github.com/kyuna0312/kit-vcs',
    tech: 'C++ · Object storage · CLI'
  },
  {
    key: 'hunnulang',
    group: 'experiment',
    thumbnail: '/images/works/hunnulang.png',
    github: 'https://github.com/hunnu-labs/hunnu-lang',
    tech: 'C · Rust · Interpreter · Bytecode VM · AOT compiler'
  },
  {
    key: 'nyanphotos',
    group: 'products',
    thumbnail: '/images/works/nyanphotos.png',
    url: 'https://nyanko-labs.github.io/nyanphotos-site/',
    tech: 'Swift 6 · SwiftUI · PhotoKit · Vision · macOS'
  },
  {
    key: 'madoka_react',
    group: 'products',
    thumbnail: '/images/works/madoka_react.png',
    url: 'https://madoka-kappa.vercel.app',
    github: 'https://github.com/kyuna0312/madoka',
    tech: 'React · Sass · CSS animation'
  },
  {
    key: 'NomadX',
    group: 'products',
    thumbnail: '/images/works/nomadx.png',
    url: 'https://nomadx.world',
    tech: 'React · Next.js · TypeScript · Flutter'
  },
  {
    key: 'skinmarket',
    group: 'products',
    thumbnail: '/images/works/skinmarket.png',
    url: 'https://skinmarket.app.mn',
    tech: 'Next.js · React · TypeScript · Steam API · Cloudflare'
  },
  {
    key: 'mcosmetics',
    group: 'products',
    thumbnail: '/images/works/mcosmetics.png',
    url: 'https://mcosmetics.mn',
    tech: 'React · Vite · E-commerce'
  },
  {
    key: 'mongolnet',
    group: 'products',
    thumbnail: '/images/works/mongolnet.png',
    url: 'https://mongol.net',
    tech: 'React · Vite · Tailwind CSS · NestJS · GraphQL · Flutter'
  }
]

// Section order on the projects page. Database rows carry no group, so the
// page looks it up here by key; unknown keys land in 'products'.
export const projectGroups = ['tooling', 'experiment', 'products']
export const groupOf = key =>
  projectLineup.find(p => p.key === key)?.group || 'products'

// The lineup in the same row shape the projects table uses.
export const defaultProjects = () =>
  projectLineup.map((p, i) => ({
    key: p.key,
    title: en.projects[p.key],
    descriptions: {
      en: en.projects[`${p.key}Description`],
      jp: jp.projects[`${p.key}Description`],
      mn: mn.projects[`${p.key}Description`]
    },
    tech: p.tech,
    url: p.url || null,
    github: p.github || null,
    thumbnail: p.thumbnail || null,
    featured: !!p.featured,
    sort: i
  }))
