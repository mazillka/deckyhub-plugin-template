---
name: test-hygiene
description: Find and remove fake tests (they can't fail, test a mock, or copy the code's own text) and duplicate tests, without losing real coverage. Use when asked to clean up, trim or audit tests, when a suite feels slow or noisy, and before adding a test that may already exist.
---

# Test hygiene

A test is worth keeping only if it fails when the behaviour breaks. Tests that can't fail, or say what another test already says, cost time on every run and hide the ones that matter.

## Fake tests: remove or rewrite

A test is fake when breaking the code it names would not turn it red:

- **No real assertion:** `assertTrue(True)`, an `expect` on a value the test just set, or a test that only calls the code.
- **Testing the mock:** the assertion is about a stand-in's own return value.
- **Copying the source:** it reads a file and checks the text is there when the behaviour could be run instead.
- **Restating a constant:** it asserts a default equals the literal it was just defined as.
- **Skipped or empty:** `skip` with no reason, a commented-out body, a loop over an empty list.

Rewrite it to run the behaviour, or delete it.

## Duplicate tests: merge or remove

- Two tests with the same setup and the same assertion under different names.
- A narrow test fully covered by a broader one that fails the same way.
- The same check repeated per item where one table-driven test says it all.

## Procedure

1. List the tests and group them by what they claim. Read before judging.
2. For each suspect, **break the code on purpose** and run just that test. If it still passes, it is fake. Put the code back.
3. Before deleting, check why it exists (`git log -S"<test name>" --oneline`, `git blame`). A test added with a bug fix guards that bug: keep it.
4. One concern per commit, so a revert is easy.
5. Run the whole suite before and after; the remaining failures must be the same.

Report what you removed and why (can't fail, tests the mock, copies the source, duplicate of X), what still covers the behaviour, and the before and after counts.
