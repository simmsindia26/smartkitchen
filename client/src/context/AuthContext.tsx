import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import type{  ReactNode} from "react"

import api from "../services/api";

interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: {
    url: string;
  };
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (token: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext =
  createContext<AuthContextType>(
    {} as AuthContextType
  );

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  const refreshUser = async () => {
    try {
      const res = await api.get(
        "/auth/profile"
      );

      setUser(res.data.data);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      const token =
        localStorage.getItem("token");

      if (token) {
        await refreshUser();
      }

      setLoading(false);
    };

    initialize();
  }, []);

  const login = async (
    token: string
  ) => {
    localStorage.setItem(
      "token",
      token
    );

    await refreshUser();
  };

  const logout = () => {
    localStorage.removeItem("token");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated:
          !!user,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () =>
  useContext(AuthContext);