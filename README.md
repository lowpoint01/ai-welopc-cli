<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="WelOPC CLI"/></h1>

<p align="center"><b>简体中文</b>　 /　 <a href="README_EN.md">English</a></p>

**在项目里装入五种 Agent 工作流，给人留一份操作指南，给工具留一份 JSON 清单。**

[`@ai-welopc/cli@0.1.4`](https://www.npmjs.com/package/@ai-welopc/cli) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

![WelOPC CLI · add](docs/readme/demo.gif)

*根据本地命令的实际输出重排演示，路径已缩短，部分输出已省略。*

## 快速开始

在空目录中试用，避免覆盖同名工作区文件。

```bash
npx @ai-welopc/cli@0.1.4 list
npx @ai-welopc/cli@0.1.4 add opc-content-factory
```

安装内容工厂后，打开 `WELOPC_OPC_CONTENT_FACTORY.md`。对应的机器可读清单位于 `.welopc/packs/opc-content-factory.json`。

## 选择场景包

| 场景包 | 生成的指南 | 用途 |
| --- | --- | --- |
| `opc-aihot` | `WELOPC_OPC_AIHOT.md` | 趋势与日报 |
| `opc-selfmedia` | `WELOPC_OPC_SELFMEDIA.md` | 选题与复盘 |
| `opc-content-factory` | `WELOPC_OPC_CONTENT_FACTORY.md` | 公众号图文 |
| `opc-womenswear-tryon-video-factory` | `WELOPC_OPC_WOMENSWEAR_TRYON_VIDEO_FACTORY.md` | 试穿与成本 |
| `opc-drama-agent` | `WELOPC_OPC_DRAMA_AGENT.md` | 短剧制作 |


```bash
npx @ai-welopc/cli@0.1.4 add opc-aihot
npx @ai-welopc/cli@0.1.4 add opc-selfmedia
npx @ai-welopc/cli@0.1.4 add opc-content-factory
npx @ai-welopc/cli@0.1.4 add opc-womenswear-tryon-video-factory
npx @ai-welopc/cli@0.1.4 add opc-drama-agent
```

每个命令还会写入 `.welopc/packs/<name>.json`。再次安装会覆盖清单和指南，请先备份手工修改。两个 CLI 都提供 `welopc` 命令，建议使用上面的带版本命令，避免全局安装冲突。

查看另一个版本 → [welopc-cli](https://github.com/lowpoint01/welopc-cli) · [src/packs.mjs](src/packs.mjs) · [npm test](test/cli.test.mjs)

---

从源码复现演示 · [bin/welopc.js](bin/welopc.js)

```bash
node bin/welopc.js add opc-content-factory
```
