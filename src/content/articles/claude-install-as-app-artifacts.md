---
title: "More and more people will make their own apps: Claude's Install as app and how to create a good artifact"
description: "Claude now turns what it builds into desktop apps for Mac and Windows. Why this changes who makes software, how to ask for an artifact that really works and which permissions to check before installing anything."
date: 2026-11-25
category: dev
tags: ["Claude", "artifacts", "personal software", "desktop apps", "prompts"]
featured: true
cover: "/img/articulos/claude-install-as-app.webp"
reel: "https://www.instagram.com/reel/DgLAGSfOPxJ/"
reelCover: "/img/reels/claude-install-as-app-artefactos.webp"
translationOf: "claude-install-as-app-artefactos"
---

Since November 24, 2026, what Claude builds for you in a chat no longer has to stay in the chat. Anthropic has launched **Install as app** in beta: you describe what you need, Claude builds it, you press a button and it's installed on your Mac or Windows PC, with its own icon, its own window and, if you allow it, notifications. No code, and on the free plan too.

It looks like just another feature, but I think it's one of those that change habits. Until now, if you needed a tool, you had two options: search an app store for something close to what you wanted, or pay someone to program it for you. Now there's a third: make it yourself, in minutes, exactly the way you need it.

## Why this is bigger than it looks

For decades, software has been made by a few people for many. A company spots a common problem, programs an app for millions of people and everyone adapts to it as best they can. Needs that were too specific (those of your class, your shop or your way of working) were left without an app, because it wasn't worth anyone's while to program it.

Claude's artifacts already let you create those tools, but they lived inside a conversation: to use them you had to open Claude and find the chat. By turning them into desktop apps that open like any other and alert you when something needs your attention, they go from being a curiosity to something you use every day. Anthropic itself sums it up this way: if you depend on a tool for your work, it should open like the rest of your apps.

That's why I think we're going to see more and more people with their own apps. The question stops being "which app do I download?" and becomes "which app do I make?".

## What exactly is Install as app

An *artifact* is what Claude generates in a separate panel when you ask it for something more than text: a website, a chart, a small tool. Until now it lived inside the conversation. To use it you had to open Claude, find the chat and open it again.

With Install as app, that artifact becomes a desktop app:

- **Where it appears:** on a Mac, in the *Claude Apps* folder inside Applications (and you can find it with Spotlight). On Windows, in the Start menu or as a shortcut.
- **How to install it:** from the artifact's title menu, by right-clicking or from the Share menu, choosing *Install as app*.
- **What it can do:** use Claude and your connectors (Google Calendar, Gmail, etc.) just like the original artifact. With your permission, it can also send notifications, sit in the Mac menu bar or the Windows tray, listen for keyboard shortcuts or stay on top of other windows.
- **What you don't need:** to know how to code, to package the app, to sign it or to have an API key. It works with your Claude account.
- **How it updates:** you go back to Claude, ask for the change and the installed app updates itself.

It's available on the Free, Pro, Max, Ultra, Team and Enterprise plans (on Enterprise the organization owner has to turn it on) and you need Claude Desktop 6.28899.0 or later.

## What the reels don't tell you

Before you dive in, it helps to know where the limits are:

- **There's no version for mobile, web or Linux.** If what you need has to go with you on your phone, this won't help you yet.
- **It needs internet and you have to be signed in** to Claude Desktop for it to open.
- **What it does with Claude counts towards your plan.** If your app calls Claude every time you open it (to summarize, classify or write), that usage comes out of your Claude subscription limits. An app that only stores data and shows tables uses hardly anything.
- **It doesn't replace complex apps.** A music app, a maps app or a bank has servers, catalogs and years of work behind it. What you can replicate are the simple tools: the ones that are, deep down, forms, lists, timers and alerts.

## How to ask for a good artifact

The difference between an app you use every day and one you delete is almost always in the first message. These are the six things I always include:

