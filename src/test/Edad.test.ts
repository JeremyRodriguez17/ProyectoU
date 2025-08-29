import { describe, it, expect } from "vitest";
import { esMayorDeEdad } from "../base-pruebas/mayor-edad";

describe("Pruebas para esMayorDeEdad", () => {
  it("debe retornar true si la edad es 18", () => {
    expect(esMayorDeEdad(18)).toBe(true);
  });

  it("debe retornar true si la edad es mayor a 18", () => {
    expect(esMayorDeEdad(25)).toBe(true);
  });

  it("debe retornar false si la edad es menor a 18", () => {
    expect(esMayorDeEdad(17)).toBe(false);
  });

  it("debe lanzar error si la edad es negativa", () => {
    expect(() => esMayorDeEdad(-5)).toThrow("Edad inválida");
  });

  it("debe lanzar error si la edad no es un número", () => {
    // @ts-expect-error: probando con string
    expect(() => esMayorDeEdad("veinte")).toThrow("Edad inválida");
  });

  it("debe lanzar error si la edad es NaN", () => {
    expect(() => esMayorDeEdad(NaN)).toThrow("Edad inválida");
  });

  it("debe lanzar error si la edad es null", () => {
    // @ts-expect-error: probando con null
    expect(() => esMayorDeEdad(null)).toThrow("Edad inválida");
  });

  it("debe lanzar error si la edad es undefined", () => {
    // @ts-expect-error: probando con undefined
    expect(() => esMayorDeEdad(undefined)).toThrow("Edad inválida");
  });
});
