"use client";

import { useEffect, useState } from "react";
import ArticleCard from "./ArticleCard";
import Sidebar from "./Sidebar";

// Typage des articles
type Article = {
  id: number;
  title: string;
  content: string;
  author: string;
  category: string;
  image: string;
};

const ArticleList = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Charger les articles (mock)
  useEffect(() => {
    const mockData: Article[] = [
      {
        id: 1,
        title: "Introduction à Next.js",
        content:
          "Next.js est un framework React moderne qui permet de créer des applications performantes et SEO-friendly...",
        author: "Judicaël",
        category: "Next.js",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvdt4SLuyoip8fv6gVO8npfGAlPTK7fFNpcA&s",
      },
      {
        id: 2,
        title: "Pourquoi utiliser DaisyUI ?",
        content:
          "DaisyUI simplifie la création d'interfaces modernes en combinant Tailwind CSS avec des composants pré-stylisés...",
        author: "Dera",
        category: "UI/UX",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      },
      {
        id: 3,
        title: "React Hooks pour débutants",
        content:
          "Les Hooks comme useState et useEffect permettent de gérer l'état et le cycle de vie d'un composant fonctionnel facilement...",
        author: "Sarah",
        category: "React",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-HaxzL6iJIu0JaOc4EEVbIjQSleoo5UOUyQ&s",
      },
      {
        id: 4,
        title: "UX/UI moderne pour blogs",
        content:
          "L'UX/UI moderne repose sur la simplicité, la lisibilité et la cohérence des composants pour améliorer l'expérience utilisateur...",
        author: "Alex",
        category: "UI/UX",
        image:
          "https://graphiste.com/blog/wp-content/uploads/sites/4/2023/12/tendances-ux-ui-design.png",
      },
      {
        id: 5,
        title: "Bases de données pour débutants",
        content:
          "MongoDB et Firebase sont des bases de données NoSQL faciles à utiliser pour les projets front-end et fullstack...",
        author: "Maya",
        category: "MongoDB",
        image:
          "https://audreytips.com/wp-content/uploads/2021/02/hero-header.jpg",
      },
    ];

    setArticles(mockData);
  }, []);

  // Liste unique des catégories + "All"
  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];

  // Filtrage des articles
  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="flex flex-col md:flex-row gap-10 p-10">
      {/* Sidebar */}
      <Sidebar
        categories={categories}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
      />

      {/* Articles */}
      <div className="grid gap-8 justify-center md:grid-cols-2 lg:grid-cols-3 flex-1">
        {filteredArticles.map((article) => (
          <ArticleCard key={article.id} {...article} />
        ))}
      </div>
    </div>
  );
};

export default ArticleList;