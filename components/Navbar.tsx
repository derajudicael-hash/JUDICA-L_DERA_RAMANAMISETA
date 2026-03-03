"use client";
import React from "react";
import Link from "next/link";
import { useAuth } from "../hooks/useAuth";

const articles = [
  { id: 1, title: "Introduction à Next.js" },
  { id: 2, title: "Pourquoi utiliser DaisyUI ?" },
  { id: 3, title: "React Hooks pour débutants" },
  { id: 4, title: "UX/UI moderne pour blogs" },
  { id: 5, title: "Bases de données pour débutants" },
];

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      {/* LEFT */}
      <div className="navbar-start">
        <div className="dropdown">
          {/* Bouton mobile */}
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          {/* Menu mobile */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link href="/">Accueil</Link>
            </li>
            {articles.map((a) => (
              <li key={a.id}>
                <Link href={`/article/${a.id}`}>{a.title}</Link>
              </li>
            ))}

            {!user && (
              <>
                <li>
                  <Link href="/login">Connexion</Link>
                </li>
                <li>
                  <Link href="/register">Inscription</Link>
                </li>
              </>
            )}

            {user && (
              <li>
                <button onClick={logout} className="w-full text-left">
                  Déconnexion
                </button>
              </li>
            )}
          </ul>
        </div>

        {/* Logo */}
        <Link href="/" className="btn btn-ghost text-xl">
          MonBlog
        </Link>
      </div>

      {/* CENTER (Desktop) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link href="/">Accueil</Link>
          </li>

          <li>
            <details>
              <summary>Articles</summary>
              <ul className="p-2 bg-base-100 w-60 z-[1]">
                {articles.map((a) => (
                  <li key={a.id}>
                    <Link href={`/article/${a.id}`}>{a.title}</Link>
                  </li>
                ))}
              </ul>
            </details>
          </li>

          <li>
            <Link href="/create">Créer</Link>
          </li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="navbar-end">
        {!user ? (
          <>
            <Link href="/login" className="btn btn-outline mr-2">
              Connexion
            </Link>
            <Link href="/register" className="btn btn-primary">
              Inscription
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <span className="font-semibold text-gray-700">{user.username}</span>
            <button
              onClick={logout}
              className="btn btn-error"
            >
              Déconnexion
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;