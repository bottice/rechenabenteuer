# RechenAbenteuer 完整复现开发 Prompt（中文版）

你是一名资深全栈产品工程师、儿童教育产品设计师和前端视觉设计师。请从零实现一个名为 **RechenAbenteuer** 的德国小学二年级数学在线练习 Web App。目标用户是德国巴伐利亚州小学二年级学生。应用需要兼顾儿童友好、数学准确、数据可追踪、移动端可用和本地可运行。

请直接完成产品设计、前后端开发、数据准备、自动化测试与文档，不要只提供静态设计稿或伪代码。所有核心功能都必须真实可操作。

---

## 一、产品目标

创建一个以德国日常生活场景为背景的数学练习应用。每轮练习包含：

- 一张与场景匹配的原创水彩插画；
- 两块包含解题信息的信息板；
- 五道相互关联但能够独立作答的数学题；
- 任务完成进度；
- 正误反馈与提示；
- 历史记录；
- 动物贴纸奖励。

学生打开应用后应立即从本地题库随机进入一轮练习，而不是自动调用 AI。完成五道题后，该轮练习加入历史记录并获得一枚动物贴纸。下一轮继续从本地题库随机选择。只有用户主动点击 **Neue AI-Aufgaben** 时才调用 OpenAI API 生成新场景和新题目。

应用界面及所有面向学生的内容使用简短、自然、符合德国小学二年级水平的德语。代码、开发文档和数据字段可以使用英文。

---

## 二、技术栈

使用以下技术：

- React 19；
- React Router；
- Vite；
- Express；
- Node.js 22；
- lucide-react 图标；
- OpenAI Node SDK；
- Playwright；
- 原生 CSS，不依赖大型 UI 框架；
- JSON 文件作为题库与历史记录存储。

推荐项目结构：

```text
src/
  components/
  data/
  pages/
  App.jsx
  main.jsx
  styles.css
server/
  index.js
  generateAiRound.js
  validateRound.js
  roundSchema.js
  questionBankStore.js
  historyStore.js
data/
  question-bank/rounds.json
  history/scenes/
public/
  assets/
    rewards/
runtime/
  generated/
tests/
docs/
```

开发环境由 Express 启动 Vite middleware，生产环境由 Express 同源提供 `dist/` 和 `/api/*`，避免跨域配置。

建议 npm 命令：

```json
{
  "dev": "node --env-file-if-exists=.env server/index.js",
  "build": "vite build",
  "start": "NODE_ENV=production node --env-file-if-exists=.env server/index.js",
  "pretest:e2e": "npm run build",
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui"
}
```

---

## 三、数学与教学规则

所有题目必须符合以下要求：

- 面向巴伐利亚州小学二年级；
- 题目使用简短、自然、易懂的德语；
- 使用儿童熟悉的日常生活场景；
- 加法和减法结果限定在 0–100；
- 不能出现负数结果；
- 乘法因数限定在 1–10；
- 默认不使用除法；
- 多步骤计算最多三步；
- 金额默认使用整数欧元；
- 每道题只能有一个明确答案；
- 所有解题必需信息必须出现在场景信息板或题干中；
- 每轮恰好五道题；
- 每个答案都必须由程序重新计算验证，不能直接信任 AI 给出的答案。

五道题建议形成以下组合：

1. `read`：读取信息板；
2. `money`：购物、门票或价格计算；
3. `steps`：两到三步的加减法情境题；
4. `multiply`：生活场景中的乘法；
5. `check`：开放思考题，例如“Kann das stimmen?”、判断题或多项选择题。

第五题需要比简单计算更有思考性，可使用：

- 判断某个说法是否可能；
- 在多个算式中选择正确算式；
- 找出满足条件的组合；
- 比较两种方案；
- 根据第二题反向推理；
- 判断给定数量或价格是否合理。

支持三种回答类型：

- `number`：输入数字；
- `binary`：选择 `ja` 或 `nein`；
- `multiple`：从最多四个选项中选择。

