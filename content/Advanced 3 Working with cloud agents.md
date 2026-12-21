# Lesson 3: Working with cloud agents

2026-12-19 · Chris Neale

## About this lesson

The agent finishes in four minutes on your laptop. You send the same job to a cloud agent, shut the lid and come back an hour later. The message says "I couldn't reproduce the problem." What would you want to know before you paid for a second attempt?

Start with the smallest possible question. Did it have the broken version?

In [lesson 2](file/c03b8f42-9e1c) you ran a repair in a folder you could see. Here you'll arrange for another machine to do the work and leave enough behind for you to judge it. You can rehearse the exercise in a fresh local checkout if you don't have a cloud agent. That will test the instructions and files. It won't tell you what the cloud service can reach.

## 1. Find out where the work happens

**In plain terms.** The model can be a remote service while the tools run on your computer. To find out what happens when you close the laptop, follow the tools. **Who should read it:** anyone choosing between a local agent, a remote session and a background job.

There are several places a job can live. You can type in a browser while the commands run on a machine in your office. You can type in a desktop app while the commands run on a machine provisioned for the task. You can also have a scheduled job that starts an agent in a new workspace on each run.

The important distinction is the location of the running process. The model can be the same service in both of these arrangements.

```mermaid
flowchart TD
  subgraph L[Local agent]
    LA[Your laptop: agent and tools] --> M1[Model service]
    M1 --> LA
    LA --> LF[Files on your laptop]
  end
  subgraph C[Cloud agent]
    CA[Remote machine: agent and tools] --> M2[Model service]
    M2 --> CA
    CA --> CF[Remote checkout and outputs]
  end
```

Ask four questions before choosing.

| Question | Why it changes the assignment |
| --- | --- |
| What keeps the process running? | A session that depends on your laptop can't check a build after you switch it off. |
| Where does it get its files? | A checkout of a branch won't include the repair you haven't committed. |
| Whose access does a tool use? | A tool connected to your account may reach things a checkout alone couldn't. |
| What can I retrieve afterwards? | A path to a screenshot on a discarded machine is a poor handover. |

A cloud agent is particularly attractive when it can start from a known state and end with a reviewable change. If the fault only appears with your controller plugged in, keep at least the final check on the machine with the controller. You can still ask a remote agent to trace how the game handles input and prepare a candidate.

### A choice you can check in the product

