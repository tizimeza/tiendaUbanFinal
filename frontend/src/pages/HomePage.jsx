import { useMemo } from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { EmptyMessage, ErrorMessage, LoadingMessage } from "../components/Feedback";
import useProducts from "../hooks/useProducts";

function chooseFeaturedProducts(products) {
  const shuffled = [...products];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, 8);
}

export default function HomePage() {
  const { products, loading, error, reload } = useProducts();
  const featuredProducts = useMemo(
    () => chooseFeaturedProducts(products),
    [products],
  );

  return (
    <>
      <Box className="hero-section">
        <Container maxWidth="lg">
          <Typography className="hero-kicker">DISEÑO PARA TODOS LOS DÍAS</Typography>
          <Typography component="h1" className="hero-title">
            Bienvenido a tu próximo lugar favorito.
          </Typography>
          <Typography className="hero-copy">
            Encontrá objetos simples, útiles y especiales para tu casa y tu vida.
          </Typography>
          <Stack direction="row" spacing={2} className="hero-actions">
            <Button component={RouterLink} to="/productos" variant="contained" size="large">
              Explorar productos
            </Button>
            <Button component={RouterLink} to="/registro" variant="outlined" size="large">
              Crear cuenta
            </Button>
          </Stack>
          <Typography className="welcome-note">¡Hola! Qué bueno tenerte por acá.</Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" className="section-container">
        <Box className="section-heading">
          <Box>
            <Typography className="eyebrow">UNA SELECCIÓN PARA VOS</Typography>
            <Typography component="h2" variant="h4">Descubrí algo nuevo</Typography>
            <Typography color="text.secondary">
              Ocho productos elegidos al azar para inspirarte.
            </Typography>
          </Box>
          <Button component={RouterLink} to="/productos">Ver todo el catálogo →</Button>
        </Box>

        {loading && <LoadingMessage message="Buscando productos para vos..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={reload} />}
        {!loading && !error && featuredProducts.length === 0 && (
          <EmptyMessage title="Todavía no hay productos disponibles">
            Volvé a intentarlo en un momento.
          </EmptyMessage>
        )}
        {!loading && !error && featuredProducts.length > 0 && (
          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, md: 3 }}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </>
  );
}
