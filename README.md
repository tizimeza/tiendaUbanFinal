# Uban Shop

Tienda online educativa construida con React 18, Vite, React Router DOM v6, Material UI, Context API y Fetch API. El catálogo consume Fake Store API y no necesita un servidor propio.

## Ejecutar

```bash
cd frontend
npm install
npm run dev
```

Vite muestra la dirección local al iniciar (normalmente `http://localhost:5173`).

## Páginas

- `/`: portada y ocho productos destacados al azar.
- `/productos`: búsqueda, filtro por categoría y paginación.
- `/producto/:id`: detalle y acción para agregar al carrito.
- `/carrito`: cantidades, subtotales, total y acciones para eliminar o vaciar.
- `/login`, `/registro` y `/perfil`: autenticación simulada en memoria.
- `/contacto`: formulario con confirmación local.
- Las rutas desconocidas muestran una página 404.

Cuenta de demostración: `demo@tienda.com` / `123456`. Las cuentas registradas y el carrito se mantienen solo en el estado de la sesión; no se envían a un backend ni procesan pagos.

## Organización principal

- `frontend/src/pages/`: páginas asociadas a las rutas.
- `frontend/src/components/`: encabezado, pie, tarjetas y estados compartidos.
- `frontend/src/contexts/`: estado global del carrito y del usuario.
- `frontend/src/hooks/`: consumo del catálogo/categorías y acceso a los contextos.
- `frontend/src/services/`: solicitudes Fetch y normalización de Fake Store API.

La API es `https://fakestoreapi.com`. Los nombres y categorías se presentan en español. Como el servicio entrega precios en USD, se adaptan de forma simulada a un rango de $25.000 a $80.000 ARS. Si no hay conexión, la tienda muestra el error y una opción para volver a intentar.
