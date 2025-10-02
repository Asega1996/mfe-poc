# MFE Project – Vue + React MFEs

## Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Setup](#setup)
- [Running the App](#running-the-app)
- [State Management](#state-management)
- [Micro Frontend Communication](#micro-frontend-communication)
- [Useful Links](#useful-links)

---

## Overview

This is a PoC project demonstrating a **Micro Frontend architecture** where Vue and React apps coexist in a single host using **Webpack Module Federation**.

- **Host:** Integrates multiple micro frontends (MFEs).
- **MFEs:**
  - **React:** Navbar component with links and a counter state.
  - **Vue:** Interactive dashboard with buttons and state-driven actions.

---

## Project Structure

```
root/
├─ host/
│ ├─ src/
│ │ ├─ bootstrap.ts
│ │ ├─ store/
│ │ └─ index.html
│ ├─ package.json
│ └─ webpack.config.js
│
├─ mfe-navbar/
│ ├─ src/
│ │ ├─ bootstrap.tsx
│ │ ├─ components/
│ │ └─ index.html
│ ├─ package.json
│ └─ webpack.config.js
│
├─ mfe-dashboard/
│ ├─ src/
│ │ ├─ main.ts
│ │ ├─ app/
│ │ │ ├─ App.vue
│ │ │ └─ components/
│ │ └─ assets/
│ ├─ package.json
│ └─ webpack.config.js
```

---

## Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/Asega1996/mfe-poc.git
```

2. Install dependencies for each project:

```bash
cd host
npm install

cd ../mfe-navbar
npm install

cd ../mfe-dashboard
npm install
```

3. Make sure all MFEs and host use compatible versions of React, ReactDOM, Vue, Redux Toolkit, and React Redux.

To do this, it may be necessary to review the package.json files for each project.

---

## Running the App

You should run each sequence on a different terminal.

1. Start the Navbar MFE:

```bash
cd mfe-navbar
npm start
```

2. Start the Dashboard MFE:

```bash
cd mfe-dashboard
npm start
```

3. Start the Host application:

```bash
cd host
npm start
```

4. Open your browser at http://localhost:3000 (default port), you can change the ports checking de /config directory on each project.

---

## State Management

-
- The host contains the Redux main store, defined on host/store/\*
- For the use of components in standalone mode (simulating different development equipment), a copy of the state defined for the host has been included in each MFE.

---

## Micro Frontend Communication

- Global state management is configured with [Redux](https://redux.js.org/).
- Shared state is maintained via [Redux Toolkit](https://redux-toolkit.js.org/).
- The host injects the store into each MFE in the mount function usage.

---

## Useful Links

- **Module Federation (Webpack 5)** – [https://webpack.js.org/concepts/module-federation/](https://webpack.js.org/concepts/module-federation/)  
  Learn how Webpack 5 enables multiple frontends to share modules at runtime.

- **Redux Toolkit** – [https://redux-toolkit.js.org/](https://redux-toolkit.js.org/)  
  Official documentation for Redux Toolkit, including slices, actions, and store configuration.

- **React** – [https://reactjs.org/](https://reactjs.org/)  
  Official React documentation.

- **React Redux** – [https://react-redux.js.org/](https://react-redux.js.org/)  
  Guides for connecting React components to a Redux store using Provider and hooks.

- **Vue 3** – [https://vuejs.org/](https://vuejs.org/)  
  Official Vue 3 guide and API documentation.

- **TypeScript** – [https://www.typescriptlang.org/](https://www.typescriptlang.org/)  
  Learn about TypeScript types, modules, and tooling.

- **SCSS / Sass** – [https://sass-lang.com/](https://sass-lang.com/)  
  Styling guide for writing SCSS/Sass efficiently.

- **React Icons** – [https://react-icons.github.io/react-icons/](https://react-icons.github.io/react-icons/)  
  Library for including SVG icons in React projects.
