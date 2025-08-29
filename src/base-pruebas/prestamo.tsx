export type Ocupacion = "estudiante" | "empleado" | "retirado";

export interface Persona {
  edad: number;
  ocupacion: Ocupacion;
  tieneDeudas: boolean;
}

export function puedeAprobarPrestamo(persona: Persona): boolean {
  // --- Validaciones ---
  if (
    typeof persona.edad !== "number" ||
    isNaN(persona.edad) ||
    persona.edad < 0
  ) {
    throw new Error("Edad inválida");
  }

  if (
    persona.tieneDeudas === null ||
    persona.tieneDeudas === undefined ||
    typeof persona.tieneDeudas !== "boolean"
  ) {
    throw new Error("Valor de deudas inválido");
  }

  if (
    persona.ocupacion !== "estudiante" &&
    persona.ocupacion !== "empleado" &&
    persona.ocupacion !== "retirado"
  ) {
    throw new Error("Ocupación no válida");
  }

  // --- Lógica de aprobación ---
  if (persona.ocupacion === "estudiante") {
    return false;
  }

  if (persona.ocupacion === "empleado") {
    return true;
  }

  // retirado
  return !persona.tieneDeudas;
}
