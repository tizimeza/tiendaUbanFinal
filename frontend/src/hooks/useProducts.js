import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../services/productService";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestNumber, setRequestNumber] = useState(0);

  const reload = useCallback(() => {
    setRequestNumber((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        setProducts(await getProducts(controller.signal));
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "No se pudieron cargar los productos.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [requestNumber]);

  return { products, loading, error, reload };
}
