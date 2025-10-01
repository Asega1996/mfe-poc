# Microfrontend POC Monorepo

Este repositorio es una **prueba de concepto (POC)** para demostrar la integración de **Microfrontends (MFE)** utilizando distintas tecnologías dentro de un mismo ecosistema.

---

## Objetivo

El propósito de este proyecto es explorar y validar patrones de arquitectura MFE, permitiendo que diferentes equipos trabajen en **módulos independientes** con tecnologías distintas, y luego los integren en un host común.

---

## Estructura del Monorepo

mfe-poc/
├─ host/ # Aplicación host que consume los microfrontends
├─ mfe-navbar/ # Microfrontend construido con React
├─ mfe-dashboard/ # Microfrontend construido con Vue 3
└─ README.md

# Levantar el host y los microfrontends

cd mfe-navbar
npm run start

cd ../mfe-dashboard
npm run start

cd ../host
npm run start
