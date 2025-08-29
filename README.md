# Proyecto de Pruebas Unitarias con Vitest

Este proyecto contiene funciones en **TypeScript** para evaluar condiciones de aprobación de préstamos, junto con sus **pruebas unitarias** usando **Vitest**.  
Se incluye la documentación de las **tablas de decisiones** y **clases de equivalencia**.

---

## Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 18 o superior recomendada)
- [npm](https://www.npmjs.com/)

---

## Instalación

Clona este repositorio y luego instala las dependencias:

git clone https://github.com/tuusuario/tu-repo.git
cd tu-repo
npm install

      - Estructura del proyecto

├── src/ # Código fuente de las funciones
│ └── funciones.tsx
├── tests/ # Pruebas unitarias con Vitest
│ └── funciones.test.ts
├── docs/ # Documentación (tablas de decisiones y clases de equivalencia)
│ ├── tabla-decisiones.md
│ ├── clases-equivalencia.md
│ ├── tabla-decisiones.pdf
│ └── clases-equivalencia.pdf
├── package.json
├── tsconfig.json
├── vitest.config.ts
└── README.md

## Ejecutar pruebas

Para correr todas las pruebas unitarias:

- npm run test

## Generar reporte de cobertura

Ejecutar el siguiente comando:

- npm run test:coverage

## Configuracion Vitest & package.json

- Configuración de Vitest:

import { defineConfig } from "vitest/config";

export default defineConfig({
test: {
include: ["src/**/*.test.{ts,tsx}"],
environment: "node",
globals: true,
},
});

- Configuracion de package.json

{
"name": "proyecto-pruebas",
"version": "1.0.0",
"description": "Proyecto de pruebas unitarias con Vitest",
"main": "index.js",
"scripts": {
"test": "vitest",
"test:coverage": "vitest run --coverage",
"build": "tsc"
},
"keywords": ["vitest", "typescript", "testing", "unit-tests"],
"author": "Jeremy Miller",
"license": "MIT",
"devDependencies": {
"typescript": "^5.3.3",
"vitest": "^1.0.0"
}
}

## Buenas prácticas aplicadas

- Cobertura al 100% de funciones con pruebas unitarias.

- Pruebas de frontera y valores inválidos.

- Tablas de decisiones y clases de equivalencia documentadas.

- Scripts listos para pruebas y reporte de cobertura.

       👤 Autor

- Nombre: Jeremy Rodriguez

- Curso: Aseguramiento de la Calidad del Software

- Año: 2025
