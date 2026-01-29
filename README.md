# Project Setup and Playwright Commands

This project provides instructions on setting up **Playwright** for running end-to-end tests and provides details on the Playwright commands you can use.

---

## Prerequisites

- NodeJS (Check Node Version: `node -v`)
- NPM (Check NPM Version: `npm -v`)

---

## Project Setup

1. Create a blank project folder.
2. Open the folder in your preferred IDE, such as Visual Studio Code.
3. Open the terminal and navigate to the project folder.

---

## Initializing the Project

To initialize the project, run the following command in the terminal:

```bash
npm init -y

```

## Install Playwright browsers

```bash
npx playwright install

```
## Verifying Playwright Installation

To verify the Playwright installation, run the following command:

```bash
npx playwright --version

```
## Opening Playwright

To open Playwright Test Runner UI:

```bash
npx playwright test --ui