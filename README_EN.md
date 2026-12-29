<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="WelOPC CLI"/></h1>

<p align="center"><a href="README.md">简体中文</a>　 /　 <b>English</b></p>

**Give your agent a JSON manifest and your team a readable guide for any of five workflows.**

[`@ai-welopc/cli@0.1.4`](https://www.npmjs.com/package/@ai-welopc/cli) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

How do you give every new project the same starting instructions? WelOPC CLI keeps five workflows in a searchable catalog. Selecting one writes a Markdown guide for the team and a JSON manifest with capabilities, example commands and source information for the agent.

> The local commands are `list` and `add`. Installation writes integration files. The corresponding packages or services handle collection, writing and video production.

[Quick start](#quick-start) · [How it works](#how-it-works) · [Walkthrough](#walkthrough) · [Troubleshooting](#troubleshooting)

![WelOPC CLI · add](docs/readme/demo.gif)

*Animated replay of local command output, with shortened paths and selected results.*

## Quick start

Use an empty directory to avoid overwriting existing workspace files.

```bash
npx @ai-welopc/cli@0.1.4 list
npx @ai-welopc/cli@0.1.4 add opc-content-factory
```

Open `WELOPC_OPC_CONTENT_FACTORY.md` after installation. The machine-readable manifest is in `.welopc/packs/opc-content-factory.json`.

## Choose a pack

| Pack | Generated guide | Use |
| --- | --- | --- |
| `opc-aihot` | `WELOPC_OPC_AIHOT.md` | Trend reports |
| `opc-selfmedia` | `WELOPC_OPC_SELFMEDIA.md` | Editorial planning |
| `opc-content-factory` | `WELOPC_OPC_CONTENT_FACTORY.md` | WeChat articles |
| `opc-womenswear-tryon-video-factory` | `WELOPC_OPC_WOMENSWEAR_TRYON_VIDEO_FACTORY.md` | Fashion shot planning |
| `opc-drama-agent` | `WELOPC_OPC_DRAMA_AGENT.md` | Short drama production |

```bash
npx @ai-welopc/cli@0.1.4 add opc-aihot
npx @ai-welopc/cli@0.1.4 add opc-selfmedia
npx @ai-welopc/cli@0.1.4 add opc-content-factory
npx @ai-welopc/cli@0.1.4 add opc-womenswear-tryon-video-factory
npx @ai-welopc/cli@0.1.4 add opc-drama-agent
```

Each command also writes `.welopc/packs/<name>.json`. Reinstallation overwrites the manifest and guide. Back up local edits first. Both CLIs expose `welopc`, so use the versioned invocations above to avoid global command collisions.

Compare editions → [welopc-cli](https://github.com/lowpoint01/welopc-cli) · [src/packs.mjs](src/packs.mjs) · [npm test](test/cli.test.mjs)

## How it works

```mermaid
flowchart LR
  Catalog --> Selection --> Manifest
  Selection --> Guide
  Guide --> Workflow
```

The registry is embedded in the package. The first `npx` invocation may download it from npm. Once loaded, catalog lookup and file creation happen locally.

| Entry | Operation | Result |
| --- | --- | --- |
| [bin/welopc.js](bin/welopc.js) | Parse the command and pack name | Print rows or written paths |
| [src/packs.mjs](src/packs.mjs) | Match an exact pack name | Return descriptions, uses and examples |
| `installPack(name, { cwd })` | Write to the supplied directory or current working directory | Return `pack` and `files` |

## Walkthrough

### add Content Factory to a project

Suppose your team runs a weekly newsletter. You want an agent to discover the article workflow while editors can read the instructions. From this repository, list the catalog, then create an isolated example workspace.

```bash
node bin/welopc.js list
node --input-type=module -e "import {installPack} from './src/packs.mjs'; console.log((await installPack('opc-content-factory',{cwd:'./weekly'})).files)"
node -p "require('./weekly/.welopc/packs/opc-content-factory.json').packageName"
```

The last line should print `@ai-welopc/opc-content-factory`. Read `weekly/WELOPC_OPC_CONTENT_FACTORY.md`. To create the article folders, follow the separate [Content Factory](https://github.com/lowpoint01/ai-welopc-opc-content-factory) `init` instructions.

## Reading the manifest

Use `name` for matching, `capabilities` for supported tasks, `scripts` for command examples and `installedAt` for the generation time. Treat `packageName` and `directCommand` as optional. AIHOT and self-media have no standalone package name.

Production packs also cover [fashion video](https://github.com/lowpoint01/ai-welopc-opc-womenswear-tryon-video-factory) and [short drama](https://github.com/lowpoint01/welopc-opc-drama-agent). [Writing Method](https://github.com/lowpoint01/ai-welopc-writing-method-scene-pack) has its own entry point outside the five-item catalog.

## Troubleshooting

**Missing `scripts/latest.py`?** The guide references a companion AIHOT environment. The installer creates Markdown and JSON only. Consult the [WelOPC project](https://github.com/lowpoint01/welopc.com) for data sources and deployment options.

**Unknown WelOPC scenario pack?** Run `list` with the same version and copy the exact first column. Package names and pack IDs differ. After editing the registry, run `npm test` from the checkout to check uniqueness and lookup.

---

Reproduce the demo from a checkout · [bin/welopc.js](bin/welopc.js)

```bash
node bin/welopc.js add opc-content-factory
```
