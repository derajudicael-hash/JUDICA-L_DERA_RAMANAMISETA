"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../../hooks/useAuth";
import { useRouter } from "next/navigation";

const isValidEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
};

const Register = () => {
  const { register, user } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔒 Redirection si déjà connecté
  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  const handleSubmit = () => {
    if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setMessage("Veuillez remplir tous les champs.");
      return;
    }

    if (!isValidEmail(email)) {
      setMessage("Veuillez entrer une adresse email valide.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    const res = register(username.trim(), email.trim(), password.trim());
    setLoading(false);

    if (!res.success) {
      setMessage(res.message);
    } else {
      setMessage("Inscription réussie ! Vous êtes maintenant connecté.");
      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => router.push("/"), 1000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
      <div className="max-w-md w-full p-8 space-y-6 bg-gray-800 rounded-xl shadow-xl">
        <h2 className="text-3xl font-bold text-center text-white">Créer un compte</h2>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Nom d'utilisateur"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="bg-gray-700 text-white border border-gray-600 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-gray-700 text-white border border-gray-600 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-gray-700 text-white border border-gray-600 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Confirmer le mot de passe"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="bg-gray-700 text-white border border-gray-600 p-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSubmit}
            disabled={loading || !username || !email || !password || !confirmPassword}
            className={`w-full p-3 rounded text-white transition ${
              loading || !username || !email || !password || !confirmPassword
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Inscription..." : "S'inscrire"}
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
            Déjà un compte ?{" "}
            <a href="/login" className="text-blue-400 hover:underline">
              Se connecter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;