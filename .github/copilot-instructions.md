# 🧮 Reglas del Proyecto de Calculadora (React Native)

## 1. Stack Tecnológico

- Framework: React Native (Expo con expo-router).
- Lenguaje: TypeScript (tipado estricto).
- Estilos: StyleSheet nativo de React Native.

## 2. Convenciones de Código

- Utiliza siempre Functional Components.
- Evita el uso de any.
- Mantén el código limpio y organizado.
- Implementa lógica y UI en un solo archivo (index.tsx).

## 3. Estructura del Proyecto

- Pantallas principales en: /app
- Archivo principal: app/index.tsx
- Layout global en: app/\_layout.tsx
- Constantes en: /constants

## 4. Prohibiciones

- No usar any.
- No crear componentes adicionales.
- No duplicar lógica innecesaria.

## 5. Flujo de Trabajo

- Implementar la calculadora en app/index.tsx.
- Agregar funcionalidad (=, C, operadores).
- Manejar errores con try/catch.
- Integrar expo-haptics para mejorar la experiencia
