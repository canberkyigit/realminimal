# REALminimal

A truly minimal, borderless dark theme for VS Code, with a soft pink accent.

No borders. No outlines. No shadows. No italics in code. One surface tone everywhere,
and color only where it means something.

## Palette

| Role | Color |
| --- | --- |
| Surfaces (editor, sidebar, panel, tabs) | `#1b202c` |
| Popups (suggest, hover, find, command palette) | `#222838` |
| Accent (cursor, badges, active tab line, buttons) | `#ff4579` |
| Errors and deletions | `#ff6b4a` |
| Modified files | `#d9b48a` |
| Added and untracked files | `#6af699` |
| Comments | `#5f6b8c` |

## Settings included

Installing REALminimal also sets these editor defaults. Anything you have already set
yourself in `settings.json` keeps your value, so nothing you chose is overwritten.

**Layout:** classic flat layout (no floating cards), activity bar on top of the sidebar,
no command center, project name only in the title bar.

**Editor:** JetBrains Mono, 1.6 line height, a little top padding, smooth scrolling and
cursor, thin scrollbars, no minimap, no sticky scroll, no indent guides, no lightbulb,
inlay hints only while holding `Ctrl+Option` (`Ctrl+Alt` on Windows/Linux).

**Clutter removed:** no letter badges on files and tabs, icon-only panel titles, no tips,
no empty-editor hint, no terminal command decorations.

**Behavior:** format on save, linked JSX/HTML tag editing, autosave when focus changes.

Don't like one of them? Set it back in your own `settings.json`; your value always wins.

## Font

The theme looks best with [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (free).
Without it, VS Code falls back to Menlo or Consolas.

On macOS with Homebrew:

    brew install --cask font-jetbrains-mono

## Credits

Based on [Electron vue](https://marketplace.visualstudio.com/items?itemName=icao.electron-vue)
by César Aparicio (MIT).