1. **Who it's for and what for.** "I'm a developer, I work from home and I want..." gives Claude the context to decide what you don't tell it.
2. **The problem, not the solution.** Instead of "make me a to-do list", say what isn't working for you: "I forget the tasks that have no date" or "I never know how much I've spent this month".
3. **What data it stores and how you see it.** Which fields each item has (title, date, category, amount...) and which views you want (today, week, by category).
4. **When it alerts you.** If you want notifications, say exactly when: "at 9:00 if I haven't ticked off the habit", "when I go over 80% of the budget".
5. **How you want it to look.** Dark theme, window size, whether it goes in the menu bar, colors. If you don't say, Claude chooses for you.
6. **Keep it small.** Ask for the minimum version that solves the problem. Once it's installed, you add things by asking for them in the same chat.

Then, **try it before you install it**: put real data in the preview, close it, open it again and check that nothing has been lost. When it works the way you want, install it.

A template you can copy and fill in:

```text
I want a desktop app for [who I am and what I do].
The problem: [what happens to me today and why the apps I use don't help].
Each [task / habit / expense] has: [fields].
I want to see: [views or screens].
Send me a notification when: [exact condition].
Style: [dark/light, size, menu bar yes or no].
Save the data so it isn't lost when I close the app.
Start with the simplest version that solves this and tell me which permissions it will need.
```

The last line matters: that way you know in advance whether the app is going to ask you for notifications or something more.

## Apps for whatever you need

The interesting part isn't remaking apps that already exist, but making the ones that were never going to exist because only you need them. Some ideas to show you where this is going:

- **If you teach:** an app where you paste the answers to an exam, it applies your rubric and gives you a grade and a comment per student, ready for you to review.
- **If you have a small business:** an order tracker with the exact fields you use, which alerts you when an order has gone three days without being shipped.
- **If you study:** a planner that spreads the topics you have left over the days until the exam and tells you each morning what's due.
- **If you work with meetings:** a dashboard that uses your calendar and email connectors to prepare each meeting with the latest you've discussed. It's one of the examples Anthropic itself shows.
- **If you code:** a mini terminal, a file manager to your taste or a dashboard with the status of your projects. Felix Rieseberg, an engineer at Anthropic, says they have built their own terminals, file managers, video editors and even desktop pets.

None of these is a great app. That's exactly the point: they are small tools, made to measure for one person, that nobody would have found worth programming before.

## Permissions: what to check before you accept

This is the part people exaggerate the most, in both directions. Here is what the documentation says:

- **By default, an installed app can only do what it could do in the browser.** It doesn't touch your files or your system.
- **App permissions:** notifications, global shortcuts, always-on-top window. It asks for them and you decide.
- **Full access to the computer:** lets it run programs and read, change or delete files without asking you each time. It's optional and can only be given to apps you have made yourself (or, on Team and Enterprise, people in your organization).
- **Anthropic doesn't review apps before they're installed.** That's why the permission only applies to the current version: after each update, including your own, it asks you again.

My rule: almost none of the ideas above need full access. If an app for jotting things down or sending you alerts asks for it, you've asked for more than you need. Save that permission for tools that really have to work with files, such as a downloads organizer, and check what it does before granting it.

## My opinion

This isn't the end of the apps we all use: the ones you need on your phone, the ones that sync with other people or the ones with a real service behind them will still be there. What changes is everything in between, those small tools nobody was going to make for you because you were the only one who wanted them.

Just as spreadsheets let anyone do their own accounts without being an accountant, this lets anyone build their own app without being a programmer. There will be bad apps, apps abandoned after two days and the odd scare with permissions. But there will also be a lot of people finally solving that specific problem that no app in the store solved for them.

## Sources

- [@ClaudeDevs announcement on X (November 24, 2026)](https://x.com/ClaudeDevs/status/2125315491522650299)
- [TestingCatalog: Anthropic now allows installing artifacts as desktop apps](https://www.testingcatalog.com/anthropic-now-allows-installing-artifacts-as-desktop-apps/)
- [SiliconANGLE: Anthropic is trying to kill traditional desktop apps](https://siliconangle.com/2026/11/24/anthropic-is-trying-to-kill-traditional-desktop-apps-with-claude-generated-desktop-apps/)
- [Notebookcheck: What full access lets them do](https://www.notebookcheck.net/Claude-artifacts-become-desktop-apps-What-full-access-lets-them-do.1459673.0.html)
- [MacRumors: Claude Now Lets You Install Artifacts as Desktop Apps](https://www.macrumors.com/2026/11/25/claude-install-artifacts-desktop-apps/)