---

## 四、每轮题目的数据结构

每个场景/练习轮次至少使用如下结构：

```json
{
  "bankId": "稳定的内容哈希 ID",
  "source": "curated",
  "title": "Besuch im Tierpark",
  "sceneAlt": "Illustrierter Eingang eines Tierparks",
  "sceneImage": "/assets/tierpark-scene.png",
  "imagePrompt": "可选，AI 图片生成提示",
  "boards": [
    {
      "title": "Öffnungszeiten",
      "rows": [
        { "label": "Winter", "value": "10–16 Uhr" },
        { "label": "Sommer", "value": "10–18 Uhr" }
      ]
    },
    {
      "title": "Eintritt",
      "rows": [
        { "label": "Erwachsene", "value": "6 €" },
        { "label": "Kinder", "value": "4 €" }
      ]
    }
  ],
  "tasks": [
    {
      "type": "money",
      "prompt": "Mia besucht mit ihrer Mutter und zwei Geschwistern den Tierpark. Wie viel kostet der Eintritt zusammen?",
      "answer": "18",
      "suffix": "€",
      "hint": "Rechne zuerst den Eintritt für die drei Kinder aus.",
      "equationTokens": ["1", "×", "6 €", "+", "3", "×", "4 €", "="],
      "requireEquationInputs": true,
      "responseType": "number",
      "options": [],
      "validation": {
        "numbers": [1, 6, 3, 4],
        "operators": ["*", "+", "*"],
        "claim": 18,
        "correctOption": 0
      }
    }
  ]
}
```

约束：

- `boards` 恰好两块；
- 每块信息板包含 2–4 行；
- `tasks` 恰好五项；
- `type` 只能是 `read`、`money`、`steps`、`multiply`、`check`；
- `responseType` 只能是 `number`、`binary`、`multiple`；
- `operators` 只能使用 `+`、`-`、`*`；
- `options` 最多四项；
- `answer` 存储标准化后的最终答案；
- `validation` 用于服务器端确定性复算；
- `bankId` 使用标题、信息板和题目内容的稳定哈希生成，防止重复。

---

## 五、题库

创建 `/library` 题库页面，并在首次启动时提供至少 15 个经过程序验证的不同生活场景。不能只重复使用动物园、面包店和市场图片；每个场景必须具有内容相符的独立图片。

可使用以下场景或同等级的原创场景：

1. Tierpark；
2. Bäckerei；
3. Wochenmarkt；
4. Bücherei；
5. Hallenbad；
6. Schulfest；
7. Busausflug；
8. Blumenladen；
9. Spielzeugladen；
10. Eisdiele；
11. Bauernhof；
12. Fahrradwerkstatt；
13. Bahnhof；
14. Kinderkino；
15. Sportfest。

题库存储在：

```text
data/question-bank/rounds.json
```

题库页面要求：

- 卡片网格展示所有场景；
- 每张卡片展示匹配图片、标题、`5 Aufgaben · Zahlenraum bis 100`；
- 展示来源标签：`Geprüfte Aufgabe`、`AI-generiert` 或 `Aus dem Verlauf`；
- 支持按标题和题目文本搜索；
- 点击 `Jetzt üben` 后进入 `/?bank=<bankId>`；
- 直接选题后必须从第一题开始；
- 历史中已有的有效场景可以在服务器启动时合并进题库；
- 成功生成的 AI 场景自动加入题库；
- 合并时使用 `bankId` 去重。

应用首次打开 `/` 时：

- 如果当前标签页有未完成练习，从 `sessionStorage` 恢复；
- 否则请求 `/api/question-bank/random`；
- 新一轮必须默认从第一题开始；
- 完成一轮后的“下一个冒险”从题库随机选择，并尽量排除当前 `bankId`；
- 普通随机选题不得调用 OpenAI。

---

## 六、练习页面

桌面端布局：

