// c:/Users/my name/examen/components/articles/Article1.tsx
"use client";

import React, { useState } from "react";

const Article1 = () => {
  const [comments, setComments] = useState([
    { id: 1, name: "Alice", text: "Super article !" },
    { id: 2, name: "Bob", text: "Merci pour ces explications." },
  ]);
  const [newComment, setNewComment] = useState("");
  const [authorName, setAuthorName] = useState("");

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    setComments([
      ...comments,
      { id: comments.length + 1, name: authorName.trim() || "Anonyme", text: newComment },
    ]);

    // Réinitialiser les champs
    setNewComment("");
    setAuthorName("");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Image de couverture */}
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvdt4SLuyoip8fv6gVO8npfGAlPTK7fFNpcA&s"
        alt="Couverture"
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />

      {/* Titre et auteur */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Introduction à Next.js</h1>
        <p className="text-sm text-gray-500">Par Judicaël</p>
      </div>

      {/* Contenu */}
      <div className="prose prose-lg">
        <p>
          Next.js est un framework React moderne qui permet de créer des applications performantes et SEO-friendly.
          Il offre le rendu côté serveur, la génération statique, les API routes et beaucoup d'autres fonctionnalités.
        </p>
        <p>
          Vous pouvez ainsi créer des sites web rapides et optimisés pour le référencement, tout en gardant la
          flexibilité de React.
        </p>
        <p>
          Next.js simplifie également le déploiement et la gestion des projets grâce à des outils comme Vercel.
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

export default Article1;