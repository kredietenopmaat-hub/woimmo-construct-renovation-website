import { CheckCircle2 } from "lucide-react";

const values = [
  {
    title: "Vakmanschap",
    description:
      "Meer dan 15 jaar ervaring in de Belgische bouwsector met oog voor kwaliteit en detail.",
  },
  {
    title: "Betrouwbaarheid",
    description:
      "Transparante communicatie, duidelijke offertes en altijd binnen deadline en budget.",
  },
  {
    title: "Duurzaamheid",
    description:
      "Focus op energiezuinige oplossingen en milieuvriendelijke materialen voor de toekomst.",
  },
  {
    title: "Service",
    description:
      "Persoonlijke begeleiding van A tot Z met 24/7 ondersteuning na oplevering.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div
                  className="aspect-[4/5] bg-cover bg-center rounded-lg"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1976&auto=format&fit=crop')",
                  }}
                />
                <div
                  className="aspect-square bg-cover bg-center rounded-lg"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2069&auto=format&fit=crop')",
                  }}
                />
              </div>
              <div className="pt-8 space-y-4">
                <div
                  className="aspect-square bg-cover bg-center rounded-lg"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1932&auto=format&fit=crop')",
                  }}
                />
                <div
                  className="aspect-[4/5] bg-cover bg-center rounded-lg"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop')",
                  }}
                />
              </div>
            </div>

            {/* Experience badge */}
            <div className="absolute -bottom-6 -right-6 md:bottom-8 md:right-8 bg-primary text-primary-foreground p-6 rounded-lg shadow-xl">
              <p className="text-4xl font-serif font-semibold">15+</p>
              <p className="text-sm mt-1">Jaar Ervaring</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
              Over Ons
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground text-balance leading-tight">
              Uw betrouwbare partner in Belgische constructie
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              WOIMMO is opgericht met één doel: het leveren van uitzonderlijke
              bouw- en renovatiediensten die de verwachtingen van onze klanten
              overtreffen. Met ons team van ervaren vakmensen en onze toewijding
              aan kwaliteit, zijn wij de partner die u kunt vertrouwen.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