- 顶部导航栏；
- 左侧主练习区；
- 右侧进度栏；
- 主练习区顶部显示场景标题和 `Zahlenraum bis 100`；
- 中间显示横向水彩场景图，两块半透明信息板覆盖于图片上；
- 下方显示当前题目卡片。

顶部导航包含：

- RechenAbenteuer 品牌；
- `Übungen`；
- `Aufgabenbank`；
- `Verlauf`；
- `Neue AI-Aufgaben`；
- `Belohnungen` 及已获得贴纸数量；
- 连续练习天数的装饰信息；
- 儿童头像。

页面视觉风格：

- 米白色背景；
- 深海军蓝正文；
- 青绿色主按钮与进度色；
- 橙黄色提示色；
- 大圆角白色卡片；
- 柔和阴影；
- 儿童友好但不幼稚；
- 插图采用明亮、温暖的原创水彩儿童绘本风格；
- 不复制教材布局、Logo、角色或原文；
- 灰度状态下仍可辨认；
- 保证文字对比度和键盘可访问性。

### 题目显示和作答

- 标题显示 `Aufgabe X von 5`；
- 显示短德语题干；
- 数字题只提供最终答案输入框；
- 金额题最终输入框旁可显示 `€`；
- 计算题等式左侧不要展示预填数字、运算符或欧元符号；
- 等式左侧仅显示一根足够长的下划线，作为学生自行思考和纸笔计算的空间；
- 下划线不是输入框；
- 正误判定只能依据最后答案框或选择项；
- 不要求学生填写中间算式；
- 数字输入只允许 0–9，最多三位；
- Enter 可以提交；
- 未输入答案时禁用 `Antwort prüfen`；
- 提供 `Tipp anzeigen`；
- 错误时显示友好反馈，并允许 `Noch einmal`；
- 正确时显示 `Richtig! Sehr gut gerechnet.`；
- 不要因为前一道题未完成而禁止访问后续题目。

### 五道题自由切换

五道题之间必须能够任意切换：

- 题目卡顶部提供 1–5 的紧凑切换器；
- 提供上一题、下一题按钮；
- 桌面右侧进度栏的 1–5 也可点击切换；
- 移动端仍须提供完整切换能力；
- 当前题、草稿、答错、已完成四种状态视觉不同；
- 已完成显示勾号；
- 答错显示错误色；
- 已输入但未提交显示草稿状态；
- 切换题目不能丢失答案、提示或反馈；
- 五道题可按任意顺序完成；
- 正确提交后，“Weiter”跳到下一个尚未完成的题目；
- 全部完成后显示 `Nächstes Abenteuer`。

建议用如下状态：

```js
{
  session,
  completionId,
  current,
  answers: {},
  feedbackByTask: {},
  hintsByTask: {},
  completed: [],
  recentTitles: []
}
```

将其存入：

```text
sessionStorage: rechenabenteuer:practice:v3
```

切换到题库、历史或奖励页再返回，进度必须保留。

---

## 七、进度松鼠

右侧 `Dein Fortschritt` 卡片显示：

- 五个可点击步骤；
- `X von 5 geschafft`；
- 一只拿铅笔的可爱松鼠；
- 随进度变化的徽章、轻微动画和鼓励语。

为 0–5 个完成任务设置不同状态，例如：

```text
0：✏️ Los geht's! Du schaffst das.
1：✨ Prima gestartet! Weiter so.
2：⭐ Schon zwei geschafft!
3：🌟 Mehr als die Hälfte!
4：🎉 Nur noch eine Aufgabe!
5：🏆 Runde geschafft! Dein Sticker wartet.
```

变化应通过 CSS 类实现，不需要为每个状态生成不同图片，但应有明显而柔和的缩放、旋转、漂浮、辉光或徽章变化。尊重 `prefers-reduced-motion`。

---

## 八、完成、历史记录和容错

只有五道题全部回答正确后才算完成一轮。不能只依靠前端的 `completed` 数组信任完成状态。

