Use Huima Code directly from your terminal for maximum flexibility.

### Install via npm

```bash
npm install -g @huimacode/cli
```

### Older CPUs (No AVX Support)

If you're running on an older CPU without AVX support (e.g., Intel Xeon Nehalem, AMD Bulldozer, or older), the CLI may crash with "Illegal instruction". In that case, download the **baseline** variant from GitHub releases:

1. Go to [Huima Releases](https://github.com/Huima-Org/huimacode/releases)
2. Download the `-baseline` variant for your platform:
   - Linux x64: `huima-linux-x64-baseline.tar.gz`
   - macOS x64: `huima-darwin-x64-baseline.zip`
   - Windows x64: `huima-windows-x64-baseline.zip`
3. Extract and run the `huima` binary directly

### Verify Installation

```bash
huima --version
```
