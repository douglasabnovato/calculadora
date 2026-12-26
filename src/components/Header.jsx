/*
 * Header · marca e botão de troca de tema.
 */
import React from "react";
import "./Header.css";

/* Cabeçalho; o nome do botão diz o que o clique faz, por isso não há aria-pressed. */
export default function Header({ theme, toggleTheme }) {
  const isDark = theme === "dark";
  return (
    <header className="header">
      <div className="logo" aria-label="calc APP">
        <span className="logo-highlight">calc</span>
        <span className="logo-text">APP</span>
      </div>
      <button type="button" onClick={toggleTheme} className="theme-toggle">
        <span aria-hidden="true">{isDark ? "☀️ " : "🌙 "}</span>
        {isDark ? "Usar tema claro" : "Usar tema escuro"}
      </button>
    </header>
  );
}
/* fim de Header */
