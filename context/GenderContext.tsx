"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Gender = "her" | "him";

interface GenderContextValue {
  gender: Gender;
  setGender: (g: Gender) => void;
}

const GenderContext = createContext<GenderContextValue>({
  gender: "her",
  setGender: () => {},
});

export function GenderProvider({ children }: { children: React.ReactNode }) {
  const [gender, setGenderState] = useState<Gender>("her");

  // Persist in localStorage
  useEffect(() => {
    const stored = localStorage.getItem("gender") as Gender | null;
    if (stored === "him" || stored === "her") setGenderState(stored);
  }, []);

  const setGender = (g: Gender) => {
    setGenderState(g);
    localStorage.setItem("gender", g);
  };

  return (
    <GenderContext.Provider value={{ gender, setGender }}>
      {children}
    </GenderContext.Provider>
  );
}

export function useGender() {
  return useContext(GenderContext);
}
