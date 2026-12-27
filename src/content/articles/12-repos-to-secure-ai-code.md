---
title: "12 free repos to secure the code your AI writes"
description: "Agents code faster than anyone can review. These 12 open source tools attack, scan and audit that code before it reaches production."
date: 2026-11-17
category: seguridad
tags: ["github", "open source", "agents", "devsecops", "pentesting"]
featured: true
translationOf: "12-repos-seguridad-codigo-ia"
---

Your AI agent writes code faster than anyone can review it. And every line that goes through unreviewed is a door that may stay open: a SQL query stitched together by hand, an API key pasted into the code, an `eval` nobody saw.

The good news is that OpenAI, Anthropic, NVIDIA, Microsoft, Cloudflare and Cisco have released their own tools for free, so you can attack that code before someone else does. Here are the 12 most worth your time, from fewest to most GitHub stars (figures from November 17, 2026).

## 12. PyRIT (Microsoft) · 4.9k stars

[github.com/microsoft/PyRIT](https://github.com/microsoft/PyRIT)

Microsoft's AI *red teaming* kit. It launches automated attacks against your chatbot or LLM app: jailbreaks, prompt injections and multi-turn attacks that adapt to what the model answers. Use it to find out how your app breaks before a user with bad intentions does.

## 11. BLA, Blind LLM Agents · 6.0k stars

[github.com/qybaihe/bla](https://github.com/qybaihe/bla)

The opposite case: it protects your code from *other* AIs. It makes your JavaScript bundles, binaries, Electron apps or models much harder for reverse engineering agents to pick apart. It runs with one command:

```bash
npx bla-agents harden .
```

## 10. Claude Code Security Review (Anthropic) · 7.0k stars

[github.com/anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review)

A GitHub Action that uses Claude to check every pull request for security flaws and leaves its comments on the PR itself. This is the minimal workflow from its README (`.github/workflows/security.yml`), with your API key stored as the `CLAUDE_API_KEY` secret:

```yaml
name: Security Review

permissions:
  pull-requests: write
  contents: read

on:
  pull_request:

jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: ${{ github.event.pull_request.head.sha || github.sha }}
          fetch-depth: 2
      - uses: anthropics/claude-code-security-review@main
        with:
          comment-pr: true
          claude-api-key: ${{ secrets.CLAUDE_API_KEY }}
```

Two warnings. In production, replace `@main` with the hash of a specific commit you have reviewed, so that a future change to the action doesn't run in your repo on its own. And the README itself warns that it isn't hardened against prompt injection, so use it on PRs from people you trust.

## 9. ClamAV (Cisco) · 7.6k stars

[github.com/Cisco-Talos/clamav](https://github.com/Cisco-Talos/clamav)

The classic open source antivirus, maintained by Cisco Talos. It isn't an AI tool, but if your app lets people upload files, scanning them with ClamAV before saving them is still one of the most sensible things you can do.

## 8. Codex Security (OpenAI) · 13.9k stars

[github.com/openai/codex-security](https://github.com/openai/codex-security)

OpenAI's CLI and SDK for finding vulnerabilities, confirming they are real and proposing a fix. That last step is the interesting one: it doesn't just tell you where the flaw is, it also writes the patch.

```bash
cs scan .
```

## 7. Semgrep · 17.8k stars

[github.com/semgrep/semgrep](https://github.com/semgrep/semgrep)

Lightweight static analysis for a long list of languages. Rules are written in a syntax that looks like the code itself, so adding your own is easy. Put it in your CI and it catches insecure patterns before the merge.

## 6. SkillSpector (NVIDIA) · 26.5k stars

[github.com/NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector)

A scanner for agent *skills* (Claude Code, Codex, MCP). It looks for hidden prompt injections, data leaks and supply chain risks **before** you install the skill. If you install third-party skills, this should come first.

```bash
skillspector scan ./my-skill/
```

## 5. TruffleHog · 29.5k stars

[github.com/trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog)

It searches your git history (and GitHub, S3, Docker…) for leaked keys, tokens and passwords. The best part: it checks which ones **still work**, so you know what to rotate right now.

```bash
trufflehog git https://github.com/your-user/your-repo --results=verified
```

## 4. Nuclei · 33.0k stars

[github.com/projectdiscovery/nuclei](https://github.com/projectdiscovery/nuclei)

A very fast vulnerability scanner based on YAML templates written by the community. It tests your website, your APIs and your servers against thousands of known flaws.

```bash
nuclei -target example.com
```

## 3. Trivy · 39.5k stars

[github.com/aquasecurity/trivy](https://github.com/aquasecurity/trivy)

It checks Docker images, Kubernetes clusters, Terraform and code repos for vulnerable packages, dangerous configurations and secrets.

```bash
trivy image python:3.4-alpine
```

## 2. Security Audit Skill (Cloudflare) · 74.3k stars

[github.com/cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)

A skill that turns your coding agent into a security auditor: it runs the audit in phases (reconnaissance, search, independent validation) and returns its findings in a format other tools can process.

```bash
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit
```

## 1. Strix · 76.2k stars

[github.com/usestrix/strix](https://github.com/usestrix/strix)

The most impressive one. Strix launches AI agents that behave like hackers: they really attack your application, find the flaws and **prove** them with a working proof of concept, instead of filling your report with false positives.

```bash
strix --target ./app-directory
```

## How to combine them

Together they cover almost the whole stack:

- **Your code:** Semgrep, Codex Security and Claude Code Security Review on every PR.
- **Your dependencies and containers:** Trivy.
- **Your secrets:** TruffleHog.
- **Your running app:** Nuclei and Strix.
- **The files your users upload:** ClamAV.
- **Your agents and your AI app:** SkillSpector, PyRIT and the Cloudflare skill.
- **Your code against other AIs:** BLA.

None of them replaces reviewing the code, but they do make sure the code your AI writes doesn't reach production without anyone having attacked it first.

Which one would you add? Tell me in the comments on the reel.
