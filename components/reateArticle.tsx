// c:/Users/my name/examen/components/CreateArticle.tsx
"use client";

import { useState } from "react";

const CreateArticle = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [submittedArticle, setSubmittedArticle] = useState<any>(null);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    // Validation simple
    if (!title || !author || !content || !category) {
      setError("Veuillez remplir tous les champs");
      return;
    }
    setError("");

    // Crée l'article “en attente”
    setSubmittedArticle({ title, author, content, category });

    // Réinitialise le formulaire
    setTitle("");
    setAuthor("");
    setContent("");
    setCategory("");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Créer un article</h1>

      {/* Formulaire */}
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          placeholder="Auteur"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <textarea
          placeholder="Contenu"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 h-40 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
        />
        <input
          type="text"
          placeholder="Catégorie"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={handleSubmit}
          className="btn btn-primary w-32 self-start"
        >
          Créer
        </button>

        {error && <p className="text-red-500 font-semibold">{error}</p>}
      </div>

      {/* Prévisualisation article soumis */}
      {submittedArticle && (
        <div className="mt-8 p-6 border border-gray-300 rounded-lg bg-white shadow-md space-y-4">
          <h2 className="text-2xl font-bold mb-2 text-gray-900">
            {submittedArticle.title}
          </h2>
          <p className="text-sm text-gray-500">
            Par {submittedArticle.author} • Catégorie : {submittedArticle.category}
          </p>
          <p className="text-gray-800 whitespace-pre-line">{submittedArticle.content}</p>
          <p className="text-blue-700 font-semibold">
            Article créé avec succès ! En attente de validation par un administrateur.
          </p>
        </div>
      )}
    </div>
  );
};

export default CreateArticle;