# @huimacode/huima-gateway

Unified Huima Gateway package for OpenCode providing authentication, AI provider integration, and API access.

## Features

- **Authentication**: Device authorization flow for Huima Gateway
- **AI Provider**: OpenRouter-based provider with Huima Gateway integration
- **API Integration**: Profile, balance, and model management
- **TUI Helpers**: Utilities for terminal UI components

## Installation

```bash
bun add @huimacode/huima-gateway
```

## Usage

### Plugin Registration

```typescript
import { HuimaAuthPlugin } from "@huimacode/huima-gateway"

// Register with OpenCode
const plugins = [HuimaAuthPlugin]
```

### Provider Usage

```typescript
import { createHuima } from "@huimacode/huima-gateway"

const provider = createHuima({
  huimacodeToken: process.env.HUIMACODE_API_KEY,
  huimacodeOrganizationId: "org-123",
})

const model = provider.languageModel("anthropic/claude-sonnet-4")
```

### API Access

```typescript
import { fetchProfile, fetchBalance } from "@huimacode/huima-gateway"

const profile = await fetchProfile(token)
const balance = await fetchBalance(token)
```

## License

MIT
