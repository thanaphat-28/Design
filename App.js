import React, { useState, useMemo, createContext, useContext } from "react";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import { useColorScheme } from "react-native";

import Navigations from "./components/Navigations";

export const AuthContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
});
export function useAuth() {
  return useContext(AuthContext);
}

export default function App() {
  const scheme = useColorScheme();
  const [user, setUser] = useState(null);

  const auth = useMemo(
    () => ({
      user,
      login: (email) => setUser({ email }),
      logout: () => setUser(null),
    }),
    [user]
  );

  return (
    <AuthContext.Provider value={auth}>
      <NavigationContainer theme={scheme === "dark" ? DarkTheme : DefaultTheme}>
        <Navigations />
      </NavigationContainer>
    </AuthContext.Provider>
  );
}
