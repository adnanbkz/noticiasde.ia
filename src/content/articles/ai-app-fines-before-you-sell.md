---
title: "Your AI-built app can be fined before it sells anything"
description: "Cookies that load before consent, newsletters without permission, Google fonts, legal texts, chatbots, minors and subscriptions. What to check before you launch a vibe-coded app in Spain or the EU, with a prompt so your agent does it for you."
date: 2026-12-14
category: dev
tags: ["vibe coding", "GDPR", "LSSI", "cookies", "AEPD", "agents"]
featured: true
translationOf: "app-ia-multas-antes-de-vender"
---

You vibe-code an app, it works, it gets visits and it hasn't sold anything yet. It's easy to think nobody is going to notice it. But privacy and e-commerce rules don't wait for you to make money: they apply from the first visit. And the agent that wrote your code doesn't take the law into account unless you ask it to.

This article is the guide I promised in the reel. First comes a prompt so your coding agent reviews the whole project. Then, each point explained briefly, with the real cases behind it.

It focuses on Spain and the EU. Two names come up all the time: the **AEPD** is Spain's data protection agency, and the **LSSI** is the Spanish law on online services and e-commerce.

One clarification before we start: I'm not a lawyer. This is what I've read in the rulings and the laws, explained for people who code. If your app handles sensitive data or moves money, have a professional review the result.

## 1. The prompt for your coding agent

Copy it as is into Claude Code, Codex, Cursor or whichever agent you use, with the project open. It's designed to give you a report first and not touch anything until you confirm.

```text
Act as a technical reviewer of legal compliance for this website/app. It is
aimed at users in Spain and the EU (GDPR, LOPDGDD, LSSI, consumer law and the
AI Act). Don't change anything yet: I want a report first.

1. Third-party requests. List every external resource the app loads (scripts,
   stylesheets, fonts, iframes, images, pixels, analytics SDKs, chats, maps,
   videos, CDNs), with file and line. If you can, run the app locally and
   record the network requests of the first visit without touching the cookie
   banner.
2. Cookies and storage. Which cookies, localStorage, sessionStorage or
   IndexedDB entries are written, who writes them and what for. Separate the
   technical ones (session, cart, security) from the rest (analytics,
   advertising, session recording, personalization).
3. Consent. Check that nothing non-technical is loaded or written before the
   user accepts; that there is a reject button as visible as the accept one;
   that nothing loads if they reject; that they can change their mind later
   from a permanent link; and that the choice is saved.
4. Resources that send the IP to other servers: Google Fonts, icons or
   libraries from a CDN, Google Maps, YouTube and other embeds. Propose
   hosting them on our server or loading them only when the user clicks.
5. Forms: newsletter, sign-up, contact and payment. Is there a separate
   marketing checkbox, unticked by default? Is the email from an order or a
   sign-up used to send advertising? Does every commercial email include an
   unsubscribe link that works? Is there double opt-in?
6. Legal texts. Are there a legal notice (owner, tax ID, address, email), a
   privacy policy (controller, purposes, legal basis, retention periods,
   recipients, transfers outside the EU, rights) and a cookie policy? Are they
   linked from every page and next to every form? Don't write final texts:
   flag what is missing.
7. Data sent to AI providers or other APIs (OpenAI, Anthropic, Google, etc.):
   which personal data is sent, whether it can be reduced or anonymized, and
   whether the privacy policy mentions it.
8. User-facing AI: if there is a chatbot, is the user told they are talking to
   an AI? If images, audio or video are generated, are they marked as
   artificial?
9. Minors: can someone under 14 sign up? Is there an age check or parental
   consent?
10. Payments and subscriptions: information about the 14-day right of
    withdrawal, express consent for digital content, cancellation through the
    same channel as sign-up, notice before each renewal, clear final price.
11. Data security: keys or secrets in the frontend or in the repo, database
    access rules (RLS in Supabase, Firebase rules), unauthenticated endpoints,
    unhashed passwords, logs with personal data, HTTPS.

Format: one table per section with finding, file:line, risk (high/medium/low)
and proposed fix. At the end, separate what you can fix yourself in the code
from what a person or a lawyer needs to review. Don't apply any change until I
confirm.
```

Once you have the report, ask for the fixes one at a time and review each change. And run the prompt again every time you add a library, a form or a new integration.

## 2. Why it doesn't matter that you're not selling

The infringements this article talks about don't depend on how much you make. The LSSI penalizes loading cookies without permission or sending unsolicited advertising, whether you do it from a multinational or from a weekend project. The GDPR applies as soon as you process a person's data, and an IP address or an email already counts.

