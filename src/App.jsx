import "./App.css";
import image from "./me.jpg";
import Header from "./assets/header.jsx";
import Navbar from "./assets/navbar.jsx";
import StudentCard from "./assets/studentcard.jsx";
import Footer from "./assets/footer.jsx";
import Formulaire from "./assets/formulaire.jsx";
import { useState } from "react";

function App() {
  const [filtre, setFiltre] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [etudiants, setEtudiants] = useState([
    { id: 1, nom: "Mohamed", prenom: "Ben Youssef", mail: "benyoussef673@gmail.com", tel: "+216 20 110 747", filiere: "GLSI", annee: "2eme annee", grp: "grp1", ville: "Mahdia", image: image },
    { id: 2, nom: "Mohamed", prenom: "Ben Youssef", mail: "benyoussef673@gmail.com", tel: "+216 20 110 747", filiere: "IRS", annee: "2eme annee", grp: "grp1", ville: "Mahdia", image: image },
    { id: 3, nom: "Mohamed", prenom: "Ben Youssef", mail: "benyoussef673@gmail.com", tel: "+216 20 110 747", filiere: "GLSI", annee: "2eme annee", grp: "grp1", ville: "Mahdia", image: image },
  ]);

  // Ajout : reçoit les données du formulaire
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = { ...nouvelEtudiant, id: Date.now() };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
  }

  // Clic sur "modifier" : on envoie l'étudiant au formulaire
  function modifier(id) {
    const etu = etudiants.find((e) => e.id === id);
    setEtudiantAModifier(etu);
  }

  // Soumission du formulaire en mode modification
  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((etu) =>
        etu.id === etudiantAModifier.id
          ? { ...etu, ...etudiantModifie, id: etu.id }
          : etu
      )
    );
    setEtudiantAModifier(null);
  }

  function supprimer(id) {
    setEtudiants(etudiants.filter((etu) => etu.id !== id));
    if (etudiantAModifier?.id === id) setEtudiantAModifier(null);
  }

  const etudiantsFiltres = etudiants.filter((etu) =>
    `${etu.nom} ${etu.prenom} ${etu.filiere}`
      .toLowerCase()
      .includes(filtre.toLowerCase())
  );

  return (
    <div>
      <Header />
      <Navbar />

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
        onChange={(e) => setFiltre(e.target.value)}
      />

      <div className="container">
        {etudiantsFiltres.map((etu) => (
          <StudentCard
            key={etu.id}
            id={etu.id}
            prenom={etu.prenom}
            nom={etu.nom}
            email={etu.mail}
            telephone={etu.tel}
            filiere={etu.filiere}
            anneeEtude={etu.annee}
            groupe={etu.grp}
            ville={etu.ville}
            image={etu.image}
            onSupprimer={supprimer}
            onModifier={modifier}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default App