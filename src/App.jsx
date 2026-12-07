import { Route, Routes } from "react-router-dom";
import Header from "./assets/header.jsx";
import Navbar from "./assets/navbar.jsx";
import Footer from "./assets/footer.jsx";
import Contact from "./pages/Contact.jsx";
import DetailEtudiant from "./pages/DetailEtudiant.jsx";
import Etudiants from "./pages/Etudiants.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etudiants" element={<Etudiants />} />
          <Route path="/etudiants/:id" element={<DetailEtudiant />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
