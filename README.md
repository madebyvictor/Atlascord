# Atlascord 🚀

**Atlascord** is the official, fully-customizable **Discord Rich Presence** extension for [Atlas Studio IDE](https://github.com/Eren-Jaeger-DEV/Atlas). It displays your active editing file, workspace name, current line/column, problems count, and custom presence buttons directly on your Discord profile!

---

## ✨ Features

- **⚡ Lightweight & Fast**: Native integration with Atlas Studio extension bus.
- **🎨 200+ Language & File Icons**: Dynamic icons for TypeScript, Python, Rust, C++, Go, React, Vue, Svelte, Docker, SQL, Shell, Markdown, and 200+ more formats!
- **🔄 Auto-Reconnect Engine**: Automatically reconnects if Discord is started after Atlas Studio or reloads.
- **🔒 Privacy Mode**: Conceal specific workspace or file names for privacy during streams or recordings.
- **⏱️ Elapsed Time Counter**: Tracks total session or file editing time.
- **🔗 Custom Gateway Buttons**: Show direct links to Atlas Studio or your repository.
- **⚙️ Fully Configurable**: Complete control over template strings and behavior via settings.

---

## ⚙️ Configuration & Settings

Atlascord supports the following configuration parameters:

| Setting Key | Type | Default Value | Description |
| :--- | :--- | :--- | :--- |
| `enable` | `boolean` | `true` | Toggle Discord Rich Presence on or off |
| `app.privacyMode.enable` | `boolean` | `false` | Enable Privacy Mode (obfuscates filenames) |
| `status.showElapsedTime` | `boolean` | `true` | Display elapsed time in presence |
| `status.resetElapsedTimePerFile` | `boolean` | `false` | Reset timer whenever active file changes |
| `status.details.text.editing` | `string` | `"Editing {file_name}"` | Details line when editing code |
| `status.details.text.idle` | `string` | `"Idle in {workspace}"` | Details line when workspace is idle |
| `status.details.text.notInFile` | `string` | `"In {workspace}"` | Details line when no file is open |
| `status.state.text.editing` | `string` | `"Workspace: {workspace} \| Ln {current_line}, Col {current_column}"` | State line when editing code |
| `status.state.text.idle` | `string` | `"Atlas Studio IDE"` | State line when idle |
| `status.problems.enabled` | `boolean` | `true` | Show diagnostics/problem count |
| `status.idle.timeout` | `number` | `300` | Timeout in seconds to enter idle state |
| `status.buttons.button1.enabled` | `boolean` | `true` | Enable Button 1 |
| `status.buttons.button1.label` | `string` | `"Atlas Studio"` | Text for Button 1 |
| `status.buttons.button1.url` | `string` | `"https://github.com/Eren-Jaeger-DEV/Atlas"` | Link URL for Button 1 |
| `status.buttons.button2.enabled` | `boolean` | `false` | Enable Button 2 |

---

## 📝 Format Template Variables

You can use any of the following dynamic variables in `status.details.text.*` or `status.state.text.*`:

- `{file_name}`: Active filename (e.g. `App.tsx`)
- `{file_extension}`: File extension (e.g. `.tsx`)
- `{file_size}`: Human-readable file size (e.g. `12.4 KB`)
- `{folder_and_file}`: Parent folder and filename (e.g. `src/App.tsx`)
- `{directory_name}`: Directory containing the file
- `{workspace}`: Current active workspace/project name
- `{current_line}`: Cursor line number
- `{current_column}`: Cursor column number
- `{line_count}`: Total lines in active document
- `{problems_count}`: Number of errors or warnings
- `{lang}`, `{Lang}`, `{LANG}`: Active language ID
- `{a_lang}`, `{a_Lang}`, `{a_LANG}`: Active language with article (e.g. `a TypeScript`)

---

## 🚀 Installation & Usage

1. Clone or copy `Atlascord` into Atlas Studio's extension directory (`~/.config/@atlas/atlas/extensions/atlascord`).
2. Run `npm install` inside the extension directory.
3. Launch **Atlas Studio** and open Discord! Your rich status will automatically update.

---

## 📄 License

[MIT License](LICENSE) - Eren-Jaeger-DEV
