// Case studies for the projects page, keyed by project key. English only for
// now (JP/MN later); every figure here comes from the project's own README or
// benchmarks, so update them together with the source repo.
export const caseStudies = {
  nyanvim: {
    title: 'NyanVim',
    summary:
      'A small, fast Neovim setup you can read in one sitting: an IDE in about 30 ms, in ~1,300 lines of Lua, one plugin per file.',
    tech: 'Lua · Neovim 0.11 · lazy.nvim · LSP · Treesitter',
    url: 'https://nyanvim.vercel.app',
    github: 'https://github.com/Nyanko-labs/NyanVim',
    hero: {
      src: '/images/works/nyanvim/ide-view.png',
      alt: 'NyanVim editing a Lua file with the file tree open'
    },
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Neovim distributions like NvChad and LunarVim are polished, but they are large frameworks: when something breaks or you want to change one thing, you are reading someone else’s abstraction layer.',
          'NyanVim aims for the same polish with a config you can actually own — small enough to read, and organised so that every change has one obvious place.'
        ]
      },
      {
        heading: 'What it does',
        items: [
          'File tree, fuzzy finder, language servers, completion, Git, a terminal and Claude Code in a split.',
          'A try-before-you-switch installer: `--try` installs next to your own config under `NVIM_APPNAME=nyanvim`, and leaves `~/.config/nvim` untouched.',
          'A live theme picker (Night City Mix, four styles) that previews on `j`/`k` and restores the previous theme on Esc.',
          '`:Nyan*` commands under `Space n`: update, health check, and your own overrides file.'
        ]
      },
      {
        heading: 'Architecture',
        paragraphs: [
          'Every concern lives in exactly one file. Personal changes go in a git-ignored `lua/user/` layer, so an update can never overwrite them; a user spec with a built-in plugin’s name merges over the default.'
        ],
        code: `init.lua            leader, options, lazy.nvim, keymaps, autocmds
lua/config/
  lazy.lua          bootstrap; imports plugins/ and user/plugins/
  keymaps.lua       ALL global keymaps (single owner)
  which-key.lua     <leader> group labels only
lua/plugins/        one concern per file, every plugin lazy
lua/nyanvim/        :Nyan* commands · health · theme picker
lua/user/           your overrides (git-ignored)`
      },
      {
        heading: 'Decisions',
        items: [
          'One owner per concern — keymaps, which-key labels and transparency each live in exactly one file.',
          'Everything lazy: 43 plugins, 4 load at startup, the rest on an event, command or key.',
          'Versions pinned in `lazy-lock.json`; `:Lazy restore` puts back a known-good set.',
          'Modern APIs only (`vim.lsp.config`, Treesitter `main`, `vim.uv`), and nothing hard-coded to `~/.config/nvim`, so side-by-side installs work.'
        ]
      },
      {
        heading: 'Performance',
        paragraphs: [
          '`./bench.sh --runs 10` measures `nvim --startuptime` headless and writes one file per release, so every number is reproducible. On an M-series Mac:'
        ],
        table: {
          head: ['Release', 'Mean', 'What changed'],
          rows: [
            ['v1.0.0', '~215 ms', 'everything loaded eagerly'],
            ['v1.1.0', '30.2 ms', 'lazy-loading everywhere'],
            ['v1.2.0', '28.5 ms', '`:Nyan*` commands, user layer'],
            ['v1.3.0', '30.8 ms', 'parser auto-install, lockfile restore'],
            ['v1.4.0', '28.9 ms', 'docs, website, README rewrite']
          ]
        }
      },
      {
        heading: 'Limits',
        items: [
          'Needs Neovim 0.11+, which many distro packages do not ship yet.',
          'The first launch installs plugins and Treesitter parsers, which takes about a minute and needs a C compiler and the `tree-sitter` CLI.',
          'The editor background is transparent by design; the intended look depends on the terminal background (`#101a1f`).'
        ],
        image: {
          src: '/images/works/nyanvim/theme.png',
          alt: 'The NyanVim theme picker previewing the Box UK style'
        }
      }
    ]
  }
}

export const caseStudyKeys = Object.keys(caseStudies)
