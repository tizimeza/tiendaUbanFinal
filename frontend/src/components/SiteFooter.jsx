import { Box, Container, Link, Stack, Typography } from "@mui/material";

export default function SiteFooter() {
  return (
    <Box component="footer" className="site-footer">
      <Container maxWidth="lg">
        <Stack className="footer-grid" direction={{ xs: "column", md: "row" }} spacing={4}>
          <Box className="footer-about">
            <Typography variant="h6" component="p">Uban Shop</Typography>
            <Typography variant="body2">
              Objetos cotidianos, elegidos para acompañarte por mucho tiempo.
            </Typography>
          </Box>
          <Box>
            <Typography className="footer-heading">Contacto</Typography>
            <Typography variant="body2">
              <Link href="mailto:tizimez@gmail.com">tizimez@gmail.com</Link>
            </Typography>
            <Typography variant="body2">
              <Link href="tel:3757604551">3757604551</Link>
            </Typography>
            <Typography variant="body2">Atención online · Consultas por email</Typography>
          </Box>
          <Box>
            <Typography className="footer-heading">Seguinos</Typography>
            <Stack direction="row" spacing={2}>
              <Link href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</Link>
              <Link href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</Link>
            </Stack>
          </Box>
        </Stack>
        <Typography className="copyright" variant="caption">
          © {new Date().getFullYear()} Uban Shop. Todos los derechos reservados.
        </Typography>
      </Container>
    </Box>
  );
}
