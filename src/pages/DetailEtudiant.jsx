import { Link, useParams } from "react-router-dom";
import { useStudents } from "../context/useStudents.js";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useStudents();
  const etudiant = etudiants.find((item) => item.id === Number(id));

  if (!etudiant) {
    return (
      <section className="page-content">
        <h1>Étudiant introuvable</h1>
        <Link className="page-link" to="/etudiants">
          Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="page-content">
      <article className="card detail-card">
        <img
          src={etudiant.image}
          alt={`Photo de ${etudiant.prenom} ${etudiant.nom}`}
          className="photo"
        />
        <h1>Fiche étudiant</h1>
        <p>Nom : {etudiant.nom}</p>
        <p>Prénom : {etudiant.prenom}</p>
        <p>Email : {etudiant.mail}</p>
        <p>Téléphone : {etudiant.tel}</p>
        <p>Filière : {etudiant.filiere}</p>
        <p>Année : {etudiant.annee}</p>
        <p>Groupe : {etudiant.grp}</p>
        <p>Ville : {etudiant.ville}</p>
        <Link className="page-link" to="/etudiants">
          Retour à la liste
        </Link>
      </article>
    </section>
  );
}

export default DetailEtudiant;
