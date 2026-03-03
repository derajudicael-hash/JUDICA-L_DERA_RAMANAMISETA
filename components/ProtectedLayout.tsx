"use client";
import React, { ReactNode, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useRouter } from "next/navigation";

type Props = {
  children: ReactNode;
};

const ProtectedLayout = ({ children }: Props) => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/login"); // redirige vers login si pas connecté
    }
  }, [user, router]);

  // Tant qu'on ne sait pas si connecté, on peut afficher rien ou loader
  if (!user) return null;

  return <>{children}</>;
};

export default ProtectedLayout;