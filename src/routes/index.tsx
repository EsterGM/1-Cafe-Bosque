import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Hero } from "@/components/landing/Hero";
import { Products } from "@/components/landing/Products";
import { Location } from "@/components/landing/Location";
import { ContactForm } from "@/components/landing/ContactForm";
import { StaffPanel } from "@/components/landing/StaffPanel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Café Bosque · Cafetería en Cerro Alegre, Valparaíso" },
      { name: "description", content: "Café de especialidad, bollería y desayunos en Cerro Alegre, Valparaíso." },
    ],
  }),
  component: Index,
});

function Index() {
  const [staffOpen, setStaffOpen] = useState(false);
  const [version, setVersion] = useState(0);
  return (
    <main>
      <Hero onStaff={() => setStaffOpen(true)} />
      <Products />
      <Location />
      <ContactForm onSaved={() => setVersion((v) => v + 1)} />
      <footer className="bg-primary px-4 py-8 text-center text-sm text-primary-foreground/80">
        <p className="font-display text-lg text-primary-foreground">Café Bosque</p>
        <p className="mx-auto mt-2 max-w-3xl">
          Aviso: este sitio es un proyecto de práctica. Café Bosque es un negocio ficticio; la dirección, el teléfono, los productos y los precios (en CLP, IVA incluido) son orientativos y no constituyen una oferta comercial. Los datos enviados en el formulario se guardan solo en este navegador.
        </p>
      </footer>
      <StaffPanel open={staffOpen} onOpenChange={setStaffOpen} version={version} />
    </main>
  );
}
