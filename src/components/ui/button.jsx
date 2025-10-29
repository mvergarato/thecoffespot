// src/components/ui/button.jsx
import React from "react";

export function Button({
  children,
  className = "",
  size = "md",
  variant = "outline",
  active = false,
  ...props
}) {
  let base =
    "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none";

  let sizeClass =
    size === "lg" ? "px-6 py-3 text-lg" : size === "sm" ? "px-3 py-1 text-sm" : "px-4 py-2";

  let variantClass = "";

  if (variant === "outline") {
    // Si está activo, invertir colores
    variantClass = active
      ? "bg-foreground text-background border border-foreground shadow-md"
      : "bg-transparent text-foreground border border-foreground hover:bg-foreground/10";
  } else {
    // default
    variantClass = active
      ? "bg-foreground text-background shadow-md"
      : "bg-foreground/50 text-background/70 hover:bg-foreground/70";
  }

  return (
    <button className={`${base} ${sizeClass} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
