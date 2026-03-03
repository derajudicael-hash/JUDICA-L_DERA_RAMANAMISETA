"use client";

import { useState } from "react";

type SidebarProps = {
  categories: string[];
  onSelectCategory?: (category: string) => void;
};

const Sidebar = ({ categories, onSelectCategory }: SidebarProps) => {
  const [active, setActive] = useState<string>("All");

  const handleClick = (category: string) => {
    setActive(category);
    if (onSelectCategory) onSelectCategory(category);
  };

  return (
    <div className="card bg-base-100 shadow-md p-4 w-64">
      <h2 className="card-title mb-4">Catégories</h2>
      <div className="flex flex-col gap-2">
        {/* Bouton "All" */}
        <button
          className={`btn btn-sm ${
            active === "All" ? "btn-primary" : "btn-outline"
          }`}
          onClick={() => handleClick("All")}
        >
          Tous
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            className={`btn btn-sm ${
              active === cat ? "btn-primary" : "btn-outline"
            }`}
            onClick={() => handleClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;