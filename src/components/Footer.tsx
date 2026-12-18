import { Github, Mail, MessageCircle, FileText } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/Ayray23", label: "GitHub" },
  { icon: Mail, href: "mailto:adebisiraymond16@gmail.com?subject=Frontend%20developer%20opportunity", label: "Email" },
  { icon: MessageCircle, href: "https://wa.me/2348134673262", label: "WhatsApp" },
  { icon: FileText, href: "/cv", label: "CV" },
];

const Footer = () => (
  <footer className="bg-foreground text-background py-14">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-3xl font-black tracking-tight mb-3">Raymond{" "}<span className="text-accent">Adebisi</span></h3>
        <p className="text-background/70 mb-7 max-w-xl mx-auto">
          Frontend developer building responsive React and Next.js web apps.
        </p>
        <div className="flex justify-center gap-3 mb-9">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined} aria-label={link.label} className="w-12 h-12 rounded-xl bg-background/10 flex items-center justify-center hover:bg-accent hover:scale-105 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background">
              <link.icon className="w-5 h-5" aria-hidden="true" />
            </a>
          ))}
        </div>
        <div className="border-t border-background/15 pt-7">
          <p className="text-background/60 text-sm">© {new Date().getFullYear()} Raymond Adebisi. Built with React, Vite & Tailwind CSS.</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
