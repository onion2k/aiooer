# Lesson 7: Guardrails: Using AI Safely at Work

2026-12-22 · Chris Neale

## About this lesson

Guardrails on a mountain road aren't there to slow you down. They let you drive at a sensible speed without worrying about the edge. That's the spirit of this lesson: a few clear limits, so that the rest of the time you can get on and experiment.

If your work touches people's money, identity or wellbeing, some of those limits really are firm. The one to hold on to is this: **if you submit a change, you own it as if you'd typed every character, and you can explain it without the tool.**

This is general information as of December 2026, and not legal advice. If you work in a regulated business, ask your compliance team to approve the tables here before anyone relies on them. The examples of law and guidance are mostly from the UK. Reading time is about 20 minutes, not counting the reference sections.

[Lesson 9 of the practical AI module](file/7a3f2c68-91de#guardrails) covers the technical guardrails for an AI feature you build. This lesson is about the ones a team agrees for its own work, and [lesson 3 of the AI in the organisation module](file/bbb9efdd-e221#governance-that-does-not-kill-adoption) covers the policy around them.

### What lesson 7 gives you

Three tables to adapt: what may go into a prompt, how closely each change is reviewed and what an agent may do.

## 1. What may go into a prompt

**In plain terms.** Pasting something into an AI tool means sending it somewhere. Most everyday work is fine to share with an approved tool. Some of it never is, however tempting it is at the end of a long day. **Who should read it:** everyone.

### Three questions before you paste

Start at the top and stop at the first yes. If something seems to fit two rows, go with the stricter one.

| Ask yourself | If yes | What that means |
| --- | --- | --- |
| Does it hold customer data, card data or secrets? | Red | Never paste it, not even a small part |
| Could someone exploit it if it leaked? | Restricted | Ask a named person first, and never give it to an unattended agent |
| Is it your own code, designs or tickets, with personal data removed? | Amber | Approved company tools only, with a contract that rules out training on it |
| Is it public or made up? | Green | Any approved tool |

These examples show what belongs in each group.

| Class | Examples |
| --- | --- |
| Red | Customer records, identity or financial documents, notes about vulnerable customers, card data, passwords and keys, live logs that haven't been cleaned |
| Restricted | Fraud thresholds, pricing algorithms, reports of security weaknesses |
| Amber | Source code, architecture, tickets without personal data |
| Green | Public documentation, invented data, generic code |

### Where it slips out

Personal data rarely leaks because somebody meant to share it. It slips out in a pasted error message, a screenshot with a customer's name in the corner, a support ticket, or test data copied from the live system two years ago. Those are the moments to slow down.

If you often need to clean up logs, don't ask AI to remove the personal data, because by then you've already sent it. Ask it to write you a tool, using made-up examples.

```assignment
Build a tool that cleans logs

Write a script that runs on my own machine and removes personal data from log files before I share them. Cover names, emails, phone numbers, addresses, dates of birth, account and card numbers, IP addresses, tokens and keys.

Use invented sample lines for testing. I will not give you real ones.

Print a count of what was removed, and list patterns it could miss.
```

Unusual formats and free-text notes will slip past the script, so look over the result before you paste. If you do share something you shouldn't have, tell someone straight away. It happens to careful people, and it's much easier to put right in the first hour than the following week.

## 2. How much review each change needs

**In plain terms.** Fixing a typo and altering how a balance is calculated are very different things. Treating them alike means either wasting time or taking risks. Sort changes into three levels, and let that decide how deep the review goes. **Who should read it:** everyone who writes or reviews changes.

### Three levels

Whatever the level, one thing stays the same: at least one person reviews every change.

| Level | What it covers | AI may | Human control |
| --- | --- | --- | --- |
| Low | Documentation, wording, styling, tests, internal tools with no sensitive data | Draft and open a pull request, including unattended | One reviewer, quick read |
| Standard | Customer-facing features outside the high-risk list | Draft, test and open a pull request | One reviewer who did not direct the AI, plus security checks |
| High | The list below | Help inside an engineer's own session only | Two reviewers, one who knows the area; someone else to approve the release; a tested rollback |

This is a careful starting point. [Lesson 3](file/d7a41e60-5b03#code-review) looks at the case for relaxing the lowest level, and what you'd want to know first.

### What counts as high risk

These are the areas where a small mistake could cost a customer money, let down someone who's vulnerable, or change a decision that affects them. AI can still help with them, with you steering, and never as an unattended agent.

- Pricing, fees, eligibility and any other rule that decides what a customer gets
- Balances, transactions, refunds, discounts and payment pages
- Identity, age and financial crime checks
- Customer protections, such as spending limits, account closure, consent and support for vulnerable people
- Login, permissions, secrets, audit logs and reports to a regulator
- Database migrations, pipelines, and the configuration of agents themselves

Nobody should have to remember this list. Set the level by file path in your source host, with an ownership file such as `CODEOWNERS`, and let the system do the remembering. File paths can't spot indirect effects, so add one question to the pull request template: "Could this change any customer outcome, balance, limit or protection?"

```assignment
Look for indirect effects

Here is my change. Do not assess whether it is correct. Could it affect, even indirectly, a customer outcome, a balance, a limit, a customer protection, personal data, login or an audit log?

Follow the callers as well as the changed lines. Include logging, rounding, ordering and default values.

For each, answer yes, no or cannot tell, and show the path. I will decide the risk level.
```

### The harmless-looking tidy-up

Imagine a logging fix that improves performance and, along the way, changes the order in which some values are worked out. Nobody meant to alter what customers see, but the results are now slightly different. In a regulated product that could count as a major change and need independent testing.

It's exactly the kind of edit an agent might make while being helpful. So a named person always decides whether a change is major or minor.

## 3. What agents may do

**In plain terms.** When you hire a contractor, you don't hand over the keys to the whole building on the first morning. Give an agent what the job needs, and make it easy to take back. **Who should read it:** whoever sets up agents, and whoever has to answer for them.

### An agent proposes, and people let it through

```mermaid
flowchart TD
  A[Read the code] --> B[Run the tests]
  B --> C[Push to a branch]
  C --> D[Open a pull request]
  D --> E[Review]
  E --> F[Merge and release]
```

| An agent may | An agent may not |
| --- | --- |
| Read the repository | Read live customer data |
| Run tests in a sandbox | Approve or merge a change |
| Push to its own branch | Deploy to the live service |
| Open a pull request | Change its own permissions, the pipeline rules or the audit logs |

### Build the limits in

The UK's National Cyber Security Centre [advises against relying on prompts alone](https://ncsc.gov.uk/blogs/managing-the-cyber-risk-of-agentic-ai) to control an agent. Telling it what not to do still helps, but the limits need to be built in too.

- Give each agent its own identity and short-lived credentials, never someone's personal token.
- Run it in a sandbox, with network access blocked apart from an approved list.
- Treat tickets, web pages, packages and the output of connected tools as untrusted. They can carry instructions aimed at the agent.
- Ask a person to approve any new dependency, then fix it to a version and scan it.
- Have a tested way to stop every agent at once, and a named person who knows how.

```assignment
Think it through before you set up an agent

We want an agent to [job]. It will read [sources] and can do [actions]. What is the least access it needs? How could something it reads trick it into doing harm?

What is the worst thing it could do by mistake, and how would we notice and undo it?

Which of our limits are only instructions, and not enforced?
```

Be wary of permissions that grow quietly. An agent gets a little extra access for a one-off task, and six months later it still has it. Put a review date on every exception.

## 4. Keeping a good record

**In plain terms.** Record-keeping isn't anyone's favourite part of the job, but it's what lets you show you did the right thing, sometimes years later. Most of it can be filled in from the pull request and the ticket. **Who should read it:** anyone who might one day meet an auditor.

For each change, you'd like to be able to find:

- the reason, a description and a reference
- whether it's major or minor, and why
- the effect on security and how to undo it
- how AI was involved: none, assisted or agent-led
- the author, the independent reviewer and the person who approved the release
- the test evidence, plus any independent certificate the change needs

None of the rules in the next section asks for the line about AI. It's worth adding because it helps you learn, and because somebody will ask one day.

```assignment
Check a change record

Check this change record as a careful auditor would. List anything missing, vague or contradicted by the pull request. Is the reason given for major or minor clear to someone outside the team?

Do not fill in gaps or suggest wording for approvals.
```

Don't let AI write the justification itself. It will produce something convincing whether or not it's true, and the person whose name is on it needs to stand behind every word.

## 5. What the rules say

**In plain terms.** You don't need to be an expert in any of this, but it helps to know where the limits come from. None of the rules below makes an exception because AI wrote the code. **Who should read it:** team leads, and anyone who gets asked "are we allowed to do that?"

The table is a plain-English summary for people building software in the UK. Your own industry may add to it, so the first row is one to fill in. Follow the links for the real wording, and let compliance have the final say.

| Source | What matters for engineers | Status in December 2026 |
| --- | --- | --- |
| Your industry's regulator, if you have one | Does it set rules on change approval, independent testing, records or the use of AI? | Ask compliance, and note the date you checked |
| PCI DSS v4.0.1 | A manual reviewer cannot be the author, and management approves release. No live card numbers in test environments | In force, if you handle card data. Read [the standard](https://www.middlebury.edu/sites/default/files/2025-01/PCI-DSS-v4_0_1.pdf) for the wording |
| Data protection regulator on generative AI | Have a lawful basis, and assess the impact before processing starts | Guidance from 2023, in [eight questions](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2023/04/generative-ai-eight-questions-that-developers-and-users-need-to-ask/) to ask yourself |
| EU AI Act, as amended | Take measures to support staff AI literacy, if you are in scope. Duties for stand-alone high-risk systems start on 2 December 2027 | In force, as amended in July 2026. This comes from [a law firm's summary](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |
| NCSC on AI-assisted coding | Match human control to the stakes. Keep it closest for login, secrets and sensitive data | Advice, from [a June 2026 article](https://www.ncsc.gov.uk/blogs/the-vibe-coding-spectrum-approach-to-AI-assisted-software-development) |
| UK report on copyright and AI | Proposes ending protection for works made wholly by computer, while keeping it for AI-assisted work | A proposal only, in [a government report](https://www.gov.uk/government/publications/report-and-impact-assessment-on-copyright-and-artificial-intelligence/report-on-copyright-and-artificial-intelligence) |

## 6. Questions to settle first

**In plain terms.** Some answers depend on your contracts, your regulator or someone else's judgement. Get them early, before a team builds a habit on top of a wrong assumption. **Who should read it:** whoever is leading the rollout.

These four conversations are a good use of your first fortnight.

- [ ] **Compliance, and any independent testers:** does an AI-assisted change need anything extra, and who rules on major or minor when in doubt?
- [ ] **Card security assessor, if you have one:** does the person directing the AI count as the author? Assume yes until you hear otherwise.
- [ ] **Data protection lead:** are the contract, retention, region and transfer terms for each approved tool acceptable?
- [ ] **Legal:** does the EU AI Act apply to us, and does each supplier's promise to cover claims include code?

## 7. Are the guardrails working?

**In plain terms.** A guardrail nobody checks slowly turns into decoration. A light monthly look is enough, and it's best done in a spirit of curiosity. If something has slipped, ask what made it easy to slip, not who did it. **Who should read it:** team leads and compliance.

| Measure | Aim |
| --- | --- |
| High-risk changes with two reviewers and a separate approver | 100% |
| Complete change records, sampled monthly as an auditor would | 100% |
| Major or minor decisions corrected after review | Falling. Look into it if it is always zero |
| Secrets or personal data blocked before they leave | Tracked without blame |
| Procedure for stopping every agent, tested | At least once a year |

Pair these with the defect escape rate and production incidents from [lesson 5](file/d7a41e60-5b05#six-measures-every-team-should-know). If both are holding steady, the guardrails are probably in the right place. If nothing ever trips them, ask whether anyone would know.

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Ownership | The submitting engineer is accountable for a change regardless of how it was generated | If your name is on it, it's yours |
| Data classes | Handling rules assigned by the sensitivity of the content | Four colours that tell you what you can paste |
| Least privilege | Access limited to what a task needs, for as long as it needs it | Give them the key to one room, and ask for it back |
| Enforced and advisory limits | Technical controls outside the model, as distinct from instructions in its context | A locked door works better than a sign saying "please don't" |
| Separation of duties | Author, reviewer and release approver are different people | Nobody marks their own homework |

## Misconceptions to correct

### "We told the agent not to, so we're covered"

**True:** clear instructions make unwanted behaviour less likely, and they're worth writing.

**Misleading:** an agent can misread, forget or be tricked out of an instruction. Anything that must never happen needs a control outside the model.

**What to say:** "Good. Now what stops it if it does it anyway?"

### "The AI wrote it, so it isn't really my mistake"

**True:** AI can introduce a fault you wouldn't have made yourself.

**Misleading:** the rules covered here don't treat AI-written code differently. The person who submits a change is responsible for it.

**What to say:** "It's a tool. If you can't explain the change, it isn't ready to submit."

### "I only pasted a small part of the customer's record"

**True:** sharing less is better than sharing more.

**Misleading:** a name, an email or an account number is enough to identify someone. Once it has been sent, you can't take it back.

**What to say:** "Let's tell someone now, while it's easy to deal with. Then let's make up an example to use instead."

## Glossary

Terms used in this lesson, in alphabetical order.

| Term | Meaning |
| --- | --- |
| Audit log | A record of who did what and when, kept so that it can't be quietly changed |
| Credential | A password, key or token that proves who someone is, or what something may do |
| Data class | A group of information with the same rules for handling it |
| Impact assessment | A written look at how handling personal data could affect people, done before you start |
| Least privilege | Giving a person or a program only the access it needs |
| Prompt injection | Text hidden in something a model reads that tries to give it new instructions |
| Sandbox | A closed-off place to run code, where mistakes can't reach anything that matters |
| Separation of duties | Making sure one person can't carry a change all the way through alone |

## Sources

Research was read in December 2026. The sources marked with a star were read again on 22 December 2026.

- [Managing the cyber risk of agentic AI](https://ncsc.gov.uk/blogs/managing-the-cyber-risk-of-agentic-ai)*, NCSC
- [A spectrum of approaches to AI-assisted software development](https://www.ncsc.gov.uk/blogs/the-vibe-coding-spectrum-approach-to-AI-assisted-software-development), NCSC, June 2026
- [PCI DSS v4.0.1](https://www.middlebury.edu/sites/default/files/2025-01/PCI-DSS-v4_0_1.pdf), read from a university's copy. The official version is in the PCI Security Standards Council's library
- [Eight questions for developers and users of generative AI](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2023/04/generative-ai-eight-questions-that-developers-and-users-need-to-ask/), ICO, 2023
- [The amended EU AI Act](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)*, White & Case
- [Report on copyright and artificial intelligence](https://www.gov.uk/government/publications/report-and-impact-assessment-on-copyright-and-artificial-intelligence/report-on-copyright-and-artificial-intelligence), UK Government, March 2026

The data classes, review levels, the list of high-risk areas and the measures are practical advice. They are a starting point to adapt, and not a legal standard.
