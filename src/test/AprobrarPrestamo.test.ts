import { describe, it, expect } from "vitest";
import { puedeAprobarPrestamo, Persona } from "../base-pruebas/prestamo";

describe("puedeAprobarPrestamo - tabla de decisiones completa", () => {
  // -----------------------------
  // Casos válidos (tabla de decisiones)
  // -----------------------------
  it("Estudiante con deudas no debe aprobarse", () => {
    const persona: Persona = {
      edad: 25,
      ocupacion: "estudiante",
      tieneDeudas: true,
    };
    expect(puedeAprobarPrestamo(persona)).toBe(false);
  });

  it("Estudiante sin deudas no debe aprobarse", () => {
    const persona: Persona = {
      edad: 25,
      ocupacion: "estudiante",
      tieneDeudas: false,
    };
    expect(puedeAprobarPrestamo(persona)).toBe(false);
  });

  it("Empleado con deudas debe aprobarse", () => {
    const persona: Persona = {
      edad: 30,
      ocupacion: "empleado",
      tieneDeudas: true,
    };
    expect(puedeAprobarPrestamo(persona)).toBe(true);
  });

  it("Empleado sin deudas debe aprobarse", () => {
    const persona: Persona = {
      edad: 30,
      ocupacion: "empleado",
      tieneDeudas: false,
    };
    expect(puedeAprobarPrestamo(persona)).toBe(true);
  });

  it("Retirado con deudas no debe aprobarse", () => {
    const persona: Persona = {
      edad: 65,
      ocupacion: "retirado",
      tieneDeudas: true,
    };
    expect(puedeAprobarPrestamo(persona)).toBe(false);
  });

  it("Retirado sin deudas debe aprobarse", () => {
    const persona: Persona = {
      edad: 65,
      ocupacion: "retirado",
      tieneDeudas: false,
    };
    expect(puedeAprobarPrestamo(persona)).toBe(true);
  });

  // -----------------------------
  // Pruebas de errores sin usar `as any`
  // -----------------------------
  it("Edad negativa lanza error", () => {
    const persona = {
      edad: -1,
      ocupacion: "empleado",
      tieneDeudas: false,
    } as unknown;
    expect(() => puedeAprobarPrestamo(persona as Persona)).toThrow(
      "Edad inválida"
    );
  });

  it("Edad NaN lanza error", () => {
    const persona = {
      edad: NaN,
      ocupacion: "empleado",
      tieneDeudas: false,
    } as unknown;
    expect(() => puedeAprobarPrestamo(persona as Persona)).toThrow(
      "Edad inválida"
    );
  });

  it("Ocupación inválida lanza error", () => {
    const persona = {
      edad: 25,
      ocupacion: "desempleado",
      tieneDeudas: false,
    } as unknown;
    expect(() => puedeAprobarPrestamo(persona as Persona)).toThrow(
      "Ocupación no válida"
    );
  });

  it("Deudas inválidas lanza error", () => {
    const persona = {
      edad: 25,
      ocupacion: "empleado",
      tieneDeudas: null,
    } as unknown;
    expect(() => puedeAprobarPrestamo(persona as Persona)).toThrow(
      "Valor de deudas inválido"
    );
  });
});
