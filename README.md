# Demos web · Negocios de Estepona

Cuatro webs de demostración, una por carpeta. Cada carpeta es independiente: tiene su `index.html` en la raíz y se puede arrastrar tal cual a Netlify o Cloudflare Pages. Están hechas en HTML, CSS y JavaScript sin frameworks ni paso de compilación.

| Carpeta | Negocio | Web actual |
|---|---|---|
| `abanico/` | Restaurante Abanico | restauranteabanico.es |
| `clinica-mariscal/` | Clínica Dental Dra. Mariscal Fernández | clinicamariscalfernandez.com |
| `cuchilleria/` | Cuchillería, Afilados y Reparación de Calzado | cuchilleriayafiladosestepona.es |
| `ramirez/` | Náutica y Droguería Ramírez | ramirez.com.es |

**Común a las cuatro:**
- `<meta name="robots" content="noindex, nofollow">` en todas las páginas, para que las demos no salgan en Google.
- Diseño adaptable a móvil (mobile-first). Revisado a 360, 768 y 1440 px, sin scroll horizontal.
- Menú hamburguesa en móvil y botones de 44 px o más.
- Imágenes en WebP con `loading="lazy"`. Como máximo dos familias de Google Fonts por demo.
- HTML semántico, `alt` descriptivos y foco visible al navegar con teclado.
- Mapa de Google incrustado con la dirección real.
- Enlaces `tel:`, `mailto:` y WhatsApp (`wa.me`) comprobados.
- Pie de página: "Propuesta de diseño web realizada por Marco Carro Peyper · mcarropeyper@gmail.com".
- Los formularios son de demostración: al enviarlos muestran una confirmación en pantalla y **no envían datos a ningún sitio**. En el código hay un comentario donde se conectarán.

---

## 1. Restaurante Abanico (`abanico/`)

**Estilo:** cálido y mediterráneo, en terracota y crema. Portada a pantalla completa con un mosaico de sus platos. Fuentes Fraunces y DM Sans.

**Mejoras incluidas:**
1. **Reserva online en 3 pasos:**
   - Paso 1: fecha, hora y personas. Solo ofrece horas dentro de su horario real y los miércoles avisa de que está cerrado.
   - Paso 2: nombre y teléfono.
   - Paso 3: confirmación.
   - En móvil hay un botón "Reservar mesa" siempre visible abajo.
2. **Carta completa** con los 26 platos de su web en 5 categorías (pestañas), con foto, descripción, precio e iconos de alérgenos.
3. **Selector ES / EN** bien visible. Traduce toda la página, carta incluida, y recuerda el idioma elegido.
4. Valoración **4,9 con 417 reseñas** destacada, con tres opiniones reales sacadas de su web.
5. Su historia (Pablo y Ayelen), galería del local y de los platos, horario (marca el día de hoy), mapa, WhatsApp flotante y enlaces a Instagram y Facebook.

**Pendiente:**
- `[precio]` en los 26 platos: en su web no hay precios.
- **Alérgenos** marcados como `[pendientes de confirmar por el restaurante]`. Los he deducido solo de los ingredientes que nombra cada descripción, así que el restaurante debe revisarlos plato a plato.
- **Turnos de reserva:** cada 30 minutos, y la última reserva una hora antes del cierre. Es una suposición mía que hay que confirmar con ellos. Está en `app.js`, función `buildSlots`.
- La **traducción al inglés** es mía y conviene que la revise el restaurante.
- Todas las fotos son de su web actual. No hay fotos de stock.

## 2. Clínica Dental Dra. Mariscal Fernández (`clinica-mariscal/`)

**Estilo:** limpio y luminoso, en blanco y verde agua, con mucho espacio. Fuente Plus Jakarta Sans.

**Mejoras incluidas:**
1. **Petición de cita online:** tratamiento, día preferido, franja (mañana o tarde), nombre, teléfono y aceptación de privacidad.
   - Los fines de semana no se pueden elegir y los viernes se desactiva la tarde, según su horario.
   - El botón "Pedir cita" está siempre visible: en la cabecera en escritorio y en una barra inferior en móvil.
2. **Una sección desplegable por tratamiento** (6 tratamientos), con qué es, qué esperar y un botón que lo deja ya elegido en el formulario. Los textos son generales y prudentes, sin precios, duraciones ni promesas de resultado.
3. **Bloque de opiniones** preparado para sus reseñas de Google y marcado como **EJEMPLO**.
4. **Selector ES / EN** que traduce toda la página.
5. **6 casos clínicos con deslizador antes/después**, equipo de 10 profesionales con foto, instalaciones, horario con el día de hoy, mapa, WhatsApp y bloque de "Trabaja con nosotros".

**Pendiente:**
- Reseñas de Google: tres tarjetas de ejemplo con `[Nombre del paciente]` y la puntuación media como `[dato pendiente]`.
- Enlazar la **política de privacidad** desde la casilla del formulario. El texto legal está en su web actual.
- Que la doctora **revise los textos de los tratamientos**.
- Revisar la **traducción al inglés**.
- Las fotos de 3 miembros del equipo (Dra. Mariscal, Cristina y Jesús) son pequeñas, de 150 px: conviene pedirlas con más resolución.
- Todas las fotos son de su web actual. No hay fotos de stock.

## 3. Cuchillería, Afilados y Reparación de Calzado (`cuchilleria/`)

