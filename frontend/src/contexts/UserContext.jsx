import { useCallback, useMemo, useState } from "react";
import { UserContext } from "./user-context";
const demoAccount = {
  id: "demo",
  name: "Usuario Demo",
  email: "demo@tienda.com",
  password: "123456",
};

export function UserProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [accounts, setAccounts] = useState([demoAccount]);

  const login = useCallback(
    (email, password) => {
      const account = accounts.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
      );

      if (!account || account.password !== password) {
        return "El email o la contraseña no son correctos.";
      }

      const { password: _password, ...publicUser } = account;
      setUsuario(publicUser);
      return "";
    },
    [accounts],
  );

  const registro = useCallback(
    ({ name, email, password }) => {
      if (accounts.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
        return { error: "Ya existe una cuenta con ese email." };
      }

      const newAccount = {
        id: `local-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      };
      const { password: _password, ...publicUser } = newAccount;
      setAccounts((current) => [...current, newAccount]);
      setUsuario(publicUser);
      return { user: publicUser };
    },
    [accounts],
  );

  const logout = useCallback(() => setUsuario(null), []);
  const value = useMemo(
    () => ({ usuario, login, logout, registro }),
    [usuario, login, logout, registro],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
