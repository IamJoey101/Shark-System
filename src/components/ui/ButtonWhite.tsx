"use client";

import React from "react";

interface ButtonWhiteProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function ButtonWhite({ children, className = "", ...props }: ButtonWhiteProps) {
  return (
    <button className={`btn-white-premium ${className}`} {...props}>
      {children}
    </button>
  );
}