前端完成后提交：

```json
{
  "completionId": "UUID",
  "completedAt": "ISO 时间",
  "round": {},
  "completedTasks": [0, 1, 2, 3, 4],
  "answers": ["...", "...", "...", "...", "..."]
}
```

服务器必须：

- 重新验证整轮题目结构；
- 确认恰好五道题；
- 确认五个索引都已完成；
- 逐项比较标准化后的提交答案与正确答案；
- 未完全正确时返回 400；
- 使用 `completionId` 保证幂等；
- 同一完成事件不得重复写入历史；
- 文件写入采用进程内队列、临时文件和原子重命名。

历史记录存储为：

```text
data/history/scenes/<scene-id>.json
```

按生活场景分类，同一场景的多轮练习存储在同一个文件中。历史初始状态为空，不能预置成“已做过”。

实现路由：

```text
/history
/history/:sceneId
/history/:sceneId/rounds/:roundId
```

历史页要求：

- 只显示真正完成的轮次；
- 按场景分类；
- 场景卡片显示标题、最近图片、完成次数和最近完成时间；
- 场景详情显示该场景的所有完成轮次；
- 轮次详情显示当时的信息板、五道题和正确答案；
- 历史为空时显示友好空状态；
- 提供搜索；
- 提供 `Verlauf löschen` 清空按钮；
- 清空采用二次确认；
- 清空后立即刷新为空状态；
- 清空历史不等于清空题库或贴纸。

为网络失败设计浏览器 outbox：

```text
localStorage: rechenabenteuer:history-outbox:v2
```

完成时先加入 outbox，再请求服务器；写入成功后删除。进入历史页时等待正在进行的写入并重试队列。合并待提交记录到历史 UI 时，也必须先验证它确实完成五道题。

---

## 九、奖励系统

创建 `/rewards` 页面和顶部 `Belohnungen` 导航项。

预先准备 15 张原创圆形可爱动物贴纸：

- Fuchs；
- Panda；
- Koala；
- Hase；
- Bär；
- Katze；
- Hund；
- Eule；
- Igel；
- Pinguin；
- Löwe；
- Waschbär；
- Elefant；
- Frosch；
- Otter。

资源放在：

```text
public/assets/rewards/
```

每完成一轮：

1. 历史记录成功保存；
2. 奖励一枚贴纸；
3. 页面中央或题目区域蹦出放大的圆形贴纸；
4. 显示闪光、弹跳等庆祝效果；
5. 贴纸随后缩小并飞向顶部 `Belohnungen`；
6. 顶部奖励计数更新；
7. 点击导航进入奖励页查看收藏。

奖励规则：

- 使用 `completionId` 防止同一轮重复奖励；
- 优先随机发放尚未获得的贴纸；
- 集齐 15 种后可以重复获得；
- 重复贴纸显示 `×2`、`×3` 等数量；
- 未解锁贴纸使用问号和弱化样式；
- 奖励页显示总贴纸数和 `X von 15 Tieren entdeckt`。

奖励数据保存到：

```text
localStorage: rechenabenteuer:rewards:v1
```

推荐结构：

```json
{
  "awards": [
    {
      "id": "completion-id",
      "stickerId": "fox",
      "awardedAt": "ISO 时间"
    }
  ],
  "completionIds": ["completion-id"]
}
```

奖励目前是单浏览器本地数据，不需要与服务器同步。

---

## 十、AI 生成

`.env` 配置：

```dotenv
OPENAI_API_KEY=
OPENAI_TEXT_MODEL=gpt-5.6-terra
OPENAI_IMAGE_MODEL=gpt-image-2
HOST=127.0.0.1
PORT=5173
```

安全要求：

- API Key 只能由 Express 读取；
- 不能使用 `VITE_OPENAI_API_KEY`；
- 不得将真实 `.env` 提交到 Git；
- 对请求体设置合理大小限制；
- AI 输出一律视为不可信；
- 公开部署前需要认证与限流。

