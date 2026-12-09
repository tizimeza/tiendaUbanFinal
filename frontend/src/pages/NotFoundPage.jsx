import { Button, Container, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <Container maxWidth="md" className="section-container not-found">
      <Typography className="eyebrow">ERROR 404</Typography>
      <Typography component="h1" variant="h3" className="page-title">
        Esta página no existe
      </Typography>
      <Typography color="text.secondary">
        Revisá la dirección o volvé al inicio para seguir explorando.
      </Typography>
      <Button component={RouterLink} to="/" variant="contained" sx={{ mt: 3 }}>
        Volver al inicio
      </Button>
    </Container>
  );
}
