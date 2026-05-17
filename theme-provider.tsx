import { Home, Layers, Thermometer, Sun, Zap, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

const services = [
  {
    icon: Home,
    title: "Renovatie",
    description:
      "Complete woning- en appartementsrenovaties met oog voor detail en kwaliteit. Van badkamer tot keuken, wij transformeren uw ruimte.",
    features: ["Badkamer renovatie", "Keuken renovatie", "Volledige verbouwing"],
  },
  {
    icon: Layers,
    title: "Dakwerken",
    description:
      "Professionele dakinstallatie, reparatie en onderhoud. Bescherm uw investering met duurzame dakoplossingen.",
    features: ["Nieuw dak plaatsen", "Dakreparatie", "Dakonderhoud"],
  },
  {
    icon: Thermometer,
    title: "Isolatie",
    description:
      "Verhoog het comfort en verlaag uw energiekosten met premium isolatieoplossingen voor wanden, daken en vloeren.",
    features: ["Muurisolatie", "Dakisolatie", "Vloerisolatie"],
  },
  {
    icon: Sun,
    title: "Zonnepanelen",
    description:
      "Stap over op schone energie met onze hoogwaardige zonnepanelen. Bespaar op uw energierekening en help het milieu.",
    features: ["Installatie", "Monitoring", "Onderhoud"],
  },
  {
    icon: Zap,
    title: "Laadpalen",
    description:
      "Bereid uw woning voor op de toekomst met professionele installatie van elektrische voertuig laadstations.",
    features: ["Thuislaadpunt", "Bedrijfslaadpunt", "Smart charging"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
            Onze Diensten
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground text-balance">
            Alles voor uw woning onder één dak
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Van renovatie tot duurzame energie oplossingen, WOIMMO biedt
            complete dienstverlening voor al uw bouwprojecten.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group border border-border bg-background hover:border-foreground/20 transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                    <service.icon className="h-6 w-6 text-foreground" />
                  </div>
                  <span className="text-5xl font-serif text-muted-foreground/20 font-medium">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <span className="mr-2 h-1 w-1 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="#contact"
                  className="inline-flex items-center text-sm font-medium text-foreground group-hover:text-accent transition-colors"
                >
                  Meer info
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
