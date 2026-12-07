import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="page-content home-page">
      <h1>Bienvenue à l'ISI Mahdia</h1>
      <p>Consultez et gérez les étudiants de notre établissement.</p>
      <Link className="page-link" to="/etudiants">
        Découvrir les étudiants
      </Link>
    </section>
  );
}

export default Home;
