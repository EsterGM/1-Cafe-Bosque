import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { StaffPanel } from "@/components/landing/StaffPanel";
import { addContact, resetContacts } from "@/lib/contacts";

describe("panel del personal", () => {
  beforeEach(() => localStorage.clear());

  it("muestra la lista del formulario directamente, sin pedir contraseña", async () => {
    addContact(resetContacts(), { nombre: "Ana", apellidos: "Pérez", email: "ana@ejemplo.com", telefono: "", comentarios: "Mensaje nuevo de prueba" });
    render(<StaffPanel open onOpenChange={() => {}} version={0} />);

    expect(await screen.findByText("Mensaje nuevo de prueba")).toBeInTheDocument();
    expect(screen.getByText("6 mensaje(s)")).toBeInTheDocument();
    expect(screen.queryByLabelText("Contraseña")).toBeNull();
  });
});
