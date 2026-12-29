import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const API_BASE = "https://welopc.com/ai-hot/api/public";

const PACKS = [
  {
    name: "opc-content-factory",
    title: "OPC 内容工厂",
    command: "npx @ai-welopc/cli add opc-content-factory",
    directCommand: "npx @ai-welopc/opc-content-factory init \"女装带货 OPC 文章\" --root ./articles",
    packageName: "@ai-welopc/opc-content-factory",
    guideFile: "WELOPC_OPC_CONTENT_FACTORY.md",
    homepage: "https://welopc.com/",
    apiBase: API_BASE,
    sourceSkill: "opc-content-factory",
    description: "把公众号链接、商品图、工作流 demo 或文章截图拆解成可发布的图文内容包，生成 HTML 审稿页、配图提示词和公众号草稿箱导入准备文件。",
    capabilities: [
      "公众号链接自动提取",
      "图片理解与提示词反推",
      "公众号格式与内容框架",
      "文章配图脚本",
      "HTML 主交付",
      "公众号草稿箱 dry-run"
    ],
    scripts: [
      "npx @ai-welopc/opc-content-factory init \"女装带货 OPC 文章\" --root ./articles",
      "npx @ai-welopc/opc-content-factory extract \"https://mp.weixin.qq.com/s/...\" --out ./articles/demo/source",
      "npx @ai-welopc/opc-content-factory push-draft --title \"标题\" --digest \"摘要\" --html-file ./wechat_draft.html --cover-image ./cover.png --out ./draft/wechat_draft_payload.json"
    ],
    usageNotes: [
      "默认以 HTML 审稿页作为主交付，Markdown 只作为辅助归档。",
      "公众号链接应先自动提取正文、图片和元数据，再进入图片理解与提示词反推。",
      "草稿箱接口只做 dry-run 或创建草稿，不自动发布、不群发。",
      "公开内容避免输出密钥、Cookie、token、水印和真实第三方 logo。"
    ]
  },
  {
    name: "opc-womenswear-tryon-video-factory",
    title: "OPC 女装试穿带货视频工厂",
    command: "npx @ai-welopc/cli add opc-womenswear-tryon-video-factory",
    directCommand: "npx @ai-welopc/opc-womenswear-tryon-video-factory init ./projects/womenswear-tryon-video-case",
    packageName: "@ai-welopc/opc-womenswear-tryon-video-factory",
    guideFile: "WELOPC_OPC_WOMENSWEAR_TRYON_VIDEO_FACTORY.md",
    homepage: "https://welopc.com/",
    apiBase: API_BASE,
    sourceSkill: "opc-womenswear-tryon-video-factory",
    description: "把女装商品图、人物参考、穿搭图、走秀/开箱/卖点展示模板拆成可复用的多镜头试穿带货视频生产工作流，覆盖服装一致性、分镜、运镜、口播、BGM/SFX、抽帧复核、成本账本和脱敏交付。",
    capabilities: [
      "女装商品图和穿搭图拆解",
      "人物参考与服装参考分离锁定",
      "走秀/开箱/卖点展示模板反推",
      "多镜头分镜和运镜提示词",
      "单镜头视频生成提示词",
      "TTS、BGM、SFX 声音分层",
      "抽帧复核和返工判断",
      "视频模型成本估算",
      "公开场景包脱敏审计"
    ],
    scripts: [
      "npx @ai-welopc/opc-womenswear-tryon-video-factory init ./projects/womenswear-tryon-video-case",
      "npx @ai-welopc/opc-womenswear-tryon-video-factory cost --clips 5 --duration 4 --width 720 --height 1280 --fps 24 --price-rmb-per-mtoken 46",
      "npx @ai-welopc/opc-womenswear-tryon-video-factory audit ./projects/womenswear-tryon-video-case",
      "node .welopc/packs/opc-womenswear-tryon-video-factory/scripts/build-shot-prompts.mjs ./multishot_plan.json ./prompts"
    ],
    usageNotes: [
      "商品参考是最高优先级：颜色、品类、领口、肩带、腰线、下摆和关键细节必须锁定。",
      "人物参考只作为授权角色或虚拟角色方向，不把真人素材、客户路径、任务 ID 或密钥写进公开包。",
      "模板视频只反推节奏、镜头距离、转身/走位/手部展示和剪辑逻辑，不复制未授权人物或品牌元素。",
      "单镜头优先 2-4 秒短动作，生成后抽帧复核，再决定重跑或进入剪辑。",
      "口播、BGM、SFX 分轨后期处理，不依赖视频模型原声。",
      "不承诺绕过审核或风控；通过商品展示合规、素材脱敏和复核清单降低返工。"
    ]
  },
  {
    name: "opc-drama-agent",
    title: "AI 短剧 Agent",
    command: "npx @ai-welopc/cli add opc-drama-agent",
    directCommand: "npx welopc-opc-drama-agent init ./projects/drama-agent",
    packageName: "welopc-opc-drama-agent",
    guideFile: "WELOPC_OPC_DRAMA_AGENT.md",
    homepage: "https://welopc.com/",
    apiBase: API_BASE,
    sourceSkill: "welopc-opc-drama-agent",
    description: "把小说、主题或剧情大纲拆成可复用的 AI 短剧 Agent 生产链路，覆盖角色卡、视觉资产、分镜、视频节点、TTS、BGM/SFX、字幕、自动剪辑、全模态 review 和发布包。",
    capabilities: [
      "小说/主题到短剧主线拆解",
      "角色卡与人物一致性资产",
      "4K 视觉母版与安全代理图",
      "分镜、机位与运镜提示词",
      "4-5 秒视频节点打包",
      "Seedance-compatible 视频任务结构",
      "TTS、BGM、SFX 声音分层",
      "字幕、自动剪辑与全模态 review",
      "token 成本账本与发布包沉淀"
    ],
    scripts: [
      "npx welopc-opc-drama-agent init ./projects/drama-agent",
      "welopc drama new --topic \"一个外门弟子进入仙门的第一天\" --out ./projects/demo",
      "welopc drama images --project ./projects/demo",
      "welopc drama render-packed --project ./projects/demo --resolution 720p --execute",
      "welopc drama voice --project ./projects/demo --provider volcengine --execute",
      "welopc drama compose --project ./projects/demo --execute"
    ],
    usageNotes: [
      "这不是抽卡包，而是把小说改短剧拆成可执行、可回写、可复用的 Agent 状态机。",
      "默认只生成计划；视频和 TTS 等付费调用必须显式 execute。",
      "人物近脸、儿童正脸或隐私风险参考图要用 4K 安全代理图，不用低清图硬绕。",
      "视频模型原声不进最终成片，最终声音由角色 TTS、弱旁白、BGM、SFX 和环境声后期混音。",
      "短镜头先打包成 4-5 秒视频节点，再在剪辑阶段裁切；不要为了省 token 让镜头没表达完就切。",
      "公开发布包必须脱敏：不含密钥、cookie、私有路径、用户原始对话、第三方敏感平台名或未授权素材。"
    ]
  },
  {
    name: "opc-aihot",
    title: "AI资讯情报",
    command: "npx @ai-welopc/cli add opc-aihot",
    guideFile: "WELOPC_OPC_AIHOT.md",
    homepage: "https://welopc.com/ai-hot/agent/",
    apiBase: API_BASE,
    description: "接入 WelOPC AIHOT 热点雷达，用于 AI资讯、趋势判断、日报周报、选题引用和 Agent 情报。",
    capabilities: [
      "AI热点雷达读取",
      "趋势判断与归纳",
      "日报周报生成",
      "选题引用与素材沉淀"
    ],
    scripts: [
      "python scripts/latest.py --channel all --mode selected --limit 10 --format markdown",
      "python scripts/daily.py --format markdown",
      "python scripts/search.py \"Claude Code\" --channel all --mode all --limit 20 --format json",
      "python scripts/stats.py --format json"
    ],
    usageNotes: [
      "Treat AIHOT as a content capability source, not a complete market database.",
      "Prefer selected/high-signal results by default.",
      "Keep source URLs and timestamps when generating reports, topics, or trend judgments."
    ]
  },
  {
    name: "opc-selfmedia",
    title: "自媒体 OPC 运营工作台",
    command: "npx @ai-welopc/cli add opc-selfmedia",
    guideFile: "WELOPC_OPC_SELFMEDIA.md",
    homepage: "https://welopc.com/",
    apiBase: API_BASE,
    sourceSkill: "welopc-self-media-opc-skill",
    description: "把自媒体运营中重复的选题、关键词追踪、竞品拆解、改写产出和发布复盘组织成一套 Agent 可执行的 OPC 工作台。",
    capabilities: [
      "热点输入",
      "关键词追踪",
      "竞品拆解",
      "改写产出",
      "复盘回填",
      "视频化路由"
    ],
    scripts: [
      "python scripts/latest.py --channel opcSolo --mode selected --limit 10 --format markdown",
      "python scripts/search.py \"OPC\" --channel all --mode all --limit 20 --format json",
      "python scripts/daily.py --format markdown",
      "python scripts/stats.py --format json"
    ],
    usageNotes: [
      "先固定关键词、时间窗和平台类型，再让 Agent 执行选题判断。",
      "把标题、封面、首屏、评论区和账号主页作为现场证据，不只看指标表格。",
      "每次发布后回填开头、评论需求词和下一轮修改点，让复盘结果进入下一轮输入。",
      "AIHOT 可作为趋势层补充，GitHub 或平台数据可作为近端平台层输入。"
    ]
  }
];

