"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const categories = ["Alles", "Renovatie", "Dakwerken", "Isolatie", "Energie"];

const projects = [
  {
    id: 1,
    title: "Villa Renovatie Knokke",
    category: "Renovatie",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    description: "Complete renovatie van een klassieke Belgische villa",
  },
  {
    id: 2,
    title: "Dakvernieuwing Gent",
    category: "Dakwerken",
    image:
      "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?q=80&w=2070&auto=format&fit=crop",
    description: "Volledige dakvervanging met premium materialen",
  },
  {
    id: 3,
    title: "Zonnepanelen Antwerpen",
    category: "Energie",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
    description: "30 panelen installatie voor residentiële woning",
  },
  {
    id: 4,
    title: "Gevelisolatie Brussel",
    category: "Isolatie",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    description: "Energiebesparende gevelisolatie voor appartement",
  },
  {
    id: 5,
    title: "Badkamer Renovatie Brugge",
    category: "Renovatie",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop",
    description: "Luxe badkamer transformatie met moderne afwerking",
  },
  {
    id: 6,
    title: "Laadpalen Installatie Leuven",
    category: "Energie",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2072&auto=format&fit=crop",
    description: "Dubbele laadpaal installatie voor bedrijfspand",
  },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("Alles");

  const filteredProjects =
    activeCategory === "Alles"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
              Onze Projecten
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground text-balance">
              Recente realisaties
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg mb-4">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${project.image}')` }}
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="bg-background text-foreground px-4 py-2 rounded-full text-sm font-medium">
                    Bekijk project
                  </span>
                </div>
              </div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {project.category}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="#contact">
              Alle Projecten Bekijken
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
