import { MENU, formatCLP } from "./products";

export function Products() {
  return (
    <section className="bg-background px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-display text-4xl font-bold text-primary sm:text-5xl">Nuestra carta</h2>
        <p className="mt-3 text-center text-muted-foreground">Precios en pesos chilenos, IVA incluido.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {MENU.map((cat) => (
            <div key={cat.title} className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="font-display text-2xl font-semibold text-espresso">{cat.title}</h3>
              <ul className="mt-4 divide-y">
                {cat.items.map((p) => (
                  <li key={p.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-3">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{p.detail}</p>
                    </div>
                    <span className="shrink-0 font-semibold text-caramel">{formatCLP(p.price)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
