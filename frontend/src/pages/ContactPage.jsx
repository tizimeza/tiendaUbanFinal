import { useState } from "react";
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

const initialValues = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setSent(false);
  };

  const submit = (event) => {
    event.preventDefault();
    setError("");
    if (!values.name.trim() || !values.subject.trim() || !values.message.trim()) {
      setError("Completá todos los campos antes de enviar.");
      return;
    }

    setSent(true);
    setValues(initialValues);
  };

  return (
    <Container maxWidth="sm" className="section-container auth-container">
      <Card className="auth-card">
        <CardContent>
          <Typography className="eyebrow">ESTAMOS PARA AYUDARTE</Typography>
          <Typography component="h1" variant="h4" className="page-title">Contacto</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Escribinos y te responderemos a la brevedad.
          </Typography>
          {sent && <Alert severity="success" sx={{ mb: 2 }}>¡Mensaje enviado! Gracias por escribirnos.</Alert>}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Stack component="form" spacing={2} onSubmit={submit}>
            <TextField label="Nombre" value={values.name} onChange={update("name")} required />
            <TextField
              label="Email"
              type="email"
              value={values.email}
              onChange={update("email")}
              required
            />
            <TextField label="Asunto" value={values.subject} onChange={update("subject")} required />
            <TextField
              label="Mensaje"
              value={values.message}
              onChange={update("message")}
              required
              multiline
              minRows={4}
            />
            <Button type="submit" variant="contained" size="large">Enviar mensaje</Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