点击 **Neue AI-Aufgaben** 时：

1. POST `/api/practice-round`；
2. 请求结构化的五题 JSON；
3. 排除最近使用的场景标题，减少重复；
4. 校验 JSON Schema；
5. 程序复算每道题；
6. 不合格时拒绝或有限重试；
7. 基于同一生活场景生成匹配的原创水彩插图；
8. 图片不得包含必需阅读文字、价格或 UI；
9. 保存到 `runtime/generated/`；
10. 将通过验证的完整轮次写入题库，来源标记为 `ai`；
11. 返回前端并从第一题开始。

如果未配置 Key：

- `/api/practice-round` 返回 503；
- 前端显示德语错误提示和重试按钮；
- 不要静默换成本地题目；
- 题库及其余功能仍可正常使用。

如果 AI 生成失败：

- 返回 502；
- 不将损坏或不完整的数据加入题库；
- 不向学生显示未经验证的题目。

---

## 十一、后端 API

至少实现：

```text
GET    /api/health
GET    /api/question-bank
GET    /api/question-bank/random?exclude=<bankId>
GET    /api/question-bank/:bankId
POST   /api/practice-round
GET    /api/history
DELETE /api/history
GET    /api/history/:sceneId
GET    /api/history/:sceneId/rounds/:roundId
POST   /api/history/rounds
```

行为要求：

- `/api/health` 返回 `{ "status": "ok", "ai": true/false }`，绝不返回 Key；
- 题库随机接口支持排除当前 `bankId`；
- 不存在资源返回 404；
- 文件错误返回 500；
- AI 未配置返回 503；
- AI 生成失败返回 502；
- 未完成历史提交返回 400；
- Express JSON body limit 建议为 64 KB；
- `/generated` 静态提供运行时图片；
- 生产环境任意前端路径回退到 `dist/index.html`。

---

## 十二、响应式与无障碍

桌面测试视口约为 `1440 × 1000`，移动端参考 Pixel 7。

移动端要求：

- 不出现水平溢出；
- 顶部导航压缩为图标或可滚动区域；
- 主内容单列；
- 场景图与信息板仍可阅读；
- 信息板可从覆盖布局改为图下卡片；
- 题目切换器完整可用；
- 输入框和按钮不超出屏幕；
- 题库、历史和奖励网格改为单列或双列；
- 触控目标足够大。

无障碍要求：

- 所有按钮有明确文本或 `aria-label`；
- 当前题使用 `aria-current="step"`；
- 反馈区域使用 `role="status"`；
- 图片有与内容相符的德语 `alt`；
- 搜索框具有隐藏标签；
- 不只依赖颜色表达状态；
- 键盘可以完成答题和导航；
- 支持 `prefers-reduced-motion`。

---

## 十三、Playwright 端到端测试

使用 `@playwright/test`，配置两个项目：

- `desktop-chromium`：Desktop Chrome，约 `1440 × 1000`；
- `mobile-chromium`：Pixel 7。

测试服务器使用独立端口，例如 `4173`，运行生产构建。测试前执行 `npm run build`。

至少覆盖以下场景：

1. 首页从题库随机加载，并默认显示第一题；
2. 刷新或切换路由后当前练习进度不丢失；
3. 五道题可以任意切换；
4. 每道题的草稿、提示和错误反馈相互独立且切换后保留；
5. 可以按任意顺序完成五道题；
6. 计算题只根据最终答案框判断；
7. 长下划线不是输入框，也不显示预填运算符或欧元符号；
8. 正确完成五题后仅归档一次；
9. 不完整或答案错误的历史 API 请求被拒绝；
10. 完成轮次出现在历史页正确场景分类下；
11. 历史详情展示五道题；
12. 清空历史需要确认并生效；
13. 清空历史后题库仍存在；
14. 题库至少包含 15 个场景；
15. 题库卡片图片与标题场景匹配；
16. 从题库卡片直接开始练习；
17. 普通启动和下一轮不请求 `/api/practice-round`；
18. 只有点击 **Neue AI-Aufgaben** 才请求 AI API；
19. 完成一轮奖励一枚贴纸，刷新不会重复奖励；
20. 奖励计数和奖励页收藏同步；
21. 松鼠状态随 0–5 进度变化；
22. 桌面端与移动端练习、题库、历史、奖励页无水平溢出；
23. 页面加载、操作期间没有未处理的控制台错误。

