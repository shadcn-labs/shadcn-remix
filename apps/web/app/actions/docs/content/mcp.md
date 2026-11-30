---
title: MCP
description: Install components from this registry with your AI coding agent via the shadcn MCP server.
---

The [shadcn MCP server](https://ui.shadcn.com/docs/mcp) lets AI coding agents browse and install registry items for you. Point it at this registry and you can ask for “the button and dialog components” and the agent runs the install.

## Configure the registry

Add this registry to your project’s `components.json` under `registries`:

```json title="components.json"
{
  "registries": {
    "@shadcn-remix": "{{origin}}/r/{name}.json"
  }
}
```

## Add the MCP server

::::tabs

:::tab[Claude Code]

Run the shadcn MCP init command, or add the server to `.mcp.json` manually:

::command{args="shadcn@latest mcp init --client claude"}

```json title=".mcp.json"
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

:::

:::tab[Cursor]

Run the shadcn MCP init command, or add the server to `.cursor/mcp.json` manually:

::command{args="shadcn@latest mcp init --client cursor"}

```json title=".cursor/mcp.json"
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["-y", "shadcn@latest", "mcp"]
    }
  }
}
```

:::

:::tab[VS Code]

Run the shadcn MCP init command, or add the server to `.vscode/mcp.json` manually:

::command{args="shadcn@latest mcp init --client vscode"}

```json title=".vscode/mcp.json"
{
  "servers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

:::

::::

## Use it

Once configured, prompt your agent naturally:

```text
Show me the components available in the @shadcn-remix registry.
Add the dialog and dropdown-menu components to my project.
```

The agent reads each item’s JSON, installs the npm dependencies, and writes the sources into `app/ui/` — the same result as running the CLI yourself.

:::callout
The MCP server reads the registries from `components.json`. Make sure the `@shadcn-remix` entry above is present before starting your agent.
:::

## Docs for LLMs

Agents that read documentation directly can start from [/llms.txt](/llms.txt), an index of every page, or fetch all of it at once from [/llms-full.txt](/llms-full.txt). Append `.md` to any docs URL for its markdown, like [/docs/installation.md](/docs/installation.md).
