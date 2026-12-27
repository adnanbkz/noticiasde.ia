---
title: "AlphaProof Code: an AI has mathematically proven that Signal's encryption is secure"
description: "Google DeepMind has formally verified Signal's cryptographic core in four weeks. What it means, how it works and what it doesn't cover."
date: 2026-11-24
category: seguridad
tags: ["AlphaProof Code", "DeepMind", "Signal", "formal verification", "Lean"]
featured: true
translationOf: "alphaproof-code-signal"
---

This week I posted a reel that opened with a line designed to scare you: "a Google AI has got inside Signal". It sounds like a hack, but it's exactly the opposite. Here is the long version, without the rush and with the nuances that don't fit in a one-minute video.

## What happened

On November 10, Google DeepMind presented **AlphaProof Code**, a system of AI agents based on Gemini that formally verifies software. Its first big job was the cryptographic core of Signal, the messaging app used by journalists, governments and millions of people who simply don't want anyone reading their chats.

Formal verification isn't reviewing the code or running tests on it. It means **proving with mathematics** that the program satisfies certain properties in every possible case, not just the ones somebody thought of testing. A test tells you "it works with these inputs". A formal proof tells you "it always works, and here is the proof".

## Why it's so hard

This kind of work has existed for decades, but almost nobody does it at this scale because it's extremely expensive. A team of experts can take **years** to verify a serious cryptographic system. That's why it's reserved for very specific cases: avionics, some microkernels, very small parts of encryption libraries.

AlphaProof Code did it with Signal in **four weeks**, generating more than **six million lines of proofs** in Lean.

## How it works

The way the work is divided is what caught my attention the most:

1. **Humans decide what has to be proven.** They write the specification: which security properties the system must satisfy. This is the part that takes judgment, and it's still ours.
2. **The agents write the proof.** Several Gemini agents work in parallel, building the proof step by step.
3. **Lean checks that the proof is correct.** Lean is a language and a proof assistant: if the proof has a gap, it doesn't compile. This is the key to the whole thing. You don't have to trust the AI, because what validates the result is a machine that only accepts correct mathematics.

Human experts reviewed all the specifications, and then the agents audited their own proofs and flagged around 1% of the code for a person to take a second look at. There's another important detail: the verification was done on **compiled machine code** (a test program for Linux on ARM built from Signal's real library), not on an idealized version on paper. It isn't exactly the Android or iOS binary, which is compiled with different options, but it gets much closer than any verification of the design. Many real flaws live precisely in that gap between the design and what ends up running.

## The acid test: two real bugs

To check that the system wasn't just approving everything, the team put **two real bugs** back into the code, bugs that Signal had had in the past and that were already fixed. AlphaProof Code caught both: the proof stopped going through exactly where the flaw was.

This is what separates a useful tool from a pretty demo. If a verifier can't find errors we know exist, it's worthless.

## What exactly has been proven

The verified properties include one of Signal's most important promises: even if someone compromises your phone for a while, **earlier messages stay protected, and later ones become protected again** as soon as the keys are renewed with a new exchange the attacker doesn't control. This is known as forward secrecy and post-compromise security, and it's the foundation of why Signal is considered so secure.

## What it doesn't cover

It's worth being honest here, because this news is easy to exaggerate:

- What has been verified is the **cryptographic core** (the libsignal library and the one-to-one chat protocol), not the whole application.
- A formal proof shows that the code meets the specification. If the specification forgets something, the proof won't find it. That's why the human part is still so important.
- It doesn't protect you from someone looking at your screen, from a phone with permanent malware or from forwarding a message yourself.

Signal hasn't become "invincible". What has happened is that a critical part has gone from "we trust it's right" to "it's proven to be right".

## Why I think it matters

We've spent months talking about AI agents that find vulnerabilities faster than any human team. If attackers are going to use AI to look for flaws at that speed, defense needs something more than quick patches. DeepMind's idea is to combine this with **CodeMender**, its agent that fixes vulnerabilities automatically: one makes the fix, the other proves the fix is correct.

The next targets they mention are medical device firmware and power grid software, systems where a flaw doesn't mean a data leak but something quite a bit worse. They have also released the verification artifacts as open source, so anyone can review them.

As a developer, what interests me most is the change of role. Writing the right specification, deciding what a system has to satisfy, becomes the valuable part of the job. A machine can write the proof, and another machine can check that it's right.

I'll leave you with the same question as in the reel: do you trust a mathematical proof more, or an expert?

## Sources

- Google DeepMind, "Introducing AlphaProof Code" (November 10, 2026) and the accompanying technical paper.
- The Decoder, November 11, 2026.
- The Next Web and Hardware Busters, on verification at machine code level.
