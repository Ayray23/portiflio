import { Mail, Phone, Github, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const contactInfo = [
  { icon: Mail, title: "Email", detail: "adebisiraymond16@gmail.com", href: "mailto:adebisiraymond16@gmail.com?subject=Frontend%20developer%20opportunity" },
  { icon: Phone, title: "Phone / WhatsApp", detail: "+234 813 467 3262", href: "https://wa.me/2348134673262" },
  { icon: Github, title: "GitHub", detail: "github.com/Ayray23", href: "https://github.com/Ayray23" },
];

const Contact = () => (
  <section id="contact" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-accent font-semibold mb-2 uppercase tracking-[0.18em] text-sm">Contact</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Hiring for a frontend role?</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The quickest way to reach me is email. My CV and GitHub are below too.
          </p>
        </div>

        <ul className="grid md:grid-cols-3 gap-6 mb-10">
          {contactInfo.map((info) => (
            <li key={info.title}>
              <a
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Card className="border-none shadow-md hover:shadow-lg transition-all h-full">
                  <CardContent className="pt-8 text-center">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <info.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold mb-2">{info.title}</h3>
                    <p className="text-muted-foreground text-sm break-words">{info.detail}</p>
                  </CardContent>
                </Card>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg"><a href="mailto:adebisiraymond16@gmail.com?subject=Frontend%20developer%20opportunity"><Mail className="mr-2 w-4 h-4" aria-hidden="true" /> Email Raymond</a></Button>
          <Button asChild size="lg" variant="outline"><a href="/cv"><FileText className="mr-2 w-4 h-4" aria-hidden="true" /> View CV</a></Button>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
