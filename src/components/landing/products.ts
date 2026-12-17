export interface Product { name: string; detail: string; price: number }
export interface Category { title: string; items: Product[] }

// Precios en pesos chilenos, IVA (19 %) incluido.
export const MENU: Category[] = [
  { title: "Cafés", items: [
    { name: "Espresso Juan Valdez", detail: "Café colombiano, tueste medio", price: 2200 },
    { name: "Cortado Lavazza", detail: "Espresso italiano con un toque de leche", price: 2600 },
    { name: "Capuchino Illy", detail: "Espuma cremosa y cacao", price: 3200 },
    { name: "Filtrado de especialidad", detail: "Origen Huila, Colombia · V60", price: 3400 },
    { name: "Latte vegetal", detail: "Con leche de avena o almendra", price: 3600 },
  ]},
  { title: "Bollería", items: [
    { name: "Medialuna", detail: "Recién horneada", price: 1200 },
    { name: "Croissant de mantequilla", detail: "Hojaldre artesanal", price: 2400 },
    { name: "Berlín de manjar", detail: "Relleno generoso", price: 1800 },
    { name: "Queque de zanahoria", detail: "Con nueces y glaseado", price: 2500 },
  ]},
  { title: "Desayunos y meriendas", items: [
    { name: "Tostadas con palta", detail: "Pan de masa madre, palta y tomate", price: 3900 },
    { name: "Desayuno completo", detail: "Café, jugo natural, huevos revueltos y pan", price: 6900 },
    { name: "Once con marraqueta", detail: "Té o café, marraqueta, palta y queso", price: 5900 },
    { name: "Kuchen de murta", detail: "Receta del sur de Chile", price: 3200 },
  ]},
];

export const formatCLP = (n: number) => "$" + n.toLocaleString("es-CL");
