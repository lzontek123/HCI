# Human Care Index — System Learning Hub

A static, dependency-free prototype for a health-system learning workflow. It demonstrates how operational, patient-experience, workforce and safety signals can be reviewed together without profiling individual patients or making clinical decisions.

## Run locally

Open `index.html` in a modern browser. No server, package manager, account, or real data is required.

## Create the monthly synthetic dataset

Node.js is the only requirement:

```powershell
node scripts/generate-demo-data.mjs data
```

This creates five CSV files for October 2026. The deliberately embedded pattern is increased evening ED pressure between 15–25 October; it appears across operational, workforce, safety and patient-feedback data. All content is synthetic and contains no patient or staff identities.

## Prototype scope

- Synthetic demonstration data only.
- Dashboard for linked system-level signals.
- Learning-case workflow: evidence, conditions to explore, actions and ownership.
- Local CSV field/row preview; uploaded data does not leave the browser.

## Intentional non-goals

- No EHR integration or patient-level records.
- No clinical recommendations, risk scoring, or causal claims.
- No production authentication, audit trail, persistence, or compliance certification.

## Production direction

For a pilot, use batch CSV exports into a segregated EU-hosted tenant, validate the agreed data minimisation and legal basis with each health system, and use a human-reviewed workflow. Add FHIR/API integrations only after the pilot proves a repeatable source mapping.
