import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardMedia,
  Container,
  Grid,
  IconButton,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import useCart from "../hooks/useCart";
import { formatPrice, getProductImage } from "../utils/products";
import { EmptyMessage } from "../components/Feedback";

export default function CartPage() {
  const [notice, setNotice] = useState("");
  const {
    carrito,
    agregarProducto,
    eliminarProducto,
    actualizarCantidad,
    vaciarCarrito,
    total,
  } = useCart();

  return (
    <Container maxWidth="lg" className="section-container">
      <Typography className="eyebrow">TU SELECCIÓN</Typography>
      <Typography component="h1" variant="h3" className="page-title">Tu carrito</Typography>

      {carrito.length === 0 ? (
        <EmptyMessage
          title="Tu carrito está vacío"
          action={
            <Button component={RouterLink} to="/productos" variant="contained">
              Volver a ver productos
            </Button>
          }
        >
          Cuando encuentres algo que te guste, podés agregarlo acá.
        </EmptyMessage>
      ) : (
        <>
        <Button component={RouterLink} to="/productos" sx={{ mb: 3 }}>
          Seguir comprando
        </Button>
        <Grid container spacing={4} sx={{ alignItems: "flex-start" }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={2}>
              {carrito.map((product) => (
                <Card className="cart-item" key={product.id}>
                  <CardMedia
                    component="img"
                    image={getProductImage(product)}
                    alt={product.title}
                    className="cart-image"
                  />
                  <Box className="cart-item-info">
                    <Typography component="h2" variant="h6">{product.title}</Typography>
                    <Typography color="text.secondary">{formatPrice(product.price)} c/u</Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: "center" }}>
                      <IconButton
                        size="small"
                        aria-label={`Quitar una unidad de ${product.title}`}
                        onClick={() => actualizarCantidad(product.id, product.quantity - 1)}
                      >
                        −
                      </IconButton>
                      <Typography aria-live="polite">{product.quantity}</Typography>
                      <IconButton
                        size="small"
                        aria-label={`Agregar una unidad de ${product.title}`}
                        onClick={() => agregarProducto(product)}
                      >
                        +
                      </IconButton>
                    </Stack>
                  </Box>
                  <Stack className="cart-item-end" spacing={1} sx={{ alignItems: "flex-end" }}>
                    <Typography fontWeight={700}>
                      {formatPrice(product.price * product.quantity)}
                    </Typography>
                    <Button
                      color="error"
                      size="small"
                      onClick={() => {
                        eliminarProducto(product.id);
                        setNotice(`${product.title} se eliminó del carrito.`);
                      }}
                    >
                      Eliminar
                    </Button>
                  </Stack>
                </Card>
              ))}
            </Stack>
            <Button
              color="error"
              onClick={() => {
                vaciarCarrito();
                setNotice("Se vació el carrito.");
              }}
              sx={{ mt: 2 }}
            >
              Vaciar carrito
            </Button>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card className="order-summary">
              <Typography component="h2" variant="h6">Resumen</Typography>
              <Stack direction="row" sx={{ mt: 2, justifyContent: "space-between" }}>
                <Typography>Subtotal</Typography>
                <Typography>{formatPrice(total)}</Typography>
              </Stack>
              <Stack direction="row" sx={{ mt: 1, justifyContent: "space-between" }}>
                <Typography>Envío</Typography>
                <Typography color="success.main">Gratis</Typography>
              </Stack>
              <Box className="summary-total">
                <Typography fontWeight={700}>Total</Typography>
                <Typography fontWeight={700}>{formatPrice(total)}</Typography>
              </Box>
              <Alert severity="info" sx={{ mt: 2 }}>
                Este sitio es una demostración; no se procesan pagos.
              </Alert>
            </Card>
          </Grid>
        </Grid>
        </>
      )}
      <Snackbar open={Boolean(notice)} autoHideDuration={3500} onClose={() => setNotice("")}>
        <Alert onClose={() => setNotice("")} severity="success" variant="filled">
          {notice}
        </Alert>
      </Snackbar>
    </Container>
  );
}
