"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const PreklopnikTeme = () => {
  const [tema, setTema] = useState("dark");

  useEffect(() => {
    const spremljenaTema = localStorage.getItem("tema") || "dark";
    setTema(spremljenaTema);
    document.documentElement.classList.toggle("dark", spremljenaTema === "dark");
  }, []);

  const promijeniTemu = () => {
    const novaTema = tema === "dark" ? "light" : "dark";
    setTema(novaTema);
    localStorage.setItem("tema", novaTema);
    document.documentElement.classList.toggle("dark", novaTema === "dark");
  };

  return (
    <button
      onClick={promijeniTemu}
      className="p-3 rounded-full border border-[var(--sidebar-accent)] hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)] transition"
      aria-label="Preklopi temu"
    >
      {tema === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};

export default PreklopnikTeme;
