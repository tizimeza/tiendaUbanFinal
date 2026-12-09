import { useCallback, useMemo, useState } from "react";
import { CartContext } from "./cart-context";

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([]);

  const agregarProducto = useCallback((product) => {
    setCarrito((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }, []);

  const eliminarProducto = useCallback((productId) => {
    setCarrito((current) => current.filter((item) => item.id !== productId));
  }, []);

  const actualizarCantidad = useCallback((productId, quantity) => {
    setCarrito((current) =>
      current
        .map((item) =>
          item.id === productId ? { ...item, quantity } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const vaciarCarrito = useCallback(() => setCarrito([]), []);
  const total = carrito.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cantidadTotal = carrito.reduce((sum, item) => sum + item.quantity, 0);

  const value = useMemo(
    () => ({
      carrito,
      agregarProducto,
      eliminarProducto,
      actualizarCantidad,
      vaciarCarrito,
      total,
      cantidadTotal,
    }),
    [
      carrito,
      agregarProducto,
      eliminarProducto,
      actualizarCantidad,
      vaciarCarrito,
      total,
      cantidadTotal,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
