export function esMayorDeEdad(edad: number): boolean {
  if (typeof edad !== "number" || isNaN(edad) || edad < 0) {
    throw new Error("Edad inválida");
  }
  return edad >= 18;
}
