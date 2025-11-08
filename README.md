# Playwright Test Automation Suite

This project is a TypeScript-based test automation suite using Playwright for end-to-end testing. It leverages the Page Object Model (POM) design pattern to ensure maintainable and scalable test code. The suite includes centralized text constants for text verification, enhancing reliability and reducing duplication.

## Features

- **TypeScript Integration**: Utilizes static typing with type inference for better code safety and IDE support.
- **Page Object Model (POM)**: Organizes page interactions into reusable classes for cleaner test scripts.
- **Centralized Text Constants**: A dedicated class (`TextConstants`) for storing and verifying UI text elements, preventing hardcoding and typos.
- **Cross-Browser Testing**: Supports testing across multiple browsers (Chromium, Firefox, WebKit) via Playwright.
- **CI/CD Ready**: Easily integrable with GitHub Actions or other CI pipelines for automated testing.

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Skromnyaga/TS-PlayWright.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Project Structure

```
playwright-test-suite/
├── src/
│   ├── pages/          # Page Object Model classes
│   ├── constants/      # Text constants and other shared data
│   │   └── TextConstants.ts  # Centralized text for verification
│   └── tests/          # Test files
├── playwright.config.ts  # Playwright configuration
├── package.json
├── README.md
└── tsconfig.json       # TypeScript configuration
```

- `pages/`: Contains POM classes (e.g., `HomePage.ts`, `LoginPage.ts`) with methods for interacting with page elements.
- `constants/TextConstants.ts`: Defines static readonly properties for UI text, e.g., `WELCOME_MESSAGE: string`.
- `tests/`: End-to-end test files using POM

## Usage

### Running Tests

- Run all tests:
  ```
  npm test