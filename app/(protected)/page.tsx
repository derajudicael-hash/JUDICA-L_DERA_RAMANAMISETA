// app/protected/blog/page.tsx
"use client";
import HeroSection from "@/components/HeroSection";
import ArticleList from "@/components/ArticleList";

const HomePage = () => (
  <div className="space-y-10 p-6 min-h-screen">
    <HeroSection />
    <ArticleList />
  </div>
);

export default HomePage;