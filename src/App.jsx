import { Routes, Route } from "react-router-dom";
import GlobalStyles from "./styles.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import { Wedding, DestinationWedding, Corporate, Parties } from "./pages/ServicePages.jsx";
import Gallery from "./pages/Gallery.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <GlobalStyles />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="wedding" element={<Wedding />} />
          <Route path="destination-wedding" element={<DestinationWedding />} />
          <Route path="corporate" element={<Corporate />} />
          <Route path="parties" element={<Parties />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
