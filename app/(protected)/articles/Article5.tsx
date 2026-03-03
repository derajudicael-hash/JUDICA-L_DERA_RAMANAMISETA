// c:/Users/my name/examen/components/articles/Article5.tsx
"use client";

import React, { useState } from "react";

const Article5 = () => {
  const [comments, setComments] = useState([
    { id: 1, name: "Maya", text: "Très utile pour débuter !" },
    { id: 2, name: "Tom", text: "Merci pour cet article clair." },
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
        src="https://audreytips.com/wp-content/uploads/2021/02/hero-header.jpg"
        alt="Couverture"
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />

      {/* Titre et auteur */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Bases de données pour débutants</h1>
        <p className="text-sm text-gray-500">Par Maya</p>
      </div>

      {/* Contenu */}
      <div className="prose prose-lg">
        <p>
          MongoDB et Firebase sont des bases de données NoSQL faciles à utiliser pour les projets front-end et fullstack.
        </p>
        <p>
          Ces bases permettent de stocker des données semi-structurées, d'accéder rapidement aux informations et de scaler facilement vos applications.
        </p>
        <p>
          Idéal pour les développeurs débutants qui veulent expérimenter avec des projets web modernes.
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

export default Article5;