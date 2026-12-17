import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { addContact, loadContacts } from "@/lib/contacts";
import { ContactFields, EMPTY, toErrors, type Errors } from "./ContactFields";

export function ContactForm({ onSaved }: { onSaved: () => void }) {
  const [value, setValue] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(value);
    if (!parsed.success) { setErrors(toErrors(parsed.error.issues)); return; }
    const res = addContact(loadContacts(), parsed.data);
    if (!res.ok) { toast.error(res.error); return; }
    setValue(EMPTY); setErrors({}); onSaved();
    toast.success("¡Gracias! Hemos recibido tu mensaje.");
  };

  return (
    <section className="bg-background px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-display text-4xl font-bold text-primary sm:text-5xl">Escríbenos</h2>
        <p className="mt-3 text-center text-muted-foreground">Los campos marcados con * son obligatorios.</p>
        <form onSubmit={submit} noValidate className="mt-10 rounded-xl border bg-card p-6 shadow-sm sm:p-8">
          <ContactFields value={value} onChange={setValue} errors={errors} idPrefix="contacto" />
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => { setValue(EMPTY); setErrors({}); }}>Cancelar</Button>
            <Button type="submit">Enviar</Button>
          </div>
        </form>
      </div>
    </section>
  );
}
