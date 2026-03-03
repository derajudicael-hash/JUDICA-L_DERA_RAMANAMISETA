"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../../hooks/useAuth";
import { useRouter } from "next/navigation";

// 🔹 Vérification email simple
const isValidEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
};

const Login = () => {
  const { login, user } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔒 Redirection si déjà connecté
  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  const handleSubmit = () => {
    if (!email.trim() || !password.trim()) {
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    if (!isValidEmail(email)) {
      setMessage("Veuillez entrer une adresse email valide.");
      return;
    }

    setLoading(true);
    const res = login(email.trim(), password.trim());
    setLoading(false);

    if (!res.success) {
      setMessage(res.message || "Email ou mot de passe incorrect.");
    } else {
      setMessage("Connexion réussie !");
      setEmail("");
      setPassword("");
      setTimeout(() => router.push("/"), 800);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
      <div className="max-w-md w-full p-8 space-y-6 bg-gray-800 rounded-xl shadow-xl">
        <h2 className="text-3xl font-bold text-center text-white">Se connecter</h2>

        <div className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-gray-700 text-white border border-gray-600 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-gray-700 text-white border border-gray-600 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSubmit}
            disabled={loading || !email || !password}
            className={`w-full p-3 rounded text-white transition ${
              loading || !email || !password
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>

          {message && (
            <p
              className={`text-sm font-semibold text-center ${
                message.includes("réussie") ? "text-green-400" : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}

          <p className="text-center text-gray-400 text-sm">
            Pas encore de compte ?{" "}
            <a href="/register" className="text-blue-400 hover:underline">
              S'inscrire
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;