import { CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const experience = [
  {
    role: "Frontend Developer",
    org: "Strakins Tech Hub",
    period: "2024–2025",
    featured: true,
    description:
      "Turned designs into responsive React and Next.js interfaces with Tailwind CSS, implemented UI improvements, and fixed cross-browser issues.",
  },
  {
    role: "Mobile App Developer",
    org: "Hibertech Solution and Programming Consult",
    period: "2025–Present",
    featured: false,
    description: "Build mobile interfaces with Flutter and Dart and integrate REST APIs.",
  },
];

const strengths = [
  "React and Next.js interfaces",
  "Responsive layouts with Tailwind CSS",
  "Cross-browser debugging",
  "Firebase and Supabase integration",
  "REST API integration",
  "Flutter mobile apps",
];

const About = () => (
  <section id="about" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-14">
          <p className="text-accent font-semibold mb-3 uppercase tracking-[0.18em] text-sm">Experience</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">Frontend work, from design to browser.</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I study Software Engineering at Osun State University and have worked on web and mobile interfaces at Strakins Tech Hub and Hibertech.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {experience.map((item) => (
            <Card key={item.org} className={`bg-card/70 ${item.featured ? "border-accent/60 ring-1 ring-accent/30" : "border-border/60"}`}>
              <CardContent className="p-7">
                <p className="text-sm font-semibold text-accent mb-2">{item.period}</p>
                <h3 className="text-xl font-bold">{item.role}</h3>
                <p className="font-medium mb-3">{item.org}</p>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-card/60 p-8 md:p-10">
          <h3 className="text-2xl font-bold mb-6">What I work with</h3>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {strengths.map((strength) => (
              <li key={strength} className="flex gap-3 items-start rounded-xl border border-border/70 bg-background/50 p-4">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm font-medium">{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default About;
