import React, { createContext, useContext, useState, ReactNode } from "react";

interface AuthContextType {
  user: UserType | null;
  login: (userData: UserType) => void;
  logout: () => void;
}

interface UserType {
  //username : string,
  //password : string,
  //role:string
  isConnected: boolean;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserType | null>(null);

  const login = (userData: UserType) => {
    // Implémenter la logique de connexion ici (par exemple, appel API)
    setUser(userData);
  };

  const logout = () => {
    // Implémenter la logique de déconnexion ici
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("Erreur d'utilisation du contexte AuthContext");
  }

  return context;
};
