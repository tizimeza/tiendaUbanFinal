import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import useUser from "../hooks/useUser";

export default function LoginPage() {
  const { login } = useUser();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [request, setRequest] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!request) return undefined;

    let active = true;
    setIsSubmitting(true);
    // Simula una solicitud de autenticación sin un backend de usuarios.
    const timer = setTimeout(() => {
      if (!active) return;
      const loginError = login(request.email, request.password);
      if (loginError) {
        setError(loginError);
        setIsSubmitting(false);
        return;
      }
      navigate("/perfil");
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [request, login, navigate]);

  const submit = (event) => {
    event.preventDefault();
    setError("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError("Ingresá un email válido.");
      return;
    }
    if (!values.password) {
      setError("Ingresá tu contraseña.");
      return;
    }

    setRequest({ ...values });
  };

  return (
    <Container maxWidth="sm" className="section-container auth-container">
      <Card className="auth-card">
        <CardContent>
          <Typography className="eyebrow">QUÉ BUENO VERTE</Typography>
          <Typography component="h1" variant="h4" className="page-title">Iniciar sesión</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Ingresá tus datos para acceder a tu perfil.
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Stack component="form" spacing={2} onSubmit={submit}>
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => setValues({ ...values, email: event.target.value })}
              required
            />
            <TextField
              label="Contraseña"
              type="password"
              autoComplete="current-password"
              value={values.password}
              onChange={(event) => setValues({ ...values, password: event.target.value })}
              required
            />
            <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
              {isSubmitting ? "Ingresando..." : "Ingresar"}
            </Button>
          </Stack>
          <Alert severity="info" sx={{ mt: 2 }}>
            Demo: demo@tienda.com · contraseña: 123456
          </Alert>
          <Typography className="auth-alternative">
            ¿Todavía no tenés cuenta? <RouterLink to="/registro">Registrate</RouterLink>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
