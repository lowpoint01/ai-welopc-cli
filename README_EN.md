<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="WelOPC CLI"/></h1>

<p align="center"><a href="README.md">简体中文</a>　 /　 <b>English</b></p>

**Give your agent a JSON manifest and your team a readable guide for any of five workflows.**

[`@ai-welopc/cli@0.1.4`](https://www.npmjs.com/package/@ai-welopc/cli) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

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

---

Reproduce the demo from a checkout · [bin/welopc.js](bin/welopc.js)

```bash
node bin/welopc.js add opc-content-factory
```
