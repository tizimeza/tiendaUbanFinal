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

## Cómo responde a la consigna

### Carrito y confirmación de acciones

[`CartContext.jsx`](./frontend/src/contexts/CartContext.jsx) centraliza el carrito. Al agregar un producto existente aumenta su cantidad en lugar de crear una fila duplicada. Calcula la cantidad total y el importe a partir del precio por unidad y la cantidad. [`ProductDetailPage.jsx`](./frontend/src/pages/ProductDetailPage.jsx) confirma cada agregado con un Snackbar. En [`CartPage.jsx`](./frontend/src/pages/CartPage.jsx) se puede cambiar la cantidad, eliminar un producto o vaciar el carrito; las eliminaciones también muestran una confirmación. Si no hay productos, se explica el estado y se ofrece volver al catálogo. El carrito vive en memoria y se reinicia al recargar la página.

### Formularios

Los formularios usan `TextField` de Material UI con etiquetas, tipos y validaciones:

- [`LoginPage.jsx`](./frontend/src/pages/LoginPage.jsx) valida el formato del email y que la contraseña no esté vacía. Informa errores y deshabilita el botón mientras procesa el login simulado.
- [`RegisterPage.jsx`](./frontend/src/pages/RegisterPage.jsx) requiere nombre, email válido, una contraseña de al menos seis caracteres y confirmación coincidente; informa si el email ya está registrado.
- [`ContactPage.jsx`](./frontend/src/pages/ContactPage.jsx) requiere nombre, email, asunto y mensaje. Además de la validación del navegador para el email, evita enviar nombre, asunto o mensaje vacíos o compuestos solo por espacios. Confirma el envío y limpia el formulario.

Los errores aparecen en avisos sobre el formulario y describen qué corregir. El formulario de contacto confirma el envío localmente: no envía un correo ni usa un servidor.

### Usuario, login y perfil

[`UserContext.jsx`](./frontend/src/contexts/UserContext.jsx) ofrece las operaciones de login, registro y cierre de sesión. El encabezado [`SiteHeader.jsx`](./frontend/src/components/SiteHeader.jsx) muestra “Ingresar” o el nombre del usuario, y el perfil [`ProfilePage.jsx`](./frontend/src/pages/ProfilePage.jsx) muestra sus datos y el contenido del carrito. Si no hay una sesión activa, el perfil presenta opciones para ingresar o registrarse. La autenticación es demostrativa: los usuarios registrados existen solo en memoria y no se conservan al recargar.

### Búsqueda, filtros y paginación

[`ProductsPage.jsx`](./frontend/src/pages/ProductsPage.jsx) filtra por nombre mientras se escribe, permite borrar la búsqueda y filtrar por categoría. La categoría se refleja en la URL. Si no hay coincidencias, muestra un estado vacío con una acción para limpiar los filtros. La paginación limita el catálogo a 12 productos por página y vuelve a la primera página al cambiar la búsqueda o la categoría.

### Detalle, errores y diseño adaptable

[`ProductDetailPage.jsx`](./frontend/src/pages/ProductDetailPage.jsx) presenta nombre, precio, descripción, categoría e imagen con texto alternativo; también permite volver al catálogo y agregar el producto al carrito. Mientras se obtiene el producto muestra carga; si la solicitud falla, permite reintentar. Los estilos de [`index.css`](./frontend/src/index.css) mantienen colores y espaciados coherentes, adaptan el diseño a pantallas pequeñas y hacen visible el foco al navegar con teclado.

No se procesan pagos. El login, el registro y el contacto son simulaciones locales, adecuadas para una demostración educativa.
