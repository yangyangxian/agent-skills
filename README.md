# Agent Skills

[简体中文](README.zh-CN.md) · [Changelog](CHANGELOG.md)

Use **Story Driven Development** to plan and review changes across clients or repositories, **Code Change Prototype** to review a proposed implementation, and **Git Workflow** for branches and pull requests. The skill instructions are in Chinese. You can request responses in English.

## Try Story Driven Development

With Git and Node.js (including `npx`) installed, run this in your project directory.

```sh
npx skills add yangyangxian/agent-skills --skill story-driven-development -a codex
```

Open a new session in that project and try a planning task.

> Use $story-driven-development to plan date filtering for an audit log on web and mobile. Outline the Epic, list the Features by Story, and write acceptance scenarios for the first Story. Stop before prototyping. Leave code and Git untouched.

The Epic plan defines the scope and business rules. One Feature list describes each capability and tracks progress. One acceptance document groups criteria by Story. Each Feature row links to its own subsection covering cases such as applying a date range, clearing it, and rejecting a reversed range. Each case specifies preconditions, an action, and an observable outcome.

## Choose a skill

| Skill | What it does | Try saying |
| --- | --- | --- |
| [story-driven-development](skills/story-driven-development/SKILL.md) | Plans an Epic, tracks Features in one table, and uses acceptance scenarios to guide Story prototypes, implementation, and review. | “Resume S01. Check the approved prototype and current changes before planning the next step.” |
| [code-change-prototype](skills/code-change-prototype/SKILL.md) | Builds an offline HTML preview of call paths, file changes, signatures, and dependencies. | “Use $code-change-prototype to preview extracting the log query. Show missing and invalid limits. Leave the application untouched.” |
| [git-workflow](skills/git-workflow/SKILL.md) | Chooses a branch or worktree, keeps local changes available for review, and handles the approved PR and branch cleanup. | “Use git-workflow to inspect the current branch and recommend where to start this fix. Make no changes.” |

Each skill works independently. When combining them, state which branch and commit rules to follow. For example, ask the agent to keep changes uncommitted until you review them.

## Install for your client

Use the [Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) to choose interactively, or inspect the available skills first.

```sh
npx skills add yangyangxian/agent-skills --list
npx skills add yangyangxian/agent-skills
```

For a user-wide install, choose **one** of the following commands. Omit `-g` to install in the current project.

```sh
# Codex
npx skills add yangyangxian/agent-skills --skill story-driven-development -a codex -g

# Claude Code
npx skills add yangyangxian/agent-skills --skill story-driven-development -a claude-code -g

# Cursor
npx skills add yangyangxian/agent-skills --skill story-driven-development -a cursor -g
```

Replace the skill name with `code-change-prototype` or `git-workflow` to install it separately. To target multiple clients, use `-a codex claude-code cursor`. To pin the first release, use `yangyangxian/agent-skills@v1.0.0` as the source with a [CLI version that supports Git tags](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

Or send this request to your agent.

> Install only story-driven-development from https://github.com/yangyangxian/agent-skills for this client, for all my projects. Verify discovery and leave my other skills and personal instructions unchanged.

### Check discovery

Run `npx skills list -g` for a user-wide install or `npx skills list` in the project. Start a new session if needed. Ask the agent to name the loaded skill and summarize its review steps. For [Codex](https://developers.openai.com/codex/skills/) use `$story-driven-development`. For [Claude Code](https://code.claude.com/docs/en/skills) use `/story-driven-development`. You can also request the skill by its full name in plain language.

If your client lacks CLI support, copy the entire selected folder under `skills/` into its [skill directory](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Keep `SKILL.md`, `agents/`, `references/`, `scripts/`, and `assets/` together when present. Open the project containing the installation or use a user-wide install if you work from a parent directory.

### Review Git defaults before enabling them

The CLI installs files. The [Git skill](skills/git-workflow/SKILL.md) also describes how to make its workflow persistent. Only if you want that default, add the following line once to your client's personal instructions (for example, `~/.codex/AGENTS.md`), preserving existing settings.

> Read and follow the git-workflow skill before starting or resuming Git development, responding to review feedback, or merging code.

Under that workflow, **合并代码** authorizes committing the reviewed changes, pushing, opening or reusing a PR, rebasing and merging after required checks pass, and cleaning up merged branches. Tell the agent about any different policy before handing it a task.

## Review and verification

For each Story that changes API or other backend code, `story-driven-development` invokes `code-change-prototype` once for the full Story. Review the code preview together with any UI prototype before implementing the Story. If the skill is unavailable, skip the code preview and continue with applicable UI, contract, and verification steps.

The renderer uses Node.js 18+ with no package dependencies. To try the [sample](skills/code-change-prototype/references/example.json), run this command from the repository root with a new output path.

```sh
node skills/code-change-prototype/scripts/render.mjs skills/code-change-prototype/references/example.json preview.html
```

The lead agent follows the [deliverables checklist](skills/story-driven-development/SKILL.md#文档交付清单). Implementers supply test evidence and reviewers independently verify the integrated changes. The lead agent checks the integrated version and maintains one HTML acceptance report per delivered Story, updating it after fixes.

For UI work, build an interactive prototype and reuse existing components where they fit. Follow the project's design guidance or a relevant UI skill. A client without subagents can prepare a handoff for a separate reviewer. Record outstanding checks until the reviewer or device is available. See [client capabilities](skills/story-driven-development/references/client-compatibility.md) and the [worked example](skills/story-driven-development/references/progress-template.md).

## Maintain an installation

```sh
npx skills check
npx skills update story-driven-development -g
npx skills remove story-driven-development -a codex -g
```

Run only the command you need. Omit `-g` for a project installation. If you manually added a personal instruction, remove that line when retiring the workflow. See the [CLI reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) for version-specific options.
