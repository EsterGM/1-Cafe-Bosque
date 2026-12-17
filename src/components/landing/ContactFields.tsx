import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FORMAT_HELP, isAllowedInput, type ContactInput, type Field } from "@/lib/validation";

export const EMPTY: ContactInput = { nombre: "", apellidos: "", email: "", telefono: "", comentarios: "" };
export type Errors = Partial<Record<keyof ContactInput, string>>;

const FIELDS: { key: Field; label: string; type: string; max: number; required: boolean }[] = [
  { key: "nombre", label: "Nombre", type: "text", max: 100, required: true },
  { key: "apellidos", label: "Apellidos", type: "text", max: 200, required: true },
  { key: "email", label: "Email", type: "email", max: 255, required: true },
  { key: "telefono", label: "Teléfono (opcional)", type: "tel", max: 20, required: false },
];

export function ContactFields({ value, onChange, errors, idPrefix }: {
  value: ContactInput; onChange: (v: ContactInput) => void; errors: Errors; idPrefix: string;
}) {
  const [help, setHelp] = useState<Field | null>(null);

  const set = (key: keyof ContactInput, v: string) => {
    if (key !== "comentarios" && !isAllowedInput(key, v)) { setHelp(key); return; }
    onChange({ ...value, [key]: v });
  };

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.key} className="space-y-1.5">
            <Label htmlFor={`${idPrefix}-${f.key}`}>{f.label}{f.required && <span className="text-destructive"> *</span>}</Label>
            <Input id={`${idPrefix}-${f.key}`} type={f.type === "email" ? "text" : f.type} inputMode={f.key === "telefono" ? "numeric" : f.type === "email" ? "email" : undefined}
              maxLength={f.max} value={value[f.key]} onChange={(e) => set(f.key, e.target.value)} aria-invalid={!!errors[f.key]} />
            {errors[f.key] && <p className="text-sm text-destructive">{errors[f.key]}</p>}
          </div>
        ))}
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor={`${idPrefix}-comentarios`}>Comentarios<span className="text-destructive"> *</span></Label>
          <Textarea id={`${idPrefix}-comentarios`} rows={5} maxLength={1000} value={value.comentarios} onChange={(e) => set("comentarios", e.target.value)} aria-invalid={!!errors.comentarios} />
          {errors.comentarios && <p className="text-sm text-destructive">{errors.comentarios}</p>}
        </div>
      </div>
      <Dialog open={help !== null} onOpenChange={(o) => !o && setHelp(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Carácter no permitido</DialogTitle>
            <DialogDescription>{help ? FORMAT_HELP[help] : ""}</DialogDescription>
          </DialogHeader>
          <DialogFooter><Button onClick={() => setHelp(null)}>Entendido</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function toErrors(issues: { path: PropertyKey[]; message: string }[]): Errors {
  const out: Errors = {};
  for (const i of issues) {
    const k = i.path[0] as keyof ContactInput;
    if (!out[k]) out[k] = i.message;
  }
  return out;
}
