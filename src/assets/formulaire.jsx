import { useState } from "react";
import "./form.css";

function Formulaire({ onAjouterEtudiant, etudiantAModifier, onModifierEtudiant, onAnnuler }) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [mail, setMail] = useState(etudiantAModifier?.mail || "");
  const [tel, setTel] = useState(etudiantAModifier?.tel || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [annee, setAnnee] = useState(etudiantAModifier?.annee || "");
  const [grp, setGrp] = useState(etudiantAModifier?.grp || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");

  function reinitialiser() {
    setNom("");
    setPrenom("");
    setMail("");
    setTel("");
    setFiliere("");
    setAnnee("");
    setGrp("");
    setVille("");
    setImage("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    const etudiant = { nom, prenom, mail, tel, filiere, annee, grp, ville, image };

    if (etudiantAModifier) {
      onModifierEtudiant(etudiant);
    } else {
      onAjouterEtudiant(etudiant);
      e.currentTarget.reset(); // vide aussi le champ fichier
      reinitialiser();
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} onReset={reinitialiser} className="student-form">
        <label htmlFor="nom">Nom</label>
        <input id="nom" type="text" placeholder="inserer votre nom"
          value={nom} onChange={(e) => setNom(e.target.value)} required />

        <label htmlFor="prenom">Prénom</label>
        <input id="prenom" type="text" placeholder="inserer votre prenom"
          value={prenom} onChange={(e) => setPrenom(e.target.value)} required />

        <label htmlFor="mail">Email</label>
        <input id="mail" type="email" placeholder="inserer votre adresse mail"
          value={mail} onChange={(e) => setMail(e.target.value)} required />

        <label htmlFor="tel">Téléphone</label>
        <input id="tel" type="tel" placeholder="inserer votre numero de telephone"
          value={tel} onChange={(e) => setTel(e.target.value)} required />

        <label htmlFor="filiere">Filière</label>
        <select id="filiere" name="filiere" value={filiere}
          onChange={(e) => setFiliere(e.target.value)} required>
          <option value="">choisir une filière</option>
          <option value="GLSI">GLSI</option>
          <option value="IRS">IRS</option>
          <option value="IOT">IOT</option>
          <option value="LBC">LBC</option>
        </select>

        <label htmlFor="annee">Année d'étude</label>
        <input id="annee" type="text" placeholder="inserer l'annee d'etude"
          value={annee} onChange={(e) => setAnnee(e.target.value)} required />

        <label htmlFor="grp">Groupe</label>
        <input id="grp" type="text" placeholder="inserer votre groupe"
          value={grp} onChange={(e) => setGrp(e.target.value)} required />

        <label htmlFor="ville">Ville</label>
        <input id="ville" type="text" placeholder="inserer votre ville"
          value={ville} onChange={(e) => setVille(e.target.value)} required />

        <label htmlFor="image">Image</label>
        <input
          id="image"
          type="file"
          accept="image/*"
          required={!image}
          onChange={(e) => {
            const fichier = e.target.files[0];
            if (fichier) setImage(URL.createObjectURL(fichier));
          }}
        />

        <div>
          <button type="submit" className="btn-submit">
            {etudiantAModifier ? "Modifier" : "Ajouter"}
          </button>
          <button type="reset">Réinitialiser</button>
          {etudiantAModifier && (
            <button type="button" onClick={onAnnuler}>Annuler</button>
          )}
        </div>
      </form>
    </div>
  );
}

export default Formulaire;