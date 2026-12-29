<h1 align="center"><img src="docs/readme/banner.svg" width="100%" alt="WelOPC CLI"/></h1>

<p align="center"><b>简体中文</b>　 /　 <a href="README_EN.md">English</a></p>

**在项目里装入五种 Agent 工作流，给人留一份操作指南，给工具留一份 JSON 清单。**

[`@ai-welopc/cli@0.1.4`](https://www.npmjs.com/package/@ai-welopc/cli) · Node.js 18+ · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

团队有五种工作流程，怎样让每个新项目都从相同的说明开始？WelOPC CLI 把场景定义放进一个可查询的目录。选定场景后，项目根目录得到一份 Markdown 指南，Agent 则能从 JSON 读取能力、示例命令和来源。

> 本地执行 `list` 和 `add`。安装器只生成接入文件，文档中的采集、写稿和视频任务由对应的独立包或服务执行。

[快速开始](#快速开始) · [工作原理](#工作原理) · [实战](#实战) · [常见问题](#常见问题)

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

## 工作原理

```mermaid
flowchart LR
  Catalog[场景目录] --> Selection[选择场景] --> Manifest[JSON清单]
  Selection[选择场景] --> Guide[操作指南]
  Guide[操作指南] --> Workflow[后续工作流]
```

这个流程从本地场景表读取定义。第一次使用 `npx` 可能需要下载 npm 包。包加载完成后，列出场景和生成文件都在本地进行。

| 入口 | 行为 | 结果 |
| --- | --- | --- |
| [bin/welopc.js](bin/welopc.js) | 解析命令和场景名 | 打印列表或写入路径 |
| [src/packs.mjs](src/packs.mjs) | 按完整名称查找场景 | 返回场景描述、用途与示例 |
| `installPack(name, { cwd })` | 写入指定目录，默认当前目录 | 返回 `pack` 和 `files` |

## 实战

### 把内容工厂接入已有项目

假设你负责周刊，希望让 Agent 知道如何准备文章，同时保留团队可以直接阅读的说明。先在仓库根目录运行下列命令。第一个命令只列出可用场景，第二个在新目录里写入接入文件。

```bash
node bin/welopc.js list
node --input-type=module -e "import {installPack} from './src/packs.mjs'; console.log((await installPack('opc-content-factory',{cwd:'./weekly'})).files)"
node -p "require('./weekly/.welopc/packs/opc-content-factory.json').packageName"
```

最后一行应显示 `@ai-welopc/opc-content-factory`。打开 `weekly/WELOPC_OPC_CONTENT_FACTORY.md` 核对用途。需要创建文章目录时，再进入 [内容工厂](https://github.com/lowpoint01/ai-welopc-opc-content-factory) 执行其 `init` 命令。

## 如何读取清单

`name` 用于匹配场景，`capabilities` 描述用途，`scripts` 保存示例命令，`installedAt` 记录生成时间。`packageName` 与 `directCommand` 是可选字段。AIHOT 和自媒体场景没有独立包名，读取时要处理字段缺失。

制作类场景还包括 [试穿视频](https://github.com/lowpoint01/ai-welopc-opc-womenswear-tryon-video-factory) 与 [短剧](https://github.com/lowpoint01/welopc-opc-drama-agent)。[写作方法包](https://github.com/lowpoint01/ai-welopc-writing-method-scene-pack) 有自己的入口，当前五项列表中没有它。

## 常见问题

**找不到 `scripts/latest.py`？** 指南引用的是配套 AIHOT 环境中的脚本。`add` 只创建 Markdown 与 JSON。先检查 [WelOPC 主项目](https://github.com/lowpoint01/welopc.com) 的数据来源和部署说明，再选择自己的数据接入方式。

**出现 `Unknown WelOPC scenario pack`？** 运行相同版本的 `list`，复制第一列的完整名称。不要把 npm 包名当作场景名。修改场景表后，在源码根目录执行 `npm test` 检查名称是否唯一且可查。

---

从源码复现演示 · [bin/welopc.js](bin/welopc.js)

```bash
node bin/welopc.js add opc-content-factory
```
