import { describe, expect, it, beforeEach } from "vitest";
import { contactSchema, isAllowedInput } from "@/lib/validation";
import { addContact, resetContacts } from "@/lib/contacts";

const base = { nombre: "Ana", apellidos: "Pérez Núñez", email: "ana@ejemplo.com", telefono: "", comentarios: "Hola" };

describe("validación del formulario", () => {
  it("nombre solo letras y máx. 100", () => {
    expect(contactSchema.safeParse({ ...base, nombre: "Ana2" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...base, nombre: "a".repeat(101) }).success).toBe(false);
    expect(contactSchema.safeParse({ ...base, nombre: "a".repeat(100) }).success).toBe(true);
  });
  it("apellidos máx. 200", () => {
    expect(contactSchema.safeParse({ ...base, apellidos: "b".repeat(201) }).success).toBe(false);
  });
  it("email con formato real", () => {
    expect(contactSchema.safeParse({ ...base, email: "ana@ejemplo" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...base, email: "ana@ejemplo.org" }).success).toBe(true);
  });
  it("teléfono opcional y solo números", () => {
    expect(contactSchema.safeParse({ ...base, telefono: "" }).success).toBe(true);
    expect(contactSchema.safeParse({ ...base, telefono: "+569" }).success).toBe(false);
  });
  it("comentarios obligatorios", () => {
    expect(contactSchema.safeParse({ ...base, comentarios: "  " }).success).toBe(false);
  });
  it("bloquea caracteres erróneos al escribir", () => {
    expect(isAllowedInput("nombre", "José")).toBe(true);
    expect(isAllowedInput("nombre", "José1")).toBe(false);
    expect(isAllowedInput("telefono", "12a")).toBe(false);
  });
});

describe("guardado", () => {
  beforeEach(() => localStorage.clear());
  it("no permite mensajes duplicados", () => {
    const list = resetContacts();
    const first = addContact(list, base);
    expect(first.ok).toBe(true);
    if (first.ok) expect(addContact(first.list, base).ok).toBe(false);
  });
});
