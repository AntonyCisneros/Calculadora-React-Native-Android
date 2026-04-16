# SKILL: Calculadora en React Native

## Contexto

Aplica estas reglas ÚNICAMENTE cuando estés desarrollando una calculadora en React Native utilizando expo-router y retroalimentación táctil (haptics).

## Mejores Prácticas de Implementación

1. _Estructura Simple:_ Implementa toda la interfaz y lógica directamente en index.tsx, sin crear componentes adicionales.
2. _Manejo de Eventos:_ Centraliza la lógica en una función (ej. manejarClick) que controle números, operadores, limpieza (C) y cálculo (=).
3. _Evaluación de Operaciones:_ Utiliza eval() para operaciones básicas, manejando errores con try/catch para evitar fallos en expresiones inválidas.
4. _Uso de Haptics:_ Implementa expo-haptics para generar vibración al presionar botones y mejorar la experiencia del usuario.
5. _Eficiencia:_ Mantén un estado simple (ej. valor) y evita lógica innecesaria.

## Testing

- Verifica operaciones básicas (+, -, \*, /), limpieza de pantalla y manejo de errores.
- Asegúrate de que los botones respondan correctamente y que la vibración se ejecute al presionar.
