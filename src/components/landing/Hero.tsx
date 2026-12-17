import { Button } from "@/components/ui/button";

export function Hero({ onStaff }: { onStaff: () => void }) {
  return (
    <header className="relative flex min-h-[70vh] items-start justify-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80"
        alt="Interior de una cafetería con mesas de madera"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-espresso/60" />
      <div className="absolute right-4 top-4 z-20">
        <Button variant="secondary" size="sm" onClick={onStaff}>Personal</Button>
      </div>
      <div className="relative z-10 px-4 pt-24 text-center sm:pt-32">
        <h1 className="font-display text-6xl font-bold tracking-tight text-cream sm:text-8xl lg:text-9xl">Café Bosque</h1>
        <p className="mt-6 text-lg text-cream/90 sm:text-xl">Café de especialidad y horno propio en Cerro Alegre, Valparaíso</p>
      </div>
    </header>
  );
}
