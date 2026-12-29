# @ai-welopc/cli

WelOPC 场景包安装器，支持列出场景包并为 Agent 工作目录安装所需文件。

[npm · @ai-welopc/cli@0.1.4](https://www.npmjs.com/package/@ai-welopc/cli) · [MIT](LICENSE) · [WelOPC](https://github.com/lowpoint01/welopc.com)

本仓库以 npm 公开发行版 `0.1.4` 为起点。运行环境为 Node.js 18 或更高版本。

两个 CLI 使用相同的命令名。可用 `npx @ai-welopc/cli@0.1.4 list` 明确选择这个版本，避免全局安装冲突。运行 `npm test` 检查场景包索引。

WelOPC scenario pack installer for OpenClaw and agent workflows.

## Install Scenario Packs

```bash
npx @ai-welopc/cli add opc-content-factory
npx @ai-welopc/cli add opc-womenswear-tryon-video-factory
npx @ai-welopc/cli add opc-drama-agent
npx @ai-welopc/cli add opc-aihot
npx @ai-welopc/cli add opc-selfmedia
```

Content factory creates:

- `.welopc/packs/opc-content-factory.json`
- `WELOPC_OPC_CONTENT_FACTORY.md`

Womenswear try-on video factory creates:

- `.welopc/packs/opc-womenswear-tryon-video-factory.json`
- `WELOPC_OPC_WOMENSWEAR_TRYON_VIDEO_FACTORY.md`

Drama Agent creates:

- `.welopc/packs/opc-drama-agent.json`
- `WELOPC_OPC_DRAMA_AGENT.md`

AIHOT creates:

- `.welopc/packs/opc-aihot.json`
- `WELOPC_OPC_AIHOT.md`

Self-media OPC creates:

- `.welopc/packs/opc-selfmedia.json`
- `WELOPC_OPC_SELFMEDIA.md`

The AIHOT scenario pack connects agents to WelOPC AIHOT:

- AI热点雷达读取
- 趋势判断与归纳
- 日报周报生成
- 选题引用与素材沉淀

The Drama Agent scenario pack connects agents to:

- 小说/主题到短剧主线拆解
- 角色卡与人物一致性资产
- 4K 视觉母版与安全代理图
- 分镜、机位与运镜提示词
- 4-5 秒视频节点打包
- TTS、BGM、SFX 声音分层
- 字幕、自动剪辑与全模态 review

The self-media OPC scenario pack connects agents to:

- 热点输入
- 关键词追踪
- 竞品拆解
- 改写产出
- 复盘回填

Docs: https://welopc.com/ai-hot/agent/
