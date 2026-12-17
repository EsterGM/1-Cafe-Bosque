import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const MAP_SRC = "https://www.openstreetmap.org/export/embed.html?bbox=-71.6340%2C-33.0460%2C-71.6230%2C-33.0390&layer=mapnik&marker=-33.0425%2C-71.6285";

export function Location() {
  const [open, setOpen] = useState(false);
  return (
    <section className="bg-secondary px-4 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-4xl font-bold text-primary sm:text-5xl">Dónde estamos</h2>
          <dl className="mt-8 space-y-5 text-foreground">
            <div><dt className="font-semibold text-espresso">Dirección</dt><dd>Calle Almirante Montt 248, Cerro Alegre, Valparaíso, Chile</dd></div>
            <div><dt className="font-semibold text-espresso">Horario</dt><dd>Lunes a viernes: 8:00 – 20:00<br />Sábados y domingos: 9:00 – 19:00</dd></div>
            <div><dt className="font-semibold text-espresso">Teléfono</dt><dd>+56 32 245 6789</dd></div>
            <div><dt className="font-semibold text-espresso">Aforo</dt><dd>60 personas: 50 sentadas en mesas y 10 de pie en la barra</dd></div>
          </dl>
        </div>
        <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
          <iframe title="Mapa de Café Bosque" src={MAP_SRC} className="h-64 w-full" loading="lazy" />
          <div className="p-3 text-right">
            <Button onClick={() => setOpen(true)}>Ampliar mapa</Button>
          </div>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="h-[90vh] w-[95vw] max-w-none sm:max-w-none flex flex-col">
          <DialogHeader>
            <DialogTitle>Café Bosque · Cerro Alegre</DialogTitle>
            <DialogDescription>Calle Almirante Montt 248, Valparaíso</DialogDescription>
          </DialogHeader>
          <iframe title="Mapa ampliado de Café Bosque" src={MAP_SRC} className="w-full grow rounded-md border" />
          <div className="text-right"><Button variant="outline" onClick={() => setOpen(false)}>Cerrar mapa</Button></div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