What does change with size is the amount. The LSSI sets fines according to several criteria, including intent, how long the infringement lasts, repeat offenses, the profit obtained and the turnover affected. So not selling doesn't save you from the penalty, but it can carry weight when the amount is set.

## 3. Analytics and cookies that load before consent

This is the most common mistake in AI-built apps. You ask for "add Google Analytics" and the agent pastes the script into the `<head>`. From that moment on, every visitor sends data to Google before they have seen your cookie banner, even if they then click reject.

The AEPD fined EDA TV Consulting, the company behind a news website, for this. Its ruling (PS/00444/2024) says that on the first visit, before cookies were accepted or rejected, the Google Analytics tracking cookies were already being installed. And that they kept being installed even if the user rejected them. The penalty was 2,000 euros, reduced to 1,200 for admitting the facts and paying early.

What the law says (article 22.2 of the LSSI) is that you can only store or read information on the user's device if they have given their consent after receiving clear information. The exception is technical cookies, the ones essential for what the user has requested to work. A minor infringement can cost up to 30,000 euros, and repeating it can turn it into a serious one, from 30,001 to 150,000.

What to check:

- That no analytics, advertising, session recording (Hotjar, Clarity and similar), pixel or third-party chat script loads before consent.
- That the banner has a reject button as easy to use as the accept one. The AEPD's cookie guide has required this since January 2024. A big "Accept" and a hidden "Settings" won't do.
- That rejecting really works: check in the browser's Network tab that no request goes out to those services.
- That the user can withdraw consent later, with a permanent link in the footer.

## 4. Newsletters and marketing emails

The AEPD fined Nude Project, the clothing brand, 20,000 euros (PS/00110/2024). A customer had given their email to get the receipt for a purchase and then received three marketing emails they hadn't asked for. Each email included an unsubscribe link, and there was still a fine.

Article 21 of the LSSI prohibits sending advertising by email if the recipient hasn't expressly requested or authorized it beforehand. The unsubscribe link is mandatory, but it doesn't replace permission. There is an exception for customers who have already bought from you: you can send them advertising for similar products if you told them so when you collected their email, gave them the option to refuse at that point and give it to them again in every message.

What to check:

- A separate marketing checkbox, unticked by default. Hiding it inside "I accept the terms" doesn't count.
- Not using emails from sign-ups, orders or the contact form for the newsletter, unless the exception above is properly applied.
- Double opt-in (the email with the "confirm your subscription" link). The law doesn't require it, but it's your best proof that there was permission.
- An unsubscribe link that works in every email.

## 5. Fonts, icons and videos from other people's servers

Even if you have no cookies and no newsletter, your app may be sending every visitor's IP address to third parties. It happens with Google Fonts loaded from Google, libraries and icons from a CDN, Google Maps or embedded YouTube videos. Coding agents do it by default, because it's the quickest way.

In January 2022, a regional court in Munich (LG München I, 3 O 17493/20) ordered a website owner to pay 100 euros to a visitor for sending their IP address to Google when loading Google Fonts. Be careful about what this is and isn't: it's civil compensation in Germany, not an AEPD fine. But the reasoning, that an IP address is personal data and that those fonts can be used without connecting to Google, holds for the whole EU.

What to check:

- Download the fonts and serve them from your own domain. In npm projects, packages like Fontsource do it in a minute.
- Replace YouTube or Maps embeds with an image that loads the real content only when the user clicks.
- Go through the `<head>` and the Network tab: any domain that isn't yours needs a reason to be there.

## 6. Legal notice, privacy policy and cookie policy

Many AI-built apps launch without any of the three texts, or with a generic one that doesn't describe what the app does.

- Legal notice (article 10 of the LSSI): who is behind it, with a personal or company name, tax ID, address and contact email.
- Privacy policy (article 13 of the GDPR): what data you collect, what for, on what legal basis, how long you keep it, who you pass it on to (including your AI and hosting providers) and how to exercise one's rights.
- Cookie policy: which cookies there are, who sets them and what for.

The AEPD fined ChatWith.io 12,000 euros (PS/00080/2023) for a set of failings: insufficient privacy information, a design that pushed people to accept the most invasive processing and cookies without valid consent. It's a good example of how the texts and the design of the buttons count too.

## 7. The data you send to the AI

If your app sends what the user writes to OpenAI, Anthropic or Google, you're disclosing personal data to a third party, often outside the EU. That has to appear in the privacy policy, and the provider has to act as a data processor, with a data processing agreement (almost all of them offer one in their business or API terms).

