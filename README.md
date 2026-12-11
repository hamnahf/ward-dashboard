# Ward Dashboard

A small web app built with **React and TypeScript** that shows hospital patients on a ward overview. You can search, filter, and change a patient's status.

> The patients are **made up**. No real patient data is used.

![Screenshot of the ward dashboard](docs/screenshot.png)

## Features

- Summary cards that count patients by status (Stable, Observation, Critical)
- Search by name (upper/lower case does not matter)
- Filter by ward and by status, both at the same time
- Change a patient's status from a drop-down; the summary updates immediately
- Works on phones (the layout stacks on small screens)
- Unit tests for the filtering logic

## How to run it

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
npm install      # downloads the libraries (once)
npm run dev      # starts the app, then open the address it prints
npm test         # runs the tests
npm run build    # checks the types and builds the final version
```

## How the code is organised

| File | Purpose |
|---|---|
| `src/types.ts` | TypeScript types for patients, statuses and filters |
| `src/data.ts` | the made-up patient list |
| `src/filters.ts` | plain functions: filter, count, update (no React inside, easy to test) |
| `src/filters.test.ts` | tests for those functions (Vitest) |
| `src/components/` | small React components: `SearchBar`, `StatusSummary`, `PatientTable` |
| `src/App.tsx` | holds the state and connects everything |

## What I learned

- Using TypeScript types so mistakes (like a wrong status name) are caught before the app runs.
- Building React components and keeping data in state with `useState`.
- Keeping logic in separate functions so it can be tested without a browser.
- Making a form usable: every input has a label.

## Possible next steps

- Add a form to add a new patient.
- Save changes in the browser with `localStorage`.
- Load patients from a small backend instead of a fixed list.
