import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";
import { Link as RouterLink, NavLink } from "react-router-dom";
import useCart from "../hooks/useCart";
import useUser from "../hooks/useUser";

export default function SiteHeader({
  categories,
  categoriesLoading,
  categoriesError,
  reloadCategories,
}) {
  const { cantidadTotal } = useCart();
  const { usuario } = useUser();

  return (
    <AppBar className="site-header" position="static" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters className="main-toolbar">
          <Typography
            component={RouterLink}
            to="/"
            className="brand"
            aria-label="Uban Shop, inicio"
          >
            <span className="brand-mark">U</span>
            <span>Uban Shop</span>
          </Typography>

          <Box component="nav" className="main-nav" aria-label="Navegación principal">
            <Button component={NavLink} to="/" end>Inicio</Button>
            <Button component={NavLink} to="/productos">Productos</Button>
            <Button component={NavLink} to="/contacto">Contacto</Button>
          </Box>

          <Box className="account-nav">
            <Button
              component={RouterLink}
              to="/carrito"
              color="inherit"
              aria-label={`Carrito, ${cantidadTotal} productos`}
            >
              <Badge badgeContent={cantidadTotal} color="secondary">
                Carrito
              </Badge>
            </Button>
            <Button component={RouterLink} to={usuario ? "/perfil" : "/login"} color="inherit">
              {usuario ? `Hola, ${usuario.name.split(" ")[0]}` : "Ingresar"}
            </Button>
          </Box>
        </Toolbar>

        <Box component="nav" className="category-nav" aria-label="Categorías">
          {categoriesLoading && (
            <Typography variant="caption" color="text.secondary">
              Cargando categorías...
            </Typography>
          )}
          {categoriesError && (
            <Button size="small" onClick={reloadCategories}>
              Categorías no disponibles · Reintentar
            </Button>
          )}
          {categories.slice(0, 7).map((category) => (
            <Button
              key={category.id}
              component={RouterLink}
              to={`/productos?${new URLSearchParams({ categoria: category.id })}`}
              size="small"
            >
              {category.name}
            </Button>
          ))}
        </Box>
      </Container>
    </AppBar>
  );
}
