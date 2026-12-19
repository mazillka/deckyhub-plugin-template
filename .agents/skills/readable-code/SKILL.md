---
name: readable-code
description: Write code that people can read and maintain: a reviewer understands it in one read, and the next person can change it safely. Use when writing, changing or reviewing code in src/ or main.py, when a function or component has grown hard to follow, or when asked to make code clearer or easier to review.
---

# Readable, maintainable code

- **Readable:** a reviewer reading a diff once, with no running app, can say what it does and why without scrolling back.
- **Maintainable:** someone who didn't write it can change it a year from now, knowing what else the change touches, and a test tells them if they broke it.

## Shape

- **One job per function.** If you need "and" to describe it, split it.
- **Short, flat bodies.** Return early on the cases that end the work. Three levels of nesting is the limit; name the inner one.
- **Same level of detail in one function.** Don't mix "open the panel" with "build a URL by hand".
- **Data, then logic, then output.** Compute named values first, then return the JSX or the result; no logic buried in JSX props.

## Names and expressions

- A name says what the thing is or does, in the words of the feature. Booleans read as questions (`isUpdate`), functions as verbs, constants as capitalised nouns. No `data2`, `handle`, `tmp`.
- Rename instead of commenting.
- No nested ternaries or mixed `&&`/`||` chains: pull the condition into a named `const`. Name a regular expression and say what it matches.
- No magic numbers: `PAGE_SIZE = 30` says what 30 is for.
- Prefer the standard library and `@decky/ui` components to a new clever line.

## Comments

Say **why**, in one or two lines, where the code can't: a Steam quirk, a Decky version, a shortcut and its limit. Never what the next line says, never commented-out code. Change a stale comment in the same edit as the code.

## Maintain

- **One home per fact.** A URL, a rule or a number lives in one place and is imported.
- **Follow the pattern already there.** A second, cleverer way is a cost even when it is shorter.
- **No dead code, no "for later".** Delete unused branches, props and files.
- **A change brings its test.** New behaviour gets a test that fails without it; a bug fix gets the test that failed first.
- **Leave it better, not different.** Tidy what you touch in its own commit.

Before you finish, read your diff as the reviewer would, then fix and stop. Readability work that changes behaviour belongs in its own commit.
