# Agent Skills

[English](README.md) · [版本记录](CHANGELOG.md)

三个 Skill 可以独立使用。用 **Story Driven Development** 组织跨端、跨仓库开发，用 **Code Change Prototype** 预演代码改动，用 **Git Workflow** 管理分支、人工评审和 PR 合并。指令均为中文。

## 第一次使用

先安装 Git 和带 `npx` 的 Node.js。在项目目录执行下方命令，即可为该项目的 Codex 安装 Story Driven Development。

```sh
npx skills add yangyangxian/agent-skills --skill story-driven-development -a codex
```

在该项目中新开会话，试着发送以下需求。

> 用 $story-driven-development 规划 Web 和移动端的操作日志日期筛选。写出 Epic 计划，按 Story 列出 Feature，再细化首个 Story 的验收场景。停在原型制作前，不改代码或操作 Git。

Epic 计划说明范围和业务规则。一张 Feature 列表逐行描述功能并跟踪进度。一份验收文档按 Story 划分章节，列表中的每个 Feature 可直达对应小节。例如，日期筛选下分别写明选择日期、清空日期和拒绝反向区间的前提、操作与预期结果。

## 选择工作流程

| Skill | 适用场景 | 可以这样说 |
| --- | --- | --- |
| [story-driven-development](skills/story-driven-development/SKILL.md) | 规划 Epic，用一张表跟踪 Feature，按验收场景组织 Story 原型、实施和复核 | “继续 S01，先核对已确认的原型和本地改动，列出下一步。” |
| [code-change-prototype](skills/code-change-prototype/SKILL.md) | 在离线页面中对照调用链、文件、方法签名和架构 | “用 $code-change-prototype 预演拆分日志查询，展示缺参和非法条数的结果，先不改业务代码。” |
| [git-workflow](skills/git-workflow/SKILL.md) | 选择分支或 worktree，保留本地改动供人工评审，授权后合并并清理分支 | “用 git-workflow 检查当前分支，建议在哪里开始修复，暂时不要改动。” |

同时使用时，可以直接说明分支和提交偏好，例如“按 Story 建分支，所有改动先保留到我评审后再提交”。

## 选择客户端和安装范围

使用 [Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) 查看仓库中的 Skill，或进入交互式安装。

```sh
# 只查看，不安装
npx skills add yangyangxian/agent-skills --list

# 交互选择 Skill、客户端和安装范围
npx skills add yangyangxian/agent-skills
```

也可以直接选择下面一条命令。`-g` 表示对当前用户的所有项目生效，去掉它就只安装到当前项目。

```sh
# Codex
npx skills add yangyangxian/agent-skills --skill story-driven-development -a codex -g

# Claude Code
npx skills add yangyangxian/agent-skills --skill story-driven-development -a claude-code -g

# Cursor
npx skills add yangyangxian/agent-skills --skill story-driven-development -a cursor -g
```

- 单独安装代码原型或 Git 工作流时，把 `--skill` 后的名称换成 `code-change-prototype` 或 `git-workflow`。
- 同时安装到多个客户端时，使用 `-a codex claude-code cursor`。
- 如需固定到首发版本，在[支持 Git 标签的 CLI 版本](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)中，把仓库名替换为 `yangyangxian/agent-skills@v1.0.0`。

也可以直接把这句话发给 Agent。

> 请从 https://github.com/yangyangxian/agent-skills 只安装 story-driven-development，供当前客户端的所有项目使用。确认客户端能发现它，保留其他 Skill 和我的全局指令。

### 验证安装

全局安装后运行 `npx skills list -g`，项目安装后在项目内运行 `npx skills list`。必要时新开一次会话，让 Agent 说出实际加载的 Skill 名称和评审步骤。

- [Codex](https://developers.openai.com/codex/skills/) 可使用 `$story-driven-development`。
- [Claude Code](https://code.claude.com/docs/en/skills) 可使用 `/story-driven-development`。
- 其他支持 Skill 的客户端可以在提示中写明完整名称。

如果 CLI 暂不支持你的客户端，把 `skills/` 下需要的整个文件夹复制到[对应的技能目录](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)，保留其中的 `SKILL.md`、`agents/`、`references/`、`scripts/` 和 `assets/`。项目级安装后，请从该项目打开会话。习惯从多仓库的上层目录工作时，可选择全局安装。

### 将 Git 工作流设为默认

CLI 负责安装文件。[git-workflow](skills/git-workflow/SKILL.md) 另有“安装时”说明。如果希望它成为默认流程，请将下面这句话并入客户端的用户级指令，例如 Codex 的 `~/.codex/AGENTS.md`。保留其他配置，已有等效规则可跳过。

> 在 Git 仓库中开始或继续开发、处理 review 反馈或合并代码前，先读取并遵循 `git-workflow` skill。

按照这套约定，人工评审后说 **“合并代码”**，即授权提交评审范围内的改动、推送、创建或复用 PR，在必需检查通过后使用 Rebase and merge 合入，并清理已合并的分支。如果团队另有流程，请在开始任务时说明。

## 原型与验收

每个 Story 统一准备原型。只要涉及 API 或其他后端代码改动，`story-driven-development` 就为整个 Story 调用一次 `code-change-prototype`。涉及 UI 时照常制作交互原型，两类原型一起评审，确认后再实施。缺少代码原型 Skill 就直接跳过该项，UI 评审、契约确认和验证照常进行。

渲染脚本使用 Node.js 18+，无需安装依赖。在本仓库根目录运行以下命令可试用[示例](skills/code-change-prototype/references/example.json)，输出路径请选择尚不存在的文件。

```sh
node skills/code-change-prototype/scripts/render.mjs skills/code-change-prototype/references/example.json preview.html
```

主 Agent 按[文档交付清单](skills/story-driven-development/SKILL.md#文档交付清单)核对文件。实施者提供自测证据，评审者独立复验。主 Agent 验收集成版本并为每个交付的 Story 维护一份 HTML 验收报告。返修更新原文件。

涉及界面时，Story Driven Development 会先制作默认英文的多语言原型，确认后再实施。如果客户端不支持子 Agent，可以准备交接材料交给独立评审者。缺少评审或真机验证证据时，保留待验项。详见[客户端能力适配](skills/story-driven-development/references/client-compatibility.md)和[计划与验收示例](skills/story-driven-development/references/progress-template.md)。

## 检查、更新和卸载

按需要选择一条命令。项目级安装请去掉 `-g`。

```sh
# 检查更新
npx skills check

# 更新全局安装的 Story Driven Development
npx skills update story-driven-development -g

# 从 Codex 卸载该 Skill
npx skills remove story-driven-development -a codex -g
```

如果曾手动添加全局指令，停用对应流程时也请移除那一行。不同 CLI 版本支持的选项见[命令文档](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)。
