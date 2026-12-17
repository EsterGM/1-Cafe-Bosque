import type { ContactInput } from "./validation";

export interface Contact extends ContactInput {
  id: string;
  fecha: string; // ISO
}

export const STORAGE_KEY = "cafe-bosque-contactos";

export const SEED: Contact[] = [
  { id: "seed-1", nombre: "Camila", apellidos: "Rojas Fuentes", email: "camila.rojas@gmail.com", telefono: "56912345678", comentarios: "¿Tienen leche de avena para el latte? Me encantaría probarlo este sábado.", fecha: "2026-12-01T10:15:00.000Z" },
  { id: "seed-2", nombre: "Matías", apellidos: "González Pérez", email: "mgonzalez@outlook.com", telefono: "", comentarios: "Quisiera reservar una mesa para 8 personas el viernes a la hora de once.", fecha: "2026-12-03T17:40:00.000Z" },
  { id: "seed-3", nombre: "Valentina", apellidos: "Muñoz Soto", email: "vale.munoz@empresa.cl", telefono: "56987654321", comentarios: "¿Hacen pedidos de kuchen de murta enteros para cumpleaños?", fecha: "2026-12-05T12:05:00.000Z" },
  { id: "seed-4", nombre: "José Ignacio", apellidos: "Díaz Contreras", email: "jidiaz@uv.org", telefono: "56222334455", comentarios: "Excelente el filtrado de Colombia. ¿Venden el café en grano para llevar?", fecha: "2026-12-07T09:30:00.000Z" },
  { id: "seed-5", nombre: "Francisca", apellidos: "Araya Vidal", email: "fran.araya@yahoo.net", telefono: "", comentarios: "¿El local es accesible para silla de ruedas? Gracias.", fecha: "2026-12-09T15:20:00.000Z" },
];

function storage(): Storage | null {
  return typeof window === "undefined" ? null : window.localStorage;
}

export function loadContacts(): Contact[] {
  const s = storage();
  if (!s) return [];
  const raw = s.getItem(STORAGE_KEY);
  if (raw === null) {
    saveContacts(SEED);
    return [...SEED];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Contact[]) : [];
  } catch {
    return [];
  }
}

export function saveContacts(list: Contact[]): void {
  storage()?.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function isDuplicate(list: Contact[], input: ContactInput, ignoreId?: string): boolean {
  const email = input.email.trim().toLowerCase();
  const text = input.comentarios.trim().toLowerCase();
  return list.some((c) => c.id !== ignoreId && c.email.toLowerCase() === email && c.comentarios.trim().toLowerCase() === text);
}

export type AddResult = { ok: true; list: Contact[] } | { ok: false; error: string };

export function addContact(list: Contact[], input: ContactInput, now = new Date()): AddResult {
  if (isDuplicate(list, input)) return { ok: false, error: "Ya recibimos un mensaje idéntico desde este email." };
  const contact: Contact = { ...input, id: `c-${now.getTime()}-${Math.floor(Math.random() * 1e6)}`, fecha: now.toISOString() };
  const next = [contact, ...list];
  saveContacts(next);
  return { ok: true, list: next };
}

export function updateContact(list: Contact[], id: string, input: ContactInput): AddResult {
  if (isDuplicate(list, input, id)) return { ok: false, error: "Ya existe un mensaje idéntico desde este email." };
  const next = list.map((c) => (c.id === id ? { ...c, ...input } : c));
  saveContacts(next);
  return { ok: true, list: next };
}

export function deleteContact(list: Contact[], id: string): Contact[] {
  const next = list.filter((c) => c.id !== id);
  saveContacts(next);
  return next;
}

export function resetContacts(): Contact[] {
  saveContacts(SEED);
  return [...SEED];
}
