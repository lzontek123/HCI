# Human Care Index

- Read `.specify/memory/constitution.md` and the relevant feature under `specs/` before making a feature change.
- Keep requirements and acceptance scenarios in `spec.md`, design decisions in `plan.md` and implementation steps in `tasks.md`. Update these files when requirements change and report how you verified the acceptance criteria.
- Use synthetic datasets and keep file imports in the browser. The dashboard presents examples for human review.
- The baseline is a static app that opens from `index.html`. Verify it through its browser entry point when editing existing screens. Syntax checks for the baseline are `node --check app.js` and `node --check scripts/generate-demo-data.mjs`.