export function listPacks() {
  return PACKS.map((pack) => ({ ...pack, capabilities: [...pack.capabilities], scripts: [...pack.scripts] }));
}

export function findPack(name) {
  return listPacks().find((pack) => pack.name === name);
}

function packManifest(pack) {
  return {
    name: pack.name,
    title: pack.title,
    command: pack.command,
    directCommand: pack.directCommand,
    packageName: pack.packageName,
    description: pack.description,
    homepage: pack.homepage,
    apiBase: pack.apiBase,
    sourceSkill: pack.sourceSkill,
    capabilities: pack.capabilities,
    scripts: pack.scripts,
    installedAt: new Date().toISOString()
  };
}

function packGuide(pack) {
  return `# ${pack.title} (${pack.name})

${pack.description}

## Public API

- Base: ${pack.apiBase}
- Agent docs: ${pack.homepage}

## Capabilities

${pack.capabilities.map((item) => `- ${item}`).join("\n")}

## Suggested Agent Commands

${pack.scripts.map((item) => `\`\`\`bash\n${item}\n\`\`\``).join("\n\n")}

## Usage Notes

${pack.usageNotes.map((item) => `- ${item}`).join("\n")}
`;
}

export async function installPack(name, options = {}) {
  const pack = findPack(name);
  if (!pack) {
    throw new Error(`Unknown WelOPC scenario pack: ${name}`);
  }

  const cwd = options.cwd || process.cwd();
  const packDir = path.join(cwd, ".welopc", "packs");
  const manifestPath = path.join(packDir, `${pack.name}.json`);
  const guidePath = path.join(cwd, pack.guideFile);

  await mkdir(packDir, { recursive: true });
  await writeFile(manifestPath, `${JSON.stringify(packManifest(pack), null, 2)}\n`, "utf8");
  await writeFile(guidePath, packGuide(pack), "utf8");

  return {
    pack,
    files: [manifestPath, guidePath]
  };
}
