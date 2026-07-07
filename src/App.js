import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SearchResults from './pages/SearchResults';
import "../src/styles/css/ui.css";
import "../src/styles/css/scrollbar.css";
import "../src/styles/css/buttons.css";

function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
        </Routes>
        <Footer />
      </Router>
      <div
        className="headerBodyOverlay fixed top-0 left-0 right-0 bottom-0 w-full h-full min-h-screen bg-black/50 backdrop-blur-[1px] z-40 opacity-0 pointer-events-none transition-opacity duration-300"
      ></div>
    </>
  );
}

export default App;