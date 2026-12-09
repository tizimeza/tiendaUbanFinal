import { useCallback, useEffect, useState } from "react";
import { getProduct } from "../services/productService";

export default function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestNumber, setRequestNumber] = useState(0);

  const reload = useCallback(() => {
    setRequestNumber((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setProduct(null);
      setLoading(true);
      setError("");

      try {
        setProduct(await getProduct(id, controller.signal));
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(
            requestError.message || "No se pudo cargar el producto solicitado.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id, requestNumber]);

  return { product, loading, error, reload };
}
