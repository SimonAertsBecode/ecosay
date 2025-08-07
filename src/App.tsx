import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainNavigation from "./components/mainNavigation/MainNavigation";
import SecondaryNavigation from "./components/secondaryNavigation/SecondaryNavigation";
import Accueil from "./pages/acceuil/Accueil";
import "./App.css";
import Footer from "./components/footer/Footer";
import Sophrologie from "./pages/sophrologie/Sophrologie";
import Formation from "./pages/formation/Formation";
import Seances from "./pages/seances/Seances";
import Liens from "./pages/liens/Liens";
import Contact from "./pages/contact/Contact";

function App() {
  return (
    <Router>
      <div className="app">
        <MainNavigation />
        <SecondaryNavigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/sophrologie" element={<Sophrologie />} />
            <Route path="/formation" element={<Formation />} />
            <Route path="/seances" element={<Seances />} />
            <Route path="/liens" element={<Liens />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
