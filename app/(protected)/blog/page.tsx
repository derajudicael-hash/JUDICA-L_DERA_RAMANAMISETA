"use client";

import React from "react";
import HomePage from "../../../components/HomePage"; // ✅ chemin correct
import ProtectedLayout from "../../../components/ProtectedLayout";

const Home = () => {
  return (
    <ProtectedLayout>
      <HomePage />
    </ProtectedLayout>
  );
};

export default Home;