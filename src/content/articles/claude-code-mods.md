---
title: "Claude Code now has mods: what they are, how to install them and three examples"
description: "Mods change how Claude Code works on the inside: panels, routing to another model, its look. How to install them, three ways to use them and why you have to read them first, because they don't run in a sandbox."
date: 2026-11-27
category: dev
tags: ["Claude Code", "mods", "plugins", "security"]
cover: "/img/articulos/claude-code-mods.webp"
reel: "https://www.instagram.com/reel/DgPcCLqO8Sb/"
reelCover: "/img/reels/claude-code-mods.webp"
translationOf: "claude-code-mods"
---

Since October, Claude Code accepts **mods**. Just like in a video game: you plug in a piece and it changes how things work on the inside. A mod is a plugin with small JavaScript or TypeScript handlers that run inside Claude Code every time something happens: a tool call, a prompt you send or the moment the screen is drawn. With that, they can show panels next to the conversation, change how parts of the interface look, add their own `/` commands or send a specific request to another model.

## 1. How to install a mod

You need Claude Code **v2.1.287 or later** in the terminal (`claude --version`) or 2.1.286 in the desktop app. Mods are installed like any other plugin, with the `plugin@marketplace` format:

```bash
# inside a Claude Code session
/plugin install mod-name@marketplace

# or from the terminal
claude plugin install mod-name@marketplace
```

If you install it from the terminal while a session is open, run `/reload-plugins` in that session. To check that it's loaded, open `/plugin`: below the tabs you'll see a line such as `1 mod active`.

To try a mod without installing it, point Claude Code at its folder:

```bash
claude --plugin-dir ./my-mod
```

That way you can try, for example, the sample mods Anthropic publishes: `token-weather` (a forecast of how much context you have left, above the prompt), `blast-radius` (stops dangerous commands such as an `rm -rf` or a force push and shows you what they would change before letting you continue) and `replay-theater` (adds `/replay` to go back over the edits in the last response).

## 2. Three examples

You don't need to know how to code. You describe the mod to Claude Code and it builds it with its built-in `plugin-authoring` skill (you can also call it with `/plugin-authoring`). The mod is loaded in that session; if you want to keep it, copy the folder and load it with `claude --plugin-dir`.

**The model detour (model-router).** A mod can send a request to another model. The idea: easy things (renaming, explaining a short error, generating a simple test) go to a cheaper model and the big one is kept for the hard stuff, so your limit lasts longer.

```text
Make me a mod that sends short, simple requests to a cheaper model
and leaves the main model for the rest. Show me a notice saying which model answered.
```

**The subagent panel (agent-dashboard).** A live panel next to the conversation that tells you what each subagent is doing, which tool it's using and how long it has been at it, without having to ask.

```text
Make me a mod with a panel on the right that lists the active subagents,
the tool each one is using and how long they have been running.
```

**Your own look (theme).** Mods can redraw parts of the interface, such as the tool call rows or the spinner. You can give Claude Code your brand colors or whatever helps you read better.

```text
Make me a mod that paints tool calls in violet and amber
and replaces the spinner with a bigger, more visible one.
```

## 3. Before you install: there is no sandbox

This is the part that doesn't make it into the videos. A mod **runs with your permissions and without a sandbox**. It can read and write your files, launch processes, connect to the internet, read API keys you have in environment variables or in your configuration, see every prompt and every tool call, rewrite them and spend your usage. Claude Code's sandbox isolates the commands Claude launches, but a process launched by a mod is outside it.

My rules:

- **Only install mods you have read**, from authors and marketplaces you trust. That's what the documentation itself says.
- **Validate before installing.** `claude plugin validate ./the-mod` tells you what it does without running it.
- **Check that the guardian is active.** The built-in `cc-plugin-sec-default` mod prevents a mod from approving calls that your `deny` or `ask` rules would block. Look for it in the *Installed* tab of `/plugin`.
- **Keep the off switch handy.** Disable a mod from `/plugin`, start a session without customizations with `--safe-mode` or turn them all off with `"disableAllHooks": true` in `~/.claude/settings.json`.

A mod can save you a lot of usage or time. But it holds the same keys you do, so treat it like any other program you install on your computer.

## Sources

- [Claude Code documentation: Mods](https://code.claude.com/docs/en/plugins/mods/overview)
- [Claude Code documentation: creating a mod](https://code.claude.com/docs/en/plugins/mods/create)
