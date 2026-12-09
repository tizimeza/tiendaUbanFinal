const API_BASE_URL = "https://fakestoreapi.com";
const MIN_PRICE_ARS = 25000;
const MAX_PRICE_ARS = 80000;
const SOURCE_MAX_PRICE_USD = 999.99;

const PRODUCT_TITLES_ES = {
  1: "Mochila Fjällräven Foldsack n.º 1 para laptop de 15 pulgadas",
  2: "Remeras casuales premium de corte slim para hombre",
  3: "Campera de algodón para hombre",
  4: "Prenda casual de corte slim para hombre",
  5: "Pulsera Naga de oro y plata John Hardy",
  6: "Anillo de oro sólido con micropavé",
  7: "Anillo princesa bañado en oro blanco",
  8: "Aros dobles de acero inoxidable bañados en oro rosa",
  9: "Disco rígido externo portátil WD Elements de 2 TB USB 3.0",
  10: "Disco SSD interno SanDisk PLUS de 1 TB SATA III",
  11: "Disco SSD Silicon Power A55 de 256 GB SATA III",
  12: "Disco externo WD Gaming de 4 TB para PlayStation 4",
  13: "Monitor Acer SB220Q de 21,5 pulgadas Full HD IPS",
  14: "Monitor gamer curvo Samsung CHG90 de 49 pulgadas QLED 144 Hz",
  15: "Campera de snowboard 3 en 1 para mujer",
  16: "Campera biker de cuero sintético con capucha desmontable",
  17: "Campera impermeable cortaviento a rayas para mujer",
  18: "Remera lisa de manga corta y cuello bote para mujer",
  19: "Remera deportiva de manga corta transpirable para mujer",
  20: "Remera casual de algodón de manga corta para mujer",
};

const PRODUCT_DESCRIPTIONS_ES = {
  1: "La mochila ideal para el uso diario y los paseos por el bosque. Guardá tu laptop de hasta 15 pulgadas en el compartimento acolchado y llevá tus objetos esenciales en el bolsillo frontal.",
  2: "Remera de corte ajustado, con mangas raglán largas en contraste y cuello Henley con tres botones. Su tela liviana y suave ofrece frescura y comodidad. Las costuras reforzadas aportan durabilidad; ideal para un look casual o para quienes disfrutan del béisbol.",
  3: "Campera abrigada para primavera, otoño e invierno. Es ideal para distintas actividades, como trabajar, hacer senderismo, acampar, andar en bicicleta o viajar. También puede ser una buena opción para regalar.",
  4: "El color puede variar levemente según la pantalla. Como el calce depende de cada persona, revisá la guía de talles antes de elegir.",
  15: "Campera de snowboard 3 en 1, confeccionada en poliéster, con forro interior desmontable de polar suave, liviano y abrigado. Podés usar las capas juntas o por separado según el clima. Incluye capucha y puños ajustables, dos bolsillos con cierre en las manos, dos en el pecho y un bolsillo interior oculto. Su diseño ayuda a protegerte del viento y la lluvia. Tiene talle estándar de Estados Unidos; elegí tu talle habitual.",
  16: "Campera biker de cuero sintético de poliuretano, con forro de poliéster y capucha desmontable de estilo denim. Cuenta con bolsillos delanteros, botones decorativos en la cintura y costuras laterales. Para cuidarla, lavala a mano, no uses blanqueador, dejala secar colgada y no la planches.",
  17: "Campera impermeable liviana, ideal para viajes o para un look casual. Tiene mangas largas, capucha forrada en algodón con cordones ajustables y cintura regulable. Se cierra con botones y cierre frontal, cuenta con dos bolsillos laterales y su largo cubre la cadera.",
  18: "Remera lisa, liviana y elasticada, confeccionada con 95 % rayón y 5 % elastano. Tiene manga corta, cuello bote, detalles acanalados en las mangas y el escote, y dobladillo inferior con doble costura. Puede ser fabricada en Estados Unidos o importada. No usar blanqueador.",
  19: "Remera deportiva de manga corta, confeccionada en poliéster liviano y preencogido. Su tela respirable ayuda a mantener la humedad alejada de la piel. Tiene cuello en V y un calce cómodo y ligeramente entallado. Apta para lavar a máquina.",
  20: "Remera casual de manga corta, confeccionada con 95 % algodón y 5 % elastano. Su tela suave y elasticada, el cuello en V y el estampado de letras la hacen una opción cómoda para usar en casa, en la oficina, en la playa o en tus salidas durante cualquier estación.",
};

const CATEGORY_NAMES_ES = {
  electronics: "Electrónica",
  jewelery: "Joyería",
  "men's clothing": "Ropa de hombre",
  "women's clothing": "Ropa de mujer",
};

async function request(path, signal) {
  const controller = new AbortController();
  const abortOnUnmount = () => controller.abort();
  const timeoutId = setTimeout(() => controller.abort(), 12000);
  signal?.addEventListener("abort", abortOnUnmount, { once: true });

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      signal: controller.signal,
    });
    const data = await response.json();

    if (!response.ok) {
      if (response.status === 404 && path.startsWith("/products/")) {
        throw new Error("No encontramos el producto solicitado.");
      }

      const message = Array.isArray(data?.message)
        ? data.message.join(", ")
        : data?.message;
      throw new Error(message || `La solicitud falló (${response.status}).`);
    }

    return data;
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }
    if (controller.signal.aborted) {
      throw new Error("La solicitud tardó demasiado. Intentá nuevamente.");
    }
    if (error.name === "AbortError") {
      throw error;
    }
    if (error instanceof TypeError) {
      throw new Error("No pudimos conectar con la tienda. Revisá tu conexión e intentá nuevamente.");
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener("abort", abortOnUnmount);
  }
}

export function getProducts(signal) {
  return request("/products?limit=100", signal).then((products) => {
    if (!Array.isArray(products)) {
      throw new Error("La tienda devolvió una lista de productos no válida.");
    }

    return products.map(normalizeProduct);
  });
}

export async function getCategories(signal) {
  const categories = await request("/products/categories", signal);
  if (!Array.isArray(categories) || categories.some((category) => typeof category !== "string")) {
    throw new Error("La tienda devolvió una lista de categorías no válida.");
  }

  return categories.map((category) => ({
    id: category,
    name: CATEGORY_NAMES_ES[category] || category,
  }));
}

export async function getProduct(id, signal) {
  const product = await request(`/products/${encodeURIComponent(id)}`, signal);
  if (!product || !product.id) {
    throw new Error("No encontramos el producto solicitado.");
  }

  return normalizeProduct(product);
}

function normalizeProduct(product) {
  const category =
    typeof product.category === "string"
      ? {
          id: product.category,
          name: CATEGORY_NAMES_ES[product.category] || product.category,
        }
      : product.category;

  return {
    ...product,
    title: PRODUCT_TITLES_ES[product.id] || product.title,
    description: PRODUCT_DESCRIPTIONS_ES[product.id] || product.description,
    price: toStorePrice(product.price),
    category,
    images: product.images ?? (product.image ? [product.image] : []),
  };
}

function toStorePrice(sourcePrice) {
  // Fake Store API publica USD; se adapta al rango simulado de la tienda en ARS.
  const sourceValue = Math.min(Math.max(Number(sourcePrice) || 0, 0), SOURCE_MAX_PRICE_USD);
  const ratio = sourceValue / SOURCE_MAX_PRICE_USD;
  return Math.round(MIN_PRICE_ARS + ratio * (MAX_PRICE_ARS - MIN_PRICE_ARS));
}
