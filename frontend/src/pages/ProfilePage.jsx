import { Alert, Button, Card, CardContent, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import useCart from "../hooks/useCart";
import useUser from "../hooks/useUser";

export default function ProfilePage() {
  const { usuario, logout } = useUser();
  const { cantidadTotal } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  if (!usuario) {
    return (
      <Container maxWidth="md" className="section-container">
        <Alert severity="info" action={
          <Button component={RouterLink} to="/login" color="inherit">Iniciar sesión</Button>
        }>
          Iniciá sesión para ver tu perfil.
        </Alert>
        <Button component={RouterLink} to="/registro" sx={{ mt: 2 }}>
          Crear una cuenta
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" className="section-container">
      <Typography className="eyebrow">TU ESPACIO</Typography>
      <Typography component="h1" variant="h3" className="page-title">Mi perfil</Typography>
      {location.state?.notice && (
        <Alert severity="success" sx={{ mb: 2 }}>{location.state.notice}</Alert>
      )}
      <Card className="profile-card">
        <CardContent>
          <Typography component="h2" variant="h5">Hola, {usuario.name}</Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>{usuario.email}</Typography>
          <Typography sx={{ mt: 2 }}>
            Tenés {cantidadTotal} {cantidadTotal === 1 ? "producto" : "productos"} en el carrito.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 3 }}>
            <Button component={RouterLink} to="/carrito" variant="outlined">Ver carrito</Button>
            <Button
              color="error"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Cerrar sesión
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
