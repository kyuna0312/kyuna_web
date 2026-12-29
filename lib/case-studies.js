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
  },
  nyanphotos: {
    title: 'NyanPhotos',
    summary:
      'A macOS app that sorts an Apple Photos library by what the pictures are — on device, with no network access, and with every change reviewed before Photos is touched.',
    tech: 'Swift · SwiftUI · PhotoKit · Vision · Accelerate · macOS 14',
    url: 'https://nyanko-labs.github.io/nyanphotos-site/',
    hero: {
      src: '/images/works/nyanphotos.png',
      alt: 'NyanPhotos overview on a small sample library',
      ratio: '1000 / 660'
    },
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'A Photos library of tens of thousands of images fills up with screenshots, receipts, saved illustrations, tiny files and near-identical copies. Photos can search for what a picture shows, but not tidy up what kind of file it is.',
          'Cloud tools that do this want the library uploaded. NyanPhotos does it beside Photos, on the Mac, and never instead of it: originals stay in Photos, and the app keeps references, sizes, dates and labels.'
        ]
      },
      {
        heading: 'What it does',
        items: [
          'Gives every image one medium (photo, illustration, screenshot, document) and one subject (pets, food, people, scenery, code, receipts).',
          'Finds exact copies, near copies, bursts and re-saved versions, with the copy to keep marked.',
          'Built-in collections such as Tiny Files, Low Resolution and Large Videos, plus a visual rule editor; every match shows why it is there.',
          'Acts on a selection — album, favorite, hide, export, delete — only through a review sheet that lists what will happen and needs an explicit Confirm.'
        ]
      },
      {
        heading: 'Architecture',
        paragraphs: [
          'Two passes. Scan reads cheap metadata from PhotoKit into a local index and keeps it current through Photos change events. Analyze is opt-in: it takes a small local preview of each image, labels it with Apple’s Vision classifier, hashes it and computes an image embedding — all from the same preview, never downloading iCloud originals. Both passes can be cancelled and resumed, and browsing never waits for them.'
        ],
        code: `Photos library ─ PhotoKit ─▶ Scan     ─▶ index.json      (refs, sizes, dates)
                            └▶ Analyze  ─▶ labels.json     (Vision labels, dHash)
                                        └▶ embeddings.bin  (feature print, 768 floats)
index + labels + rules ─▶ collections, categories, duplicate groups
selection ─▶ review sheet ─▶ Confirm ─▶ PhotoKit change`
      },
      {
        heading: 'Decisions',
        items: [
          'No network at all: the app is sandboxed with the Photos entitlement only, so it cannot open a connection even by mistake.',
          'Apple’s built-in Vision models, no model download: the classifier and feature print ship with macOS and run on device.',
          'Plain files over databases: the index is JSON in memory, and embeddings are one Float32 file. At 110,000 × 768, a similarity query is one `vDSP_mmul` and a sort — tens of milliseconds.',
          'Conservative duplicates: exact, near (≤ 3 bits of a 64-bit dHash) and burst groups, with an embedding check that must agree before two images are called copies.',
          'Every decision is an ADR in the repository — eleven so far, from the first milestone to the corrections below.'
        ]
      },
      {
        heading: 'What a real library taught',
        paragraphs: [
          'The first full run on a real library of about 110,000 photos showed problems a sample library could not. Each was measured, written up as an ADR, and fixed:'
        ],
        items: [
          'The classifier had been fed 64 px thumbnails, which is why illustration scores were low; it now gets a 360 px preview.',
          'Text-heavy screenshots — chats, settings, articles — read as documents. The Photos screenshot flag, a fact about how the image was made, now outranks Vision’s guess.',
          'Near-duplicate chains linked images that were not alike. Groups are now stars around a best copy, and embeddings veto hash matches below a cosine of 0.9.',
          'Documents taken close together were grouped as bursts. A document is never in a burst now, though a page saved twice is still a copy.'
        ],
        image: {
          src: '/images/works/nyanphotos/duplicates.png',
          alt: 'NyanPhotos duplicates view with the copy to keep ringed',
          ratio: '1000 / 660'
        }
      },
      {
        heading: 'Limits',
        items: [
          'The 1.1 beta is signed to run locally but not notarized, so the first launch needs the quarantine flag cleared.',
          'Analysis runs at a few thousand images an hour; a large library takes a while to label.',
          'Search is image-to-image for now: the built-in feature print has no text encoder, so “find a pink-haired anime girl” waits for a CLIP-style model.',
          'There is no automatic crash reporting, because nothing leaves the Mac.'
        ]
      }
    ]
  },
  kitvcs: {
    title: 'kit-vcs',
    summary:
      'A Git-inspired version-control system in C++17, rebuilt from scratch to learn how Git works inside: content-addressed objects, trees, refs, diffs and merges.',
    tech: 'C++17 · CMake · OpenSSL · GoogleTest',
    github: 'https://github.com/kyuna0312/kit-vcs',
    hero: {
      src: '/images/works/kitvcs.png',
      alt: 'A kit session from init to merge, next to the kit-vcs pixel mascot',
      ratio: '16 / 10'
    },
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Git is used every day and understood by few: commands like `reset` or `merge` are easy to run and hard to reason about without knowing what they do to the object store.',
          'kit rebuilds the core of Git small enough to read in one sitting, so every command can be traced down to the files it writes.'
        ]
      },
      {
        heading: 'What it does',
        items: [
          'Eleven commands: `init`, `add`, `commit`, `status`, `log`, `diff`, `branch`, `checkout`, `merge`, `reset` and `stash`.',
          'Line-level diffs between the working directory and any commit.',
          'Branches, detached HEAD, and three-way merges that write conflict markers when both sides changed a file.'
        ]
      },
      {
        heading: 'Object model',
        paragraphs: [
          'kit mirrors Git’s three layers — commit → tree → blobs — as flat files in `.kit/objects/`, each named by the SHA-1 of its serialized content. A blob is `blob <size>\\n<content>`; a commit is a few `key value` lines, a blank line and the message.'
        ],
        code: `.kit/
├── HEAD          "ref: refs/heads/<branch>" or a bare commit hash (detached)
├── index         staged files, one "<blob-hash> <path>" per line
├── objects/      blobs, trees, commits — flat files named by SHA-1
├── refs/heads/   one file per branch, holding a commit hash
└── stash/        stashed snapshots`
      },
      {
        heading: 'Decisions',
        items: [
          'A written wire format: `spec/FORMAT.md` specifies every file byte for byte, with fixtures under `spec/fixtures/`, so a port to another language can prove it reads and writes the same repository.',
          'Plain text everywhere — no compression, no packfiles — so `cat` is a debugger for the object store.',
          'Errors as values: a `Result<T>` type instead of exceptions on the happy path.',
          'One command per file pair under `cli/commands/`, over a small core (`repository`, `refs`, `index`, objects) that knows nothing about the CLI.',
          'Tested at two levels with GoogleTest: unit tests for blobs, trees, commits, the index and refs; integration tests for init, add → commit, branch → checkout, diff and merge.'
        ]
      },
      {
        heading: 'How merge works',
        paragraphs: [
          'Merge finds a common ancestor by walking parent links, then compares each file across base, current and target: if one side left it unchanged, the other side wins; if both changed it differently, the whole file gets conflict markers. The result is staged, not committed, so a merge is reviewed before `kit commit` finalizes it. Diffs come from a longest-common-subsequence table over lines.'
        ]
      },
      {
        heading: 'Limits',
        items: [
          'A commit has a single parent, so a merge commit does not record the branch it came from, and ancestor search follows first parents only.',
          'Conflicts are per file, not per hunk: one overlapping change marks the whole file.',
          'Tree entries follow hash-map order, so the same snapshot is not guaranteed to hash the same way twice.',
          'The diff table is O(m × n) in memory, fine for source files and wrong for large ones; objects are uncompressed in one flat directory.'
        ]
      }
    ]
  }
}

export const caseStudyKeys = Object.keys(caseStudies)
