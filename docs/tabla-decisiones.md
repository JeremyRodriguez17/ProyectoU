# Tabla de decisiones - puedeAprobarPrestamo

## Reglas del negocio

1. Estudiante → Nunca aprueba.
2. Empleado/Trabajador → Siempre aprueba, incluso con deudas.
3. Retirado → Aprueba solo si no tiene deudas.

## Tabla de decisiones

| Condición / Caso    | 1   | 2   | 3   | 4   | 5   | 6   |
| ------------------- | --- | --- | --- | --- | --- | --- |
| Estudiante          | X   | X   |     |     |     |     |
| Retirado            |     |     |     |     | X   | X   |
| Trabajador          |     |     | X   | X   |     |     |
| Deudas sin pagar    | X   |     | X   |     | X   |     |
| Aprobación préstamo |     |     | X   | X   |     | X   |

## Notas

- Cada columna representa un **caso de prueba** que debe cubrirse en los tests unitarios.
- La fila “Deudas sin pagar” indica si la persona tiene deudas (`Sí`) o no (`No`).
- La fila “Aprobación préstamo” indica el **resultado esperado** para ese caso.
- Esta tabla sirve como guía para crear los tests en Vitest y asegurar cobertura completa.
