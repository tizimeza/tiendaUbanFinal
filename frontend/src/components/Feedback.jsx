import { Alert, Box, Button, CircularProgress, Stack, Typography } from "@mui/material";

export function LoadingMessage({ message = "Cargando..." }) {
  return (
    <Stack className="loading-message" spacing={2} sx={{ alignItems: "center" }} role="status">
      <CircularProgress size={34} aria-label={message} />
      <Typography color="text.secondary">{message}</Typography>
    </Stack>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <Alert
      severity="error"
      action={
        onRetry ? (
          <Button color="inherit" size="small" onClick={onRetry}>
            Reintentar
          </Button>
        ) : undefined
      }
    >
      {message}
    </Alert>
  );
}

export function EmptyMessage({ title, children, action }) {
  return (
    <Box className="empty-message">
      <Typography variant="h6" component="h2">{title}</Typography>
      {children && <Typography color="text.secondary">{children}</Typography>}
      {action}
    </Box>
  );
}
