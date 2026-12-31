MASSNU WEBSITE REDESIGN — V3

This package contains the redesigned static website files, now updated with the supplied official Massnu logo and additional mobile-responsive refinements.

DEPLOYMENT
1. Make a backup of the current deployed website.
2. Upload the contents of this folder to the same Vercel project/root directory, replacing the matching HTML, CSS and JS files.
3. Keep the project configuration and any existing Vercel settings that are not part of this ZIP.
4. Deploy a preview first and test all pages, product filters, product detail pages, mobile navigation and the live product feed.

V3 BRANDING AND RESPONSIVENESS
- Added the supplied original Massnu logo to the header, mobile drawer and footer on all seven pages.
- Kept the logo artwork unchanged; the dark-footer presentation uses a CSS-only white treatment.
- Added responsive refinements for narrow phones, touch targets, product grids, galleries and mobile navigation.
- Added visible keyboard-focus states and horizontal-overflow safeguards.

PRESERVED
- data.js product fallback catalogue (unchanged from the supplied ZIP)
- Live product endpoint: https://distrinaranjos.com/api/public/massnu
- Product IDs, colour variants and remote product image URLs
- DistriNaranjos purchase link and Massnu social links
- Existing page names and main navigation routes

IMPORTANT ASSET NOTE
The supplied ZIP did not contain any files inside media/. The redesign keeps the existing media file paths, but the images and videos must be copied into media/ before deployment. See media/README.txt for the expected filenames.

CONTENT TO COMPLETE BEFORE PUBLIC LAUNCH
- Add the confirmed WhatsApp number in site.js (WHATSAPP).
- Replace bracketed editorial placeholders on Marca and Calidad with verified company/process/warranty information.
- Add the official personal-data policy text to privacidad.html.
- Add the real photo/video assets under media/.

No deployment was performed. This is a prepared source package for review and preview deployment.


V4 — sitio oficial de marca
- Massnu es un sitio institucional y catálogo editorial; no tiene carrito ni checkout.
- Los enlaces de compra dirigen a https://distrinaranjos.com/marca/Massnu.
- Navegación principal: Inicio, Productos, Marca, Calidad y Contacto.
- Nuevo recurso editorial opcional: media/campana-inicio.jpg (recomendado 2000 × 1300 px, horizontal).
- La información dinámica de productos sigue conectada a la API pública de DistriNaranjos.


V4.1 — GALERÍA FLOTANTE DE PRODUCTO
- Reemplaza el anillo de ocho productos por una exhibición de un solo producto destacado.
- El producto gira lentamente sobre su eje vertical (una vuelta cada 28 segundos).
- La galería cambia de producto mediante un fundido cruzado suave cada 8,2 segundos.
- Cuando hay dos o más fotografías del mismo color, se usan como caras frontal y posterior del objeto 3D.
- Pausa el giro al pasar el cursor o enfocar la galería.
- Incluye un control discreto para mostrar el siguiente producto.
- Respeta la preferencia del sistema para reducir movimiento.
- Las imágenes continúan usando las URLs originales de R2 y el proceso de recorte de fondo existente.


V4.2 — GALERÍA FLOTANTE MULTIPRODUCTO
- Muestra cinco productos simultáneamente: uno central destacado y dos a cada lado.
- Avance automático lento cada 6,2 segundos con transiciones suaves.
- Los productos laterales aparecen ligeramente más pequeños y con perspectiva.
- En móvil se muestran tres productos para evitar saturación visual.
- Incluye controles discretos anterior/siguiente, nombre y contador.
- Se conservan las URLs de imágenes existentes y la integración de datos.


V4.3 — FLOATING COLLECTION
- Se elimina por completo el carrusel y los controles manuales.
- Se muestran simultáneamente todos los productos del catálogo que tienen fotografía principal.
- Cada producto queda suspendido en una composición distribuida y se balancea de forma independiente.
- Movimiento orgánico: desplazamiento vertical suave, leve movimiento horizontal y giro de pocos grados.
- Cada producto tiene una duración y un desfase distintos para evitar movimientos sincronizados.
- Al pasar el cursor o enfocar con teclado, el producto se destaca y pausa su movimiento.
- En móvil se conserva la colección completa con tamaños adaptados.
- Se respeta prefers-reduced-motion.
- Se mantienen las URLs originales de Cloudflare R2 y los enlaces a las fichas de producto.


V4.4 — FLOATING COLLECTION, CONTROLLED
- The homepage hero now selects exactly one representative product photo per product category/type.
- It uses the first catalogue product with an available main image in each category.
- The current fallback catalogue produces three images: Uso Diario, Viaje and Trabajo.
- No extra colour variants, alternate angles, duplicates, carousel, counters or manual controls.
- The three selected images float and sway slowly and independently, with a balanced layout.
- The catalogue and product detail pages remain unchanged.


V4.5 — FLOATING COLLECTION BY PRODUCT TYPE
- The homepage now selects one representative photo for each of these ten actual product types: Bolso, Camping, Canguro, Carriel, Deportivo, Ejecutivo, Maletín, Morral, Piernera and Tula.
- It no longer groups by the broad categories Uso Diario, Viaje and Trabajo.
- All available selected products appear simultaneously, with subtle independent floating motion and a small type label.
- No carousel, controls, duplicates or alternate colour photos.
- The existing public Massnu endpoint must include the product type field `t`; see the separate DistriNaranjos API patch supplied with this version.
- If a type has no active Massnu product with a usable photo, that type is omitted rather than showing an incorrect product.

V4.6 — MASSNU CIRCULAR FLOATING ORBIT
- Shows one representative product photo for each available requested product type.
- Ten products are positioned at equal angular intervals around one elliptical orbit.
- The entire arrangement rotates slowly as a unit, preserving the spacing between neighbouring products and preventing their paths from crossing.
- Each product counter-rotates so the photo and type label remain upright while orbiting.
- A subtle, independent vertical bob adds a suspended-in-air effect without moving products out of their safe orbit positions.
- The orbit radius is calculated from the available exhibition width and height and recalculated when the stage resizes.
- Hover/focus pauses the motion; reduced-motion preferences are respected.
- Product photos, original image URLs, product data and product detail links remain unchanged.
