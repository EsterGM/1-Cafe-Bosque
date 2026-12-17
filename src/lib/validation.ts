import { z } from "zod";

export const LETTERS = /^[\p{L}\s]*$/u;
export const DIGITS = /^[0-9]*$/;
// usuario@dominio.ext with a TLD of 2+ letters (.com, .net, .org, .cl…)
export const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
export const EMAIL_CHARS = /^[A-Za-z0-9._%+@-]*$/;

export const FORMAT_HELP = {
  nombre: "El nombre solo puede contener letras (se admiten tildes, ñ y espacios), hasta 100 caracteres.",
  apellidos: "Los apellidos solo pueden contener letras (se admiten tildes, ñ y espacios), hasta 200 caracteres.",
  email: "El email debe tener el formato ejemplo@ejemplo.com (también .net, .org, .cl…), sin espacios ni símbolos especiales.",
  telefono: "El teléfono solo admite números (0-9), sin espacios, guiones ni el signo +.",
} as const;

export type Field = keyof typeof FORMAT_HELP;

export function isAllowedInput(field: Field, value: string): boolean {
  if (field === "nombre" || field === "apellidos") return LETTERS.test(value);
  if (field === "telefono") return DIGITS.test(value);
  return EMAIL_CHARS.test(value);
}

export const contactSchema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio").max(100, "Máximo 100 caracteres").regex(LETTERS, "Solo letras"),
  apellidos: z.string().trim().min(1, "Los apellidos son obligatorios").max(200, "Máximo 200 caracteres").regex(LETTERS, "Solo letras"),
  email: z.string().trim().min(1, "El email es obligatorio").max(255).regex(EMAIL, "Email no válido (ej.: ejemplo@ejemplo.com)"),
  telefono: z.string().trim().max(20, "Máximo 20 dígitos").regex(DIGITS, "Solo números"),
  comentarios: z.string().trim().min(1, "Los comentarios son obligatorios").max(1000, "Máximo 1000 caracteres"),
});

export type ContactInput = z.infer<typeof contactSchema>;
