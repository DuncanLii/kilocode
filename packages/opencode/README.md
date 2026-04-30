# Huima Code CLI

The AI coding agent built for the terminal. Generate code from natural language, automate tasks, and run terminal commands -- powered by 500+ AI models.

## Install

```bash
npm install -g @huimacode/cli
```

Or run directly with npx:

```bash
npx --package @huimacode/cli huima
```

## Getting Started

Run `huima` in any project directory to launch the interactive TUI:

```bash
huima
```

Run a one-off task:

```bash
huima run "add input validation to the signup form"
```

## Features

- **Code generation** -- describe what you want in natural language
- **Terminal commands** -- the agent can run shell commands on your behalf
- **500+ AI models** -- use models from OpenAI, Anthropic, Google, and more
- **MCP servers** -- extend agent capabilities with the Model Context Protocol
- **Multiple modes** -- Plan with Architect, code with Coder, debug with Debugger, or create your own
- **Sessions** -- resume previous conversations and export transcripts
- **API keys optional** -- bring your own keys or use Huima credits

## Commands

| Command               | Description                |
| --------------------- | -------------------------- |
| `huima`                | Launch interactive TUI     |
| `huima run "<task>"`   | Run a one-off task         |
| `huima auth`           | Manage authentication      |
| `huima models`         | List available models      |
| `huima mcp`            | Manage MCP servers         |
| `huima session list`   | List sessions              |
| `huima session delete` | Delete a session           |
| `huima export`         | Export session transcripts |

Run `huima --help` for the full list.

## Alternative Installation

### Homebrew (macOS/Linux)

```bash
brew install Huima-Org/tap/huima
```

### GitHub Releases

Download pre-built binaries from the [Releases page](https://github.com/Huima-Org/huimacode/releases).

## Documentation

- [Docs](https://huima.ai/docs)
- [Getting Started](https://huima.ai/docs/getting-started)

## Links

- [GitHub](https://github.com/Huima-Org/huimacode)
- [Discord](https://huima.ai/discord)
- [VS Code Extension](https://huima.ai/vscode-marketplace)
- [Website](https://huima.ai)

## License

MIT
