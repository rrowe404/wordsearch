# Word Search Generator

A configurable word-search generator built with React and TypeScript. Create an
interactive puzzle to play in the browser or generate a canvas-based image that
can be printed or saved.

## Live demo

<https://rrowe404.github.io/wordsearch/>

## Getting started

### Prerequisites

- Node.js 22.15.0 or newer
- npm 10.0.0 or newer

### Installation

```bash
npm install
```

### Run locally

```bash
npm start
```

The webpack development server is available at
<http://localhost:3000>.

## Project structure

- `src/UI/` contains the React components and page styles
- `src/Rules/` contains puzzle generation, placement, validation, and output rules
- `src/environments/` contains environment-specific settings
- `webpack.common.js`, `webpack.dev.js`, and `webpack.prod.js` configure webpack
- `.github/workflows/main.yml` defines lint, test, build, and deployment jobs

The React entry point is [src/reactMain.tsx](src/reactMain.tsx).
Puzzle configuration is handled by
[src/UI/WordSearchGeneratorForm/WordSearchGeneratorFormComponent.tsx](src/UI/WordSearchGeneratorForm/WordSearchGeneratorFormComponent.tsx),
and generated puzzles are rendered through
[src/UI/WordSearchOutput/WordSearchOutputComponent.tsx](src/UI/WordSearchOutput/WordSearchOutputComponent.tsx).

## Testing

Run the complete test suite with:

```bash
npm test
```

The project includes tests for puzzle generation rules, form validation,
interactive word selection, image output, and React components.

## Deployment

Every push runs lint and test jobs. Pushes to `main` run a production build and
deploy the contents of `dist/` to GitHub Pages.
