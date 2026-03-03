"use client";

import React, { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import ArticleList from "@/components/ArticleList";

const HomePage = () => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  // Pendant la redirection on n'affiche rien
  if (!user) return null;

  return (
    <div className="space-y-10 p-6 min-h-screen">
      <HeroSection />
      <ArticleList />
    </div>
  );
};

export default HomePage;