# Human Care Index — System Learning Hub

This static demo helps a hospital team review operational, patient experience, workforce and safety signals alongside evidence, learning cases and follow-up actions. It uses synthetic data.

## Run the demo

Open `index.html` in a browser. The demo screens use preloaded example data. The Data Health screen previews the structure of a CSV in the browser.

To generate five synthetic CSVs for October 2026 locally, run the following command with Node.js. The files are written to the ignored `data/` directory.

```powershell
node scripts/generate-demo-data.mjs data
```

## Develop with Spec Kit and Codex

Open the repository folder in VS Code, then open the Codex sidebar. The repository includes the Codex skills installed by GitHub Spec Kit 1.4.7. Type `$` in the Codex composer to find them.

1. Review the [project constitution](.specify/memory/constitution.md) and the [first feature specification](specs/001-ed-wait-csv/spec.md).
2. Use `$speckit-specify` for a new feature or `$speckit-clarify` to resolve ambiguities in a draft. Review the user scenarios and acceptance criteria before planning.
3. Use `$speckit-plan` and `$speckit-tasks` to plan the implementation and separate it into testable changes.
4. Use `$speckit-implement` to implement the tasks. Review the diff and verify the acceptance scenarios before merging.

For a fresh clone, use the following command in PowerShell to select the first feature for the Spec Kit workflow. The selection is local to the checkout.

```powershell
Set-Content -LiteralPath .specify/feature.json -Encoding utf8 -Value '{"feature_directory":"specs/001-ed-wait-csv"}'
```
