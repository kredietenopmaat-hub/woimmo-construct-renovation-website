import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Marc Janssen",
    location: "Antwerpen",
    rating: 5,
    text: "WOIMMO heeft onze complete woning gerenoveerd. Het resultaat overtrof al onze verwachtingen. Professioneel team, duidelijke communicatie en perfecte afwerking.",
    project: "Volledige renovatie",
  },
  {
    name: "Sophie De Meyer",
    location: "Gent",
    rating: 5,
    text: "Uitstekende service voor onze zonnepanelen installatie. Van advies tot installatie, alles verliep vlekkeloos. We zien nu al 40% besparing op onze energierekening!",
    project: "Zonnepanelen installatie",
  },
  {
    name: "Peter Van den Berg",
    location: "Brussel",
    rating: 5,
    text: "Na 20 jaar was ons dak aan vervanging toe. WOIMMO leverde niet alleen een perfect nieuw dak, maar ook uitstekend advies over isolatie. Warm aanbevolen!",
    project: "Dakwerken & isolatie",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
            Getuigenissen
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground text-balance">
            Wat onze klanten zeggen
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border border-border bg-background hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-8">
                <Quote className="h-10 w-10 text-accent/20 mb-6" />

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="pt-6 border-t border-border">
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location} • {testimonial.project}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          <div className="text-center">
            <p className="text-4xl font-serif font-semibold text-foreground">
              4.9/5
            </p>
            <p className="text-sm text-muted-foreground mt-1">Google Reviews</p>
          </div>
          <div className="h-12 w-px bg-border hidden sm:block" />
          <div className="text-center">
            <p className="text-4xl font-serif font-semibold text-foreground">
              500+
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Tevreden Klanten
            </p>
          </div>
          <div className="h-12 w-px bg-border hidden sm:block" />
          <div className="text-center">
            <p className="text-4xl font-serif font-semibold text-foreground">
              10
            </p>
            <p className="text-sm text-muted-foreground mt-1">Jaar Garantie</p>
          </div>
        </div>
      </div>
    </section>
  );
}
