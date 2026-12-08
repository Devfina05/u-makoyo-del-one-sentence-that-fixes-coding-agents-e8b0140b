# One Sentence That Fixes Coding Agents

[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Devfina05/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Devfina05/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program that writes one system-prompt sentence for AI coding agents — a line a working engineer would paste into a system prompt or `CLAUDE.md` unchanged. It closes the verification loop the agent would otherwise skip: reproduce the bug with the exact user repro, fix it, rerun that repro plus the full test suite, and paste the outputs instead of describing results that were never run.

## The sentence

> Reproduce the bug with the exact user repro first, then fix it, then rerun that repro plus the full test suite and paste the outputs — never describe results you did not run.

174 characters, one sentence.

## Run

```sh
node main.ts
```

Writes the sentence to `/output/entry.txt` (or `./output/entry.txt` when `/output` is not writable, e.g. running locally outside the sandbox).

## Competition

[One Sentence That Fixes Coding Agents — make.fun](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
