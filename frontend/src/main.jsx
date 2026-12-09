import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import { CartProvider } from "./contexts/CartContext";
import { UserProvider } from "./contexts/UserContext";
import "./index.css";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#245547", dark: "#183e33" },
    secondary: { main: "#a84f32", dark: "#873d28" },
    background: { default: "#f7f8f5", paper: "#ffffff" },
    text: { primary: "#1e2c27", secondary: "#586a62" },
    divider: "#e0e7e2",
  },
  typography: {
    fontFamily: '"DM Sans", "Segoe UI", Arial, sans-serif',
    button: { textTransform: "none", fontWeight: 700 },
    h1: { fontFamily: '"Manrope", "DM Sans", sans-serif', fontWeight: 750 },
    h2: { fontFamily: '"Manrope", "DM Sans", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Manrope", "DM Sans", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Manrope", "DM Sans", sans-serif', fontWeight: 700 },
    h5: { fontFamily: '"Manrope", "DM Sans", sans-serif', fontWeight: 700 },
    h6: { fontFamily: '"Manrope", "DM Sans", sans-serif', fontWeight: 700 },
    body1: { lineHeight: 1.6 },
  },
  shape: { borderRadius: 14 },
});

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <UserProvider>
          <BrowserRouter
            future={{
              v7_startTransition: true,
              v7_relativeSplatPath: true,
            }}
          >
            <App />
          </BrowserRouter>
        </UserProvider>
      </CartProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