Look at the environment selector in the tool you use. For example, [GitHub's comparison of Copilot environments](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) distinguishes sessions based on GitHub Actions, where edits are confined to one repository, from cloud sandboxes that can span repositories in an organisation. [OpenAI's cloud environment guide](https://learn.chatgpt.com/docs/environments/cloud-environments) describes how to prepare a workspace and limit the network destinations available to it.

Those are useful questions to take to any provider. Confirm the settings on the environment you're about to use. The fact that a colleague can open both projects in a chat tells you very little about which checkout your job will edit.

## 2. Commission a run that changes nothing

**In plain terms.** Try the environment with a known failure before you trust it with a repair. **Who should read it:** anyone setting up a project for remote work.

Use a scratch repository you're allowed to share with the service. Put the original, broken `site.mjs` and `check.mjs` from lesson 2 at its root. If you already repaired the exercise, use the original examples again. Keep the repaired copy separately.

1. Record the revision containing those two files. In Git, `git rev-parse HEAD` prints the identifier of the current commit. Check that both files are in that commit. A file you can see in your editor may still be untracked.
2. Select that repository and revision in a fresh environment. If you can only select a branch, compare the revision the agent actually gets with the one you recorded.
3. Choose a runtime with Node.js 22 or later available. No package installation, production data or external services are needed for this example. Keep the agent's access as narrow as the job allows.
4. Find where the service shows the run, how to cancel it and where it returns files or changes. Set the available time or spend limits before starting. Check whether the service creates a branch or pull request automatically. Use a scratch project where those effects are acceptable.
5. Start with the following task. If the product offers a read-only mode, use it for this trial.

```assignment
Check a fresh workspace

In the selected scratch repository report the checked-out revision, working directory and Node version. Confirm site.mjs and check.mjs are present at the root. Run node check.mjs once, capture the exit status and identify the failing case and the names actually shown. Don't edit files, install packages, print environment variables or change any remote state.

If you cannot run the check, give the first missing prerequisite and stop. If it passes, report exactly what ran. Leave the repair to a separate task.
```

Compare the result with your own record. You want the same revision, three passing cases, and Back with Touch showing Pond, Keys and Orbit. The program should exit with status one. A red mark beside this command is excellent news. You've reproduced the starting conditions.

### When green means you have the wrong job

Suppose the revision is right and the run is green. Ask for the names of the cases it ran. The job may have executed the project's usual checks, none of which know about your two files. Or a setup step might have changed the working tree after checkout. Look at the command, its output and any differences from the recorded revision. The identifier alone doesn't establish what was on disk when the command ran.

If the command can't start, look at the first failure. A missing browser binary, an unavailable package and a test that timed out waiting for a page are three different problems. Giving the model another ten turns to edit the page won't install the browser.

## 3. Give the remote machine a repeatable start

For the full games site you may need a runtime, dependencies, a browser, a local server and test data. Watch a colleague start from a clean checkout. Anything they copy from a personal folder or remember to type from habit is a candidate for the project's setup instructions.

| Stage | Games site example | Evidence to keep |
| --- | --- | --- |
| Prepare | Install the versions recorded by the project and the browser used by the test. | Runtime and browser versions, setup result |
| Start | Launch a local server with the sample catalogue. | Address and a successful request for the expected sample |
| Work | Reproduce Back, edit the site and repeat the journey. | Starting revision, changed files, failing and passing observations |
| Finish | Export the change and the short test report before the workspace goes away. | A patch or review link and evidence you can open outside the session |

Run it once from a cold start. Then run it with whatever the service normally reuses between tasks. A warm environment can hide a dependency the setup forgot. It can also bring back yesterday's catalogue. Put a recognisable record in the sample and check it reaches the page.

![Imagine packing the next run into a suitcase. You put in the checkout and the setup script. The games load on your laptop because you once installed a browser by hand. What would install it on an empty machine?](illustration/clean-start)

### Who else gets to use the tools?

A project can contain instructions, build scripts and data written by other people. A task that says "run the tests" may execute code supplied with the change. Consider what that code could read or change in the environment you've prepared. Keep a trial on invented data. Use the service's access controls to withhold credentials and publishing rights the job doesn't need.

If a real project needs access to a private dependency, identify the particular package and the stage that needs it. Have the person responsible for the environment arrange the narrow access that stage requires. Check what persists into the working session, including files left by setup. Keep credentials out of the brief, test report and screenshots. [Practical AI lesson 9](file/7a3f2c68-91de) goes further into enforcing limits around tools.

## 4. Leave it running and come back to evidence

Start the repair from the same broken revision using the assignment in lesson 2. Give the agent a way to return a patch or a change on an isolated branch in line with your project rules. Ask for the original command, its result before and after, and any check it had to leave out. Decide in advance who can merge the result.

When you return, open the actual change first. Has the agent edited the exercise or the examiner? Apply the change to a clean copy of the original, repeat the check and try clearing the filter. If you can't retrieve the change, a screenshot of a green terminal gives you very little to work with.

### Rehearse an interruption

Suppose the status page stops updating after "Preparing review". A colleague suggests starting again. What might happen twice?

| Last durable evidence | First thing to do |
| --- | --- |
| A running job with an identifier | Check its status and timeout before starting a competing writer. |
| A patch against the expected revision | Retrieve it and verify it locally. You may already have the work. |
| A remote branch and no recorded review link | Look for an existing review of that branch before creating another. |
| A message saying an update was sent | Check the destination or delivery record. An absent acknowledgement leaves the outcome unknown. |

A useful design gives a job a stable identity. Call this one "filter return, exercise revision 1". Keep the identifier of each attempt alongside it. If the work is retried, find out what the earlier attempt left behind. An identifier helps you look it up. Preventing two simultaneous attempts from creating the same item requires support from the system that accepts the write, or one person or process controlling that step.

### Exercise

The cloud run started from revision A. You have since changed the game list in revision B. The agent's patch applies cleanly to B. It includes a successful test report from A. Which claim would you make to a colleague?

You can say that the change was checked against A and applies to B. You can only say it passed on B after running the relevant checks there. If B introduced a missing controls field, add that example before repeating the journey. A clean merge tells you that Git could put the text together.

## 5. Choose the next job to send away

Take the last three tasks you did locally. For each one, write down the first thing a remote agent would have been missing. You may find that one needs a file, one needs a decision from a designer and one needs nothing more than a clean checkout. Start with the third. Compare how long you spent preparing and reviewing it with the time you got back.

The games site is about to need something else. Its catalogue lives in a separate project. The site can be working exactly as designed and still advertise a game that needs a keyboard. [Lesson 4](file/c03b8f42-9e1e) takes the job across that boundary.

## 6. Prepare a cloud run

A cloud worker has returned a green check in twelve seconds. Your laptop still reproduces the fault. Decide whether to ask for a repair or spend the next run on the environment.

```assignment
Reconcile two checkouts

Locally revision A with an untracked sample file runs four checks and fails Back with Touch. Cloud job 42 reports revision A, three checks passed and no patch. The job page now says complete. I have a separate change in my working tree.

Prepare a read-only investigation for a new worker. Give the first observation that could distinguish a missing fixture from a different test command. Specify what to keep outside the worker and when a repair could begin. Do not upload files, launch a job or change any permissions.
```

Ask for the actual command and the cases it discovered. The untracked file is a lead. You still need evidence that it supplies the missing case. Check the contents and suitability of any proposed sample before sharing it.

To repeat this workflow, use the [prepare-cloud-run skill](file/c03b8f42-9e36).

## Say it two ways

| Idea | Technical version | Non-technical version |
| --- | --- | --- |
| Reproducibility | Restore the same inputs and observe the same starting failure. | Can the other machine see the problem? |
| Artefact | A result retained outside the job's workspace. | Can I open the evidence after the machine is gone? |
| Idempotence | Repeating an operation has the same intended effect as doing it once. | If we try again, will there still be just one ticket? |

## Misconceptions to correct

### "The cloud agent has my project"

**True:** The service may have access to the repository and its history.

**Misleading:** Your local edits, development services, test records and attached devices can all be absent.

**What to say:** Which revision did it run and what could it reach?

## Glossary

| Term | Meaning |
| --- | --- |
| Checkout | A working copy of files from a particular revision. |
| Cold start | Starting without relying on files cached by an earlier run. |
| Workspace | The files and tools available to the job while it runs. |
| Retry | A further attempt at the same job, which may have already produced some effects. |

## Sources

Compare [GitHub's cloud session options](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github) with [OpenAI's cloud environment settings](https://learn.chatgpt.com/docs/environments/cloud-environments). For projects using Actions, read [GitHub's guidance on secure use](https://docs.github.com/en/actions/reference/security/secure-use) before giving a job access to shared resources.
