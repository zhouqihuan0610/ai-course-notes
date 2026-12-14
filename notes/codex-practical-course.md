# AI 应用实践：Codex 四课教程

> 从电脑基础配置开始，完成 DeepSeek API 接入、GitHub Pages 发布、SkillHub 技能安装和 AI Skill 创作。

## 目录

1. [实践课一：把 DeepSeek API 接入 Codex](#实践课一把-deepseek-api-接入-codex)
2. [实践课二：用 Codex 制作并发布课程笔记](#实践课二用-codex-制作并发布课程笔记)
3. [实践课三：用 SkillHub 下载并安装 Skill](#实践课三用-skillhub-下载并安装-skill)
4. [实践课四：用 AI 创建自己的 Skill](#实践课四用-ai-创建自己的-skill)

---

## 实践课一：把 DeepSeek API 接入 Codex

完成本课后，Codex 会使用 DeepSeek 模型回答“你好”。

> **隐私提醒**：API Key 相当于账号密码。不要把真实 Key 写入公开仓库、截图或聊天记录。本课只使用环境变量名 `DEEPSEEK_API_KEY`。

### 第 1 步：准备电脑和 Codex

1. 准备一台可以联网的 Windows、macOS 或 Linux 电脑。
2. 安装并登录 Codex。
3. 在 Windows PowerShell 中检查 Codex 是否安装：

```powershell
codex --version
```

4. 创建练习目录：

```powershell
mkdir C:\ai-practice
cd C:\ai-practice
```

### 第 2 步：创建 DeepSeek API Key

1. 打开 [DeepSeek 开放平台](https://platform.deepseek.com/)并登录。
2. 进入 **API Keys** 页面，创建一个 Key，例如命名为 `codex-learning`。
3. 复制 Key 并立即保存到密码管理器。
4. 确认账户有余额，并设置合理的消费上限。

### 第 3 步：保存为环境变量

Windows PowerShell 中执行，替换占位符：

```powershell
[Environment]::SetEnvironmentVariable("DEEPSEEK_API_KEY", "你的DeepSeek_API_Key", "User")
```

关闭所有 PowerShell 和 Codex 窗口，再重新打开。只检查变量是否存在：

```powershell
if ($env:DEEPSEEK_API_KEY) { "DeepSeek Key 已加载" } else { "未找到 Key" }
```

macOS/Linux 当前终端可以临时设置：

```bash
export DEEPSEEK_API_KEY="你的DeepSeek_API_Key"
```

### 第 4 步：配置 Codex

打开 Codex 配置文件：

```text
Windows: C:\Users\<你的用户名>\.codex\config.toml
macOS/Linux: ~/.codex/config.toml
```

保留已有内容，加入：

```toml
model = "deepseek-flash"
model_provider = "deepseek"
model_reasoning_effort = "high"

[model_providers.deepseek]
name = "DeepSeek"
base_url = "https://api.deepseek.com"
env_key = "DEEPSEEK_API_KEY"
wire_api = "responses"
requires_openai_auth = false
```

配置中的 `env_key` 只保存变量名，不保存真实 Key。保存后确认文件中没有以 `sk-` 开头的密钥。

### 第 5 步：发送“你好”

重新打开 PowerShell，执行：

```powershell
codex -m deepseek-flash "你好"
```

如果收到“你好！有什么可以帮你？”一类的正常回复，就说明：

- API Key 已创建；
- 环境变量已加载；
- Codex 已选择 DeepSeek 提供商；
- DeepSeek API 可以正常访问。

### 第 6 步：常见问题

| 现象 | 检查方法 |
| --- | --- |
| 找不到 Key | 重新打开终端，检查 `DEEPSEEK_API_KEY` 拼写 |
| 401/403 | 检查 Key 是否有效、账户是否有余额 |
| 404 | 检查模型名、`base_url` 和 `wire_api` |
| 仍要求 OpenAI 登录 | 检查 `model_provider` 和 `requires_openai_auth` |
| 连接超时 | 检查网络、代理和防火墙 |

可以运行：

```powershell
codex doctor --network-only
```

---

## 实践课二：用 Codex 制作并发布课程笔记

完成本课后，会得到一个可以公开访问的 GitHub Pages 课程笔记网址。

> **隐私提醒**：提交到公开仓库前，检查其中没有 API Key、密码、真实邮箱、学号、本机路径、私人截图或未授权的课程资料。

### 第 1 步：创建 GitHub 账号

1. 打开 [GitHub 注册页面](https://github.com/signup)。
2. 填写邮箱、密码和用户名，并完成邮件验证。
3. 登录后开启双重验证。
4. 如果需要隐藏真实邮箱，使用 GitHub 提供的 `noreply` 邮箱。

### 第 2 步：安装 Git

从 [Git 官方下载页面](https://git-scm.com/downloads)安装 Git，重新打开 PowerShell：

```powershell
git --version
```

设置提交者信息：

```powershell
git config --global user.name "你的名称"
git config --global user.email "你的GitHub邮箱或noreply邮箱"
git config --global --list
```

### 第 3 步：创建 GitHub 仓库

1. 登录 GitHub，点击 **+ → New repository**。
2. 仓库名填写 `ai-course-notes`。
3. 选择 **Public**。
4. 可以添加 README，然后点击 **Create repository**。

仓库地址格式：

```text
https://github.com/<你的用户名>/ai-course-notes.git
```

### 第 4 步：让 Codex 创建课程笔记

在电脑上新建 `C:\ai-course-notes`，用 Codex 打开该目录，发送：

```text
请为“人工智能应用课程”制作一个可直接静态部署的中文课程笔记网站。

要求：
1. 创建 index.html、styles.css、notes/course-notes.md 和 README.md；
2. 首页包含课程标题、简介、章节目录、正文和复习区；
3. 正文至少包含智能体、搜索、机器学习、大语言模型和实践项目；
4. 使用响应式布局，手机和电脑都能阅读；
5. 不引用不存在的图片，不加入 API Key、真实姓名、邮箱或本机绝对路径；
6. 写完后检查所有链接和文件路径，并说明如何本地预览。
```

推荐目录结构：

```text
ai-course-notes/
├── index.html
├── styles.css
├── notes/
│   └── course-notes.md
└── README.md
```

### 第 5 步：本地预览和检查

1. 双击 `index.html` 检查页面。
2. 点击目录中的每一个链接。
3. 缩小浏览器窗口，检查手机布局。
4. 人工核对内容，修正 AI 生成的错误。

如果电脑安装了 Python，也可以运行：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

### 第 6 步：检查隐私

```powershell
git status
```

确保没有密钥和私人资料。建议创建 `.gitignore`：

```text
.env
*.key
*.pem
.DS_Store
Thumbs.db
```

### 第 7 步：推送到 GitHub

```powershell
git init
git add .
git commit -m "Add AI course notes"
git branch -M main
git remote add origin https://github.com/<你的用户名>/ai-course-notes.git
git push -u origin main
```

第一次推送时，通过 GitHub Desktop、编辑器登录或 Git Credential Manager 完成授权。不要把账号密码直接写进远程仓库地址。

### 第 8 步：开启 GitHub Pages

1. 打开仓库的 **Settings → Pages**。
2. Source 选择 **Deploy from a branch**。
3. 分支选择 `main`，目录选择 `/ (root)`。
4. 点击 **Save**。
5. 等待 1—3 分钟。

访问地址格式：

```text
https://<你的用户名>.github.io/ai-course-notes/
```

### 第 9 步：以后更新

```powershell
git add .
git commit -m "Update AI course notes"
git push
```

推送后 GitHub Pages 会自动重新发布。页面出现 404 时，检查 `index.html` 是否在根目录、Pages 是否选择 `main` 和 `/ (root)`，以及部署是否完成。

---

## 实践课三：用 SkillHub 下载并安装 Skill

**Skill** 是给 AI 使用的一套可复用工作说明，核心通常是包含流程、约束和验收标准的 `SKILL.md`。本课使用中文界面、国内访问更快的 [SkillHub](https://skillhub.cn/)，完成“搜索评估 → 自动安装或下载 Zip → 在 Codex 中验收”。

> **安全提醒**：下载量高不等于绝对安全。安装前检查发布者、版本、更新日期、所需 API Key 和权限，并打开 `SKILL.md`、`scripts`、`references` 查看实际内容。不运行来源不明或需要敏感权限的脚本，也不要把 API Key、密码写进 Skill 文件夹。

### 第 1 步：在 SkillHub 找到目标 Skill

1. 打开 <https://skillhub.cn/>，点击顶部“全部技能”。
2. 输入需求关键词，例如“浏览器自动化”“PDF 文字提取”或“会议纪要”，也可以按分类和下载量筛选。
3. 打开详情页，查看用途、示例效果、版本号、发布者和更新记录。
4. 记录完整坐标，例如 `@tencent-adm/browserskill`；其中 `browserskill` 是 slug，`tencent-adm` 是命名空间。

检查四项信息：

| 检查项 | 重点 |
| --- | --- |
| 发布者与来源 | 优先考虑认证企业或可信作者；社区作品要额外检查源码和权限 |
| 版本与更新 | 记录版本号，升级后行为变化时可以回退 |
| 依赖与 API Key | 是否需要额外账号、付费服务、网络权限或环境变量 |
| 文件内容 | 是否有脚本、可执行程序、外部下载地址或会修改本机文件的流程 |

### 第 2 步：方法一——把安装提示词发给 Codex

详情页提供“通过对话安装”。点击复制后，会得到类似下面的提示词。把坐标换成你选中的 Skill，再发送给 Codex：

```text
请根据 https://skillhub.cn/install/skillhub.md，安装 @tencent-adm/browserskill。
```

Codex 会读取 SkillHub 的安装说明，检查并安装 `skillhub` 命令行工具，再把技能放到 Codex 能识别的目录。执行时请阅读 Codex 请求确认的命令和改动，不要跳过异常权限提示。

Codex 全局 Skill 目录通常是：

```text
Windows: C:\Users\<你的用户名>\.codex\skills\
macOS/Linux: ~/.codex/skills/
```

只在当前项目使用的 Skill 也可以放在项目下的 `.agents/skills/`。

### 第 3 步：方法二——下载 Zip 包手动安装

1. 在详情页点击“下载 Zip 包”或“下载 Zip 包安装”。
2. 解压后找到根目录直接包含 `SKILL.md` 的那一层文件夹。
3. 把整个 Skill 文件夹复制到 `C:\Users\<你的用户名>\.codex\skills\`，让文件夹名与 Skill 名一致。
4. 如果 Skill 带有 `references`、`scripts` 或 `assets`，必须与 `SKILL.md` 一起复制。

目录关系应类似：

```text
C:\Users\<你的用户名>\.codex\skills\
└── browserskill\
    ├── SKILL.md
    ├── references\
    └── scripts\
```

在 Windows PowerShell 中检查：

```powershell
Get-ChildItem "$HOME\.codex\skills" -Recurse -Filter SKILL.md | Select-Object FullName
```

### 第 4 步：重启 Codex 并验收

1. 完全关闭并重新打开 Codex，让它重新扫描 Skill 目录。
2. 发送只读检查请求：“请列出你当前已安装的 Skill，并说明 `@tencent-adm/browserskill` 是否已加载，不要修改任何文件。”
3. 再发送一个符合该 Skill 说明的小任务，检查它是否按 `SKILL.md` 的流程工作。
4. 需要 API Key 时，只为它配置对应环境变量，不要把真实值写进公开仓库或截图。

验收标准：`SKILL.md` 位于该 Skill 文件夹第一层，Codex 重启后能识别名称，并用一条真实小任务完成预期流程；同时没有要求与用途无关的账号、密钥或文件权限。

### 第 5 步：常见问题

| 现象 | 检查方法 |
| --- | --- |
| Codex 识别不到 Skill | 常见原因是多套了一层文件夹；确认为 `skills\技能名\SKILL.md` 后重启 |
| 网页提示“通过对话安装” | 复制页面给出的完整提示词，让 Codex 读取官方安装说明 |
| Zip 解压后有很多文件 | 找到包含 `SKILL.md` 的根文件夹，整层移动并保持相对路径 |
| Skill 要求 API Key | 创建专用 Key，用环境变量保存，不写进 `SKILL.md` 或公开仓库 |
| 脚本运行失败 | 检查系统差异、依赖、网络权限和报错，不盲目绕过安全警告 |
| 需要更新或删除 | 更新时替换整个 Skill 文件夹，删除时移除对应文件夹后重启 |

---

## 实践课四：用 AI 创建自己的 Skill

用 AI 创建 Skill，不是写一段很长的提示词，而是把一个可复用任务整理成**结构清楚、触发准确、可以测试和迭代**的技能包。本课让 Codex 充当“Skill 工程师”，你负责说明真实需求、提供样例并验收结果。

> **隐私提醒**：发给 AI 的样例和最终写入 Skill 的内容都不能包含真实 API Key、密码、身份证号、学号、私人邮箱、未授权录音或他人隐私。涉及本地文件时，先脱敏再测试。

### 第 1 步：选一个窄而重复的任务

第一次制作 Skill 时，不要做“帮我处理所有事情”的大而全助手。选一个每周重复、输入输出稳定的任务，例如“把课堂转写稿整理成课程纪要、待办清单和复习题”。先用四句话写清需求：

| 项目 | 示例 |
| --- | --- |
| 触发场景 | 用户说“整理课堂纪要”“复盘这节课”时使用；普通聊天不自动触发 |
| 输入材料 | 课堂转写稿、手写笔记转录、老师布置的任务清单 |
| 期望输出 | 课程要点、待办事项、复习题和缺失信息清单 |
| 明确边界 | 不编造日期、作业要求或老师原话；缺失内容标记为“[待补充]” |

### 第 2 步：把需求交给 Codex 创建

打开 Codex，把下面提示词中的名称、位置和任务改成自己的内容后发送：

```text
请按照 Skill Creator 的规范，帮我创建一个可被 Codex 自动发现的 Skill。

Skill 名称：class-note-digest
保存位置：C:\Users\<你的用户名>\.codex\skills\class-note-digest
使用场景：把课堂录音转写稿或课堂笔记整理成“课程纪要 + 待办清单 + 复习题”。
输入：课堂转写稿、手写笔记转录或任务要求。
输出：结构化纪要、待办事项、复习题、缺失信息清单。
边界：不编造信息；缺失内容标记为“[待补充]”；不处理与课堂复盘无关的任务。

要求：
1. 创建必需的 SKILL.md；只有流程确实需要时才增加 references、scripts 或 assets，不创建 README。
2. SKILL.md 使用合法 YAML frontmatter，包含 name 和 description；name 只用小写字母和连字符，description 说明能力与适用时机。
3. 正文写清工作步骤、输出格式、缺失信息处理和完成前检查，不要堆砌泛泛而谈的提示词。
4. 不写入 API Key、真实姓名、邮箱、学号或本机绝对路径。
5. 创建后检查目录和文件，并用一段虚构的 200 字课堂记录做一次测试，展示实际输出。
6. 先汇报文件清单、测试结果和需要我确认的问题，不要安装外部软件或执行来源不明的脚本。
```

### 第 3 步：检查生成的目录和 SKILL.md

| 文件或目录 | 作用 |
| --- | --- |
| `SKILL.md` | 必需；保存名称、触发条件、核心步骤、输出要求和质量检查 |
| `references/` | 可选；存放只在特定场景读取的模板、规范或长说明 |
| `scripts/` | 可选；把重复、确定性的转换写成可执行脚本 |
| `assets/` | 可选；存放模板、字体、图标等最终输出素材 |

Codex 可以自动使用时，`SKILL.md` 至少需要下面两个 frontmatter 字段：

```markdown
---
name: class-note-digest
description: 将课堂转写稿或课堂笔记整理成课程纪要、待办清单和复习题。用户要求复盘课程、整理作业要求或生成复习材料时使用；不用于把普通问答自动改写为纪要。
---

# 课堂纪要整理

## 工作流程
1. 通读输入，区分老师原话、课堂讨论和记录者备注。
2. 提炼课程主题与关键结论。
3. 单列作业、截止日期和准备材料等行动项。
4. 生成覆盖重点且不重复的复习题。
5. 把无法从原文确认的信息标为“[待补充]”。

## 输出结构
- 课程概览
- 核心要点
- 待办事项
- 复习题
- 缺失信息

## 完成前检查
- 不添加原文没有的事实、日期或要求。
- 每个待办事项都有明确动作。
- 复习题覆盖本课重点，不照抄原句充数。
```

`SKILL.md` 只在技能被使用时加载。把共同目标、核心流程和边界写清楚，把长篇资料放到 `references/`，比把所有内容塞进一个文件更容易维护。

### 第 4 步：用真实样例测试

先显式调用 Skill：

```text
请使用 $class-note-digest 整理下面这段虚构课堂记录，完成后列出缺失信息：

今天介绍了机器学习的基本概念：监督学习使用带标签数据，无监督学习寻找数据内部结构，
强化学习通过反馈调整行为。老师要求每组下周五前提交一页案例分析，并准备三分钟展示。
还说下次课会复习模型训练流程，但具体时间没有写在记录里。
```

至少测试三种情况：

1. **正常输入**：内容完整，检查纪要、待办和复习题是否齐全。
2. **缺信息输入**：故意删掉日期，确认它标记“[待补充]”且没有编造。
3. **不相关输入**：询问天气或写代码，确认 Skill 的触发边界不会误伤其他任务。

### 第 5 步：根据失败样例做小步迭代

发现具体问题后，把修正要求交给 Codex：

```text
请修改 class-note-digest。
失败样例：输入里没有截止日期，但输出把待办写成“下周五提交”。
要求：任何无法从输入确认的日期、责任人或提交格式都必须标记“[待补充]”；
在“完成前检查”中增加这一条。只修改相关部分，并把这次虚构样例加入测试。
```

如果每次都靠口头补充同样的规则，就把规则前移进 `SKILL.md`；如果只是某一类报告需要很长的格式说明，就把格式移到 `references/` 并在主文件中注明何时读取。

### 第 6 步：可选——发布到 SkillHub

进入 SkillHub“发布 Skill”页面，或在完成手机号登录和实名认证后，使用 SkillHub CLI / Agent 发布。发布前在 `SKILL.md` frontmatter 中补充 SkillHub 要求的信息：

```yaml
slug: zhouqihuan0610-class-note-digest
displayName: 课堂纪要整理
version: 1.0.0
summary: 将课堂转写稿整理为纪要、待办、复习题和缺失信息清单。
license: MIT
```

`slug` 必须全网唯一，建议带上账号名；`version` 使用 `1.0.0` 这样的语义化版本号。先做本地预检，再正式发布：

```bash
skillhub publish <Skill文件夹> --dry-run
skillhub publish <Skill文件夹> --changelog "首次发布"
```

也可以把下面指令交给已接入 SkillHub 的 Codex：

```text
根据 https://skillhub.cn/ai/release.md 把 <Skill文件夹> 发布到 SkillHub。
```

它会按官方规范检查 frontmatter、登录状态和发布参数。发布状态显示 `pending_review` 时，需要等待平台审核；不要在提示词或截图里暴露 Token。

### 第 7 步：常见问题

| 现象 | 检查方法 |
| --- | --- |
| Codex 没有发现新 Skill | 检查目录是否为 `skills\技能名\SKILL.md`、名称为小写连字符格式，并重启 |
| 无关任务也触发 | 把 `description` 收窄为“做什么、何时使用、何时不用” |
| 输出格式每次都变 | 在正文给出固定输出结构和完成前检查；必要时再增加脚本 |
| 重复犯同一个错误 | 保留最小失败样例，要求 AI 只修改对应规则并重新测试 |
| 发布时 slug 冲突 | 返回 409 时把 `slug` 改成带账号前缀的全局唯一名称 |
| 发布提示未实名或 401 | 先在 SkillHub 完成实名认证；401 时撤销旧 Token 并重新创建 |
