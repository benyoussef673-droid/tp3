import { useContext } from "react";
import { StudentContext } from "./studentContext.js";

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error("useStudents doit être utilisé dans un StudentProvider.");
  }
  return context;
}
