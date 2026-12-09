# Learning path: Beginner to AI-assisted developer

> For people new to programming or early in their career who want to use AI coding tools **without skipping the fundamentals**. Time varies a lot between people; plan for several months of regular practice, not days. Status: **Untested** as a curriculum (a reasoned sequence, not a measured outcome).

## Prerequisites
- Basic computer skills and the ability to install software
- One beginner programming course or tutorial started (any mainstream language)
- Willingness to read errors and documentation

## Learning stages
1. **Fundamentals first.** Variables, functions, control flow, reading stack traces. Use AI to *explain*, not to write everything.
2. **Version control.** Commit often, read diffs. Everything an AI writes must go through `git diff` before you accept it.
3. **Web basics.** HTML, CSS, HTTP, a small backend and a database. Learn what a request and a response are.
4. **Tests and debugging.** Write a failing test, fix it, repeat. Learn to reproduce a bug before changing code.
5. **Working with an AI coding tool.** Give it context (an `AGENTS.md`), ask for small steps, review every change, run the tests.
6. **Safety basics.** Secrets, input validation, why you never paste credentials into a prompt.

## Recommended resources
- Roadmaps for orientation: [roadmap.sh](https://roadmap.sh/)
- Git: [Pro Git](https://git-scm.com/book/en/v2)
- Web: [web.dev Learn](https://web.dev/learn), [MDN accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- Security awareness: [OWASP Top Ten](https://owasp.org/www-project-top-ten/)
- A coding assistant: pick one from the [tools directory](../tools/README.md) and read its official docs (for example [Claude Code](https://code.claude.com/docs/en/overview) or [GitHub Copilot](https://docs.github.com/en/copilot))
- Project instructions: [AGENTS.md](https://agents.md/) and our [template](../templates/AGENTS.md)

## Practical exercises
1. Take an error message you do not understand. Ask an AI to explain it, then confirm the explanation in official documentation.
2. Ask an AI to write a function; before running it, write three test cases yourself. Note where it was wrong.
3. Make an AI-generated change, then explain every line of the diff aloud. Revert any line you cannot explain.
4. Find a hard-coded secret in a sample project and move it to an environment variable using the [env example](../templates/env.example).

## Mini-projects
- A command-line to-do app with tests and a README.
- A small web page that calls a public API, deployed somewhere free, with an `AGENTS.md` describing how to run it.
- Use the [Feature implementation workflow](../workflows/feature-implementation.md) to add one feature to either project.

## Self-assessment questions
- What is the difference between a commit and a branch? How do you undo a bad commit safely?
- Why can AI-generated code that "runs" still be wrong? Give two examples.
- What does a failing test tell you that reading the code does not?
- What is SQL injection and how do parameterized queries prevent it?
- What must never be pasted into a prompt?

## Completion criteria
You can: build and test a small app with version control; explain every line you ship; write a failing test before a fix; use an AI tool in small reviewed steps; and describe three ways AI output can be wrong or unsafe. Next step: [Experienced developer to AI-enabled engineer](experienced-developer-to-ai-enabled-engineer.md) or [Production engineering with AI](production-engineering-with-ai.md).
