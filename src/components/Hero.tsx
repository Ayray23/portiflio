import { ArrowRight, Github, Mail, Code2, Smartphone, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const linkClass =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-4 font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

const Hero = () => (
  <section id="home" className="hero-showcase relative min-h-[92svh] lg:min-h-screen overflow-hidden text-white">
    <div className="hero-photo absolute inset-0" aria-hidden="true">
      <img src="/raymond-hero.jpeg" alt="" className="h-full w-full object-cover object-[center_28%]" />
    </div>
    <div className="hero-shade absolute inset-0" aria-hidden="true" />
    <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
    <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

    <div className="relative z-10 container mx-auto px-4 pt-28 pb-14 md:pt-36 md:pb-20 min-h-[92svh] lg:min-h-screen flex items-center">
      <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_.95fr] gap-8 lg:gap-14 items-center">
        <div className="hero-copy max-w-3xl">
          <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-black tracking-[-0.05em] leading-[.98] mb-7 break-words">
            Raymond Adebisi<span className="sr-only"> | </span>
            <br />
            <span className="hero-title-accent">Frontend Developer</span>
          </h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mb-8">
            I build responsive web apps with React and Next.js. My work includes a client art gallery, a student marketplace, and tools for schools and retailers.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Button asChild size="lg" className="hero-primary-cta h-12 px-6 text-base font-bold">
              <a href="#portfolio">View selected work <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></a>
            </Button>
            <Button asChild size="lg" className="hero-glass-cta h-12 px-6 text-base">
              <a href="/cv">View CV</a>
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-2">
            <a className={linkClass} href="https://github.com/Ayray23" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" aria-hidden="true" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className={linkClass} href="mailto:adebisiraymond16@gmail.com?subject=Frontend%20developer%20opportunity">
              <Mail className="h-4 w-4" aria-hidden="true" /> Email me
            </a>
            <a className={linkClass} href="/Raymond_Adebisi_Cv.pdf" download="Raymond_Adebisi_Cv.pdf">
              Download CV (PDF)
            </a>
          </div>
        </div>

        <div className="hero-side relative lg:justify-self-end w-full max-w-md lg:max-w-[430px]">
          <div className="hero-side-panel rounded-[2rem] border border-white/20 bg-[#101321]/80 backdrop-blur-xl p-5 sm:p-6 shadow-2xl">
            <h2 className="mb-6 text-xs uppercase tracking-[.18em] text-white/75">Experience</h2>
            <div className="space-y-3">
              <div className="hero-skill-row">
                <span className="hero-skill-icon"><Code2 className="h-5 w-5" aria-hidden="true" /></span>
                <span>
                  <strong>Strakins Tech Hub</strong>
                  <small>Frontend Developer · 2024–2025</small>
                  <small>Designs into responsive React and Next.js interfaces with Tailwind, plus cross-browser fixes</small>
                </span>
              </div>
              <div className="hero-skill-row">
                <span className="hero-skill-icon"><Smartphone className="h-5 w-5" aria-hidden="true" /></span>
                <span>
                  <strong>Hibertech Solution and Programming Consult</strong>
                  <small>Mobile App Developer · 2025–Present</small>
                </span>
              </div>
              <div className="hero-skill-row">
                <span className="hero-skill-icon"><GraduationCap className="h-5 w-5" aria-hidden="true" /></span>
                <span>
                  <strong>Software Engineering</strong>
                  <small>Osun State University</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
