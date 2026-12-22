---
name: git-workflow
description: 在 Git 开发任务中选择工作区、处理人工 review 并按授权合并 PR。
---

# Git 工作流

- 新任务：当前在主分支时，就地创建 feature branch；已在 feature branch 时，从主分支另建 worktree 和任务分支。
- 继续任务（含 review 返修）：根据分支名、路径或 PR 找回并复用本任务的 worktree 和分支。归属不清时先核实。
- 本地验证后保留未提交改动，等待人工 review。
- review 后用户说「合并代码」，即授权提交本任务改动、推送、创建或复用 PR，并在必需检查通过后用 **Rebase and merge** 合入主分支。
- 确认合并后删除 PR 的远端分支。清理前确认分支无额外未合并提交。原工作区切回主分支，核对其他改动的内容及暂存、未暂存、未跟踪状态后删除本地任务分支。独立 worktree 确认无待保留内容后再移除并删除任务分支。

## 安装时

将以下一句并入当前客户端生效的用户级全局指令（Codex 通常为 `~/.codex/AGENTS.md`），保留已有内容，已有等效规则时跳过。若客户端不支持持久全局指令，说明此限制。

> 在 Git 仓库中开始或继续开发、处理 review 反馈或合并代码前，先读取并遵循 `git-workflow` skill。
