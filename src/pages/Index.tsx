import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { usePageMetadata } from "@/hooks/use-page-metadata";

const Index = () => {
  const { hash } = useLocation();
  usePageMetadata({
    title: "Raymond Adebisi | Frontend Developer",
    description: "Raymond Adebisi is a frontend developer who builds responsive web apps with React and Next.js, including a client art gallery, a student marketplace, and tools for schools and retailers.",
    path: "/",
  });

  // Links such as /#portfolio from case study pages should land on the section.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <div className="min-h-screen">
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