测试历史写入时使用唯一标题或 completion ID，并在测试结束后清理，避免污染真实题库和历史数据。测试 AI 按钮时可拦截网络请求，不要在普通 E2E 中产生真实 API 费用。

---

## 十四、GitHub 产品化文件

补全并保持以下文件：

```text
README.md
LICENSE
CONTRIBUTING.md
CODE_OF_CONDUCT.md
SECURITY.md
CHANGELOG.md
.gitignore
.dockerignore
.env.example
.nvmrc
Dockerfile
docker-compose.yml
.github/pull_request_template.md
.github/ISSUE_TEMPLATE/
.github/workflows/
docs/architecture.md
docs/data-storage.md
docs/ai-generation.md
docs/deployment.md
```

`.gitignore` 至少忽略：

- `.env` 和本地环境变量文件；
- `node_modules/`；
- `dist/`；
- Playwright 报告、测试结果和截图；
- `runtime/generated/*`，但保留 `.gitkeep`；
- 真实历史 JSON，但保留目录标记或脱敏示例；
- 操作系统和编辑器临时文件。

README 必须说明：

- 无 Key 时题库仍可使用；
- 只有 AI 按钮调用 API；
- 所有路由；
- 题库、历史、生成图片和浏览器存储位置；
- 本地启动、构建、测试和 Docker 用法；
- 单实例文件存储限制。

---

## 十五、实施顺序

按以下顺序实现并在每个阶段验证：

1. 创建 React、Vite、Express 基础工程；
2. 实现场景与五题数据结构；
3. 编写严格 Schema 和数学验证器；
4. 制作至少 15 个题库场景和匹配插画；
5. 完成练习页及桌面/移动端样式；
6. 实现五题自由切换和 `sessionStorage` 恢复；
7. 实现题库 API、随机选择和题库页面；
8. 实现历史文件存储、outbox、列表和详情页；
9. 实现历史清空；
10. 实现 15 个贴纸、奖励逻辑和飞行动画；
11. 实现进度松鼠变化；
12. 接入仅由按钮触发的 OpenAI 文本和图片生成；
13. 将 AI 成果验证后加入题库；
14. 编写 Playwright 桌面端与移动端测试；
15. 修复所有测试失败、控制台错误和页面溢出；
16. 完善 GitHub 文档与部署文件。

---

## 十六、最终验收标准

完成后必须同时满足：

- `npm ci` 可以成功安装；
- `npm run dev` 可以本地启动；
- `npm run build` 成功；
- `npm run test:e2e` 通过；
- 没有浏览器控制台错误；
- 桌面和手机端无横向溢出；
- 初次进入默认第一题；
- 五题之间可以任意切换且状态不丢失；
- 所有题目答案经过程序验证；
- 计算题只判定最终答案；
- 题库至少有 15 个不同且图文匹配的生活场景；
- 正常练习完全不依赖 OpenAI；
- 只有 AI 按钮触发 API；
- 成功 AI 轮次会进入题库；
- 只有真正完成的轮次进入历史；
- 历史按场景分类并可清空；
- 每轮只奖励一枚贴纸；
- 15 种贴纸均可在奖励页展示；
- 进度切换、历史、奖励在页面导航后保持正确；
- API Key 永远不会出现在前端代码、响应或 Git 中。

不要以“后续可以实现”代替上述核心功能。若需要做工程取舍，优先保证数学正确性、儿童使用体验、数据幂等、AI 调用边界和端到端测试。
