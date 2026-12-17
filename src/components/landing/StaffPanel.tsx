import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { deleteContact, loadContacts, resetContacts, updateContact, type Contact } from "@/lib/contacts";
import { ContactFields, toErrors, type Errors } from "./ContactFields";

export function StaffPanel({ open, onOpenChange, version }: { open: boolean; onOpenChange: (o: boolean) => void; version: number }) {
  const [list, setList] = useState<Contact[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<ContactInput | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => { if (open) setList(loadContacts()); else setList([]); }, [open, version]);

  const startEdit = (c: Contact) => {
    setEditing(c.id); setErrors({});
    setDraft({ nombre: c.nombre, apellidos: c.apellidos, email: c.email, telefono: c.telefono, comentarios: c.comentarios });
  };

  const saveEdit = () => {
    if (!editing || !draft) return;
    const parsed = contactSchema.safeParse(draft);
    if (!parsed.success) { setErrors(toErrors(parsed.error.issues)); return; }
    const res = updateContact(list, editing, parsed.data);
    if (!res.ok) { toast.error(res.error); return; }
    setList(res.list); setEditing(null); setDraft(null); toast.success("Mensaje actualizado.");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] w-[95vw] max-w-4xl overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Panel del personal</DialogTitle>
          <DialogDescription>Mensajes recibidos desde el formulario de contacto.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">{list.length} mensaje(s)</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => { setList(resetContacts()); setEditing(null); toast.success("Datos de ejemplo restaurados."); }}>Reiniciar datos de ejemplo</Button>
            </div>
          </div>
          {list.length === 0 && <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">Todavía no hay mensajes.</p>}
          <ul className="space-y-3">
            {list.map((c) => (
              <li key={c.id} className="rounded-lg border bg-card p-4">
                {editing === c.id && draft ? (
                  <>
                    <ContactFields value={draft} onChange={setDraft} errors={errors} idPrefix={`edit-${c.id}`} />
                    <div className="mt-4 flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => { setEditing(null); setDraft(null); }}>Cancelar</Button>
                      <Button size="sm" onClick={saveEdit}>Guardar</Button>
                    </div>
                  </>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                    <div className="min-w-0">
                      <p className="font-semibold">{c.nombre} {c.apellidos}</p>
                      <p className="break-all text-sm text-muted-foreground">{c.email}{c.telefono ? ` · ${c.telefono}` : ""}</p>
                      <p className="mt-2 text-sm">{c.comentarios}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{new Date(c.fecha).toLocaleString("es-CL")}</p>
                    </div>
                    <div className="flex shrink-0 gap-2 sm:flex-col">
                      <Button variant="outline" size="sm" onClick={() => startEdit(c)}>Editar</Button>
                      <Button variant="destructive" size="sm" onClick={() => { setList(deleteContact(list, c.id)); toast.success("Mensaje borrado."); }}>Borrar</Button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
