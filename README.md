# REALminimal

**A truly minimal, borderless dark theme for VS Code, with a soft pink accent.**

No borders. No outlines. No shadows. No italics in code. One calm surface tone everywhere,
and color only where it means something.

![REALminimal with a React component](images/screenshot-react.png)

## Why REALminimal

- **Borderless by design.** Every border, outline, separator and shadow is gone. The sidebar,
  editor, tabs, panel and terminal share a single tone, so the window reads as one surface.
- **One accent, used with intent.** Pink marks what matters: the cursor, the active tab line,
  badges and buttons. Errors get their own orange-red so they never blend in.
- **Popups that float.** Suggestions, hovers, find and the command palette sit on a slightly
  lighter tone, so they feel lifted without needing a frame.
- **Calm code.** Upright type everywhere (no italic keywords), muted comments, readable
  JSX with distinct tags, attributes and expressions.
- **Settings included.** Installing the theme also gives you the layout and editor tweaks
  that make it feel complete (see below). Your own settings always win.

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

## Install

1. Open the Extensions view (`Cmd+Shift+X` / `Ctrl+Shift+X`).
2. Search for **REALminimal** and click **Install**.
3. Pick **REALminimal** when VS Code asks for a color theme, or run
   **Preferences: Color Theme** from the command palette.

## Font

The theme looks best with [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (free).
Without it, VS Code falls back to Menlo or Consolas.

On macOS with Homebrew:

    brew install --cask font-jetbrains-mono

## Feedback

Found a color that feels off? [Open an issue](https://github.com/canberkyigit/realminimal/issues).

## Credits

Based on [Electron vue](https://marketplace.visualstudio.com/items?itemName=icao.electron-vue)
by César Aparicio (MIT).
