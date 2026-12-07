import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page-content">
      <h1>Page introuvable</h1>
      <p>La page demandée n'existe pas.</p>
      <Link className="page-link" to="/">
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default NotFound;
