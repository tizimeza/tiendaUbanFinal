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

const initialValues = { name: "", email: "", password: "", confirmation: "" };

export default function RegisterPage() {
  const { registro } = useUser();
  const navigate = useNavigate();
  const [values, setValues] = useState(initialValues);
  const [request, setRequest] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!request) return undefined;

    let active = true;
    setIsSubmitting(true);
    // Simula el registro local y deja la cuenta disponible en el contexto.
    const timer = setTimeout(() => {
      if (!active) return;
      const result = registro(request);
      if (result.error) {
        setError(result.error);
        setIsSubmitting(false);
        return;
      }
      navigate("/perfil", {
        state: { notice: `¡Tu cuenta está lista, ${result.user.name}!` },
      });
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [request, registro, navigate]);

  const submit = (event) => {
    event.preventDefault();
    setError("");

    if (!values.name.trim()) {
      setError("Ingresá tu nombre.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError("Ingresá un email válido.");
    } else if (values.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
    } else if (values.password !== values.confirmation) {
      setError("Las contraseñas no coinciden.");
    } else {
      setRequest({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });
    }
  };

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
  };

  return (
    <Container maxWidth="sm" className="section-container auth-container">
      <Card className="auth-card">
        <CardContent>
          <Typography className="eyebrow">UNA CUENTA, MUCHAS IDEAS</Typography>
          <Typography component="h1" variant="h4" className="page-title">Crear cuenta</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Registrate para tener tu perfil en Uban Shop.
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Stack component="form" spacing={2} onSubmit={submit}>
            <TextField
              label="Nombre"
              autoComplete="name"
              value={values.name}
              onChange={update("name")}
              required
            />
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={update("email")}
              required
            />
            <TextField
              label="Contraseña"
              type="password"
              autoComplete="new-password"
              value={values.password}
              onChange={update("password")}
              required
              helperText="Al menos 6 caracteres."
            />
            <TextField
              label="Confirmar contraseña"
              type="password"
              autoComplete="new-password"
              value={values.confirmation}
              onChange={update("confirmation")}
              required
            />
            <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
              {isSubmitting ? "Creando cuenta..." : "Registrarme"}
            </Button>
          </Stack>
          <Typography className="auth-alternative">
            ¿Ya tenés cuenta? <RouterLink to="/login">Iniciá sesión</RouterLink>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
