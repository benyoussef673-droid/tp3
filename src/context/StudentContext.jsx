import { useState } from "react";
import etudiantsInitiaux from "../data/etudiants.js";
import { StudentContext } from "./studentContext.js";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);

  return (
    <StudentContext.Provider value={{ etudiants, setEtudiants }}>
      {children}
    </StudentContext.Provider>
  );
}
