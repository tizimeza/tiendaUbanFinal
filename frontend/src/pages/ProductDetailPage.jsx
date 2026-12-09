import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Grid,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useParams } from "react-router-dom";
import useCart from "../hooks/useCart";
import useProduct from "../hooks/useProduct";
import {
  FALLBACK_PRODUCT_IMAGE,
  formatPrice,
  getProductImage,
} from "../utils/products";
import { ErrorMessage, LoadingMessage } from "../components/Feedback";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { product, loading, error, reload } = useProduct(id);
  const { agregarProducto } = useCart();
  const [added, setAdded] = useState(false);
  const [image, setImage] = useState("");

  useEffect(() => {
    if (product) {
      setImage(getProductImage(product));
    }
  }, [product]);

  if (loading) {
    return <Container maxWidth="lg" className="section-container"><LoadingMessage message="Cargando producto..." /></Container>;
  }

  if (error || !product) {
    return (
      <Container maxWidth="lg" className="section-container">
        <ErrorMessage
          message={error || "No encontramos el producto solicitado."}
          onRetry={reload}
        />
        <Button component={RouterLink} to="/productos" sx={{ mt: 2 }}>Volver a productos</Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" className="section-container">
      <Button component={RouterLink} to="/productos" className="back-link">
        ← Volver a productos
      </Button>
      <Grid container spacing={{ xs: 3, md: 6 }} className="detail-grid">
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            component="img"
            className="detail-image"
            src={image || getProductImage(product)}
            alt={product.title}
            onError={() => setImage(FALLBACK_PRODUCT_IMAGE)}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography className="eyebrow">{product.category?.name || "Producto"}</Typography>
          <Typography component="h1" variant="h3" className="page-title">
            {product.title}
          </Typography>
          <Typography className="detail-price">{formatPrice(product.price)}</Typography>
          <Typography className="detail-description">
            {product.description || "Un producto pensado para sumar algo especial a tu día."}
          </Typography>
          <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => {
                agregarProducto(product);
                setAdded(true);
              }}
            >
              Agregar al carrito
            </Button>
            <Button component={RouterLink} to="/carrito" variant="text">
              Ir al carrito
            </Button>
          </Stack>
        </Grid>
      </Grid>
      <Snackbar open={added} autoHideDuration={3500} onClose={() => setAdded(false)}>
        <Alert onClose={() => setAdded(false)} severity="success" variant="filled">
          {product.title} se agregó al carrito.
        </Alert>
      </Snackbar>
    </Container>
  );
}
