import { useContext } from "react";
import { UserContext } from "../contexts/user-context";

export default function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser debe usarse dentro de UserProvider.");
  }
  return context;
}
