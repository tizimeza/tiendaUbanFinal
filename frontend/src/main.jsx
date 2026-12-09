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
    primary: { main: "#315b49", dark: "#234535" },
    secondary: { main: "#d97f56" },
    background: { default: "#faf9f6", paper: "#ffffff" },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    button: { textTransform: "none", fontWeight: 650 },
    h1: { fontWeight: 700 },
    h2: { fontWeight: 650 },
    h3: { fontWeight: 650 },
    h4: { fontWeight: 650 },
  },
  shape: { borderRadius: 12 },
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
