Café Bosque ☕🌲

Landing page de una cafetería ficticia en Cerro Alegre, Valparaíso, Chile. 
Sitio de práctica: todos los datos (nombre, dirección, teléfono, precios y mensajes de ejemplo) son inventados.
Vista previa: https://bosque-messages-map.lovable.app/

🚀 Cómo empezar

Requisitos

    • Node.js 20 o superior y npm (se recomienda instalar Node con nvm):
      nvm install --lts

Instalación y arranque en local:

# 1. Clonar el repositorio

git clone <URL-del-repositorio>
cd <carpeta-del-proyecto>

# 2. Instalar dependencias

npm install

# 3. Arrancar el servidor de desarrollo

npm run dev

Abre la URL que indique la terminal al arrancar.

Build de producción

npm run build     # compilar para producción
npm start         # servir la versión compilada

Los comandos corresponden a las claves del bloque "scripts" del package.json (ajústalas si difieren).

🗂 Estructura del proyecto

├── src/

│   ├── components/landing/    # Componentes de cada sección de la landing

│   │   └── StaffPanel.tsx     # Panel "Personal" (lista, editar, borrar, reiniciar)

│   ├── lib/

│   │   └── contacts.ts        # Datos de ejemplo (semilla), guardado y reglas de contacto

│   ├── styles.css             # Tokens de color en oklch (paleta del sitio)

│   └── routes/                # Rutas (TanStack Start), la landing vive en /

└── ...                        # Tests, configuración (Vite, Tailwind, etc.)

Tecnologías: TanStack Start, React, TypeScript, Tailwind CSS, shadcn/ui (diálogos), zod (validación), Vitest (pruebas).

📄 Página y secciones

Una sola página (/) con estas secciones, en orden:

    1. Portada — título "Café Bosque" sobre una foto de Unsplash, con un acceso discreto "Personal" al panel.
    2. Productos — carta con precios en CLP (IVA del 19 % incluido) en tres grupos: cafés, bollería y desayunos/meriendas.
    3. Ubicación — dirección ficticia (Calle Almirante Montt 248, Cerro Alegre, Valparaíso), horario, teléfono, aforo (50 sentados + 10 de pie) y mapa de OpenStreetMap incrustado con botones "Ampliar mapa" (pantalla completa) y cierre.
    4. Contacto — formulario con Nombre, Apellidos, Email, Teléfono (opcional) y Comentarios, con botones "Cancelar" (vacía el formulario) y "Enviar".
    5. Pie — disclaimer de sitio de práctica con datos ficticios.
    
Validaciones del formulario

Campo	          Regla

Nombre	        Solo letras (con tildes, ñ y espacios), máx. 100 caracteres, obligatorio

Apellidos	      Solo letras (con tildes, ñ y espacios), máx. 200 caracteres, obligatorio

Email	          Formato usuario@dominio.ext (.com, .net, .org, .cl…), obligatorio

Teléfono	      Solo números, opcional

Comentarios	    Obligatorio

    • Si se escribe un carácter no válido, no se acepta y aparece un pop-up explicando el formato correcto de ese campo.
    • Al enviar con errores, se marcan los campos con mensajes; si es correcto, se guarda y se muestra confirmación.
    • No se permiten mensajes duplicados (mismo email + mismo comentario).

👥 Panel "Personal"

Se abre desde el enlace "Personal" de la portada y muestra directamente la lista de mensajes guardados en ese navegador (sin contraseña, ver Decisiones).

Desde el panel puedes:

    • Ver todos los mensajes (nombre y apellidos, email, teléfono, comentario y fecha), con estado vacío si no hay ninguno.
    • Editar cualquier mensaje.
    • Borrar cualquier mensaje.
    • "Reiniciar datos de ejemplo" — vuelve a cargar los 5 mensajes de prueba.
    • Cerrar el panel con la X.
    
💾 Qué está simulado

La base de datos está simulada. No hay backend ni servicios externos: los mensajes del formulario se guardan en el localStorage del navegador, bajo la clave cafe-bosque-contactos.

Consecuencias prácticas:

    • Cada navegador ve solo sus propios datos. Los mensajes enviados desde Chrome no aparecen en Firefox, ni en otro dispositivo, ni para otros usuarios.
    • Al recargar la página, los mensajes persisten.
    • Si borras los datos del sitio (ajustes del navegador → borrar datos de sitios web) o abres en modo incógnito, empiezas de cero y los 5 mensajes de ejemplo se vuelven a cargar automáticamente.
    • Nadie recibe los mensajes por correo ni se comparten entre dispositivos: es una demostración del flujo completo formulario → bandeja de entrada, no un sistema real de contacto.

Datos de ejemplo

El proyecto incluye 5 mensajes de ejemplo variados (diferentes nombres, emails y comentarios). Se cargan automáticamente la primera vez que se usa el sitio en un navegador, para que el panel Personal no aparezca vacío.

Esto no era un requisito: el cliente pidió un formulario que enviara mensajes. Cargar ejemplos fue una decisión de diseño para que la demo se vea con datos desde el primer momento. Como los mensajes se pueden borrar uno a uno, el botón "Reiniciar datos de ejemplo" del panel permite recuperar los 5 mensajes originales en cualquier momento.

🧪 Pruebas

Las reglas de validación del formulario y el guardado sin duplicados están cubiertas con pruebas de Vitest. Consulta el bloque "scripts" del package.json para el comando de test (normalmente npm run test).

🎨 Diseño

    • Paleta naturaleza y café: verde bosque #2F4A3A, verde salvia #8A9A5B, café espresso #4B2E1F, crema #F5EFE6, caramelo #C08A4D (tokens definidos en oklch en src/styles.css).
    • Tipografías: Playfair Display (títulos) e Inter (texto), cargadas vía <link> en el head.
    • Diseño responsive adaptado a móvil, tablet y escritorio.
    • Foto de portada desde Unsplash (fácil de sustituir).

📌 Decisiones tomadas

    • Base de datos simulada con localStorage en lugar de un backend real: mantiene la demo sencilla y evita servicios externos. Cada navegador tiene su propio conjunto de mensajes.
    • Panel Personal sin contraseña. Una primera versión pedía la contraseña de demostración bosque2026; se retiró por petición del cliente, y ahora el enlace "Personal" abre directamente la lista. En un sistema real, este panel debería protegerse con autenticación (necesidad futura pendiente).
    • Mensajes de ejemplo precargados. No eran un requisito del cliente; se añadieron para que la demo mostrara contenido desde el primer arranque. Se pueden borrar y restaurar con "Reiniciar datos de ejemplo".
    • Anti-duplicados: no se admite enviar dos veces el mismo mensaje (mismo email y mismo comentario).
    • Validación en doble capa: reglas con zod y, además, filtrado por tecla con pop-up explicativo cuando se pulsa un carácter no válido.
    • Datos ficticios: nombre del negocio, dirección, teléfono y precios son inventados y solo orientativos; la foto viene de Unsplash.
    • Mapa incrustado de OpenStreetMap con vista a pantalla completa, sin dependencias de servicios de mapas comerciales.

⚠️ Aviso
Este es un sitio de práctica con datos ficticios. Los mensajes del formulario no llegan a nadie: se guardan únicamente en el navegador donde se enviaron. No utilizar como sistema de contacto real.
