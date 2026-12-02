import { Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Food from "./pages/Food";
import Donate from "./pages/Donate";
import Centres from "./pages/Centres";
import Impact from "./pages/Impact";
import About from "./pages/About";

import useSmoothScroll from "./hooks/useSmoothScroll";
import usePageAnimations from "./hooks/usePageAnimations";

function AppContent() {
  useSmoothScroll();
  usePageAnimations();

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/food" element={<Food />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/centres" element={<Centres />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/about" element={<About />} />

        <Route
          path="*"
          element={
            <main className="not-found container">
              <span className="eyebrow">
                404 / PAGE NOT FOUND
              </span>

              <h1>
                Looks like this
                <br />
                <em>page got lost.</em>
              </h1>

              <Link className="button" to="/">
                Back home
              </Link>
            </main>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}

export default function App() {
  return <AppContent />;
}