What to check:

- Send only what's needed: remove names, emails or identifiers before calling the model if they aren't necessary.
- Check whether the provider uses API data for training and how long it keeps it.
- Don't put in health data, minors' data or other sensitive data without thinking twice.

## 8. If your app has a chatbot

Article 50 of the EU AI Act has applied since August 2, 2026. It requires that users know they are talking to an AI, unless it's obvious from the context. Saying so clearly when the chat opens is enough. If your app generates images, audio or video, the same article requires that content to be marked as artificial.

## 9. Children under 14

In Spain, a person can only consent to the processing of their data from the age of 14 (article 7 of the LOPDGDD, the Spanish data protection law). Below that, the consent of their parents or guardians is needed. If your app may attract minors, ask for their age at sign-up and block them or ask for parental consent when they are under 14.

## 10. Payments and subscriptions

If you charge money, Spanish consumer law (the TRLGDCU) comes in. The points people forget the most:

- A right of withdrawal of 14 calendar days. If you don't inform people about it, the period is extended by up to 12 months.
- With digital content, users only lose that right when they start using it if they have first given their express consent, acknowledged that they lose it and been sent confirmation of the contract. You need a checkbox for this.
- Canceling must be possible through the same channel as signing up. If signing up takes two clicks, canceling can't take a phone call.
- Give notice before renewing. Since Law 10/2025 on customer services, in contracts that renew you have to tell the user 15 days in advance that the period for not renewing is ending and what happens if they do nothing.
- A clear final price, including taxes, before paying.

## 11. The basic security vibe coding skips

The GDPR also requires you to protect the data you store (article 32) and, if there's a breach, to notify the AEPD within 72 hours (article 33). AI-built apps fail here because of very specific things:

- API keys or secrets in the frontend code or pushed to the repository.
- Open databases: Supabase tables without RLS or Firebase rules that let anyone read everything.
- Endpoints that return other users' data without checking who is asking.
- Passwords stored without hashing, or logs with emails and phone numbers.

If you sell products or services online and you aren't a microenterprise, check accessibility too: it has been mandatory in Spain since June 2025 under Law 11/2023.

## What to keep in mind

- The figures in this article are real cases, not what is going to happen to you. The AEPD usually acts on complaints from users, and the amount depends on each case.
- The Munich case is compensation between private parties in Germany. I cite it because it explains the font problem well, not because there is an identical case in Spain.
- Doing it right isn't expensive. Almost everything is small changes in the code: a banner that really blocks, fonts on your server, an unticked checkbox and three legal texts. The prompt above tells you which ones you're missing.

If you run it on your project, I'd like to know what it finds. Tell me on Instagram.

## Sources

Most of the official documents are in Spanish.

- [AEPD, ruling PS/00444/2024 (EDA TV Consulting, Google Analytics before consent)](https://www.aepd.es/documento/ps-00444-2024.pdf)
- [AEPD, ruling PS/00110/2024 (Nude Project, email advertising without consent)](https://www.aepd.es/documento/ps-00110-2024.pdf)
- [AEPD, ruling PS/00080/2023 (ChatWith.io)](https://www.aepd.es/documento/ps-00080-2023.pdf)
- [AEPD, guide on the use of cookies](https://www.aepd.es/guias/guia-cookies.pdf)
- [Law 34/2002 on information society services (LSSI), consolidated text](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)
- [Organic Law 3/2018 on data protection (LOPDGDD)](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- [General Data Protection Regulation (GDPR)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Consolidated text of the General Law for the Protection of Consumers and Users (TRLGDCU)](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555)
- [Law 10/2025 on customer services](https://www.boe.es/eli/es/l/2025/12/26/10)
- [Spanish Ministry of Consumer Affairs, note on subscription renewals](https://www.dsca.gob.es/es/consumo/nota-informativa-nueva-regulacion-suscripciones-ley-servicios-atencion-clientela)
- [Regulation (EU) 2024/1689 on artificial intelligence](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- [LG München I, judgment of January 20, 2022, 3 O 17493/20](https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612)
- [WP Tavern, "German Court Fines Website Owner for Violating the GDPR by Using Google-Hosted Fonts"](https://wptavern.com/german-court-fines-website-owner-for-violating-the-gdpr-by-using-google-hosted-fonts), February 3, 2022
- [Marketing4eCommerce, "Nude Project, multada por la AEPD con 20 mil € por enviar publicidad sin consentimiento"](https://marketing4ecommerce.net/multa-nude-project/) (in Spanish), January 22, 2025
