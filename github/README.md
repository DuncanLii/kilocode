# Huima GitHub Action

A GitHub Action that integrates [Huima AI](https://huima.ai) directly into your GitHub workflow.

Mention `/huima` or `/kc` in your comment, and Huima will execute tasks within your GitHub Actions runner.

## Features

#### Explain an issue

Leave the following comment on a GitHub issue. Huima will read the entire thread, including all comments, and reply with a clear explanation.

```
/huima explain this issue
```

#### Fix an issue

Leave the following comment on a GitHub issue. Huima will create a new branch, implement the changes, and open a PR with the changes.

```
/huima fix this
```

#### Review PRs and make changes

Leave the following comment on a GitHub PR. Huima will implement the requested change and commit it to the same PR.

```
Delete the attachment from S3 when the note is removed /kc
```

#### Review specific code lines

Leave a comment directly on code lines in the PR's "Files" tab. Huima will automatically detect the file, line numbers, and diff context to provide precise responses.

```
[Comment on specific lines in Files tab]
/kc add error handling here
```

When commenting on specific lines, Huima receives:

- The exact file being reviewed
- The specific lines of code
- The surrounding diff context
- Line number information

This allows for more targeted requests without needing to specify file paths or line numbers manually.

## Installation

Run the following command in the terminal from your GitHub repo:

```bash
huima github install
```

This will walk you through installing the HuimaConnect GitHub app, creating the workflow, and setting up secrets.

### Manual Setup

1. Install the HuimaConnect GitHub app at https://github.com/apps/huimaconnect. Make sure it is installed on the target repository.

2. Add the following workflow file to `.github/workflows/huima.yml` in your repo. Set the appropriate `model` and required API keys.

   ```yml
   name: huima

   on:
     issue_comment:
       types: [created]
     pull_request_review_comment:
       types: [created]

   jobs:
     huima:
       if: |
         contains(github.event.comment.body, '/kc') ||
         contains(github.event.comment.body, '/huima')
       runs-on: ubuntu-latest
       permissions:
         id-token: write
         contents: write
         pull-requests: write
         issues: write
       steps:
         - name: Checkout repository
           uses: actions/checkout@v6
           with:
             persist-credentials: false

         - name: Run Huima
           uses: Huima-Org/huimacode/github@latest
           with:
             model: huima/claude-sonnet-4-20250514
             huima_api_key: ${{ secrets.HUIMA_API_KEY }}
             huima_org_id: ${{ secrets.HUIMA_ORG_ID }}
   ```

3. Store the API keys in secrets. In your organization or project **settings**, expand **Secrets and variables** on the left and select **Actions**. Add `HUIMA_API_KEY` and `HUIMA_ORG_ID`.

## Configuration

### Inputs

- `model` (required) - The AI model to use (e.g., `huima/claude-sonnet-4-20250514`)
- `huima_api_key` (optional) - Huima API key for gateway authentication
- `huima_org_id` (optional) - Huima organization ID
- `agent` (optional) - Agent to use. Must be a primary agent.
- `share` (optional) - Share the Huima session (defaults to true for public repos)
- `prompt` (optional) - Custom prompt to override the default prompt
- `mentions` (optional) - Comma-separated list of trigger phrases (defaults to `/huima,/kc`)
- `use_github_token` (optional) - Use GITHUB_TOKEN directly instead of Huima App token exchange (defaults to `false`)
- `oidc_base_url` (optional) - Base URL for OIDC token exchange API (defaults to `https://api.huima.ai`)

### Using Other Providers

You can also use other AI providers by setting their API keys:

```yml
- name: Run Huima
  uses: Huima-Org/huimacode/github@latest
  with:
    model: anthropic/claude-sonnet-4-20250514
  env:
    ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

## Support

If you encounter issues or have feedback, please create an issue at https://github.com/Huima-Org/huimacode/issues.

## Development

This directory contains the composite GitHub Action definition. The actual implementation is in the Huima CLI (`packages/opencode/src/cli/cmd/github.ts`).

To test locally, see the main [AGENTS.md](../AGENTS.md) for development instructions.
