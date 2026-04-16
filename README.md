# Calculadora Expo

Aplicación móvil de calculadora creada con [Expo](https://expo.dev), [React Native](https://reactnative.dev/) y [TypeScript](https://www.typescriptlang.org/).

El proyecto usa `expo-router` para la navegación basada en archivos y mantiene la interfaz principal en `app/index.tsx`.

## Características

- Operaciones básicas: suma, resta, multiplicación y división.
- Botón para limpiar, borrar un dígito y cambiar el signo.
- Formato de resultados numéricos.
- Retroalimentación háptica con `expo-haptics`.
- Componentes reutilizables para el display y los botones de la calculadora.

## Estructura principal

- `app/index.tsx` — pantalla principal y lógica de la calculadora.
- `app/_layout.tsx` — layout global de la app.
- `components/CalculatorButton.tsx` — botón reutilizable de la calculadora.
- `components/CalculatorDisplay.tsx` — display reutilizable del valor actual.
- `constants/theme.ts` — colores compartidos.

## Requisitos

- Node.js instalado.
- Dependencias del proyecto instaladas.
- Expo CLI disponible mediante `npx`.

## Cómo ejecutar el proyecto

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Inicia el proyecto:

   ```bash
   npx expo start
   ```

Luego puedes abrir la app en:

- [Expo Go](https://expo.dev/go)
- un emulador Android
- un simulador iOS
- una build de desarrollo

## Desarrollo

Puedes modificar la pantalla principal directamente en `app/index.tsx`.

Si necesitas reiniciar la estructura base del proyecto, ejecuta:

```bash
npm run reset-project
```

## Recursos útiles

- [Documentación de Expo](https://docs.expo.dev/)
- [Guía de Expo Router](https://docs.expo.dev/router/introduction/)
- [Tutorial de Expo](https://docs.expo.dev/tutorial/introduction/)

## Nota

Este proyecto está pensado para mantener la lógica de la calculadora simple y la UI organizada en componentes reutilizables, sin complicar la estructura innecesariamente.
