# Dedicated Output Channel

**Priority:** P2

Agent Manager has its own output channel. No general "Huima Code" output channel exists.

## Remaining Work

- Create `vscode.window.createOutputChannel("Huima Code")` during activation
- Centralized logging utility with log levels (debug, info, warn, error)
- Route all `[Huima New]` log messages to this channel
- Dispose on deactivation
- Migrate existing `console.log("[Huima New] ...")` calls to the logger
