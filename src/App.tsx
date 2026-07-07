import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Problems from "./components/Problems";
import Solutions from "./components/Solutions";
import Products from "./components/Products";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactInitialType, setContactInitialType] = useState("");

  const handleOpenContact = (initialType?: string) => {
    setContactInitialType(initialType || "");
    setIsContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 selection:bg-cyan-200 selection:text-slate-950">
      <Header onOpenContact={handleOpenContact} />
      <main>
        <Hero onOpenContact={handleOpenContact} />
        <About />
        <Problems onOpenContact={handleOpenContact} />
        <Solutions onOpenContact={handleOpenContact} />
        <Products onOpenContact={handleOpenContact} />
      </main>
      <Footer onOpenContact={handleOpenContact} />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        initialType={contactInitialType}
      />
    </div>
  );
}
