# Clases de equivalencia - esMayorDeEdad

## Reglas del negocio

- Mayor de edad ≥ 18 años → ✅ devuelve true
- Menor de edad < 18 años → ❌ devuelve false
- Entradas inválidas → arroja error (edad negativa, NaN, null, undefined)

## Casos de prueba

| Caso | Edad      | Resultado esperado |
| ---- | --------- | ------------------ |
| 1    | 17        | ❌ false           |
| 2    | 18        | ✅ true            |
| 3    | 25        | ✅ true            |
| 4    | -5        | ❌ Error           |
| 5    | NaN       | ❌ Error           |
| 6    | null      | ❌ Error           |
| 7    | undefined | ❌ Error           |

## Notas

- Cada caso corresponde a una clase de equivalencia o prueba de frontera.
- Debe ser cubierto en los tests unitarios para asegurar cobertura completa.
