// app/article/[id]/page.tsx
"use client";

import { useParams } from "next/navigation";
import Article1 from "../../articles/Article1";
import Article2 from "../../articles/Article2";
import Article3 from "../../articles/Article3";
import Article4 from "../../articles/Article4";
import Article5 from "../../articles/Article5";

const ArticlePage = () => {
  const params = useParams();
  const { id } = params; // récupère l'id depuis l'URL

  const renderArticle = () => {
    switch (id) {
      case "1":
        return <Article1 />;
      case "2":
        return <Article2 />;
      case "3":
        return <Article3 />;
      case "4":
        return <Article4 />;
      case "5":
        return <Article5 />;
      default:
        return <p>Article introuvable</p>;
    }
  };

  return (
    <div className="p-10">
      {renderArticle()}
    </div>
  );
};

export default ArticlePage;