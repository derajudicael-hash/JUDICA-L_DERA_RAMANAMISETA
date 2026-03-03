"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

type User = {
  username: string;
  email: string;
  password: string;
};

type AuthContextType = {
  user: Omit<User, "password"> | null;
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (username: string, email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "users_data";
const SESSION_KEY = "current_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Omit<User, "password"> | null>(null);

  useEffect(() => {
    const storedSession = localStorage.getItem(SESSION_KEY);
    if (storedSession) setUser(JSON.parse(storedSession));
  }, []);

  const login = (email: string, password: string) => {
    const storedUsers = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as User[];
    const found = storedUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!found) return { success: false, message: "Email introuvable." };
    if (found.password !== password) return { success: false, message: "Mot de passe incorrect." };

    const currentUser = { username: found.username, email: found.email };
    setUser(currentUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));

    return { success: true, message: "Connexion réussie !" };
  };

  const register = (username: string, email: string, password: string) => {
    if (!username || !email || !password) return { success: false, message: "Tous les champs sont obligatoires." };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return { success: false, message: "Email invalide." };
    if (password.length < 6) return { success: false, message: "Mot de passe trop court (≥6)." };

    const storedUsers = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as User[];
    if (storedUsers.some(u => u.email.toLowerCase() === email.toLowerCase()))
      return { success: false, message: "Cet email est déjà utilisé." };

    const newUser: User = { username, email, password };
    storedUsers.push(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storedUsers));

    // Connecte directement l'utilisateur après inscription
    const currentUser = { username, email };
    setUser(currentUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));

    return { success: true, message: "Inscription réussie ! Vous êtes maintenant connecté." };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth doit être utilisé dans un AuthProvider");
  return context;
}