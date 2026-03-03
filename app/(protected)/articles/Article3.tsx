// c:/Users/my name/examen/components/articles/Article3.tsx
"use client";

import React, { useState } from "react";

const Article3 = () => {
  const [comments, setComments] = useState([
    { id: 1, name: "Mia", text: "Article très utile !" },
    { id: 2, name: "Noah", text: "Merci pour les explications." },
  ]);
  const [newComment, setNewComment] = useState("");
  const [authorName, setAuthorName] = useState("");

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    setComments([
      ...comments,
      { id: comments.length + 1, name: authorName.trim() || "Anonyme", text: newComment },
    ]);

    setNewComment("");
    setAuthorName("");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Image de couverture */}
      <img
        src="https://images.unsplash.com/photo-1593642634367-d91a135587b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
        alt="Couverture"
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />

      {/* Titre et auteur */}
      <div>
        <h1 className="text-4xl font-bold mb-2">React Hooks pour débutants</h1>
        <p className="text-sm text-gray-500">Par Sarah</p>
      </div>

      {/* Contenu */}
      <div className="prose prose-lg">
        <p>
          Les Hooks sont une fonctionnalité de React qui permet d'utiliser l'état et d'autres fonctionnalités de React sans écrire de classes.
        </p>
        <p>
          Les Hooks les plus courants sont useState pour gérer l'état local et useEffect pour gérer les effets de bord dans les composants fonctionnels.
        </p>
        <p>
          Ils rendent vos composants plus simples, réutilisables et faciles à tester.
        </p>
      </div>

      {/* Section commentaires */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Commentaires</h2>

        {/* Liste des commentaires */}
        <div className="space-y-4 mb-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-gray-100 p-4 rounded-lg shadow-sm text-gray-800"
            >
              <p className="font-semibold">{comment.name}</p>
              <p>{comment.text}</p>
            </div>
          ))}
        </div>

        {/* Formulaire ajout commentaire */}
        <div className="flex flex-col md:flex-row gap-2 mb-2">
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Votre nom"
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Écrire un commentaire..."
            className="flex-1 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleAddComment}
            className="btn btn-primary"
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Article3;