import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import PageTracker from "./components/PageTracker";
import Home from "./pages/Home";
import About from "./pages/About";
import BoB from "./pages/case-studies/BoB";
import SalesCompensation from "./pages/case-studies/SalesCompensation";
import Faithful49ers from "./pages/case-studies/Faithful49ers";
import StemForKids from "./pages/case-studies/STEMForKids";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageTracker />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/case-studies/book-of-business" element={<BoB />} />
        <Route path="/case-studies/sales-compensation" element={<SalesCompensation />} />
        <Route path="/case-studies/49ers" element={<Faithful49ers />} />
        <Route path="/case-studies/stem-for-kids" element={<StemForKids />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