**Estilo:** de taller, en gris acero y negro con acento cobre. Fuentes Oswald y Source Sans 3.

**Mejoras incluidas:**
1. **Horario y mapa** bien visibles, en la portada y en su propia sección.
2. **Botón de WhatsApp** con un mensaje ya escrito para pedir presupuesto: flotante y en la portada.
3. **Tabla de precios orientativos** por servicio (afilado, llaves y calzado).
4. **Los tres servicios en tarjetas grandes con icono.** Explican términos como "llave de serreta", "hormas de ensanche", "pisos completos" o "tapas".
5. **Galería del taller** con huecos marcados para sus fotos.
6. **Textos reescritos** de forma natural y sin repeticiones. Muestra las tres opiniones reales que tienen en su web.

**Pendiente:**
- `[horario pendiente]` en 4 sitios: no aparece en su web.
- `[precio]` en 8 filas y "Consultar" en 4: no hay precios en su web.
- **WhatsApp:** he usado el 649 55 74 52. Hay que confirmar con ellos cuál de sus dos números tiene WhatsApp (está marcado en un comentario del HTML).
- **Fotos por hacer:** "afilado en curso", "zapato antes / después", "el equipo" y "cuidado del calzado".
- **Logotipo:** he puesto uno provisional en texto. El suyo es una imagen con texto y teléfonos que no encaja en fondo oscuro, así que haría falta su logo en vector (SVG).
- La foto de la fachada es pequeña (300 px).

## 4. Náutica y Droguería Ramírez (`ramirez/`)

**Estilo:** marinero y fresco, en azul marino y blanco con acento amarillo náutico. La portada lleva una foto del puerto de Estepona. Fuente Archivo.

**Mejoras incluidas:**
1. **Preparada para Google:**
   - Título y descripción propios, Open Graph y un solo `h1` con encabezados ordenados.
   - Datos de negocio local (schema `Store`/`LocalBusiness`) para **las dos tiendas** y la organización.
   - Comentario en el HTML indicando que en la versión real se quita el `noindex`.
2. **Secciones claras:** Náutica y pesca, Pintura y droguería, Limpieza y Bellas artes, cada una con imagen, icono y etiquetas.
3. **Buscador** en la portada y en el catálogo. Ignora tildes, entiende plurales y filtra por sección sobre un **catálogo de ejemplo** de 36 productos genéricos marcados como "Ejemplo". Si no encuentra nada, ofrece preguntar por WhatsApp.
4. **Las dos tiendas** en tarjetas con foto de la fachada, dirección, teléfono, horario, mapa y botón "Cómo llegar".
5. **Bloque de envíos y pago** con marcadores donde faltan datos.

**Pendiente:**
- `[horario pendiente]` en las 2 tiendas. Cuando se sepa, añadirlo también al schema (`openingHoursSpecification`).
- `[dato pendiente]` en 9 sitios del bloque de envíos y pago (zonas, plazos, gastos, recogida, pago y devoluciones): en su web actual esa información es contradictoria.
- Sustituir el **catálogo de ejemplo** por sus productos reales.
- Las **reseñas de Google** son 3 tarjetas de ejemplo.
- **Quitar el `noindex`** al publicar la versión definitiva.
- **Fotos de Wikimedia Commons (licencia CC BY-SA 4.0, obligan a citar al autor):**
  - Portada: "Puerto deportivo Estepona november (cropped)", de Turista Inglesa.
  - Sección náutica: "Estepona port I", de Smiley.toerist.
  - Ya llevan su atribución en la página. Se pueden sustituir por fotos propias.
- Las fotos de categorías de su web son muy pequeñas (188 px), así que las muestro a su tamaño, como fotos enmarcadas. Conviene pedirles fotos nuevas.

---

## Cómo publicar cada demo en Netlify

1. Entra en <https://app.netlify.com> → **Add new site → Deploy manually**.
2. **Arrastra la carpeta de la demo** (por ejemplo `abanico/`), no la carpeta `demos-web` entera.
3. Cuando termine, ve a **Site configuration → Change site name** y ponle un subdominio claro, por ejemplo `abanico-demo.netlify.app` o `clinica-mariscal-demo.netlify.app`.
4. Repite con cada carpeta.

> ⚠️ **Créditos de Netlify:** en el plan gratuito por créditos, cada publicación en producción gasta créditos. Si se agotan, **se pausan todas las webs de la cuenta, incluida tu web actual**. Publica cada demo **una sola vez y ya terminada**: revisa antes los cambios en local (abriendo `index.html` o con `python3 -m http.server` dentro de la carpeta).

**Alternativa sin créditos:** Cloudflare Pages también acepta subir una carpeta (Workers & Pages → Create → Pages → Upload assets).

---

## Extra: ordenador en 3D (`ordenador/`)

Página interactiva para la jornada de puertas abiertas del ciclo de DAW: un ordenador de sobremesa en 3D que se gira, se desmonta y se enciende para ver qué falla si falta alguna pieza.

- `ordenador/index.html`: versión sencilla para tablet y móvil (la que abre el QR).
- `ordenador/portatil.html`: versión completa para el portátil.
- `ordenador/piezas.js`: modelos 3D del procesador, disipador, RAM, SSD y fuente, de «Computer Components» de crimsonfalcon en Sketchfab (licencia CC BY 4.0).
