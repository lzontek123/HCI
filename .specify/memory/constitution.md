# Human Care Index Constitution

## Core principles

### I. Specify behavior before implementation

Each feature starts with a user goal, scope and observable acceptance scenarios. Review the spec before planning. Update the spec when a requirement changes, and keep it versioned with the implementation.

### II. Use synthetic data and local processing for the demo

Use only synthetic records in fixtures, screenshots and demos. Process imported files in the browser and keep generated data in the ignored `data/` directory.

### III. Explain each indicator

Show the indicator's unit, what it summarizes and how many source records contributed. Use reproducible calculations and clearly describe missing or invalid data. Check each new metric with a synthetic case whose expected result can be calculated by hand.

### IV. Support human review

Signals and indicators inform a team's review of a process. Display their evidence and limitations so that the team can decide what to investigate and measure next.

## Development workflow

Keep the specification, plan, tasks and verification alongside the code. Review changes in Git and verify the main scenario through the application entry point before merging. Changes to these principles belong in the repository with their rationale.

**Version 1.0.0** · 2026-12-03
