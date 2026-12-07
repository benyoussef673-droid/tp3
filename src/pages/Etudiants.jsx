import { useState } from "react";
import Formulaire from "../assets/formulaire.jsx";
import StudentCard from "../assets/studentcard.jsx";
import { useStudents } from "../context/useStudents.js";

function Etudiants() {
  const { etudiants, setEtudiants } = useStudents();
  const [filtre, setFiltre] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function ajouterEtudiant(nouvelEtudiant) {
    setEtudiants((anciens) => [
      ...anciens,
      { ...nouvelEtudiant, id: Date.now() },
    ]);
  }

  function modifier(id) {
    setEtudiantAModifier(etudiants.find((etudiant) => etudiant.id === id));
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiant, ...etudiantModifie, id: etudiant.id }
          : etudiant
      )
    );
    setEtudiantAModifier(null);
  }

  function supprimer(id) {
    setEtudiants((anciens) => anciens.filter((etudiant) => etudiant.id !== id));
    if (etudiantAModifier?.id === id) setEtudiantAModifier(null);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    `${etudiant.nom} ${etudiant.prenom} ${etudiant.filiere}`
      .toLowerCase()
      .includes(filtre.toLowerCase())
  );

  return (
    <section className="page-content">
      <h1>Liste des étudiants</h1>
      <Formulaire
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={enregistrerModification}
        onAnnuler={() => setEtudiantAModifier(null)}
      />
      <input
        type="text"
        placeholder="Rechercher un étudiant..."
        value={filtre}
        onChange={(event) => setFiltre(event.target.value)}
        aria-label="Rechercher un étudiant"
      />
      <div className="container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.mail}
            telephone={etudiant.tel}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.annee}
            groupe={etudiant.grp}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={supprimer}
            onModifier={modifier}
          />
        ))}
        {etudiantsFiltres.length === 0 && (
          <p className="empty-state">Aucun étudiant ne correspond à la recherche.</p>
        )}
      </div>
    </section>
  );
}

export default Etudiants;
